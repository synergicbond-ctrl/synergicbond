import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { promisify } from "node:util";
import { brotliCompress, gzip, constants as zlibConstants } from "node:zlib";
import { getUserEntitlements } from "@/lib/access/entitlements";
import { createAdminClient } from "@/lib/supabase/admin";
import { signinRedirect } from "@/lib/access/contentAccess";
import { hasPremiumLearnAccess, type PremiumLearnChapter } from "@/lib/access/premiumLearnPolicy";

// Complete chapter notes that are published as one self-contained HTML file
// (text, figures, fonts and scripts inline). The files live in
// content/jee-advanced-notes and are listed in next.config.ts
// outputFileTracingIncludes so they ship with each route's function.
//
// Route handlers are not wrapped by layouts, so the premium rule is checked
// here: signed-out readers go to sign-in, readers without the programme go to
// pricing — the same outcome as requirePremiumLearnAccess in a chapter layout.
//
// The files are large (2.5–17 MB, mostly inline SVG) but compress ~10×, so
// each one is compressed once per server instance and kept in memory, and the
// browser may keep a private copy (revalidated by ETag) so reopening a chapter
// does not download it again. The access check still runs on every request.

export const HTML_NOTES_DIR = path.join(process.cwd(), "content", "jee-advanced-notes");

const NO_STORE = { "Cache-Control": "no-store" };

const brotli = promisify(brotliCompress);
const gzipAsync = promisify(gzip);

type Bytes = Uint8Array<ArrayBuffer>;
type PreparedFile = { raw: Bytes; br: Bytes; gz: Bytes; etag: string };
const prepared = new Map<string, Promise<PreparedFile>>();

// Printing is switched off for the notes: the files' own print buttons are
// hidden (kept in the DOM because the files' scripts look them up by id), the
// browser's print output is blank, and Ctrl/Cmd+P and window.print() do nothing.
const PRINT_BUTTONS = ['<span class="pill">A4 Print Styles · Offline</span>'];
const NO_PRINT = `<style id="sb-no-print">#print-notes,#printDoc{display:none!important}@media print{html,body{display:none!important}}</style><script id="sb-no-print-js">(function(){try{window.print=function(){};}catch(e){}document.addEventListener("keydown",function(e){if((e.ctrlKey||e.metaKey)&&(e.key==="p"||e.key==="P")){e.preventDefault();e.stopImmediatePropagation();}},true);})();</script>`;

export function withoutPrinting(html: string): string {
  let out = html;
  for (const button of PRINT_BUTTONS) out = out.split(button).join("");
  const head = out.search(/<head[^>]*>/i);
  if (head === -1) return NO_PRINT + out;
  const end = out.indexOf(">", head) + 1;
  return out.slice(0, end) + NO_PRINT + out.slice(end);
}

// Speed: two chapters did all their heavy script work at page load, freezing
// the page on phones (Kinetics ~18 s typesetting ~3,400 MathJax formulas;
// Bonding ~14 s booting and paginating 7 interactive modules). Both now do
// that work only for the part of the chapter near the screen.
const KINETICS_MATHJAX_CONFIG = String.raw`window.MathJax={tex:{inlineMath:[['$','$'],['\\(','\\)']],displayMath:[['$$','$$'],['\\[','\\]']]},options:{skipHtmlTags:['script','noscript','style','textarea','pre','code']}};`;
const KINETICS_MATHJAX_LAZY = String.raw`window.MathJax={tex:{inlineMath:[['$','$'],['\\(','\\)']],displayMath:[['$$','$$'],['\\[','\\]']]},options:{skipHtmlTags:['script','noscript','style','textarea','pre','code']},startup:{typeset:false,ready:function(){MathJax.startup.defaultReady();MathJax.startup.promise.then(function(){var q=[],busy=false,jump=null;function realign(){if(jump&&Date.now()-jump.t<6000){var el=document.getElementById(jump.id);if(el)el.scrollIntoView({block:'start'});}}function run(){if(busy||!q.length)return;busy=true;var els=q.splice(0,q.length);MathJax.typesetPromise(els).catch(function(){}).then(function(){busy=false;realign();if(q.length)setTimeout(run,0);});}document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var id=decodeURIComponent(a.getAttribute('href').slice(1));if(!id||!document.getElementById(id))return;e.preventDefault();jump={id:id,t:Date.now()};document.getElementById(id).scrollIntoView({block:'start'});history.replaceState(null,'','#'+id);},true);window.addEventListener('wheel',function(){jump=null;},{passive:true});window.addEventListener('touchmove',function(){jump=null;},{passive:true});if(location.hash){var h=decodeURIComponent(location.hash.slice(1));if(document.getElementById(h))jump={id:h,t:Date.now()};}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);q.push(e.target);}});run();},{rootMargin:'1500px 0px'});function collect(el,out){if(el.children.length>1&&el.getBoundingClientRect().height>2000){for(var i=0;i<el.children.length;i++)collect(el.children[i],out);}else out.push(el);}var t=[];document.querySelectorAll('#toc,.intro,section[data-chapter]').forEach(function(s){collect(s,t);});t.forEach(function(el){io.observe(el);});});}}};`;
const BONDING_MODULE_BOOT = "connectedCallback(){if(this.__done)return;this.__done=true;";
const BONDING_MODULE_LAZY_BOOT =
  "connectedCallback(){if(this.__done)return;if(!this.__go){__sbLazy(this);return;}this.__done=true;";
const BONDING_MODULE_DEFINE = "customElements.define('sb-native-chemistry-module'";
const BONDING_LAZY_OBSERVER =
  "const __sbIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.target.__boot)e.target.__boot();}),{rootMargin:'1500px 0px'});" +
  "function __sbLazy(el){if(el.__boot)return;el.__boot=()=>{if(el.__go)return;el.__go=true;__sbIO.unobserve(el);el.connectedCallback();};__sbIO.observe(el);}\n";
const BONDING_LINK_LOOKUP = "var m=art&&art.querySelector('sb-native-chemistry-module');";

// Speed: Qualitative Salt Analysis is ~10 MB of pre-typeset reactions
// (~170,000 page elements). The browser laid out every chapter before showing
// anything, then started the WebGL lab at the top of the page and decoded the
// embedded practice PDF, so the page sat frozen for several seconds. Now only
// the chapters near the screen are laid out (content-visibility), and the 3D
// films/labs and the PDF start once the text is on screen and the page is idle.
const SALT_BOOT = "\nboot();\n";
const SALT_LAZY_BOOT =
  "\n(function(){var go=function(){(window.requestIdleCallback||function(f){setTimeout(f,200);})(boot,{timeout:1500});};if(document.readyState==='complete')go();else window.addEventListener('load',go,{once:true});})();\n";
// Skipped chapters use an estimated height until they are drawn, so a smooth
// scroll to a far heading would stop short. In-page links therefore jump
// instantly and re-align for a moment while the chapters around the target
// are drawn; scrolling by the reader cancels the re-align.
const SALT_JUMP = `<script id="sb-jump">(function(){var jump=null;function align(){if(!jump)return;var el=document.getElementById(jump.id);if(!el||Date.now()-jump.t>2500){jump=null;return;}el.scrollIntoView({block:'start',behavior:'instant'});requestAnimationFrame(align);}function go(id){jump={id:id,t:Date.now()};align();}document.addEventListener('click',function(e){if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey)return;var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var id=decodeURIComponent(a.getAttribute('href').slice(1));if(!id||!document.getElementById(id))return;e.preventDefault();history.pushState(null,'','#'+id);go(id);},false);window.addEventListener('popstate',function(){var id=decodeURIComponent(location.hash.slice(1));if(id&&document.getElementById(id))go(id);});['wheel','touchstart','keydown'].forEach(function(t){window.addEventListener(t,function(){jump=null;},{passive:true});});window.addEventListener('load',function(){var id=decodeURIComponent(location.hash.slice(1));if(id&&document.getElementById(id))go(id);},{once:true});})();</script>`;
const SALT_PDF_START = "(function(){var b=atob(";
const SALT_PDF_LAZY_START = "window.__sbPdf=(function(){if(window.PRACTICE_URL)return;var b=atob(";
const SALT_PDF_END = "if(a)a.href=window.PRACTICE_URL;})();";
const SALT_PDF_LAZY_END =
  "if(a)a.href=window.PRACTICE_URL;});" +
  "document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.practice-jump,#practiceDownload'))window.__sbPdf();},true);" +
  "window.addEventListener('load',function(){setTimeout(function(){(window.requestIdleCallback||function(f){setTimeout(f,0);})(window.__sbPdf,{timeout:4000});},2500);},{once:true});";

// Per-chapter clean-up: remove filler text (format notes, "offline" labels,
// feature counts) and the search boxes, and give the Kinetics top bar a clean
// title. Elements that the files' scripts look up are hidden, not deleted.
type Polish = { remove?: (string | RegExp)[]; replace?: [string, string][]; css?: string };
const POLISH: Record<string, Polish> = {
  "chemical-kinetics.html": {
    replace: [
      ['<div class="brand">CHEMICAL KINETICS</div>', '<div class="brand">Chemical Kinetics</div>'],
      [KINETICS_MATHJAX_CONFIG, KINETICS_MATHJAX_LAZY],
    ],
    css:
      ".topbar .controls,.intro p{display:none!important}" +
      ".topbar{background:rgba(255,255,255,.9)!important;-webkit-backdrop-filter:saturate(1.4) blur(10px);backdrop-filter:saturate(1.4) blur(10px);border-bottom:1px solid #e7eaf3!important;box-shadow:0 1px 12px rgba(30,41,90,.06);padding:14px max(20px,calc((100vw - 1480px)/2))!important}" +
      ".topbar .brand{display:flex;align-items:center;gap:12px;font-size:1.06rem!important;font-weight:700!important;letter-spacing:.015em!important;color:#25226b!important}" +
      ".topbar .brand::before{content:'';width:6px;height:24px;border-radius:3px;background:linear-gradient(180deg,#4f46e5,#0d9488)}" +
      ".intro{padding-bottom:8px}html{scroll-behavior:auto!important}section[data-chapter],[id]{scroll-margin-top:76px!important}",
  },
  "chemical-bonding.html": {
    remove: [
      "<small>SYNERGIC BOND · JEE ADVANCED · OFFLINE TEXTBOOK</small>",
      /<p>Comprehensive JEE Advanced learning edition:[^<]*<\/p>/,
      /<span class="pill">(?:29 chapters · continuous navigation|271 Subtopic Entries|540 Numbered Worked-Example Entries|18 Canvas Demonstrations \+ SVG Figures)<\/span>/g,
    ],
    replace: [
      [BONDING_MODULE_BOOT, BONDING_MODULE_LAZY_BOOT],
      [BONDING_MODULE_DEFINE, BONDING_LAZY_OBSERVER + BONDING_MODULE_DEFINE],
      // A link into a module that has not started yet starts it first.
      [BONDING_LINK_LOOKUP, BONDING_LINK_LOOKUP + "if(m&&m.__boot)m.__boot();"],
    ],
    css: "aside>#search,#chapterSearch,.sidebar-small{display:none!important}sb-native-chemistry-module:not([data-status]){min-height:480px}",
  },
  "salt-analysis.html": {
    replace: [
      [SALT_BOOT, SALT_LAZY_BOOT],
      ["</body>", SALT_JUMP + "</body>"],
      [SALT_PDF_START, SALT_PDF_LAZY_START],
      [SALT_PDF_END, SALT_PDF_LAZY_END],
    ],
    css: "main>section.chapter,main>section.entry{content-visibility:auto;contain-intrinsic-size:auto 4000px}",
  },
  "solid-state-textbook.html": {
    replace: [["<h1>Solid State — Complete</h1>", "<h1>Solid State</h1>"]],
    remove: ['<p class="meta">JEE Advanced Physical Chemistry · Synergic Bond · everything in one file</p>'],
    css: ".tb-search{display:none!important}",
  },
};

export function polishNotes(html: string, fileName: string): string {
  const polish = POLISH[fileName];
  let out = withoutPrinting(html);
  if (!polish) return out;
  for (const item of polish.remove ?? []) {
    out = typeof item === "string" ? out.split(item).join("") : out.replace(item, "");
  }
  for (const [from, to] of polish.replace ?? []) out = out.split(from).join(to);
  if (polish.css) {
    // Appended at the end of <head> so it wins over the file's own styles.
    const style = `<style id="sb-polish">${polish.css}</style>`;
    const close = out.search(/<\/head>/i);
    out = close === -1 ? style + out : out.slice(0, close) + style + out.slice(close);
  }
  return out;
}

async function prepare(absPath: string): Promise<PreparedFile> {
  return prepareHtml(await readFile(absPath, "utf8"), path.basename(absPath));
}

async function prepareHtml(html: string, fileName: string): Promise<PreparedFile> {
  const raw = Buffer.from(polishNotes(html, fileName), "utf8");
  const [br, gz] = await Promise.all([
    brotli(raw, {
      params: {
        [zlibConstants.BROTLI_PARAM_QUALITY]: 6,
        [zlibConstants.BROTLI_PARAM_SIZE_HINT]: raw.length,
      },
    }),
    gzipAsync(raw, { level: 6 }),
  ]);
  const etag = `"${createHash("sha1").update(raw).digest("base64url").slice(0, 27)}"`;
  return { raw: new Uint8Array(raw), br: new Uint8Array(br), gz: new Uint8Array(gz), etag };
}

function getPrepared(absPath: string): Promise<PreparedFile> {
  let entry = prepared.get(absPath);
  if (!entry) {
    entry = prepare(absPath);
    entry.catch(() => prepared.delete(absPath));
    prepared.set(absPath, entry);
  }
  return entry;
}

/** Send a large HTML file compressed, with a private browser cache and ETag revalidation. */
export async function sendHtmlFile(request: Request, absPath: string): Promise<Response> {
  let file: PreparedFile;
  try {
    file = await getPrepared(absPath);
  } catch {
    return new Response("Not found", { status: 404, headers: NO_STORE });
  }
  return sendPrepared(request, file);
}

function sendPrepared(request: Request, file: PreparedFile): Response {
  const headers: Record<string, string> = {
    "Content-Type": "text/html; charset=utf-8",
    // Private: never stored by shared caches/CDN. The browser keeps it for an
    // hour, then revalidates with the ETag (a 304 costs no download).
    "Cache-Control": "private, max-age=3600, must-revalidate",
    ETag: file.etag,
    Vary: "Accept-Encoding, Cookie",
    "X-Content-Type-Options": "nosniff",
  };
  const ifNoneMatch = request.headers.get("if-none-match");
  if (ifNoneMatch && ifNoneMatch.split(",").some((tag) => tag.trim().replace(/^W\//, "") === file.etag)) {
    return new Response(null, { status: 304, headers });
  }
  const accept = request.headers.get("accept-encoding") ?? "";
  if (/\bbr\b/.test(accept)) {
    return new Response(file.br, { headers: { ...headers, "Content-Encoding": "br" } });
  }
  if (/\bgzip\b/.test(accept)) {
    return new Response(file.gz, { headers: { ...headers, "Content-Encoding": "gzip" } });
  }
  return new Response(file.raw, { headers });
}

/** Null when the reader may see the chapter, otherwise the redirect to send. */
async function premiumRedirect(request: Request, chapter: PremiumLearnChapter): Promise<Response | null> {
  const { pathname } = new URL(request.url);
  const { hasUser, keys } = await getUserEntitlements();
  if (!hasUser) {
    return Response.redirect(new URL(signinRedirect(pathname), request.url), 307);
  }
  if (!hasPremiumLearnAccess(keys, chapter)) {
    return Response.redirect(new URL(`/pricing?next=${encodeURIComponent(pathname)}`, request.url), 307);
  }
  return null;
}

export async function serveGatedHtmlNotes(
  request: Request,
  file: string,
  chapter: PremiumLearnChapter,
): Promise<Response> {
  return (await premiumRedirect(request, chapter)) ?? sendHtmlFile(request, path.join(HTML_NOTES_DIR, file));
}

// Files that must not be in the repository are kept in a private Supabase
// Storage bucket and read with the service-role key after the premium check.
// A copy is kept for ten minutes, so a newly uploaded version shows up soon.
export const PREMIUM_FILES_BUCKET = "premium-files";
const STORAGE_TTL_MS = 10 * 60 * 1000;
const stored = new Map<string, { at: number; file: Promise<PreparedFile> }>();

async function downloadStored(name: string): Promise<PreparedFile> {
  const admin = createAdminClient();
  if (!admin) throw new Error("storage is not configured");
  const { data, error } = await admin.storage.from(PREMIUM_FILES_BUCKET).download(name);
  if (error || !data) throw error ?? new Error("empty download");
  return prepareHtml(await data.text(), name);
}

export async function serveGatedStoredHtml(
  request: Request,
  name: string,
  chapter: PremiumLearnChapter,
): Promise<Response> {
  const redirect = await premiumRedirect(request, chapter);
  if (redirect) return redirect;
  let entry = stored.get(name);
  if (!entry || Date.now() - entry.at > STORAGE_TTL_MS) {
    entry = { at: Date.now(), file: downloadStored(name) };
    stored.set(name, entry);
  }
  try {
    return sendPrepared(request, await entry.file);
  } catch (error) {
    if (stored.get(name) === entry) stored.delete(name);
    console.error(`premium file ${name}: download failed`, error);
    return new Response("This page is not available right now.", { status: 503, headers: NO_STORE });
  }
}

import type { NextConfig } from "next";

// Production security headers. Applied to every route via source "/:path*".
//
// A Content-Security-Policy is deliberately NOT set here yet: a correct CSP has
// to allow Next.js inline/hydration scripts, Supabase, the Razorpay checkout
// iframe, and Vercel Analytics, and shipping an untested policy would break
// checkout or auth. CSP is tracked as a production follow-up (see the Codex
// handover) so it can be rolled out in Report-Only mode first.
const securityHeaders: { key: string; value: string }[] = [
  // Stop browsers MIME-sniffing a response away from the declared content-type.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Clickjacking protection — the app must not be embedded in a foreign frame.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Don't leak full URLs (which can carry ?next=…/ids) to other origins.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Least-privilege browser features. Camera is allowed same-origin for
  // Snap & Solve image capture; microphone and geolocation are disabled.
  { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=()" },
  // Legacy XSS auditor off (modern browsers ignore; avoids known bypass issues).
  { key: "X-XSS-Protection", value: "0" },
];

// HSTS only in production — never send it in dev/preview over plain HTTP.
if (process.env.NODE_ENV === "production") {
  securityHeaders.push({
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  });
}

const nextConfig: NextConfig = {
  // Don't advertise the framework/version.
  poweredByHeader: false,
  // Isomerism PDFs/HTML are read from disk by a gated route handler; make sure
  // they are bundled into that serverless function.
  outputFileTracingIncludes: {
    "/learn/solid-state/textbook": ["./content/solid-state-html/solid-state-textbook.html"],
    // JEE Advanced complete chapter notes, one self-contained HTML file per route.
    "/learn/jee-advanced/complete-notes/chemical-bonding": ["./content/jee-advanced-notes/chemical-bonding.html"],
    "/learn/jee-advanced/complete-notes/chemical-kinetics": ["./content/jee-advanced-notes/chemical-kinetics.html"],
    "/learn/jee-advanced/complete-notes/coordination-compounds": ["./content/jee-advanced-notes/coordination-compounds.html"],
    "/learn/jee-advanced/complete-notes/hydrocarbons/alkanes": ["./content/jee-advanced-notes/alkanes.html"],
    "/learn/jee-advanced/complete-notes/hydrocarbons/alkenes-alkynes": ["./content/jee-advanced-notes/alkenes-alkynes.html"],
    "/learn/jee-advanced/complete-notes/hydrocarbons/aromatic-substitution": ["./content/jee-advanced-notes/aromatic-substitution.html"],
    "/learn/jee-advanced/complete-notes/hydrocarbons/aromatic-substitution-assignment": ["./content/jee-advanced-notes/aromatic-substitution-assignment.html"],
    "/learn/jee-advanced/complete-notes/hydrocarbons/aromatic-substitution-practice-part-1": ["./content/jee-advanced-notes/aromatic-substitution-practice-part-1.html"],
    "/learn/jee-advanced/complete-notes/hydrocarbons/aromatic-substitution-practice-part-2": ["./content/jee-advanced-notes/aromatic-substitution-practice-part-2.html"],
    "/learn/jee-advanced/complete-notes/elimination-reactions": ["./content/jee-advanced-notes/elimination-reactions.html"],
    "/learn/jee-advanced/complete-notes/isomerism": ["./content/jee-advanced-notes/isomerism.html"],
    "/learn/jee-advanced/complete-notes/chemistry-in-everyday-life": ["./content/jee-advanced-notes/chemistry-in-everyday-life.html"],
    "/learn/jee-advanced/complete-notes/salt-analysis": ["./content/jee-advanced-notes/salt-analysis.html"],
    "/learn/jee-advanced/complete-notes/surface-chemistry": ["./content/jee-advanced-notes/surface-chemistry.html"],
    "/learn/jee-advanced/complete-notes/metallurgy": ["./content/jee-advanced-notes/metallurgy.html"],
    "/learn/jee-advanced/complete-notes/s-block": ["./content/jee-advanced-notes/s-block.html"],
    "/learn/jee-advanced/complete-notes/p-block": ["./content/jee-advanced-notes/p-block.html"],
    "/learn/jee-advanced/complete-notes/hydrogen": ["./content/jee-advanced-notes/hydrogen.html"],
    "/learn/jee-advanced/complete-notes/media-gallery": ["./content/jee-advanced-notes/media-gallery.html"],
    "/learn/jee-advanced/complete-notes/alcohols-phenols-ethers": ["./content/jee-advanced-notes/alcohols-phenols-ethers.html"],
    "/learn/jee-advanced/complete-notes/polymers": ["./content/jee-advanced-notes/polymers.html"],
    "/learn/jee-advanced/complete-notes/biomolecules": ["./content/jee-advanced-notes/biomolecules.html"],
    "/learn/jee-advanced/complete-notes/environmental-chemistry": ["./content/jee-advanced-notes/environmental-chemistry.html"],
    "/learn/jee-advanced/complete-notes/d-and-f-block": ["./content/jee-advanced-notes/d-and-f-block.html"],
    "/learn/jee-advanced/complete-notes/thermodynamics": ["./content/jee-advanced-notes/thermodynamics.html"],
    "/learn/jee-advanced/complete-notes/general-organic-chemistry": ["./content/jee-advanced-notes/general-organic-chemistry.html"],
    "/learn/isomerism/files/[...path]": ["./content/isomerism-resources/**/*"],
    "/notes/assignments/[chapter]/[...path]": ["./content/assignments/**/*"],
  },
  // This repository is a standalone Next.js app. Without an explicit root,
  // Turbopack walks up to an unrelated parent lockfile, increasing file-system
  // watching and invalidating more of its cache than necessary.
  turbopack: {
    root: __dirname,
  },
  // The old p-Block pages (hub + six Group 13-18 chapters) were replaced by one
  // complete chapter. Assignment PDFs are still served by /notes/assignments.
  async redirects() {
    const pBlock = "/learn/jee-advanced/complete-notes/p-block";
    const old = "p-block|boron-family|carbon-family|nitrogen-family|oxygen-family|halogen-family|noble-gases";
    return [
      { source: "/notes/:family(boron-family|carbon-family|nitrogen-family|oxygen-family|halogen-family)/assignments", destination: "/notes/p-block-assignments", permanent: false },
      { source: `/notes/:family(${old})`, destination: pBlock, permanent: false },
      { source: `/notes/:family(${old})/:rest*`, destination: pBlock, permanent: false },
      // Old Hydrogen lessons → the complete Hydrogen notes. Figures (.svg) stay public.
      { source: "/notes/hydrogen", destination: "/learn/jee-advanced/complete-notes/hydrogen", permanent: false },
      { source: "/notes/hydrogen/:part(part\\d+)", destination: "/learn/jee-advanced/complete-notes/hydrogen", permanent: false },
    ];
  },
  // Android app verification file (see app/api/android/assetlinks/route.ts).
  async rewrites() {
    return [
      { source: "/.well-known/assetlinks.json", destination: "/api/android/assetlinks" },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      // The notes and learn routes are per-user and entitlement gated — they
      // must never be served from a browser, bfcache, App Router client cache,
      // or CDN copy, or a reader can be stuck on a pre-deploy version of a
      // chapter (stale lesson list, old rendering) after a deploy, even after a
      // hard refresh. Force a revalidation on every navigation.
      ...["/notes/:path*", "/learn/:path*"].map((source) => ({
        source,
        headers: [
          { key: "Cache-Control", value: "no-store, must-revalidate" },
          { key: "CDN-Cache-Control", value: "no-store" },
          { key: "Vercel-CDN-Cache-Control", value: "no-store" },
        ],
      })),
    ];
  },
};

export default nextConfig;

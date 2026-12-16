// The verified standalone HTML is stored in ordered UTF-8 chunks to keep uploads manageable.
import p1 from "./_content/part01";
import p2 from "./_content/part02";
import p3 from "./_content/part03";
import p4 from "./_content/part04";
import p5 from "./_content/part05";
import p6 from "./_content/part06";
import p7 from "./_content/part07";
import p8 from "./_content/part08";
import p9 from "./_content/part09";
import p10 from "./_content/part10";
import p11 from "./_content/part11";
import p12 from "./_content/part12";
import p13 from "./_content/part13";
import p14 from "./_content/part14";
import p15 from "./_content/part15";

export const dynamic = "force-static";

export function GET() {
  return new Response([p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13, p14, p15].join(""), {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store" },
  });
}

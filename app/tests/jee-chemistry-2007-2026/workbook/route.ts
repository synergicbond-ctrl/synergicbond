import a from "../analysis/_content/part01";
import b from "../analysis/_content/part02";

export const dynamic = "force-static";
export function GET() {
 const match = (a+b).match(/const workbookB64=(\[[\s\S]*?\])\.join\(''\);/);
 if (!match) return new Response("Workbook not found", {status:404});
 const parts: string[] = JSON.parse(match[1]);
 const bytes = new Uint8Array(Buffer.from(parts.join(""), "base64"));
 return new Response(bytes, {headers: {"Content-Type":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet","Content-Disposition": "attachment; filename=JEE_Chemistry_2007-2026_Advanced_Analysis.xlsx","Cache-Control":"private, no-store"}});
}

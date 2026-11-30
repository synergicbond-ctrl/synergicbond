import { serveGatedHtmlNotes } from "@/lib/notes/htmlNotes";

// p-Block Elements: complete notes for Groups 13 to 18, with 34 live 3D molecules. One self-contained
// HTML file. It replaces the old /notes/p-block pages for every programme, so NEET, JEE Main and
// JEE Advanced can all open it (see "entrance-notes" in lib/access/premiumLearnPolicy.ts).
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return serveGatedHtmlNotes(request, "p-block.html", "entrance-notes");
}

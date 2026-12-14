import { serveGatedHtmlNotes } from "@/lib/notes/htmlNotes";

// Hydrogen: complete notes (22 sections in 8 lessons, 1,840 formulas, 33 figures) in the
// s-/p-Block style. One self-contained HTML file. It replaces the old /notes/hydrogen
// lessons for every programme, so NEET, JEE Main and JEE Advanced can all open it.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return serveGatedHtmlNotes(request, "hydrogen.html", "entrance-notes");
}

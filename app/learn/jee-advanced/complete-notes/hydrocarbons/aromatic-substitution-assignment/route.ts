import { serveGatedHtmlNotes } from "@/lib/notes/htmlNotes";

// Hydrocarbons, Aromatic substitution (EAS and NAS): 400-question assignment with answer key and worked solutions, one self-contained HTML file — JEE Advanced only.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return serveGatedHtmlNotes(request, "aromatic-substitution-assignment.html", "jee-advanced-notes");
}

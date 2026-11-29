import { serveGatedHtmlNotes } from "@/lib/notes/htmlNotes";

// Hydrocarbons, Aromatic substitution: 160-question EAS practice sheet, Part 2 (Days 4–5, Q91–Q160) with answer key, one self-contained HTML file — JEE Advanced only.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return serveGatedHtmlNotes(request, "aromatic-substitution-practice-part-2.html", "jee-advanced-notes");
}

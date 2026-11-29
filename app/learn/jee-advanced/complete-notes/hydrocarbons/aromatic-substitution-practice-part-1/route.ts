import { serveGatedHtmlNotes } from "@/lib/notes/htmlNotes";

// Hydrocarbons, Aromatic substitution: 160-question EAS practice sheet, Part 1 (Days 1–3, Q1–Q90) with answer key, one self-contained HTML file — JEE Advanced only.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return serveGatedHtmlNotes(request, "aromatic-substitution-practice-part-1.html", "jee-advanced-notes");
}

import { serveGatedHtmlNotes } from "@/lib/notes/htmlNotes";

// s-Block Elements: complete notes for Groups 1 and 2. One self-contained HTML file, JEE Advanced only.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return serveGatedHtmlNotes(request, "s-block.html", "jee-advanced-notes");
}

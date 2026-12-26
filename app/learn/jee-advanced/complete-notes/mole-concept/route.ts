import { serveGatedStoredHtml } from "@/lib/notes/htmlNotes";

// Mole Concept: the complete chapter, JEE Advanced only. The file is kept in
// private Supabase Storage and must not be added to this repository.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return serveGatedStoredHtml(request, "mole-concept.html", "jee-advanced-notes");
}

import { serveGatedStoredHtml } from "@/lib/notes/htmlNotes";

// Mole Concept exercise: 420 questions, JEE Advanced only. The file is kept in
// private Supabase Storage and must not be added to this repository.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return serveGatedStoredHtml(request, "mole-concept-exercise.html", "jee-advanced-notes");
}

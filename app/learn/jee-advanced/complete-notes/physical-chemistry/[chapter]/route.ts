import { serveGatedStoredHtml } from "@/lib/notes/htmlNotes";
import { PHYSICAL_CHEMISTRY_CHAPTERS } from "@/lib/notes/physicalChemistry";

export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: { params: Promise<{ chapter: string }> }) {
  const { chapter } = await params;
  const entry = PHYSICAL_CHEMISTRY_CHAPTERS.find((c) => c.slug === chapter);
  if (!entry) return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  return serveGatedStoredHtml(request, entry.file, "jee-advanced-notes");
}

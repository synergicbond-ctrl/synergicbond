import { AppShell } from "@/components/AppShell";
import { requirePaidContent } from "@/lib/auth/guards";
import { FAMILY_ASSIGNMENTS } from "@/lib/assignments/registry";

export const metadata = { title: "p-Block Assignments | SYNERGIC BOND" };
export const dynamic = "force-dynamic";

const NOTES = "/learn/jee-advanced/complete-notes/p-block";

// All p-Block group assignments on one page. They used to sit under each old
// Group 13-17 chapter, which now redirect to the complete p-Block notes.
export default async function Page() {
  await requirePaidContent("/notes/p-block-assignments");
  return (
    <AppShell
      discipline="JEE Inorganic Chemistry"
      chapterTitle="p-Block Assignments"
      chapterSlug="p-block-assignments"
      description="Group 13 to 17 question papers, answer keys and solutions."
      free={false}
      tabs={[
        { label: "Complete notes", href: NOTES, active: false },
        { label: "Assignments", href: "/notes/p-block-assignments", active: true },
      ]}
    >
      <div className="mx-auto max-w-3xl space-y-8">
        {Object.entries(FAMILY_ASSIGNMENTS).map(([chapter, info]) => (
          <section key={chapter}>
            <h2 className="text-lg text-[var(--foreground)]">{info.title}</h2>
            <p className="mt-1 text-sm text-[var(--text-body)]">{info.blurb}</p>
            <ul className="mt-3 space-y-3">
              {info.items.map((item) => (
                <li key={item.file}>
                  <a
                    href={`/notes/assignments/${chapter}/${item.file}`}
                    target="_blank"
                    rel="noopener"
                    className="block rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition hover:border-[var(--accent)]"
                  >
                    <span className="text-xs uppercase tracking-wide text-[var(--accent)]">PDF</span>
                    <span className="mt-1 block text-base text-[var(--foreground)]">{item.title}</span>
                    <span className="mt-1 block text-sm text-[var(--text-body)]">{item.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </AppShell>
  );
}

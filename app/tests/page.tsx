import TestEngine from "@/components/tests/TestEngine";

export const metadata = {
  title: "Chemistry Tests — SYNERGIC BOND",
  description: "Quick, chapter, PYQ and custom chemistry tests with timers, question palette, saved attempts and detailed review.",
};

export default function TestsPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-12">
        <a href="/tests/jee-chemistry-2007-2026" className="mb-6 block rounded-lg border border-cyan-700 bg-[var(--surface)] p-5 transition hover:border-cyan-400">
          <div className="text-xs font-bold uppercase tracking-widest text-cyan-400">Previous-year practice</div>
          <h2 className="mt-2 text-xl font-bold text-white">JEE Chemistry 2007–2026</h2>
          <p className="mt-1 text-sm text-zinc-400">40 paper-wise tests · 766 questions · 60 minutes per paper · instant score and performance analysis</p>
          <span className="mt-3 inline-block text-sm font-bold text-cyan-400">Open practice papers →</span>
        </a>
        <a href="/tests/jee-chemistry-2007-2026/analysis" className="mb-6 inline-flex items-center rounded-lg border border-cyan-700 px-4 py-3 text-sm font-semibold text-cyan-400 hover:border-cyan-400">View 20-year chemistry analysis and Excel workbook →</a>
        <TestEngine />
      </div>
    </main>
  );
}

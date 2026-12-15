"use client";

import { useMemo, useState } from "react";
import { HISTORICAL_QUESTIONS as QUESTIONS } from "@/lib/pyq/advancedHistoricalQuestions";
import { HISTORICAL_CHAPTERS, HISTORICAL_YEARS, HISTORICAL_FORMATS, HISTORICAL_DIFFICULTY } from "@/lib/pyq/advancedHistorical";

const chapters = Array.from(new Set(QUESTIONS.map(q => q.chapter))).sort();
const totalMarks = QUESTIONS.reduce((sum,q) => sum + q.marks,0);
const topicCount = new Set(QUESTIONS.map(q => q.topic)).size;
const panel = "rounded-lg border border-white/10 bg-white/[0.025] p-4 sm:p-6";
const control = "w-full rounded-md border border-white/15 bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)]";

export default function AdvancedHistoricalTab() {
  const [chapter,setChapter] = useState("");
  const [topic,setTopic] = useState("");
  const [year,setYear] = useState("");
  const [query,setQuery] = useState("");
  const [view,setView] = useState<"index"|"analysis">("index");
  const topics = useMemo(() => Array.from(new Set(QUESTIONS.filter(q => !chapter || q.chapter===chapter).map(q => q.topic))).sort(),[chapter]);
  const rows = useMemo(() => QUESTIONS.filter(q => (!chapter || q.chapter===chapter) && (!topic || q.topic===topic) && (!year || q.year===Number(year)) && (!query.trim() || [q.chapter,q.topic,q.type,q.ref,q.secondary].some(v => v.toLowerCase().includes(query.trim().toLowerCase())))),[chapter,topic,year,query]);
  const groups = useMemo(() => {
    const map = new Map<string,Map<string,typeof rows>>();
    for(const q of rows) {
      if(!map.has(q.chapter)) map.set(q.chapter,new Map());
      const t = map.get(q.chapter)!;
      if(!t.has(q.topic)) t.set(q.topic,[]);
      t.get(q.topic)!.push(q);
    }
    return Array.from(map.entries()).sort(([a],[b])=>a.localeCompare(b)).map(([name,topics])=>({name,topics:Array.from(topics.entries()).sort(([a],[b])=>a.localeCompare(b)),count:Array.from(topics.values()).reduce((s,qs)=>s+qs.length,0)}));
  },[rows]);
  const ranking=useMemo(()=>HISTORICAL_CHAPTERS.map(c=>({...c,total:c.questions.reduce((a,b)=>a+b,0),totalMarks:c.marks.reduce((a,b)=>a+b,0)})).sort((a,b)=>b.totalMarks-a.totalMarks),[]);
  return <section className="space-y-6">
    <header className="space-y-2">
      <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">JEE Advanced · Chemistry</p>
      <h2 className="font-display text-3xl sm:text-4xl">Historical PYQ Library</h2>
      <p className="text-sm text-white/60">2019–2026 · Chapter and topic index of the supplied historical dataset, separate from the solved-question bank.</p>
    </header>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {[[QUESTIONS.length,"Question references"],[topicCount,"Distinct topic labels"],[chapters.length,"Chapter categories"],[totalMarks,"Available marks"]].map(([n,label])=><div key={label} className={panel}><div className="font-display text-3xl text-[var(--accent)]">{n}</div><div className="mt-1 text-xs text-white/65">{label}</div></div>)}
    </div>
    <div className="flex flex-wrap gap-2">
      {(["index","analysis"] as const).map(v=><button key={v} type="button" aria-pressed={view===v} onClick={()=>setView(v)} className={"rounded-md border px-4 py-2 text-sm "+(view===v?"border-[var(--accent)] text-[var(--accent)]":"border-white/15 text-white/70")}>{v==="index"?"Topic-wise questions":"Chapter weightage & trends"}</button>)}
      <a className="ml-auto self-center text-sm text-[var(--accent)] underline underline-offset-4" href="https://jeeadv.ac.in/archive.html" target="_blank" rel="noopener noreferrer">Official question papers ↗</a>
    </div>
    {view==="index" ? <>
      <div className={panel+" space-y-4"}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="space-y-1 text-xs text-white/65">Chapter<select className={control} value={chapter} onChange={e=>{setChapter(e.target.value);setTopic("");}}><option value="">All chapters</option>{chapters.map(c=><option key={c}>{c}</option>)}</select></label>
          <label className="space-y-1 text-xs text-white/65">Topic<select className={control} value={topic} onChange={e=>setTopic(e.target.value)}><option value="">All topics</option>{topics.map(t=><option key={t}>{t}</option>)}</select></label>
          <label className="space-y-1 text-xs text-white/65">Year<select className={control} value={year} onChange={e=>setYear(e.target.value)}><option value="">All years</option>{HISTORICAL_YEARS.map(y=><option key={y}>{y}</option>)}</select></label>
          <label className="space-y-1 text-xs text-white/65">Search<input className={control} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Concept, type or reference"/></label>
        </div>
        <div className="flex items-center justify-between gap-3 text-sm"><span aria-live="polite">{rows.length} question references · {rows.reduce((s,q)=>s+q.marks,0)} marks</span><button type="button" className="text-[var(--accent)] underline" onClick={()=>{setChapter("");setTopic("");setYear("");setQuery("");}}>Reset filters</button></div>
      </div>
      {groups.length===0 && <p className="text-sm text-white/60">No matching questions.</p>}
      {groups.map(group=><details key={group.name} open={Boolean(chapter||topic||query)} className={panel}>
        <summary className="cursor-pointer font-display text-xl">{group.name} <span className="ml-2 font-sans text-xs text-white/60">{group.count} questions</span></summary>
        <div className="mt-4 space-y-5">{group.topics.map(([label,qs])=><div key={label} className="border-t border-white/10 pt-4">
          <h3 className="text-base font-semibold">{label} <span className="text-xs font-normal text-white/50">({qs.length})</span></h3>
          <div className="mt-2 divide-y divide-white/10">{qs.map(q=><article key={q.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:justify-between sm:items-start">
            <div className="min-w-0 space-y-1"><p className="text-sm">{q.type}</p><p className="text-xs text-white/55">{q.ref} · {q.format} · {q.marks} marks · {q.difficulty}</p>{q.secondary&&<p className="text-xs text-white/50">Related chapter: {q.secondary}</p>}</div>
            <a href={q.url} target="_blank" rel="noopener noreferrer" className="shrink-0 text-sm text-[var(--accent)] underline underline-offset-4" aria-label={"Open question "+q.ref+" on PYQSide"}>View original ↗</a>
          </article>)}</div>
        </div>)}</div>
      </details>)}
    </> : <>
      <div className={panel+" overflow-x-auto"}>
        <h3 className="mb-4 font-display text-xl">Chapter weightage</h3>
        <table className="w-full text-sm text-left"><thead><tr className="border-b border-white/15 text-white/65"><th className="py-2 pr-4">Chapter</th>{HISTORICAL_YEARS.map(y=><th key={y} className="px-2 text-right">{y}</th>)}<th className="px-2 text-right">Total Qs</th><th className="px-2 text-right">Marks</th><th className="px-2 text-right">Share</th></tr></thead><tbody>{ranking.map(c=><tr key={c.chapter} className="border-b border-white/10"><td className="min-w-[220px] py-2 pr-4">{c.chapter}</td>{c.questions.map((n,i)=><td key={i} className="px-2 text-right tabular-nums">{n}</td>)}<td className="px-2 text-right">{c.total}</td><td className="px-2 text-right">{c.totalMarks}</td><td className="px-2 text-right">{(100*c.totalMarks/totalMarks).toFixed(1)}%</td></tr>)}</tbody></table>
        <p className="mt-3 text-xs text-white/55">Year columns show question counts; share is the chapter’s fraction of historical full marks, not a forecast.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">{[["Question formats",HISTORICAL_FORMATS],["Difficulty tags (source estimates)",HISTORICAL_DIFFICULTY]].map(([title,values])=><div key={String(title)} className={panel}><h3 className="mb-3 font-display text-xl">{String(title)}</h3>{(values as ReadonlyArray<readonly [string,number]>).map(([label,n])=><div key={label} className="mb-3"><div className="flex justify-between gap-2 text-xs"><span>{label}</span><span>{n}</span></div><div className="mt-1 h-1.5 rounded bg-white/10"><div className="h-full rounded bg-[var(--accent)]" style={{width:(100*n/QUESTIONS.length)+"%"}}/></div></div>)}</div>)}</div>
    </>}
    <p className="text-xs leading-relaxed text-white/55">Source: supplied JEE Advanced PYQ Analysis 2019–2026 workbook. Topic labels, difficulty and question numbering are inherited from that dataset (some later-paper references use text matching or shared-stem ordering). Individual external links and official numbering have not been independently verified. Full stems, figures, options and answer keys are not reproduced here; consult the linked question or official paper.</p>
  </section>;
}

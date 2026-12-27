// ─────────────────────────────────────────────────────────────────────────────
// Premium Program Spec SSOT — the learning-engine layer for the three
// entrance programs (NEET · JEE Main · JEE Advanced). Strictly additive over
// lib/programs.ts (hub catalogue stays untouched): this file defines
//   • which verified PYQ exam each program locks to,
//   • the program's question-type matrix — every type is honestly labelled by
//     its SOURCE: "bank" (verified PYQ bank, auto-graded), "ai-numeric"
//     (AI-generated, auto-graded numerically) or "ai-self" (AI-generated,
//     model answer revealed, self-graded — exotic formats are never fake
//     auto-graded),
//   • the chapter → PYQ-bank chapter mapping for the 30 master-syllabus
//     chapters (explicit, no fuzzy matching; unmapped = honest empty),
//   • authored premium-notes routes, and the expected-time heuristic used by
//     Speed Analysis and the per-question meta strip (labelled as derived).
// ─────────────────────────────────────────────────────────────────────────────

import type { PYQExam, PYQChapter, PYQQuestion, PYQDifficulty } from "@/lib/pyq";

export type EngineSlug = "neet" | "jee-main" | "jee-advanced";

export const ENGINE_SLUGS: EngineSlug[] = ["neet", "jee-main", "jee-advanced"];

export function isEngineSlug(slug: string): slug is EngineSlug {
  return (ENGINE_SLUGS as string[]).includes(slug);
}

// ── Question-type matrix ──────────────────────────────────────────────────────

export type QTypeSource = "bank" | "ai-numeric" | "ai-self";

export interface EngineQType {
  key: string;
  label: string;
  source: QTypeSource;
  /** bank types: the PYQ questionType to filter on. */
  pyqType?: PYQQuestion["questionType"];
  /** bank types: extra predicate (e.g. statement-style, NCERT-based). */
  predicate?: "statement" | "ncertDirect";
  /** ai-numeric types: answer format the generator/grader enforces. */
  format?: "integer" | "numerical" | "decimal" | "scientific";
  /** ai-self types: the exotic pattern for the generator. */
  pattern?: "multi-correct" | "matrix-match" | "list-match" | "paragraph" | "numerical-response" | "challenge";
  blurb: string;
}

const NEET_TYPES: EngineQType[] = [
  { key: "scq", label: "SCQ", source: "bank", pyqType: "MCQ-Single", blurb: "Single-correct questions from the verified bank." },
  { key: "assertion-reason", label: "Assertion–Reason", source: "bank", pyqType: "Assertion-Reason", blurb: "A–R questions from the verified bank." },
  { key: "statement", label: "Statement Based", source: "bank", pyqType: "MCQ-Single", predicate: "statement", blurb: "Statement-style questions filtered from the verified bank." },
  { key: "ncert-based", label: "NCERT Based", source: "bank", pyqType: "MCQ-Single", predicate: "ncertDirect", blurb: "Questions asked directly from NCERT text." },
];

// Official JEE Main formats ONLY (per the uploaded NTA syllabus + program
// spec): SCQ from the verified bank + the numeric family. No Assertion–Reason,
// Statement or Matrix formats inside JEE Main.
const SCQ_ONLY: EngineQType[] = [
  { key: "scq", label: "SCQ", source: "bank", pyqType: "MCQ-Single", blurb: "Single-correct questions from the verified bank." },
];

const JEE_MAIN_EXTRA: EngineQType[] = [
  { key: "integer", label: "Integer", source: "ai-numeric", format: "integer", blurb: "AI-generated integer-answer questions, auto-graded." },
  { key: "numerical", label: "Numerical", source: "ai-numeric", format: "numerical", blurb: "AI-generated numerical-value questions, auto-graded with tolerance." },
  { key: "decimal", label: "Decimal", source: "ai-numeric", format: "decimal", blurb: "Answers to two decimal places, auto-graded." },
  { key: "scientific", label: "Scientific Notation", source: "ai-numeric", format: "scientific", blurb: "Answers in a×10ⁿ form, auto-graded." },
];

// Official JEE Advanced formats (uploaded IIT syllabus + program spec).
const JEE_ADV_EXTRA: EngineQType[] = [
  { key: "multi-correct", label: "Multiple Correct", source: "ai-self", pattern: "multi-correct", blurb: "One-or-more-correct MCQs — model answer revealed, self-graded." },
  { key: "integer", label: "Integer", source: "ai-numeric", format: "integer", blurb: "AI-generated integer-answer questions, auto-graded." },
  { key: "matrix-match", label: "Matrix Match", source: "ai-self", pattern: "matrix-match", blurb: "Column matching — model answer revealed, self-graded." },
  { key: "list-match", label: "List Match", source: "ai-self", pattern: "list-match", blurb: "List-I / List-II matching sets." },
  { key: "paragraph", label: "Paragraph Based", source: "ai-self", pattern: "paragraph", blurb: "Data/experiment passage with linked questions." },
  { key: "numerical-response", label: "Numerical Response", source: "ai-numeric", format: "numerical", blurb: "Numerical-response questions, auto-graded." },
  { key: "comprehension", label: "Comprehension", source: "ai-self", pattern: "paragraph", blurb: "Extended comprehension sets — model answer revealed, self-graded." },
  { key: "challenge", label: "Advanced Challenge", source: "ai-self", pattern: "challenge", blurb: "Multi-concept challenge problems beyond routine difficulty." },
];

export interface EngineProgram {
  slug: EngineSlug;
  name: string;
  exam: PYQExam;
  /** masterSyllabus (dir) exam tag. */
  examTag: string;
  questionTypes: EngineQType[];
  /** Sections beyond the NEET base set, shown on hub/full-syllabus. */
  hasSpeedAnalysis: boolean;
}

export const ENGINE_PROGRAMS: Record<EngineSlug, EngineProgram> = {
  neet: {
    slug: "neet", name: "NEET", exam: "NEET", examTag: "NEET",
    questionTypes: NEET_TYPES, hasSpeedAnalysis: false,
  },
  "jee-main": {
    slug: "jee-main", name: "JEE Main", exam: "JEE Main", examTag: "JEE MAIN",
    questionTypes: [...SCQ_ONLY, ...JEE_MAIN_EXTRA], hasSpeedAnalysis: true,
  },
  "jee-advanced": {
    slug: "jee-advanced", name: "JEE Advanced", exam: "JEE Advanced", examTag: "JEE ADVANCED",
    questionTypes: [...SCQ_ONLY, ...JEE_ADV_EXTRA], hasSpeedAnalysis: true,
  },
};

// ── Chapter → PYQ-bank chapter mapping (explicit; unmapped = honest empty) ───

export const CHAPTER_PYQ_MAP: Record<string, PYQChapter[]> = {
  "atomic-structure": ["Atomic Structure"],
  "mole-concept": ["Some Basic Concepts"],
  "chemical-equilibrium": ["Equilibrium"],
  "thermodynamics": ["Thermodynamics"],
  "electrochemistry": ["Electrochemistry", "Redox Reactions"],
  "chemical-kinetics": ["Chemical Kinetics"],
  "solutions": ["Solutions"],
  "states-of-matter": ["States of Matter"],
  "solid-state": ["Solid State"],
  "surface-chemistry": ["Surface Chemistry"],
  "periodic-table": ["Periodic Table"],
  "chemical-bonding": ["Chemical Bonding"],
  "general-inorganic-chemistry": [],
  "coordination-compounds": ["Coordination Compounds"],
  "p-block-elements": ["p-Block Elements"],
  "d-and-f-block-elements": ["d and f Block Elements"],
  "f-block-elements": ["d and f Block Elements"],
  "hydrogen": ["Hydrogen"],
  "s-block-elements": ["s-Block Elements"],
  "metallurgy": ["Metallurgy"],
  "qualitative-analysis": ["Qualitative Analysis"],
  "environmental-chemistry": [],
  "haloalkanes-haloarenes": ["Haloalkanes and Haloarenes"],
  "goc": ["General Organic Chemistry"],
  "aldehydes-ketones": ["Aldehydes Ketones", "Carboxylic Acids"],
  "alcohols-phenols-ethers": ["Alcohols Phenols Ethers"],
  "amines": ["Amines"],
  "hydrocarbons": ["Hydrocarbons"],
  "biomolecules": ["Biomolecules"],
  "purification-characterisation": [],
  "polymers": ["Polymers"],
  "chemistry-in-everyday-life": ["Chemistry in Everyday Life"],
};

/**
 * Chapters with authored full-notes courses → their canonical notes route.
 * Audited against the live route tree (2026-07-18); access control stays with
 * each route's own server gate — this map is navigation metadata only.
 */
export const AUTHORED_NOTES: Record<string, string> = {
  "mole-concept": "/notes/mole-concept",
  "atomic-structure": "/learn/atomic-structure",
  "chemical-bonding": "/learn/chemical-bonding",
  "periodic-table": "/learn/periodic-table",
  "thermodynamics": "/learn/thermodynamics",
  "chemical-equilibrium": "/learn/chemical-equilibrium",
  "solutions": "/learn/jee-advanced/solutions",
  "electrochemistry": "/notes/electrochemistry",
  "redox-reactions": "/notes/redox-reactions",
  "solid-state": "/learn/solid-state",
  "states-of-matter": "/learn/gaseous-state",
  "surface-chemistry": "/learn/jee-advanced/surface-chemistry",
  "chemical-kinetics": "/learn/jee-advanced/chemical-kinetics",
  "hydrogen": "/notes/hydrogen",
  "s-block-elements": "/learn/jee-advanced/inorganic-chemistry/s-block",
  "p-block-elements": "/notes/p-block",
  "d-and-f-block-elements": "/notes/d-block",
  "f-block-elements": "/notes/f-block",
  "metallurgy": "/notes/metallurgy",
  "qualitative-analysis": "/learn/jee-advanced/salt-analysis",
  "general-inorganic-chemistry": "/notes/hydrolysis",
  "environmental-chemistry": "/learn/jee-advanced/environmental-chemistry",
  "polymers": "/learn/jee-advanced/polymers",
};

/**
 * JEE Advanced only: chapters whose notes are the complete self-contained HTML
 * notes under /learn/jee-advanced/complete-notes. Other programmes keep
 * AUTHORED_NOTES; these routes are gated to the JEE Advanced entitlement.
 */
export const JEE_ADVANCED_COMPLETE_NOTES_HUB = "/learn/jee-advanced/complete-notes";
export const JEE_ADVANCED_COMPLETE_NOTES: Record<string, string> = {
  "mole-concept": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/physical-chemistry/mole-concept`,
  "redox-reactions": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/physical-chemistry/redox-equivalent-titration`,
  "atomic-structure": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/physical-chemistry/atomic-structure`,
  "states-of-matter": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/physical-chemistry/gaseous-state`,
  "solutions": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/physical-chemistry/liquid-solution`,
  "chemical-equilibrium": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/physical-chemistry/chemical-equilibrium`,
  "electrochemistry": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/physical-chemistry/electrochemistry`,
  "chemical-bonding": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/chemical-bonding`,
  "chemical-kinetics": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/chemical-kinetics`,
  "coordination-compounds": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/coordination-compounds`,
  "hydrocarbons": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/hydrocarbons`,
  "isomerism": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/isomerism`,
  "chemistry-in-everyday-life": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/chemistry-in-everyday-life`,
  "surface-chemistry": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/surface-chemistry`,
  "metallurgy": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/metallurgy`,
  "s-block-elements": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/s-block`,
  "qualitative-analysis": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/salt-analysis`,
  "polymers": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/polymers`,
  "environmental-chemistry": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/environmental-chemistry`,
  "biomolecules": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/biomolecules`,
  "alcohols-phenols-ethers": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/alcohols-phenols-ethers`,
  "d-and-f-block-elements": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/d-and-f-block`,
  "f-block-elements": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/d-and-f-block`,
  "solid-state": "/learn/solid-state/textbook",
  "thermodynamics": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/thermodynamics`,
  "goc": `${JEE_ADVANCED_COMPLETE_NOTES_HUB}/general-organic-chemistry`,
};

/** Notes route for a chapter inside a programme (JEE Advanced overrides first). */
export function authoredNotesFor(programSlug: string, chapterId: string): string | undefined {
  if (programSlug === "jee-advanced" && JEE_ADVANCED_COMPLETE_NOTES[chapterId]) {
    return JEE_ADVANCED_COMPLETE_NOTES[chapterId];
  }
  return AUTHORED_NOTES[chapterId];
}

// ── Expected-time heuristic (labelled as derived wherever shown) ──────────────

export const EXPECTED_SECONDS: Record<PYQDifficulty, number> = {
  Easy: 45,
  Moderate: 90,
  Hard: 150,
  Olympiad: 240,
};

export function expectedSeconds(d: PYQDifficulty): number {
  return EXPECTED_SECONDS[d] ?? 90;
}

// ── Bank filtering for the matrix ────────────────────────────────────────────

/** Apply a bank type's pyqType + predicate to a pool. Pure. */
export function filterBankType(pool: PYQQuestion[], t: EngineQType): PYQQuestion[] {
  if (t.source !== "bank" || !t.pyqType) return [];
  let out = pool.filter((q) => q.questionType === t.pyqType && q.options);
  if (t.predicate === "ncertDirect") out = out.filter((q) => q.ncertDirect);
  if (t.predicate === "statement") {
    out = out.filter((q) => /statement\s|statement-|Statement I|Statement 1|Statements?:/i.test(q.question));
  }
  return out;
}

export const SUPPORT_EMAIL = "hello@synergicbond.com";

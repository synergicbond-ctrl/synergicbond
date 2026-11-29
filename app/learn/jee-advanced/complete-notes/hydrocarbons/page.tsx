import type { Metadata } from "next";
import { CanonicalChapterPage } from "@/components/notes/canonical";
import { NotesCardGrid } from "../_cards";

export const metadata: Metadata = {
  title: "Hydrocarbons — JEE Advanced Complete Notes | Synergic Bond",
  description:
    "Complete JEE Advanced hydrocarbon notes in four parts: alkanes, alkenes, alkynes and aromatic substitution (EAS and NAS), plus a 400-question EAS and NAS assignment.",
};

const B = "/learn/jee-advanced/complete-notes/hydrocarbons";

const PARTS = [
  { href: `${B}/alkanes`, title: "Alkanes", blurb: "Preparation, physical properties, free-radical halogenation, cracking, combustion and every named reaction, with step-wise mechanisms." },
  { href: `${B}/alkenes-alkynes#part1`, title: "Alkenes", blurb: "Preparation, electrophilic and radical addition, hydroboration, oxymercuration, oxidation, ozonolysis, dienes, Diels–Alder and polymerisation." },
  { href: `${B}/alkenes-alkynes#part2`, title: "Alkynes", blurb: "Acidity and acetylides, reduction, additions, Kucherov hydration, hydroboration, oxidative cleavage, ozonolysis and reactions of acetylene." },
  { href: `${B}/aromatic-substitution`, title: "Aromatic Substitution (EAS and NAS)", blurb: "Aromaticity, the arenium-ion mechanism, nitration, sulphonation, halogenation, Friedel–Crafts, directing effects and nucleophilic aromatic substitution." },
  { href: `${B}/aromatic-substitution-assignment`, title: "EAS and NAS Assignment (400 Questions)", blurb: "400 questions on EAS and NAS in 14 sections (single-correct, multi-correct, integer, match and subjective), with an answer key and worked solutions." },
];

export default function HydrocarbonsCompleteNotes() {
  return (
    <CanonicalChapterPage
      mode="longform"
      discipline="JEE Advanced · Organic Chemistry"
      chapterTitle="Hydrocarbons"
      chapterSlug="hydrocarbons"
      description="Complete notes in four parts. Each part opens as one full chapter with every mechanism drawn step by step."
      free={false}
    >
      <NotesCardGrid cards={PARTS} />
    </CanonicalChapterPage>
  );
}

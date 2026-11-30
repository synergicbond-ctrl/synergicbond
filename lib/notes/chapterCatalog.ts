// ─────────────────────────────────────────────────────────────────────────────
// Authored-chapter catalog — SAFE METADATA ONLY.
//
// The Notes Explorer needs to know which chapters have real authored
// full-notes courses (route, lesson count, access tier) so every chapter can
// be presented as a uniform card. This file carries ONLY public metadata —
// titles, routes, lesson counts, descriptions. It must NEVER import or
// re-export premium note bodies: those stay server-gated behind their route
// layouts (requirePaidContent / requirePremiumLearnAccess) and the
// server-filtered notesEngine payload in app/notes/page.tsx.
//
// Counts audited against the live route tree on 2026-07-19:
//   atomic-structure 25 lessons (55 sections) · chemical-bonding 24 lessons (189 topics) ·
//   thermodynamics 30 · chemical-equilibrium 18 · electrochemistry 24 ·
//   mole-concept 15 · stoichiometry 9 · concentration-terms 6 · eudiometry 6 ·
//   redox 10 lessons (15 sections) · hydrogen 8 lessons (22 chapters) ·
//   solid-state 10 parts · periodic-table master notes · s-block-elements 18 lessons ·
//   p-block-elements complete notes + assignments · d-block-elements 10 theory parts ·
//   isomerism 40 parts (169 source modules).
// ─────────────────────────────────────────────────────────────────────────────

export interface AuthoredCourse {
  /** Unique card id. */
  id: string;
  /** masterSyllabus chapter this course belongs to. */
  syllabusId: string;
  /**
   * Shown when one syllabus chapter has several authored courses
   * (e.g. Some Basic Concepts → Mole Concept / Stoichiometry / …).
   */
  sectionLabel?: string;
  title: string;
  href: string;
  /** Honest lesson counting, e.g. "30 lessons" — from the real route tree. */
  lessonLabel: string;
  /** True when the route itself is entitlement-gated (server-side). */
  premium: boolean;
  description: string;
  /**
   * True when this course gets its own card (placed right after its syllabus
   * chapter's card) instead of being grouped as a section of that chapter.
   */
  ownCard?: boolean;
}

export const AUTHORED_COURSES: AuthoredCourse[] = [
  // ── Some Basic Concepts of Chemistry ───────────────────────────────────────
  {
    id: "mole-concept-course",
    syllabusId: "mole-concept",
    sectionLabel: "Section 1",
    title: "Mole Concept",
    href: "/notes/mole-concept",
    lessonLabel: "15 lessons",
    premium: false,
    description: "Mole, Avogadro constant, atomic and molecular mass scales, formula units, gaseous molar volume and percentage composition.",
  },
  {
    id: "stoichiometry",
    syllabusId: "mole-concept",
    sectionLabel: "Section 2",
    title: "Stoichiometry",
    href: "/notes/stoichiometry",
    lessonLabel: "9 lessons",
    premium: true,
    description: "Reaction stoichiometry, limiting reagent, percentage yield, sequential and parallel reactions, and mixture analysis.",
  },
  {
    id: "concentration-terms",
    syllabusId: "mole-concept",
    sectionLabel: "Section 3",
    title: "Concentration Terms",
    href: "/notes/concentration-terms",
    lessonLabel: "6 lessons",
    premium: true,
    description: "Molarity, molality, mole fraction, percentage concentrations, ppm and interconversion of concentration units.",
  },
  {
    id: "eudiometry",
    syllabusId: "mole-concept",
    sectionLabel: "Section 4",
    title: "Eudiometry",
    href: "/notes/eudiometry",
    lessonLabel: "6 lessons",
    premium: true,
    description: "Gas-phase reaction analysis, eudiometer volume relationships and combustion of hydrocarbon problems.",
  },
  // ── Redox Reactions ────────────────────────────────────────────────────────
  {
    id: "redox-reactions",
    syllabusId: "redox-reactions",
    title: "Redox Reactions",
    href: "/notes/redox-reactions",
    lessonLabel: "10 lessons",
    premium: false,
    description: "Equivalent weight and n-factor across all species classes, principle of equivalence, and volumetric titration analysis.",
  },
  // ── Solution and Colligative Properties ───────────────────────────────────
  // NOTE: Route returns 307 (premium redirect) despite no explicit requirePremiumLearnAccess guard.
  // Protection mechanism needs investigation (possible middleware/global redirect).
  {
    id: "solutions",
    syllabusId: "solutions",
    title: "Solution and Colligative Properties",
    href: "/learn/jee-advanced/solutions",
    lessonLabel: "17 parts",
    premium: true,
    description:
      "Complete JEE Advanced treatment of liquid solutions, Henry’s law, Raoult’s law, ideal and non-ideal behaviour, phase diagrams, distillation, azeotropes and all colligative properties.",
  },
  // ── Surface Chemistry ──────────────────────────────────────────────────────
  {
    id: "surface-chemistry",
    syllabusId: "surface-chemistry",
    title: "Surface Chemistry",
    href: "/learn/jee-advanced/complete-notes/surface-chemistry",
    lessonLabel: "12 parts",
    premium: true,
    description:
      "Complete JEE Advanced Surface Chemistry course: adsorption, physisorption and chemisorption, isotherms, catalysis, colloids, preparation and purification, electrical and optical properties, coagulation, emulsions and micelles — including a dedicated Adsorption deep-dive.",
  },
  // ── Chemical Kinetics ──────────────────────────────────────────────────────
  {
    id: "chemical-kinetics",
    syllabusId: "chemical-kinetics",
    title: "Chemical Kinetics",
    href: "/learn/jee-advanced/complete-notes/chemical-kinetics",
    lessonLabel: "25 chapters · 78 practice questions",
    premium: true,
    description:
      "Complete JEE Advanced Chemical Kinetics notes: rate laws, order and molecularity, every integrated rate law with master tables, experimental order determination, reversible, parallel and consecutive reactions, collision and transition-state theory, mechanisms with the steady-state approximation, Michaelis–Menten, Lindemann, chain and photochemical kinetics, solved exercises and a 78-question practice bank.",
  },
  // ── Gaseous State ──────────────────────────────────────────────────────────
  {
    id: "states-of-matter",
    syllabusId: "states-of-matter",
    title: "Gaseous State",
    href: "/learn/gaseous-state",
    lessonLabel: "16 parts",
    premium: true,
    description:
      "Complete JEE Advanced Gaseous State course: gas laws, kinetic theory, Maxwell speed distribution, real gases, van der Waals equation, critical constants and liquefaction.",
  },
  // ── Solid State ────────────────────────────────────────────────────────────
  {
    id: "solid-state",
    syllabusId: "solid-state",
    title: "Solid State",
    href: "/learn/solid-state/textbook",
    lessonLabel: "23 parts · Master notes · 3D Crystal Lab",
    premium: true,
    description:
      "The complete interactive Solid State textbook: crystalline and amorphous solids, lattices and unit cells, seven crystal systems and fourteen Bravais lattices, Z, radius–edge relations, density, packing, voids, radius ratio, important crystal structures, defects, electrical and magnetic properties, with the Master notes and the 3D Crystal Lab built in.",
  },
  // ── Atomic Structure ───────────────────────────────────────────────────────
  {
    id: "atomic-structure",
    syllabusId: "atomic-structure",
    title: "Atomic Structure",
    href: "/learn/atomic-structure",
    lessonLabel: "25 lessons",
    premium: true,
    description: "From Dalton and cathode rays through Bohr, spectra, quantum numbers, the Schrödinger equation, orbitals and olympiad problem sets.",
  },
  // ── Thermodynamics ─────────────────────────────────────────────────────────
  // NOTE: Route returns 307 (premium redirect). Protection mechanism needs investigation.
  {
    id: "thermodynamics",
    syllabusId: "thermodynamics",
    title: "Thermodynamics",
    href: "/learn/jee-advanced/complete-notes/thermodynamics",
    lessonLabel: "30 lessons",
    premium: true,
    description: "Complete 30-part course: systems and state functions, first law, entropy and the second law, free energies, Maxwell relations and equilibrium.",
  },
  // ── Chemical Equilibrium ───────────────────────────────────────────────────
  // NOTE: Route returns 307 (premium redirect). Protection mechanism needs investigation.
  {
    id: "chemical-equilibrium",
    syllabusId: "chemical-equilibrium",
    title: "Chemical Equilibrium",
    href: "/learn/chemical-equilibrium",
    lessonLabel: "18 parts",
    premium: true,
    description: "Eighteen continuous parts covering mass action, Kc/Kp/Kx, reaction Gibbs energy, Le Chatelier applications and phase equilibria.",
  },
  // ── Isomerism ──────────────────────────────────────────────────────────────
  {
    id: "isomerism",
    syllabusId: "isomerism",
    title: "Isomerism",
    href: "/learn/isomerism",
    lessonLabel: "40 parts",
    premium: true,
    description: "A 40-part route from constitutional isomerism and tautomerism through geometrical and conformational isomerism to optical activity, chirality, R/S assignment and stereoisomer counting.",
  },
  // ── Chemical Bonding ───────────────────────────────────────────────────────
  {
    id: "chemical-bonding",
    syllabusId: "chemical-bonding",
    title: "Chemical Bonding",
    href: "/learn/jee-advanced/complete-notes/chemical-bonding",
    lessonLabel: "29 chapters",
    premium: true,
    description:
      "Complete JEE Advanced Chemical Bonding notes: atomic orbitals and why bonds form, ionic bonding and lattice energy, Fajans' rules, dipole moments, VBT and hybridisation, VSEPR, back bonding, MOT, hydrogen bonding and the inert-pair effect, with interactive animations.",
  },
  // ── Electrochemistry ───────────────────────────────────────────────────────
  {
    id: "electrochemistry",
    syllabusId: "electrochemistry",
    title: "Electrochemistry",
    href: "/notes/electrochemistry",
    lessonLabel: "24 lessons",
    premium: true,
    description: "Galvanic and electrolytic cells, electrode potentials, Nernst equation, conductance, Kohlrausch's law and Faraday's laws.",
  },
  // ── Periodic Table ─────────────────────────────────────────────────────────
  {
    id: "periodic-table",
    syllabusId: "periodic-table",
    title: "Classification of Elements & Periodicity",
    href: "/learn/periodic-table",
    lessonLabel: "Master notes · 11 sections",
    premium: false,
    description: "NCERT-first periodicity master notes with animated SVGs, verified data tables, Zeff and Slater rules, trends and worked examples.",
  },
  // ── Metallurgy / Isolation of Metals ─────────────────────────────────────
  {
    id: "metallurgy",
    syllabusId: "metallurgy",
    title: "Isolation of Metals (Metallurgy)",
    href: "/learn/jee-advanced/complete-notes/metallurgy",
    lessonLabel: "8 lessons",
    premium: true,
    description:
      "Complete JEE Advanced metallurgy covering minerals and ores, beneficiation, gravity and magnetic separation, froth flotation, leaching, calcination, roasting, reduction, Ellingham diagrams, extraction of metals and refining.",
  },
  // ── Hydrogen ───────────────────────────────────────────────────────────────
  {
    id: "hydrogen",
    syllabusId: "hydrogen",
    title: "Hydrogen",
    href: "/learn/jee-advanced/complete-notes/hydrogen",
    lessonLabel: "22 sections",
    premium: true,
    description: "Complete Hydrogen course covering isotopes, H₂ molecular orbitals, ortho–para hydrogen, preparation and reactions, hydrides, diborane, mechanisms, hydrogen bonding, water, heavy water and hydrogen peroxide.",
  },
  // ── S-block Elements ──────────────────────────────────────────────────────
  {
    id: "s-block-elements",
    syllabusId: "s-block-elements",
    title: "S-block Elements",
    href: "/learn/jee-advanced/complete-notes/s-block",
    lessonLabel: "22 sections",
    premium: true,
    description: "JEE Advanced integrated master textbook for Groups 1 and 2: periodic trends, lithium and beryllium anomalies, diagonal relationships, hydrides, halides, oxoanion salts, liquid ammonia solutions, crown ethers, organolithium and Grignard chemistry, sodium and calcium industrial chemistry, complexometric water hardness, and biological roles.",
  },
  // ── D-block Elements ──────────────────────────────────────────────────────
  {
    id: "d-block-elements",
    syllabusId: "d-and-f-block-elements",
    title: "D-block Elements",
    href: "/learn/jee-advanced/complete-notes/d-and-f-block",
    lessonLabel: "10 theory parts",
    premium: true,
    description: "JEE Advanced theory covering transition-element configurations, periodic trends, oxidation states, colour, magnetism, chromium, manganese and detailed Ag, Zn, Cu and Fe chemistry.",
  },

  // ── F-block Elements ──────────────────────────────────────────────────────
  {
    id: "f-block-elements",
    syllabusId: "d-and-f-block-elements",
    title: "F-block Elements",
    href: "/learn/jee-advanced/complete-notes/d-and-f-block",
    lessonLabel: "4 parts · 21 visual lessons",
    premium: true,
    description:
      "Premium NCERT-first JEE Advanced chapter on lanthanoids and actinoids with exact visual maps for configurations, oxidation states, colour, magnetism, contraction, bonding, separation, applications and exam traps.",
  },

  // ── Principles of Qualitative Analysis / Salt Analysis ───────────────────
  // NOTE: Route returns 307 (premium redirect). Protection mechanism needs investigation.
  {
    id: "qualitative-analysis",
    syllabusId: "qualitative-analysis",
    title: "Principles of Qualitative Analysis",
    href: "/learn/jee-advanced/complete-notes/salt-analysis",
    lessonLabel: "18 parts",
    premium: true,
    description:
      "Complete qualitative analysis course covering preliminary tests, anions, cation groups, confirmatory reactions, interfering radicals and systematic mixture analysis.",
  },
  // ── Environmental Chemistry ───────────────────────────────────────────────
  // NOTE: Route returns 307 (premium redirect). Protection mechanism needs investigation.
  {
    id: "environmental-chemistry",
    syllabusId: "environmental-chemistry",
    title: "Environmental Chemistry",
    href: "/learn/jee-advanced/complete-notes/environmental-chemistry",
    lessonLabel: "15 parts",
    premium: true,
    description:
      "Atmospheric, water and soil chemistry; pollution mechanisms, industrial waste, control strategies, green chemistry and circular chemical design.",
  },
  // ── Polymers ──────────────────────────────────────────────────────────────
  // NOTE: Route returns 307 (premium redirect). Protection mechanism needs investigation.
  {
    id: "polymers",
    syllabusId: "polymers",
    title: "Polymers",
    href: "/learn/jee-advanced/complete-notes/polymers",
    lessonLabel: "26 sections",
    premium: true,
    description:
      "Polymer classification, chain architecture, polymerisation mechanisms, tacticity, molecular mass, plastics, rubbers, fibres, resins, biodegradable and conducting polymers.",
  },
  // ── P-block Elements ──────────────────────────────────────────────────────
  // One complete self-contained HTML chapter for Groups 13-18 (replaces the old
  // /notes/p-block hub and its six group chapters, which now redirect here),
  // plus the five group assignment PDF sets gathered on one page.
  {
    id: "p-block-elements",
    syllabusId: "p-block-elements",
    sectionLabel: "Complete notes",
    title: "P-block Elements",
    href: "/learn/jee-advanced/complete-notes/p-block",
    lessonLabel: "50 sections",
    premium: true,
    description: "Groups 13 to 18 in full: boron, carbon, nitrogen, oxygen, halogen and noble-gas families, their trends, anomalies and key compounds, with 1,581 reactions, 76 drawn diagrams, 34 live 3D molecules and 1,682 questions.",
  },
  {
    id: "p-block-assignments",
    syllabusId: "p-block-elements",
    sectionLabel: "Assignments",
    title: "P-block Assignments",
    href: "/notes/p-block-assignments",
    lessonLabel: "7 PDFs",
    premium: true,
    description: "Group 13 to 17 statement and reaction assignments with answer keys, and detailed solutions for Groups 13 and 14.",
  },
  // ── Organic Chemistry (JEE Advanced) ─────────────────────────────────────
  {
    id: "organic-complete-course",
    syllabusId: "general-organic-chemistry",
    sectionLabel: "Complete course",
    title: "Organic Chemistry: complete 23-chapter course",
    href: "/learn/jee-advanced/organic-course",
    lessonLabel: "23 chapters",
    premium: true,
    description: "The full JEE Advanced organic course from IUPAC nomenclature and isomerism to biomolecules and practical organic chemistry: theory, drawn structures, mechanism animations and about 8,000 solved practice problems.",
  },
  {
    id: "general-organic-chemistry",
    syllabusId: "general-organic-chemistry",
    title: "General Organic Chemistry",
    href: "/learn/jee-advanced/complete-notes/general-organic-chemistry",
    lessonLabel: "11 sections",
    premium: false,
    description: "Bond fission, carbocations, carbanions, radicals, carbenes, inductive/resonance/hyperconjugation/electromeric effects, aromaticity, and acid-base strength — with 25 JEE Advanced-pattern questions.",
  },
  {
    id: "hydrocarbons-alkanes",
    syllabusId: "hydrocarbons",
    title: "Alkanes",
    href: "/learn/jee-advanced/complete-notes/hydrocarbons/alkanes",
    lessonLabel: "6 chapters",
    premium: true,
    description:
      "Complete JEE Advanced Alkanes notes: free radicals, how they are generated and how they react, general methods of preparation, physical properties and every chemical reaction of alkanes, with step-wise mechanisms.",
  },
  {
    id: "hydrocarbons-alkenes",
    syllabusId: "hydrocarbons",
    ownCard: true,
    title: "Alkenes",
    href: "/learn/jee-advanced/complete-notes/hydrocarbons/alkenes-alkynes#part1",
    lessonLabel: "24 sections",
    premium: true,
    description:
      "Complete JEE Advanced Alkenes notes: structure and stability, preparation by elimination and dehydration, Wittig, hydrogenation, electrophilic addition and Markovnikov's rule, hydroboration, oxymercuration, peroxide effect, carbenes, epoxidation, ozonolysis, dienes and Diels–Alder, polymerisation and tests.",
  },
  {
    id: "hydrocarbons-alkynes",
    syllabusId: "hydrocarbons",
    ownCard: true,
    title: "Alkynes",
    href: "/learn/jee-advanced/complete-notes/hydrocarbons/alkenes-alkynes#part2",
    lessonLabel: "18 sections",
    premium: true,
    description:
      "Complete JEE Advanced Alkynes notes: structure and acidity, preparation from halides and acetylides, reduction, addition of HX and halogens, Kucherov hydration and tautomerism, hydroboration, KMnO₄ oxidation, oxidative cleavage, ozonolysis, nucleophilic addition, polymerisation of acetylene and tests.",
  },
  {
    id: "hydrocarbons-aromatic",
    syllabusId: "hydrocarbons",
    ownCard: true,
    title: "Aromatic Substitution (EAS and NAS)",
    href: "/learn/jee-advanced/complete-notes/hydrocarbons/aromatic-substitution",
    lessonLabel: "12 chapters",
    premium: true,
    description:
      "Complete JEE Advanced aromatic substitution notes: aromaticity, the arenium-ion mechanism, nitration, sulphonation and blocking, ipso substitution, halogenation, Friedel–Crafts alkylation and acylation, formylation, directing effects, naphthalene and heterocycles, rearrangements and nucleophilic aromatic substitution (SNAr, benzyne).",
  },
  {
    id: "haloalkanes-haloarenes",
    syllabusId: "haloalkanes-haloarenes",
    title: "Haloalkanes and Haloarenes",
    href: "/learn/jee-advanced/organic-chemistry/haloalkanes-haloarenes",
    lessonLabel: "10 sections",
    premium: true,
    description: "SN1, SN2, E1, E2 mechanisms with full stereochemistry; nucleophilic aromatic substitution; named reactions and 25 JEE Advanced questions.",
  },
  {
    id: "elimination-reactions",
    syllabusId: "haloalkanes-haloarenes",
    ownCard: true,
    title: "Elimination Reactions",
    href: "/learn/jee-advanced/complete-notes/elimination-reactions",
    lessonLabel: "24 chapters",
    premium: true,
    description:
      "Complete JEE Advanced Elimination notes: E2, E1, E1cB and Ei with step-wise mechanisms, Saytzeff vs Hofmann products, anti-periplanar stereochemistry from Fischer and Newman projections, Hofmann exhaustive methylation, fragmentations, α-elimination, and solved and study problems for every mechanism.",
  },
  {
    id: "alcohols-phenols-ethers",
    syllabusId: "alcohols-phenols-ethers",
    title: "Alcohols, Phenols and Ethers",
    href: "/learn/jee-advanced/complete-notes/alcohols-phenols-ethers",
    lessonLabel: "10 sections",
    premium: true,
    description: "Preparation, acidity comparisons, dehydration mechanisms, ether synthesis (Williamson), phenol reactions, and 25 JEE Advanced questions.",
  },
  {
    id: "carbonyls",
    syllabusId: "aldehydes-ketones",
    title: "Aldehydes, Ketones and Carboxylic Acids",
    href: "/learn/jee-advanced/organic-chemistry/carbonyls",
    lessonLabel: "11 sections",
    premium: true,
    description: "Nucleophilic addition to C=O, aldol condensation, Cannizzaro, Clemmensen and Wolff-Kishner reductions, carboxylic acid derivatives, and 25 JEE Advanced questions.",
  },
  {
    id: "amines",
    syllabusId: "amines",
    title: "Amines",
    href: "/learn/jee-advanced/organic-chemistry/amines",
    lessonLabel: "10 sections",
    premium: true,
    description: "Basicity trends, preparation (Gabriel, Hofmann, Curtius), diazotisation and coupling reactions, carbylamine test, and 25 JEE Advanced questions.",
  },
  {
    id: "biomolecules",
    syllabusId: "biomolecules",
    title: "Biomolecules",
    href: "/learn/jee-advanced/complete-notes/biomolecules",
    lessonLabel: "9 sections",
    premium: true,
    description: "Carbohydrates (monosaccharides, anomers, glycosidic bonds), amino acids, peptides, proteins, enzymes, nucleic acids and vitamins — with 25 JEE-pattern questions.",
  },
  {
    id: "chemistry-in-everyday-life",
    syllabusId: "chemistry-in-everyday-life",
    title: "Chemistry in Everyday Life",
    href: "/learn/jee-advanced/complete-notes/chemistry-in-everyday-life",
    lessonLabel: "5 chapters",
    premium: true,
    description: "Drug classification, how drugs interact with enzymes and receptors, therapeutic classes of drugs, chemicals in food and cleansing agents, with drawn structures, a master revision table and worked questions.",
  },
  // ── General Inorganic Chemistry ───────────────────────────────────────────
  {
    id: "hydrolysis",
    syllabusId: "general-inorganic-chemistry",
    title: "Hydrolysis",
    href: "/notes/hydrolysis",
    lessonLabel: "8 lessons",
    premium: true,
    description: "Concept, mechanism and JEE traps: a single mental model for predicting hydrolysis, full curly-arrow mechanisms and structures for every reaction family (A/D/I, addition–elimination, push–pull, redox) across Groups 13–18, aqua-ion and salt hydrolysis, master tables, forty high-yield traps, worked examples and a complete practice set.",
  },
  // ── Coordination Compounds ────────────────────────────────────────────────
  {
    id: "coordination-compounds",
    syllabusId: "coordination-compounds",
    title: "Coordination Compounds",
    href: "/learn/jee-advanced/complete-notes/coordination-compounds",
    lessonLabel: "11 chapters",
    premium: true,
    description:
      "Complete JEE Advanced Coordination Chemistry notes: Werner's theory, ligands, chelation and HSAB, coordination polyhedra, IUPAC nomenclature, EAN and the 18-electron rule, metal carbonyls and organometallics, VBT and magnetism, CFT and Jahn–Teller, isomerism, colour and electronic spectra, and stability constants.",
  },
];

/**
 * Chapter-level card metadata for syllabus chapters whose authored courses are
 * SECTIONS of one chapter (e.g. Some Basic Concepts of Chemistry). The Notes
 * Explorer shows ONE card for the whole chapter; the individual sections stay
 * reachable from the selected-chapter shortcuts and the course chrome tabs.
 */
export interface CourseGroupCard {
  /** Entry route for the chapter card CTA — a free section when access is mixed. */
  href: string;
  description: string;
}

export const COURSE_GROUP_CARDS: Record<string, CourseGroupCard> = {
  "mole-concept": {
    href: "/notes/mole-concept",
    description:
      "One chapter in four sections — Mole Concept (free), Stoichiometry, Concentration Terms and Eudiometry: from the mole and Avogadro constant to limiting reagent, concentration units and gas-phase analysis.",
  },
  "p-block-elements": {
    href: "/learn/jee-advanced/complete-notes/p-block",
    description:
      "Groups 13 to 18 in one complete chapter — boron, carbon, nitrogen, oxygen, halogen and noble-gas families — with 1,581 reactions, 76 drawn diagrams, 34 live 3D molecules and 1,682 questions, plus the group assignments with answer keys.",
  },
};

/** Honest lesson total across a chapter's sections, parsed from lessonLabel. */
export function groupLessonTotal(courses: AuthoredCourse[]): number {
  return courses.reduce((sum, course) => {
    const count = /^(\d+)\s+lessons?/.exec(course.lessonLabel);
    return sum + (count ? Number(count[1]) : 0);
  }, 0);
}

const BY_SYLLABUS = new Map<string, AuthoredCourse[]>();
const OWN_CARDS_AFTER = new Map<string, AuthoredCourse[]>();
for (const course of AUTHORED_COURSES) {
  const index = course.ownCard ? OWN_CARDS_AFTER : BY_SYLLABUS;
  const list = index.get(course.syllabusId) ?? [];
  list.push(course);
  index.set(course.syllabusId, list);
}

export function coursesForSyllabusChapter(syllabusId: string): AuthoredCourse[] {
  return BY_SYLLABUS.get(syllabusId) ?? [];
}

/** Courses shown as their own card right after this syllabus chapter's card. */
export function ownCardCoursesAfter(syllabusId: string): AuthoredCourse[] {
  return OWN_CARDS_AFTER.get(syllabusId) ?? [];
}

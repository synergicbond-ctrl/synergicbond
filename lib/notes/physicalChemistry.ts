// Physical Chemistry chapters for JEE Advanced: one self-contained HTML file per
// chapter, the notes first and the exercise at the end. The files are kept in
// the private Supabase Storage bucket `premium-files` under the names below and
// must not be added to this repository.
export const PHYSICAL_CHEMISTRY_HUB = "/learn/jee-advanced/complete-notes/physical-chemistry";

type PhysicalChemistryChapter = { slug: string; file: string; title: string; blurb: string };

export const PHYSICAL_CHEMISTRY_CHAPTERS: PhysicalChemistryChapter[] = [
  { slug: "mole-concept", file: "Mole_Concept.html", title: "Mole Concept: Notes and Exercise", blurb: "Laws of combination, the mole, stoichiometry, limiting reactant, percentage composition and formulae, concentration terms and eudiometry, then 420 questions with solutions." },
  { slug: "redox-equivalent-titration", file: "Redox_Equivalent_Titration.html", title: "Redox, Equivalent Concept and Titration: Notes and Exercise", blurb: "Oxidation number, balancing, equivalent mass, n-factor, law of equivalence and acid–base, redox and iodine titrations, then 370 questions with solutions." },
  { slug: "atomic-structure", file: "Atomic_Structure.html", title: "Atomic Structure: Notes and Exercise", blurb: "Atomic models, light and quanta, the Bohr model, hydrogen spectrum, quantum numbers, orbitals and electronic configuration, then 451 questions with solutions." },
  { slug: "nuclear-chemistry", file: "Nuclear_Chemistry.html", title: "Nuclear Chemistry: Notes and Exercise", blurb: "Nuclear stability, radioactivity and decay series, binding energy, rate of decay, dating, fission and fusion, then 197 questions with solutions." },
  { slug: "gaseous-state", file: "Gaseous_State.html", title: "Gaseous State: Notes and Exercise", blurb: "Gas laws, partial pressure, diffusion, kinetic theory, molecular speeds, real gases, critical state and liquids, then 400 questions with solutions." },
  { slug: "solid-state", file: "Solid_State.html", title: "Solid State: Notes and Exercise", blurb: "Lattices and unit cells, density and packing, close packing, voids, radius ratio, ionic structures and defects, then 314 questions with solutions." },
  { slug: "liquid-solution", file: "Liquid_Solution.html", title: "Liquid Solution: Notes and Exercise", blurb: "Solubility and Henry's law, Raoult's law, non-ideal solutions and azeotropes, colligative properties and the van't Hoff factor, then 317 questions with solutions." },
  { slug: "thermodynamics", file: "Thermodynamics.html", title: "Thermodynamics: Notes and Exercise", blurb: "First law, work in isothermal, adiabatic and cyclic processes, Carnot cycle, entropy, third law and Gibbs energy, then 350 questions with solutions." },
  { slug: "thermochemistry", file: "Thermochemistry.html", title: "Thermochemistry: Notes and Exercise", blurb: "Heat of reaction, calorimetry, Hess's law, enthalpies of formation, combustion and neutralisation, bond and lattice enthalpy, then 294 questions with solutions." },
  { slug: "chemical-equilibrium", file: "Chemical_Equilibrium.html", title: "Chemical Equilibrium: Notes and Exercise", blurb: "Equilibrium constants, reaction quotient, degree of dissociation, Le Chatelier's principle and physical equilibria, then 304 questions with solutions." },
  { slug: "ionic-equilibrium", file: "Ionic_Equilibrium.html", title: "Ionic Equilibrium: Notes and Exercise", blurb: "Acids and bases, pH, hydrolysis of salts, buffers, indicators, titration curves and solubility product, then 345 questions with solutions." },
  { slug: "electrochemistry", file: "Electrochemistry.html", title: "Electrochemistry: Notes and Exercise", blurb: "Galvanic cells, the Nernst equation, electrolysis, conductance, Kohlrausch's law, batteries, fuel cells and corrosion, then 382 questions with solutions." },
  { slug: "surface-chemistry", file: "Surface_Chemistry.html", title: "Surface Chemistry: Notes and Exercise", blurb: "Adsorption and isotherms, catalysis, enzymes, colloids, micelles, coagulation and gold number, then 259 questions with solutions." },
];

import type { ResultsBlock } from "./types";

/** SAMPLE FIGURES: replace with the school's real, verifiable results. */
export const results: ResultsBlock = {
  sample: true,
  eyebrow: "Results",
  heading: "BECE 2026 at a glance",
  intro:
    "Our JHS 3 class sat the Basic Education Certificate Examination in June. Every candidate moved on to senior high school.",
  stats: [
    { value: "38", label: "BECE candidates" },
    { value: "100%", label: "placed in senior high school" },
    { value: "74%", label: "scored aggregate 6 to 12" },
    { value: "7", label: "best aggregate in the year" },
  ],
  footnote: "Sample figures for this demonstration site.",
};

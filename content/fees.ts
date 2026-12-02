import type { FeesInfo } from "./types";

/** SAMPLE FEES: replace with the school's real fee schedule. Rendered on /admissions in Phase 2. */
export const fees: FeesInfo = {
  sample: true,
  currency: "GHS",
  academicYear: "2026/27",
  rows: [
    {
      sample: true,
      stageId: "early-years",
      classes: "Creche to KG 2",
      tuitionPerTerm: 4200,
      includes: ["Tuition", "Exercise books and learning materials", "Midday meal and snack"],
    },
    {
      sample: true,
      stageId: "primary",
      classes: "Basic 1 to 6",
      tuitionPerTerm: 5400,
      includes: ["Tuition", "Textbooks on loan", "ICT and library levy"],
    },
    {
      sample: true,
      stageId: "jhs",
      classes: "JHS 1 to 3",
      tuitionPerTerm: 6300,
      includes: ["Tuition", "Textbooks on loan", "ICT and library levy", "Mock examination fees"],
    },
  ],
  oneOff: [
    { item: "Entrance assessment", amount: 150 },
    { item: "Admission and registration (new pupils)", amount: 800 },
    { item: "Uniform and PE kit pack", amount: 950 },
  ],
  notIncluded: [
    "School bus (priced by route)",
    "Lunch for Basic 1 to JHS 3 (optional, per term)",
    "Excursions and trips",
    "BECE registration (charged by the examining body in JHS 3)",
  ],
  paymentOptions: [
    { method: "Mobile money", detail: "MTN MoMo or Telecel Cash to the school's merchant number, quoting your child's name and class." },
    { method: "Bank transfer", detail: "To the school account shown on your fee invoice. Send the payment slip to the accounts office." },
    { method: "Instalments", detail: "Pay in two parts per term by arrangement with the bursar before the term starts." },
  ],
};

import type { AcademicsContent } from "./types";

export const academics: AcademicsContent = {
  intro: {
    eyebrow: "Academics",
    heading: "A clear path from first words to the BECE",
    text: "Three stages, one curriculum, and teachers who hand each child on carefully from one class to the next.",
  },
  curriculum: {
    eyebrow: "Curriculum",
    heading: "The Ghana curriculum, taught well",
    paragraphs: [
      "We follow the Ghana Education Service curriculum: the Standards-Based Curriculum from KG to Basic 6, and the Common Core Programme in Junior High. Children who join us from, or move on to, another Ghanaian school will find the same subjects and standards.",
      "What we add is time and attention: small classes, phonics from Nursery 1, French from Basic 4, a weekly library lesson, and practical science in a real laboratory.",
    ],
  },
  assessment: {
    eyebrow: "Assessment and reporting",
    heading: "How we track progress, and how we tell you",
    intro: "Each term follows the same rhythm, so children and parents always know what is coming.",
    term: [
      { when: "Weeks 1–2", what: "Settling in, and short baseline checks in English and Mathematics" },
      { when: "Weeks 3–6", what: "Class exercises and homework, marked and returned within the week" },
      { when: "Week 7", what: "Mid-term tests, followed by parent–teacher meetings" },
      { when: "Weeks 8–11", what: "Teaching continues; extra help for anyone who needs it" },
      { when: "Week 12", what: "End-of-term examinations" },
      { when: "Last day", what: "Written report card goes home" },
    ],
    reports: [
      { title: "Report card", text: "Marks and teacher comments for every subject, plus attendance and conduct, at the end of each term." },
      { title: "Weekly updates", text: "Class teachers post what was covered and what is coming in each class WhatsApp group." },
      { title: "Parent–teacher meetings", text: "Once a term, and any time you ask. JHS 3 parents also meet the form tutor before mock examinations." },
    ],
  },
  bece: {
    eyebrow: "Junior High",
    heading: "Preparing for the BECE",
    intro: "Steady preparation over three years, not a rush in the final term.",
    items: [
      { title: "Past questions from JHS 1", text: "BECE-style questions are part of normal lessons and homework from the first term of Junior High." },
      { title: "Saturday revision", text: "Optional Saturday morning classes in core subjects begin in the second term of JHS 2." },
      { title: "Two mock examinations", text: "Full mock examinations in February and at the start of the third term, marked to BECE standards with individual feedback." },
      { title: "SHS selection guidance", text: "Each JHS 3 student and their parents meet the form tutor to plan senior high school choices before the deadline." },
    ],
  },
  achievements: {
    eyebrow: "Beyond the exam",
    heading: "Recent achievements",
    sample: true,
    items: [
      { year: "2026", text: "Winners, inter-schools spelling bee (Basic 6)" },
      { year: "2026", text: "Runners-up, regional schools' science and maths quiz (JHS)" },
      { year: "2025", text: "Best cultural troupe, inter-schools Cultural Day" },
      { year: "2025", text: "Two JHS students selected for the regional youth football squad" },
    ],
  },
};

import type { NewsPageContent, NewsPost, SchoolEvent } from "./types";

/** Order doesn't matter: helpers in content/index.ts sort by date. */
export const news: NewsPost[] = [
  {
    slug: "cultural-day-2026",
    title: "Cultural Day fills the compound with colour, drums and food",
    date: "2026-11-27",
    category: "Event",
    excerpt:
      "Each class represented a region of Ghana, with traditional dress, a short performance and a food stall run with help from parents.",
    body: [
      "Our annual Cultural Day took place on Friday 27 November. Each class was given a region of Ghana to research and represent, from the Volta to the Upper West.",
      "Pupils came dressed in traditional cloth and smocks, and every class performed a short piece: a dance, a folk song or a poem in a Ghanaian language. KG 2's Adowa dance drew the loudest applause of the morning.",
      "Parents ran food stalls through the afternoon, and the JHS 2 business club sold drinks to raise money for new library books. Thank you to everyone who cooked, sewed and drummed.",
    ],
    imageSlot: "news-5",
  },
  {
    slug: "inter-house-athletics-2026",
    title: "Densu House win the 2026 inter-house athletics",
    date: "2026-11-13",
    category: "Event",
    excerpt:
      "A close finish in the 4 × 100 m relay decided a day of races, tug of war and a parents' sprint that nobody will forget soon.",
    body: [
      "Our annual inter-house athletics day took place on Friday 13 November on the school field, with all four houses (Afram, Densu, Pra and Volta) competing from KG 2 to JHS 3.",
      "Densu House went into the final event two points behind Volta and took the trophy with a win in the JHS 4 × 100 m relay. Pra House won the tug of war for the third year running.",
      "Thank you to the parents who cheered, served kelewele and took part in the parents' sprint, and to the PE department for a well-run day.",
    ],
    imageSlot: "news-1",
  },
  {
    slug: "reading-week-2026",
    title: "Reading Week: Basic 1 to 6 read 1,240 books in five days",
    date: "2026-10-23",
    category: "Achievement",
    excerpt:
      "Every primary class kept a reading log, and Basic 4 read the most books per pupil. Visiting authors spoke to Basic 5 and 6.",
    body: [
      "Reading Week ran from 19 to 23 October. Each primary class kept a reading log, and pupils read during morning registration, library periods and at home.",
      "Basic 4 read the most books per pupil and chose a new set of class readers as their prize. Two Ghanaian children's authors visited on Thursday to talk to Basic 5 and 6 about how they write.",
    ],
    imageSlot: "news-2",
  },
  {
    slug: "first-term-parent-teacher-meetings",
    title: "First-term parent–teacher meetings: book your slot",
    date: "2026-10-09",
    category: "News",
    excerpt:
      "Meetings run on Saturday 7 November. Book a 15-minute slot with your child's class teacher through the class WhatsApp group.",
    body: [
      "First-term parent–teacher meetings will take place on Saturday 7 November from 9:00 am to 1:00 pm.",
      "Each meeting lasts 15 minutes. Class teachers will share booking slots in class WhatsApp groups from Monday 12 October. If you cannot attend in person, ask for a phone call at a time that suits you.",
      "JHS 3 parents will also meet the form tutor to discuss mock examination preparation and senior high school choices.",
    ],
  },
  {
    slug: "new-computing-lab",
    title: "New computing lab opens for Basic 4 to JHS 3",
    date: "2026-09-29",
    category: "News",
    excerpt:
      "Thirty workstations, a projector and a reliable backup supply mean every Computing lesson is now hands-on, even during power cuts.",
    body: [
      "Our new computing lab opened at the start of the first term. It has 30 workstations, a projector and a solar-backed power supply, so lessons continue during outages.",
      "Pupils from Basic 4 to JHS 3 have at least one Computing lesson a week in the lab, following the GES Computing curriculum. JHS pupils also use it for coding club on Wednesday afternoons.",
    ],
    imageSlot: "news-3",
  },
  {
    slug: "bece-2026-results",
    title: "BECE 2026: every candidate placed in senior high school",
    date: "2026-10-16",
    category: "Achievement",
    excerpt:
      "All 38 of last year's JHS 3 students have been placed in senior high schools, with 74% scoring aggregate 6 to 12.",
    body: [
      "We are proud of our 2026 BECE candidates. All 38 students have been placed in senior high schools, and 74% scored an aggregate between 6 and 12.",
      "These results reflect three years of steady work by the students, their teachers and their families. Congratulations to every one of them, and good luck in senior high school.",
      "(These are sample figures for this demonstration site.)",
    ],
  },
  {
    slug: "independence-day-2026",
    title: "JHS 2 lead the Independence Day march past",
    date: "2026-03-06",
    category: "Event",
    excerpt:
      "Pupils from Basic 4 to JHS 3 marched on the school field to mark Ghana's 69th Independence Day, with JHS 2 leading the parade.",
    body: [
      "On Friday 6 March we marked Ghana's 69th Independence Day with a march past on the school field. JHS 2 led the parade, and every class from Basic 4 marched behind its class flag.",
      "Basic 6 recited the national pledge and the KG classes waved their handmade flags from the stands. Thank you to our PE teachers for weeks of patient drill practice.",
    ],
    imageSlot: "news-4",
  },
];

/** School calendar entries shown on /news. Keep consistent with content/terms.ts. */
export const events: SchoolEvent[] = [
  { date: "2026-12-04", title: "National Farmers' Day", audience: "Whole school", note: "Public holiday", closed: true },
  { date: "2026-12-09", title: "End-of-term carol service", time: "10:00 am", audience: "Whole school and families", note: "School hall" },
  { date: "2026-12-11", title: "First term ends", time: "12:00 noon", audience: "Whole school", note: "Reports go home" },
  { date: "2027-01-07", title: "Second term begins", time: "7:30 am", audience: "Whole school" },
  { date: "2027-01-16", title: "Admissions open morning", time: "9:00 am – 12:00 noon", audience: "Prospective families", note: "Campus tours and entrance assessments" },
  { date: "2027-02-01", endDate: "2027-02-05", title: "JHS 3 first mock examination", audience: "JHS 3" },
  { date: "2027-02-18", endDate: "2027-02-19", title: "Mid-term break", audience: "Whole school", closed: true },
  { date: "2027-03-05", title: "Independence Day celebration and march past", time: "8:30 am", audience: "Basic 4 to JHS 3", note: "Families welcome" },
  { date: "2027-03-13", title: "Second-term parent–teacher meetings", time: "9:00 am – 1:00 pm", audience: "All parents" },
  { date: "2027-04-01", title: "Second term ends", time: "12:00 noon", audience: "Whole school" },
];

export const newsPage: NewsPageContent = {
  intro: {
    eyebrow: "News and events",
    heading: "What's happening at school",
    text: "Stories from the classroom and the field, the dates every family needs, and what's coming up this term.",
  },
  termDates: {
    eyebrow: "Term dates",
    heading: "2026/27 academic year",
    note: "The school is closed on public holidays. Any changes are confirmed by WhatsApp and on this page.",
  },
  events: {
    eyebrow: "Calendar",
    heading: "Coming up",
    intro: "Key dates for the rest of the first term and into the second.",
  },
};

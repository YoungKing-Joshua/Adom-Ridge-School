import { fees } from "./fees";
import { school } from "./school";
import { termCalendar } from "./terms";

/**
 * Search titles and descriptions for each page. Titles get " | <school name>" added
 * automatically. Keep descriptions roughly 120–160 characters.
 */
export const seo = {
  home: {
    title: `${school.name} | Private school in ${school.town}, ${school.levels}`,
    description: `Private day school on the Akuapem ridge for children from Creche to JHS 3. GES curriculum, classes of no more than 25 and steady BECE preparation.`,
  },
  about: {
    title: "About us",
    description: `Founded in ${school.founded} in ${school.town}, ${school.name} has grown from eleven children to Creche through JHS. Our story, values, leadership and facilities.`,
  },
  academics: {
    title: "Academics and curriculum",
    description: "Early Years, Primary and Junior High: GES subjects, a typical school day, assessment and termly reports, and how we prepare students for the BECE.",
  },
  admissions: {
    title: "Admissions and fees",
    description: `How to apply in five steps, documents to bring, ${fees.academicYear} fees by class, payment by mobile money or bank transfer, and an online enquiry form.`,
  },
  schoolLife: {
    title: "School life",
    description: `Clubs, houses, Cultural Day, trips, uniform, school bus routes, meals and after-school care at ${school.name} in ${school.town}.`,
  },
  news: {
    title: "News, events and term dates",
    description: `Latest news from ${school.name}, the ${termCalendar.academicYear} term dates and the school calendar for the months ahead.`,
  },
  contact: {
    title: "Contact and directions",
    description: `Call, WhatsApp or visit us in ${school.town}, ${school.region}. Ghana Post GPS ${school.ghanaPostGps}, office hours, directions and campus tour times.`,
  },
  prospectus: {
    title: "Prospectus",
    description: `The ${termCalendar.academicYear} prospectus: classes and subjects, fees, term dates and how to apply, ready to print or save as a PDF.`,
  },
  credits: {
    title: "Image credits",
    description: "Sources and photographers for the images used on this site.",
  },
} satisfies Record<string, { title: string; description: string }>;

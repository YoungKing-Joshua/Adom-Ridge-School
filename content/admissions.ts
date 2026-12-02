import type { AdmissionsContent, EnquiryConfig } from "./types";
import { fees } from "./fees";
import { school } from "./school";
import { formatCedis } from "@/lib/format";

const assessmentFee = fees.oneOff.find((f) => f.item.startsWith("Entrance assessment"))?.amount ?? 0;
const registrationFee = fees.oneOff.find((f) => f.item.startsWith("Admission"))?.amount ?? 0;

export const admissions: AdmissionsContent = {
  intro: {
    eyebrow: "Admissions",
    heading: "Joining Adom Ridge",
    text: "We admit children from Creche to JHS 2 throughout the year, subject to space. Most families complete the five steps below in two to three weeks.",
    facts: [
      { label: "Ages", value: "1½ to 15" },
      { label: "Entry points", value: "Start of any term" },
      { label: "Class size", value: "Max. 25" },
      { label: "Decision in", value: "5 working days" },
    ],
  },
  steps: {
    eyebrow: "How to apply",
    heading: "Five steps, from first enquiry to first day",
    items: [
      {
        title: "Enquire",
        text: "Fill in the online form, call or send us a WhatsApp message.",
        detail: "We reply within one working day to answer questions and suggest a visit time.",
      },
      {
        title: "Visit",
        text: "Tour the school with a member of staff, during a normal school day.",
        detail: "Tours run weekdays at 9:00 am and 1:30 pm. Your child is welcome to join a class for an hour.",
      },
      {
        title: "Assessment and interview",
        text: "A short, friendly assessment for your child and a conversation with the Headteacher.",
        detail: `From Basic 1: English and Mathematics, about 45 minutes (${formatCedis(assessmentFee)}). Early Years: an informal play session, no fee.`,
      },
      {
        title: "Submit documents",
        text: "Return the admission form with the documents listed below.",
        detail: `A one-off admission and registration fee of ${formatCedis(registrationFee)} secures the place.`,
      },
      {
        title: "Enrol and pay",
        text: "Pay the first term's fees and collect the uniform pack.",
        detail: "We confirm the start date, add you to the class WhatsApp group and send a welcome pack.",
      },
    ],
  },
  documents: {
    eyebrow: "Documents",
    heading: "What to bring",
    intro: "Photocopies are fine; please bring the originals so we can check them.",
    items: [
      { name: "Child's birth certificate", note: "or passport bio page" },
      { name: "Two recent passport photographs of your child" },
      { name: "Parent or guardian's Ghana Card", note: "or passport for non-Ghanaian parents" },
      { name: "Last two school reports", note: "Basic 1 and above" },
      { name: "Transfer letter from the previous school", note: "Basic 1 and above" },
      { name: "Child health record and immunisation card", note: "Creche to KG 2" },
      { name: "Completed admission form", note: "given to you after the assessment" },
    ],
    ageGuide: [
      { className: "Creche", age: "1½–2" },
      { className: "Nursery 1", age: "2–3" },
      { className: "Nursery 2", age: "3–4" },
      { className: "KG 1", age: "4–5" },
      { className: "KG 2", age: "5–6" },
      { className: "Basic 1", age: "6–7" },
      { className: "Basic 6", age: "11–12" },
      { className: "JHS 1", age: "12–13" },
    ],
    ageNote: "Ages as at 1 September. We place children by age and readiness, and talk to you first if we think a different class would suit your child better.",
  },
  fees: {
    eyebrow: "Fees",
    heading: `Fees for ${fees.academicYear}`,
    intro: "Fees are paid termly, at the start of each term. There are no hidden levies: what you see here is what you pay.",
    note: "Sample fees for this demonstration site.",
  },
  faq: {
    eyebrow: "Questions",
    heading: "Questions parents often ask",
    items: [
      {
        q: "Can my child join in the middle of the year?",
        a: "Yes. We admit at the start of any term, and occasionally mid-term if a place is free. Children joining mid-year get extra support from their class teacher for the first few weeks.",
      },
      {
        q: "Do you admit into JHS 3?",
        a: "Usually not. BECE registration happens early in JHS 3, so we admit into JHS 3 only in exceptional cases and after a conversation with the Deputy Head (Academic).",
      },
      {
        q: "What if my child does not do well in the assessment?",
        a: "The assessment helps us understand where your child is, not to catch them out. If we think another class or extra support would help, we will explain why and agree a plan with you.",
      },
      {
        q: "Can we pay fees in instalments?",
        a: "Yes. You can pay each term in two parts by arrangement with the Bursar before the term starts. Payment by mobile money and bank transfer are both accepted.",
      },
      {
        q: "Is there a discount for siblings?",
        a: "Yes. We give 10% off tuition for the third and any further children enrolled at the same time.",
      },
      {
        q: "Do you offer boarding?",
        a: "No. Adom Ridge is a day school. The school bus covers four routes, and after-school care runs until 5:30 pm.",
      },
      {
        q: "Is lunch provided?",
        a: "Lunch is included for Early Years. From Basic 1, families can choose school lunch for a termly fee or send a packed lunch.",
      },
    ],
  },
  prospectus: {
    eyebrow: "Prospectus",
    heading: "Take it all with you",
    text: "Our prospectus brings classes, fees, term dates and contact details together on a few printable pages. Open it, then print it or save it as a PDF.",
    link: { label: "Open the prospectus", href: "/prospectus" },
  },
  apply: {
    eyebrow: "Apply online",
    heading: "Start your application",
    intro: "Tell us a little about your child. We will contact you within one working day to arrange a visit and, from Basic 1, an assessment.",
    nextSteps: [
      "We call or WhatsApp you within one working day.",
      "We agree a time for your visit and your child's assessment.",
      "You receive our decision within five working days of the assessment.",
    ],
  },
};

export const enquiry: EnquiryConfig = {
  types: [
    { value: "admission", label: "Apply for a place" },
    { value: "visit", label: "Book a campus visit" },
    { value: "prospectus", label: "Request a printed prospectus" },
    { value: "other", label: "Something else" },
  ],
  consent: `I agree to ${school.name} contacting me about this enquiry by phone, WhatsApp or email.`,
  success: {
    heading: "Thank you, {name}. We have your enquiry.",
    text: "A member of our admissions team will contact you within one working day. If it's urgent, call or WhatsApp us on the number below.",
  },
  responseTime: "within one working day",
  // Portfolio demo only. Delete this line once enquiries are delivered to a real school.
  demoNotice: `Demo form: ${school.name} is a fictional school. Enquiries sent here are not delivered to anyone, so please don't enter real personal details.`,
};

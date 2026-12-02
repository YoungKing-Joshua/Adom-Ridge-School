import type { AboutContent } from "./types";
import { school } from "./school";

export const about: AboutContent = {
  intro: {
    eyebrow: "About us",
    heading: "A school that has grown with its community",
    text: "Adom Ridge Academy sits on the Akuapem ridge, where Tetteh Quarshie planted Ghana's first cocoa farm in 1879. We started small in 2004 and have kept the things that mattered then: small classes, teachers who know every child, and an open door for parents.",
    imageSlot: "about-ridge",
  },
  story: {
    eyebrow: "Our story",
    heading: "From eleven children to Creche through JHS",
    paragraphs: [
      "Adom Ridge was founded in 2004 by Mrs Comfort Asare, a retired teacher who wanted a school in Kitase where children could get a strong start without travelling down to Accra every day. The first class met in a rented house with eleven children and two teachers.",
      "Families stayed, word spread, and the school grew one class at a time. We moved to our present site on Ridgeview Close in 2008 and opened Junior High in 2014. Our first JHS 3 class sat the BECE in 2017.",
      "Today we teach children from Creche to JHS 3. The school is larger than Mrs Asare first imagined, but we still cap classes at 25 and we still know every family by name.",
    ],
    milestones: [
      { year: "2004", text: "Opens with eleven children in Creche and Nursery, in a rented house in Kitase" },
      { year: "2008", text: "Moves to the present site on Ridgeview Close; first classroom block completed" },
      { year: "2011", text: "Primary complete from Basic 1 to Basic 6" },
      { year: "2014", text: "Junior High School opens with a JHS 1 class of 22" },
      { year: "2017", text: "First BECE candidates; every student placed in senior high school" },
      { year: "2021", text: "Science laboratory and library block opened" },
      { year: "2026", text: "New computing lab with 30 workstations and solar backup" },
    ],
  },
  headMessage: {
    eyebrow: "From the Headteacher",
    heading: "A welcome from Mrs Owusu-Ansah",
    paragraphs: [
      "Thank you for taking the time to find out about Adom Ridge. Choosing a school is one of the biggest decisions a family makes, and I hope this website, and a visit, will help you make it with confidence.",
      "We want our pupils to leave us confident in their own abilities, kind to the people around them, and ready for whatever senior high school brings. That doesn't happen by accident. It comes from good teaching every day, from high but fair expectations, and from close partnership with parents.",
      "Our classes are small on purpose. Teachers here know each child's strengths, notice early when something is wrong, and talk to parents before small problems become big ones. You will hear from your child's teacher every week, not just at the end of term.",
      "We follow the Ghana Education Service curriculum and prepare our JHS students thoroughly for the BECE. But we also make room for the things children remember: football on the field, drumming for Cultural Day, a part in the carol service, a first book read alone.",
      "My door is open. If you would like to talk about your child, call the office and we will find a time. Better still, come and see a normal school day for yourself.",
    ],
    imageSlot: "head-portrait",
  },
  values: {
    eyebrow: "What we value",
    heading: "Rooted. Rising.",
    intro: `Our motto describes what we want for every child: rooted in good values and a love of learning, rising to meet each new challenge. These five values guide how we work.`,
    items: [
      { name: "Respect", text: "Children greet adults and each other properly, listen when others speak, and look after shared things. Teachers show the same respect to pupils and parents." },
      { name: "Diligence", text: "We expect neat, finished work and steady effort. Homework is set, marked and returned. Good habits matter more than last-minute cramming." },
      { name: "Honesty", text: "We tell parents the truth about how a child is doing, and we teach children to own up to mistakes and learn from them." },
      { name: "Service", text: "Older pupils read with younger ones, every class keeps its own space clean, and JHS students lead our community projects." },
      { name: "Curiosity", text: "Questions are welcome. Science practicals, library time and school trips give children reasons to wonder and to find out." },
    ],
  },
  leadership: {
    eyebrow: "Leadership",
    heading: "The people who run the school",
    intro: "Our senior team between them have more than a hundred years in Ghanaian classrooms.",
    people: [
      { name: "Mrs Comfort Asare", role: "Founder and Proprietress", bio: "Taught in Akuapem schools for thirty years before founding Adom Ridge in 2004. Chairs the school's board." },
      { name: school.headteacher.name, role: school.headteacher.role, bio: "Joined as a Basic 4 teacher in 2009 and became Headteacher in 2016. Holds a master's degree in educational leadership." },
      { name: "Mr Kofi Boateng", role: "Deputy Head (Academic)", bio: "Leads curriculum, assessment and BECE preparation. Teaches JHS Mathematics." },
      { name: "Ms Abena Darko", role: "Head of Early Years", bio: "Leads Creche to KG 2. Trained in early childhood education and phonics teaching." },
      { name: "Mr Yaw Mensah", role: "Bursar", bio: "Your contact for fees, payment plans and receipts. Available in the accounts office every weekday." },
    ],
  },
  staff: {
    sample: true,
    stats: [
      { value: "520", label: "pupils from Creche to JHS 3" },
      { value: "42", label: "trained class and subject teachers" },
      { value: "14", label: "teaching assistants in Early Years and lower primary" },
      { value: "11 yrs", label: "average teaching experience" },
    ],
    note: "Sample figures for this demonstration site.",
  },
  facilities: {
    eyebrow: "Facilities",
    heading: "Built for learning, step by step",
    intro: "Every building on our site was added when the school needed it and could afford it properly.",
    items: [
      { name: "Library", text: "More than 4,000 books, a reading corner for Early Years, and a timetabled library lesson for every class.", imageSlot: "facility-library" },
      { name: "Science laboratory", text: "A fully equipped lab for JHS Integrated Science practicals, also used by Basic 5 and 6 for demonstrations.", imageSlot: "facility-science" },
      { name: "Sports field", text: "A grass field with football pitch and running track, used for PE, house sports and clubs.", imageSlot: "facility-field" },
      { name: "Computing lab", text: "Thirty workstations, a projector and solar-backed power, so lessons continue during outages." },
      { name: "Classrooms", text: "Bright, ventilated rooms with ceiling fans and whiteboards. Early Years rooms open onto a shaded play area." },
      { name: "Sick bay", text: "A full-time school nurse and a two-bed sick bay. Parents are called straight away if a child is unwell." },
    ],
  },
};

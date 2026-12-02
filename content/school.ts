import type { School } from "./types";

/**
 * School identity and settings. Adom Ridge Academy is a FICTIONAL sample school.
 * Address, GPS code, phone numbers and email are invented for the demo.
 */
export const school: School = {
  name: "Adom Ridge Academy",
  // Fictional domain for the demo. Set the real address here (or SITE_URL at build time).
  siteUrl: "https://www.adomridge.edu.gh",
  wordmarkMain: "Adom Ridge",
  wordmarkSub: "Academy",
  motto: "Rooted. Rising.",
  founded: 2004,
  tagline:
    "A private day school for children from Creche to JHS 3, on the Akuapem ridge above Accra.",
  levels: "Nursery to JHS 3",
  town: "Kitase",
  region: "Eastern Region",
  country: "Ghana",
  address: ["Ridgeview Close, off Aburi–Peduase Road", "Kitase, Akuapem South", "Eastern Region, Ghana"],
  ghanaPostGps: "EA-0412-6688",
  phones: [
    { label: "School office", display: "024 555 0142", tel: "+233245550142" },
    { label: "Admissions", display: "020 555 0187", tel: "+233205550187" },
  ],
  whatsapp: { display: "020 555 0187", e164: "233205550187" },
  email: "admissions@adomridge.edu.gh",
  officeHours: [
    { days: "Monday to Friday", hours: "7:30 am – 4:30 pm" },
    { days: "Saturday (admissions only)", hours: "9:00 am – 12:00 noon" },
  ],
  socials: [
    { network: "Facebook", href: "https://www.facebook.com/" },
    { network: "Instagram", href: "https://www.instagram.com/" },
    { network: "YouTube", href: "https://www.youtube.com/" },
  ],
  portals: {
    // Placeholder targets until a real portal provider is configured.
    parentPortal: { label: "Parent Portal", href: "https://parents.example.com", external: true },
    staffLogin: { label: "Staff Login", href: "https://staff.example.com", external: true },
    payFees: { label: "Pay Fees", href: "https://pay.example.com", external: true },
  },
  prospectus: { label: "Download prospectus", href: "/admissions#prospectus" },
  admissionsStatus: "Admissions open · Nursery to JHS 3",
  headteacher: { name: "Mrs Efua Owusu-Ansah", role: "Headteacher" },
  map: {
    // Town-level link for the fictional school. Replace with the school's own pin.
    href: "https://www.google.com/maps/search/?api=1&query=Kitase%2C+Ghana",
    label: "Open Kitase in Google Maps",
  },
  directions: [
    "From Accra, take the Aburi road past Peduase and continue towards Kitase.",
    "About 300 m after the Kitase lorry station, turn left at the blue Ridgeview Close sign, opposite the filling station.",
    "Follow the tarred road for 400 m. The school gate is on your right, just after the small church with the green roof.",
    "Visitor parking is inside the gate. Please sign in at the security post.",
  ],
  features: {
    boarding: false,
    results: true,
    transport: true,
    meals: true,
    french: true,
  },
  sampleNotice:
    "Adom Ridge Academy is a fictional sample school. Names, figures and photos are placeholders.",
};

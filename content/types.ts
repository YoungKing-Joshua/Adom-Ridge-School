/**
 * Content schema for the school template.
 * Every school-specific fact lives in content/*.ts and is typed here.
 * Components read content; they never hardcode school facts.
 */
import type { imageManifest } from "./images";

/* ---------- Shared ---------- */

export type Link = { label: string; href: string; external?: boolean };

/** Every image slot id is derived from the manifest, so a typo is a type error. */
export type ImageSlotId = (typeof imageManifest)[number]["id"];

/* ---------- Images ---------- */

export type ImageAspect = "16:9" | "3:2" | "4:3" | "3:4" | "1:1";

export type ImageSlotDef = {
  /** Stable file name: public/images/<id>.jpg. Replace a photo by dropping in a file with this name. */
  id: string;
  /** Specific, context-aware Pixabay query (see docs/IMAGES.md). */
  query: string;
  /** Tried only if no candidate from `query` survives filtering. */
  fallbackQueries?: string[];
  orientation: "horizontal" | "vertical" | "all";
  aspect: ImageAspect;
  /** Output width in px after cropping (about 800 per CLAUDE.md; the hero needs more). */
  width: number;
  minWidth: number;
  category?: "education" | "people" | "places" | "buildings" | "sports" | "nature";
  /** Extra tags that disqualify a result for this slot (merged with global rejects). */
  rejectTags?: string[];
  /** Tags that make a result a better fit. */
  preferTags?: string[];
  /** Pin a specific Pixabay photo after reviewing picks; the query is then only documentation. */
  pixabayId?: number;
  /** Each group must match at least one of the photo's tags (e.g. an African-context tag AND a child/school tag). */
  requireAny?: readonly (readonly string[])[];
  /** Describes the scene, never claims the people are the school's real staff or pupils. */
  alt: string;
  /** Contains identifiable people: must be swapped for real, consented photos before launch. */
  people: boolean;
  /** true = stock placeholder; set to false once a real school photo is dropped in. */
  placeholder: boolean;
};

/* ---------- School identity ---------- */

export type StageId = "early-years" | "primary" | "jhs";

export type School = {
  name: string;
  /** Public site address, used for canonical URLs, sitemap and Open Graph. SITE_URL env overrides it. */
  siteUrl: string;
  /** First line of the wordmark, e.g. "Adom Ridge". */
  wordmarkMain: string;
  /** Second line of the wordmark, e.g. "Academy". */
  wordmarkSub: string;
  motto: string;
  founded: number;
  /** One-line description used in metadata and the footer. */
  tagline: string;
  levels: string;
  town: string;
  region: string;
  country: string;
  address: string[];
  ghanaPostGps: string;
  phones: { label: string; display: string; tel: string }[];
  whatsapp: { display: string; e164: string };
  email: string;
  officeHours: { days: string; hours: string }[];
  socials: { network: "Facebook" | "Instagram" | "YouTube" | "TikTok" | "X"; href: string }[];
  portals: { parentPortal: Link; staffLogin: Link; payFees: Link };
  prospectus: Link;
  admissionsStatus: string;
  headteacher: { name: string; role: string };
  /** Link out to a map (no third-party embed is loaded unless mapEmbedUrl is set). */
  map: { href: string; label: string; embedUrl?: string };
  /** Landmark-based directions, the way people actually find places in Ghana. */
  directions: string[];
  /** Switch whole features on or off so the template fits schools that don't offer them. */
  features: {
    boarding: boolean;
    results: boolean;
    transport: boolean;
    meals: boolean;
    french: boolean;
  };
  /** Shown in the footer for the demo/portfolio build. Set to "" for a real client. */
  sampleNotice: string;
};

/* ---------- Navigation ---------- */

export type Nav = {
  main: Link[];
  apply: Link;
  footerColumns: { heading: string; links: Link[] }[];
};

/* ---------- Academics ---------- */

export type Stage = {
  id: StageId;
  name: string;
  ages: string;
  classes: string[];
  /** One or two sentences for teasers. */
  summary: string;
  subjects: string[];
  highlights: string[];
  imageSlot: ImageSlotId;
  /** Longer description for the Academics page. */
  details: string[];
  /** A typical school day. */
  day: { time: string; activity: string }[];
};

export type ResultsBlock = {
  sample: boolean;
  eyebrow: string;
  heading: string;
  intro: string;
  stats: { value: string; label: string }[];
  footnote: string;
};

/* ---------- Fees and dates ---------- */

export type FeeRow = {
  sample: boolean;
  stageId: StageId;
  classes: string;
  /** Per term, in Ghana cedis. */
  tuitionPerTerm: number;
  includes: string[];
};

export type FeesInfo = {
  sample: boolean;
  currency: "GHS";
  academicYear: string;
  rows: FeeRow[];
  oneOff: { item: string; amount: number }[];
  notIncluded: string[];
  paymentOptions: { method: string; detail: string }[];
};

export type TermDate = {
  term: string;
  starts: string; // ISO date
  ends: string; // ISO date
  midTerm?: string;
};

export type TermCalendar = { academicYear: string; terms: TermDate[] };

/* ---------- News ---------- */

export type NewsPost = {
  slug: string;
  title: string;
  date: string; // ISO date
  category: "News" | "Event" | "Achievement";
  excerpt: string;
  body: string[];
  /** Optional: posts without a photo get a designed panel. */
  imageSlot?: ImageSlotId;
};

export type SchoolEvent = {
  date: string; // ISO date
  endDate?: string; // ISO date, for multi-day events
  title: string;
  time?: string;
  audience: string;
  note?: string;
  /** School closed on this day. */
  closed?: boolean;
};

/* ---------- Inner pages ---------- */

export type PageIntro = { eyebrow: string; heading: string; text: string; imageSlot?: ImageSlotId };

type SectionCopy = { eyebrow: string; heading: string; intro?: string };

export type AboutContent = {
  intro: PageIntro;
  story: SectionCopy & { paragraphs: string[]; milestones: { year: string; text: string }[] };
  headMessage: SectionCopy & { paragraphs: string[]; imageSlot: ImageSlotId };
  values: SectionCopy & { items: { name: string; text: string }[] };
  leadership: SectionCopy & { people: { name: string; role: string; bio: string }[] };
  staff: { sample: boolean; stats: { value: string; label: string }[]; note: string };
  facilities: SectionCopy & { items: { name: string; text: string; imageSlot?: ImageSlotId }[] };
};

export type AcademicsContent = {
  intro: PageIntro;
  curriculum: SectionCopy & { paragraphs: string[] };
  assessment: SectionCopy & {
    term: { when: string; what: string }[];
    reports: { title: string; text: string }[];
  };
  bece: SectionCopy & { items: { title: string; text: string }[] };
  achievements: SectionCopy & { sample: boolean; items: { year: string; text: string }[] };
};

export type AdmissionsContent = {
  intro: PageIntro & { facts: { label: string; value: string }[] };
  steps: SectionCopy & { items: { title: string; text: string; detail: string }[] };
  documents: SectionCopy & {
    items: { name: string; note?: string }[];
    ageGuide: { className: string; age: string }[];
    ageNote: string;
  };
  fees: SectionCopy & { note: string };
  faq: SectionCopy & { items: { q: string; a: string }[] };
  prospectus: SectionCopy & { text: string; link: Link };
  apply: SectionCopy & { nextSteps: string[] };
};

export type EnquiryType = "admission" | "visit" | "prospectus" | "other";

export type EnquiryConfig = {
  types: { value: EnquiryType; label: string }[];
  consent: string;
  /** Shown after a successful enquiry. {name} is replaced with the parent's first name. */
  success: { heading: string; text: string };
  responseTime: string;
  /**
   * Shown on the form and its success messages while enquiries are not delivered anywhere
   * (portfolio demo). Remove it once delivery is set up for a real school.
   */
  demoNotice?: string;
};

export type PracticalItem = {
  id: string;
  title: string;
  /** Hidden when this school feature is switched off. */
  feature?: keyof School["features"];
  paragraphs: string[];
  rows?: { label: string; value: string }[];
};

export type SchoolLifeContent = {
  intro: PageIntro;
  clubs: SectionCopy & { items: { name: string; when: string; who: string; text: string }[] };
  houses: SectionCopy & { items: { name: string; colour: string; namedFor: string }[]; competitions: string[] };
  calendar: SectionCopy & { items: { month: string; name: string; text: string }[] };
  trips: SectionCopy & { items: { stage: string; places: string[] }[] };
  /** `focus` is a CSS object-position for the crop, e.g. "50% 20%" to keep a face in frame. */
  gallery: SectionCopy & { items: { slot: ImageSlotId; caption: string; focus?: string }[] };
  practical: SectionCopy & { items: PracticalItem[] };
};

export type NewsPageContent = {
  intro: PageIntro;
  termDates: SectionCopy & { note: string };
  events: SectionCopy;
};

export type ContactContent = {
  intro: PageIntro;
  visit: SectionCopy & { times: string[] };
  portals: SectionCopy;
};

/* ---------- Home page ---------- */

type Toggle = { enabled?: boolean };

export type HomeContent = {
  hero: Toggle & {
    eyebrow: string;
    heading: string;
    text: string;
    primary: Link;
    secondary: Link;
    imageSlot: ImageSlotId;
    /** Which side of the photo the content card sits on (desktop), so it doesn't cover the subject. */
    cardSide: "left" | "right";
    /** CSS object-position for the hero crop, e.g. "40% 30%". */
    imageFocus?: string;
    /** Small fact line under the buttons. */
    facts: string[];
  };
  quickLinks: Toggle & {
    heading: string;
    items: { label: string; text: string; href: string; icon: IconName }[];
  };
  welcome: Toggle & {
    eyebrow: string;
    heading: string;
    quote: string;
    paragraphs: string[];
    signOff: { name: string; role: string };
    link: Link;
    imageSlot: ImageSlotId;
  };
  whyChoose: Toggle & {
    eyebrow: string;
    heading: string;
    intro: string;
    points: { title: string; text: string; icon: IconName }[];
    imageSlot: ImageSlotId;
  };
  stages: Toggle & { eyebrow: string; heading: string; intro: string; link: Link; cardLinkLabel: string };
  results: Toggle & { link: Link };
  news: Toggle & { eyebrow: string; heading: string; link: Link };
  visit: Toggle & {
    heading: string;
    text: string;
    primary: Link;
  };
};

/* ---------- Icons ---------- */

export type IconName =
  | "book"
  | "people"
  | "shield"
  | "chat"
  | "calendar"
  | "cash"
  | "download"
  | "clipboard"
  | "arrow-right"
  | "phone"
  | "whatsapp"
  | "pin"
  | "mail"
  | "clock"
  | "menu"
  | "close"
  | "external"
  | "check"
  | "plus";

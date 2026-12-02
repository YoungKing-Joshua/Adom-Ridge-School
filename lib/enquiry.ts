/**
 * Enquiry form rules, shared by the browser (instant feedback) and the API route
 * (the real check). Keep both in sync by keeping them here.
 */
// Direct imports (not "@/content"): this module runs in the browser too.
import { enquiry } from "@/content/admissions";
import { stages } from "@/content/stages";
import { termCalendar } from "@/content/terms";
import type { EnquiryType } from "@/content/types";

const allClasses = () => stages.flatMap((s) => s.classes);

export const ENQUIRY_FIELDS = [
  "enquiryType",
  "parentName",
  "phone",
  "email",
  "childName",
  "childClass",
  "startTerm",
  "message",
  "consent",
] as const;
export type EnquiryField = (typeof ENQUIRY_FIELDS)[number];

export type EnquiryData = {
  enquiryType: EnquiryType;
  parentName: string;
  phone: string;
  email: string;
  childName: string;
  childClass: string;
  startTerm: string;
  message: string;
  consent: boolean;
};

export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

/** Honeypot input name. Real people never see or fill it. */
export const HONEYPOT = "website";
/** Hidden timestamp: forms submitted faster than this are treated as bots. */
export const MIN_FILL_MS = 3000;

export const START_OPTIONS = [
  ...termCalendar.terms.map((t) => `${t.term}, ${termCalendar.academicYear}`),
  "Next academic year",
  "Not sure yet",
];

const MAX = { name: 80, email: 120, message: 1000 };

/** Accepts 024 555 0142, 0245550142, +233 24 555 0142, 233245550142, or other international numbers. */
export function normalisePhone(raw: string) {
  const compact = raw.replace(/[\s\-().]/g, "");
  if (/^0\d{9}$/.test(compact)) return `+233${compact.slice(1)}`;
  if (/^\+?233\d{9}$/.test(compact)) return `+${compact.replace(/^\+/, "")}`;
  if (/^\+\d{8,15}$/.test(compact)) return compact;
  return null;
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function validateEnquiry(input: Record<string, unknown>):
  | { ok: true; data: EnquiryData }
  | { ok: false; errors: EnquiryErrors } {
  const errors: EnquiryErrors = {};
  const types = enquiry.types.map((t) => t.value) as string[];
  const classes = allClasses();

  const enquiryType = str(input.enquiryType);
  if (!types.includes(enquiryType)) errors.enquiryType = "Choose what your enquiry is about.";

  const parentName = str(input.parentName);
  if (parentName.length < 2) errors.parentName = "Enter your name.";
  else if (parentName.length > MAX.name) errors.parentName = `Keep your name under ${MAX.name} characters.`;

  const phoneRaw = str(input.phone);
  const phone = normalisePhone(phoneRaw);
  if (!phoneRaw) errors.phone = "Enter a phone number we can call or WhatsApp.";
  else if (!phone) errors.phone = "Enter a valid phone number, for example 024 555 0142.";

  const email = str(input.email);
  if (email && (email.length > MAX.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)))
    errors.email = "Enter a valid email address, or leave this blank.";

  const childName = str(input.childName);
  if (childName.length < 2) errors.childName = "Enter your child's name.";
  else if (childName.length > MAX.name) errors.childName = `Keep the name under ${MAX.name} characters.`;

  const childClass = str(input.childClass);
  if (!classes.includes(childClass)) errors.childClass = "Choose the class your child would join.";

  const startTerm = str(input.startTerm);
  if (startTerm && !START_OPTIONS.includes(startTerm)) errors.startTerm = "Choose a start date from the list.";

  const message = str(input.message);
  if (message.length > MAX.message) errors.message = `Keep your message under ${MAX.message} characters.`;

  const consent = input.consent === true || input.consent === "on" || input.consent === "true";
  if (!consent) errors.consent = "Tick the box so we can contact you about your enquiry.";

  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    data: {
      enquiryType: enquiryType as EnquiryType,
      parentName,
      phone: phone!,
      email,
      childName,
      childClass,
      startTerm,
      message,
      consent,
    },
  };
}

/** True if the submission looks automated (honeypot filled, or submitted impossibly fast). */
export function looksLikeSpam(input: Record<string, unknown>, now = Date.now()) {
  if (str(input[HONEYPOT])) return true;
  const started = Number(input.startedAt);
  // No timestamp (e.g. no-JS submission) is allowed; only a too-fast one is suspicious.
  return Number.isFinite(started) && started > 0 && now - started < MIN_FILL_MS;
}

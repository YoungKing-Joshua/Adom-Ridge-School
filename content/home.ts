import type { HomeContent } from "./types";
import { school } from "./school";

export const home: HomeContent = {
  hero: {
    eyebrow: "Creche to JHS 3 · Kitase, Akuapem",
    heading: "Strong foundations, from first steps to BECE.",
    text: "A private day school on the Akuapem ridge, following the GES curriculum with no more than 25 children in a class. Admissions for January and September 2027 are open now.",
    primary: { label: "Apply online", href: "/admissions#apply" },
    secondary: { label: "Book a campus visit", href: "/contact#visit" },
    imageSlot: "hero-main",
    cardSide: "right",
    imageFocus: "35% 40%",
    facts: ["Founded 2004", "Max. 25 per class", "School bus on 4 routes"],
  },
  quickLinks: {
    heading: "Quick links for parents",
    items: [
      {
        label: "How to apply",
        text: "Five steps, from first enquiry to first day.",
        href: "/admissions#steps",
        icon: "clipboard",
      },
      {
        label: "Fees and payments",
        text: "Termly fees by class, MoMo and bank transfer.",
        href: "/admissions#fees",
        icon: "cash",
      },
      {
        label: "Term dates",
        text: "The 2026/27 calendar, mid-terms and holidays.",
        href: "/news#term-dates",
        icon: "calendar",
      },
      {
        label: "Download prospectus",
        text: "Classes, fees and daily routine, ready to print or save as PDF.",
        href: "/admissions#prospectus",
        icon: "download",
      },
    ],
  },
  welcome: {
    eyebrow: "From the Headteacher",
    heading: "Every child here is known by name",
    quote:
      "We want our pupils to leave us confident in their own abilities, kind to the people around them, and ready for whatever senior high school brings.",
    paragraphs: [
      "Adom Ridge began in 2004 with eleven children in a rented house in Kitase. We have grown since then, but we have kept our classes small on purpose. Teachers here know each child's strengths, notice early when something is wrong, and talk to parents before small problems become big ones.",
    ],
    signOff: school.headteacher,
    link: { label: "Read the full welcome", href: "/about#headteacher" },
    imageSlot: "head-portrait",
  },
  whyChoose: {
    eyebrow: "Why families choose us",
    heading: "What parents tell us matters most",
    intro:
      "When we ask new families why they chose Adom Ridge, the same four answers come up.",
    points: [
      {
        title: "The GES curriculum, taught well",
        text: "We follow the Ghana Education Service curriculum from KG to JHS, with phonics from Nursery 1, French from Basic 4 and a weekly Computing lesson in our lab.",
        icon: "book",
      },
      {
        title: "No more than 25 in a class",
        text: "Up to Basic 3, every class has a teacher and a teaching assistant. Children get attention, and teachers have time to mark work properly.",
        icon: "people",
      },
      {
        title: "A safe, walled campus",
        text: "Gated entry with a visitors' book, named pick-up cards for every child, a school nurse on site, and a first-aider on every trip.",
        icon: "shield",
      },
      {
        title: "You always know how it's going",
        text: "Weekly class updates on WhatsApp, a written report each term and a parent–teacher meeting every term. You can book time with any teacher.",
        icon: "chat",
      },
    ],
    imageSlot: "why-campus",
  },
  stages: {
    eyebrow: "Our classes",
    heading: "Three stages, one path from Creche to JHS 3",
    intro: "Children can join at any stage, subject to space and a short entrance assessment from Basic 1 upwards.",
    link: { label: "Explore academics", href: "/academics" },
    cardLinkLabel: "Subjects and daily routine",
  },
  results: {
    link: { label: "Academics and results", href: "/academics#results" },
  },
  news: {
    eyebrow: "News and events",
    heading: "Latest from the ridge",
    link: { label: "All news and term dates", href: "/news" },
  },
  visit: {
    heading: "Come and see a school day for yourself",
    text: "Campus tours run Monday to Friday at 9:00 am and 1:30 pm during term. Bring your child along: they are welcome to spend an hour in a class.",
    primary: { label: "Book a visit", href: "/contact#visit" },
  },
};

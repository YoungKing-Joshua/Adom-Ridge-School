export { school } from "./school";
export { nav } from "./nav";
export { stages } from "./stages";
export { results } from "./results";
export { news, events, newsPage } from "./news";
export { termCalendar } from "./terms";
export { fees } from "./fees";
export { home } from "./home";
export { about } from "./about";
export { academics } from "./academics";
export { admissions, enquiry } from "./admissions";
export { schoolLife } from "./school-life";
export { contact } from "./contact";
export { imageManifest } from "./images";
export { seo } from "./seo";
export type * from "./types";

import { news } from "./news";
import { school } from "./school";
import { stages } from "./stages";
import type { School, StageId } from "./types";

/** News sorted newest first. */
export function latestNews(count = news.length) {
  return [...news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, count);
}

export function getPost(slug: string) {
  return news.find((p) => p.slug === slug);
}

export function getStage(id: StageId) {
  const stage = stages.find((s) => s.id === id);
  if (!stage) throw new Error(`Unknown stage "${id}"`);
  return stage;
}

/** Every class name across all stages, in order (for the enquiry form's level selector). */
export function allClasses() {
  return stages.flatMap((s) => s.classes);
}

export function featureOn(feature?: keyof School["features"]) {
  return !feature || school.features[feature];
}

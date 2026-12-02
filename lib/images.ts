import fs from "node:fs";
import path from "node:path";
import { imageManifest } from "@/content/images";
import type { ImageSlotDef, ImageSlotId } from "@/content/types";

export type ResolvedImage = {
  id: ImageSlotId;
  /** null when no file exists yet: components render the designed fallback. */
  src: string | null;
  alt: string;
  width: number;
  height: number;
  placeholder: boolean;
};

const ratio = (aspect: ImageSlotDef["aspect"]) => {
  const [w, h] = aspect.split(":").map(Number);
  return w / h;
};

/**
 * Resolve an image slot at build time. Checks the file on disk (not the lock), so a
 * school's own photo dropped into public/images/<id>.jpg is picked up with no other change.
 */
export function getImage(id: ImageSlotId): ResolvedImage {
  const slot: ImageSlotDef | undefined = imageManifest.find((s) => s.id === id);
  if (!slot) throw new Error(`Unknown image slot "${id}"`);
  const file = path.join(process.cwd(), "public", "images", `${id}.jpg`);
  return {
    id,
    src: fs.existsSync(file) ? `/images/${id}.jpg` : null,
    alt: slot.alt,
    width: slot.width,
    height: Math.round(slot.width / ratio(slot.aspect)),
    placeholder: slot.placeholder,
  };
}

/** True when the slot has an image file on disk (false for no slot, or a cleared slot). */
export function hasImage(id?: ImageSlotId) {
  return Boolean(id && getImage(id).src);
}

export function aspectCss(id: ImageSlotId) {
  const slot = imageManifest.find((s) => s.id === id)!;
  return slot.aspect.replace(":", " / ");
}

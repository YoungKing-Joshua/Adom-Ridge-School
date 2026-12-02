#!/usr/bin/env node
/**
 * Generate the site icons from the crest, coloured from the theme tokens in app/globals.css.
 * Re-run after changing brand colours:  npm run icons
 *
 * Writes (Next.js file conventions, picked up automatically):
 *   app/icon.svg        modern browsers
 *   app/favicon.ico     16/32/48 px, legacy browsers and bookmarks
 *   app/apple-icon.png  180 px, iOS home screen (crest on ivory with padding)
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = readFileSync(path.join(ROOT, "app", "globals.css"), "utf8");
const token = (name) => {
  const m = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{3,8})`));
  if (!m) throw new Error(`Token --color-${name} not found in app/globals.css`);
  return m[1];
};
const c = {
  brand: token("brand"),
  accent: token("accent"),
  ivory: token("ivory"),
  terracotta: token("terracotta"),
};

// Crest from docs/DESIGN.md. viewBox is widened to a square so the icon isn't squashed.
const crest = `
  <path d="M3 52V22A21 21 0 0 1 45 22V52Z" fill="${c.brand}"/>
  <circle cx="24" cy="30" r="9" fill="${c.accent}"/>
  <path d="M24 8V13M11 14L14.5 17.5M37 14L33.5 17.5" stroke="${c.accent}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M3 52V41Q13 31 24 40T45 39V52Z" fill="${c.ivory}"/>
  <path d="M3 52V47Q14 40 24 46T45 45V52Z" fill="${c.terracotta}"/>`;

const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 0 54 54">${crest}</svg>\n`;
const appleSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -10 76 76"><rect x="-14" y="-10" width="76" height="76" fill="${c.ivory}"/>${crest}</svg>`;

writeFileSync(path.join(ROOT, "app", "icon.svg"), iconSvg);

await sharp(Buffer.from(appleSvg), { density: 400 })
  .resize(180, 180)
  .png()
  .toFile(path.join(ROOT, "app", "apple-icon.png"));

// ICO container with embedded PNGs (supported by all current browsers).
const sizes = [16, 32, 48];
const pngs = await Promise.all(
  sizes.map((s) => sharp(Buffer.from(iconSvg), { density: 400 }).resize(s, s).png().toBuffer())
);
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = sizes.map((s, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0); // width
  e.writeUInt8(s, 1); // height
  e.writeUInt8(0, 2); // palette
  e.writeUInt8(0, 3); // reserved
  e.writeUInt16LE(1, 4); // colour planes
  e.writeUInt16LE(32, 6); // bits per pixel
  e.writeUInt32LE(pngs[i].length, 8);
  e.writeUInt32LE(offset, 12);
  offset += pngs[i].length;
  return e;
});
writeFileSync(path.join(ROOT, "app", "favicon.ico"), Buffer.concat([header, ...entries, ...pngs]));

console.log("Icons written: app/icon.svg, app/favicon.ico (16/32/48), app/apple-icon.png (180)");

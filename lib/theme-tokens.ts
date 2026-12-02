import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Read colour tokens from app/globals.css for places CSS variables can't reach
 * (generated images). Server/build-time only. globals.css stays the single source.
 */
export function themeColor(name: string): string {
  const css = readFileSync(path.join(process.cwd(), "app", "globals.css"), "utf8");
  const m = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{3,8})`));
  if (!m) throw new Error(`Theme token --color-${name} not found in app/globals.css`);
  return m[1];
}

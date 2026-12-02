import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { school } from "@/content";
import { themeColor } from "@/lib/theme-tokens";

/**
 * Default share image (WhatsApp, Facebook, X, search) for every page.
 * Generated once at build time from content and theme tokens; the crest is app/icon.svg
 * (regenerate it with `npm run icons` after changing brand colours).
 */
export const alt = `${school.name}: ${school.motto}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const brand = themeColor("brand");
  const brandDeep = themeColor("brand-deep");
  const accent = themeColor("accent");
  const ivory = themeColor("ivory");
  const terracotta = themeColor("terracotta");
  const crest = readFileSync(path.join(process.cwd(), "app", "icon.svg"), "utf8");
  const crestSrc = `data:image/svg+xml;base64,${Buffer.from(crest).toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: brand, position: "relative" }}>
        <div style={{ display: "flex", flex: 1, alignItems: "center", gap: 56, padding: "0 88px 110px" }}>
          {/* Ivory tile so the green crest stands out on the green background */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 250, height: 250, borderRadius: 40, background: ivory }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> */}
            <img src={crestSrc} width={190} height={190} alt="" />
          </div>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 760 }}>
            <div style={{ fontSize: 76, fontWeight: 700, color: "#fff", lineHeight: 1.05, letterSpacing: -1 }}>{school.name}</div>
            <div style={{ fontSize: 40, fontWeight: 700, color: accent, marginTop: 18 }}>{school.motto}</div>
            <div style={{ fontSize: 30, color: ivory, opacity: 0.9, marginTop: 22, lineHeight: 1.35 }}>
              {`${school.levels} · ${school.town}, ${school.region}`}
            </div>
          </div>
        </div>
        <svg width="1200" height="150" viewBox="0 0 1200 150" style={{ position: "absolute", bottom: 0, left: 0 }}>
          <path d="M0 150V80Q250 10 600 68T1200 52V150Z" fill={terracotta} />
          <path d="M0 150V108Q280 56 600 98T1200 88V150Z" fill={brandDeep} />
        </svg>
      </div>
    ),
    size,
  );
}

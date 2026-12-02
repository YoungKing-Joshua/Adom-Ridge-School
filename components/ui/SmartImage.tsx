import Image from "next/image";
import type { ImageSlotId } from "@/content/types";
import { aspectCss, getImage } from "@/lib/images";
import { Crest } from "@/components/brand/Crest";

type Props = {
  /** Omit for content with no photo (e.g. a text-only news post): the designed panel is shown. */
  slot?: ImageSlotId;
  /** Aspect ratio used when there is no slot, e.g. "4 / 3". */
  fallbackAspect?: string;
  /** Responsive `sizes` hint. Always set this to the real rendered width. */
  sizes: string;
  /** Wrapper classes (radius, sizing). */
  className?: string;
  /** Above-the-fold images only (the hero). */
  preload?: boolean;
  /**
   * "ratio": the wrapper keeps the slot's aspect ratio (default).
   * "fill": the wrapper fills its parent; give it a height via className.
   */
  layout?: "ratio" | "fill";
  /** CSS object-position, for crops where the subject isn't central. */
  focus?: string;
};

const showBadges =
  process.env.NODE_ENV === "development" && process.env.SHOW_PLACEHOLDER_BADGES !== "false";

/**
 * Renders a manifest image slot from public/images. If the file is missing, shows a
 * designed fallback panel (never a broken image). In dev, stock placeholders get a small
 * "Placeholder photo" badge so they are easy to spot and replace.
 */
export function SmartImage({ slot, fallbackAspect = "4 / 3", sizes, className = "", preload, layout = "ratio", focus }: Props) {
  const img = slot ? getImage(slot) : null;
  const style = layout === "ratio" ? { aspectRatio: slot ? aspectCss(slot) : fallbackAspect } : undefined;

  return (
    <div className={`relative overflow-hidden bg-ivory ${className}`} style={style}>
      {img?.src ? (
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes={sizes}
          // Above-the-fold (hero) photos use 70: indistinguishable at full bleed, ~20% fewer bytes.
          quality={preload ? 70 : 78}
          // Above-the-fold images load eagerly at high priority (Next 16 recommends this over
          // `preload`, which only adds a preload link without fetchpriority).
          loading={preload ? "eager" : undefined}
          fetchPriority={preload ? "high" : undefined}
          className="object-cover"
          style={focus ? { objectPosition: focus } : undefined}
        />
      ) : (
        <ImageFallback />
      )}
      {showBadges && img?.placeholder && img.src && (
        <span className="pointer-events-none absolute top-2 left-2 rounded bg-brand-deep/85 px-2 py-1 text-[0.6875rem] font-bold tracking-wide text-white uppercase">
          Placeholder photo
        </span>
      )}
    </div>
  );
}

/** Clean, on-brand panel shown where no suitable photo exists yet. */
function ImageFallback() {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-ivory">
      <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-1/2 w-full">
        <path d="M0 300V190Q100 120 200 175T400 165V300Z" fill="var(--color-border)" />
        <path d="M0 300V240Q110 190 200 230T400 222V300Z" fill="var(--color-terracotta)" opacity="0.35" />
      </svg>
      <Crest className="relative h-16 w-14 opacity-90" />
    </div>
  );
}

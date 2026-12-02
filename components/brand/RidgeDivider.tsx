type Props = {
  /** Token name of the band this divider leads into (the ridge colour). */
  fill?: "brand" | "brand-deep" | "ivory" | "white";
  className?: string;
};

/**
 * The two ridges from the crest, stretched into a section edge. Use sparingly
 * (two or three places on the whole site), per docs/DESIGN.md.
 */
export function RidgeDivider({ fill = "brand-deep", className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={`block h-8 w-full sm:h-12 lg:h-16 ${className}`}
    >
      <path
        d="M0 64V40Q300 0 720 34T1440 26V64Z"
        fill="var(--color-terracotta)"
        opacity="0.9"
      />
      <path d="M0 64V52Q340 22 720 48T1440 42V64Z" fill={`var(--color-${fill})`} />
    </svg>
  );
}

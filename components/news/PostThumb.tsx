import type { NewsPost } from "@/content/types";
import { formatDate } from "@/lib/format";
import { hasImage } from "@/lib/images";
import { SmartImage } from "@/components/ui/SmartImage";

/**
 * Thumbnail for a news post: its photo, or for posts without one, a typographic
 * date tile (looks deliberate, unlike repeating the same fallback panel).
 */
export function PostThumb({ post, sizes, className = "" }: { post: NewsPost; sizes: string; className?: string }) {
  if (hasImage(post.imageSlot)) {
    return <SmartImage slot={post.imageSlot} sizes={sizes} className={className} />;
  }
  return (
    <div
      aria-hidden="true"
      className={`flex aspect-[4/3] flex-col items-center justify-center bg-brand text-white ${className}`}
    >
      <span className="font-display text-[2rem] leading-none font-semibold text-accent sm:text-[2.5rem]">
        {Number(post.date.slice(8, 10))}
      </span>
      <span className="mt-1 text-xs font-bold tracking-[0.14em] uppercase sm:text-sm">
        {formatDate(post.date, { day: undefined, year: undefined, month: "short" })}
      </span>
    </div>
  );
}

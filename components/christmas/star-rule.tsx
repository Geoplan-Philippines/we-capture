import { starPoints } from "@/lib/frame/layout";
import { cn } from "@/lib/utils";

const STAR = starPoints(50, 54, 50)
  .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
  .join(" ");

/** Thin silver rule with a star in the middle. `starSize` is any CSS length. */
export function StarRule({ className, starSize = "1rem" }: { className?: string; starSize?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center gap-[0.7em] text-ice", className)} style={{ fontSize: starSize }}>
      <span className="h-px flex-1 bg-linear-to-l from-ice to-transparent" />
      <svg viewBox="0 0 100 100" className="size-[1em] shrink-0 text-white" fill="currentColor">
        <polygon points={STAR} />
      </svg>
      <span className="h-px flex-1 bg-linear-to-r from-ice to-transparent" />
    </div>
  );
}

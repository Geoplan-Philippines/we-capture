"use client";

import { motion, useReducedMotion } from "motion/react";
import { event } from "@/lib/event";
import { titleTracking } from "@/lib/frame/layout";
import { cn } from "@/lib/utils";
import { StarRule } from "./star-rule";

const SPARKLES = [
  { left: "3%", top: "14%", size: "0.24em", delay: 0.6 },
  { left: "55%", top: "6%", size: "0.3em", delay: 2.1 },
  { left: "96%", top: "52%", size: "0.22em", delay: 3.4 },
];

/**
 * The event title: spaced caps, the silver script headline with a slow shimmer
 * and a few sparkles, a star rule, and spaced caps again. The frame compositor
 * draws the same stack. The font size sets the script; everything else follows.
 */
export function TitleStack({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const caps = "block leading-none font-semibold whitespace-nowrap text-ice uppercase";
  // Spacing trails the last letter too; pad the front to keep the caps centered.
  const spacing = { letterSpacing: `${titleTracking}em`, paddingLeft: `${titleTracking}em` };
  return (
    <motion.h1
      className={cn("flex w-fit flex-col items-center leading-none", className)}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {event.titleTop ? (
        <span className={cn(caps, "text-[0.31em]")} style={spacing}>
          {event.titleTop}{" "}
        </span>
      ) : null}
      <span className="relative font-script leading-[1.2] whitespace-nowrap">
        <span className="silver-text" data-text={event.theme}>
          {event.theme}
        </span>{" "}
        {reduced
          ? null
          : SPARKLES.map((s) => (
              <motion.svg
                key={s.left}
                viewBox="0 0 100 100"
                aria-hidden
                className="absolute text-white"
                style={{ left: s.left, top: s.top, width: s.size, height: s.size }}
                initial={{ opacity: 0, scale: 0.2 }}
                animate={{ opacity: [0, 1, 0], scale: [0.2, 1, 0.2] }}
                transition={{ duration: 1.6, delay: s.delay, repeat: Infinity, repeatDelay: 2.8, ease: "easeInOut" }}
              >
                <path fill="currentColor" d="M50 0Q54 46 100 50Q54 54 50 100Q46 54 0 50Q46 46 50 0Z" />
              </motion.svg>
            ))}
      </span>
      <StarRule className="-mt-[0.4em] w-[21em]" starSize="0.16em" />
      {event.titleBottom ? (
        <span className={cn(caps, "mt-[0.38em] text-[0.27em]")} style={spacing}>
          {event.titleBottom}
        </span>
      ) : null}
    </motion.h1>
  );
}

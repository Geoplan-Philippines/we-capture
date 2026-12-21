"use client";

import { motion, useReducedMotion } from "motion/react";
import { Snowflake } from "./snowflake";

type Flake = {
  kind: "flake" | "dot";
  /** Horizontal start, percent of the width. */
  x: number;
  /** Size in vmax, so phones and the booth screen get similar snow. */
  size: number;
  opacity: number;
  /** Sideways travel over one fall, in vw. */
  drift: number;
  turn: number;
  duration: number;
  /** How far down the flake already is when the snow appears, 0 to 1. */
  phase: number;
};

// Fixed pseudo-random values: the server and the browser must render the same snow.
const FLAKES: Flake[] = Array.from({ length: 28 }, (_, i) => {
  const r = (salt: number) => {
    const v = Math.sin((i + 1) * 12.9898 + salt * 78.233) * 43758.5453;
    return Math.round((v - Math.floor(v)) * 1000) / 1000;
  };
  const kind = i % 5 < 2 ? "flake" : "dot";
  return {
    kind,
    // Evenly spread, then jittered; any prefix of the list still covers the width.
    x: Math.round((((i * 0.618034) % 1) * 100 + r(1) * 3) * 10) / 10,
    size: kind === "flake" ? 0.8 + r(2) * 1.1 : 0.25 + r(2) * 0.4,
    opacity: kind === "flake" ? 0.35 + r(3) * 0.35 : 0.4 + r(3) * 0.45,
    drift: Math.round((r(4) - 0.5) * 120) / 10,
    turn: Math.round((r(5) - 0.5) * 360),
    duration: 15 + r(6) * 14,
    phase: r(7),
  };
});

/**
 * Falling snow behind the interface. Every flake is one element that only
 * animates `transform`, so the browser's compositor moves it without layout,
 * paint, or per-frame JavaScript, and the camera preview keeps its frame rate.
 */
export function Snowfall({ count = FLAKES.length }: { count?: number }) {
  const reduced = useReducedMotion();
  if (reduced) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {FLAKES.slice(0, count).map((flake, i) => {
        const at = (p: number) =>
          `translate3d(${(flake.drift * p).toFixed(2)}vw, ${(p * 112 - 6).toFixed(2)}vh, 0px) rotate(${(flake.turn * p).toFixed(1)}deg)`;
        return (
          <motion.div
            key={i}
            className="absolute top-0"
            style={{
              left: `${flake.x}%`,
              width: `${flake.size.toFixed(3)}vmax`,
              height: `${flake.size.toFixed(3)}vmax`,
              opacity: flake.opacity.toFixed(3),
              willChange: "transform",
            }}
            initial={{ transform: at(flake.phase) }}
            // Start mid-fall, leave at the bottom, re-enter at the top.
            animate={{ transform: [at(flake.phase), at(1), at(0), at(flake.phase)] }}
            transition={{
              duration: flake.duration,
              times: [0, 1 - flake.phase, 1 - flake.phase, 1],
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {flake.kind === "flake" ? (
              <Snowflake className="h-full w-full text-ice" />
            ) : (
              <div className="h-full w-full rounded-full bg-[radial-gradient(circle,white_20%,rgb(160_195_255/0.6)_45%,transparent_70%)]" />
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

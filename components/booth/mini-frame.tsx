"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo } from "react";
import { StarRule } from "@/components/christmas/star-rule";
import { event } from "@/lib/event";
import { bracketBars, frameGeometry, pinnedArt, titleTracking, type CapsLine, type FrameGeometry, type FrameKind, type Rect } from "@/lib/frame/layout";
import { cn } from "@/lib/utils";

/**
 * A live miniature of the final frame, drawn from the same geometry as the
 * canvas compositor. Slots fill in as shots are taken. Fits inside its parent,
 * which needs a definite width and height.
 */
export function MiniFrame({
  kind,
  shotWidth,
  shotHeight,
  thumbs = [],
  activeIndex,
  className,
}: {
  kind: FrameKind;
  shotWidth: number;
  shotHeight: number;
  thumbs?: string[];
  activeIndex?: number;
  className?: string;
}) {
  const geo = useMemo(
    () => frameGeometry(kind, shotWidth, shotHeight, event),
    [kind, shotWidth, shotHeight],
  );
  const place = (r: Rect) => ({
    left: `${(r.x / geo.width) * 100}%`,
    top: `${(r.y / geo.height) * 100}%`,
    width: `${(r.w / geo.width) * 100}%`,
    height: `${(r.h / geo.height) * 100}%`,
  });
  const background = event.backgrounds[geo.art];

  return (
    <div className="flex h-full w-full items-center justify-center" style={{ containerType: "size" }}>
    <div
      className={cn("relative overflow-hidden bg-night bg-cover bg-center", className)}
      style={{
        aspectRatio: `${geo.width} / ${geo.height}`,
        width: `min(100cqw, calc(100cqh * ${geo.width / geo.height}))`,
        ...(geo.header ? { backgroundColor: pinnedArt.fill } : { backgroundImage: `url(${background})` }),
        containerType: "inline-size",
      }}
    >
      {geo.header ? (
        <ChristmasArt geo={geo} header={geo.header} src={background} />
      ) : (
        <div className="absolute inset-0 bg-night/25" />
      )}
      {bracketBars(geo.brackets).map((bar, i) => (
        <div key={`b${i}`} className="absolute min-h-[1.5px] min-w-[1.5px] bg-accent" style={place(bar)} />
      ))}
      {geo.mats.map((mat, i) => (
        <div key={`m${i}`} className="absolute" style={{ ...place(mat), background: event.colors.mat }} />
      ))}
      {geo.slots.map((slot, i) => (
        <div key={`s${i}`} className="absolute overflow-hidden bg-[#1a2a52]" style={place(slot)}>
          <AnimatePresence>
            {thumbs[i] ? (
              <motion.img
                key={thumbs[i]}
                src={thumbs[i]}
                alt=""
                className="absolute inset-0 h-full w-full object-contain"
                initial={{ opacity: 0, scale: 1.15 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              />
            ) : null}
          </AnimatePresence>
          {activeIndex === i && !thumbs[i] ? (
            <motion.div
              className="absolute inset-0 border-[3px] border-accent bg-accent/15"
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
          ) : null}
        </div>
      ))}
      {geo.panel ? (
        <div
          className="absolute bg-panel"
          style={{ ...place(geo.panel), borderRadius: `${(geo.panel.radius / geo.width) * 100}cqw` }}
        />
      ) : null}
      {geo.logos.map((r, i) => {
        const logo = event.logos[i];
        return logo ? (
          // eslint-disable-next-line @next/next/no-img-element -- tiny static logo positioned by percentage
          <img key={logo.src} src={logo.src} alt="" className="absolute" style={place(r)} draggable={false} />
        ) : null;
      })}
      {geo.dividers.map((d, i) => (
        <div key={`d${i}`} className="absolute" style={{ ...place(d), background: event.colors.panelRule }} />
      ))}
    </div>
    </div>
  );
}

/** Artwork and title, placed as the compositor draws them. */
function ChristmasArt({
  geo,
  header,
  src,
}: {
  geo: FrameGeometry;
  header: NonNullable<FrameGeometry["header"]>;
  src: string;
}) {
  const cqw = (v: number) => `${(v / geo.width) * 100}cqw`;
  const center = (cx: number, cy: number) => ({ left: cqw(cx), top: cqw(cy) });
  const { top, bottom } = pinnedArt;
  const fade = (from: number, to: number, a: string, b: string) =>
    `linear-gradient(to bottom, ${a} ${from * 100}%, ${b} ${to * 100}%)`;
  const centered = "absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap";
  const caps = (text: string | undefined, line: CapsLine) =>
    text ? (
      <span
        className={`${centered} leading-none font-semibold text-ice uppercase`}
        style={{
          ...center(line.cx + (line.size * titleTracking) / 2, line.cy),
          fontSize: cqw(line.size),
          letterSpacing: `${titleTracking}em`,
        }}
      >
        {text}
      </span>
    ) : null;
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative background layer */}
      <img
        src={src}
        alt=""
        className="absolute inset-x-0 top-0 w-full"
        style={{ maskImage: fade(top.solidUntil, top.goneAt, "black", "transparent") }}
        draggable={false}
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative background layer */}
      <img
        src={src}
        alt=""
        className="absolute inset-x-0 bottom-0 w-full"
        style={{ maskImage: fade(bottom.goneAt, bottom.solidFrom, "transparent", "black") }}
        draggable={false}
      />
      <div
        className="absolute inset-x-0 top-0"
        style={{
          height: cqw(geo.brackets.rect.y),
          opacity: pinnedArt.shadeAlpha,
          background: `radial-gradient(closest-side, ${pinnedArt.shade} 60%, transparent)`,
        }}
      />
      <span
        className={`${centered} font-script leading-none text-white`}
        style={{ ...center(geo.theme.cx, geo.theme.cy), fontSize: cqw(geo.theme.size) }}
      >
        {event.theme}
      </span>
      <div className={centered} style={{ ...center(header.rule.cx, header.rule.cy), width: cqw(header.rule.w) }}>
        <StarRule starSize={cqw(header.rule.star * 2)} />
      </div>
      {caps(event.titleTop, header.top)}
      {caps(event.titleBottom, header.bottom)}
    </>
  );
}

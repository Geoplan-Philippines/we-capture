/**
 * Event branding. Everything that changes from one event to the next lives
 * here: logos, frame backgrounds, the theme line, colors, and whether the
 * download page asks for a name and email. For a new event, drop its files in
 * `public/events/<slug>/`, add a config below, and point ACTIVE_EVENT at it.
 *
 * The booth UI, the composed photo frame, and the download page all read from
 * this config, so nothing else needs editing.
 */

export type EventLogo = {
  src: string;
  alt: string;
  /** Intrinsic pixel size of the file, used for aspect ratio. */
  width: number;
  height: number;
};

/**
 * Overall style of the booth, frame, and download page.
 * - `standard`: expanded sans headings; logos and theme on a white panel under the photos.
 * - `christmas`: a text title (spaced caps, silver script, spaced caps), star rules,
 *   and falling snow. The title sits above the photos and no logos are shown.
 */
export type EventLook = "standard" | "christmas";

export type EventConfig = {
  slug: string;
  name: string;
  look: EventLook;
  /** Headline printed on the frame. */
  theme: string;
  /** Lines above and below the theme in the title. Only the `christmas` look draws them. */
  titleTop?: string;
  titleBottom?: string;
  colors: {
    /** Deep background behind the booth and download page. */
    night: string;
    /** Theme text on the frame, primary buttons, links. */
    primary: string;
    /** Viewfinder corners, countdown ring, highlights. */
    accent: string;
    /** Logo panel fill. The logos ship on white, so keep this white unless they change. */
    panel: string;
    /** Hairline between the logos inside the panel. */
    panelRule: string;
    /** Mat around each photo on the frame. */
    mat: string;
  };
  /** Shown left to right on the logo panel. Leave empty for an event without logos. */
  logos: readonly EventLogo[];
  /** Full-bleed frame backgrounds. Tall frames use `portrait`, wide frames use `landscape`. */
  backgrounds: {
    portrait: string;
    landscape: string;
    /**
     * Share of each background's height, from the bottom, that nothing may cover.
     * Only the `christmas` look reads it; it expects 9:16 and 16:9 artwork.
     */
    keepClear?: { portrait: number; landscape: number };
  };
  /**
   * Name and email form on the download page, with the line shown under it.
   * `null` turns it off: visitors download right away and no lead is saved.
   */
  leadForm: { privacyNote: string } | null;
};

const mia2026: EventConfig = {
  slug: "mia-2026",
  name: "MIA 2026",
  look: "standard",
  theme: "Transcending Excellence Through Innovation",
  colors: {
    night: "#060E2A",
    primary: "#0D57A6",
    accent: "#F47920",
    panel: "#FFFFFF",
    panelRule: "#D4DCE8",
    mat: "#FFFFFF",
  },
  logos: [
    { src: "/events/mia-2026/geoplan.png", alt: "Geoplan", width: 730, height: 224 },
    { src: "/events/mia-2026/meralco.png", alt: "Meralco", width: 878, height: 727 },
  ],
  backgrounds: {
    portrait: "/events/mia-2026/bg-portrait.jpg",
    landscape: "/events/mia-2026/bg-landscape.jpg",
  },
  leadForm: {
    privacyNote: "Your name and email go to the Geoplan team at MIA 2026. Your photo downloads right after.",
  },
};

/** Internal Geoplan Christmas Party, December 22, 2026. */
const xmas2026: EventConfig = {
  slug: "xmas-2026",
  name: "Geoplan Christmas Party",
  look: "christmas",
  theme: "Christmas Party",
  titleTop: "Geoplan",
  titleBottom: "2026",
  colors: {
    night: "#061A4A",
    primary: "#1F5FD1",
    accent: "#C9D3E3",
    panel: "#FFFFFF",
    panelRule: "#C9D3E3",
    mat: "#E8EEF8",
  },
  logos: [],
  backgrounds: {
    portrait: "/events/xmas-2026/bg-portrait.jpg",
    landscape: "/events/xmas-2026/bg-landscape.jpg",
    // The row of shoes: each pair is a department's costume theme.
    keepClear: { portrait: 0.15, landscape: 0.33 },
  },
  leadForm: null,
};

const events = { "mia-2026": mia2026, "xmas-2026": xmas2026 };

/** The event the app runs. Change this one line to switch events. */
const ACTIVE_EVENT: keyof typeof events = "xmas-2026";

export const event: EventConfig = events[ACTIVE_EVENT];

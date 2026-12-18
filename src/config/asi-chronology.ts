export type AsiChronologySlide = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type AsiChronologyVideo = {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
};

export type AsiChronologySource = { label: string; url: string };

export type AsiChronologyEntry = {
  date: string;
  title: string;
  summary: readonly string[];
  slides: readonly AsiChronologySlide[];
  video?: AsiChronologyVideo;
  sources: readonly AsiChronologySource[];
};

// Newest first. Slides and videos are first-party artwork in /public.
export const ASI_CHRONOLOGY: readonly AsiChronologyEntry[] = [
  {
    date: "2026-12-18",
    title: "AI starts finding new things by itself",
    summary: [
      "Until now, AI mostly answered our questions. This week it began finding new things on its own.",
      "Teams of AI agents proposed hundreds of possible discoveries in biology, and the company behind them is offering up to $100 million to test them in real labs. None is proven yet.",
      "AI that discovers by itself is a big step toward ASI.",
    ],
    slides: [
      {
        src: "/AsiChronology-2026-12-18-1.webp",
        alt: "asitime, 18 December 2026. An AI chip sending sparks of ideas into a DNA helix. Hundreds of new biology ideas, proposed by AI agents, now waiting to be tested in labs.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiChronology-2026-12-18-reel.mp4",
      poster: "/AsiChronology-2026-12-18-reel-poster.webp",
      label:
        "20-second animation with music: an AI chip sends sparks of ideas down into flasks on a lab bench, where two scientists test them. Captions: AI proposes hundreds of new biology ideas. Scientists test them in real labs. AI gives the ideas. People put them to the test.",
      width: 1080,
      height: 1920,
    },
    sources: [
      {
        label: "Dev News Digest, 18 Dec 2026",
        url: "https://dev.to/magnus_ferm/dev-news-digest-18-dec-2026-0600-5fj2",
      },
    ],
  },
];

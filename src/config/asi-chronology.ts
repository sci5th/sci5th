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
    date: "2026-12-20",
    title: "AI writes the code for a brand-new chip",
    summary: [
      "Every AI chip needs special code before it can run AI fast. Writing it usually takes teams of expert engineers a long time.",
      "OpenAI says its models got only the manual for a new chip from the company Etched, a chip they had never seen, and in 28 hours wrote code that ran at 97% of the chip's top speed.",
      "When AI builds the engine that runs AI, progress can speed itself up. That is a step toward ASI.",
    ],
    slides: [
      {
        src: "/AsiChronology-2026-12-20-1.webp",
        alt: "asitime, 20 December 2026. A glowing AI chip with neon circuit traces and a speed dial at 97%. 28 hours: AI learned a brand-new chip from its manual and wrote the code that runs AI on it.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiChronology-2026-12-20-reel.mp4",
      poster: "/AsiChronology-2026-12-20-reel-poster.webp",
      label:
        "35-second animation with electronic music: a dark AI chip gets only its manual; glowing code streams into it; over 28 hours its cells and circuits light up and a speed dial climbs to 97%; a bar shows that teams of engineers needed weeks or months; arrows circle the chip: AI writes code, code runs on the chip, the chip runs AI.",
      width: 1080,
      height: 1920,
    },
    sources: [
      {
        label: "Daily AI Brief, 19 Dec 2026",
        url: "https://dailyaibrief.com/news/openai-etched-kernels-97-percent-roofline-m2D8U2vM",
      },
      {
        label: "Business Upturn, 19 Dec 2026",
        url: "https://businessupturn.com/technology/openai-says-its-models-wrote-inference-code-for-an-unfamiliar-chip-in-28-hours/",
      },
    ],
  },
  {
    date: "2026-12-19",
    title: "AI proves new results in mathematics",
    summary: [
      "In mathematics, a new idea only counts when every step of its proof is checked. This week AI did that kind of work.",
      "A team of AI agents at Google produced new proofs for problems that mathematicians had left open, in areas from number puzzles to game strategy. Human experts or a computer proof-checker confirmed the results.",
      "AI that can prove new things is another step toward ASI.",
    ],
    slides: [
      {
        src: "/AsiChronology-2026-12-19-1.webp",
        alt: "asitime, 19 December 2026. An AI chip sending sparks into a board of math formulas with a check mark. New math proofs found by AI, checked by experts and by computer.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiChronology-2026-12-19-reel.mp4",
      poster: "/AsiChronology-2026-12-19-reel-poster.webp",
      label:
        "20-second animation with music: an AI chip sends sparks into a board where math formulas appear line by line, and two people with magnifying glasses check each line. Captions: AI found new proofs in mathematics. Experts and computers checked the proofs. AI finds the proofs. People check every step.",
      width: 1080,
      height: 1920,
    },
    sources: [
      {
        label: "Google Research, 18 Dec 2026",
        url: "https://research.google/blog/mathematical-proof-discovery-with-gemini/",
      },
      {
        label: "ai.info, 19 Dec 2026",
        url: "https://ai.info/news/google-gemini-cogentic-mathematical-proof-discovery",
      },
    ],
  },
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

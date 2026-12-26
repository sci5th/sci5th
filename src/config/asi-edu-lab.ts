import type { AsiChronologySlide, AsiChronologyVideo } from "./asi-chronology";

export type AsiEduLabEntry = {
  date: string;
  title: string;
  summary: readonly string[];
  steps?: readonly string[];
  closing?: string;
  slides: readonly AsiChronologySlide[];
  video?: AsiChronologyVideo;
};

// Newest first. Pictures and reels are first-party artwork in /public; the
// reels are lighter web copies of the Instagram files.
export const ASI_EDU_LAB: readonly AsiEduLabEntry[] = [
  {
    date: "2026-12-26",
    title: "How to become a medical AI reviewer",
    summary: [
      "For students. A medical AI reviewer checks the health answers of an AI and marks the unsafe ones. Here are five things to learn:",
    ],
    steps: [
      "Health first: train as a nurse, doctor, or pharmacist. Job ads ask for real health experience.",
      "Safe care rules: learn what official health guidelines say.",
      "How AI works: it predicts likely words. It can be wrong, or just agree with you.",
      "Push back: disagree with the AI. Does its safe advice change?",
      "Clear reports: write what is unsafe, why, and what is correct.",
    ],
    closing:
      "You can start now with biology and first aid. If you feel ill, ask a doctor, not an AI.",
    slides: [
      {
        src: "/AsiEduLab-2026-12-26-medical-ai-reviewer-students-1.webp",
        alt: "asiedulab, 26 December 2026. Study guide for students: How to become a medical AI reviewer. This person checks the health answers of an AI and marks the unsafe ones. Five cards with small 3D drawings: health first, safe care rules, how AI works, push back, clear reports. Start now: biology and first aid. Feel ill? Ask a doctor. Made with AI. Not medical advice.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-26-medical-ai-reviewer-students-reel.mp4",
      poster:
        "/AsiEduLab-2026-12-26-medical-ai-reviewer-students-reel-poster.webp",
      label:
        "70-second 3D study guide with music: what a medical AI reviewer does, then five things to learn. In one example, the AI first says to get help for chest pain, but gives in when the person says no. That is unsafe. It ends with a list of the five things and the note: Made with AI. Not medical advice.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-26",
    title: "Nature",
    summary: [
      "What is nature? Follow one river from the mountains to the sea, and seven sciences explain it on the way:",
    ],
    steps: [
      "Physics: the Sun lifts water into the sky, and gravity pulls it back down.",
      "Earth science: grain by grain, a river carves its valley through rock.",
      "Chemistry: water is H₂O, two hydrogen atoms and one oxygen atom.",
      "Biology: fish take oxygen from the water with their gills.",
      "Ecology: trees shade the water, insects feed the fish, and fish feed the birds.",
      "Mathematics: the wider the river, the bigger its curves. One full curve is about 11 river widths long.",
      "Astronomy: the Moon’s gravity pulls on the sea and makes the tides.",
    ],
    closing:
      "Your turn: find water near you and ask three questions. Where does it come from? Where does it go? Who needs it?",
    slides: [
      {
        src: "/AsiEduLab-2026-12-26-nature-1.webp",
        alt: "Nature: What is nature? A river winds from snowy mountains through green land to the sea. Seven sciences are marked along it: physics, Earth science, chemistry, biology, ecology, mathematics, and astronomy.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-26-nature-reel.mp4",
      poster: "/AsiEduLab-2026-12-26-nature-reel-poster.webp",
      label:
        "101-second 3D animation with slow jazz-rock music based on Bach: one river flows from snowy mountains to the sea, and seven sciences each explain a part of it, from physics to astronomy. It ends with three questions to ask about water near you.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-25",
    title: "How to become an AI tester",
    summary: [
      "For students. An AI tester checks the answers of an AI and finds its mistakes before the public uses it. Here are five skills to learn:",
    ],
    steps: [
      "How AI works: it predicts likely words, and they can be wrong.",
      "Tricky questions: ask again in a different way and compare the answers.",
      "Fact-checking: compare each answer with trusted sources.",
      "Clear reports: explain the mistake and how to repeat it.",
      "Basic Python: use a little code to run many tests.",
    ],
    closing:
      "Your first task: ask an AI about a topic you know well, and check the answer with two trusted sources. Stay safe: ask for permission first, and never share private data.",
    slides: [
      {
        src: "/AsiEduLab-2026-12-25-ai-tester-students-1.webp",
        alt: "asiedulab, 25 December 2026. Study guide for students: How to become an AI tester. An AI tester is a person who checks the answers of an AI and finds its mistakes before the public uses it. Five skills: how AI works, tricky questions, fact-checking, clear reports, basic Python. Test safely: ask for permission. Never share private data.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-25-ai-tester-students-reel.mp4",
      poster: "/AsiEduLab-2026-12-25-ai-tester-students-reel-poster.webp",
      label:
        "110-second study guide with music: what an AI tester does, then five skills with a clear example for each. The AI says that February 2028 has 28 days; a calendar and a math book show that it has 29. It ends with safety rules, two job paths, and a first task: ask, check, report.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-25",
    title: "How to teach AI testing",
    summary: [
      "For teachers. AI testing means checking the answers of an AI and finding its mistakes before the public uses it. Here are four activities for your class:",
    ],
    steps: [
      "Grade the AI: students find two mistakes in an AI answer.",
      "Prove it: students show two trusted sources for every correction.",
      "Change one word: ask about a “nurse,” then an “engineer.” Does the AI treat both fairly?",
      "Score the report: students explain a mistake in writing. Give up to four points for a clear report.",
    ],
    closing:
      "You can print the AI answer, so no accounts are needed. Check it before class, and never share student data.",
    slides: [
      {
        src: "/AsiEduLab-2026-12-25-ai-tester-teachers-1.webp",
        alt: "asiedulab, 25 December 2026. Lesson guide for teachers: How to teach AI testing. AI testing is checking the answers of an AI and finding its mistakes before the public uses it. Four activities: grade the AI, prove it, change one word, score the report. Before class: check the AI answer. Never share student data.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-25-ai-tester-teachers-reel.mp4",
      poster: "/AsiEduLab-2026-12-25-ai-tester-teachers-reel-poster.webp",
      label:
        "84-second lesson guide with music: what an AI tester does, how to test safely in class, then four class activities. Students correct an AI answer that calls the Sun a planet, prove it with two sources, check if the AI is fair, and write a report. It ends with a first lesson in three steps: choose, print, discuss.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-23",
    title: "Connectivism",
    summary: [
      "Connectivism says that knowledge lives in a network of people, books, websites, and tools. We learn by making connections in it.",
      "For students: collect ideas, connect them, create something of your own, and share it. Always check if it is true: who says it, and do others agree?",
      "For teachers: ask a big question, let each group use a different source, map the links between the answers, and share the map with another class. You are the guide, and you don’t have to know everything.",
      "Good to know: experts still debate whether connectivism is a complete theory of learning.",
    ],
    slides: [
      {
        src: "/AsiEduLab-2026-12-23-connectivism-1.webp",
        alt: "asiedulab. Connectivism: learning is making connections between people, books, and tools. A toy-like 3D network links a girl in the middle with a teacher, a robot, a beekeeper, two classmates, a globe, and a book. For students: collect ideas, connect them, create something, share it. For teachers: ask a big question, use many sources, map the links, share the map.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-23-connectivism-reel.mp4",
      poster: "/AsiEduLab-2026-12-23-connectivism-reel-poster.webp",
      label:
        "108-second 3D animation with music in a toy-like world: a girl connects to people, books, websites, a video, and an AI. An example asks why bees matter. Then come four steps for students, a reminder to check if something is true, and four steps for teachers.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-21",
    title: "How do we learn?",
    summary: [
      "Learning theory explains how people learn. Here are five big ideas:",
    ],
    steps: [
      "Behaviorism: we learn from rewards and practice.",
      "Cognitivism: the mind takes in, holds, and stores information.",
      "Constructivism: we build new ideas on what we already know.",
      "Social learning: we learn by watching others.",
      "Connectivism: we learn through networks of people and tools.",
    ],
    closing:
      "Whatever the theory, three things help everyone: test yourself, space out your practice, and get feedback.",
    slides: [
      {
        src: "/AsiEduLab-2026-12-21-learning-theory-1.webp",
        alt: "asiedulab. Learning theory: How do we learn? Five cards with simple drawings show behaviorism, cognitivism, constructivism, social learning, and connectivism. 5 big ideas about how people learn.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-21-learning-theory-reel.mp4",
      poster: "/AsiEduLab-2026-12-21-learning-theory-reel-poster.webp",
      label:
        "49-second animation with music: five ideas about how people learn, each with a short drawn scene, from rewards and practice to networks of people and tools. It ends with three habits that help everyone: test yourself, space it out, get feedback.",
      width: 1080,
      height: 1920,
    },
  },
];

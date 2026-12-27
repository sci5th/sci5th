export type CsAlgorithm = {
  slug: string;
  title: string;
  summary: string;
  demo: string;
  /** Short "what to do, and how" lines shown under the demo. */
  controls?: readonly { action: string; how: string }[];
  thumbnail: string;
  /** `path` is a folder under /public with a WebGL build, no trailing slash. */
  unity: { path: string; name: string; cameraControls?: boolean };
  /** The course the demo was built from; always shown next to the demo. */
  credit: { author: string; course: string; url: string };
};

export const CS_ALGORITHMS: readonly CsAlgorithm[] = [
  {
    slug: "goal-oriented-action-planning",
    title: "Goal-Oriented Action Planning (GOAP)",
    summary:
      "Each character has a goal and a list of actions it can take. It works out which steps lead to the goal, and it makes a new plan when something changes.",
    demo: "In this hospital, patients, nurses, doctors, and a janitor plan their own steps. Add rooms and watch how everyone changes their plans.",
    controls: [
      {
        action: "Add a room",
        how: "Click “Cubicle” or “Toilet,” then click the floor.",
      },
      { action: "Move a room", how: "Drag it with the left mouse button." },
      { action: "Remove a room", how: "Drag it to the trash can." },
      {
        action: "Move the view",
        how: "Hold the arrow buttons, use W, A, S, D or the arrow keys, or drag with the right mouse button.",
      },
      {
        action: "Zoom",
        how: "Use the mouse wheel, the plus and minus buttons, or R and F.",
      },
      {
        action: "Full screen",
        how: "Click the button at the bottom right of the demo. Press Esc to go back.",
      },
      {
        action: "Lost?",
        how: "Click “Reset view.” To start again, press Stop, then Play.",
      },
    ],
    thumbnail: "/GOAP.webp",
    unity: {
      path: "/UnityGames/GOAP_Hospital",
      name: "GOAP Hospital",
      cameraControls: true,
    },
    credit: {
      author: "Penny de Byl",
      course: "Goal-Oriented Action Planning",
      url: "https://www.udemy.com/course/ai_with_goap/",
    },
  },
  {
    slug: "behavior-trees",
    title: "Behavior Trees",
    summary:
      "A character’s choices are arranged like a tree: the big decisions are at the top, and the single actions are at the ends. The tree is checked again and again, so the character can react quickly.",
    demo: "In this art gallery, a thief wants to steal, a police officer is on patrol, and visitors come to see the art. There is nothing to click. Just watch what each one decides to do.",
    thumbnail: "/BehaviourTrees.webp",
    unity: {
      path: "/UnityGames/BehaviourTree_Gallery",
      name: "Behavior Tree Gallery",
    },
    credit: {
      author: "Penny de Byl",
      course: "Behaviour Trees",
      url: "https://www.udemy.com/course/behaviour-trees/",
    },
  },
];

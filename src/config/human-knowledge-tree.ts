// Human-knowledge taxonomy tree + icon mappings. Extracted from the
// monolithic HumanKnowledgeMap.tsx so the presentation component is
// purely about rendering. Editors who only want to add a node touch
// this file; the React/ARIA/search code lives next door.
//
// Schema (KnowledgeNode):
//   - name: display label; also serves as the path segment for deep
//     links and the lookup key in icon maps.
//   - d:    one short sentence that explains the topic at high school level.
//           Every node needs one; the page shows it when the row is clicked.
//   - o:    open-by-default (only the root is true by convention).
//   - demo: address of a demo on this site, shown as a link under `d`.
//   - c:    ordered children.
//
// Two-tier icon system:
//   - DOMAIN_ICONS: the six top-level branches under "Nature/Human Knowledge".
//   - FIELD_ICONS:  the named field underneath each branch. Unmatched
//                   nodes inherit their ancestor's category color but
//                   have no icon glyph (rendered as a "." leaf marker).
//
// DOMAIN_CATEGORY maps each domain to the slug used for the top-level
// cat-* Tailwind class that propagates color tokens down the subtree.

import type { ComponentType, SVGProps } from "react";
import {
  AcademicCapIcon,
  BeakerIcon,
  BookOpenIcon,
  BriefcaseIcon,
  BuildingLibraryIcon,
  CalculatorIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  CloudIcon,
  CogIcon,
  ComputerDesktopIcon,
  CpuChipIcon,
  CubeIcon,
  FingerPrintIcon,
  FlagIcon,
  GlobeAltIcon,
  HeartIcon,
  LanguageIcon,
  LightBulbIcon,
  MapIcon,
  MusicalNoteIcon,
  NewspaperIcon,
  PaintBrushIcon,
  PencilSquareIcon,
  PhotoIcon,
  PuzzlePieceIcon,
  RocketLaunchIcon,
  ScaleIcon,
  ShieldCheckIcon,
  SparklesIcon,
  SunIcon,
  TicketIcon,
  UserGroupIcon,
  VariableIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline";

export interface KnowledgeNode {
  name: string;
  d?: string; // short explanation
  o?: boolean; // open by default
  demo?: string;
  c?: KnowledgeNode[];
}

export type IconComponent = ComponentType<
  SVGProps<SVGSVGElement> & { title?: string }
>;

export const DOMAIN_ICONS: Record<string, IconComponent> = {
  "Formal Sciences": VariableIcon,
  "Natural Sciences": BeakerIcon,
  "Applied Sciences & Technology": CogIcon,
  "Social Sciences": UserGroupIcon,
  Humanities: BookOpenIcon,
  "Professions & Interdisciplinary Fields": BriefcaseIcon,
};

export const FIELD_ICONS: Record<string, IconComponent> = {
  // Formal
  Mathematics: CalculatorIcon,
  "Computer Science": CpuChipIcon,
  Logic: PuzzlePieceIcon,
  "Systems Science": SparklesIcon,
  // Natural
  Physics: SparklesIcon,
  Chemistry: BeakerIcon,
  Biology: SparklesIcon,
  "Earth Sciences": GlobeAltIcon,
  Astronomy: RocketLaunchIcon,
  // Applied
  Engineering: WrenchScrewdriverIcon,
  Biotechnology: SparklesIcon,
  "Medicine & Health Sciences": HeartIcon,
  "Agriculture & Food Science": GlobeAltIcon,
  "Environmental Science": CloudIcon,
  "Materials Science": CubeIcon,
  "Library & Information Science": BuildingLibraryIcon,
  "Data Science": ChartBarIcon,
  Bioinformatics: CpuChipIcon,
  // Social
  Economics: ChartBarIcon,
  Psychology: SparklesIcon,
  Sociology: UserGroupIcon,
  "Political Science (Politics)": FlagIcon,
  Anthropology: FingerPrintIcon,
  "Linguistics (Language Science)": LanguageIcon,
  Geography: MapIcon,
  Law: ScaleIcon,
  Education: AcademicCapIcon,
  "Communication Studies": ChatBubbleLeftRightIcon,
  "Cognitive Science (Science of the Mind)": LightBulbIcon,
  // Humanities
  Philosophy: LightBulbIcon,
  History: BuildingLibraryIcon,
  "Literature & Literary Studies": PencilSquareIcon,
  "Religious Studies & Theology": SunIcon,
  "Art History & Visual Arts": PhotoIcon,
  "Music & Musicology": MusicalNoteIcon,
  "Performing Arts": TicketIcon,
  "Digital Humanities": ComputerDesktopIcon,
  // Professions
  "Business & Management": BriefcaseIcon,
  Design: PaintBrushIcon,
  "Culinary Arts & Gastronomy (Cooking)": SparklesIcon,
  "Journalism & Media (News)": NewspaperIcon,
  "Military Science": ShieldCheckIcon,
  "Skilled Trades & Vocational Arts": WrenchScrewdriverIcon,
};

// Slug mapping used for the top-level cat-* class that propagates
// color + icon down each branch.
export const DOMAIN_CATEGORY: Record<string, string> = {
  "Formal Sciences": "formal",
  "Natural Sciences": "natural",
  "Applied Sciences & Technology": "applied",
  "Social Sciences": "social",
  Humanities: "humanities",
  "Professions & Interdisciplinary Fields": "professions",
};

export function iconFor(name: string): IconComponent | null {
  return DOMAIN_ICONS[name] ?? FIELD_ICONS[name] ?? null;
}

// ── Tree data ────────────────────────────────────────────────────────────────

const HUMAN_KNOWLEDGE: KnowledgeNode = {
  name: "Human Knowledge",
  d: "This is what people have learned about nature, about themselves, and about the things they create.",
  o: true,
  c: [
    {
      name: "Formal Sciences",
      d: "Formal sciences study ideas such as numbers, rules, and proofs, and they use logic instead of experiments.",
      c: [
        {
          name: "Mathematics",
          d: "Mathematics studies numbers, shapes, patterns, and change, and it proves what must be true.",
          c: [
            {
              name: "Pure Mathematics",
              d: "Pure mathematics studies mathematical ideas for their own sake, without needing a practical use first.",
              c: [
                {
                  name: "Algebra",
                  d: "Algebra uses letters and symbols to describe unknown numbers and the rules that connect them.",
                  c: [
                    {
                      name: "Linear Algebra",
                      d: "Linear algebra works with vectors and with tables of numbers called matrices.",
                      c: [
                        {
                          name: "Tensors",
                          d: "A tensor extends numbers, vectors, and matrices to more directions, and both physics and AI use tensors.",
                        },
                      ],
                    },
                    {
                      name: "Abstract Algebra",
                      d: "Abstract algebra studies sets of objects with their own rules for combining them, such as groups and rings.",
                    },
                    {
                      name: "Number Theory",
                      d: "Number theory studies whole numbers, especially prime numbers.",
                    },
                  ],
                },
                {
                  name: "Mathematical Analysis",
                  d: "Mathematical analysis studies limits, change, and infinite processes with exact proofs.",
                  c: [
                    {
                      name: "Calculus",
                      d: "Calculus measures how fast things change and adds up many tiny parts to find a total.",
                    },
                    {
                      name: "Differential Equations",
                      d: "A differential equation connects a quantity with its speed of change, for example in motion or population growth.",
                    },
                    {
                      name: "Real Analysis",
                      d: "Real analysis proves why calculus works for the numbers on the number line.",
                    },
                    {
                      name: "Complex Analysis",
                      d: "Complex analysis does calculus with complex numbers, which include the square root of −1.",
                    },
                    {
                      name: "Functional Analysis",
                      d: "Functional analysis treats whole functions as if they were points in a space.",
                    },
                  ],
                },
                {
                  name: "Geometry & Topology",
                  d: "Geometry studies shapes and distances, and topology studies what stays the same when a shape is stretched or bent.",
                  c: [
                    {
                      name: "Differential Geometry",
                      d: "Differential geometry uses calculus to study curved lines and surfaces.",
                      c: [
                        {
                          name: "Tensor Analysis (Tensor Geometry)",
                          d: "Tensor analysis uses calculus with tensors to describe curved spaces, as in Einstein's theory of gravity.",
                        },
                      ],
                    },
                    {
                      name: "Algebraic Topology",
                      d: "Algebraic topology uses algebra to tell shapes apart, for example by counting their holes.",
                    },
                    {
                      name: "Knot Theory",
                      d: "Knot theory studies closed loops of string and asks which knots are really the same.",
                    },
                  ],
                },
                {
                  name: "Combinatorics (Counting)",
                  d: "Combinatorics counts the ways to choose, order, or arrange things.",
                },
                {
                  name: "Mathematical Logic & Foundations",
                  d: "This field studies the basic rules on which all of mathematics is built.",
                  c: [
                    {
                      name: "Set Theory",
                      d: "Set theory studies collections of objects, and most of modern mathematics can be built from it.",
                    },
                    {
                      name: "Model Theory",
                      d: "Model theory studies which mathematical worlds make a given list of statements true.",
                    },
                    {
                      name: "Proof Theory",
                      d: "Proof theory studies proofs themselves as mathematical objects.",
                    },
                  ],
                },
                {
                  name: "Langlands Program",
                  d: "The Langlands program is a large set of ideas, many still unproved, that link number theory with geometry and symmetry.",
                },
              ],
            },
            {
              name: "Applied Mathematics",
              d: "Applied mathematics uses mathematics to solve problems in science, technology, and daily life.",
              c: [
                {
                  name: "Statistics & Probability",
                  d: "This field studies data and chance, and it helps us decide when we are not sure.",
                  c: [
                    {
                      name: "Probability Theory",
                      d: "Probability theory measures how likely an event is, from 0 (impossible) to 1 (certain).",
                    },
                    {
                      name: "Statistics",
                      d: "Statistics collects data, finds patterns in it, and shows how sure we can be about the result.",
                    },
                  ],
                },
                {
                  name: "Numerical Analysis",
                  d: "Numerical analysis finds close answers with a computer when an exact answer is too hard to get.",
                },
                {
                  name: "Mathematical Optimization",
                  d: "Mathematical optimization finds the best choice under given limits, such as the shortest route or the lowest cost.",
                },
                {
                  name: "Dynamical Systems",
                  d: "This field studies how things change over time by fixed rules, such as planets or a swinging pendulum.",
                },
                {
                  name: "Game Theory",
                  d: "Game theory studies choices when the result also depends on what other people choose.",
                },
              ],
            },
          ],
        },
        {
          name: "Computer Science",
          d: "Computer science studies how to solve problems with computers and what computers can and cannot do.",
          c: [
            {
              name: "Theoretical Computer Science",
              d: "Theoretical computer science uses mathematics to study computing itself.",
              c: [
                {
                  name: "Algorithms & Data Structures",
                  d: "An algorithm is a list of clear steps, and a data structure is a way to organize data.",
                  c: [
                    {
                      name: "Sorting & Searching",
                      d: "These algorithms put data in order and find one item quickly.",
                      c: [
                        {
                          name: "Quicksort",
                          d: "Quicksort picks one value, puts smaller values before it and larger values after it, and repeats this for each part.",
                        },
                        {
                          name: "Binary Search",
                          d: "Binary search looks in the middle of a sorted list and drops half of it at each step.",
                        },
                      ],
                    },
                    {
                      name: "Graph Algorithms",
                      d: "Graph algorithms work on points joined by lines, such as maps and social networks.",
                      c: [
                        {
                          name: "Dijkstra's Algorithm (Shortest Path)",
                          d: "Dijkstra's algorithm finds the shortest path between points, like a navigation app does on a map.",
                        },
                      ],
                    },
                    {
                      name: "Dynamic Programming",
                      d: "Dynamic programming solves a big problem by solving small ones once and saving the answers.",
                    },
                    {
                      name: "Trees & Heaps",
                      d: "Trees keep data in levels, and a heap is a tree that always keeps the smallest or largest item on top.",
                    },
                    {
                      name: "Hash Tables",
                      d: "A hash table turns a key, such as a name, into a position, so the data is found almost at once.",
                    },
                    {
                      name: "String Algorithms",
                      d: 'String algorithms search and compare text, including the long "text" of DNA.',
                    },
                    {
                      name: "Greedy Algorithms",
                      d: "A greedy algorithm takes the best-looking choice at each step, which is fast but not always best in the end.",
                    },
                    {
                      name: "Randomized Algorithms",
                      d: "Randomized algorithms use chance on purpose to be simpler or faster.",
                    },
                  ],
                },
                {
                  name: "Computational Complexity Theory",
                  d: "This theory studies how much time and memory a problem needs as it gets bigger.",
                },
                {
                  name: "Automata Theory & Formal Languages",
                  d: "Automata are simple model machines, and formal languages are sets of words with exact rules.",
                },
                {
                  name: "Information Theory",
                  d: "Information theory measures information in bits and shows how far data can be compressed and sent safely.",
                },
                {
                  name: "Cryptography (Secret Codes)",
                  d: "Cryptography protects messages with secret codes, so that only the right person can read them.",
                },
              ],
            },
            {
              name: "Computer Systems",
              d: "This area studies the parts that make computers run and work together.",
              c: [
                {
                  name: "Operating Systems",
                  d: "An operating system is the main software that runs a device and shares its memory and processor between apps.",
                },
                {
                  name: "Distributed Systems",
                  d: "A distributed system is many computers that work together as if they were one.",
                },
                {
                  name: "Databases",
                  d: "A database keeps a lot of information in order, so that it is easy to find and change.",
                  c: [
                    {
                      name: "Relational Databases (SQL)",
                      d: "These databases keep data in linked tables, and SQL is the language for asking them questions.",
                    },
                    {
                      name: "NoSQL Databases",
                      d: "NoSQL databases keep data in other forms than linked tables, such as documents or pairs of keys and values.",
                    },
                    {
                      name: "Query Optimization",
                      d: "Query optimization finds the fastest way to answer a question to a database.",
                    },
                    {
                      name: "Database Transactions (ACID)",
                      d: "A transaction is a group of changes that happens completely or not at all, and ACID names four rules that keep it safe.",
                    },
                    {
                      name: "Data Warehousing",
                      d: "A data warehouse collects data from many places so that people can study it together.",
                    },
                    {
                      name: "Distributed Databases",
                      d: "A distributed database is spread over many computers, so it can grow and keep working if one fails.",
                    },
                  ],
                },
                {
                  name: "Computer Networks",
                  d: "Computer networks connect devices so they can share data, and the internet is the largest one.",
                },
                {
                  name: "Computer Architecture",
                  d: "Computer architecture is the design of a computer's main parts, such as the processor and memory.",
                },
              ],
            },
            {
              name: "Software Engineering",
              d: "Software engineering is the work of planning, building, testing, and improving programs.",
              c: [
                {
                  name: "Programming Languages",
                  d: "A programming language is a set of words and rules for giving instructions to a computer.",
                  c: [
                    {
                      name: "Python",
                      d: "Python is an easy-to-read language, popular for first lessons, data science, and AI.",
                    },
                    {
                      name: "JavaScript",
                      d: "JavaScript makes web pages interactive, and every modern browser can run it.",
                    },
                    {
                      name: "Java",
                      d: "Java programs can run on many kinds of devices, and large companies use it a lot.",
                    },
                    {
                      name: "C & C++",
                      d: "C and C++ are fast languages used for operating systems, games, and devices.",
                    },
                    {
                      name: "Lean (Programming Language & Proof Assistant)",
                      d: "Lean is a language for writing programs and mathematical proofs, and the computer checks every step of a proof.",
                    },
                  ],
                },
                {
                  name: "Compilers",
                  d: "A compiler translates a program into instructions that the computer's processor can run.",
                },
                {
                  name: "Software Design Patterns",
                  d: "Design patterns are well-known solutions to problems that programmers meet again and again.",
                },
                {
                  name: "Modular Programming (Software Modularity)",
                  d: "Modular software is built from separate parts, so one part can change without breaking the others.",
                },
                {
                  name: "DevOps & Continuous Integration/Continuous Delivery (CI/CD)",
                  d: "DevOps joins building and running software, and CI/CD tests and releases each change automatically.",
                },
                {
                  name: "Software Testing & Verification",
                  d: "Testing looks for mistakes in a program, and verification proves that it follows its rules.",
                },
              ],
            },
            {
              name: "Artificial Intelligence",
              d: "Artificial intelligence (AI) makes computers do tasks that usually need human thinking.",
              c: [
                {
                  name: "Machine Learning",
                  d: "In machine learning, a computer finds patterns in examples instead of following rules written by hand.",
                  c: [
                    {
                      name: "Supervised Learning",
                      d: "The computer learns from examples that already have the right answers.",
                      c: [
                        {
                          name: "Classification",
                          d: 'Classification puts things into groups, such as "spam" or "not spam."',
                        },
                        {
                          name: "Regression",
                          d: "Regression predicts a number, such as tomorrow's temperature.",
                        },
                      ],
                    },
                    {
                      name: "Unsupervised Learning",
                      d: "The computer looks for patterns in data that has no answers given.",
                      c: [
                        {
                          name: "Clustering",
                          d: "Clustering puts similar items into the same group without being told the groups first.",
                        },
                        {
                          name: "Dimensionality Reduction",
                          d: "This method describes data with fewer numbers but keeps the most important information.",
                        },
                      ],
                    },
                    {
                      name: "Reinforcement Learning",
                      d: "The computer learns by trying actions and getting rewards, like training for a game.",
                    },
                    {
                      name: "Deep Learning",
                      d: "Deep learning uses neural networks with many layers to learn from very large amounts of data.",
                      c: [
                        {
                          name: "Neural Network Architectures",
                          d: "An architecture is the plan of a neural network: its layers and how they are connected.",
                        },
                        {
                          name: "Transformers & Attention Mechanisms",
                          d: 'A transformer is a network that uses "attention" to decide which parts of the input matter most.',
                        },
                        {
                          name: "Generative Models (Generative AI)",
                          d: "Generative models learn from examples and then make new text, pictures, or sounds.",
                        },
                      ],
                    },
                    {
                      name: "Artificial Neural Networks",
                      d: "An artificial neural network is a set of connected math units, loosely inspired by the cells of the brain.",
                    },
                    {
                      name: "Structured Prediction",
                      d: "Here the answer is not one value but a whole structure, such as the grammar of a sentence.",
                    },
                    {
                      name: "Anomaly Detection",
                      d: "Anomaly detection finds items that do not fit the usual pattern, such as a stolen bank card in use.",
                    },
                    {
                      name: "Human-in-the-Loop Machine Learning",
                      d: "People help the computer learn by giving it labels, corrections, or opinions.",
                    },
                    {
                      name: "Model Diagnostics",
                      d: "Model diagnostics checks why a model makes mistakes and how much we can trust it.",
                    },
                    {
                      name: "Mathematical Foundations of Machine Learning",
                      d: "Machine learning is built on linear algebra, calculus, probability, and optimization.",
                    },
                    {
                      name: "Computational Learning Theory",
                      d: "This theory asks which things a computer can learn, and with how many examples and steps.",
                    },
                    {
                      name: "Statistical Learning Theory",
                      d: "This theory explains when a pattern found in examples will also work on new data.",
                    },
                  ],
                },
                {
                  name: "Natural Language Processing",
                  d: "This field teaches computers to work with human language, for example to translate or answer questions.",
                },
                {
                  name: "Computer Vision",
                  d: "Computer vision helps computers understand pictures and video.",
                },
                {
                  name: "Robotics & Embodied AI",
                  d: "Embodied AI has a body, such as a robot, and learns by acting in the real world or a simulated one.",
                  c: [
                    {
                      name: "Goal-Oriented Action Planning (GOAP)",
                      d: "Each character has a goal and plans its own steps to reach it.",
                      demo: "/algorithms#goal-oriented-action-planning",
                    },
                    {
                      name: "Behavior Trees",
                      d: "A behavior tree arranges a character's choices from big decisions at the top to single actions at the ends.",
                      demo: "/algorithms#behavior-trees",
                    },
                  ],
                },
                {
                  name: "Knowledge Representation & Reasoning",
                  d: "This field stores facts and rules in a form that a computer can use to reason.",
                },
                {
                  name: "AI Safety & Alignment",
                  d: "This field works to make AI do what people really want and avoid harm.",
                  c: [
                    {
                      name: "AI Quality Assurance Tester (AI Tester)",
                      d: "This is a profession: an AI tester checks an AI's answers and finds its mistakes before the public uses it.",
                    },
                  ],
                },
                {
                  name: "Foundation Models & Large Language Models (LLMs)",
                  d: "A foundation model is a large AI model used for many tasks, and a large language model works with text.",
                },
              ],
            },
            {
              name: "Human-Computer Interaction",
              d: "This field studies how people use computers and how to make that easier.",
            },
            {
              name: "Computer Graphics",
              d: "Computer graphics makes pictures, films, and game worlds with a computer.",
            },
            {
              name: "Cybersecurity",
              d: "Cybersecurity protects computers, networks, and data from attacks.",
            },
          ],
        },
        {
          name: "Logic",
          d: "Logic studies the rules of correct reasoning.",
          c: [
            {
              name: "Formal Logic",
              d: "Formal logic writes arguments with symbols, so only their form matters and not their topic.",
            },
            {
              name: "Mathematical Logic",
              d: "Mathematical logic uses mathematics to study proof, truth, and what can be computed.",
            },
            {
              name: "Philosophical Logic",
              d: 'Philosophical logic studies ideas such as "must," "may," and "if" in careful reasoning.',
            },
          ],
        },
        {
          name: "Systems Science",
          d: "Systems science studies how parts work together to make a whole.",
          c: [
            {
              name: "General Systems Theory",
              d: "This theory looks for rules that are the same in very different systems, such as cells, cities, and machines.",
            },
            {
              name: "Cybernetics",
              d: "Cybernetics studies control and feedback, like a thermostat that measures the heat and then corrects it.",
            },
            {
              name: "Complex Systems",
              d: "In a complex system, many simple parts act together and make patterns that no single part has.",
            },
            {
              name: "Complex Adaptive Systems",
              d: "These are complex systems whose parts learn or change, such as an ant colony or a market.",
            },
            {
              name: "Chaos Theory",
              d: "Chaos theory studies systems in which a tiny change at the start makes a very different end.",
            },
            {
              name: "Network Science",
              d: "Network science studies connections, such as friendships, roads, or links between web pages.",
              c: [
                {
                  name: "Community Structure (Network Modularity)",
                  d: "Network modularity measures how clearly a network splits into groups with many links inside each group.",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "Natural Sciences",
      d: "Natural sciences study nature, from tiny particles to living things and the stars, by observing and testing.",
      c: [
        {
          name: "Physics",
          d: "Physics studies matter, energy, and forces, and it looks for the basic rules of nature.",
          c: [
            {
              name: "Classical Mechanics (Forces & Motion)",
              d: "Classical mechanics explains how everyday objects move, from a ball to a planet.",
              c: [
                {
                  name: "Newtonian Mechanics",
                  d: "Newtonian mechanics explains motion with forces, using the laws that Isaac Newton published in 1687.",
                  c: [
                    {
                      name: "Newton's Laws of Motion",
                      d: "Three laws explain how forces change motion, for example why you move forward when a bus stops suddenly.",
                    },
                    {
                      name: "Forces, Work & Energy",
                      d: "A force is a push or a pull, and work is the energy a force gives when it moves something.",
                    },
                    {
                      name: "Momentum & Collisions",
                      d: "Momentum is mass times velocity, and the total stays the same in a collision if no outside force acts.",
                    },
                    {
                      name: "Circular Motion & Gravitation",
                      d: "An object moving in a circle needs a force toward the center, and for the Moon that force is gravity.",
                    },
                    {
                      name: "Newton's Law of Universal Gravitation (Law of Gravity)",
                      d: "Every two masses attract each other, and the pull gets weaker as the distance grows.",
                    },
                    {
                      name: "Conservation Laws (Energy, Momentum, Angular Momentum)",
                      d: "In a closed system, the totals of energy, momentum, and angular momentum (turning motion) never change.",
                    },
                  ],
                },
                {
                  name: "Analytical Mechanics",
                  d: "Analytical mechanics describes motion with energy instead of forces, which helps with complicated machines.",
                  c: [
                    {
                      name: "Lagrangian Mechanics",
                      d: "Lagrangian mechanics finds the motion from the difference between kinetic and potential energy.",
                    },
                    {
                      name: "Hamiltonian Mechanics",
                      d: "Hamiltonian mechanics describes motion with positions, momenta, and the total energy.",
                    },
                    {
                      name: "Variational Principles",
                      d: 'Nature often "chooses" the path for which one special quantity does not change when the path changes a little.',
                    },
                    {
                      name: "Constraints & Generalized Coordinates",
                      d: "A constraint limits motion, like a bead on a wire, and good coordinates use only the free directions.",
                    },
                  ],
                },
                {
                  name: "Rigid Body Dynamics",
                  d: "This field studies how solid objects that keep their shape move and turn.",
                  c: [
                    {
                      name: "Rotational Motion & Torque",
                      d: "Torque is a turning force, and it gets larger with a longer handle.",
                    },
                    {
                      name: "Moment of Inertia",
                      d: "The moment of inertia shows how hard it is to start or stop an object's turning.",
                    },
                    {
                      name: "Gyroscopes & Precession",
                      d: "A fast-spinning wheel keeps its direction, and precession is the slow circling of its axis.",
                    },
                  ],
                },
                {
                  name: "Oscillations & Waves",
                  d: "An oscillation repeats back and forth, and a wave carries this movement and its energy from place to place.",
                },
                {
                  name: "Fluid Mechanics",
                  d: "Fluid mechanics studies how liquids and gases flow, push, and lift.",
                },
                {
                  name: "Nonlinear Dynamics & Chaos",
                  d: "Some motions follow exact rules but are still impossible to predict for long, like a double pendulum.",
                },
              ],
            },
            {
              name: "Quantum Mechanics",
              d: "Quantum mechanics explains how very small things, such as atoms and electrons, behave.",
              c: [
                {
                  name: "Foundations of Quantum Mechanics",
                  d: "These are the basic ideas on which quantum mechanics is built.",
                  c: [
                    {
                      name: "Wave-Particle Duality",
                      d: "Light and electrons act like waves in some experiments and like particles in others.",
                    },
                    {
                      name: "Schrödinger Equation",
                      d: "This equation shows how the quantum state of a particle changes over time.",
                    },
                    {
                      name: "Uncertainty Principle",
                      d: "We cannot know a particle's exact position and exact momentum at the same time.",
                    },
                    {
                      name: "Quantum States & Superposition",
                      d: "A quantum state can be a mix of several possible results at once, which is called superposition.",
                    },
                    {
                      name: "Quantum Measurement & Wave Function Collapse",
                      d: "A measurement shows only one of the possible results, and after it the state is different.",
                    },
                  ],
                },
                {
                  name: "Quantum Field Theory",
                  d: "In this theory, particles are small ripples in fields that fill all of space.",
                  c: [
                    {
                      name: "Second Quantization",
                      d: "This method counts how many particles are in each state, so particles can appear and disappear.",
                    },
                    {
                      name: "Feynman Diagrams",
                      d: "Feynman diagrams are simple pictures that help physicists calculate how particles meet and change.",
                    },
                    {
                      name: "Renormalization",
                      d: "Renormalization is a method that removes infinite results from calculations and shows how forces change with scale.",
                    },
                    {
                      name: "Standard Model of Particle Physics",
                      d: "The Standard Model describes the known basic particles and three of the four forces, all except gravity.",
                    },
                  ],
                },
                {
                  name: "Quantum Information Science",
                  d: "This field uses quantum rules to store, send, and process information.",
                  c: [
                    {
                      name: "Quantum Hardware",
                      d: "Quantum hardware is the real equipment that holds and controls qubits, the quantum version of bits.",
                      c: [
                        {
                          name: "Superconducting Qubits",
                          d: "These qubits are tiny electric circuits that are so cold that current flows without resistance.",
                        },
                        {
                          name: "Trapped-Ion Qubits",
                          d: "These qubits are single charged atoms held in place by electric fields and controlled by lasers.",
                        },
                        {
                          name: "Photonic Quantum Computing",
                          d: "This kind of quantum computer uses particles of light, called photons.",
                        },
                        {
                          name: "Topological Qubits",
                          d: "This is an idea for qubits that are protected from errors by their shape, and it is still being tested.",
                        },
                        {
                          name: "Quantum Annealing",
                          d: 'Quantum annealing looks for the lowest-energy state of a system to solve "find the best choice" problems.',
                        },
                        {
                          name: "Cryogenic Engineering & Dilution Refrigerators",
                          d: "These special refrigerators cool quantum chips almost to absolute zero, the lowest possible temperature.",
                        },
                      ],
                    },
                    {
                      name: "Quantum Programming",
                      d: "Quantum programming gives instructions to quantum computers.",
                      c: [
                        {
                          name: "Qiskit",
                          d: "Qiskit is a free set of Python tools for building and running quantum programs.",
                        },
                        {
                          name: "Cirq",
                          d: "Cirq is a free Python library for writing quantum circuits.",
                        },
                        {
                          name: "PennyLane",
                          d: "PennyLane is a free Python library that joins quantum computing with machine learning.",
                        },
                        {
                          name: "Q#",
                          d: 'Q# ("Q sharp") is a programming language made only for quantum programs.',
                        },
                        {
                          name: "Quantum Circuit Design",
                          d: "A quantum circuit is a plan of steps, called gates, that change qubits in a chosen order.",
                        },
                        {
                          name: "Hybrid Quantum-Classical Computing",
                          d: "Hybrid computing shares the work: an ordinary computer does some steps and a quantum computer does others.",
                        },
                        {
                          name: "Quantum Assembly Language (QASM)",
                          d: "QASM is a simple text language that lists each step for a quantum computer.",
                        },
                      ],
                    },
                    {
                      name: "Quantum Algorithms",
                      d: "A quantum algorithm uses quantum effects to solve some problems in fewer steps than an ordinary computer.",
                      c: [
                        {
                          name: "Shor's Algorithm (Factoring)",
                          d: "Shor's algorithm could split very large numbers into primes, which would break some of today's secret codes.",
                        },
                        {
                          name: "Grover's Algorithm (Search)",
                          d: "Grover's algorithm finds one item in an unsorted list with far fewer looks than checking each one.",
                        },
                        {
                          name: "Quantum Fourier Transform",
                          d: "This step finds hidden repeating patterns in a quantum state, and Shor's algorithm uses it.",
                        },
                        {
                          name: "Variational Quantum Eigensolver (VQE)",
                          d: "VQE uses a quantum and an ordinary computer together to find the lowest energy of a molecule.",
                        },
                        {
                          name: "Quantum Approximate Optimization Algorithm (QAOA)",
                          d: "QAOA looks for good, not always perfect, answers to problems with very many choices.",
                        },
                        {
                          name: "Quantum Machine Learning Algorithms",
                          d: "These algorithms test whether quantum computers can help machines learn from data.",
                        },
                      ],
                    },
                    {
                      name: "Quantum Error Correction",
                      d: "Error correction spreads one piece of quantum information over many qubits, so that errors can be found and fixed.",
                      c: [
                        {
                          name: "Quantum Decoherence & Noise Models",
                          d: "Decoherence means that a qubit loses its quantum state because of its surroundings, and noise models describe such errors.",
                        },
                        {
                          name: "Stabilizer Codes",
                          d: "These codes check groups of qubits for errors without reading the secret information itself.",
                        },
                        {
                          name: "Surface Codes",
                          d: "A surface code places qubits on a flat grid, where neighbors help to find errors.",
                        },
                        {
                          name: "Fault-Tolerant Quantum Computation",
                          d: "A fault-tolerant computer gives the right answer even when some of its parts make errors.",
                        },
                      ],
                    },
                    {
                      name: "Quantum Entanglement & Teleportation",
                      d: "Entangled particles share one state, and teleportation uses them to move a state, not an object, to another place.",
                    },
                    {
                      name: "Quantum Cryptography & Quantum Key Distribution (QKD)",
                      d: "Quantum key distribution shares a secret key with light, and a spy leaves signs that can be seen.",
                    },
                    {
                      name: "Quantum Complexity Theory",
                      d: "This theory asks which problems a quantum computer can solve quickly and which stay hard.",
                    },
                    {
                      name: "Quantum Simulation",
                      d: "Quantum simulation uses one quantum system that we control to study another that is hard to study.",
                    },
                    {
                      name: "Quantum Information Scientist (Quantum Scientist)",
                      d: "This is a profession: this scientist uses the smallest parts of nature to build better computers and sensors.",
                    },
                  ],
                },
                {
                  name: "Particle Physics",
                  d: "Particle physics studies the smallest known pieces of matter and the forces between them.",
                  c: [
                    {
                      name: "Neutrino Physics (Ghost Particles)",
                      d: "Neutrinos are tiny particles that pass through almost everything and change their type as they fly.",
                      c: [
                        {
                          name: "Neutrino Physicist",
                          d: "This is a profession: a neutrino physicist builds giant detectors and looks for the rare signs of neutrinos.",
                        },
                      ],
                    },
                  ],
                },
                {
                  name: "Condensed Matter Physics (Physics of Materials)",
                  d: "This field studies how huge numbers of atoms together make solids and liquids with special properties.",
                  c: [
                    {
                      name: "Quantum Materials",
                      d: "In these materials, quantum effects give surprising properties, such as electric current without resistance.",
                      c: [
                        {
                          name: "Cavity Quantum Materials (Fluctuation Engineering)",
                          d: "This young field studies how the tiny natural ripples of empty space between two mirrors can change a material.",
                          c: [
                            {
                              name: "Quantum Materials Scientist (Fluctuation Engineer)",
                              d: 'This is a profession: this scientist studies quantum materials, and "fluctuation engineer" may be a job title one day.',
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  name: "Quantum Optics",
                  d: "Quantum optics studies light as single particles, called photons, and how they meet atoms.",
                },
                {
                  name: "Quantum Many-Body Physics",
                  d: "This field studies many quantum particles that affect each other, which is very hard to calculate.",
                },
                {
                  name: "Interpretations of Quantum Mechanics",
                  d: "These are different ideas about what quantum mechanics says about reality, and scientists still disagree.",
                },
              ],
            },
            {
              name: "Thermodynamics (Heat & Energy)",
              d: "Thermodynamics studies heat, temperature, and energy.",
              c: [
                {
                  name: "Zeroth Law of Thermodynamics (Thermal Equilibrium)",
                  d: "If two objects each have the same temperature as a third one, they have the same temperature as each other.",
                },
                {
                  name: "First Law of Thermodynamics (Conservation of Energy)",
                  d: "Energy cannot be created or destroyed; it only changes from one form to another.",
                },
                {
                  name: "Second Law of Thermodynamics (Entropy)",
                  d: "Heat flows by itself from hot to cold, and in a closed system disorder, called entropy, does not go down.",
                },
                {
                  name: "Third Law of Thermodynamics (Absolute Zero)",
                  d: "Nothing can be cooled all the way to absolute zero, −273.15 °C (−459.67 °F).",
                },
              ],
            },
            {
              name: "Electromagnetism (Electricity & Magnetism)",
              d: "Electromagnetism explains electricity, magnetism, and light as parts of one force.",
              c: [
                {
                  name: "Maxwell's Equations",
                  d: "These four equations describe electric and magnetic fields and show that light is an electromagnetic wave.",
                },
                {
                  name: "Coulomb's Law",
                  d: "Equal charges push each other away, opposite charges attract, and the force gets weaker with distance.",
                },
                {
                  name: "Faraday's Law of Induction",
                  d: "A changing magnetic field creates a voltage, which is how generators make electricity.",
                },
                {
                  name: "Lorentz Force",
                  d: "This is the force that electric and magnetic fields put on a charged particle, and it turns electric motors.",
                },
              ],
            },
            {
              name: "Optics (Light)",
              d: "Optics studies light: how it bends, reflects, and makes images in eyes, cameras, and telescopes.",
            },
            {
              name: "Acoustics (Sound)",
              d: "Acoustics studies sound, from musical instruments to quiet rooms and ultrasound.",
            },
            {
              name: "Nuclear Physics",
              d: "Nuclear physics studies the center of the atom, called the nucleus, and the strong force that holds it together.",
              c: [
                {
                  name: "Radioactivity",
                  d: "Some nuclei are not stable, and they change by sending out particles or rays.",
                },
                {
                  name: "Nuclear Fission (Splitting the Atom)",
                  d: "In fission, a heavy nucleus splits into smaller ones and gives energy, as in nuclear power plants.",
                },
                {
                  name: "Nuclear Fusion",
                  d: "In fusion, light nuclei join and give energy, which is how the Sun shines.",
                },
              ],
            },
            {
              name: "Plasma Physics (Fourth State of Matter)",
              d: "Plasma is a gas of charged particles, and it is found in stars, lightning, and neon signs.",
            },
            {
              name: "Theory of Relativity",
              d: "Relativity is Albert Einstein's theory of space, time, and gravity.",
              c: [
                {
                  name: "Special Relativity",
                  d: "Light in empty space has the same speed for everyone, so moving clocks run slow and nothing can go faster than light.",
                },
                {
                  name: "General Relativity",
                  d: "Mass and energy bend space and time, and we feel this bending as gravity.",
                },
              ],
            },
            {
              name: "Astrophysics & Cosmology",
              d: "Astrophysics explains stars and galaxies with physics, and cosmology studies the whole universe.",
              c: [
                {
                  name: "Big Bang Theory",
                  d: "About 13.8 billion years ago, the universe was very hot and dense, and it has been expanding since then.",
                },
                {
                  name: "Standard Model of Cosmology (ΛCDM)",
                  d: "This model explains the universe with ordinary matter, dark matter, and dark energy.",
                },
                {
                  name: "Black Holes",
                  d: "A black hole has such strong gravity that not even light can escape from inside it.",
                },
              ],
            },
            {
              name: "Experimental Physics",
              d: "Experimental physics tests ideas about nature with careful measurements.",
              c: [
                {
                  name: "Experimental Physicist",
                  d: "This is a profession: an experimental physicist designs experiments, builds instruments, and checks whether a theory is right.",
                },
              ],
            },
            {
              name: "Mathematical Physics",
              d: "Mathematical physics uses exact mathematics to describe nature and to prove what follows from its laws.",
              c: [
                {
                  name: "Theory of Everything (Open Question)",
                  d: "This would be one theory for all the forces of nature, and nobody has found a confirmed one yet.",
                  c: [
                    {
                      name: "General Relativity",
                      d: "This theory explains gravity, the one force that the Standard Model does not include.",
                      c: [
                        {
                          name: "Cosmology",
                          d: "Cosmology uses general relativity to describe how the whole universe grows and changes.",
                        },
                      ],
                    },
                    {
                      name: "Grand Unified Theory (GUT)",
                      d: "This idea joins three forces into one: the strong, the weak, and the electromagnetic force.",
                      c: [
                        {
                          name: "Standard Model of Particle Physics",
                          d: "This is today's best-tested theory of particles, and a grand unified theory would have to include it.",
                        },
                      ],
                    },
                    {
                      name: "Electroweak Unification",
                      d: "At very high energy, electromagnetism and the weak force act as one force, and experiments have confirmed this theory.",
                    },
                    {
                      name: "Quantum Gravity",
                      d: "Quantum gravity tries to describe gravity with quantum rules, for example deep inside a black hole.",
                      c: [
                        {
                          name: "String Theory",
                          d: "In string theory, particles are tiny vibrating strings, but no test has confirmed it yet.",
                        },
                        {
                          name: "Loop Quantum Gravity",
                          d: "In this idea, space itself is made of tiny pieces, but no test has confirmed it yet.",
                        },
                      ],
                    },
                  ],
                },
                {
                  name: "Langlands Program",
                  d: "This set of mathematical ideas also has links to physics, especially through geometry and quantum fields.",
                  c: [
                    {
                      name: "Number Theory",
                      d: "This is one side of the Langlands program: hidden patterns in whole numbers and equations.",
                    },
                    {
                      name: "Geometry",
                      d: "This is another side of the Langlands program: similar patterns in curved shapes and their symmetries.",
                    },
                  ],
                },
                {
                  name: "Mathematical Physicist",
                  d: "This is a profession: a mathematical physicist proves what must be true in the laws of nature.",
                },
              ],
            },
            {
              name: "Theoretical Physics",
              d: "Theoretical physics explains nature with ideas and mathematics that experiments can test.",
              c: [
                {
                  name: "Theory of Relativity",
                  d: "Theoretical physicists use relativity to understand gravity, space, and time.",
                  c: [
                    {
                      name: "Cosmology",
                      d: "Cosmology asks how the universe began, how it grows, and what it is made of.",
                    },
                    {
                      name: "Black Holes",
                      d: "Black holes are places where theories of gravity are tested to their limits.",
                    },
                  ],
                },
                {
                  name: "Quantum Theory",
                  d: "Quantum theory gives the rules for atoms, light, and all small particles.",
                  c: [
                    {
                      name: "Particle Physics",
                      d: "Theorists predict new particles here, and experiments then look for them.",
                    },
                    {
                      name: "Quantum Computing",
                      d: "Quantum computing uses quantum rules to solve some special problems faster than ordinary computers.",
                    },
                  ],
                },
                {
                  name: "Statistical Physics",
                  d: "Statistical physics explains heat, pressure, and materials by the average behavior of very many particles.",
                  c: [
                    {
                      name: "Materials Physics",
                      d: "Materials physics explains why some materials are hard, magnetic, or good at carrying electricity.",
                    },
                    {
                      name: "Complex Systems",
                      d: "Ideas from physics also help to explain traffic, flocks of birds, and other systems with many parts.",
                    },
                  ],
                },
                {
                  name: "Theoretical Physicist",
                  d: 'This is a profession: a theoretical physicist asks "what if?" and turns ideas into theories that can be tested.',
                },
              ],
            },
          ],
        },
        {
          name: "Chemistry",
          d: "Chemistry studies what substances are made of and how they change into new ones.",
          c: [
            {
              name: "Atomic Theory",
              d: "All ordinary matter is made of atoms, and each element has its own kind of atom.",
              c: [
                {
                  name: "Bohr Model of the Atom",
                  d: "In this simple model, electrons circle the nucleus only at certain distances, each with its own energy.",
                },
              ],
            },
            {
              name: "Chemical Bonding",
              d: "A chemical bond holds atoms together, often because they share electrons or pass them to each other.",
            },
            {
              name: "Acids & Bases",
              d: "Acids give away hydrogen ions and bases take them, and the pH scale shows how strong a solution is.",
            },
            {
              name: "Law of Conservation of Mass",
              d: "In a chemical reaction, the total mass before and after is the same.",
            },
            {
              name: "Periodic Law (Periodic Table)",
              d: "When elements are ordered by their number of protons, similar properties repeat in a regular way.",
            },
            {
              name: "Organic Chemistry",
              d: "Organic chemistry studies carbon compounds, such as plastics, medicines, and the molecules of life.",
            },
            {
              name: "Inorganic Chemistry",
              d: "Inorganic chemistry studies metals, minerals, salts, and most compounds that are not based on carbon.",
            },
            {
              name: "Physical Chemistry",
              d: "Physical chemistry uses physics to explain the energy and speed of chemical reactions.",
            },
            {
              name: "Analytical Chemistry",
              d: "Analytical chemistry finds out which substances are in a sample and how much of each.",
            },
            {
              name: "Biochemistry",
              d: "Biochemistry studies the chemical reactions inside living things.",
            },
          ],
        },
        {
          name: "Biology",
          d: "Biology studies living things: how they are built, how they live, and how they change.",
          c: [
            {
              name: "Molecular Biology",
              d: "Molecular biology studies the molecules of life, especially DNA, RNA, and proteins.",
              c: [
                {
                  name: "DNA Double Helix",
                  d: "DNA looks like a twisted ladder, and the order of its steps stores the instructions for life.",
                },
              ],
            },
            {
              name: "Cell Biology",
              d: "Cell biology studies cells, the smallest units of life.",
              c: [
                {
                  name: "Cell Theory",
                  d: "All living things are made of cells, and every cell comes from another cell.",
                },
              ],
            },
            {
              name: "Genetics & Genomics",
              d: "Genetics studies how traits pass from parents to children, and genomics studies all of an organism's DNA.",
              c: [
                {
                  name: "Mendel's Laws of Inheritance",
                  d: "Gregor Mendel's experiments with pea plants showed that traits are passed on in separate units, now called genes.",
                },
              ],
            },
            {
              name: "Evolutionary Biology",
              d: "Evolutionary biology studies how living things change over many generations.",
              c: [
                {
                  name: "Theory of Evolution",
                  d: "All life on Earth is related and has changed over billions of years from common ancestors.",
                },
                {
                  name: "Natural Selection",
                  d: "Living things with useful traits are more likely to survive and have young, so these traits become more common.",
                },
                {
                  name: "Biological Modularity",
                  d: "Living things are built from parts, such as genes and organs, that can change partly on their own.",
                },
              ],
            },
            {
              name: "Ecology",
              d: "Ecology studies how living things interact with each other and with their surroundings.",
              c: [
                {
                  name: "Ecosystems",
                  d: "An ecosystem is a community of living things together with its water, air, soil, and light.",
                },
              ],
            },
            {
              name: "Microbiology (Microbes)",
              d: "Microbiology studies life that is too small to see, such as bacteria, and also viruses.",
              c: [
                {
                  name: "Germ Theory of Disease",
                  d: "Many diseases are caused by tiny germs, such as bacteria and viruses.",
                },
                {
                  name: "Viruses",
                  d: "A virus is a tiny package of genes that can make copies of itself only inside a living cell.",
                },
              ],
            },
            {
              name: "Neuroscience (Brain Science)",
              d: "Neuroscience studies the brain and the nerves.",
              c: [
                {
                  name: "Nervous System",
                  d: "The brain, the spinal cord, and the nerves carry signals that control the body.",
                },
              ],
            },
            {
              name: "Botany (Plant Science)",
              d: "Botany is the study of plants.",
              c: [
                {
                  name: "Photosynthesis",
                  d: "Plants use sunlight, water, and carbon dioxide to make sugar, and they give off oxygen.",
                },
              ],
            },
            {
              name: "Zoology (Animal Biology)",
              d: "Zoology is the study of animals.",
            },
          ],
        },
        {
          name: "Earth Sciences",
          d: "Earth sciences study our planet: its rocks, water, air, and long history.",
          c: [
            {
              name: "Geology",
              d: "Geology studies rocks, mountains, and the inside of the Earth.",
              c: [
                {
                  name: "Plate Tectonics",
                  d: "The Earth's outer layer is broken into large plates that move a few centimeters each year.",
                },
                {
                  name: "Volcanoes & Earthquakes",
                  d: "Most volcanoes and earthquakes happen where the Earth's plates meet.",
                },
              ],
            },
            {
              name: "Meteorology & Climatology (Weather & Climate)",
              d: "Meteorology studies the weather of the next days, and climatology studies the weather over many years.",
              c: [
                {
                  name: "Climate Change (Global Warming)",
                  d: "The Earth is getting warmer, mainly because burning coal, oil, and gas adds carbon dioxide to the air.",
                },
              ],
            },
            {
              name: "Oceanography (Ocean Science)",
              d: "Oceanography studies the oceans: their water, currents, floor, and life.",
            },
            {
              name: "Paleontology (Fossils & Dinosaurs)",
              d: "Paleontology studies fossils to learn about life long ago, such as dinosaurs.",
            },
          ],
        },
        {
          name: "Astronomy",
          d: "Astronomy studies everything beyond the Earth, such as planets, stars, and galaxies.",
          c: [
            {
              name: "Observational Astronomy",
              d: "Observational astronomy collects light and other signals from space with telescopes.",
            },
            {
              name: "Planetary Science",
              d: "Planetary science studies planets, moons, and smaller bodies such as comets.",
              c: [
                {
                  name: "Solar System",
                  d: "The solar system is the Sun with its eight planets, their moons, and many smaller bodies.",
                },
                {
                  name: "Exoplanets",
                  d: "Exoplanets are planets outside our solar system, and most of them go around other stars.",
                },
              ],
            },
            {
              name: "Stellar Astrophysics (Physics of Stars)",
              d: "This field explains how stars are born, shine, and die.",
            },
            {
              name: "Galaxies",
              d: "A galaxy is a huge group of stars, gas, and dark matter, and ours is called the Milky Way.",
            },
          ],
        },
      ],
    },
    {
      name: "Applied Sciences & Technology",
      d: "Applied sciences use scientific knowledge to solve real problems and make useful things.",
      c: [
        {
          name: "Engineering",
          d: "Engineering uses science and mathematics to design and build machines, structures, and systems.",
          c: [
            {
              name: "Mechanical Engineering",
              d: "Mechanical engineering designs machines and their moving parts, such as engines and bicycles.",
              c: [
                {
                  name: "Thermodynamics & Heat Transfer",
                  d: "This field studies how heat moves and how engines turn heat into motion.",
                },
                {
                  name: "Fluid Mechanics",
                  d: "Engineers use fluid mechanics to design pumps, pipes, and the shapes of cars.",
                },
                {
                  name: "Solid Mechanics & Materials",
                  d: "This field studies how solid parts bend, stretch, and break under a load.",
                },
                {
                  name: "Machine Design & Manufacturing",
                  d: "This field plans machine parts and the best way to make them.",
                  c: [
                    {
                      name: "Modular Design",
                      d: "A modular product is made of separate parts that can be changed or replaced, like building blocks.",
                    },
                  ],
                },
                {
                  name: "Robotics & Control Systems",
                  d: "This field builds robots and the systems that guide their movement.",
                  c: [
                    {
                      name: "Kinematics & Dynamics",
                      d: "Kinematics describes how a robot moves, and dynamics adds the forces that cause the movement.",
                    },
                    {
                      name: "Sensors & Actuators",
                      d: "Sensors tell a robot what is happening, and actuators, such as motors, make it move.",
                    },
                    {
                      name: "Classical Control Theory & PID Control",
                      d: "A PID controller compares the goal with the real value and corrects the difference, like cruise control in a car.",
                    },
                    {
                      name: "Robot Operating System (ROS)",
                      d: "ROS is a free set of software tools that helps the parts of a robot work together.",
                    },
                    {
                      name: "Motion Planning & Pathfinding",
                      d: "Motion planning finds a safe way for a robot to move without hitting anything.",
                    },
                    {
                      name: "Computer Vision for Robotics",
                      d: "Cameras and software help a robot to see objects and find its way.",
                    },
                    {
                      name: "Human-Robot Interaction",
                      d: "This field studies how people and robots can work together safely and easily.",
                    },
                    {
                      name: "Autonomous & Mobile Robotics",
                      d: "These robots move and make simple decisions by themselves, such as delivery robots.",
                    },
                  ],
                },
                {
                  name: "Computer-Aided Design & Manufacturing (CAD/CAM)",
                  d: "Computer-aided design (CAD) draws parts on a computer, and computer-aided manufacturing (CAM) uses the drawings to make them.",
                },
              ],
            },
            {
              name: "Electrical Engineering",
              d: "Electrical engineering works with electricity, from tiny chips to power lines.",
              c: [
                {
                  name: "Circuit Theory",
                  d: "Circuit theory explains how current flows through connected electrical parts.",
                },
                {
                  name: "Electronics & Semiconductors",
                  d: "Semiconductors, such as silicon, can switch current on and off, and all computer chips use them.",
                },
                {
                  name: "Signal Processing",
                  d: "Signal processing cleans and changes signals such as sound, pictures, and radio waves.",
                },
                {
                  name: "Electric Power Systems (Power Grid)",
                  d: "Power systems make electricity and carry it to homes and factories.",
                },
                {
                  name: "Electromagnetics",
                  d: "Engineers use electric and magnetic fields to design antennas, motors, and wireless chargers.",
                },
                {
                  name: "Control Engineering",
                  d: "Control engineering keeps a system at the value we want, such as the height of an airplane.",
                },
              ],
            },
            {
              name: "Civil Engineering",
              d: "Civil engineering designs roads, bridges, tunnels, and water systems.",
              c: [
                {
                  name: "Structural Engineering",
                  d: "Structural engineers make sure that buildings and bridges are strong enough to stand.",
                },
                {
                  name: "Geotechnical Engineering",
                  d: "Geotechnical engineers study the soil and rock under a building.",
                },
                {
                  name: "Transportation Engineering",
                  d: "This field plans safe and smooth roads, railways, and airports.",
                },
                {
                  name: "Hydraulic & Water Resources Engineering",
                  d: "This field controls and uses water with dams, canals, and flood protection.",
                },
                {
                  name: "Environmental Engineering",
                  d: "Environmental engineers clean water, air, and soil, and they plan how to handle waste.",
                },
                {
                  name: "Construction Management",
                  d: "Construction managers plan the time, cost, people, and safety of a building project.",
                },
              ],
            },
            {
              name: "Chemical Engineering",
              d: "Chemical engineering turns raw materials into useful products on a large scale, such as fuel, soap, and medicine.",
              c: [
                {
                  name: "Chemical Reaction Engineering",
                  d: "Reaction engineering designs the tanks and conditions in which chemical reactions work best.",
                },
                {
                  name: "Separation Processes",
                  d: "These methods separate a mixture into its parts, for example salt from sea water.",
                },
                {
                  name: "Transport Phenomena",
                  d: "This field studies how heat, mass, and motion move through materials.",
                },
                {
                  name: "Process Design & Control",
                  d: "This field plans all the steps of a chemical plant and keeps them safe and steady.",
                },
                {
                  name: "Polymer Engineering",
                  d: "Polymers are very long molecules, and engineers use them to make plastics, rubber, and fibers.",
                },
                {
                  name: "Catalysis",
                  d: "A catalyst makes a reaction faster without being used up.",
                },
              ],
            },
            {
              name: "Aerospace Engineering (Rocket Science)",
              d: "Aerospace engineering designs airplanes, rockets, and satellites.",
              c: [
                {
                  name: "Aerodynamics",
                  d: "Aerodynamics studies how air flows around moving objects and how wings create lift.",
                },
                {
                  name: "Propulsion Systems (Jet & Rocket Engines)",
                  d: "Propulsion systems, such as jet engines and rockets, push a vehicle forward.",
                },
                {
                  name: "Aerospace Structures",
                  d: "This work checks that an aircraft is light but strong enough for the forces of flight.",
                },
                {
                  name: "Flight Mechanics & Control",
                  d: "This field studies how an aircraft moves and how to keep it stable.",
                },
                {
                  name: "Spacecraft Systems",
                  d: "A spacecraft needs its own power, temperature control, communication, and steering.",
                },
                {
                  name: "Avionics (Aircraft Electronics)",
                  d: "Avionics is the electronics of an aircraft, such as its navigation and radio.",
                },
              ],
            },
            {
              name: "Biomedical Engineering",
              d: "Biomedical engineering uses engineering to solve problems in medicine.",
              c: [
                {
                  name: "Biomechanics",
                  d: "Biomechanics studies the forces and movements of the body, for example in walking or sports.",
                },
                {
                  name: "Medical Imaging & Instrumentation",
                  d: "This field builds devices that look inside the body, such as X-ray and MRI machines.",
                },
                {
                  name: "Biomaterials & Implants",
                  d: "Biomaterials can stay safely in the body, for example in an artificial hip.",
                },
                {
                  name: "Neural Engineering (Brain-Computer Interfaces)",
                  d: "Neural engineering connects technology with the nervous system, for example in hearing implants.",
                },
                {
                  name: "Tissue Engineering (Lab-Grown Tissue)",
                  d: "Tissue engineering grows living tissue, such as skin, to repair the body.",
                },
                {
                  name: "Clinical Engineering",
                  d: "Clinical engineers keep the technology in a hospital safe and working.",
                },
              ],
            },
          ],
        },
        {
          name: "Biotechnology",
          d: "Biotechnology uses living cells and their parts to make useful products.",
          c: [
            {
              name: "Genetic Engineering & Genome Editing (Gene Editing)",
              d: "This field changes the DNA of a living thing on purpose.",
              c: [
                {
                  name: "CRISPR-Cas Systems (Genetic Scissors)",
                  d: "CRISPR-Cas is a tool that finds one exact place in DNA and cuts it, so that a gene can be changed.",
                },
                {
                  name: "Recombinant DNA Technology",
                  d: "This method joins DNA from different sources, for example so that bacteria make human insulin.",
                },
                {
                  name: "Gene Therapy",
                  d: "Gene therapy treats a disease by adding, turning off, or repairing a gene.",
                },
              ],
            },
            {
              name: "Pharmaceutical Biotechnology",
              d: "This field uses living cells to develop and make medicines.",
              c: [
                {
                  name: "Drug Development & Biologics",
                  d: "Drug development is the long way from an idea to a tested medicine, and biologics are medicines made with living cells.",
                },
                {
                  name: "Vaccine Technology",
                  d: "A vaccine trains the immune system to recognize a germ before a real infection.",
                },
                {
                  name: "Monoclonal Antibodies",
                  d: "These are identical copies of one antibody that attach to a single target, such as a part of a virus.",
                },
              ],
            },
            {
              name: "Industrial Biotechnology",
              d: "This field uses microbes and enzymes to make materials, fuel, and chemicals.",
              c: [
                {
                  name: "Biofuels & Bioenergy",
                  d: "Biofuels are made from plants or waste and can be used for transportation, heat, or electricity.",
                },
                {
                  name: "Fermentation Technology",
                  d: "In fermentation, microbes change sugar into products such as alcohol, acids, or medicine.",
                },
                {
                  name: "Biomaterials",
                  d: "These are materials made by or from living things, such as plastic made from corn.",
                },
              ],
            },
            {
              name: "Agricultural Biotechnology",
              d: "This field uses biology to improve crops and protect them.",
              c: [
                {
                  name: "Genetically Modified Organisms (GMOs)",
                  d: "A genetically modified organism has DNA changed in a laboratory, for example to resist insects.",
                },
                {
                  name: "Biopesticides",
                  d: "Biopesticides control pests with natural substances or living things instead of synthetic chemicals.",
                },
                {
                  name: "Plant Tissue Culture",
                  d: "This method grows whole new plants from a few plant cells in a clean container.",
                },
              ],
            },
            {
              name: "Environmental Biotechnology",
              d: "This field uses living things to protect and clean the environment.",
              c: [
                {
                  name: "Bioremediation",
                  d: "Bioremediation uses microbes or plants to clean polluted soil and water.",
                },
                {
                  name: "Wastewater Treatment",
                  d: "Microbes break down the dirt in wastewater, so that it can go back to nature more safely.",
                },
                {
                  name: "Biosensors",
                  d: "A biosensor uses a biological part, such as an enzyme, to detect a substance.",
                },
              ],
            },
            {
              name: "Synthetic Biology",
              d: "Synthetic biology designs new biological parts and systems, a little like building with blocks.",
              c: [
                {
                  name: "Biological Computing",
                  d: "Biological computing gives cells new instructions written in DNA.",
                  c: [
                    {
                      name: "Genetic Circuit Design",
                      d: "A genetic circuit is a group of genes that switch each other on and off.",
                    },
                    {
                      name: "Biological Logic Gates",
                      d: 'These are genes or molecules that act like the logic in a chip, for example "only if A and B are present."',
                    },
                    {
                      name: "DNA-Based Programming Languages",
                      d: "These languages let people write a plan that a computer changes into a DNA sequence.",
                    },
                    {
                      name: "Cellular Computing",
                      d: "This idea treats a cell as a small computer with inputs, rules, and outputs.",
                    },
                    {
                      name: "Genetic Design Automation",
                      d: "Genetic design automation is software that translates a design into DNA, as a compiler translates code.",
                    },
                    {
                      name: "Metabolic Engineering",
                      d: "This work changes the chain of reactions in a cell, so that it makes a useful substance.",
                    },
                  ],
                },
                {
                  name: "Minimal Genomes",
                  d: "A minimal genome has only the genes that a cell needs to live.",
                },
                {
                  name: "Xenobiology",
                  d: "Xenobiology tries to build life with building blocks that nature does not use.",
                },
                {
                  name: "Protocell Engineering",
                  d: "A protocell is a simple model cell, built to learn how life could begin.",
                },
              ],
            },
            {
              name: "Nanobiotechnology",
              d: "This field works with living things by using tools and particles measured in billionths of a meter.",
              c: [
                {
                  name: "Nanoparticle Drug Delivery",
                  d: "Tiny particles carry a medicine to the place in the body where it is needed.",
                },
                {
                  name: "DNA Nanotechnology",
                  d: "Scientists fold and join DNA to build tiny shapes and machines.",
                },
                {
                  name: "Nanobiosensors",
                  d: "These very small sensors can find a few molecules of a substance.",
                },
                {
                  name: "Quantum Dots in Biology",
                  d: "Quantum dots are tiny crystals that glow in exact colors and help scientists see parts of cells.",
                },
                {
                  name: "Nanostructured Biomaterials",
                  d: "These materials have very small patterns on them that help cells grow.",
                },
                {
                  name: "Nanoimaging & Nanodiagnostics",
                  d: "This field uses tiny particles and tools to see or find disease earlier.",
                },
              ],
            },
            {
              name: "Bioprocess Engineering",
              d: "Bioprocess engineering moves a biological product from a small test to large production.",
            },
          ],
        },
        {
          name: "Medicine & Health Sciences",
          d: "Medicine and health sciences work to prevent, find, and treat disease.",
          c: [
            {
              name: "Clinical Medicine",
              d: "Clinical medicine is the direct care of patients.",
              c: [
                {
                  name: "Internal Medicine",
                  d: "Internal medicine treats diseases of the organs in adults, mostly without surgery.",
                },
                {
                  name: "Surgery",
                  d: "Surgery treats disease or injury with an operation.",
                },
                {
                  name: "Pediatrics (Child Health Care)",
                  d: "Pediatrics is medical care for babies, children, and teenagers.",
                },
                {
                  name: "Psychiatry (Mental Health Care)",
                  d: "Psychiatry is the medical field that treats mental illness.",
                },
                {
                  name: "Obstetrics & Gynecology (OB-GYN)",
                  d: "Obstetrics cares for pregnancy and birth, and gynecology cares for the female reproductive system.",
                },
                {
                  name: "Emergency Medicine",
                  d: "Emergency medicine treats sudden illness and injury that cannot wait.",
                },
                {
                  name: "Radiology (X-Rays & Scans)",
                  d: "Radiology uses pictures of the inside of the body, such as X-rays, to find and treat disease.",
                },
                {
                  name: "Oncology (Cancer Care)",
                  d: "Oncology is the field that studies and treats cancer.",
                },
              ],
            },
            {
              name: "Basic Medical Sciences",
              d: "These sciences explain how the healthy body works and what goes wrong in disease.",
              c: [
                {
                  name: "Anatomy",
                  d: "Anatomy studies the parts of the body and where they are.",
                },
                {
                  name: "Physiology",
                  d: "Physiology studies how the parts of the body work.",
                },
                {
                  name: "Pathology",
                  d: "Pathology studies the causes of diseases and how they change cells and tissues.",
                },
                {
                  name: "Pharmacology",
                  d: "Pharmacology studies how medicines act in the body.",
                },
                {
                  name: "Immunology",
                  d: "Immunology studies how the body defends itself against germs.",
                },
                {
                  name: "Medical Genetics",
                  d: "Medical genetics studies diseases that are linked to genes.",
                },
              ],
            },
            {
              name: "Public Health",
              d: "Public health protects the health of whole communities, not only single patients.",
              c: [
                {
                  name: "Epidemiology",
                  d: "Epidemiology studies who gets sick, where, and why, and how a disease spreads.",
                },
                {
                  name: "Biostatistics",
                  d: "Biostatistics uses statistics to answer questions in medicine and biology.",
                },
                {
                  name: "Health Policy",
                  d: "Health policy is the set of decisions and laws that shape health care.",
                },
                {
                  name: "Global Health",
                  d: "Global health works on health problems that cross borders.",
                },
              ],
            },
            {
              name: "Nursing, Dentistry & Allied Health",
              d: "These professions care for patients together with doctors.",
              c: [
                {
                  name: "Nursing",
                  d: "Nurses care for patients, watch their condition, give treatments, and teach them about their health.",
                },
                {
                  name: "Dentistry",
                  d: "Dentistry cares for the teeth, the gums, and the mouth.",
                },
                {
                  name: "Physical Therapy",
                  d: "Physical therapy uses movement and exercise to reduce pain and bring back strength.",
                },
                {
                  name: "Nutrition Science",
                  d: "Nutrition science studies how food affects the body.",
                },
              ],
            },
            {
              name: "Biomedical Informatics",
              d: "This field organizes and studies health data with computers.",
            },
            {
              name: "Artificial Intelligence in Medicine",
              d: "AI can help doctors to find signs of disease, for example in medical pictures.",
              c: [
                {
                  name: "Medical AI Evaluator (Medical AI Reviewer)",
                  d: "This is a profession: a medical AI evaluator checks the health answers of an AI and marks the unsafe ones.",
                },
              ],
            },
          ],
        },
        {
          name: "Agriculture & Food Science",
          d: "This field studies how to grow food and how to keep it safe and good.",
          c: [
            {
              name: "Crop Science & Agronomy (Crop Farming)",
              d: "Agronomy studies how to grow crops well and care for the soil.",
              c: [
                {
                  name: "Plant Breeding & Genetics",
                  d: "Plant breeders choose and cross plants to get better crops.",
                },
                {
                  name: "Soil Science & Fertility",
                  d: "Soil science studies what soil is made of and how it feeds plants.",
                },
                {
                  name: "Irrigation & Water Management",
                  d: "Irrigation brings water to fields and tries not to waste it.",
                },
                {
                  name: "Pest & Disease Management (Pest Control)",
                  d: "This field protects crops from insects, weeds, and plant diseases.",
                },
              ],
            },
            {
              name: "Animal Science & Livestock Production (Animal Farming)",
              d: "Animal science studies farm animals and their care.",
              c: [
                {
                  name: "Animal Nutrition",
                  d: "This field finds the right food for healthy animals.",
                },
                {
                  name: "Animal Breeding & Genetics",
                  d: "Breeders choose parent animals with useful traits for the next generation.",
                },
                {
                  name: "Veterinary Medicine (Animal Health Care)",
                  d: "Veterinary medicine is health care for animals.",
                },
                {
                  name: "Aquaculture (Fish Farming)",
                  d: "Aquaculture is the farming of fish, shellfish, and water plants.",
                },
              ],
            },
            {
              name: "Food Science & Technology",
              d: "Food science studies what food is made of and how to make it safe and tasty.",
              c: [
                {
                  name: "Food Chemistry",
                  d: "Food chemistry studies the molecules in food and how they change, for example in cooking.",
                },
                {
                  name: "Food Microbiology & Safety",
                  d: "This field studies microbes in food and how to prevent food poisoning.",
                },
                {
                  name: "Food Processing & Preservation",
                  d: "This field turns raw food into products and keeps it from going bad, for example by freezing.",
                },
                {
                  name: "Sensory Science & Food Quality",
                  d: "Sensory science tests how people see, smell, taste, and feel food.",
                },
              ],
            },
            {
              name: "Sustainable Agriculture",
              d: "Sustainable agriculture grows food today without harming the land for tomorrow.",
              c: [
                {
                  name: "Organic Farming",
                  d: "Organic farming avoids most synthetic fertilizers and pesticides.",
                },
                {
                  name: "Agroecology",
                  d: "Agroecology uses ideas from ecology to design farms.",
                },
                {
                  name: "Precision Agriculture (Smart Farming)",
                  d: "Precision agriculture uses sensors and maps to give each part of a field what it needs.",
                },
                {
                  name: "Vertical & Urban Farming",
                  d: "These farms grow food in cities, often indoors and in layers.",
                },
              ],
            },
            {
              name: "Agricultural Economics & Policy",
              d: "This field studies food prices, markets, and the rules for farming.",
            },
            {
              name: "Postharvest Technology",
              d: "This field stores, cools, and moves crops so that less food is lost after the harvest.",
            },
          ],
        },
        {
          name: "Environmental Science",
          d: "Environmental science studies how nature works and how people change it.",
          c: [
            {
              name: "Air & Water Quality",
              d: "This field measures pollution in air and water and finds ways to reduce it.",
            },
            {
              name: "Biodiversity & Conservation",
              d: "Biodiversity is the variety of life, and conservation protects species and the places where they live.",
            },
            {
              name: "Renewable Energy & Sustainability (Green Energy)",
              d: "Renewable energy comes from sources that do not run out, such as the sun and wind.",
            },
            {
              name: "Waste Management & Recycling",
              d: "Recycling turns used materials into new ones, so less waste goes into nature.",
            },
          ],
        },
        {
          name: "Materials Science",
          d: "Materials science studies why materials behave as they do and how to make better ones.",
          c: [
            {
              name: "Metals & Alloys",
              d: "An alloy is a mix of a metal with other elements, such as steel, which is iron with a little carbon.",
            },
            {
              name: "Ceramics & Glass",
              d: "Ceramics and glass are hard, stand high heat, and usually break instead of bending.",
            },
            {
              name: "Polymers & Plastics",
              d: "Polymers are materials made of very long molecules, and plastics are the best-known example.",
            },
            {
              name: "Composites",
              d: "A composite joins two materials to get the best of both, such as carbon fibers in plastic.",
            },
            {
              name: "Nanomaterials",
              d: "Nanomaterials have parts so small that the material gets new properties.",
            },
          ],
        },
        {
          name: "Library & Information Science",
          d: "This field studies how to collect, organize, and find information.",
          c: [
            {
              name: "Document & File Formats",
              d: "Every file has a format, which is the set of rules for how its information is stored.",
              c: [
                {
                  name: "Plain-Text & Markup Formats",
                  d: "These files hold ordinary text, and small marks show titles, lists, or links.",
                  c: [
                    {
                      name: "Markdown",
                      d: "Markdown uses simple signs, such as # for a title, to format notes.",
                    },
                    {
                      name: "HyperText Markup Language (HTML)",
                      d: "HTML is the language that gives web pages their structure.",
                    },
                    {
                      name: "reStructuredText & AsciiDoc",
                      d: "These are markup languages that are often used for technical guides.",
                    },
                    {
                      name: "LaTeX",
                      d: "LaTeX makes beautiful scientific documents, especially ones with many formulas.",
                    },
                  ],
                },
                {
                  name: "Structured Data Formats",
                  d: "These formats store data in a clear order that both people and programs can read.",
                  c: [
                    {
                      name: "JavaScript Object Notation (JSON)",
                      d: "JSON stores data as pairs of names and values, and many apps use it to exchange data.",
                    },
                    {
                      name: "YAML",
                      d: "YAML stores settings with simple lines and spaces.",
                    },
                    {
                      name: "Extensible Markup Language (XML)",
                      d: "XML puts data between named tags, one inside another.",
                    },
                    {
                      name: "Comma- & Tab-Separated Values (CSV & TSV)",
                      d: "These files store a simple table, with values separated by commas or tabs.",
                    },
                    {
                      name: "TOML",
                      d: "TOML is a clear format for the settings of a program.",
                    },
                  ],
                },
                {
                  name: "Binary & Columnar Formats",
                  d: "These files are made for computers: they are small and fast, but people cannot read them directly.",
                  c: [
                    {
                      name: "Apache Parquet",
                      d: "Parquet stores a table column by column, which makes big calculations faster.",
                    },
                    {
                      name: "Apache Avro",
                      d: "Avro stores data row by row, together with a description of its structure.",
                    },
                    {
                      name: "Protocol Buffers & FlatBuffers",
                      d: "These formats pack data very small, so that programs can send it quickly.",
                    },
                    {
                      name: "SQLite",
                      d: "SQLite keeps a whole database in one file, and most phones use it.",
                    },
                  ],
                },
                {
                  name: "Office Document Formats",
                  d: "These are everyday documents that also hold organized data.",
                  c: [
                    {
                      name: "Spreadsheet Files (XLSX)",
                      d: "XLSX is a spreadsheet file with cells, formulas, and sheets.",
                    },
                    {
                      name: "Word-Processing Files (DOCX & ODT)",
                      d: "These text documents are really zipped folders with XML files inside.",
                    },
                    {
                      name: "Portable Document Format (PDF)",
                      d: "A PDF looks the same on every device and when it is printed.",
                    },
                    {
                      name: "Personal Knowledge Management (Obsidian Vaults & Zettelkasten)",
                      d: "Personal knowledge management means keeping many small notes and linking them to each other.",
                    },
                  ],
                },
                {
                  name: "Schema Design & Validation (JSON Schema & XSD)",
                  d: "A schema describes how data must look, and validation checks that the data follows it.",
                },
                {
                  name: "Semantic Web & Linked Data (RDF & OWL)",
                  d: "The semantic web links facts in a form that computers can understand and connect.",
                },
              ],
            },
            {
              name: "Knowledge Organization & Classification",
              d: "This field sorts knowledge into groups, like the sections of a library or this tree.",
            },
            {
              name: "Digital Libraries & Archiving",
              d: "This field keeps digital books, pictures, and records safe for the future.",
            },
            {
              name: "Metadata Standards",
              d: "Metadata is data about data, such as the author and date of a photo.",
            },
            {
              name: "Information Retrieval (Search Engines)",
              d: "Information retrieval finds the right documents for a question, as a search engine does.",
            },
          ],
        },
      ],
    },
    {
      name: "Social Sciences",
      d: "Social sciences study people and how they live together.",
      c: [
        {
          name: "Economics",
          d: "Economics studies how people, companies, and countries use limited resources.",
          c: [
            {
              name: "Microeconomics",
              d: "Microeconomics studies the choices of single people and companies, and how prices form.",
            },
            {
              name: "Macroeconomics",
              d: "Macroeconomics studies whole economies: growth, jobs, and inflation (rising prices).",
            },
            {
              name: "Behavioral Economics",
              d: "Behavioral economics uses psychology to explain why people do not always make the best money choices.",
            },
            {
              name: "Econometrics",
              d: "Econometrics uses statistics to test ideas in economics with real data.",
            },
          ],
        },
        {
          name: "Psychology",
          d: "Psychology studies how people think, feel, and act.",
          c: [
            {
              name: "Cognitive Psychology",
              d: "Cognitive psychology studies memory, attention, language, and problem solving.",
              c: [
                {
                  name: "Cognitive Theory",
                  d: "Cognitive theory says that our thoughts shape how we feel, learn, and act.",
                },
              ],
            },
            {
              name: "Developmental Psychology",
              d: "Developmental psychology studies how people change from birth to old age.",
            },
            {
              name: "Social Psychology",
              d: "Social psychology studies how other people affect our thoughts and actions.",
            },
            {
              name: "Clinical Psychology",
              d: "Clinical psychology helps people with mental health problems, for example through talking therapy.",
            },
          ],
        },
        {
          name: "Sociology",
          d: "Sociology studies groups, communities, and society.",
          c: [
            {
              name: "Criminology & Sociology of Deviance",
              d: "Criminology studies crime, and deviance means acting against the rules of a group.",
              c: [
                {
                  name: "General Strain Theory",
                  d: "This theory says that stress and bad experiences can push some people toward crime.",
                },
              ],
            },
          ],
        },
        {
          name: "Political Science (Politics)",
          d: "Political science studies power, governments, and how groups make decisions.",
          c: [
            {
              name: "Political Theory",
              d: "Political theory asks what freedom, justice, and fair government mean.",
            },
            {
              name: "Comparative Politics",
              d: "Comparative politics compares how different countries are governed.",
            },
            {
              name: "International Relations (Foreign Affairs)",
              d: "International relations studies how countries work together, trade, and disagree.",
            },
            {
              name: "Public Policy",
              d: "Public policy studies how governments choose, carry out, and check their plans.",
            },
          ],
        },
        {
          name: "Anthropology",
          d: "Anthropology studies people and their cultures, in the past and today.",
          c: [
            {
              name: "Cultural Anthropology",
              d: "Cultural anthropologists often live with a community to understand its way of life.",
            },
            {
              name: "Archaeology",
              d: "Archaeology studies past people through the things they left behind, such as tools and buildings.",
            },
            {
              name: "Biological Anthropology (Human Evolution)",
              d: "Biological anthropology studies human evolution and how human bodies differ.",
            },
            {
              name: "Linguistic Anthropology",
              d: "Linguistic anthropology studies how language and culture shape each other.",
            },
          ],
        },
        {
          name: "Linguistics (Language Science)",
          d: "Linguistics is the scientific study of language.",
          c: [
            {
              name: "Phonetics & Phonology (Speech Sounds)",
              d: "Phonetics studies the sounds of speech, and phonology studies how a language uses them.",
            },
            {
              name: "Syntax & Semantics (Grammar & Meaning)",
              d: "Syntax studies how words build sentences, and semantics studies what they mean.",
            },
            {
              name: "Computational Linguistics",
              d: "Computational linguistics uses computers to study and process language.",
            },
            {
              name: "Sociolinguistics",
              d: "Sociolinguistics studies how language changes with place, age, and social group.",
            },
          ],
        },
        {
          name: "Geography",
          d: "Geography studies places, people, and the Earth's surface.",
          c: [
            {
              name: "Physical Geography",
              d: "Physical geography studies natural features, such as rivers, mountains, and climate.",
            },
            {
              name: "Human Geography",
              d: "Human geography studies where people live, move, and work, and why.",
            },
            {
              name: "Urban Geography",
              d: "Urban geography studies cities and how they grow.",
            },
            {
              name: "Cartography & Geographic Information Systems (Maps & GIS)",
              d: "Cartography is the making of maps, and a geographic information system joins maps with data, for example to plan roads.",
            },
          ],
        },
        {
          name: "Law",
          d: "Law is the system of rules that a society makes and enforces.",
          c: [
            {
              name: "Constitutional Law",
              d: "Constitutional law covers the basic rules of a state and the limits of its power.",
            },
            {
              name: "Criminal Law",
              d: "Criminal law says which acts are crimes and how they can be punished.",
            },
            {
              name: "Private Law (Civil Law)",
              d: "Private law covers matters between people or companies, such as contracts and property.",
            },
            {
              name: "International Law",
              d: "International law is the set of rules that countries agree to follow with each other.",
            },
            {
              name: "Human Rights Law",
              d: "Human rights law protects the basic rights that belong to every person.",
            },
          ],
        },
        {
          name: "Education",
          d: "Education studies how people learn and how to teach them well.",
          c: [
            {
              name: "Learning Theory",
              d: "Learning theories explain how people learn.",
              c: [
                {
                  name: "Behaviorism",
                  d: "Behaviorism explains learning through actions and their results, such as rewards.",
                },
                {
                  name: "Cognitivism",
                  d: "Cognitivism explains learning through what happens in the mind, such as attention and memory.",
                },
                {
                  name: "Constructivism",
                  d: "In constructivism, learners build new knowledge on what they already know.",
                },
                {
                  name: "Humanistic Learning Theory (Humanism)",
                  d: "Humanism puts the whole person at the center: feelings, interests, and free choice.",
                },
                {
                  name: "Social Learning Theory",
                  d: "This theory says that people learn by watching and copying others.",
                },
                {
                  name: "Connectivism",
                  d: "Connectivism says that learning means making connections between people, ideas, and digital sources.",
                  c: [
                    {
                      name: "Connective Knowledge",
                      d: "This is knowledge that is spread over a network and not held by one person.",
                    },
                    {
                      name: "Personal Learning Networks",
                      d: "These are the people, websites, and groups that someone learns from.",
                    },
                    {
                      name: "Connectivist Massive Open Online Courses (cMOOCs)",
                      d: "A cMOOC is a free online course in which the learners connect, share, and create much of the content.",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: "Communication Studies",
          d: "Communication studies looks at how people share messages and how messages affect us.",
          c: [
            {
              name: "Interpersonal Communication",
              d: "This field studies how people talk, listen, and use body language with each other.",
            },
            {
              name: "Public Speaking & Rhetoric",
              d: "Rhetoric is the art of using words well to explain or persuade.",
            },
            {
              name: "Mass Communication & Digital Media",
              d: "This field studies how messages reach many people through TV, news sites, and social media.",
            },
            {
              name: "Intercultural Communication",
              d: "This field studies how people from different cultures understand or misunderstand each other.",
            },
          ],
        },
      ],
    },
    {
      name: "Humanities",
      d: "The humanities study human ideas, art, language, and history.",
      c: [
        {
          name: "Philosophy",
          d: "Philosophy asks the biggest questions, such as what is real, what is right, and how we know.",
          c: [
            {
              name: "Metaphysics",
              d: "Metaphysics asks what exists and what things really are.",
              c: [
                {
                  name: "Personal Identity",
                  d: "This topic asks what makes you the same person today as you were as a baby.",
                },
              ],
            },
            {
              name: "Epistemology (Theory of Knowledge)",
              d: "Epistemology asks what knowledge is and how we can know something.",
            },
            {
              name: "Ethics",
              d: "Ethics asks what is right and wrong and how we should live.",
            },
            {
              name: "Aesthetics (Philosophy of Art)",
              d: "Aesthetics asks what beauty and art are.",
            },
            {
              name: "Philosophy of Mind",
              d: "This field asks what thoughts and feelings are and how the mind is related to the brain.",
            },
            {
              name: "Philosophy of Science",
              d: "This field asks how science works and when we can trust a theory.",
            },
            {
              name: "Philosophy of Nature",
              d: "This field asks what nature is and whether people are a part of it.",
            },
          ],
        },
        {
          name: "History",
          d: "History studies the past through sources such as letters, buildings, and records.",
          c: [
            {
              name: "Ancient History",
              d: "Ancient history covers the first civilizations, from the beginning of writing to about the year 500.",
            },
            {
              name: "Medieval History (Middle Ages)",
              d: "Medieval history covers the time from about 500 to 1500, especially in Europe.",
            },
            {
              name: "Modern History",
              d: "Modern history covers the time from about 1500 until today.",
            },
            {
              name: "History of Science",
              d: "The history of science shows how people found, tested, and changed scientific ideas.",
            },
          ],
        },
        {
          name: "Literature & Literary Studies",
          d: "Literary studies look at stories, poems, and plays and ask how they work and what they mean.",
          c: [
            {
              name: "Poetry",
              d: "Poetry uses sound, rhythm, and images to say a lot in few words.",
            },
            {
              name: "Fiction (Novels & Short Stories)",
              d: "These are invented stories that let us see the world through other people's eyes.",
            },
            {
              name: "Drama",
              d: "Drama is literature written to be performed by actors.",
            },
            {
              name: "Literary Criticism",
              d: "Literary criticism studies how a text works and what it can mean.",
            },
            {
              name: "World Literature",
              d: "World literature compares works from many languages and cultures.",
            },
          ],
        },
        {
          name: "Religious Studies & Theology",
          d: "Religious studies look at religions from the outside, and theology thinks about a faith from the inside.",
          c: [
            {
              name: "World Religions",
              d: "This topic compares the beliefs and practices of religions around the world.",
            },
            {
              name: "Sacred Texts (Holy Books)",
              d: "Many religions have holy writings, and scholars study their language, history, and meaning.",
            },
            {
              name: "History of Religions",
              d: "This topic studies how religions began, spread, and changed.",
            },
            {
              name: "Philosophy of Religion",
              d: "This topic asks questions about God, faith, and the meaning of life with careful reasoning.",
            },
          ],
        },
        {
          name: "Art History & Visual Arts",
          d: "This field studies and makes art that we see, such as paintings, sculptures, and photographs.",
          c: [
            {
              name: "Drawing & Painting",
              d: "These arts use lines, colors, light, and shadow on a flat surface.",
            },
            {
              name: "Sculpture",
              d: "Sculpture is art in three dimensions, made from materials such as stone, clay, or metal.",
            },
            {
              name: "Photography",
              d: "Photography makes pictures with light.",
            },
            {
              name: "Art Movements",
              d: "An art movement is a group of artists with a shared style or idea, such as Impressionism.",
            },
            {
              name: "Museum Studies & Art Conservation",
              d: "Museums collect and explain works of art, and conservators protect and repair them.",
            },
          ],
        },
        {
          name: "Music & Musicology",
          d: "Music is the art of sound, and musicology is the study of music.",
          c: [
            {
              name: "Music Theory",
              d: "Music theory explains rhythm, melody, harmony, and how a piece of music is built.",
            },
            {
              name: "Composition",
              d: "Composition is the art of creating new music.",
            },
            {
              name: "History of Music",
              d: "This topic follows how music and instruments changed over time.",
            },
            {
              name: "Ethnomusicology (World Music)",
              d: "Ethnomusicology studies the music of different cultures and its place in daily life.",
            },
          ],
        },
        {
          name: "Performing Arts",
          d: "Performing arts are shown live or on film by people such as actors and dancers.",
          c: [
            {
              name: "Theater",
              d: "In theater, actors tell a story live in front of an audience.",
            },
            {
              name: "Dance",
              d: "Dance uses the movement of the body to express ideas and feelings.",
            },
            {
              name: "Opera & Musical Theater",
              d: "These shows tell a story with singing, music, and acting.",
            },
            {
              name: "Film (Movies)",
              d: "Film tells stories with moving pictures, sound, and editing.",
            },
          ],
        },
        {
          name: "Digital Humanities",
          d: "Digital humanities use computers to study history, language, and art.",
          c: [
            {
              name: "Digital Archives",
              d: "Digital archives put old books, letters, and pictures online, so that everyone can study them.",
            },
            {
              name: "Computational Text Analysis (Text Mining)",
              d: "Computers can search thousands of texts and find patterns that one reader would miss.",
            },
            {
              name: "Historical Geographic Information Systems (Digital Historical Maps)",
              d: "These digital maps show how places, trade, or people changed over time.",
            },
            {
              name: "Virtual Heritage (3D Models of Historical Places)",
              d: "Scientists scan or rebuild old places on a computer, so that people can visit them on a screen.",
            },
          ],
        },
      ],
    },
    {
      name: "Professions & Interdisciplinary Fields",
      d: "This branch holds practical professions and fields that join several sciences.",
      c: [
        {
          name: "Business & Management",
          d: "This field studies how to start, lead, and run organizations.",
          c: [
            {
              name: "Finance",
              d: "Finance studies how to get, use, and plan money.",
            },
            {
              name: "Marketing",
              d: "Marketing finds out what people need and tells them about a product.",
            },
            {
              name: "Operations Management",
              d: "Operations management plans the daily work that turns materials and time into products or services.",
            },
            {
              name: "Strategic Management (Business Strategy)",
              d: "Strategic management makes long-term plans for reaching the goals of an organization.",
              c: [
                {
                  name: "Modular Organizations",
                  d: "A modular organization is made of small, independent teams that can be changed or combined.",
                },
              ],
            },
          ],
        },
        {
          name: "Design",
          d: "Design plans how things look, work, and feel for the people who use them.",
          c: [
            {
              name: "Architecture",
              d: "Architecture designs buildings that are safe, useful, and beautiful.",
              c: [
                {
                  name: "Landscape Architecture (Garden & Park Design)",
                  d: "Landscape architecture designs parks, gardens, and other outdoor places.",
                },
                {
                  name: "Urban Planning (City Planning)",
                  d: "Urban planning decides how a city grows: its homes, streets, parks, and public transportation.",
                },
              ],
            },
            {
              name: "Graphic Design",
              d: "Graphic design uses letters, pictures, and colors to give a clear message.",
            },
            {
              name: "Industrial Design (Product Design)",
              d: "Industrial design plans products that are made in large numbers, such as chairs and phones.",
            },
            {
              name: "User Experience & User Interface Design (UX/UI)",
              d: "User experience is how easy and pleasant a product is, and the user interface is what we see and touch.",
            },
            {
              name: "Interior Design",
              d: "Interior design makes the inside of a building useful, safe, and pleasant.",
              c: [
                {
                  name: "Space Planning & Layout",
                  d: "Space planning decides where walls, furniture, and walking paths go.",
                },
                {
                  name: "Lighting Design",
                  d: "Lighting design chooses lamps and daylight to help people see well and feel good.",
                },
                {
                  name: "Color Theory & Material Selection",
                  d: "Color theory explains how colors work together, and the right materials make a room last.",
                },
                {
                  name: "Furniture Design & Ergonomics",
                  d: "Ergonomics makes things fit the human body, such as a chair that is good for your back.",
                },
                {
                  name: "Sustainable & Biophilic Design",
                  d: "This design saves energy and materials and brings nature into the room, for example with plants and daylight.",
                },
                {
                  name: "Architectural Detailing",
                  d: "Architectural details are the small parts of a building, such as door frames, stairs, and edges.",
                },
              ],
            },
            {
              name: "Fashion Design",
              d: "Fashion design creates clothes, shoes, and accessories.",
            },
            {
              name: "Motion & Experience Design",
              d: "This field designs moving graphics and whole experiences, such as an exhibition or an event.",
            },
          ],
        },
        {
          name: "Culinary Arts & Gastronomy (Cooking)",
          d: "Culinary arts are the skills of cooking, and gastronomy studies food and culture.",
          c: [
            {
              name: "Baking & Pastry Arts",
              d: "This craft makes bread, cakes, and desserts.",
              c: [
                {
                  name: "Bread & Fermentation Science (Bread Baking)",
                  d: "Yeast eats sugar in the dough and makes gas, and the gas makes the bread rise.",
                },
                {
                  name: "Pastry & Confectionery (Desserts & Sweets)",
                  d: "Pastry is made from flour and fat, and confectionery means sweets and candy.",
                },
                {
                  name: "Cake Design & Decoration",
                  d: "This craft shapes and decorates cakes.",
                },
                {
                  name: "Gluten-Free & Alternative Baking",
                  d: "This kind of baking replaces wheat or other ingredients for people who cannot or do not eat them.",
                },
                {
                  name: "Chocolate & Sugar Work",
                  d: "This craft melts, cools, and shapes chocolate and sugar at exact temperatures.",
                },
              ],
            },
            {
              name: "Culinary Techniques",
              d: "These are the basic methods of professional cooking.",
              c: [
                {
                  name: "Classical & Modern Cooking Methods",
                  d: "Cooks use heat in different ways, such as boiling, roasting, and slow cooking in a water bath.",
                },
                {
                  name: "Knife Skills & Mise en Place",
                  d: 'Mise en place is French for "everything in its place": cut and measure everything before you cook.',
                },
                {
                  name: "Sauces & Stocks",
                  d: "A stock is a tasty liquid made by slowly cooking bones or vegetables, and many sauces begin with it.",
                },
                {
                  name: "Molecular Gastronomy",
                  d: "Molecular gastronomy uses physics and chemistry to understand cooking and create new textures.",
                },
              ],
            },
            {
              name: "World Cuisines & Food Culture",
              d: "This topic studies what people eat in different places and why.",
            },
            {
              name: "Nutrition & Dietetics",
              d: "This field helps cooks to plan meals that are balanced and healthy.",
            },
            {
              name: "Food Pairing & Flavor Chemistry",
              d: "This field studies which foods and drinks taste good together and why.",
            },
            {
              name: "Restaurant Management & Hospitality",
              d: "This work runs a restaurant and makes guests feel welcome.",
            },
          ],
        },
        {
          name: "Journalism & Media (News)",
          d: "Journalism finds out what is true and important and tells the public.",
          c: [
            {
              name: "Reporting & Interviewing",
              d: "Reporters go to places, ask questions, and write down what happened.",
            },
            {
              name: "Fact-Checking",
              d: "Fact-checkers compare each claim with trusted sources before it is published.",
            },
            {
              name: "Photojournalism & Video Journalism",
              d: "This kind of journalism tells the news with pictures and film.",
            },
            {
              name: "Data Journalism",
              d: "Data journalism finds stories in numbers and shows them in clear charts.",
            },
            {
              name: "Media Ethics",
              d: "Media ethics asks how to report honestly and fairly and how to protect people.",
            },
          ],
        },
        {
          name: "Military Science",
          d: "Military science studies armed forces, defense, and the causes and results of wars.",
          c: [
            {
              name: "Military Strategy & Tactics",
              d: "Strategy is the plan for the whole war, and tactics are the plans for a single battle.",
            },
            {
              name: "Military Logistics",
              d: "Military logistics moves people, food, fuel, and equipment to the right place in time.",
            },
            {
              name: "Military History",
              d: "Military history studies past wars and how they changed societies.",
            },
            {
              name: "Peacekeeping & International Humanitarian Law (Laws of War)",
              d: "Peacekeepers help to end fighting, and this law protects civilians, the wounded, and prisoners in a war.",
            },
          ],
        },
        {
          name: "Skilled Trades & Vocational Arts",
          d: "Skilled trades are jobs that need practical training, and people build and repair things in them.",
          c: [
            {
              name: "Plumbing",
              d: "Plumbers install and repair the pipes for water, waste, and sometimes gas.",
              c: [
                {
                  name: "Pipe Systems & Materials",
                  d: "Pipes can be copper, plastic, or steel, and each material fits a different use.",
                },
                {
                  name: "Water Supply & Distribution",
                  d: "This system brings clean water under pressure to every tap.",
                },
                {
                  name: "Drainage, Waste & Vent Systems",
                  d: "These pipes carry wastewater away, and vent pipes let air in so that it flows well.",
                },
                {
                  name: "Fixture Installation & Repair",
                  d: "Fixtures are the parts that we use, such as sinks, toilets, and showers.",
                },
                {
                  name: "Gas Piping & Safety",
                  d: "Gas pipes must be fully tight, so in many places only trained professionals may work on them.",
                },
                {
                  name: "Heating Systems (Boilers & Radiant Heating)",
                  d: "A boiler heats water, and radiant heating warms a room through the floor, walls, or radiators.",
                },
                {
                  name: "Plumbing Codes, Permits & Inspections",
                  d: "Building codes are safety rules, and an inspector checks that the work follows them.",
                },
              ],
            },
            {
              name: "Welding",
              d: "Welding joins pieces of metal, usually by melting them together.",
              c: [
                {
                  name: "Gas Metal Arc Welding (MIG Welding)",
                  d: "MIG welding feeds a metal wire through a gun while a gas protects the hot metal.",
                },
                {
                  name: "Gas Tungsten Arc Welding (TIG Welding)",
                  d: "TIG welding uses a tungsten electrode that does not melt, and it makes very clean, exact joints.",
                },
                {
                  name: "Shielded Metal Arc Welding (Stick Welding)",
                  d: "Stick welding uses a coated metal rod that melts into the joint, and it also works outdoors.",
                },
                {
                  name: "Flux-Cored Arc Welding (FCAW)",
                  d: "This method uses a hollow wire filled with a powder that protects the hot metal.",
                },
                {
                  name: "Welding Metallurgy & Joint Design",
                  d: "Metallurgy studies metals, and joint design chooses how two pieces should meet.",
                },
                {
                  name: "Welding Safety & Personal Protective Equipment (PPE)",
                  d: "Protective equipment, such as a helmet and gloves, protects from light, heat, and smoke.",
                },
                {
                  name: "Weld Inspection & Quality Control",
                  d: "Inspectors look for cracks and holes in a weld, for example with X-rays or ultrasound.",
                },
              ],
            },
            {
              name: "Electrical Work & Wiring",
              d: "Electricians install and repair the wires, switches, and panels in buildings.",
              c: [
                {
                  name: "Electrical Theory & Fundamentals",
                  d: "The basics are voltage (the push), current (the flow), and resistance (what slows the flow).",
                },
                {
                  name: "Wiring Methods & Cable Types",
                  d: "Different places need different cables, for example for wet rooms or strong currents.",
                },
                {
                  name: "Electrical Panels, Circuit Breakers & Load Calculations",
                  d: "A breaker cuts the power when the current is too high, and load calculation shows how much a circuit can carry.",
                },
                {
                  name: "Residential Wiring",
                  d: "Residential wiring is the electrical system of a home.",
                },
                {
                  name: "Commercial & Industrial Wiring",
                  d: "These systems power shops, offices, and factories, and they often carry much stronger currents.",
                },
                {
                  name: "Conduit Installation & Raceway Systems",
                  d: "A conduit is a tube that protects electrical wires.",
                },
                {
                  name: "Low-Voltage & Smart Home Systems",
                  d: "These systems use little power, such as doorbells, alarms, and network cables.",
                },
                {
                  name: "National Electrical Code (NEC) & Safety Standards",
                  d: "The National Electrical Code is a set of rules for safe wiring in the United States.",
                },
              ],
            },
            {
              name: "Heating, Ventilation, Air Conditioning & Refrigeration (HVACR)",
              d: "These systems keep the air in a building comfortable and keep food and medicine cold.",
            },
            {
              name: "Carpentry & Joinery (Woodworking)",
              d: "Carpenters build with wood, and joinery connects wooden parts exactly.",
            },
            {
              name: "Masonry & Concrete Work (Bricklaying)",
              d: "Masons build with brick, stone, and concrete.",
            },
          ],
        },
        {
          name: "Data Science",
          d: "Data science finds useful answers in data with statistics, programming, and clear thinking.",
          c: [
            {
              name: "Data Engineering",
              d: "Data engineering builds the systems that collect, clean, and store data.",
              c: [
                {
                  name: "Data Pipelines & Extract, Transform, Load (ETL)",
                  d: "A data pipeline takes data out of its source, cleans it, and puts it where it is needed.",
                },
                {
                  name: "Data Lakes & Warehouses",
                  d: "A data lake keeps raw data of every kind, and a warehouse keeps data that is already in order.",
                },
                {
                  name: "Stream Processing",
                  d: "Stream processing works on data as it arrives, for example from sensors.",
                },
                {
                  name: "Data Quality & Governance",
                  d: "This work keeps data correct and safe and decides who may use it.",
                },
              ],
            },
            {
              name: "Statistical Analysis",
              d: "Statistical analysis uses mathematics to find out what data really shows.",
              c: [
                {
                  name: "Descriptive Statistics",
                  d: "Descriptive statistics sums up data with numbers such as the average.",
                },
                {
                  name: "Inferential Statistics",
                  d: "Inferential statistics uses a small sample to draw careful conclusions about a large group.",
                },
                {
                  name: "Bayesian Analysis",
                  d: "Bayesian analysis starts with a belief and updates it when new data arrives.",
                },
                {
                  name: "Experimental Design & A/B Testing",
                  d: "An A/B test shows two versions to different groups and compares the results.",
                },
              ],
            },
            {
              name: "Machine Learning & Modeling",
              d: "Data scientists train models that learn from data and make predictions.",
              c: [
                {
                  name: "Feature Engineering",
                  d: "Feature engineering chooses and prepares the facts that a model learns from.",
                },
                {
                  name: "Supervised & Unsupervised Learning",
                  d: "Supervised learning uses data with known answers, and unsupervised learning looks for patterns without them.",
                },
                {
                  name: "Model Evaluation & Selection",
                  d: "This step tests models on new data and chooses the one that works best.",
                },
                {
                  name: "Machine Learning Operations (MLOps) & Model Deployment",
                  d: "MLOps puts a model into daily use and checks that it still works well.",
                },
              ],
            },
            {
              name: "Data Visualization (Charts & Graphs)",
              d: "Data visualization turns numbers into pictures that are easy to understand.",
              c: [
                {
                  name: "Exploratory Data Analysis",
                  d: "This is the first look at data, with simple charts, to find patterns and mistakes.",
                },
                {
                  name: "Dashboard Design",
                  d: "A dashboard shows the most important numbers on one screen.",
                },
                {
                  name: "Storytelling with Data",
                  d: "Data storytelling explains what the numbers mean and why they matter.",
                  c: [
                    {
                      name: "Narrative Structure & Flow",
                      d: "A good data story has a beginning, a middle, and an end.",
                    },
                    {
                      name: "Choosing the Right Chart",
                      d: "Use a line chart for change over time and a bar chart for comparing groups.",
                    },
                    {
                      name: "Visual Hierarchy & Design Principles",
                      d: "Size, color, and position show the reader what to look at first.",
                    },
                    {
                      name: "Audience & Context Framing",
                      d: "The same numbers need different words for experts and for beginners.",
                    },
                    {
                      name: "Annotation & Highlighting Insights",
                      d: "A short note or a strong color points to the most important part of a chart.",
                    },
                    {
                      name: "Presentation & Communication Skills",
                      d: "Clear speaking helps other people understand and use the results.",
                    },
                  ],
                },
              ],
            },
            {
              name: "Big Data Technologies",
              d: "These tools work with data that is too large for one computer.",
              c: [
                {
                  name: "Apache Hadoop & MapReduce",
                  d: "MapReduce splits a big task over many computers and then joins the results, and Hadoop is free software for this.",
                },
                {
                  name: "Apache Spark",
                  d: "Spark is free software that processes big data quickly by keeping it in memory.",
                },
                {
                  name: "Apache Kafka & Event Streaming",
                  d: "Kafka is free software that moves a constant flow of messages between programs.",
                },
                {
                  name: "Cloud Data Platforms",
                  d: "Cloud platforms rent storage and computing power over the internet.",
                },
                {
                  name: "Distributed File Systems (HDFS)",
                  d: "These systems store one huge file in pieces on many computers, with extra copies for safety.",
                },
                {
                  name: "Large-Scale NoSQL Databases (Cassandra & HBase)",
                  d: "These databases spread data over many computers, so they can handle very many users.",
                },
              ],
            },
            {
              name: "Ethics & Fairness in Data Science",
              d: "This topic asks how to use data honestly, protect privacy, and avoid unfair results.",
            },
          ],
        },
        {
          name: "Bioinformatics",
          d: "Bioinformatics uses computers to study biological data, such as DNA.",
          c: [
            {
              name: "Sequence Analysis",
              d: "Sequence analysis compares the order of letters in DNA, RNA, or proteins.",
              c: [
                {
                  name: "DNA & RNA Sequence Alignment",
                  d: "Alignment places sequences side by side to show where they match and where they differ.",
                },
                {
                  name: "Genome Assembly",
                  d: "Genome assembly puts many short pieces of DNA back into the right order, like a puzzle.",
                },
                {
                  name: "Variant Calling & Single-Nucleotide Polymorphism (SNP) Analysis",
                  d: "This step finds small differences in DNA, and an SNP is a change of a single letter.",
                },
                {
                  name: "Phylogenetics & Evolution (Tree of Life)",
                  d: "Phylogenetics builds family trees of species by comparing their DNA.",
                },
              ],
            },
            {
              name: "Structural Bioinformatics",
              d: "This field studies the 3D shapes of the molecules of life.",
              c: [
                {
                  name: "Protein Structure Prediction (Protein Folding)",
                  d: "Computers predict the 3D shape of a protein from its chain of building blocks.",
                },
                {
                  name: "Molecular Docking",
                  d: "Docking tests on a computer how a small molecule fits into a protein, like a key in a lock.",
                },
                {
                  name: "Molecular Dynamics Simulation",
                  d: "This simulation shows how atoms and molecules move over time.",
                },
              ],
            },
            {
              name: "Functional Genomics",
              d: "Functional genomics studies what genes do and when they are active.",
              c: [
                {
                  name: "Transcriptomics & RNA Sequencing (RNA-Seq)",
                  d: "This method measures RNA to see which genes are switched on.",
                },
                {
                  name: "Proteomics",
                  d: "Proteomics studies all the proteins in a cell or tissue.",
                },
                {
                  name: "Metabolomics",
                  d: "Metabolomics studies the small molecules that a living thing makes and uses.",
                },
                {
                  name: "Epigenomics",
                  d: "Epigenomics studies chemical marks on DNA that turn genes up or down without changing the letters.",
                },
              ],
            },
            {
              name: "Computational Drug Discovery",
              d: "This field uses computers to look for new medicines.",
              c: [
                {
                  name: "Virtual Screening",
                  d: "A computer checks a very large number of molecules and picks the best ones for real tests.",
                },
                {
                  name: "Quantitative Structure-Activity Relationship (QSAR) Modeling",
                  d: "This method predicts how strongly a molecule will act by comparing its structure with known molecules.",
                },
                {
                  name: "Drug Target Identification",
                  d: "This step finds the protein or gene that a new medicine should act on.",
                },
              ],
            },
            {
              name: "Biological Databases & Ontologies",
              d: "These collections store biological data and give every term one clear meaning.",
            },
            {
              name: "Single-Cell Analysis",
              d: "This method studies cells one by one, because neighbors can be very different.",
            },
            {
              name: "Systems Biology",
              d: "Systems biology studies how genes, proteins, and cells work together as a whole.",
            },
          ],
        },
        {
          name: "Cognitive Science (Science of the Mind)",
          d: "Cognitive science joins psychology, neuroscience, language, philosophy, and AI to study the mind.",
          c: [
            {
              name: "Philosophy of Mind",
              d: "Philosophers ask what a mind is and whether a machine could have one.",
              c: [
                {
                  name: "Modularity of Mind",
                  d: "This idea says that the mind has separate parts for different jobs, such as seeing faces or language.",
                },
              ],
            },
            {
              name: "Artificial Intelligence & Cognition",
              d: "This field compares human thinking with artificial intelligence.",
              c: [
                {
                  name: "Cognitive Architectures",
                  d: "A cognitive architecture is a plan for a whole mind, written as a computer program.",
                },
                {
                  name: "Computational Models of Mind",
                  d: "These models copy one part of thinking on a computer to test an idea about it.",
                },
                {
                  name: "Memory & Learning Models",
                  d: "These models explain how we store, forget, and use what we learn.",
                },
                {
                  name: "Attention & Perception",
                  d: "Attention chooses what we notice, and perception turns signals from the senses into meaning.",
                },
                {
                  name: "Language & Thought",
                  d: "This topic asks how the language we speak is connected with how we think.",
                },
                {
                  name: "Human-AI Interaction",
                  d: "This field studies how people use AI and when they trust it too much or too little.",
                },
              ],
            },
            {
              name: "Neuroscience (Brain Science)",
              d: "In cognitive science, neuroscience shows how the brain makes thinking possible.",
              c: [
                {
                  name: "Cellular & Molecular Neuroscience",
                  d: "This field studies single nerve cells and the molecules they use to send signals.",
                },
                {
                  name: "Systems Neuroscience",
                  d: "This field studies groups of nerve cells that do one job together, such as seeing.",
                },
                {
                  name: "Cognitive Neuroscience",
                  d: "This field links memory, language, and decisions to activity in the brain.",
                },
                {
                  name: "Computational Neuroscience",
                  d: "This field uses mathematics and computer models to understand the brain.",
                },
                {
                  name: "Neuroimaging (Brain Scans)",
                  d: "fMRI shows blood flow in the active brain, and EEG measures its electrical signals on the head.",
                },
                {
                  name: "Neurological Disorders (Brain & Nerve Diseases)",
                  d: "These are diseases of the brain and nerves, such as epilepsy and Parkinson's disease.",
                },
              ],
            },
            {
              name: "Linguistics (Language Science)",
              d: "Linguistics shows cognitive science how people learn, understand, and produce language.",
            },
          ],
        },
      ],
    },
  ],
};

// "Nature" sits above "Human Knowledge" as the tree's true root: human
// knowledge is part of, and about, nature. Both rows are open by default.
// Every path in the site therefore starts "Nature/Human Knowledge/…".
export const DATA: KnowledgeNode = {
  name: "Nature",
  d: "Nature is everything that exists, from the smallest particles to the whole universe, and people are a part of it.",
  o: true,
  c: [HUMAN_KNOWLEDGE],
};

/** Rows that start open, and that "Collapse" keeps open. */
export const DEFAULT_OPEN_PATHS: readonly string[] = [
  "Nature",
  "Nature/Human Knowledge",
];

/**
 * Upgrades a path written before "Nature" became the root
 * ("Human Knowledge/…") to the current shape ("Nature/Human Knowledge/…"),
 * so old `?focus=` links keep working. Other paths pass through unchanged.
 */
export function normalizeSystemPath(path: string): string {
  return path === "Human Knowledge" || path.startsWith("Human Knowledge/")
    ? `Nature/${path}`
    : path;
}

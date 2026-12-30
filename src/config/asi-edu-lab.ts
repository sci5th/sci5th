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
    date: "2026-12-30",
    title: "Two Physicists, One Team",
    summary: [
      "How do a theoretical physicist and a mathematical physicist work together? The story of the black hole shows it: one looks for the idea, the other looks for the proof.",
    ],
    steps: [
      "Two jobs. A theoretical physicist looks for an idea that explains nature. A mathematical physicist looks for the proof: steps of logic that leave no doubt.",
      "1915, the idea. Einstein says that mass bends space and time. We feel this bending as gravity.",
      "1916, a strange answer. Karl Schwarzschild solves Einstein’s equations. The answer allows a strange place: when enough mass is pressed into a small enough ball, even light cannot leave.",
      "How small? Press all of Earth into a ball less than 2 centimeters wide, about the size of a marble, and it becomes a black hole.",
      "1939, is it real? Even Einstein does not think so. In a paper, he argues that such an object cannot exist in nature.",
      "1965, the proof. Roger Penrose shows with math that when a huge star collapses, a black hole can really form. In 2020, he received a Nobel Prize for this work.",
      "1970, the team. Stephen Hawking, a theoretical physicist, and Roger Penrose, a mathematical physicist, write a paper together. If Einstein’s theory is correct, their math leads back to the start of the universe.",
      "2019, the picture. Eight radio telescopes in different parts of the world work together as one. The first picture of a black hole fits Einstein’s theory.",
      "Who is the boss, and who is the assistant? Nobody. Sometimes the idea comes first, sometimes the math. They need each other.",
    ],
    closing: "Theory gives the idea. Math gives the proof. Better together!",
    slides: [
      {
        src: "/AsiEduLab-2026-12-30-physics-team-1.webp",
        alt: "#PhysicsTeam, 30 December 2026. Two Physicists, One Team. A theoretical and a mathematical physicist, with a black hole as the example. Six cards, each in its own color: 1. Pink, 1915, theory. A young man in a yellow sweater points at a blue grid that bends under a golden ball. An idea: Einstein says that mass bends space. 2. Green, 1916, math. A young woman in a coral red sweater points at a board with r = 2GM/c² and a small black hole. A strange answer: the math allows a black hole. 3. Violet, 1939, theory. A question mark in front of a black hole. Is it real? Even Einstein does not think so. 4. Yellow, 1965, math. Lines of light curve into a black ball, next to pages with a check mark. The proof: Penrose shows that it can really form. 5. Blue, 1970, team. The two physicists touch hands under a black hole. Side by side: Hawking and Penrose write one paper. 6. Peach, 2019, picture. Eight radio telescopes under a frame with a glowing ring. Now we see it: the first picture fits the theory. Theory gives the idea. Math gives the proof.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-30-physics-team-reel.mp4",
      poster: "/AsiEduLab-2026-12-30-physics-team-reel-poster.webp",
      label:
        "3D animation in soft evening colors with calm music, 120 seconds: a young man in a yellow sweater and a young woman in a coral red sweater stand under a black hole. Threads of small colored dots move far behind them. He finds an idea, shown as a light bulb. She builds a proof, shown as a chain of blocks with a check mark. A golden ball falls onto a grid and bends it, and a small planet circles around it. On a board, the equation r = 2GM/c² turns into a black hole that swallows light. Arrows press Earth to the size of a marble, and it becomes a black hole. A question mark over a black hole turns into a cross, and the man shakes his head. A huge star collapses into a black ball, and three pages with the proof get a check mark. The two physicists touch hands, and above them the galaxies move back to one bright point and spread out again. Eight radio telescopes make the first picture of a black hole, and it fits the picture from the theory. On a seesaw, a crown moves from him to her and then flies away. The light bulb and the symbol pi become one, with the words: Better Together. Theory gives the idea. Math gives the proof.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-30",
    title: "Profession: Theoretical Physicist",
    summary: [
      "Who explores the universe with ideas? A theoretical physicist builds models of nature and predicts what experiments should show.",
    ],
    steps: [
      "Tools. A pencil, a board, a computer, and imagination.",
      "Ask “what if?” At 16, Einstein asked: what if I chase a ray of light? Later, this question helped him on the way to his theory of relativity.",
      "Build a model. A model is a small world made of math. It shows only the most important parts of the real world.",
      "Predict. The model gives a prediction: what should we see?",
      "Compare. An experiment checks the prediction. Then he knows more.",
      "Try again. Most new ideas are wrong. That is normal. One can be great.",
      "Ask why. AI finds patterns in big data. He asks: why is the pattern there?",
      "The map of the field. Relativity is about big, fast, and heavy things. Quantum theory is about very small things. Statistical physics is about many things together, such as the particles in a gas.",
      "Two kinds of physicist. A mathematical physicist proves. A theoretical physicist explains and predicts. They are a team, and some people do both.",
      "The path. Math, physics, and coding at school, then university. Often a PhD comes next: a few years of your own research.",
      "Try it. Imagine that the Sun goes dark now. When do we see it? After about 8 minutes, because light needs time to travel from the Sun to Earth.",
    ],
    closing: "Ask big questions. Check every answer. Could this be you?",
    slides: [
      {
        src: "/AsiEduLab-2026-12-30-profession-theoretical-physicist-1.webp",
        alt: "#TheoreticalPhysics, 30 December 2026. What does a theoretical physicist do? Six pictures: 1. A young man rides on a wave of light. Ask “what if?” What if I ride on light? 2. A glass cube with a small sun, planets, and a bent grid. Build a model: a small world made of math. 3. He holds a card with a drawing of an orbit. Predict: what should we see? 4. A woman looks through a telescope next to a card with a check mark. Compare: does the experiment agree? 5. He throws paper balls into a basket. Try again: most new ideas are wrong. 6. Points of light form a spiral with a question mark. Ask why: AI finds a pattern. He asks why. Math, physics, and coding at school, then university. Often a PhD comes next. Ask big questions!",
        width: 1080,
        height: 1350,
      },
      {
        src: "/AsiEduLab-2026-12-30-profession-theoretical-physicist-2.webp",
        alt: "#TheoreticalPhysics, 30 December 2026. The map of theoretical physics: three big theories, many fields of work. Theoretical physics: ideas that explain nature. The profession: theoretical physicist. First branch: relativity (space, time, gravity), then cosmology (the whole universe) and black holes (extreme gravity). Second branch: quantum theory (atoms and light), then particle physics (smallest parts) and quantum computers (new machines). Third branch: statistical physics (many particles), then materials (solids and liquids) and complex systems (weather, life, crowds). No tested theory joins gravity and quantum theory yet. This is one of the biggest open questions.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-30-profession-theoretical-physicist-reel.mp4",
      poster:
        "/AsiEduLab-2026-12-30-profession-theoretical-physicist-reel-poster.webp",
      label:
        "3D animation in sunrise colors with calm music, 121 seconds: a young man in a blue sweater stands between a planet, an atom, a galaxy, and a black hole. A pencil, a board with E = mc², a laptop, and a light bulb appear. A boy rides on a golden wave of light. The physicist builds a small solar system in a glass cube. He sends a card with his prediction to a woman with a telescope, and it comes back with a check mark. He throws paper balls into a basket, and one of them becomes a star. A robot scans thousands of points until they form a spiral, and he points at the question mark in the middle. A map shows relativity, quantum theory, and statistical physics. A mathematical physicist builds a chain of blocks, and he shows a small solar system. Then they touch hands. A light climbs four steps: a book, a laptop, a university, and a PhD cap. The Sun goes dark, and its last light reaches Earth after 8 minutes. At the end, he stands next to a girl, with the words: Could this be you? Ask big questions. Check every answer.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-30",
    title: "Theoretical Physics",
    summary: [
      "Can you discover something with only an idea? Theoretical physics explains nature with ideas that we can test.",
    ],
    steps: [
      "Ideas and tests. Experiments measure nature. Theory explains it. They need each other.",
      "Falling things. Does a heavy ball fall faster? Galileo solved it by thinking. Tie a light ball to a heavy ball. If light things fell more slowly, the light ball would hold the heavy ball back. But together they are heavier, so they should fall faster. Both cannot be true.",
      "The test on the Moon. Without air, all things fall equally fast. In 1971, an astronaut dropped a hammer and a feather on the Moon, and they landed together.",
      "Einstein’s elevator. Einstein imagined a falling elevator. Inside, you float and do not feel your weight. This idea led him to a new theory of gravity.",
      "What a theory is. In daily life, a theory is a guess. In science, it is an explanation that passed many tests.",
      "Neptune. The planet Uranus did not move as expected. Something was pulling it. Math said where to look, and in 1846, Neptune was found there.",
      "Waves in space. In 1916, Einstein predicted gravitational waves: tiny ripples in space itself. In 2015, detectors measured them for the first time. They came from two black holes that became one.",
      "Some theories fail. One said that light travels through a hidden material called ether. Experiments said no. Light needs no ether.",
      "Dark matter. Most matter in the universe is invisible. We notice it because its gravity pulls on stars and galaxies. What is it? Nobody knows yet.",
    ],
    closing: "Every theory began with a question. What is your “what if”?",
    slides: [
      {
        src: "/AsiEduLab-2026-12-30-theoretical-physics-1.webp",
        alt: "#TheoreticalPhysics, 30 December 2026. What is theoretical physics? It explains nature with ideas that we can test. Six pictures: 1. Colorful gears with a ruler and a star. Ideas and tests: they need each other. 2. An astronaut on the Moon with a hammer and a feather. Falling things: without air, equally fast. 3. A girl floats in an elevator with an apple and a pencil. Einstein’s elevator: if it falls, you float. 4. The Sun, Uranus, and Neptune on their orbits. Neptune: math said where to look. 5. Two black holes make waves in a blue grid. Waves in space: an idea in 1916, found in 2015. 6. A galaxy inside a violet ball. Dark matter: what is it? Nobody knows yet. In science, a theory is not a guess. It is an explanation that passed many tests.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-30-theoretical-physics-reel.mp4",
      poster: "/AsiEduLab-2026-12-30-theoretical-physics-reel-poster.webp",
      label:
        "3D animation in night sky colors with calm music, 106 seconds: a small galaxy shines inside a light bulb. Three gears turn together: a ruler, a star, and a bulb. A heavy ball and a light ball fall from a tower, first alone and then tied together. On the Moon, an astronaut drops a hammer and a feather, and they land together. A girl, an apple, and a pencil float inside a falling elevator. A cloud with a question mark pops, and a golden light flies through six rings with check marks. Uranus moves in a strange way, a beam of light points to an empty place, and Neptune appears there. Two black holes circle, become one, and send waves through space to Earth. A wave of light moves through a mist called ether, and the mist disappears. A large invisible ball appears around a galaxy, with a question mark. At the end, two teenagers stand next to the light bulb, with the words: What is your “what if”? Every theory began with a question.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-30",
    title: "Profession: Mathematical Physicist",
    summary: [
      "Who turns nature into equations? A mathematical physicist describes nature with exact math and proves that the math is right.",
    ],
    steps: [
      "Look. She looks at nature, for example at a flock of birds, and asks: what is the rule?",
      "Make it simple. A cow becomes a ball! This is a model. It keeps only what matters. The surface of a ball is easy to calculate: A = 4πr². Here r is the radius, the distance from the center to the edge.",
      "Write an equation. T = 2π√(L/g) gives the time of one full swing. L is the length of the swing, and g is the strength of gravity. This rule works well for small swings.",
      "Prove it. A proof is a chain of steps, like dominoes. One gap, and it stops. So she finds the missing step.",
      "Test it. If nature says no, she starts again.",
      "Be patient. Being stuck is normal. Some problems take years.",
      "Use AI, and check. AI can help her search for a proof. But she asks the question, and she checks the answer.",
      "The map of the field. It joins two dreams. In physics, it is a Theory of Everything, one theory for all four forces. In math, it is the Langlands program, which links numbers and shapes. The Theory of Everything is not confirmed yet.",
      "Where it helps. Weather, new materials, space, and quantum computers.",
      "The path. Math, physics, and coding at school, then university. Often a PhD comes next: a few years of your own research.",
      "Try it. Hang a key on a string and let it swing. Then make the string 4 times longer. Each swing now takes 2 times longer. You found a rule of nature!",
    ],
    closing: "Stay curious. It is okay to be wrong. Could this be you?",
    slides: [
      {
        src: "/AsiEduLab-2026-12-30-profession-mathematical-physicist-1.webp",
        alt: "#MathematicalPhysics, 30 December 2026. What does a mathematical physicist do? Six pictures: 1. A flock of birds. Look: what is the rule? 2. A woman next to a round cow. Make it simple: a cow becomes a ball. 3. A board with the equation T = 2π√(L/g). Write an equation, for example for a swing. 4. A chain of colorful dominoes reaches a star. Prove it: step after step, no gaps. 5. A graph with measured points and a check mark. Test it: does nature agree? 6. Many paths of light, one of them golden. Use AI, and check: people ask the question. Math, physics, and coding at school, then university. Often a PhD comes next. It is okay to be wrong!",
        width: 1080,
        height: 1350,
      },
      {
        src: "/AsiEduLab-2026-12-30-profession-mathematical-physicist-2.webp",
        alt: "#MathematicalPhysics, 30 December 2026. The map of mathematical physics. It joins two dreams: one in physics, one in math. Mathematical physics: the field that joins both. The profession: mathematical physicist. First branch: Theory of Everything (candidate: string theory). From it, general relativity (gravity, space, time) leads to cosmology (the universe), and the Grand Unified Theory (joins 3 forces) leads to the Standard Model (known particles). Second branch: Langlands program (“grand unified theory of math”), with number theory (whole numbers) and geometry (shapes, space). A bridge: part of the Langlands program is linked to quantum physics. The Theory of Everything and the Grand Unified Theory are not confirmed yet.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-30-profession-mathematical-physicist-reel.mp4",
      poster:
        "/AsiEduLab-2026-12-30-profession-mathematical-physicist-reel-poster.webp",
      label:
        "3D animation in rose garden colors with calm music, 135 seconds: a woman with glasses stands between math symbols. She watches a flock of birds at sunset. A cow becomes a ball. She writes the equation of a swing on a board. Dominoes fall, stop at a gap, and after the missing step is added, they reach a star. Measured points do not fit a pink curve, and then a new curve fits them. She stands under a knot while the Sun and the Moon pass, and the knot opens into a ring. A robot searches many paths of light, one path becomes golden, and she checks it. A map shows the Theory of Everything and the Langlands program. Four bubbles show weather, a crystal, a planet with a rocket, and a quantum chip. A light travels from a school to a university and to a PhD cap. A key swings on a short string, and then on a string that is 4 times longer. At the end, she stands next to a boy, with the words: Could this be you? Stay curious. It is okay to be wrong.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-30",
    title: "Mathematical Physics",
    summary: [
      "Why does nature follow mathematics? Physics asks: what happens? Math asks: what must be true? Mathematical physics joins them. It explains nature with exact math.",
    ],
    steps: [
      "One equation. A thrown ball draws a curve, and one short equation describes it: h = vt − ½gt². Here h is the height above the start, v is the upward speed at the start, t is the time, and g is the strength of gravity.",
      "One equation for many things. A swing, a spring, and a guitar string look different, but one equation describes them all: a = −ω²x. It means: the farther something is from the middle, the more strongly it is pulled back. The symbol ω (omega) tells how fast it moves back and forth.",
      "Symmetry. Turn a snowflake by one sixth of a circle, and it looks the same. This is symmetry. The laws of nature have a symmetry, too: they are the same every day. In 1918, Emmy Noether proved that this is why energy is never lost. It only changes its form.",
      "Curved space. On a ball, a triangle can have three right angles. In 1854, Bernhard Riemann studied the math of curved space. About 60 years later, Einstein used this math for his theory of gravity.",
      "Two answers. The equation x² = 4 has two answers: 2 and −2. Paul Dirac’s equation for the electron had two answers, too. The second one was antimatter: a particle like the electron, but with the opposite charge. It was found in 1932.",
      "Chaos. The rules are simple, but a tiny change at the start makes a very different end. This is one reason why nobody can predict the exact weather for next month.",
      "An open question. The strong force holds the nucleus of an atom together. Our equations for it work well, but part of the math has no proof yet.",
      "Try it. Count the spirals in a sunflower. You often find numbers from the Fibonacci sequence, such as 34 and 55. In this row of numbers, each number is the sum of the two before it: 1, 1, 2, 3, 5, 8, 13, and so on.",
    ],
    closing: "Where do you see math?",
    slides: [
      {
        src: "/AsiEduLab-2026-12-30-mathematical-physics-1.webp",
        alt: "#MathematicalPhysics, 30 December 2026. What is mathematical physics? It explains nature with exact math. Six pictures: 1. Two children throw a ball under the equation h = vt − ½gt². One equation: it describes a thrown ball. 2. A snowflake in a circle. Symmetry: turn it, it looks the same. 3. A blue ball with a golden triangle. Curved space: a triangle with 3 right angles. 4. A blue minus ball and a red plus ball fly apart in a ring. Antimatter: found first in an equation. 5. Blue and yellow lines in the shape of a butterfly. Chaos: tiny change, very different end. 6. A puzzle with one missing piece. Open question: some math has no proof yet. Physics asks: what happens? Math asks: what must be true? Mathematical physics joins them.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-30-mathematical-physics-reel.mp4",
      poster: "/AsiEduLab-2026-12-30-mathematical-physics-reel-poster.webp",
      label:
        "3D animation in sea colors with calm music, 108 seconds: a ball rolls on a surface that moves like water. Two children throw a ball, and its path becomes an equation. A swing, a spring, and a guitar string move together above one wave. A bridge grows between an island of physics and an island of math. A snowflake turns and looks the same, and then a ball rolls up and down in a curved track while the Sun and the Moon pass. A golden triangle with three right angles appears on a blue ball, and a heavy ball bends a grid. The equation x² = 4 gives two answers, and two opposite particles fly apart in a ring. Two lines start almost together and draw a butterfly shape. A puzzle has one missing piece, with a question mark. At the end, a girl points at a sunflower with bright spirals, with the words: Where do you see math?",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-30",
    title: "Theory of Everything",
    summary: [
      "Can one theory explain all of nature? A Theory of Everything would describe all four forces of nature together. Nobody has a complete, tested one yet, so it is still an open question in physics.",
    ],
    steps: [
      "Gravity. An apple falls, and the Moon orbits Earth. Newton showed that one law of gravity explains both.",
      "Electromagnetism. Electricity and magnetism look different, but they are one force. Light is its wave.",
      "Strong force and weak force. The strong force holds the nucleus of an atom together. The weak force can change one particle into another, and this helps the Sun shine.",
      "Two forces become one. At very high energy, electromagnetism and the weak force act as one force. It is called the electroweak force, and experiments support it.",
      "The gap. The Standard Model describes three forces: electromagnetism, the weak force, and the strong force. Gravity is missing. It has its own theory, general relativity: mass bends space and time.",
      "The problem. Quantum physics describes very small things, such as atoms, where energy changes in steps. Deep in a black hole, we need general relativity and quantum physics together. But together, they give infinity. This is a sign that something is missing in our theories.",
      "Two ideas. In string theory, particles are tiny vibrating strings. In loop quantum gravity, space is made of tiny loops. This second idea tries to join gravity with quantum physics, but not all four forces. No test has confirmed them yet.",
      "How small is a string? If an atom were as big as the visible universe, a string would be only about as tall as a tree. That is why we cannot see strings.",
      "Rules, not every answer. When you know the rules of chess, you still do not know every game. A Theory of Everything would give us the basic rules, not every answer.",
    ],
    closing:
      "What connects everything? Nobody knows yet. Maybe you will find out.",
    slides: [
      {
        src: "/AsiEduLab-2026-12-30-theory-of-everything-1.webp",
        alt: "#TheoryOfEverything, 30 December 2026. What is a Theory of Everything? One theory for all four forces of nature. Six pictures: 1. Earth with an apple tree, a falling apple, and the Moon. Gravity: apples fall, the Moon orbits. 2. A pink magnet and a blue lightning bolt. Electromagnetism: light, atoms, electricity. 3. Red and lilac balls held together by green threads. Strong force: it holds the nucleus together. 4. The Sun behind two particles, one of them inside a pink thread. Weak force: it helps the Sun shine. 5. A black hole with a bright ring. The problem: in a black hole, infinity. 6. A vibrating pink string next to many linked loops. Two ideas: strings or loops, not confirmed. The Standard Model describes three forces. Gravity is missing. A Theory of Everything is still an open question.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-30-theory-of-everything-reel.mp4",
      poster: "/AsiEduLab-2026-12-30-theory-of-everything-reel-poster.webp",
      label:
        "3D animation with calm music, 119 seconds: four colored threads, one for each force of nature, wind into a glowing ball. An apple falls and the Moon orbits Earth. A magnet and a lightning bolt become a wave of light. Green threads pull the nucleus of an atom together. Two particles meet in front of the Sun, and one of them changes. In a ring-shaped machine, two threads become one. Three threads form a braid, but the golden thread of gravity cannot join. A heavy ball bends a grid, an electron jumps between steps in an atom, and an infinity sign grows under a black hole. A string vibrates, and many small loops form a net. An atom fills with galaxies, and then a string stands next to a tree and is just as tall. Chess pieces move, and many possible games appear as lines of light. At the end, the four threads grow into one tree between two teenagers, with the words: What connects everything? Nobody knows yet. Maybe you will find out.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-29",
    title: "Build a small Japanese garden",
    summary: [
      "For parents: you can build a small Japanese garden, and it can be a science place for your children. It is made for children from 3 to 8 years, always with an adult.",
    ],
    steps: [
      "Place. You need about 2 × 2 meters. If you have no garden, use a tray on a table or a balcony.",
      "Stones. Bury about one third of each big stone, so it stands safely. Small stones are not safe for children under 3, because a child can choke on them.",
      "Sand. In a Japanese garden, raked sand looks like water. Your child draws the waves with a small rake. Cover the sand after play to keep animals out.",
      "Plants. Choose safe plants. Azalea and oleander are poisonous, so do not plant them here. Teach your child not to eat any plant.",
      "Water. Use a shallow bowl. Always stay close, because even a little water can be dangerous for a small child. Empty the bowl after play.",
      "Experiments. Pour water on sand and on stone: where does it go? Put out a piece of apple and a lettuce leaf: which one do ants choose? Watch from a distance: which flower do bees like most? Give two plants the same water, one in the sun and one in the shade: which one grows better?",
      "Questions. Do not give the answer. Ask: What do you see? What do you think will happen?",
      "Drawings. Let your child draw what they saw, in the garden or at home, and draw it again every few days. The pictures show the change. Science in pictures is called science visualization.",
    ],
    closing: "What will your child discover?",
    slides: [
      {
        src: "/AsiEduLab-2026-12-29-nature-japanese-garden-1.webp",
        alt: "#Nature, 29 December 2026. Build a small Japanese garden. A science place for children 3 to 8. Six pictures: 1. A girl rakes a tiny garden in a tray on a table. Place: 2 × 2 meters, or just a tray. 2. Three big stones stand partly under the ground. Stones: bury one third of each stone. 3. A boy pulls a rake through the sand. Sand: your child draws the waves. 4. A parent stops a girl next to a pot with pink flowers and a red stop sign. Plants: no azalea, it is poisonous. 5. A parent pours water into a low bowl while a girl watches. Water: a shallow bowl, stay close. 6. A boy draws a small blue bird on an easel. Science: look, ask, draw, compare. Always with an adult. No small stones under age 3. Empty the water and cover the sand after play.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-29-nature-japanese-garden-reel.mp4",
      poster: "/AsiEduLab-2026-12-29-nature-japanese-garden-reel-poster.webp",
      label:
        "3D animation with calm music, 122 seconds, for parents: a family stands around a small Japanese garden. They measure a place with a rope, and a girl makes a tiny garden in a tray. Three stones go into the ground, one third deep. Two children rake waves into the sand. A parent shows that a plant with pink flowers is poisonous. A parent fills a shallow bowl and stays close. Then the children do experiments: they pour water on sand and stone, watch ants at an apple and a lettuce leaf, watch bees from a distance, and compare a plant in the sun with a plant in the shade. A parent asks what they see. A boy draws a bird on an easel, and in a notebook the drawings of a plant on days 1, 5, 10, and 15 become a graph. It ends with the words: What will your child discover? For children 3 to 8, with an adult.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-29",
    title: "What can nature teach us?",
    summary: [
      "Nature can be a teacher. Here are five teachers, five short lessons, and one hard question.",
    ],
    steps: [
      "Water. Water is soft, and stone is hard. But drop by drop, water shapes the stone. Lesson one: keep going.",
      "Ants. One ant is small. Together, ants carry big things. Lesson two: work together.",
      "A bee. The flower feeds the bee, and the bee helps the flower make seeds. Lesson three: help each other.",
      "A seed. Some seeds wait under the snow all winter. In spring, they grow. Lesson four: be patient.",
      "Birds. People watched birds, and they learned how to fly. Lesson five: watch and learn.",
      "You. Storms are nature, too. So is everything in nature good? Nature can teach us, but we choose what is good.",
    ],
    closing: "What did nature teach you? Go outside and look closely.",
    slides: [
      {
        src: "/AsiEduLab-2026-12-29-philosophy-nature-teacher-1.webp",
        alt: "#Philosophy, 29 December 2026. What can nature teach us? Five teachers, five lessons, and one question. Six pictures: 1. A child looks at a big stone with a small waterfall. Water: keep going. 2. Purple ants carry a big raspberry past mushrooms. Ants: work together. 3. A bee sits on an orange flower. A bee: help each other. 4. A seed with a friendly face under the ground, with a yellow flower above it. A seed: be patient. 5. A child flies a small red plane below white birds. Birds: watch and learn. 6. A child holds an umbrella over a small blue bird, with a rainbow behind them. You: choose what is good. Is everything in nature good?",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-29-philosophy-nature-teacher-reel.mp4",
      poster:
        "/AsiEduLab-2026-12-29-philosophy-nature-teacher-reel-poster.webp",
      label:
        "3D animation with calm music, 88 seconds: a child looks at you through a magnifying glass. Drops of water fall on a stone and slowly make a bowl in it, and the water runs over. One ant pushes a raspberry, but it does not move. More ants come, and together they carry it. A bee visits two flowers, seeds fall, and new flowers grow. A seed sleeps under the snow, and in spring it grows into a yellow flower. Birds fly over the sea, and a child in a small plane flies with them. Then a storm comes. The child holds the umbrella over a small wet bird, the rain stops, and a rainbow comes out. At the end, the child stands with a water drop, ants, a bee, and a bird. It ends with the words: What did nature teach you? Go outside and look closely.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-29",
    title: "Are you still you?",
    summary: [
      "Everything changes: rivers, trees, and you. So here is a big question. Are you still the same person?",
    ],
    steps: [
      "A river. Step into a river, and the water moves on. Step in again, and it is new water.",
      "A tree. It changes with every season. But is it still the same tree?",
      "Your skin. The outer layer of your skin is new about every month.",
      "You. You grow, you learn, and you change your mind. But are you still the same person?",
      "Memories? Some people say you are your memories, the things you remember.",
      "Like a river? Others say you are like a river, always new.",
    ],
    closing:
      "People have asked this for about 2,500 years. What stays the same? Ask someone who knew you as a baby.",
    slides: [
      {
        src: "/AsiEduLab-2026-12-29-philosophy-still-you-1.webp",
        alt: "#Philosophy, 29 December 2026. Are you still you? Everything changes. Six pictures: 1. A child in a yellow shirt stands in a river. A river: the water is always new. 2. The child looks at an orange tree in fall. A tree: it changes with every season. 3. A child made of many small balls, and some of them fly away. Your skin: it is new about every month. 4. One person at five ages, from baby to grandparent, stands on a hill, always in a yellow shirt. You: you grow, learn, and change. 5. The child sits with closed eyes, and bubbles with a cake, a boat, a house, a heart, a ball, and a cat float above. Memories? Some say that is who you are. 6. A figure of a child made of river water. Like a river? Others say you are always new. What stays the same?",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-29-philosophy-still-you-reel.mp4",
      poster: "/AsiEduLab-2026-12-29-philosophy-still-you-reel-poster.webp",
      label:
        "3D animation with calm music, 83 seconds: one person at five ages stands on a hill, always in a yellow shirt. A child jumps into a river two times, and the water moves on. A tree changes from spring to summer, fall, and winter. A child made of small balls gets new skin. Then a baby walks behind a tree and comes out as a child, then as a teenager, an adult, and a grandparent. A child remembers a cake, a boat, a house, and more in bubbles. A figure made of river water stands in the river. All five ages walk together at night. At the end, a child and a grandparent watch the Sun rise. It ends with the words: What stays the same? Ask someone who knew you as a baby.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-29",
    title: "Are we part of nature?",
    summary: [
      "Philosophy means asking big questions. Here is one of them. Follow one breath and see.",
    ],
    steps: [
      "Air. The air you need comes from trees and the sea. Tiny living things in the sea make about half of the new oxygen on Earth. Oxygen is the part of the air that your body needs.",
      "Breath. You breathe out, and the tree uses your breath to grow.",
      "Water. The water in you was once a cloud.",
      "Stars. Parts of your body were made in stars, long before the Earth was born.",
      "Around us? Some people say nature is around us: forests, rivers, and animals.",
      "Or in us? Others say we are nature. So where do you end, and where does nature begin?",
    ],
    closing:
      "There is no easy answer. So we keep asking. What do you think? Ask a friend, and listen.",
    slides: [
      {
        src: "/AsiEduLab-2026-12-29-philosophy-nature-1.webp",
        alt: "#Philosophy, 29 December 2026. Are we part of nature? Philosophy means asking big questions. Six pictures: 1. A child sits on a hill with closed eyes, and small lights fly from a tree and the sea to the child. Air: from the trees and the sea. 2. Golden lights fly from the child to a bigger tree with flowers. Breath: trees use your breath to grow. 3. Rain falls from a cloud, and a clear figure of a child fills with water. Water: it was once a cloud. 4. A figure of a child made of small stars. Stars: they made parts of your body. 5. The child sits inside a clear ball next to the tree. Around us? Some say nature is around us. 6. The shape of a child with a tree, a hill, and a pink sky inside. Or in us? Others say we are nature. What do you think?",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-29-philosophy-nature-reel.mp4",
      poster: "/AsiEduLab-2026-12-29-philosophy-nature-reel-poster.webp",
      label:
        "3D animation with slow, calm music, 90 seconds: a child looks at a hill and a tree through a window. Then the child sits on the hill and takes a deep breath, and small lights come from the tree and the sea. The child breathes out, and the tree grows and opens its flowers. A cloud rains, and a clear figure of a child fills with water. A star opens, and its small lights make a figure of a child. Then the shape of a child shows a whole landscape inside. The child sits in a clear ball, the ball opens, and butterflies and flowers come close. At night, two friends sit on the hill under the Moon, and the Sun rises. It ends with the words: What do you think? Ask a friend, and listen.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-29",
    title: "What is Particle Physics?",
    summary: [
      "The science of the smallest pieces of everything. Start with an ice cream and zoom in, smaller and smaller.",
    ],
    steps: [
      "Atoms. Zoom in a billion times, and you see atoms. You are made of them, too.",
      "The center. If an atom were a stadium, its center would be like a pea. The center is made of protons and neutrons.",
      "Quarks. Inside each proton and each neutron, there are three quarks.",
      "Three pieces. Up quarks, down quarks, and electrons make everything you touch.",
      "Crash. To find new particles, scientists crash particles together. The energy turns into new particles.",
      "Mystery. Today we know 17 basic particles. But most of the matter in space is still unknown.",
    ],
    closing: "The next discovery can be yours. What will you find?",
    slides: [
      {
        src: "/AsiEduLab-2026-12-29-particle-physics-1.webp",
        alt: "#ParticlePhysics, 29 December 2026. What is Particle Physics? The science of the smallest pieces. Six pictures: 1. Many blue-green balls, and a clear one in front with a bright center and small dots flying around it. Atoms: you are made of them, too. 2. A group of pink and blue balls with friendly faces. The center: it has protons and neutrons. 3. Two red balls and one blue ball inside a clear ball, joined by springs. Quarks: three are in each proton. 4. A red, a blue, and a yellow ball. Three pieces: up quark, down quark, electron. 5. Bright lines and new balls fly out from one point. Crash: energy makes new particles. 6. A galaxy with question marks around it. Mystery: most matter is still unknown. What will you find?",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-29-particle-physics-reel.mp4",
      poster: "/AsiEduLab-2026-12-29-particle-physics-reel-poster.webp",
      label:
        "3D animation with music, 87 seconds: we zoom into an ice cream and see atoms. An atom becomes a stadium with a tiny green pea in the middle. The center of the atom is a group of smiling protons and neutrons, and inside a proton there are three quarks joined by springs. An up quark, a down quark, and an electron say hello. Many of them build a cat, and then an ice cream. Two protons race around a big ring and crash, and new particles fly out. Then 17 particles appear, one by one. A galaxy turns in the dark with question marks around it. It ends with the words: What will you find? The next discovery can be yours.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-28",
    title: "What is Human Knowledge?",
    summary: [
      "Everything people have learned so far. Follow one small light, an idea, and see how knowledge grows.",
    ],
    steps: [
      "Ask. It starts with a question.",
      "Try. People try, make mistakes, and learn.",
      "Share. People tell other people. When you share an idea, you still have it.",
      "Write. Writing keeps ideas for thousands of years. Books carry them around the world.",
      "Check. Long ago, people thought the Sun moved around the Earth. They checked it. The Earth moves around the Sun. Science checks ideas and fixes mistakes.",
      "Grow. Every person can add a small piece. Together, knowledge grows like a tree.",
    ],
    closing:
      "There is still so much that we don’t know. Your question can be next. What will you add?",
    slides: [
      {
        src: "/AsiEduLab-2026-12-28-human-knowledge-1.webp",
        alt: "#HumanKnowledge, 28 December 2026. What is Human Knowledge? Everything people have learned so far. Six pictures: 1. A child raises her hands under a big, bright question mark. Ask: it starts with a question. 2. A boy is happy because the round wheel rolls; a wheel with six sides stands behind it. Try: mistakes help us learn. 3. Five people sit around a fire, and each one has a small light above the head. Share: share an idea, and you still have it. 4. An old man writes bright signs on a big stone. Write: it keeps ideas for a long time. 5. A scientist with a telescope looks at the Earth and the Sun. Check: science fixes mistakes. 6. People stand around a tree with six bright branches. Grow: knowledge grows like a tree. What will you add?",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-28-human-knowledge-reel.mp4",
      poster: "/AsiEduLab-2026-12-28-human-knowledge-reel-poster.webp",
      label:
        "One-minute 3D animation with music: we follow one small light. It draws a question mark above a child. A boy tries a square wheel and a wheel with six sides, and then a round wheel works. The light goes from person to person around a fire. It writes signs on a stone, and books fly around the Earth. A scientist looks through a telescope, and the Sun and the Earth change places, so the Earth moves around the Sun. People add small lights, and a tree grows with six branches: Math, Nature, Technology, People, History and Art, Jobs and Skills. Then many question marks appear in the dark. It ends with the words: What will you add? Your question can be next.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-28",
    title: "What is Physics?",
    summary: ["The science of how the world works. Follow one ball and see."],
    steps: [
      "Force. The ball is still. It needs a push. A push or a pull is called a force.",
      "Gravity. Gravity pulls the ball down, and it gets faster.",
      "Energy. Height turns into speed, and speed turns into height. Energy changes its form. It never disappears.",
      "Sound. The ball hits a bar, and the bar shakes. The air shakes, too, and we hear sound.",
      "Electricity. It makes light, the fastest thing there is. It makes magnets, too, and they pull the steel ball up.",
      "Orbit. The ball flies so fast that it falls around the Earth. The Moon has an orbit, too.",
    ],
    closing: "Physics is everywhere. Just ask: why?",
    slides: [
      {
        src: "/AsiEduLab-2026-12-28-physics-1.webp",
        alt: "#Physics, 28 December 2026. What is Physics? The science of how the world works. Six pictures of the same red ball with a star: 1. A hammer hits the ball. Force: a push or a pull. 2. The ball rolls down a hill. Gravity: it pulls things down. 3. The ball goes around a loop. Energy: it never disappears. 4. The ball jumps on colored bars, and dots around it move like waves. Sound: the air shakes. 5. Blue-green coils and a bright lamp. Electricity: it makes light and magnets. 6. The ball and the Moon fly around the Earth. Orbit: falling around the Earth. Physics is everywhere. Just ask: Why?",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-28-physics-reel.mp4",
      poster: "/AsiEduLab-2026-12-28-physics-reel-poster.webp",
      label:
        "One-minute 3D animation with music: we follow one ball. A hammer pushes it, and a magnet pulls it. It rolls down a hill, through a loop, and over more hills, while two bars show how height turns into speed and back. It jumps down a row of colored bars and plays a melody, and the air around it shakes. It presses a button, a lamp lights up, and magnetic coils pull it up into space. There it flies around the Earth, like the Moon. It ends with the words: Physics is everywhere. Just ask: Why?",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-28",
    title: "Quantum Mechanics, part 3: Quantum around us",
    summary: ["It is already in your pocket."],
    steps: [
      "Your phone. Its chip has billions of tiny switches. They control electrons, and electrons follow quantum rules.",
      "Laser light. When light passes an atom, the atom can add the same light. Many stores use lasers to read barcodes.",
      "Quantum computers. A normal bit is 0 or 1. A qubit can be both at once. Quantum computers still make many errors, and scientists are improving them.",
    ],
    closing: "Tiny rules make big inventions.",
    slides: [
      {
        src: "/AsiEduLab-2026-12-28-quantum-mechanics-part-3-1.webp",
        alt: "asiedulab, 28 December 2026. Quantum Mechanics, part 3: Quantum around us. It is already in your pocket. Three pictures: 1. A phone, and a magnifying glass that shows its chip with small switches. Your phone: its chip has billions of tiny switches, and they work with quantum rules. 2. A laser with glowing atoms inside sends red light to a barcode on a box. Laser light: atoms give out the same light together, and many stores use it to read barcodes. 3. A golden quantum computer, and a spinning coin that shows 0 and 1 together. Quantum computers: their qubits can be 0 and 1 at once, and scientists are still improving them. Tiny rules make big inventions.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-28-quantum-mechanics-part-3-reel.mp4",
      poster: "/AsiEduLab-2026-12-28-quantum-mechanics-part-3-reel-poster.webp",
      label:
        "One-minute 3D animation with music: a phone opens and shows a tiny chip. We fly over its many small switches, and one switch turns on and lets electrons pass. Then a laser shines, and three atoms add the same light. A scanner reads barcodes on boxes in a store. A golden quantum computer appears. A coin shows 0 or 1, like a normal bit, and a second coin shows both at once, like a qubit. Some qubits turn red because of errors, and a line of light repairs them. It ends with the words: Tiny rules make big inventions.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-27",
    title: "Quantum Mechanics, part 2: Strange rules",
    summary: ["In the tiny world, strange things are normal."],
    steps: [
      "Many states at once. A particle can be like a spinning coin: both sides at the same time. This is called superposition.",
      "Measuring changes it. When we measure the particle, it shows only one state.",
      "Two particles can be linked. Measure one, and you know the other, even when it is far away. This is called entanglement.",
    ],
    closing: "Strange, but true.",
    slides: [
      {
        src: "/AsiEduLab-2026-12-27-quantum-mechanics-part-2-1.webp",
        alt: "asiedulab, 27 December 2026. Quantum Mechanics, part 2: Strange rules. In the tiny world, strange things are normal. Three pictures: 1. A spinning coin that shows a star and a moon together, between two small coins, one with the star and one with the moon. Many states at once; a particle can be like a spinning coin, both sides at the same time. 2. The spinning coin, an arrow, and the coin under a magnifying glass, where it shows only the star. Measuring changes it; when we measure the particle, it shows only one state. 3. A coin with a star on the Earth and a coin with a moon on the Moon, joined by two twisted lines. Two particles can be linked; measure one, and you know the other, even when it is far away. The names: superposition, measurement, entanglement.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-27-quantum-mechanics-part-2-reel.mp4",
      poster: "/AsiEduLab-2026-12-27-quantum-mechanics-part-2-reel-poster.webp",
      label:
        "One-minute 3D animation with music: a coin has a star on one side and a moon on the other. It spins fast, and we see both sides at once, like a particle in superposition. A magnifying glass stops the coin, and it shows only one side: first the star, then the moon twice. Two linked coins travel to the Earth and the Moon. When one shows the star, the other shows the moon. This is called entanglement. It ends with the words: Strange, but true.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-27",
    title: "Quantum Mechanics, part 1: What is it?",
    summary: ["The science of the very tiny world."],
    steps: [
      "Everything is made of tiny parts. Atoms and electrons follow their own strange rules.",
      "Energy comes in steps. In an atom, an electron jumps from step to step. It is never in between.",
      "Tiny things act like waves, too. One electron makes one dot. Many electrons make stripes, like waves do.",
    ],
    closing: "One small packet of energy is called a quantum.",
    slides: [
      {
        src: "/AsiEduLab-2026-12-27-quantum-mechanics-part-1-1.webp",
        alt: "asiedulab, 27 December 2026. Quantum Mechanics, part 1: What is it? The science of the very tiny world. Three pictures: 1. An apple, and a magnifying glass that shows an atom with electrons inside it. Everything is made of tiny parts; atoms and electrons follow their own strange rules. 2. An electron jumps from one step of a staircase to the next. Energy comes in steps; in an atom, an electron jumps from step to step and is never in between. 3. Electrons fly to a wall with two slits, and dots on a screen behind it form stripes. Tiny things act like waves, too; one electron makes one dot, and many electrons make stripes, like waves do. One small packet of energy is called a quantum.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-27-quantum-mechanics-part-1-reel.mp4",
      poster: "/AsiEduLab-2026-12-27-quantum-mechanics-part-1-reel-poster.webp",
      label:
        "One-minute 3D animation with music: we fly into an apple and find atoms with electrons. An electron jumps up and down a staircase and is never in between. A small packet of energy, a quantum, flies in, and the electron jumps one step up. Then waves pass through two slits and make stripes on a screen. One electron makes one dot, and many electrons make the same stripes. It ends with the words: Next: Part 2, Strange rules.",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-27",
    title: "Neutrino Physics",
    summary: [
      "The science of “ghost particles.” A neutrino is a tiny particle with almost no mass.",
    ],
    steps: [
      "They pass through almost everything. Trillions fly through you every second, and you feel nothing.",
      "They change as they fly. There are three types: electron, muon, and tau. One can turn into another.",
      "Scientists catch them underground. Giant detectors wait for a tiny flash of light.",
    ],
    closing: "Neutrinos bring us news from inside the Sun.",
    slides: [
      {
        src: "/AsiEduLab-2026-12-27-neutrino-physics-1.webp",
        alt: "asiedulab, 27 December 2026. Neutrino Physics, the science of ghost particles. A neutrino is a tiny particle with almost no mass. Three pictures: 1. Lines in three colors fly from the Sun straight through a scientist. They pass through almost everything; trillions fly through you every second, and you feel nothing. 2. Three colored balls named electron, muon, and tau on one line that changes color. They change as they fly; there are three types, and one can turn into another. 3. A neutrino goes through a mountain into an underground detector, where a ring of sensors lights up next to a scientist in a small boat. Scientists catch them underground; giant detectors wait for a tiny flash of light. Neutrinos bring us news from inside the Sun.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-27-neutrino-physics-reel.mp4",
      poster: "/AsiEduLab-2026-12-27-neutrino-physics-reel-poster.webp",
      label:
        "One-minute 3D animation with music: a neutrino flies through a wall, the Earth, and a scientist. Three neutrinos named electron, muon, and tau turn into each other. The scientist tries to catch neutrinos with a net, but they fly through it. In a giant detector under a mountain, one neutrino hits an atom, and a ring of light appears. Then neutrinos stream out from inside the Sun. It ends with the question: Would you like to catch one?",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-27",
    title: "Fluctuation Engineering",
    summary: [
      "A future field of engineering. A fluctuation is a small, random change.",
    ],
    steps: [
      "Empty space is never still. Like the sea on a calm day, it always has tiny ripples.",
      "Two mirrors choose the ripples. Only ripples that fit can stay between them.",
      "The ripples change a material. It can work in a new way, with no extra heat or light.",
    ],
    closing:
      "Scientists test this in labs today. Could it be your job one day?",
    slides: [
      {
        src: "/AsiEduLab-2026-12-27-fluctuation-engineering-1.webp",
        alt: "asiedulab, 27 December 2026. Fluctuation Engineering, a future field of engineering. A fluctuation is a small, random change. Three neon pictures: 1. A paper boat on a calm sea of glowing lines. Empty space is never still; like the sea on a calm day, it always has tiny ripples. 2. Messy waves outside two mirrors and three neat waves between them. Two mirrors choose the ripples; only ripples that fit can stay between them. 3. A gray sheet of atoms, an arrow, and the same sheet glowing between two mirrors. The ripples change a material; it can work in a new way, with no extra heat or light. Scientists test this in labs today.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-27-fluctuation-engineering-reel.mp4",
      poster: "/AsiEduLab-2026-12-27-fluctuation-engineering-reel-poster.webp",
      label:
        "58-second neon 3D animation with music: a paper boat on a calm sea of glowing lines. The sea turns into the ripples of empty space, and two mirrors move close together, so only the ripples that fit stay between them. An engineer moves a mirror, and the ripples change. A gray sheet of atoms goes between the mirrors and starts to glow. It ends with the question: Could it be your job one day?",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-27",
    title: "Quantum professions: Quantum Scientist",
    summary: [
      "A quantum scientist uses the smallest parts of nature to build better computers and sensors.",
    ],
    steps: [
      "The work: control tiny quantum parts with lasers and microwaves.",
      "What to learn: physics, math, and coding. Many jobs ask for a PhD.",
      "Where: research labs, universities, and technology companies.",
    ],
    closing:
      "The way to this job: physics, quantum mechanics, and quantum information science.",
    slides: [
      {
        src: "/AsiEduLab-2026-12-27-quantum-scientist-1.webp",
        alt: "asiedulab, 27 December 2026. Quantum professions: Quantum Scientist. Uses the smallest parts of nature to build better computers and sensors. A 3D person with a tablet stands next to a golden quantum computer on a green background. The work: controls tiny quantum parts with lasers and microwaves. What to learn: physics, math, and coding; many jobs ask for a PhD. Where: research labs, universities, and technology companies.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-27-quantum-scientist-reel.mp4",
      poster: "/AsiEduLab-2026-12-27-quantum-scientist-reel-poster.webp",
      label:
        "53-second 3D animation with music: a quantum scientist next to a golden quantum computer. A tree of physics appears, and the path to this job lights up: physics, quantum mechanics, quantum information science, quantum scientist. Then come the work, what to learn, and where. It ends with the question: Could this be your job?",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-27",
    title: "Quantum professions: Neutrino Physicist",
    summary: [
      "A neutrino physicist studies neutrinos, tiny particles that pass through almost everything.",
    ],
    steps: [
      "The work: build giant detectors and look for rare flashes of light.",
      "What to learn: physics, math, statistics, and coding, usually with a PhD.",
      "Where: universities and labs. Many detectors are underground.",
    ],
    closing:
      "The way to this job: physics, quantum mechanics, particle physics, and neutrino physics.",
    slides: [
      {
        src: "/AsiEduLab-2026-12-27-neutrino-physicist-1.webp",
        alt: "asiedulab, 27 December 2026. Quantum professions: Neutrino Physicist. Studies neutrinos, tiny particles that pass through almost everything. A 3D person with a flashlight stands on a small boat inside a giant detector full of golden sensors, where a ring of sensors glows blue. The work: builds giant detectors and looks for rare flashes of light. What to learn: physics, math, statistics, and coding, usually with a PhD. Where: universities and labs; many detectors are underground.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-27-neutrino-physicist-reel.mp4",
      poster: "/AsiEduLab-2026-12-27-neutrino-physicist-reel-poster.webp",
      label:
        "53-second 3D animation with music: a neutrino physicist on a small boat inside a giant detector, where rings of blue light appear on golden sensors. A tree of physics appears, and the path to this job lights up: physics, quantum mechanics, particle physics, neutrino physics, neutrino physicist. Then come the work, what to learn, and where. It ends with the question: Could this be your job?",
      width: 1080,
      height: 1920,
    },
  },
  {
    date: "2026-12-27",
    title: "Quantum professions: Fluctuation Engineer",
    summary: [
      "A possible future profession. A fluctuation engineer would use the natural ripples of empty space to change materials.",
    ],
    steps: [
      "The work: put a material between two tiny mirrors and test it.",
      "What to learn: physics, materials science, nanotechnology, and coding.",
      "Today: this is not a job title yet. Physicists do this research in labs.",
    ],
    closing:
      "The way to this job: physics, quantum mechanics, condensed matter physics, quantum materials, and fluctuation engineering.",
    slides: [
      {
        src: "/AsiEduLab-2026-12-27-fluctuation-engineer-1.webp",
        alt: "asiedulab, 27 December 2026. Quantum professions: Fluctuation Engineer, a possible future profession. Would use the natural ripples of empty space to change materials. A 3D person turns a knob on one of two mirrors with neon edges; glowing ripples and a sheet of atoms float between them on a dark background. The work: put a material between two tiny mirrors and test it. What to learn: physics, materials science, nanotechnology, and coding. Today: not a job title yet; physicists do this research in labs.",
        width: 1080,
        height: 1350,
      },
    ],
    video: {
      src: "/AsiEduLab-2026-12-27-fluctuation-engineer-reel.mp4",
      poster: "/AsiEduLab-2026-12-27-fluctuation-engineer-reel-poster.webp",
      label:
        "53-second neon 3D animation with music: a fluctuation engineer turns a knob on one of two mirrors, and glowing ripples move around a sheet of atoms between them. A tree of physics appears, and the path to this possible future job lights up: physics, quantum mechanics, condensed matter physics, quantum materials, fluctuation engineering, fluctuation engineer. Then come the work, what to learn, and today. It ends with the question: Could you be the first?",
      width: 1080,
      height: 1920,
    },
  },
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

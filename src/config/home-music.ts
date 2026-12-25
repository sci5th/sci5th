import { SCIENCE_TREE_DURATION } from "./science-tree";

/**
 * Home page music: J. S. Bach (1685-1750), "Ich ruf zu dir, Herr Jesu
 * Christ", BWV 639. The composition is in the public domain; this recording
 * was made for sci5th by computer, with CC0 pipe-organ samples (Versilian
 * Community Sample Library).
 */
export const HOME_MUSIC = {
  src: "/Bach-BWV639-organ.mp3",
  title: "J. S. Bach: Ich ruf zu dir, Herr Jesu Christ, BWV 639",
} as const;

/**
 * [seconds in the music, seconds in the science-tree animation]. With music
 * the animation slows down to the piece: each level of the tree appears on
 * the downbeat of a bar, and the last lines meet on the final chord.
 */
export const HOME_MUSIC_SYNC: readonly (readonly [number, number])[] = [
  [0, 0],
  [1.99, 1.25], // bar 1: Nature
  [8.57, 3.55], // bar 2: Physics, Mathematics
  [15.39, 5.55], // bar 3: Chemistry, Programming
  [21.97, 7.55], // bar 4: Biology, Data
  [28.8, 9.55], // bar 5: Human, AI
  [35.38, 11.9], // bar 6: the two paths start to merge
  [38.67, 13.3], // end of the phrase: merged
  [40.62, 13.7], // Cycle 2 starts, the view glides down
  [48.84, 15.6], // bar 8: New Physics, New Mathematics
  [55.67, 17.1], // bar 9: New Chemistry, New Programming
  [62.24, 18.6], // bar 10: New Biology, New Data
  [69.01, 20.1], // bar 11: Human, Super AI
  [75.59, 23.1], // bar 12: Android
  [82.38, 24.8], // bar 13: the three paths start to merge
  [93.05, 26.2], // final chord: merged
  [99, SCIENCE_TREE_DURATION],
];

/** Slope at each sync point (Fritsch-Carlson), so the speed never jumps. */
const SLOPES: readonly number[] = (() => {
  const p = HOME_MUSIC_SYNC;
  const d = p.slice(1).map(([x, y], i) => (y - p[i][1]) / (x - p[i][0]));
  return p.map((_, i) => {
    if (i === 0) return d[0];
    if (i === p.length - 1) return 0;
    return (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
  });
})();

/** Animation time (s) for a position in the music (s). Never runs back. */
export function animationTimeAt(music: number): number {
  const p = HOME_MUSIC_SYNC;
  const last = p.length - 1;
  if (music <= p[0][0]) return p[0][1];
  if (music >= p[last][0]) return p[last][1];
  const i = p.findIndex(([x]) => x > music) - 1;
  const [x0, y0] = p[i];
  const [x1, y1] = p[i + 1];
  const h = x1 - x0;
  const u = (music - x0) / h;
  const u2 = u * u;
  const u3 = u2 * u;
  return (
    y0 * (2 * u3 - 3 * u2 + 1) +
    h * SLOPES[i] * (u3 - 2 * u2 + u) +
    y1 * (3 * u2 - 2 * u3) +
    h * SLOPES[i + 1] * (u3 - u2)
  );
}

/**
 * Home page music: an original piece composed for the science-tree animation
 * with AI assistance, played with CC0 instrument recordings (Versilian
 * Studios, Karoryfer) and our own synthesized sounds. It runs at the
 * animation's own speed: second X of the music is second X of the tree.
 */
export const HOME_MUSIC = {
  src: "/home-music.mp3",
  title: "Original music for this animation",
  /** Length in seconds: the last notes fade over the finished tree. */
  seconds: 36,
} as const;

/**
 * Where the music marks a picture event: [node, second of its note]. If the
 * timing in science-tree.ts changes, the music no longer fits (see the test).
 */
export const HOME_MUSIC_MARKS: readonly (readonly [string, number])[] = [
  ["nature", 0.97],
  ["physics", 3.3],
  ["chemistry", 5.3],
  ["biology", 7.3],
  ["human", 9.3],
  ["physics2", 15.3],
  ["chemistry2", 16.8],
  ["biology2", 18.3],
  ["human2", 19.8],
  ["android", 22.8],
];

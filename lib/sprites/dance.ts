import type { SpriteGrid } from "./grid";
import { dressAvatar, headroom, type Look } from "./wardrobe";

// Empty columns either side of a dancing avatar, so raised and outstretched
// arms have room past the curls and hats.
export const danceMargin = 3;

// The rows of a dressed avatar where the arms hang: the outfit's rows 2 to 5.
const armRows = { from: headroom + 17 + 2, to: headroom + 17 + 6 };

// The left arm in each position, drawn over the padded avatar from row `top`.
// `@` is the sleeve, in the outfit's own colour, and a full stop keeps what is
// underneath. The right arm is the same drawing, mirrored. Down is the arm the
// outfit already draws, so it has no rows.
export const arms = {
  down: { top: 0, rows: [] },
  // Raised on a diagonal from the shoulder, the hand level with the cheeks.
  up: {
    top: headroom + 13,
    rows: [
      "KKK...",
      "KFK...",
      "KFK...",
      ".K@K..",
      "..K@K.",
      "..K@@.",
      "...KK.",
    ],
  },
  // Straight out from the shoulder.
  out: {
    top: headroom + 18,
    rows: [".KKK..", ".KF@@@", ".KKKK."],
  },
} satisfies Record<string, { top: number; rows: readonly string[] }>;

export type Arm = keyof typeof arms;

// Each pose names the arm on the avatar's left of the screen, then the right.
export const poses = {
  rest: ["down", "down"],
  cheer: ["up", "up"],
  waveLeft: ["up", "down"],
  waveRight: ["down", "up"],
  wide: ["out", "out"],
  point: ["up", "out"],
} as const satisfies Record<string, readonly [Arm, Arm]>;

export type Pose = keyof typeof poses;

const mirror = (row: string) => [...row].reverse().join("");

// The avatar wearing a look, with its arms in a pose. It is wider than the
// avatar by `danceMargin` on each side.
export function danceFrame(look: Look, pose: Pose): SpriteGrid {
  const pad = ".".repeat(danceMargin);
  const rows = dressAvatar(look).map((row) => [...`${pad}${row}${pad}`]);
  const width = rows[0].length;
  // The sleeve colour is the outfit's, read from its upper arm.
  const sleeve = rows[armRows.from][danceMargin + 1];

  poses[pose].forEach((arm, side) => {
    if (arm === "down") return;
    // Where this side's arm meets the torso, counted from its own edge.
    const x = (column: number) => (side === 0 ? column : width - 1 - column);

    // Take away the hanging arm and close up the torso's side.
    for (let y = armRows.from; y < armRows.to; y++) {
      rows[y][x(danceMargin)] = ".";
      rows[y][x(danceMargin + 1)] = ".";
      rows[y][x(danceMargin + 2)] = "K";
    }

    arms[arm].rows.forEach((armRow, index) => {
      const drawn = side === 0 ? armRow : mirror(armRow);
      const from = side === 0 ? 0 : width - drawn.length;
      [...drawn].forEach((pixel, offset) => {
        if (pixel === ".") return;
        rows[arms[arm].top + index][from + offset] =
          pixel === "@" ? sleeve : pixel;
      });
    });
  });

  return rows.map((row) => row.join(""));
}

import { describe, expect, it } from "vitest";
import { danceFrame, danceMargin, type Pose, poses } from "./dance";
import { spriteProblems } from "./grid";
import { dressAvatar, faces, hats, type Look, outfits } from "./wardrobe";

const looks: Look[] = Object.keys(hats).flatMap((hair) =>
  Object.keys(faces).flatMap((face) =>
    Object.keys(outfits).map((outfit) => ({ hair, face, outfit }) as Look),
  ),
);

const cases = looks.flatMap((look) =>
  (Object.keys(poses) as Pose[]).map(
    (pose) =>
      [`${Object.values(look).join(", ")} in ${pose}`, look, pose] as const,
  ),
);

describe("danceFrame", () => {
  it.each(cases)(
    "draws %s at the dressed avatar's height",
    (_name, look, pose) => {
      const dressed = dressAvatar(look);
      const frame = danceFrame(look, pose);

      expect(spriteProblems(frame)).toEqual([]);
      expect(frame).toHaveLength(dressed.length);
      expect(frame[0]).toHaveLength(dressed[0].length + danceMargin * 2);
    },
  );

  it("draws the rest pose as the dressed avatar with margins", () => {
    const look: Look = { hair: "cap", face: "grin", outfit: "suit" };
    const pad = ".".repeat(danceMargin);

    expect(danceFrame(look, "rest")).toEqual(
      dressAvatar(look).map((row) => `${pad}${row}${pad}`),
    );
  });

  // A new outfit needs a sleeve where the others have one, or its raised arms
  // would come out see-through or black.
  it.each(Object.keys(outfits))("finds a sleeve colour on the %s", (outfit) => {
    const frame = danceFrame(
      { hair: "curls", face: "smile", outfit: outfit as Look["outfit"] },
      "wide",
    );
    const sleeve = frame.find((row) => row.startsWith(".KF"))?.[3];

    expect(sleeve).toBeDefined();
    expect([".", "K"]).not.toContain(sleeve);
  });
});

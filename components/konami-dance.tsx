"use client";

import { useEffect, useState } from "react";
import { savedLook } from "@/components/home/avatar-wardrobe";
import { Sprite } from "@/components/sprite";
import { cn } from "@/lib/cn";
import { konamiEvent } from "@/lib/konami";
import { danceFrame, type Pose } from "@/lib/sprites/dance";
import { type Look, parseLook } from "@/lib/sprites/wardrobe";

// These match the dance-visit and dance-beat animations in app/globals.css:
// the avatar drops in for the first 8% of the visit, dances a move every
// beat, and leaves in the last 8%.
const visitDuration = 6000;
const arrival = visitDuration * 0.08;
const beat = 360;

// One move a beat, each a pose and whether it faces the other way.
const moves: { pose: Pose; flip?: true }[] = [
  { pose: "cheer" },
  { pose: "rest" },
  { pose: "cheer" },
  { pose: "rest" },
  { pose: "waveLeft" },
  { pose: "waveRight" },
  { pose: "waveLeft" },
  { pose: "waveRight" },
  { pose: "wide" },
  { pose: "rest" },
  { pose: "wide" },
  { pose: "point" },
  { pose: "point", flip: true },
  { pose: "cheer" },
];

// Answers the Konami code by dropping the visitor's avatar, in the look they
// picked, into the middle of the screen for a short dance. With reduced
// motion, only the message shows.
export function KonamiDance() {
  // The look and the visit's number, which restarts the dance if the code is
  // entered again mid-dance.
  const [visit, setVisit] = useState<{ look: Look; id: number } | null>(null);
  const [step, setStep] = useState(-1);

  useEffect(() => {
    function onKonami() {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setStep(-1);
      setVisit((last) => ({
        look: parseLook(savedLook()),
        id: (last?.id ?? 0) + 1,
      }));
    }

    addEventListener(konamiEvent, onKonami);
    return () => removeEventListener(konamiEvent, onKonami);
  }, []);

  useEffect(() => {
    if (!visit) return;
    const timers = [
      ...moves.map((_, index) =>
        setTimeout(() => setStep(index), arrival + index * beat),
      ),
      setTimeout(() => setVisit(null), visitDuration),
    ];
    return () => timers.forEach(clearTimeout);
  }, [visit]);

  if (!visit) return null;
  const move = moves[step] ?? { pose: "rest" };

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 grid place-items-center"
    >
      <div key={visit.id} className="animate-dance-visit">
        {/* A new key each move plays the hop again. */}
        <div key={step} className={cn(step >= 0 && "animate-dance-beat")}>
          <Sprite
            grid={danceFrame(visit.look, move.pose)}
            className={cn("w-44 md:w-60", move.flip && "-scale-x-100")}
          />
        </div>
      </div>
    </div>
  );
}

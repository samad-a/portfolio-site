"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { savedLook } from "@/components/home/avatar-wardrobe";
import { Sprite } from "@/components/sprite";
import { cn } from "@/lib/cn";
import {
  currentDance,
  type Dance,
  endDance,
  startDance,
  subscribeDance,
} from "@/lib/dance-state";
import { konamiEvent } from "@/lib/konami";
import { avatar, discoBall } from "@/lib/sprites";
import { danceFrame, danceMargin, type Pose } from "@/lib/sprites/dance";
import { parseLook } from "@/lib/sprites/wardrobe";

// A dance takes six seconds: the avatar flies in from its spot, dances a move
// every beat, and flies back. The disco animations in app/globals.css last
// as long.
const visitDuration = 6000;
const travel = visitDuration * 0.08;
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

// The ball's other look, with its white and grey tiles swapped, so it glints.
const glintingBall = discoBall.map((row) =>
  row.replace(/[WE]/g, (tile) => (tile === "W" ? "E" : "W")),
);

// Where the dancer has to be, as a transform from the middle of the screen,
// to sit exactly over the hero's avatar. With no avatar on this page, it is
// just above the screen instead.
function homeTransform(dancer: HTMLElement) {
  const home = document.querySelector("[data-avatar]")?.getBoundingClientRect();
  if (!home?.width) return `translateY(${-window.innerHeight}px)`;

  const stage = dancer.parentElement!.getBoundingClientRect();
  // The dance frames are wider than the avatar by a margin on each side.
  const columns = avatar[0].length;
  const scale =
    (home.width * (columns + danceMargin * 2)) / columns / dancer.offsetWidth;
  const x = home.left + home.width / 2 - (stage.left + stage.width / 2);
  const y = home.top + home.height / 2 - (stage.top + stage.height / 2);
  return `translate(${x}px, ${y}px) scale(${scale})`;
}

function Dancer({ dance }: { dance: Dance }) {
  const [step, setStep] = useState(-1);
  const dancer = useRef<HTMLDivElement>(null);

  // Runs before the first paint, so the dancer starts exactly where the
  // avatar was, with no frame of it in the middle of the screen.
  useLayoutEffect(() => {
    const element = dancer.current;
    if (!element) return;
    const flight = { duration: travel, easing: "steps(6)" };
    const animations = [
      element.animate(
        [{ transform: homeTransform(element) }, { transform: "none" }],
        { ...flight, fill: "backwards" },
      ),
    ];
    const timers = [
      ...moves.map((_, index) =>
        setTimeout(() => setStep(index), travel + index * beat),
      ),
      // The way back is worked out when it starts, in case the page has
      // scrolled or moved on since.
      setTimeout(() => {
        animations.push(
          element.animate(
            [{ transform: "none" }, { transform: homeTransform(element) }],
            { ...flight, fill: "forwards" },
          ),
        );
      }, visitDuration - travel),
      setTimeout(endDance, visitDuration),
    ];
    return () => {
      timers.forEach(clearTimeout);
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  const move = moves[step] ?? { pose: "rest" };
  const frame = danceFrame(dance.look, move.pose);

  return (
    <div ref={dancer} className="w-44 md:w-60">
      {/* A new key each move plays the hop again. */}
      <div key={step} className={cn(step >= 0 && "animate-dance-beat")}>
        <Sprite
          grid={frame}
          className={cn("w-full", move.flip && "-scale-x-100")}
        />
      </div>
    </div>
  );
}

// Answers the Konami code by sending the visitor's avatar, in the look they
// picked, to the middle of the screen for a short dance under a disco ball.
// With reduced motion, only the message shows.
export function KonamiDance() {
  const dance = useSyncExternalStore(subscribeDance, currentDance, () => null);
  const [glint, setGlint] = useState(false);

  useEffect(() => {
    function onKonami() {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      startDance(parseLook(savedLook()));
    }

    addEventListener(konamiEvent, onKonami);
    return () => removeEventListener(konamiEvent, onKonami);
  }, []);

  useEffect(() => {
    if (!dance) return;
    const timer = setInterval(() => setGlint((on) => !on), beat);
    return () => clearInterval(timer);
  }, [dance]);

  if (!dance) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30">
      {/* The lights go down. */}
      <div className="absolute inset-0 animate-disco-dim bg-ink" />
      {/* Coloured beams turn slowly around the ball. */}
      <div
        className="absolute top-28 left-1/2 size-[300vmax] -translate-1/2 animate-disco-beams mix-blend-screen"
        style={{
          backgroundImage:
            "repeating-conic-gradient(rgb(95 211 232 / 0.6) 0deg 7deg, transparent 7deg 30deg, rgb(155 107 255 / 0.6) 30deg 37deg, transparent 37deg 60deg, rgb(208 127 201 / 0.6) 60deg 67deg, transparent 67deg 90deg, rgb(255 212 59 / 0.6) 90deg 97deg, transparent 97deg 120deg)",
        }}
      />
      {/* The ball drops in on its string. */}
      <div className="absolute top-0 left-1/2 grid -translate-x-1/2 animate-disco-ball justify-items-center">
        <div className="h-20 w-0.75 bg-ink" />
        <Sprite grid={glint ? glintingBall : discoBall} className="w-16" />
      </div>
      <div className="absolute inset-0 grid place-items-center">
        <Dancer dance={dance} />
      </div>
    </div>
  );
}

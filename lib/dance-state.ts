import type { Look } from "@/lib/sprites/wardrobe";

// The Konami dance happening now, if any. The dancer and the hero's avatar
// both read it, so the avatar leaves its spot in the same render the dancer
// appears in, and comes back in the same render the dancer goes.
export type Dance = { look: Look };

let dance: Dance | null = null;
const listeners = new Set<() => void>();

export function subscribeDance(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function currentDance() {
  return dance;
}

function set(next: Dance | null) {
  dance = next;
  listeners.forEach((listener) => listener());
}

// Starts a dance, unless one is already going.
export function startDance(look: Look) {
  if (!dance) set({ look });
}

export function endDance() {
  if (dance) set(null);
}

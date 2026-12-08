import { act, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { konamiEvent } from "@/lib/konami";
import { KonamiDance } from "./konami-dance";

function enterCode() {
  act(() => {
    dispatchEvent(new Event(konamiEvent));
  });
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe("KonamiDance", () => {
  it("shows nothing until the code is entered", () => {
    const { container } = render(<KonamiDance />);

    expect(container).toBeEmptyDOMElement();
  });

  it("brings the avatar in to dance, then takes it away", () => {
    vi.useFakeTimers();
    const { container } = render(<KonamiDance />);

    enterCode();
    expect(container.querySelector("svg")).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(6000));
    expect(container).toBeEmptyDOMElement();
  });

  it("changes pose as it dances", () => {
    vi.useFakeTimers();
    const { container } = render(<KonamiDance />);

    enterCode();
    const before = container.innerHTML;
    act(() => vi.advanceTimersByTime(1000));

    expect(container.innerHTML).not.toBe(before);
  });

  it("dances in the look the visitor picked", () => {
    const { container: plain } = render(<KonamiDance />);
    enterCode();
    const plainAvatar = plain.innerHTML;

    localStorage.setItem(
      "avatar-look",
      JSON.stringify({ hair: "cap", face: "grin", outfit: "suit" }),
    );
    const { container: dressed } = render(<KonamiDance />);
    enterCode();

    expect(dressed.innerHTML).not.toBe(plainAvatar);
  });

  it("stays away with reduced motion", () => {
    vi.stubGlobal(
      "matchMedia",
      (query: string) =>
        ({
          matches: query === "(prefers-reduced-motion: reduce)",
        }) as MediaQueryList,
    );
    const { container } = render(<KonamiDance />);

    enterCode();

    expect(container).toBeEmptyDOMElement();
  });
});

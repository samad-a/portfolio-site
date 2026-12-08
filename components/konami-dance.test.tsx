import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endDance } from "@/lib/dance-state";
import { konamiEvent } from "@/lib/konami";
import { AvatarWardrobe } from "./home/avatar-wardrobe";
import { KonamiDance } from "./konami-dance";

function enterCode() {
  act(() => {
    dispatchEvent(new Event(konamiEvent));
  });
}

// The dancer, not the disco around it.
function dancer(container: HTMLElement) {
  return container.querySelector("[class*='w-44'] svg");
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  act(() => endDance());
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
    const { container } = render(<KonamiDance />);

    enterCode();
    expect(dancer(container)).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(6000));
    expect(container).toBeEmptyDOMElement();
  });

  it("changes pose as it dances", () => {
    const { container } = render(<KonamiDance />);

    enterCode();
    const before = dancer(container)?.innerHTML;
    // Long enough for the arms to go up.
    act(() => vi.advanceTimersByTime(1300));

    expect(dancer(container)?.innerHTML).not.toBe(before);
  });

  it("keeps dancing to the end if the code is entered again", () => {
    const { container } = render(<KonamiDance />);

    enterCode();
    act(() => vi.advanceTimersByTime(4000));
    enterCode();
    act(() => vi.advanceTimersByTime(2000));

    expect(container).toBeEmptyDOMElement();
  });

  it("dances in the look the visitor picked", () => {
    const { container: plain } = render(<KonamiDance />);
    enterCode();
    const plainAvatar = dancer(plain)?.innerHTML;
    act(() => endDance());

    localStorage.setItem(
      "avatar-look",
      JSON.stringify({ hair: "cap", face: "grin", outfit: "suit" }),
    );
    enterCode();

    expect(dancer(plain)?.innerHTML).not.toBe(plainAvatar);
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

describe("the hero's avatar during the dance", () => {
  function renderBoth() {
    render(
      <>
        <AvatarWardrobe />
        <KonamiDance />
      </>,
    );
    return screen.getByRole("img", { name: "Pixel avatar of Samad" })
      .parentElement!.parentElement!;
  }

  it("leaves its spot and can't be changed, then comes back", () => {
    const wardrobe = renderBoth();

    enterCode();
    expect(wardrobe).toHaveClass("invisible");
    expect(wardrobe).toHaveAttribute("inert");

    act(() => vi.advanceTimersByTime(6000));
    expect(wardrobe).not.toHaveClass("invisible");
    expect(wardrobe).not.toHaveAttribute("inert");
  });

  it("closes an open bubble when the dance starts", () => {
    renderBoth();
    fireEvent.click(screen.getByRole("button", { name: "Change outfit" }));
    expect(screen.getByRole("group", { name: "outfit options" })).toBeVisible();

    enterCode();
    act(() => vi.advanceTimersByTime(6000));

    expect(
      screen.queryByRole("group", { name: "outfit options" }),
    ).not.toBeInTheDocument();
  });
});

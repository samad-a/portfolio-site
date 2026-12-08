import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
});

// jsdom has no layout, so it leaves out ResizeObserver. A stub that never
// fires lets components that measure themselves render in tests.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// Nor the Web Animations API. A stub that never moves anything lets
// components that animate elements render in tests.
Element.prototype.animate ??= function () {
  return { cancel() {} } as Animation;
};

// jsdom has no media queries either. This stub matches nothing, so tests run
// as if no preference is set; mock it to test reduced motion.
globalThis.matchMedia ??= (query: string) =>
  ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent: () => false,
  }) as MediaQueryList;

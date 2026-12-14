/// <reference types="vitest/jsdom" />

import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// Node.js 26 exposes a localStorage getter that shadows jsdom's storage even when it returns undefined.
vi.stubGlobal("localStorage", jsdom.window.localStorage);

// Mock matchMedia for jsdom
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

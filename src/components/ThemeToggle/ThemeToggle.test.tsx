import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach, vi } from "vitest";
import ui from "../../../data/ui.json";
import { ThemeToggle } from "./ThemeToggle";

describe("ThemeToggle", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add("dark");
  });

  it("renders a button with accessible label", () => {
    render(<ThemeToggle labels={ui.en.theme} />);
    expect(screen.getByRole("button")).toHaveAccessibleName(/switch to .+ mode/i);
  });

  it("toggles theme on click", async () => {
    render(<ThemeToggle labels={ui.en.theme} />);
    const button = screen.getByRole("button");

    await userEvent.click(button);

    expect(localStorage.getItem("theme")).toBe("light");
    expect(document.documentElement.classList.contains("light")).toBe(true);
  });

  it("toggles back to dark on second click", async () => {
    render(<ThemeToggle labels={ui.en.theme} />);
    const button = screen.getByRole("button");

    await userEvent.click(button);
    await userEvent.click(button);

    expect(localStorage.getItem("theme")).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("releases the circular clip after each transition finishes", async ({ onTestFinished }) => {
    onTestFinished(() => {
      Reflect.deleteProperty(document, "startViewTransition");
      Reflect.deleteProperty(document.documentElement, "animate");
    });

    render(<ThemeToggle labels={ui.en.theme} />);
    const button = screen.getByRole("button");
    for (const theme of ["light", "dark", "light"]) {
      const finished = Promise.withResolvers<void>();
      const cancel = vi.fn();
      Object.assign(document, {
        startViewTransition(update: () => void) {
          update();
          return { ready: Promise.resolve(), finished: finished.promise };
        },
      });
      Object.assign(document.documentElement, { animate: () => ({ cancel }) });

      await userEvent.click(button);
      expect(document.documentElement.classList.contains(theme)).toBe(true);
      expect(cancel).not.toHaveBeenCalled();
      finished.resolve();
      await finished.promise;
      expect(cancel).toHaveBeenCalledOnce();
    }
  });
});

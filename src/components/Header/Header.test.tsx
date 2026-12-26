import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import ui from "../../../data/ui.json";
import { Header } from "./Header";

describe("Header", () => {
  afterEach(() => {
    history.replaceState(null, "", "/");
  });

  it("keeps the selected section when switching from English to Japanese", async () => {
    render(<Header locale="en" sections={ui.en.sections} theme={ui.en.theme} />);

    expect(screen.getByText("EN")).toHaveAttribute("aria-current", "page");
    const japanese = screen.getByRole("link", { name: "JA 日本語" });
    expect(japanese).toHaveTextContent("JA");
    expect(japanese).not.toHaveAttribute("aria-current");
    expect(japanese).toHaveAttribute("lang", "ja");
    expect(japanese).toHaveAttribute("href", "/ja/");

    await userEvent.click(screen.getByRole("link", { name: "Projects" }));
    await waitFor(() => expect(japanese).toHaveAttribute("href", "/ja/#projects"));
  });

  it("keeps Japanese home links local and returns to the same section in English", () => {
    history.replaceState(null, "", "/ja/#experience");
    render(<Header locale="ja" sections={ui.ja.sections} theme={ui.ja.theme} />);

    expect(screen.getByRole("link", { name: "@kokoichi206" })).toHaveAttribute("href", "/ja/");
    expect(screen.getByRole("link", { name: "職務経歴" })).toHaveAttribute("href", "#experience");
    expect(screen.getByText("JA")).toHaveAttribute("aria-current", "page");
    const english = screen.getByRole("link", { name: "EN English" });
    expect(english).toHaveTextContent("EN");
    expect(english).toHaveAttribute("href", "/#experience");
    expect(screen.getByRole("button")).toHaveAccessibleName(/モードに切り替える/);
  });

  it("keeps the privacy page across languages and links sections back to the portfolio", () => {
    render(
      <Header locale="ja" sections={ui.ja.sections} theme={ui.ja.theme} pagePath="privacy/" />,
    );
    expect(screen.getByRole("link", { name: "EN English" })).toHaveAttribute("href", "/privacy/");
    expect(screen.getByRole("link", { name: "プロジェクト" })).toHaveAttribute(
      "href",
      "/ja/#projects",
    );
  });
});

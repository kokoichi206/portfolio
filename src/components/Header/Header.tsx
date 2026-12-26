import { useEffect, useState } from "react";
import { homePath, languageNames, locales, type Locale } from "../../i18n";
import type { Labels } from "../../types/data";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";

interface HeaderProps {
  locale: Locale;
  pagePath?: string;
  sections: Labels["sections"];
  theme: Labels["theme"];
}

export const Header = ({ locale, sections, theme, pagePath = "" }: HeaderProps) => {
  const [hash, setHash] = useState("");

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border-dark/50 bg-bg-dark/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href={homePath(locale)}
          className="text-sm font-bold text-sakura-400 hover:text-sakura-300 [html.light_&]:text-sakura-700 transition-colors"
        >
          @kokoichi206
        </a>
        <nav className="hidden items-center gap-4 sm:flex md:gap-6">
          {Object.entries(sections).map(([id, section]) => (
            <a
              key={id}
              href={`${pagePath ? homePath(locale) : ""}#${id}`}
              className="text-sm text-neutral-400 transition-colors hover:text-neutral-100"
            >
              {section.title}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5 rounded-xl border border-border-dark bg-neutral-900 p-0.5 text-xs tracking-wide">
            {locales.map((lang) => {
              const code = lang.toUpperCase();
              return lang === locale ? (
                <span
                  key={lang}
                  lang={lang}
                  aria-current="page"
                  title={languageNames[lang]}
                  className="grid h-8 w-10 place-items-center rounded-lg bg-sakura-400 font-bold text-neutral-950 [html.light_&]:bg-sakura-700 [html.light_&]:text-white"
                >
                  {code}
                </span>
              ) : (
                <a
                  key={lang}
                  href={homePath(lang) + pagePath + hash}
                  lang={lang}
                  hrefLang={lang}
                  aria-label={`${code} ${languageNames[lang]}`}
                  className="grid h-8 w-10 place-items-center rounded-lg font-medium text-neutral-300 transition-colors hover:bg-neutral-800 hover:text-neutral-100"
                >
                  {code}
                </a>
              );
            })}
          </div>
          <ThemeToggle labels={theme} />
        </div>
      </div>
    </header>
  );
};

export const locales = ["en", "ja"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale = "en";

export const languageNames = {
  en: "English",
  ja: "日本語",
} satisfies Record<Locale, string>;

export const homePath = (locale: Locale) => (locale === defaultLocale ? "/" : `/${locale}/`);

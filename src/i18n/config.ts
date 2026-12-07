// Imported by astro.config.mjs too, so routing and types share one source of truth.
export const locales = ['en', 'es', 'fr'] as const;
export const defaultLocale = 'en';

export type Locale = (typeof locales)[number];

// Endonyms: a language is always listed in its own name, regardless of page locale.
export const localeNames: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
};

export const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && (locales as readonly string[]).includes(value);

// Numbers and dates follow the app's language, not the operating system's:
// a Polish UI on an English macOS must still show "1 234,5" and "18.10.2026".
// Every toLocaleString / toLocaleDateString / toLocaleTimeString call passes
// appLocale() (or localeFor(lang) where the language is not the UI's, e.g. an
// email in another language).

import type { Lang } from '../../shared/types';

// en-GB rather than en-US: day-first dates, like the Polish ones.
export const localeFor = (lang: Lang): string => (lang === 'pl' ? 'pl-PL' : 'en-GB');

let currentLocale = localeFor('pl');

/** Called by I18nProvider whenever the UI language is set. */
export function setAppLocale(lang: Lang): void {
  currentLocale = localeFor(lang);
}

export function appLocale(): string {
  return currentLocale;
}

import { es } from './es';
import { en } from './en';
import { pt } from './pt';
import { LOCALES, isLocale, type Dictionary, type Locale } from './types';

export const dictionaries: Record<Locale, Dictionary> = { es, pt, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? es;
}

export function pickLang(
  obj: { es: string; en?: string; pt?: string },
  locale: Locale
): string {
  if (locale === 'en' && obj.en) return obj.en;
  if (locale === 'pt' && obj.pt) return obj.pt;
  return obj.es;
}

export { LOCALES, isLocale };
export type { Dictionary, Locale };

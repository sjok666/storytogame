import { en, type Dict } from "./dictionaries/en";
import { zh } from "./dictionaries/zh";

export type Locale = "en" | "zh";
export const DEFAULT_LOCALE: Locale = "en";
export const COOKIE_NAME = "casefile-lang";
export type { Dict };

type Paths<T> = { [K in keyof T & string]: T[K] extends string ? K : `${K}.${Paths<T[K]>}` }[keyof T & string];
export type TranslationKey = Paths<Dict>;
export type UiError = { cause?: unknown; fallback: TranslationKey };
export type Variables = Record<string, string | number>;
export type Translate = (key: TranslationKey, vars?: Variables) => string;

export function getDictionary(locale: Locale): Dict {
  return locale === "zh" ? zh : en;
}

export function progressKey(step: keyof Dict["progress"], label: string): TranslationKey {
  // Preserve the compiler's alternate labels without exposing untranslated chrome.
  if (step === "validate" && label === en.progressVariants.repair) return "progressVariants.repair";
  if (step === "done" && label === en.progressVariants.demo) return "progressVariants.demo";
  if (step === "done" && label === en.progressVariants.unavailable) return "progressVariants.unavailable";
  return `progress.${step}`;
}

export function t(dict: Dict, key: TranslationKey, vars: Variables = {}): string {
  let value: unknown = dict;
  for (const part of key.split(".")) value = (value as Record<string, unknown>)[part];
  return (value as string).replace(/\{(\w+)\}/g, (match, name: string) => String(vars[name] ?? match));
}

// Unknown codes retain the server's message rather than hiding useful diagnostics.
export function errorMessage(error: unknown, translate: Translate, fallback: TranslationKey): string {
  if (error instanceof Error) {
    const code = "code" in error ? error.code : undefined;
    if (typeof code === "string" && Object.hasOwn(en.errors, code)) {
      return translate(`errors.${code as keyof Dict["errors"]}`);
    }
    return error.message;
  }
  return translate(fallback);
}

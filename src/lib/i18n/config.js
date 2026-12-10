export const LOCALES = ["en", "bn", "ar", "zh"];
/** Locales written right-to-left. */
export const RTL_LOCALES = ["ar"];
export const dirOf = (locale) => (RTL_LOCALES.includes(locale) ? "rtl" : "ltr");
export const DEFAULT_LOCALE = "en";
export const LOCALE_COOKIE = "plx_lang";
export const LOCALE_HEADER = "x-plx-lang";

export function isLocale(v) {
  return LOCALES.includes(v);
}

/** Approximate USD→BDT used only for the "≈ ৳" hint next to USD prices. */
export const USD_TO_BDT = 120;

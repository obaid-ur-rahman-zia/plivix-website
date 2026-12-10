"use client";

import { createContext, useCallback, useContext, useMemo } from "react";
import { useRouter } from "next/navigation";
import { dictionaries } from "@/lib/i18n/dictionary";
import { DEFAULT_LOCALE, LOCALE_COOKIE } from "@/lib/i18n/config";

const I18nContext = createContext({
  locale: DEFAULT_LOCALE,
  t: (k) => k,
  setLocale: () => {},
});

function lookup(dict, key) {
  return key.split(".").reduce((o, k) => (o == null ? o : o[k]), dict);
}

/* Text edited in the CMS (home_content.copy) arrives as flat dotted paths,
   e.g. { "heroV2.line1": "...", "processV2.steps.0.t": "..." }. Lay them over
   a copy of the built-in dictionary so t() returns arrays/objects with the
   edits inside too. Empty strings are ignored (= keep the default). */
function withOverrides(base, flat) {
  if (!flat || typeof flat !== "object") return base;
  const keys = Object.keys(flat).filter((k) => typeof flat[k] === "string" && flat[k].trim());
  if (!keys.length) return base;
  const out = structuredClone(base);
  for (const k of keys) {
    const parts = k.split(".");
    let o = out;
    for (let i = 0; i < parts.length - 1; i++) {
      if (o[parts[i]] == null || typeof o[parts[i]] !== "object") {
        o = null;
        break;
      }
      o = o[parts[i]];
    }
    // only replace text that exists in the dictionary: a stale key can't break the page
    if (o && typeof o[parts.at(-1)] === "string") o[parts.at(-1)] = flat[k];
  }
  return out;
}

export function I18nProvider({ locale, overrides, fallbackOverrides, children }) {
  const router = useRouter();
  const dict = useMemo(
    () => withOverrides(dictionaries[locale] || dictionaries[DEFAULT_LOCALE], overrides),
    [locale, overrides]
  );
  const fallbackDict = useMemo(
    () => withOverrides(dictionaries[DEFAULT_LOCALE], fallbackOverrides),
    [fallbackOverrides]
  );

  const t = useCallback(
    (key) => {
      const v = lookup(dict, key);
      if (v !== undefined) return v;
      const fb = lookup(fallbackDict, key);
      return fb !== undefined ? fb : key;
    },
    [dict, fallbackDict]
  );

  const setLocale = useCallback(
    (next) => {
      document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
      router.refresh();
    },
    [router]
  );

  const value = useMemo(() => ({ locale, t, setLocale }), [locale, t, setLocale]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}

/** Pick `field_bn` from a CMS row when the visitor is on Bengali and it is filled in. */
export function pick(row, field, locale) {
  if (!row) return "";
  if (locale === "bn") {
    const v = row[`${field}_bn`];
    if (Array.isArray(v) ? v.length : v) return v;
  }
  return row[field];
}

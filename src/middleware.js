import { NextResponse } from "next/server";
import { DEFAULT_LOCALE, LOCALE_COOKIE, LOCALE_HEADER, isLocale } from "@/lib/i18n/config";

/**
 * First visit: Bangladesh or a Bengali browser → "bn", Arab countries or an
 * Arabic browser → "ar", China/Taiwan/Hong Kong or a Chinese browser → "zh",
 * everyone else → "en". The choice is stored in a cookie so the visitor can
 * switch language and we never override their pick.
 */
export function middleware(request) {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  let locale = isLocale(saved) ? saved : null;
  const fresh = !locale;

  if (!locale) {
    const country = (
      request.headers.get("x-vercel-ip-country") ||
      request.headers.get("cf-ipcountry") ||
      ""
    ).toUpperCase();
    const accept = (request.headers.get("accept-language") || "").toLowerCase();
    const first = accept.split(",")[0].trim().slice(0, 2);
    const ARAB = ["SA", "AE", "QA", "KW", "BH", "OM", "EG", "JO", "LB", "IQ", "MA", "DZ", "TN", "LY", "YE", "SY", "SD", "PS"];
    const CHINESE = ["CN", "TW", "HK", "MO"];
    if (country === "BD") locale = "bn";
    else if (ARAB.includes(country)) locale = "ar";
    else if (CHINESE.includes(country)) locale = "zh";
    else if (!country && ["bn", "ar", "zh"].includes(first)) locale = first;
    else locale = DEFAULT_LOCALE;
  }

  const headers = new Headers(request.headers);
  headers.set(LOCALE_HEADER, locale);
  const res = NextResponse.next({ request: { headers } });
  if (fresh) {
    res.cookies.set(LOCALE_COOKIE, locale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  }
  return res;
}

export const config = {
  matcher: ["/((?!api|_next|plivix-manage|.*\..*).*)"],
};

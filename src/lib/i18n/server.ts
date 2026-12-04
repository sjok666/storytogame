import { cookies } from "next/headers";
import { COOKIE_NAME, DEFAULT_LOCALE, type Locale } from ".";

/**
 * English is the product default for every visitor, including browsers set to Chinese.
 * Only an explicit choice made with the language toggle (stored in a cookie) switches to Chinese.
 */
export async function getLocale(): Promise<Locale> {
  const cookie = (await cookies()).get(COOKIE_NAME)?.value;
  if (cookie === "en" || cookie === "zh") return cookie;
  return DEFAULT_LOCALE;
}

"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { COOKIE_NAME, getDictionary, t, type Locale, type Translate } from ".";

type I18n = { locale: Locale; t: Translate; setLocale: (locale: Locale) => void };
const LocaleContext = createContext<I18n | null>(null);

export function LocaleProvider({ initialLocale, children }: { initialLocale: Locale; children: React.ReactNode }) {
  const router = useRouter();
  const [locale, updateLocale] = useState(initialLocale);
  const translate = useCallback<Translate>((key, vars) => t(getDictionary(locale), key, vars), [locale]);
  const setLocale = useCallback((next: Locale) => {
    // 两套页面共用显式语言选择，禁用存储时仍保留 cookie。
    try { localStorage.setItem(COOKIE_NAME, next); } catch {}
    document.cookie = `${COOKIE_NAME}=${next}; Max-Age=31536000; Path=/; SameSite=Lax`;
    document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
    updateLocale(next);
    router.refresh();
  }, [router]);
  const value = useMemo(() => ({ locale, t: translate, setLocale }), [locale, translate, setLocale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useI18n(): I18n {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("LocaleProvider is required.");
  return context;
}

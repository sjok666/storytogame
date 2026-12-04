"use client";

import { useI18n } from "@/lib/i18n/client";

export default function LanguageToggle() {
  const { locale, setLocale } = useI18n();
  return (
    <div className="inline-flex rounded-lg bg-ink-700 p-1 kicker" role="group" aria-label="Language">
      {(["en", "zh"] as const).map((language) => (
        <button
          key={language}
          type="button"
          lang={language === "zh" ? "zh-CN" : "en"}
          aria-pressed={locale === language}
          onClick={() => setLocale(language)}
          className={`rounded-lg px-2 py-1 ${locale === language ? "text-paper" : "text-fog/80"}`}
        >
          {language === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

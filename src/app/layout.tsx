import { getDictionary, t as translate, type Dict } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { LocaleProvider } from "@/lib/i18n/client";
import LanguageToggle from "@/components/LanguageToggle";
import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/Brand";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const dict = getDictionary(await getLocale());
  return { title: dict.layout.title, description: dict.layout.description };
}

function Nav({ dict }: { dict: Dict }) {
  const t = (key: Parameters<typeof translate>[1]) => translate(dict, key);
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink-950/75 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <LogoMark size={30} />
          <span className="font-serif text-lg font-bold tracking-wide text-paper">{t("common.brand")}</span>
        </Link>
        <div className="flex items-center gap-1 text-sm">
          <Link className="rounded-lg px-3 py-1.5 text-fog/80 transition hover:bg-white/5 hover:text-paper" href="/">{t("layout.home")}</Link>
          <Link className="rounded-lg px-3 py-1.5 text-fog/80 transition hover:bg-white/5 hover:text-paper" href="/create">{t("layout.open")}</Link>
          <LanguageToggle />
        </div>
      </nav>
    </header>
  );
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const t = (key: Parameters<typeof translate>[1]) => translate(dict, key);
  return (
    <html lang={locale === "zh" ? "zh-CN" : "en"}>
      <body className="min-h-dvh antialiased">
        <LocaleProvider initialLocale={locale}>
          <Nav dict={dict} />
          <main className="mx-auto max-w-6xl px-4 pb-20">{children}</main>
          <footer className="border-t border-white/5 py-8 text-center text-xs text-mist">{t("layout.footer")}</footer>
        </LocaleProvider>
      </body>
    </html>
  );
}

import { getLocale } from "@/lib/i18n/server";
import { getDictionary, t as translate, type Translate } from "@/lib/i18n";
import Link from "next/link";
import { Mascot } from "@/components/Brand";
import FeaturedCases from "@/components/FeaturedCases";

export default async function Home() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const t: Translate = (key, vars) => translate(dict, key, vars);
  const DEMO_ID = locale === "en" ? "demo-night-bus" : "demo-lastnight";
  const STEPS = [
    {
      n: "01",
      title: t("home.step1"),
      body: t("home.step1Body"),
    },
    {
      n: "02",
      title: t("home.step2"),
      body: t("home.step2Body"),
    },
    {
      n: "03",
      title: t("home.step3"),
      body: t("home.step3Body"),
    },
  ];

  const FEATURES = [
    {
      icon: "⌖",
      title: t("home.feature1"),
      body: t("home.feature1Body"),
    },
    {
      icon: "☏",
      title: t("home.feature2"),
      body: t("home.feature2Body"),
    },
    {
      icon: "✎",
      title: t("home.feature3"),
      body: t("home.feature3Body"),
    },
    {
      icon: "¶",
      title: t("home.feature4"),
      body: t("home.feature4Body"),
    },
  ];


  return (
    <div className="pt-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[28px] border border-white/5 bg-ink-900">
        <div
          className="absolute inset-0 bg-cover bg-right opacity-90"
          style={{ backgroundImage: "url(/art/hero.webp)" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/10"
          aria-hidden="true"
        />
        <div className="relative max-w-2xl px-6 py-14 sm:px-12 sm:py-20">
          <p className="kicker text-lamp">{t("home.kicker")}</p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.1] font-bold text-paper sm:text-6xl">{t("home.headline")}<span className="block text-lamp">{t("home.inside")}</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-fog/85">{t("home.intro")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/play/${DEMO_ID}`} className="btn-primary px-6 py-3 text-sm">{t("home.playDemo")}<span aria-hidden="true">→</span>
            </Link>
            <Link href="/create" className="btn-ghost px-6 py-3 text-sm">{t("home.newCase")}</Link>
          </div>
          <p className="mt-4 text-xs text-mist">{t("home.demo")} <span className="font-serif italic text-fog">{t("home.demoTitle")}</span> {t("home.demoDetail")}</p>
        </div>
      </section>

      <FeaturedCases locale={locale} />

      {/* How it works */}
      <section className="mt-14">
        <p className="kicker text-mist">{t("home.how")}</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="panel p-6">
              <span className="font-mono text-sm text-lamp">{s.n}</span>
              <h2 className="mt-2 font-serif text-xl font-bold text-paper">{s.title}</h2>
              <p className="mt-2 text-sm leading-6 text-fog/75">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mt-14 grid items-center gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="kicker text-mist">{t("home.get")}</p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-paper">{t("home.rules")}</h2>
          <p className="mt-4 text-sm leading-7 text-fog/75">{t("home.rulesBody")}</p>
          <div className="mt-6 flex items-center gap-3">
            <Mascot size={56} mood="think" />
            <p className="text-sm text-fog/70">{t("home.hoot")}</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <div key={f.title} className="evidence p-5">
              <span className="font-serif text-2xl text-crimson">{f.icon}</span>
              <h3 className="mt-2 font-serif text-lg font-bold">{f.title}</h3>
              <p className="mt-1 text-sm leading-6 text-paper-ink/75">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="panel mt-14 flex flex-col items-start justify-between gap-4 p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-serif text-2xl font-bold text-paper">{t("home.secret")}</h2>
          <p className="mt-1 text-sm text-fog/70">{t("home.ctaBody")}</p>
        </div>
        <Link href="/create" className="btn-primary shrink-0 px-6 py-3 text-sm">{t("home.build")}</Link>
      </section>
    </div>
  );
}

import Link from "next/link";
import { featuredCases, featuredHref } from "@/lib/featured/catalog";
import type { Locale } from "@/lib/i18n";

export default function FeaturedCases({ locale }: { locale: Locale }) {
  const chinese = locale === "zh";
  return (
    <section className="mt-14" aria-labelledby="featured-cases">
      <h2 id="featured-cases" className="font-serif text-3xl font-bold text-paper">
        {chinese ? "精选案件" : "Featured cases"}
      </h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {featuredCases.map((item) => (
          <article key={item.slug} lang="en" className="panel flex flex-col overflow-hidden">
            <div
              aria-hidden="true"
              className="aspect-[16/8] border-b border-white/10 bg-ink-950 bg-cover bg-center"
              style={{ backgroundImage: `url(${item.cover})` }}
            />
            <div className="flex grow flex-col items-start p-5">
              <p className="kicker text-lamp">{item.genre} · {item.minutes} min</p>
              <h3 className="mt-2 font-serif text-2xl font-bold text-paper">{item.title}</h3>
              <p className="mt-1 text-xs text-mist">{item.byline}</p>
              <p className="mt-3 grow text-sm leading-6 text-fog/85">{item.description}</p>
              <Link href={featuredHref(item.slug)} className="btn-primary mt-5 px-4 py-2 text-sm" aria-label={`Play ${item.title}`}>
                Play case <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

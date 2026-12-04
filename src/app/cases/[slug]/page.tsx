import { notFound } from "next/navigation";
import { featuredCases } from "@/lib/featured/catalog";
import { openFeaturedCase } from "@/lib/featured/session";
import FeaturedPlayer from "./FeaturedPlayer";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = featuredCases.find((entry) => entry.slug === slug);
  return item ? { title: `${item.title} · Casefile`, description: item.description } : {};
}

export default async function FeaturedCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const initial = openFeaturedCase(slug);
  if (!initial) notFound();
  return <FeaturedPlayer key={slug} slug={slug} initial={initial} />;
}

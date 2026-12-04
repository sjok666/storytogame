// 固定案件共享同一份目录，供首页、搜索结果和播放器定位。
export const featuredCases = [
  {
    slug: "speckled-band", sourceId: "speckled-band", title: "The Speckled Band",
    byline: "Arthur Conan Doyle", genre: "Locked-room mystery", minutes: "12–18",
    cover: "/art/featured/helenroom.webp",
    description: "A woman in a veil, a locked bedroom, and a low whistle in the dark. Follow Helen Stoner back to Stoke Moran and work out what killed her sister.",
  },
  {
    slug: "lamplighter", sourceId: "lamplighter", title: "The Lamplighter",
    byline: "The Case Archive contributors", genre: "Family drama", minutes: "8–12",
    cover: "/art/featured/tower.webp",
    description: "A father keeps the harbor light burning. His daughter brings home a demolition agreement. You have one night to hear them both.",
  },
  {
    slug: "canterville", sourceId: "canterville", title: "The Canterville Ghost",
    byline: "Oscar Wilde", genre: "Gothic ghost story", minutes: "8–12",
    cover: "/art/featured/hall.webp",
    description: "A bloodstain keeps returning and chains rattle at midnight. Help Virginia discover what has kept the ghost at Canterville Chase for three centuries.",
  },
] as const;

export type FeaturedCase = (typeof featuredCases)[number];
export type FeaturedSlug = FeaturedCase["slug"];

export function featuredHref(slug: FeaturedSlug) {
  return `/cases/${slug}`;
}

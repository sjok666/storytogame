import type { Language } from "./types";

const genres = [
  { id: "mystery", terms: /^(?:悬疑|懸疑|推理|侦探|偵探|悬疑小说|懸疑小說|推理小说|推理小說|侦探小说|偵探小說|公案|公案小說|mystery(?: fiction| novels?)?|detective(?: fiction| stories| novels?)?|crime fiction|thriller(?:s)?)$/iu, topic: "detective", library: ["last-night-bus-zh", "speckled-band", "purloined-letter", "blue-cross", "red-headed-league"] },
  { id: "ghost", terms: /^(?:恐怖|灵异|靈異|志怪|鬼故事|horror(?: fiction| stories)?|ghost stories)$/iu, topic: "horror", library: ["canterville"] },
  { id: "fiction", terms: /^(?:小说|小說|短篇小说|短篇小說|小说故事|fiction|novels?|short stories)$/iu, topic: "fiction", library: ["last-night-bus-zh", "speckled-band", "purloined-letter", "blue-cross", "red-headed-league", "canterville", "lamplighter"] },
] as const;

export function findGenre(query: string) {
  return genres.find((genre) => genre.terms.test(query.normalize("NFKC").trim().replace(/\s+/g, " ")));
}

// 这里的书目指向已核验的维基文库正文，并用于主题搜索及没有文学分类的作品首页。
export const wikisourceWorks = {
  zh: [
    { title: "包公案", tags: ["mystery"], aliases: ["包公案"], excerpt: "以包拯审案为线索的古典公案小说，由多个独立案件组成。" },
    { title: "狄公傳", tags: ["mystery"], titleAliases: ["狄公传", "狄公案"], aliases: ["狄仁傑", "狄仁杰"], excerpt: "古典公案小说，讲述狄仁杰调查疑案、审问证人和追查真相的故事。" },
    { title: "施公案", tags: ["mystery"], aliases: ["施公案"], excerpt: "以施世纶为主角的清代公案小说，兼有地方奇案和侠义故事。" },
    { title: "三俠五義", tags: ["mystery"], titleAliases: ["三侠五义", "七侠五义", "七俠五義"], excerpt: "包拯查案、侠客助义的古典章回小说。" },
    { title: "聊齋志異", tags: ["ghost"], titleAliases: ["聊斋志异"], aliases: ["蒲松龄", "蒲松齡"], excerpt: "蒲松龄的文言短篇小说集，收录狐鬼异闻和人间故事。" },
    { title: "初刻拍案驚奇", tags: [], titleAliases: ["初刻拍案惊奇"], aliases: ["凌濛初"], excerpt: "凌濛初的拟话本小说集，按卷收录独立故事。" },
    { title: "紅樓夢", tags: [], titleAliases: ["红楼梦"], aliases: ["曹雪芹"], excerpt: "以贾府兴衰及贾宝玉、林黛玉等人物为主线的古典章回小说。" },
  ],
  en: [
    { title: "The Adventures of Sherlock Holmes", tags: ["mystery"], aliases: ["Arthur Conan Doyle", "Sherlock Holmes"], excerpt: "Arthur Conan Doyle’s first collection of Sherlock Holmes short stories." },
    { title: "The Moonstone", tags: ["mystery"], aliases: ["Wilkie Collins"], excerpt: "Wilkie Collins’s detective novel follows the disappearance of a diamond through several witnesses’ accounts." },
    { title: "The Canterville Ghost", tags: ["ghost"], aliases: ["Oscar Wilde"], excerpt: "Oscar Wilde’s ghost story about an American family that moves into a haunted English manor." },
  ],
} satisfies Record<Language, CatalogWork[]>;

export interface CatalogWork {
  title: string;
  tags: string[];
  aliases?: string[];
  titleAliases?: string[];
  excerpt: string;
}

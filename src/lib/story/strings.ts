import type { Language } from "@/lib/sources/types";
export const strings = {
  en: {
    absent: "That person is not here.", guarded: "I need to see some evidence before I can discuss that.", unknown: "I don't know. Try asking about something I witnessed.",
    on_track: "The evidence supports your direction. Keep following the connections.", partial: "There is a connection, but an important link is missing.", off_track: "The evidence does not support that theory yet.",
    report: (type: string, pct: number) => type === "TRUE" ? `You reconstructed ${pct}% of the case and connected the decisive evidence. Understanding the route also means recognising the choices that shaped it.` : type === "NORMAL" ? `You recovered ${pct}% of the truth. The outline is there, but some connections still need another look.` : `You leave with ${pct}% of the truth. Revisit the witnesses and compare their accounts with the physical evidence.`,
  },
  zh: {
    absent: "这里没有这个人。", guarded: "你得先拿出一些证据，我才能谈这件事。", unknown: "这个我不清楚，问问我亲眼见过的事吧。",
    on_track: "证据支持这个方向，继续追查其中的联系。", partial: "有些联系，但还缺重要的一环。", off_track: "目前的证据还不支持这个推断。",
    report: (type: string, pct: number) => type === "TRUE" ? `你还原了${pct}%的真相，连接了决定性的证据。理解这条路线，也意味着看见塑造它的选择。` : type === "NORMAL" ? `你还原了${pct}%的真相，已经摸到轮廓，但有些联系仍值得重看。` : `你带着${pct}%的真相离开。再去听听证人，并把他们的说法与实物证据对照。`,
  },
} satisfies Record<Language, object>;

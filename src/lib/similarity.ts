const stopwords = new Set("a an the and or but if in on at to of for from with by is am are was were be been being this that these those it its i you he she they we my your his her their our as had has have do does did not so then than into out up down would could should can will just".split(" "));
function tokens(text: string): Set<string> {
  if (/[\u3400-\u9fff]/.test(text)) {
    const clean = text.replace(/[^\p{L}\p{N}]/gu, "");
    return new Set(Array.from({ length: Math.max(0, clean.length - 1) }, (_, i) => clean.slice(i, i + 2)));
  }
  // Normalize common inflections without adding a language-model dependency.
  return new Set((text.toLowerCase().match(/[a-z]+/g) ?? []).filter(w => !stopwords.has(w)).map(w => {
    if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3).replace(/([b-df-hj-np-tv-z])\1$/, "$1");
    if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2).replace(/([b-df-hj-np-tv-z])\1$/, "$1");
    if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
    return w;
  }));
}
function counts(a: string, b: string) {
  const A = tokens(a), B = tokens(b);
  let intersection = 0;
  for (const value of A) if (B.has(value)) intersection++;
  return { a: A.size, b: B.size, intersection };
}
export function similarity(a: string, b: string) { const n = counts(a, b); return n.intersection / (n.a + n.b - n.intersection || 1); }
export function overlap(a: string, b: string) { const n = counts(a, b); return n.intersection / (Math.min(n.a, n.b) || 1); }

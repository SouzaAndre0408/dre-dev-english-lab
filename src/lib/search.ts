/** ignora maiúsculas, acentos e apóstrofo curvo */
export const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/[’‘]/g, "'").toLowerCase().trim();

export type Entry = { kind: string; title: string; detail: string; to: string };

/** todas as palavras precisam aparecer; título que combina vem primeiro */
export function search<T extends Entry>(entries: T[], query: string, limit = 12): T[] {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return entries
    .map((entry) => {
      const title = fold(entry.title);
      const all = `${title} ${fold(entry.detail)} ${fold(entry.kind)}`;
      const score = !words.every((w) => all.includes(w)) ? 0 : title.startsWith(words[0]) ? 3 : words.every((w) => title.includes(w)) ? 2 : 1;
      return { entry, score };
    })
    .filter((r) => r.score)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.entry);
}

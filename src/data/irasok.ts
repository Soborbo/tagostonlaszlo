import { getCollection, type CollectionEntry } from 'astro:content';

export type Iras = CollectionEntry<'irasok'>;
export const kisKep = (fajl: string) => `/images/irasok/kicsi/${fajl}`;
export const nagyKep = (fajl: string) => `/images/irasok/${fajl}`;
export const perc = (szavak: number) => Math.max(1, Math.round(szavak / 200));
export function olvasasiIdo(szavak: number) {
  const p = perc(szavak);
  return p < 90 ? `${p} perc` : `${Math.round(p / 60)} óra`;
}
export function evSzoveg(d: Iras['data']) {
  if (!d.ev) return '';
  return d.evPontos ? `${d.ev}` : `${d.ev} vagy korábban`;
}
export const irasMeta = (d: Iras['data'], olvasas = false) =>
  [d.mufaj, evSzoveg(d), olvasasiIdo(d.szavak) + (olvasas ? ' olvasás' : '')].filter(Boolean).join(', ');
/** A témák, a leggyakoribb elöl. */
export function temaLista(l: Iras[]) {
  const db = new Map<string, number>();
  for (const t of l.flatMap((i) => i.data.temak)) db.set(t, (db.get(t) ?? 0) + 1);
  return [...db].sort((a, b) => b[1] - a[1] || abc.compare(a[0], b[0]));
}
const abc = new Intl.Collator('hu');
export async function mindenIras() {
  const l = await getCollection('irasok');
  return l.sort((a, b) => (a.data.valogatas ?? 9999) - (b.data.valogatas ?? 9999) || abc.compare(a.data.title, b.data.title));
}
export function kotetIrasai(l: Iras[], id: string) {
  const s = (i: Iras) => i.data.kotetek.find((k) => k.id === id)?.sorrend ?? 0;
  return l.filter((i) => i.data.kotetek.some((k) => k.id === id)).sort((a, b) => s(a) - s(b));
}

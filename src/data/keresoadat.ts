import type { Iras } from './irasok';
import { nagyKep } from './irasok';
import type { Kotet } from './kotetek';

/** Schema.org adatok a keresőknek: a szerző, az írások és a kötetek. */
const honlap = 'https://tagostonlaszlo.hu';
const abs = (ut: string) => new URL(ut, honlap).href;
const szerzo = { '@id': `${honlap}/#szerzo` };

export const szerzoAdat = {
  '@type': 'Person',
  ...szerzo,
  name: 'T. Ágoston László',
  jobTitle: ['író', 'újságíró'],
  birthDate: '1942-10-14',
  birthPlace: { '@type': 'Place', name: 'Tass' },
  deathDate: '2017-07-13',
  nationality: { '@type': 'Country', name: 'Magyarország' },
  image: abs('/images/Tagyostonlaszlo.jpg'),
  url: abs('/eletrajz/'),
};
export const honlapAdat = { '@type': 'WebSite', '@id': `${honlap}/#honlap`, url: honlap, name: 'T. Ágoston László', inLanguage: 'hu', about: szerzo };

export const kotetAdat = (k: Kotet, ut: string) => ({
  '@type': 'Book',
  '@id': abs(ut),
  url: abs(ut),
  name: k.cim,
  inLanguage: 'hu',
  author: szerzo,
  ...(k.borito && { image: abs(k.borito) }),
});

export function irasAdat({ id, data: d }: Iras, konyv?: Kotet) {
  if (konyv) return kotetAdat(konyv, `/irasok/${id}/`);
  return {
    '@type': d.mufaj === 'novella' ? 'ShortStory' : 'CreativeWork',
    '@id': abs(`/irasok/${id}/`),
    url: abs(`/irasok/${id}/`),
    name: d.title,
    genre: d.mufaj,
    inLanguage: 'hu',
    // Az interjút és az életrajzot más írta róla.
    ...(['interjú', 'életrajz'].includes(d.mufaj) ? { about: szerzo } : { author: szerzo }),
    ...(d.ajanlo && { abstract: d.ajanlo }),
    ...(d.temak.length > 0 && { keywords: d.temak.join(', ') }),
    ...(d.ev && d.evPontos && { dateCreated: `${d.ev}` }),
    ...(d.kepek[0] && { image: abs(nagyKep(d.kepek[0].fajl)) }),
    ...(d.kotetek.length > 0 && { isPartOf: d.kotetek.map((k) => ({ '@id': abs(`/konyvek/${k.id}/`) })) }),
  };
}

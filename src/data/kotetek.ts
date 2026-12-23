export interface Kotet {
  id: string;
  cim: string;
  ev: number;
  tipus: string;
  borito?: string;
  /** A honlapon rendelhetőként feltüntetett, megjelent könyv. */
  rendelheto?: boolean;
  /** Ha a kötet egyetlen mű, annak az azonosítója. */
  mu?: string;
}

/** A kötetek és bennük az írások sorrendje a szerző saját összeállítását követi. */
export const kotetek: Kotet[] = [
  { id: 'hazatert-liliomok', cim: 'Hazatért liliomok', ev: 2017, tipus: 'emlékkötet', borito: '/images/hazatertliliomok.jpg', rendelheto: true },
  { id: 'menedek', cim: 'Menedék', ev: 2017, tipus: 'novellák' },
  { id: 'harangszo-elott', cim: 'Harangszó előtt', ev: 2017, tipus: 'novellák' },
  { id: 'pacsirta-a-diofan', cim: 'Pacsirta a diófán', ev: 2016, tipus: 'novellák', borito: '/images/posts/pacsirta.jpg' },
  { id: 'durci', cim: 'Durci', ev: 2016, tipus: 'macskatörténetek' },
  { id: 'tapicskolo', cim: 'Tapicskoló', ev: 2014, tipus: 'novellák', borito: '/images/boritok/tapicskolo.webp', rendelheto: true },
  { id: 'napijegy-a-holtagra', cim: 'Napijegy a holtágra', ev: 2014, tipus: 'horgásztörténetek', borito: '/images/boritok/napijegy-a-holtagra.webp', rendelheto: true },
  { id: 'arany-betuk-a-kartonlapon', cim: 'Arany betűk a kartonlapon', ev: 2014, tipus: 'novellák' },
  { id: 'a-kiraly-nem-meztelen', cim: 'A király nem meztelen', ev: 2013, tipus: 'humoros írások', borito: '/images/boritok/a-kiraly-nem-meztelen.webp' },
  { id: 'harom-drama', cim: 'Három dráma', ev: 2013, tipus: 'drámák' },
  { id: 'a-negylabu-ember', cim: 'A négylábú ember', ev: 2012, tipus: 'novellák', borito: '/images/boritok/a-negylabu-ember.webp' },
  { id: 'a-bicskafalo-csuka', cim: 'A bicskafaló csuka', ev: 2011, tipus: 'történetek gyerekeknek', borito: '/images/boritok/a-bicskafalo-csuka.webp' },
  { id: 'nomos-tassi-novellak', cim: 'Nömös tassi novellák', ev: 2011, tipus: 'novellák', borito: '/images/boritok/nomos-tassi-novellak.webp' },
  { id: 'tukorponty-a-harangozonak', cim: 'Tükörponty a harangozónak', ev: 2011, tipus: 'novellák' },
  { id: 'csendelet-tigrissel', cim: 'Csendélet tigrissel', ev: 2010, tipus: 'állattörténetek', borito: '/images/boritok/csendelet-tigrissel.webp' },
  { id: 'tuzpiros-rozsak-aginak', cim: 'Tűzpiros rózsák Áginak', ev: 2010, tipus: 'novellák' },
  { id: 'bumerang', cim: 'Bumeráng', ev: 2009, tipus: 'novellák', borito: '/images/boritok/bumerang.webp', rendelheto: true },
  { id: 'eltekozolt-evek', cim: 'Eltékozolt évek', ev: 2008, tipus: 'novellák', borito: '/images/boritok/eltekozolt-evek.webp' },
  { id: 'a-ket-lenkey', cim: 'A két Lenkey', ev: 2007, tipus: 'történelmi regény', borito: '/images/A_két_lenkey.jpg', rendelheto: true, mu: 'a-ket-lenkey' },
];
export const kotetNev = Object.fromEntries(kotetek.map((k) => [k.id, k.cim]));

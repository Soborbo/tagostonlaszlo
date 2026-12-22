import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const kep = z.object({
  fajl: z.string(),
  alt: z.string(),
  szerzo: z.string().optional(),
  szerzoUrl: z.string().optional(),
  oldal: z.string().optional(),
  forras: z.string().optional(),
});

const irasok = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/irasok' }),
  schema: z.object({
    title: z.string(),
    alcim: z.string().optional(),
    ajanlo: z.string().optional(),
    mufaj: z.string(),
    temak: z.array(z.string()).default([]),
    kulcsszavak: z.array(z.string()).default([]),
    /** Az írás éve; ha evPontos hamis, akkor a legkorábbi fennmaradt változat éve. */
    ev: z.number().optional(),
    evPontos: z.boolean().default(false),
    /** A cselekmény kora. */
    kor: z.string().optional(),
    helyszin: z.string().optional(),
    korosztaly: z.string().optional(),
    kotetek: z.array(z.object({ id: z.string(), sorrend: z.number() })).default([]),
    szavak: z.number(),
    /** Helyezés a szerkesztői válogatásban (1 = legelöl). */
    valogatas: z.number().optional(),
    jelzes: z.array(z.string()).default([]),
    kepek: z.array(kep).default([]),
    /** Hosszú mű: a szövege a fejezetek gyűjteményben van. */
    fejezetes: z.boolean().default(false),
  }),
});

const fejezetek = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/fejezetek' }),
  schema: z.object({ title: z.string(), mu: z.string(), sorrend: z.number(), szavak: z.number() }),
});

export const collections = { irasok, fejezetek };

import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { mindenIras, kotetIrasai } from '../data/irasok';
import { kotetek } from '../data/kotetek';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const irasok = await mindenIras();
  const fejezetek = await getCollection('fejezetek');
  const utak = [
    '/', '/eletrajz', '/irasok', '/konyvek', '/kapcsolat',
    ...irasok.map((i) => `/irasok/${i.id}`),
    ...fejezetek.map((f) => `/irasok/${f.data.mu}/${f.id.split('/').pop()}`),
    ...kotetek.filter((k) => !k.mu && kotetIrasai(irasok, k.id).length > 1).map((k) => `/konyvek/${k.id}`),
  ];
  const sorok = utak.map((u) => `<url><loc>${new URL(u, site).href.replace(/([^/])$/, '$1/')}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sorok}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

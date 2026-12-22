// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';
import redirects from './src/data/atiranyitasok.json' with { type: 'json' };

export default defineConfig({
  site: 'https://tagostonlaszlo.hu',
  output: 'static',
  redirects,
  adapter: cloudflare(),
  vite: {
    plugins: [tailwindcss()],
  },
});

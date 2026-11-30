import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import cloudflare from '@astrojs/cloudflare';
import keystatic from '@keystatic/astro';

const isDev = process.argv.includes('dev');

export default defineConfig({
  site: 'https://dev.xiaohanchen.cc',
  output: 'static',
  ...(isDev
    ? {}
    : {
        adapter: cloudflare({
          imageService: 'passthrough',
        }),
      }),
  integrations: [react(), keystatic()],
});

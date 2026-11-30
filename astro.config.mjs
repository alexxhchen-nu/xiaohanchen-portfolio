import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import cloudflare from '@astrojs/cloudflare';
import keystatic from '@keystatic/astro';

const isDev = process.argv.includes('dev');

export default defineConfig({
  site: 'https://dev.xiaohanchen.cc',
  output: 'static',
  // Neither the portfolio nor Keystatic uses Astro sessions; disabling them
  // prevents @astrojs/cloudflare from injecting a SESSION KV binding that
  // breaks Cloudflare Workers Builds PR previews (`wrangler preview` error 10021).
  session: false,
  ...(isDev
    ? {}
    : {
        adapter: cloudflare({
          imageService: 'passthrough',
        }),
      }),
  integrations: [react(), keystatic()],
});

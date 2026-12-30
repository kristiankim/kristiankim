import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'server',
  adapter: vercel(),
  security: {
    // Astro rejects form posts (the case study password) from hosts it doesn't know.
    allowedDomains: [
      { protocol: 'https', hostname: 'kristiankim.com' },
      { protocol: 'https', hostname: 'www.kristiankim.com' },
      { protocol: 'https', hostname: '**.vercel.app' },
    ],
  },
});

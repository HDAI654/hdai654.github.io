import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import profile from './src/data/profile.json' with { type: 'json' };

export default defineConfig({
  // This is a GitHub Pages user site: https://hdai654.github.io
  // When using a custom domain later, update profile.json and add public/CNAME.
  site: profile.siteUrl,
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});

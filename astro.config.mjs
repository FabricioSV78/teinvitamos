import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || 'https://teinvitamos.pages.dev',
  devToolbar: { enabled: false },
});

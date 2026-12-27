import { defineConfig } from 'astro/config';

// Set SITE_URL (for example https://yourdomain.com) in Cloudflare Pages
// to turn on canonical and social-sharing URLs.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
});

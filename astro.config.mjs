import { defineConfig, fontProviders } from 'astro/config';

// Fontshare's licence allows self-hosting but not redistribution, so the font files are
// downloaded at build time and must never be committed to this public repository.
const fontshare = (name, cssVariable, weights) => ({
  provider: fontProviders.fontshare(),
  name,
  cssVariable,
  weights,
  styles: ['normal'],
  // Bangla comes from Hind Siliguri, by the same foundry.
  fallbacks: ['Hind Siliguri', 'sans-serif'],
});

// Set SITE_URL (for example https://yourdomain.com) in the Cloudflare build variables
// to turn on canonical and social-sharing URLs.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  fonts: [
    fontshare('Gambarino', '--display', [400]),
    fontshare('General Sans', '--font', [400, 500, 600]),
    // Bangla headline. One condensed Black style cut from Noto Serif Bengali (OFL, see the licence beside the file), so it can be committed.
    {
      provider: fontProviders.local(),
      name: 'Noto Serif Bengali Condensed',
      cssVariable: '--headline-bn',
      fallbacks: ['Hind Siliguri', 'sans-serif'],
      options: { variants: [{ weight: 900, style: 'normal', src: ['./src/assets/fonts/noto-serif-bengali-condensed-900.woff2'] }] },
    },
  ],
});

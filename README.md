# Triprove

One-page Astro site. Fully static: no server, database or API keys.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
```

## Before launch

- `src/config.ts`: add your WhatsApp number and/or email. The enquiry form cannot send until one is set.
- `src/data/destinations.ts`: day counts, hotel areas and visa types are examples. Check them against what you sell and the current visa rules.
- Read the copy in `src/components/` and confirm you can keep each promise it makes.

## Deploy to Cloudflare

The Cloudflare project is a Worker that serves static files. `wrangler.jsonc` tells it to upload `dist/`.

1. Push to the connected GitHub repository. Each push to `main` builds and deploys.
2. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
3. In the project's build settings, add the build variable `SITE_URL` with your full domain, such as `https://yourdomain.com`. This turns on canonical and social-sharing tags. Redeploy after adding it.
4. After the first deploy, add your domain to the project as a custom domain. The domain's DNS must be on Cloudflare.

Gambarino and General Sans come from Fontshare. Astro downloads them during the build, so the build needs internet access. Do not commit those two font files: their licence forbids redistribution and this repository is public. The Bangla headline font, one style cut from Noto Serif Bengali, is different: it is under the Open Font License and lives in `src/assets/fonts` with its licence. It contains Bangla characters only.

Node is pinned in `.nvmrc`, which the Cloudflare build reads.

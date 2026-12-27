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

## Deploy to Cloudflare Pages

1. Push this folder to a GitHub repository.
2. In Cloudflare, create a Pages project connected to that repository.
3. Framework preset: Astro. Build command: `npm run build`. Output directory: `dist`.
4. Add the environment variable `SITE_URL` with your full domain, such as `https://yourdomain.com`. This turns on canonical and social-sharing tags.
5. After the first deploy, open Custom domains in the Pages project and add your domain. If its DNS is already on Cloudflare, the record is added for you after you confirm.

Node is pinned in `.nvmrc`, which Cloudflare Pages reads.

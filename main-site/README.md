# Main Site (Astro)

This directory contains the Astro app for my personal site.

## Local development

From this directory:

```bash
npm install
npm run dev
```

## Cloudflare Pages deployment

This app is configured for static output and is compatible with Cloudflare Pages.

### Build settings (Cloudflare Pages UI)

- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory (monorepo):** `main-site`

### Node version

Use Node.js 20+ for best compatibility with Astro 5.

### Environment variable (recommended)

Set `SITE_URL` in Cloudflare Pages (for example, `https://your-domain.com`) so canonical tags, `robots.txt`, and `sitemap.xml` use your production domain.

### Security and cache headers

Cloudflare Pages reads the `public/_headers` file in this project. It is configured with baseline security headers (CSP, HSTS, `X-Content-Type-Options`, etc.) and cache policies for static assets.

### Optional: deploy with Wrangler CLI

`wrangler.toml` is included with `pages_build_output_dir = "./dist"`.

```bash
npm run build
npx wrangler pages deploy dist
```

## Scripts

| Command | Action |
| :-- | :-- |
| `npm run dev` | Start local dev server |
| `npm run build` | Build static site to `dist/` |
| `npm run preview` | Preview production build locally |

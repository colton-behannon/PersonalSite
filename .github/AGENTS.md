# Copilot Instructions

## Project Overview

Personal portfolio site for a Data Scientist / AI Engineer. Built with **Astro 5 (static output)** and styled with **NES.css** for a retro 8-bit aesthetic. The monorepo root holds orchestration files; all Astro source lives in `main-site/`.

## Repository Structure

```
PortfolioSite/
├── main-site/          # All Astro source code — work here
│   ├── src/
│   │   ├── content/thoughts/   # Blog posts as Markdown files
│   │   ├── layouts/BaseLayout.astro  # Single shared layout
│   │   └── pages/              # .astro and .md page files
│   ├── public/                 # Static assets (resume.pdf, favicon.svg, avatar)
│   ├── Dockerfile              # Multi-stage: Node build → nginx:alpine serve
│   └── wrangler.toml           # Cloudflare Pages deploy config
├── docker-compose.yml          # Self-hosted: maps port 8080→80
└── DESIGN.md                   # Architectural decisions and rationale
```

## Developer Workflows

All commands run from `main-site/`:

```bash
npm run dev      # Dev server at http://localhost:4321
npm run build    # Static build to dist/
npm run preview  # Preview production build locally
```

**Cloudflare Pages deploy** (from `main-site/`):
```bash
npm run build && npx wrangler pages deploy dist
```

## Key Conventions

### Adding Blog Posts
Create a Markdown file in `main-site/src/content/thoughts/`. Required frontmatter (enforced by Zod schema in `src/content/config.ts`):
```markdown
---
title: 'Post Title'
description: 'One-sentence summary.'
pubDate: 'YYYY-MM-DD'
updatedDate: 'YYYY-MM-DD'   # optional
heroImage: '/path/to/img'   # optional
---
```
The `[...slug].astro` dynamic route renders all posts automatically; no routing changes needed.

### Styling Pattern
- **NES.css classes** (`nes-container is-dark with-title`, `nes-btn is-primary`, `nes-badge`) provide the retro look — use them for all UI components.
- **Headers** use `Press Start 2P` (pixel font, loaded via `@fontsource/press-start-2p`). Body text uses system sans-serif for readability.
- Global styles live in `BaseLayout.astro` `<style is:global>` — avoid duplicating them in page files.
- Dark background: `#212529`. Content max-width: `980px` via `.container` class.

### Layout Usage
Every page wraps in `<BaseLayout title="..." description="...">`. Optional props: `ogImage`, `noindex`.
```astro
<BaseLayout title="Page | Colton Behannon" description="...">
  <!-- page content -->
</BaseLayout>
```

### Site URL / Canonical Tags
`SITE_URL` env var drives canonical URLs, OG tags, `robots.txt`, and `sitemap.xml`. In development it falls back to `https://example.com`. Set it in Cloudflare Pages dashboard for production.

### Static Utility Pages
`robots.txt.ts` and `sitemap.xml.ts` are TypeScript API routes that generate plain-text responses — they are not HTML pages. Follow the same `APIRoute` pattern when adding similar programmatic routes.

## Deployment

**Cloudflare Pages** — push triggers build; root dir `main-site`, build command `npm run build`, output `dist`. Set `SITE_URL` in the Cloudflare Pages dashboard for production canonical URLs.

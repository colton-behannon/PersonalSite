# Portfolio Site

A retro-themed portfolio website for a Data Scientist / AI Engineer, built with **Astro** and **NES.css**.

## 🎮 Features

*   **Tech Stack:** Astro (v5.0+), TypeScript, Docker.
*   **Style:** 8-bit / Retro aesthetic using [NES.css](https://nostalgic-css.github.io/NES.css/).
*   **Content:**
    *   **Home:** Hero section with pixel-art avatar.
    *   **About:** RPG-style "Skill Tree" and stats.
    *   **Thoughts:** Markdown-based blog with Content Collections.
    *   **Resume:** Embedded PDF viewer.

## 🛠️ Development

### Prerequisites
*   Node.js (v18+)
*   Docker (optional, for production build)

### Local Setup
1.  Clone the repository:
    ```bash
    git clone https://github.com/colton-behannon/PortfolioSite.git
    cd PortfolioSite/main-site
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the dev server:
    ```bash
    npm run dev
    ```
    Visit `http://localhost:4321` to see the site.

## 🚀 Deployment (Cloudflare Pages)

1.  Create a new Cloudflare Pages project and connect this repository.
2.  Configure build settings:
    *   **Root directory:** `main-site`
    *   **Build command:** `npm run build`
    *   **Build output directory:** `dist`
3.  Deploy.

> The Astro app is configured for static output and is compatible with Cloudflare Pages.

## 🚀 Deployment (Self-Hosted)

This project is designed to run on a home server (Ubuntu) using Docker Compose.

1.  **Build and Run:**
    From the project root (where `docker-compose.yml` is):
    ```bash
    docker-compose up --build -d
    ```

2.  **Access:**
    The site will be available at `http://localhost:8080` (or your server's IP).

## 📂 Project Structure

```text
/
├── main-site/           # Astro Source Code
│   ├── public/          # Static assets (resume.pdf, avatar.png)
│   ├── src/
│   │   ├── content/     # Blog posts (Markdown)
│   │   ├── layouts/     # Base layouts
│   │   └── pages/       # Site pages (.astro)
│   └── Dockerfile       # Production build config
├── docker-compose.yml   # Orchestration
└── DESIGN.md            # Design decisions & plan
```

## 📝 License

MIT

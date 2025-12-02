# Portfolio Website Design Document

## 1. Overview
A professional portfolio website for a Data Scientist / AI Engineer, hosted on a home Ubuntu Server. The site combines professional content with a retro "8-bit" aesthetic.

## 2. Technology Stack
*   **Framework:** [Astro](https://astro.build/) (v5.0+)
    *   Chosen for performance, static site generation (SSG) capabilities, and modern developer experience.
*   **Styling:** [NES.css](https://nostalgic-css.github.io/NES.css/) + Custom CSS
    *   Provides the 8-bit/retro look (pixelated borders, buttons).
    *   Used as accents to maintain readability and professionalism.
*   **Language:** TypeScript / JavaScript
*   **Deployment:** Docker + Nginx (Self-hosted)

## 3. Content Strategy
The site serves as an informational hub.

*   **Home:** Hero section, introduction, links to socials.
*   **About:** Professional background, skills, interests (Fantasy, Video Games).
*   **Thoughts (Blog):** Irregular technical or personal thoughts.
    *   Implementation: Astro Content Collections (`src/content/thoughts/*.md`).
*   **Resume:** Dedicated page displaying the PDF resume.
    *   Implementation: Native HTML `<object>` tag for PDF embedding.

## 4. Visual Style
*   **Theme:** "Professional Retro"
*   **Typography:**
    *   **Headers:** Pixel font (e.g., "Press Start 2P" or similar).
    *   **Body:** Clean Sans-Serif (System fonts or Roboto) for readability.
*   **Components:**
    *   NES.css containers for sections.
    *   Pixelated buttons for actions.
    *   8-bit icons/avatars.

## 5. Workflow
1.  **Development:** Local development in VS Code.
2.  **Content Updates:** Add Markdown files to `src/content/`.
3.  **Deployment:** Push to GitHub -> Pull on Server -> Rebuild Docker Container.

## 6. Project Structure
```text
/
├── public/
│   └── resume.pdf       # Static assets
├── src/
│   ├── components/      # Reusable UI (Header, Footer, RetroCard)
│   ├── content/
│   │   └── thoughts/    # Blog posts (Markdown)
│   ├── layouts/         # BaseLayout, PostLayout
│   └── pages/           # index.astro, about.astro, resume.astro
├── Dockerfile           # Production build
└── docker-compose.yml   # Orchestration
```

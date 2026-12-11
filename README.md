# Oğuz Kaan Özsoy

Personal portfolio for a engineer, AI architect, and tech entrepreneur.

Live site: https://alfapigeon.github.io/portfolio/

## Stack

- Astro
- React
- Tailwind CSS
- shadcn/ui

## Local setup

```bash
pnpm install
pnpm dev
```

Open http://localhost:4321

## Customize quickly

- Edit profile/content in `src/data/resume.tsx`
- Pages: Home (`src/pages/index.astro`), Security (`src/pages/security.astro`), Experience (`src/pages/experience.astro`), Projects (`src/pages/projects/index.astro`), Blog (`src/pages/blog/`). Dock links come from `DATA.navbar`; section copy and on/off switches from `DATA.sections`.
- CVEs: facts (score, product, timeline) go in `DATA.security.cves`; each CVE gets a page at `/security/<cve-id>`, and its write-up goes in `src/content/cves/<cve-id-in-lowercase>.mdx`
- Update site metadata in `src/data/config.ts`
- Replace the profile image in `public/profile-image.jpeg`
- GitHub Pages publishes the generated `docs` folder

## Contact

- Email: oguzkaan.ozsoy@gmail.com
- Phone: +90 535 559 50 19
- GitHub: https://github.com/AlfaPigeon
- Linktree: https://oguzkaan.carrd.co

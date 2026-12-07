# iliyaan.github.io

Personal site built on the [My Scholar](https://github.com/mychiffonn/myscholar) Astro theme.
The previous hand-written static site is kept in `legacy/`.

## Develop

    pnpm install
    pnpm dev        # http://localhost:4321
    pnpm build      # outputs dist/

## Where things live

- `src/site.config.ts`: name, tagline, links, nav, home-page sections
- `src/content/about.md`: home-page text
- `src/content/blog/*.md`: blog posts (images in `src/content/blog/assets/`)
- `src/content/projects/`, `src/content/publications/main.bib`, `src/content/experience.json`,
  `src/content/updates/`: empty for now; fill them and raise the counts in `SITE.home` to show them
- `public/files/`: CV and other downloads
- `public/posts/*.html`, `public/blog.html`: redirects from the old URLs

See `docs/CUSTOMIZATION.md` for the theme's full guide.

## Deploy

`.github/workflows/deploy.yml` builds and deploys on push to `main`. In the repo's
Settings → Pages, set **Source** to **GitHub Actions**.

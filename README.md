# Sahan Randika Kalutarage

A React and TypeScript portfolio for [shnrndk.github.io](https://shnrndk.github.io/). Vite produces a static site with Tailwind CSS, Motion and Lucide icons. The production build includes pre-rendered content, so all research, career history, publications and links remain readable with scripts disabled.

## Local preview

Open [docs/index.html](docs/index.html) directly for the packaged copy. Use the preview server to test file downloads and clipboard access under browser security rules. Use Node.js 24 with npm for development.

```sh
npm ci
npm run dev
```

To check TypeScript, build the production site and preview it locally, run the following.

```sh
npm run build
npm run preview
```

Use the local URL printed by Vite. The build replaces the generated `docs/` and `.render/` directories. Edit source files outside those directories.

## Update the profile

- **Profile and links** — [src/profile.ts](src/profile.ts) contains the biography, social links, jobs, research, papers, degrees, skills and achievements. The brief personal narrative and component layouts are in [src/App.tsx](src/App.tsx). The internship notice disappears on June 1, 2027 in the visitor’s local time. Change both the season and date in `person.internship` for another cycle.
- **Photo** — Replace `public/sahan-512.webp` and `public/sahan-1000.webp` with square WebP exports of the new headshot, 512 and 1000 pixels wide. Keep the filenames so the responsive image and social preview continue to work.
- **CV** — Replace [public/cv.pdf](public/cv.pdf) with the latest public version. Both Resume and Download CV use `person.cv`. Set it to an empty string to hide both controls. The PDF is a separate snapshot and is not regenerated when website text changes. Check the PDF for personal contact details before committing.
- **Greetings** — The nine outlined words are in [src/greetings.html](src/greetings.html). The timing is in [src/style.css](src/style.css) and the matching dismissal timer is in [index.html](index.html). Refresh the homepage, `#home` or `#top` to see the three-second sequence. Other section links and reduced-motion settings skip it. A key press, click, tap or wheel scroll dismisses it early.
- **Metadata** — The page title and social preview are in [index.html](index.html). The build generates Person structured data in [src/static.tsx](src/static.tsx). Update [public/sitemap.xml](public/sitemap.xml) if the domain changes.

## GitHub Pages

1. Use the repository `shnrndk/shnrndk.github.io`. Commit the source including `.github/workflows/pages.yml`, `.gitignore`, `src/`, `public/`, package files, root HTML, TypeScript and Vite configuration. Keep private inputs and the original PDFs out of the repository.
2. Select **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Push to `main` or run **Publish portfolio** from the Actions tab. The workflow installs locked dependencies, runs the build and deploys only the generated `docs/` directory. Check the run and open [the site](https://shnrndk.github.io/) once deployment succeeds.

See [GitHub’s workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Assets

The headshot was supplied by Sahan. Organization marks come from his LinkedIn export and WSO2 letter. Trademarks belong to their respective owners. Technology icon paths come from [Simple Icons](https://simpleicons.org/) under CC0. Font notices are in [public/fonts/](public/fonts/). The opening English lettering and AR diagram are original SVG artwork.

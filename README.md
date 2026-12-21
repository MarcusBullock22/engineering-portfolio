# Marcus Bullock · Principal Data Engineer

[Portfolio](https://marcusportfolio-six.vercel.app/) · [Play All Along the Jordans](https://marcusportfolio-six.vercel.app/games/jordans/index.html) · [Game source](https://github.com/MarcusBullock22/all-along-the-jordans)

This React site presents engineering projects, work experience, credentials and technical writing. Each section has its own component in [src/components](src/components). [Project data](src/data/projects.js) supplies the cards and links to source repositories and live demos.

## Local development

With Node.js 22 and npm installed, run these commands at the repository root.

```sh
npm ci
npm run dev
```

Vite prints the local URL. The game runs at `/games/jordans/index.html` from the static files in [public/games/jordans](public/games/jordans).

## Configuration and build

The optional EmailJS integration uses `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY`. The scholarship demo URL can be configured through `VITE_FOLIO_URL`. Vite exposes these values to browsers, so they must contain only public settings.

| Command | Result |
| --- | --- |
| `npm test` | Runs the component suite in jsdom |
| `npm run build` | Produces the Vercel site in `dist/` |
| `npm run preview` | Serves the production build locally |

## Code organization

[Sections](src/sections/) compose the page from [components](src/components/), [hooks](src/hooks/) and [data](src/data/). Vite copies [public files](public/) into the build unchanged, including the [sitemap](public/sitemap.xml) and [crawler instructions](public/robots.txt).

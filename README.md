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

The contact section uses direct email, LinkedIn and GitHub links from [profile.js](src/data/profile.js). Set `VITE_FOLIO_URL` to the public scholarship demo URL. Vite exposes this value to browsers.

| Command | Result |
| --- | --- |
| `npm test` | Runs the component suite in jsdom |
| `npm run build` | Produces the Vercel site in `dist/` |
| `npm run preview` | Serves the production build locally |

## Code organization

[Sections](src/sections/) compose the page from [components](src/components/), [hooks](src/hooks/) and [data](src/data/). Vite copies [public files](public/) into the build unchanged, including the [sitemap](public/sitemap.xml) and [crawler instructions](public/robots.txt).

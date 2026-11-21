# oclank.ai

The website and documentation for [OpenClank](https://github.com/donnyquixotic/openclank), built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build) and served as static files from Cloudflare.

## Run it

Node.js 22.12 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm run preview  # serves dist/
```

## Layout

| Path | Holds |
| --- | --- |
| `src/content/docs/index.md` | The landing page |
| `src/content/docs/docs/` | The documentation, one Markdown file per page, served at `/docs/<page>/` |
| `src/content/docs/blog/` | The blog, a draft that is left out of the built site until there is a post |
| `src/content/docs/changelog.md` | The changelog |
| `astro.config.mjs` | The site's settings, the sidebar and the locales |
| `public/` | Files served as they are |
| `wrangler.jsonc` | The Cloudflare deployment: static files from `dist/` |

## Writing pages

- A page is written from the product as built, checked against `oclank --help`, the code and its tests.
- Each page starts with front matter that gives its `title` and `description`. The title is the page's heading, so the text has no `#` heading of its own.
- A documentation page links to another as `../page/`, and to a heading as `../page/#heading`. The overview, at `/docs/`, links as `./page/`.
- A new page is added to the sidebar in `astro.config.mjs`.

## Deploying

Cloudflare builds each push with `npm run build` and deploys `dist/` with `npx wrangler deploy`. `public/robots.txt` keeps the site out of search until launch.

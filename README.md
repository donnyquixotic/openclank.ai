# openclank.ai

The website and documentation for [OpenClank](https://github.com/donnyquixotic/openclank), built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build) and served as static files from Cloudflare.

## Run it

Node.js 24, the version in `.node-version`, which the builds and checks also use. Node.js 22.18 or newer works too: the scripts are TypeScript, and Node runs them directly from that version on.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm run preview  # serves dist/
```

## Layout

| Path | Holds |
| --- | --- |
| `src/pages/index.astro` | The landing page |
| `src/styles/theme.css` | The colours and the typefaces of the dark theme and the light one, and how a recording looks |
| `src/styles/code-themes.ts` | The colours of code blocks in each theme |
| `src/components/` | The header's title and section links, the sections above the sidebar on a phone, and a page's title with its "Copy page" button |
| `src/content/docs/docs/` | The documentation, one Markdown file per page, served at `/docs/<page>/` |
| `src/content/docs/blog/` | The blog, a draft that is left out of the built site until there is a post |
| `src/content/docs/changelog.md` | The changelog |
| `astro.config.ts` | The site's settings and the locales |
| `src/sidebar.ts` | The documentation's sections, and the groups and pages of each one's sidebar |
| `src/routeData.ts` | Gives each page the sidebar of its own section |
| `src/pages/` | The landing page, the page for an unknown address, `llms.txt` and the Markdown copy of each page |
| `public/` | Files served as they are |
| `scripts/` | The programs that write the generated pages |
| `.github/workflows/reference.yml` | The workflow that runs them |
| `wrangler.jsonc` | The Cloudflare deployment: static files from `dist/` |

## Writing pages

- A page is written from the product as built, checked against `openclank --help`, the code and its tests.
- Each page starts with front matter that gives its `title` and `description`. The title is the page's heading, so the text has no `#` heading of its own.
- A documentation page links to another as `../page/`, and to a heading as `../page/#heading`. The overview, at `/docs/`, links as `./page/`.
- A new page is added to its section's sidebar in `src/sidebar.ts`.
- `node scripts/check-pages.ts` checks every page's front matter, links and place in the sidebar without building the site.

## Recordings

A recording of the terminal is a `figure` with the class `recording`, in a page's Markdown or on the landing page:

```html
<figure class="recording">
  <video controls preload="none" poster="/recordings/name.png" src="/recordings/name.webm"></video>
  <figcaption>What the recording shows.</figcaption>
</figure>
```

The files go in `public/recordings/`. Nothing plays until the reader presses play. Until a recording exists, leave the video out and mark the figure `data-pending`; its caption then shows in a frame the size the recording will take. `grep -rn data-pending src` lists the ones still to record.

## Pages still to write

A section that waits on the product is marked with a note titled "Coming" or "To be written", and one whose recipes haven't been run yet with "To be confirmed before release". `grep -rn ':::note\[' src/content` lists them.

## Generated pages

Four files come from the source repository and are never edited by hand:

| File | Written from |
| --- | --- |
| `src/content/docs/docs/cli.md` | The `--help` of `openclank` and of each of its commands |
| `src/content/docs/docs/model-catalog.md` | The catalog the program ships |
| `public/install.sh` | The source's `install.sh` |
| `public/install.ps1` | The source's `install.ps1` |

To write them again, run the Reference workflow from the Actions tab with a branch, tag or commit of the source repository. The workflow builds `openclank` at that ref, writes the files and pushes the result to the `docs/reference` branch, where a pull request brings it to `main`.

The workflow reads the source repository with the `SOURCE_REPO_TOKEN` secret, a token that can only read that repository's contents.

## For programs that read the docs

- `/llms.txt` lists every documentation page with a link to its Markdown copy.
- `/docs/<page>.md` is a page as plain Markdown, and `/docs/index.md` is the overview.
- `/llms-full.txt` is all of them in one file.

## Checks

`node scripts/check-pages.ts` checks every page's front matter, every link between pages and the sidebar, without building the site. It runs on each pull request.

## Deploying

Cloudflare builds each push with `npm run build` and deploys `dist/` with `npx wrangler deploy`. `public/robots.txt` keeps the site out of search until launch.

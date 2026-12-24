<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/wordmark-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset=".github/assets/wordmark-light.svg">
    <img alt="OpenClank" src=".github/assets/wordmark-light.svg" height="100">
  </picture>
</p>

<p align="center"><b>The website and documentation for OpenClank.</b></p>

<p align="center">This repository builds <a href="https://openclank.ai">openclank.ai</a>: the landing page and the documentation of <a href="https://github.com/donnyquixotic/openclank">OpenClank</a>, a model-agnostic coding harness for your terminal. It is built with <a href="https://astro.build">Astro</a> and <a href="https://starlight.astro.build">Starlight</a> and served as static files from Cloudflare.</p>

<p align="center"><a href="https://openclank.ai">Site</a> · <a href="https://openclank.ai/docs/">Documentation</a> · <a href="https://github.com/donnyquixotic/openclank">The OpenClank repository</a></p>

## Run it

Node.js 24, the version in `.node-version`, which the builds and checks also use. The newest Node.js 22 works too, from 22.23.4 on, which is what Astro asks for; the scripts are TypeScript, which Node runs directly.

```sh
npm ci           # the versions in package-lock.json
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm run preview  # serves dist/
```

## Writing pages

- A page is written from the product as built, checked against `openclank --help`, the code and its tests.
- Each page starts with front matter that gives its `title` and `description`. The title is the page's heading, so the text has no `#` heading of its own.
- A documentation page links to another as `../page/`, and to a heading as `../page/#heading`. The overview, at `/docs/`, links as `./page/`.
- A new page is added to its section's sidebar in `src/sidebar.ts`.
- A page that names a company, product or service the site hasn't named before adds the name to the list in `src/content/docs/notices.md`.

`node scripts/check-pages.ts` checks every page's front matter, every link between pages, the sidebar, and that the table of setup's choices in Models agrees with the generated one in the model catalog, without building the site. `npm run check` runs it after `astro check`, which checks the types. Each pull request runs `npm run check` and builds the site from the locked dependencies; `main` takes a change only when both pass.

## Recordings

A recording of the terminal is a `figure` with the class `recording`, in a page's Markdown or on the landing page:

```html
<figure class="recording">
  <video class="dark-only" controls preload="none" width="1920" height="1080" poster="/recordings/name.png">
    <source src="/recordings/name.webm" type="video/webm">
    <source src="/recordings/name.mp4" type="video/mp4">
  </video>
  <video class="light-only" controls preload="none" width="1920" height="1080" poster="/recordings/name-light.png">
    <source src="/recordings/name-light.webm" type="video/webm">
    <source src="/recordings/name-light.mp4" type="video/mp4">
  </video>
  <figcaption>What the recording shows.</figcaption>
</figure>
```

Each recording is filmed on a black terminal and on a white one, and the figure holds both, dark first: the theme picker shows the one that matches. The files go in `public/recordings/`: for each theme the poster, a WebM and an MP4 for browsers that don't play WebM, with `-light` in the light ones' names. Nothing loads or plays until the reader presses play, and the caption is the recording's text alternative: say in it what happens. A still from a recording is the same figure with two `img`s, each with its own `alt`, in the videos' place. In a page's Markdown copy and in `llms-full.txt` a recording is its caption, linked to the file.

## What is still to come

| To find | Run |
| --- | --- |
| Sections that wait on the product, under a note titled "Coming" or "To be written", and recipes not yet run, under "To be confirmed before release" | `grep -rn ':::note\[' src/content` |

## Generated pages

Five files come from the source repository and are never edited by hand:

| File | Written from |
| --- | --- |
| `src/content/docs/docs/cli.md` | The `--help` of `openclank` and of each of its commands |
| `src/content/docs/docs/model-catalog.md` | The catalog the program ships |
| `src/content/docs/changelog.md` | The notes of each published release, once there is one |
| `public/install.sh` | The source's `install.sh` |
| `public/install.ps1` | The source's `install.ps1` |

To write them again, run the Reference workflow with a branch, tag or commit of the source repository, from the Actions tab or with `gh workflow run reference.yml -f ref=v1.0.0`. The workflow builds `openclank` at that ref, writes the files, pushes the result to the `docs/reference` branch, opens the pull request that brings it to `main` if none is open, and starts Checks on the branch. A page that differs only in the revision it names is left as it is, so a run that finds nothing new pushes nothing.

The workflow does not check the pages itself; Checks does, on the pull request. When the source has added or changed an endpoint, the pull request fails `pages` with a message that names the row and the column of the table of setup's choices in `src/content/docs/docs/models.md` that no longer agree with the new model catalog. Edit that table on the `docs/reference` branch. Running the workflow again replaces the branch, so make the edit after the last run.

The source's release workflow can start it with that same command as its last step, given a token that may run this repository's workflows.

While the source repository is private the workflow reads it with the `SOURCE_REPO_TOKEN` secret, a token that can only read that repository's contents. Once it is public, delete the secret: the workflow then reads it with its own token.

`scripts/model-catalog.py` needs Python 3.11 or newer.

## Announcing a release

`scripts/announce.ts` posts a release to [@OpenClank on X](https://x.com/OpenClank), with a link to the site. It is run by hand, on your own computer, once the release is published and its pages are on the site:

```sh
node scripts/announce.ts v1.0.0 --tags          # prints the post
node scripts/announce.ts v1.0.0 --tags --send   # posts it
```

Without `--send` it only prints the post, so run it once that way to read it. `--tags` ends the post with `#opensource #agenticcoding`; leave it off for a small release.

With `--send` it prints an address and opens it in your browser, where X asks whether the app may post for the account you are signed in to. Approve it as @OpenClank and the post goes out. The permission lasts for that one run and is kept nowhere. It needs the app's two values from X's developer console in the environment, `X_CLIENT_ID` and `X_CLIENT_SECRET`, and the app has to list `http://127.0.0.1:8739/callback` among its callback addresses (`X_REDIRECT_URI` names another). X bills each post to the account's credits.

A release is announced once. A sent post leaves the tag `announced/vX.Y.Z` in this repository, and the script refuses to post a release that has it; delete the tag to announce the release again.

A release whose post should say more than "OpenClank vX.Y.Z is out." gets a file, `announcements/vX.Y.Z.txt`, holding the text to go above the link.

## Layout

| Path | Holds |
| --- | --- |
| `src/pages/` | The landing page, the page for an unknown address, `llms.txt`, the Markdown copy of each page, and the license of the Hack typeface, at `/hack-font-license.txt` |
| `src/content/docs/docs/` | The documentation, one Markdown file per page, served at `/docs/<page>/` |
| `src/content/docs/changelog.md` | The changelog |
| `src/content/docs/notices.md` | The notices, at `/notices/`: that OpenClank is not affiliated with the companies and products the site names, and the credits for the Hack typeface. It is in no sidebar; the two links under every page lead to it |
| `src/content/docs/blog/` | The blog, a draft that is left out of the built site until there is a post |
| `src/sidebar.ts` | The documentation's sections, the groups and pages of each one's sidebar, and the pages left out of every sidebar on purpose |
| `src/routeData.ts` | Gives each page the sidebar of its own section |
| `src/lib/pages.ts` | The pages as Markdown, for `llms.txt` and each page's Markdown copy |
| `src/content.config.ts` | The content collection the pages are read from |
| `src/components/` | The header's title and section links, the wordmark, the sections above the sidebar on a phone and a tablet (on the landing page and the 404 page, which have no sidebar beside them, that is their menu on a phone), the header's icons, a page's title with its "Copy page" button, and the two links to the notices under every page |
| `src/site.ts` | The site's address and description, and the picture a shared link shows |
| `src/styles/theme.css` | The colours and the typefaces of the dark theme and the light one, the wordmark, how a recording looks, how tables and code blocks fit a narrow screen, the note under a table, and the full width of the landing page and the 404 page |
| `src/styles/code-themes.ts` | The colours of code blocks in each theme |
| `astro.config.ts` | The site's settings and the locales |
| `public/` | Files served as they are, and `_headers`, the headers Cloudflare sends with them |
| `scripts/` | The programs that write the generated pages, the page checker, the announcer, and `social-card.ts`, which draws `public/og.png` |
| `announcements/` | The text of a release's announcement, for a release that has one |
| `.github/workflows/checks.yml` | The checks every pull request has to pass |
| `.github/workflows/reference.yml` | The workflow that writes the generated pages |
| `.github/assets/` | The wordmark at the top of this page, for a dark and a light theme |
| `wrangler.jsonc` | The Cloudflare deployment: static files from `dist/` |

## For programs that read the docs

- `/llms.txt` lists every documentation page with a link to its Markdown copy.
- `/docs/<page>.md` is a page as plain Markdown, and `/docs/index.md` is the overview.
- `/llms-full.txt` is all of them in one file.

## Deploying

Cloudflare builds each push with `npm run build` and deploys `dist/` with `npx wrangler deploy`, as the Worker `openclank-ai`. A push to a branch other than `main` gets a preview address of its own. `public/robots.txt` keeps the site out of search until launch.

## At launch

- `public/robots.txt`: replace the two lines that keep the site out of search, as the file says.
- `src/components/SocialIcons.astro`: set `repositoryIsPublic` to `true`, so the GitHub icon links to the repository.
- Delete the `SOURCE_REPO_TOKEN` secret.
- Change the statements that say OpenClank isn't released or that its repository isn't public. `grep -rn "pre-release\|isn't released\|coming in December\|No release is out\|becomes public\|Once the repository is public\|until v1.0.0 ships" src/content/docs src/pages` finds them all: in `faq.md`, `index.md`, `install.md`, `platforms.md`, `quickstart.md`, `security.md` and `troubleshooting.md` under `src/content/docs/docs/`, and in `src/pages/index.astro`. `src/content/docs/changelog.md` says so too, and the Reference workflow writes it again from the release.
- `src/content/docs/docs/troubleshooting.md`, under "Reporting a problem", and `src/content/docs/docs/faq.md`, under "Where do I report a bug?", name the repository's issues without a link while it is private. In both, link "its issues on GitHub" to `https://github.com/donnyquixotic/openclank/issues`, and reword the sentences that start "Once the repository is public" and "Until then" for a repository that is public.
- `public/_headers`: once the browser's console reports no breach of the content security policy, rename `Content-Security-Policy-Report-Only` to `Content-Security-Policy`.

## License

Apache-2.0, the same as [OpenClank](https://github.com/donnyquixotic/openclank) itself, for the site's code and the documentation's text alike; see [LICENSE](LICENSE).

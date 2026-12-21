# Contributing

This repository holds the website and the documentation of [OpenClank](https://github.com/donnyquixotic/openclank). A change to the program itself goes to that repository, whose [CONTRIBUTING](https://github.com/donnyquixotic/openclank/blob/main/CONTRIBUTING.md) holds its rules.

## Setup

Node.js 24, the version in `.node-version`; Node.js 22 works too, from 22.23.4 on.

```sh
npm ci
npm run dev
```

## What a change has to pass

```sh
npm run check                 # the types, then front matter, links between pages, the sidebar,
                              # and Models' table of setup's choices against the model catalog
npm run build                 # the site builds
```

Both run on every pull request, and `main` takes a change only when they pass.

## Pages

The [README](README.md#writing-pages) says how a page is written and linked. Two rules matter most:

- A page describes the product as built. Check what you write against `openclank --help`, the code and its tests, and say in the pull request what you checked it against.
- The generated files (`src/content/docs/docs/cli.md`, `src/content/docs/docs/model-catalog.md`, `src/content/docs/changelog.md` once there is a release, `public/install.sh` and `public/install.ps1`) are never edited here. They are written from the source repository by the Reference workflow; change the source instead.

## Pull requests

- One concern per pull request, on a `feat/`, `fix/`, `docs/` or `chore/` branch.
- A Conventional Commit title, `type(scope): summary`, which becomes the squash commit on `main`.
- Dependency updates arrive from Dependabot weekly, grouped, and pass the same checks.

## License

Contributions are licensed under [Apache-2.0](LICENSE), as the rest of the repository is.

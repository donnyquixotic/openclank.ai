# The holding page for openclank.ai

This branch is a one-page site: the OpenClank wordmark, the tagline and "Coming soon". It stands in for the documentation site at [openclank.ai](https://openclank.ai) until OpenClank's first release. The documentation site itself is on `main`.

## What is here

| Path | Holds |
| --- | --- |
| `site/index.html` | The page. It needs no build, no fonts and no scripts, and follows the reader's light or dark theme. |
| `site/install.sh`, `site/install.ps1` | Stand-ins for the install scripts, which say there is no release yet and stop |
| `site/robots.txt` | Keeps the page out of search |
| `wrangler.jsonc` | The Cloudflare deployment: the files in `site/`, with the page shown at every other address |

To see it, open `site/index.html` in a browser.

## Putting it live

In the Cloudflare dashboard, open the Worker `openclank-ai`, then Settings, Build, Branch control, and set the production branch to `holding`. Then start a build of this branch, or push a commit to it.

## At launch

Set the production branch back to `main` and start a build of it. `main` keeps building a preview of the documentation site in the meantime.

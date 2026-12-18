// Posts a release announcement to @OpenClank on X. It is run by hand, on your
// own computer.
//
//   node scripts/announce.ts v1.0.0            prints the post and stops
//   node scripts/announce.ts v1.0.0 --send     posts it
//   node scripts/announce.ts v1.0.0 --tags     ends the post with the hashtags
//
// The post is some text and the site's address, and with --tags the
// hashtags under them. The text is the third argument when there is one;
// else what announcements/v1.0.0.txt holds, for a release that has such a
// file; else "OpenClank v1.0.0 is out."
//
// Sending asks X, in your browser, to let the app post for the account you
// are signed in to: OAuth 2.0's authorization code flow with PKCE. The
// permission lasts for this one run and is kept nowhere. The app is named by
// X_CLIENT_ID and X_CLIENT_SECRET in the environment, and X sends the browser
// back to X_REDIRECT_URI, or to http://127.0.0.1:8739/callback, which has to
// be one of the app's callback addresses. X bills each post to the account's
// credits.
//
// A release is announced once: a sent post leaves the tag announced/v1.0.0 in
// this repository, and a release that has the tag is not posted again. Delete
// the tag to announce it a second time.

import { execFileSync, spawn } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';

// The repository, found from this file, so the script runs from any folder.
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SITE = 'https://openclank.ai';
/** Where a release is published. It is checked before a post is sent, not linked. */
const RELEASES = 'https://github.com/donnyquixotic/openclank/releases/tag/';
/** X's addresses: where a person approves the app, where a code becomes a token, and where a post is made. */
export interface Endpoints {
  authorize: string;
  token: string;
  posts: string;
}
const X: Endpoints = {
  authorize: 'https://x.com/i/oauth2/authorize',
  token: 'https://api.x.com/2/oauth2/token',
  posts: 'https://api.x.com/2/tweets',
};
/** What creating a post needs, by X's table of endpoints and scopes. */
const SCOPES = 'tweet.read tweet.write users.read';
const CALLBACK = 'http://127.0.0.1:8739/callback';
/** How long to wait for the approval in the browser. */
const PATIENCE_MS = 5 * 60 * 1000;
/** X's limit for a post, and what any link counts as towards it. */
const LIMIT = 280;
const LINK_LENGTH = 23;
/** The hashtags a post can end with. X recommends no more than two. */
const TAGS = '#opensource #agenticcoding';

/** The app, as X's developer console names it. A public app has no secret. */
export interface App {
  clientId: string;
  clientSecret?: string;
  redirectUri: string;
}

const base64url = (bytes: Buffer): string => bytes.toString('base64url');

/** The address to open in a browser, for an approval that `verifier` and `state` belong to. */
export function approvalAddress(app: App, endpoints: Endpoints, verifier: string, state: string): string {
  const address = new URL(endpoints.authorize);
  address.search = new URLSearchParams({
    response_type: 'code',
    client_id: app.clientId,
    redirect_uri: app.redirectUri,
    scope: SCOPES,
    state,
    code_challenge: base64url(createHash('sha256').update(verifier).digest()),
    code_challenge_method: 'S256',
  }).toString();
  return address.toString();
}

/**
 * Waits for X to send the browser back with a code, and gives the code.
 * `show` is handed the address to open. Only this computer can reach the
 * listener, and only an answer carrying this run's `state` is taken.
 */
export function approval(
  app: App,
  endpoints: Endpoints,
  verifier: string,
  show: (address: string) => void,
  patienceMs = PATIENCE_MS,
): Promise<string> {
  const back = new URL(app.redirectUri);
  if (back.protocol !== 'http:' || !['127.0.0.1', 'localhost'].includes(back.hostname) || back.port === '') {
    throw new Error(`the callback address has to be http://127.0.0.1:<port>/…, and it is ${app.redirectUri}`);
  }
  const state = base64url(randomBytes(24));
  return new Promise((resolve, reject) => {
    const server = createServer((request, response) => {
      const asked = new URL(request.url ?? '/', app.redirectUri);
      // Each answer closes its connection, so none is left open to a
      // listener that has stopped.
      const say = (status: number, words: string, then?: () => void): void => {
        const page = Buffer.from(`${words}\n`);
        response
          .writeHead(status, {
            'Content-Type': 'text/plain; charset=utf-8',
            'Content-Length': page.length,
            Connection: 'close',
          })
          .end(page, then);
      };
      const finish = (outcome: () => void): void => {
        clearTimeout(timer);
        server.close();
        server.closeIdleConnections();
        outcome();
      };
      const code = asked.searchParams.get('code');
      if (asked.pathname !== back.pathname) {
        say(404, 'Nothing is here.');
      } else if (asked.searchParams.get('state') !== state) {
        // Not this run's answer: leave the listener waiting for the real one.
        say(400, 'This is not the answer to the approval that is waiting.');
      } else if (code === null) {
        const why = asked.searchParams.get('error_description') ?? asked.searchParams.get('error') ?? 'no code came back';
        say(400, `X did not approve: ${why}. You can close this tab.`, () =>
          finish(() => reject(new Error(`X did not approve: ${why}`))),
        );
      } else {
        say(200, 'Approved. You can close this tab and go back to the terminal.', () => finish(() => resolve(code)));
      }
    });
    const timer = setTimeout(() => {
      server.close();
      server.closeAllConnections();
      reject(new Error('no approval came back from the browser in time'));
    }, patienceMs);
    server.on('error', (error) => {
      clearTimeout(timer);
      reject(new Error(`can't listen at ${app.redirectUri}: ${error.message}`));
    });
    server.listen(Number(back.port), back.hostname, () => show(approvalAddress(app, endpoints, verifier, state)));
  });
}

/** Trades an approval's code for a token that can post. X gives a code 30 seconds. */
export async function token(app: App, endpoints: Endpoints, code: string, verifier: string): Promise<string> {
  const body = new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    redirect_uri: app.redirectUri,
    code_verifier: verifier,
  });
  const headers: Record<string, string> = { 'Content-Type': 'application/x-www-form-urlencoded' };
  if (app.clientSecret) {
    headers.Authorization = `Basic ${Buffer.from(`${app.clientId}:${app.clientSecret}`).toString('base64')}`;
  } else {
    body.set('client_id', app.clientId);
  }
  const response = await fetch(endpoints.token, { method: 'POST', headers, body });
  const answer = await response.text();
  if (!response.ok) {
    throw new Error(`X refused the approval's code (${response.status}): ${answer}`);
  }
  const access = (JSON.parse(answer) as { access_token?: string }).access_token;
  if (!access) {
    throw new Error('X answered without a token');
  }
  return access;
}

/** Creates the post, and gives its id. */
export async function publish(endpoints: Endpoints, access: string, text: string): Promise<string> {
  const response = await fetch(endpoints.posts, {
    method: 'POST',
    headers: { Authorization: `Bearer ${access}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  const answer = await response.text();
  if (!response.ok) {
    throw new Error(`X answered ${response.status}: ${answer}`);
  }
  const id = (JSON.parse(answer) as { data?: { id?: string } }).data?.id;
  if (!id) {
    throw new Error(`X answered without the post's id: ${answer}`);
  }
  return id;
}

/**
 * What some text counts as towards X's limit. X counts a character of the
 * Latin, Greek, Cyrillic and other scripts up to U+10FF, and general
 * punctuation, as one, and any other, such as a CJK character or an emoji, as
 * two. X counts an emoji made of several joined characters as two in all; this
 * counts each of them, so it can say a post is too long when X would take it,
 * and never the reverse.
 */
export function weight(text: string): number {
  let total = 0;
  for (const character of text.normalize('NFC')) {
    const code = character.codePointAt(0) ?? 0;
    const one =
      code <= 0x10ff ||
      (code >= 0x2000 && code <= 0x200d) ||
      (code >= 0x2010 && code <= 0x201f) ||
      (code >= 0x2032 && code <= 0x2037);
    total += one ? 1 : 2;
  }
  return total;
}

/** The post for a release, or the reason there can't be one. */
export function post(version: string, line?: string, tags = false): string {
  if (!/^v\d+\.\d+\.\d+$/.test(version)) {
    throw new Error(`"${version}" isn't a release's tag, such as v1.0.0`);
  }
  const written = `${ROOT}announcements/${version}.txt`;
  const first =
    line?.trim() ||
    (existsSync(written) ? readFileSync(written, 'utf8').trim() : '') ||
    `OpenClank ${version} is out.`;
  const last = tags ? `\n\n${TAGS}` : '';
  const length = weight(first) + 2 + LINK_LENGTH + weight(last);
  if (length > LIMIT) {
    throw new Error(`the post counts as ${length} characters, and X takes ${LIMIT}`);
  }
  return `${first}\n\n${SITE}${last}`;
}

/** The app from the environment, or the names of what is missing. */
function app(): App {
  const clientId = process.env.X_CLIENT_ID;
  if (!clientId) {
    throw new Error('not set: X_CLIENT_ID (and X_CLIENT_SECRET, for an app that has one)');
  }
  return { clientId, clientSecret: process.env.X_CLIENT_SECRET, redirectUri: process.env.X_REDIRECT_URI ?? CALLBACK };
}

/** The tag that marks a release as announced. */
const mark = (version: string): string => `announced/${version}`;

/** Runs git in the repository and gives what it printed. */
function git(...words: string[]): string {
  return execFileSync('git', ['-C', ROOT, ...words], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

/** Whether the repository on GitHub has the release's mark. A lookup that fails is an error, not a "no". */
function announced(version: string): boolean {
  return git('ls-remote', '--tags', 'origin', `refs/tags/${mark(version)}`).trim() !== '';
}

/** Opens an address in the browser, if this computer has a way to. */
function open(address: string): void {
  const [command, ...words] =
    process.platform === 'darwin'
      ? ['open', address]
      : process.platform === 'win32'
        ? ['rundll32', 'url.dll,FileProtocolHandler', address]
        : ['xdg-open', address];
  spawn(command, words, { stdio: 'ignore', detached: true })
    .on('error', () => {})
    .unref();
}

async function main(): Promise<void> {
  const [version = '', ...rest] = process.argv.slice(2);
  const send = rest.includes('--send');
  const tags = rest.includes('--tags');
  // Anything else that begins with `--` is a mistyped option or a text that
  // would be taken for one, and neither should pass unnoticed.
  const unknown = rest.find((argument) => argument.startsWith('--') && !['--send', '--tags'].includes(argument));
  if (unknown !== undefined) {
    throw new Error(`"${unknown}" is no option; the options are --send and --tags, and a post's text can't begin with --`);
  }
  const line = rest.find((argument) => !argument.startsWith('--'));
  const text = post(version, line, tags);

  console.log(text);
  if (!send) {
    console.log('\nNot sent: this was a dry run.');
    return;
  }

  // What is missing here is said before anything is asked of GitHub or X.
  const posting = app();

  // The release has to be published before it is announced, and announced once.
  const release = await fetch(`${RELEASES}${version}`, { method: 'HEAD' });
  if (!release.ok) {
    throw new Error(`there is no published release ${version} (${release.status})`);
  }
  if (announced(version)) {
    throw new Error(`${version} was already announced: the tag ${mark(version)} exists; delete it to announce again`);
  }

  const verifier = base64url(randomBytes(48));
  const code = await approval(posting, X, verifier, (address) => {
    console.log('\nApprove the post in your browser, signed in to X as @OpenClank:\n');
    console.log(address);
    open(address);
  });
  const id = await publish(X, await token(posting, X, code, verifier), text);
  console.log(`\nPosted: https://x.com/OpenClank/status/${id}`);

  // The post is out, so a failure from here on must not read as "not posted".
  try {
    git('tag', mark(version));
    git('push', 'origin', `refs/tags/${mark(version)}`);
  } catch (error) {
    console.error(`\nThe post went out, but the tag ${mark(version)} could not be pushed: ${error instanceof Error ? error.message : String(error)}`);
    console.error(`Push it by hand, so the release is not announced twice: git tag ${mark(version)} && git push origin ${mark(version)}`);
  }
}

if (import.meta.main) {
  main().catch((error: unknown) => {
    console.error(`announce: ${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
  });
}

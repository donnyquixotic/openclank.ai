// Posts a release announcement to @OpenClank on X.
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
// Sending signs the request with OAuth 1.0a, from four values in the
// environment: X_API_KEY, X_API_SECRET, X_ACCESS_TOKEN and
// X_ACCESS_TOKEN_SECRET. X bills each post to the account's credits.

import { createHmac, randomBytes } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// The repository, found from this file, so the script runs from any folder.
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SITE = 'https://openclank.ai';
/** Where a release is published. It is checked before a post is sent, not linked. */
const RELEASES = 'https://github.com/donnyquixotic/openclank/releases/tag/';
const ENDPOINT = 'https://api.x.com/2/tweets';
/** X's limit for a post, and what any link counts as towards it. */
const LIMIT = 280;
const LINK_LENGTH = 23;
/** The hashtags a post can end with. X recommends no more than two. */
const TAGS = '#opensource #agenticcoding';

/** The account's four OAuth 1.0a values. */
interface Credentials {
  apiKey: string;
  apiSecret: string;
  accessToken: string;
  accessTokenSecret: string;
}

/** Percent-encoding as OAuth 1.0a wants it, which is stricter than a URL's. */
function encode(value: string): string {
  return encodeURIComponent(value).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
}

/**
 * The `Authorization` header for a request. `parameters` are the ones in the
 * address's query and in a form body; a JSON body takes no part in the
 * signature.
 */
export function authorization(
  method: string,
  url: string,
  parameters: Record<string, string>,
  credentials: Credentials,
  nonce: string,
  timestamp: string,
): string {
  const oauth: Record<string, string> = {
    oauth_consumer_key: credentials.apiKey,
    oauth_nonce: nonce,
    oauth_signature_method: 'HMAC-SHA1',
    oauth_timestamp: timestamp,
    oauth_token: credentials.accessToken,
    oauth_version: '1.0',
  };
  const signed = Object.entries({ ...parameters, ...oauth })
    .map(([key, value]) => [encode(key), encode(value)])
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([key, value]) => `${key}=${value}`)
    .join('&');
  const base = [method.toUpperCase(), encode(url), encode(signed)].join('&');
  const key = `${encode(credentials.apiSecret)}&${encode(credentials.accessTokenSecret)}`;
  oauth.oauth_signature = createHmac('sha1', key).update(base).digest('base64');
  const header = Object.entries(oauth)
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([name, value]) => `${encode(name)}="${encode(value)}"`)
    .join(', ');
  return `OAuth ${header}`;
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

/** The four values from the environment, or the names of the missing ones. */
function credentials(): Credentials {
  const names = ['X_API_KEY', 'X_API_SECRET', 'X_ACCESS_TOKEN', 'X_ACCESS_TOKEN_SECRET'];
  const missing = names.filter((name) => !process.env[name]);
  if (missing.length > 0) {
    throw new Error(`not set: ${missing.join(', ')}`);
  }
  const [apiKey, apiSecret, accessToken, accessTokenSecret] = names.map((name) => process.env[name] as string);
  return { apiKey, apiSecret, accessToken, accessTokenSecret };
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

  // The release has to be published before it is announced.
  const release = await fetch(`${RELEASES}${version}`, { method: 'HEAD' });
  if (!release.ok) {
    throw new Error(`there is no published release ${version} (${release.status})`);
  }

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: authorization(
        'POST',
        ENDPOINT,
        {},
        credentials(),
        randomBytes(16).toString('hex'),
        Math.floor(Date.now() / 1000).toString(),
      ),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });
  const body = await response.text();
  if (!response.ok) {
    throw new Error(`X answered ${response.status}: ${body}`);
  }
  const id = (JSON.parse(body) as { data?: { id?: string } }).data?.id;
  console.log(`\nPosted: https://x.com/OpenClank/status/${id}`);
}

if (import.meta.main) {
  main().catch((error: unknown) => {
    console.error(`announce: ${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
  });
}

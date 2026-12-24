// What the site says of itself, wherever it is said: in the configuration, on
// the landing page and at the top of llms.txt.

/** The site's address. */
export const site = 'https://openclank.ai';

/** The site in one line. */
export const description =
  'OpenClank is a model-agnostic, terminal-native coding harness, written in Rust, with parallel agents and sandboxed auto mode.';

/**
 * The picture a link to the site shows where it is shared.
 * scripts/social-card.ts draws it into public/.
 */
export const card = {
  path: '/og.png',
  width: 1200,
  height: 630,
  alt: 'The OpenClank wordmark.',
};

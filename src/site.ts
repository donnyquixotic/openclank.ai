// What the site says of itself, wherever it is said: in the configuration, on
// the landing page, at the top of llms.txt and on the social card.

/** The site's address. */
export const site = 'https://openclank.ai';

/** The site in one line. */
export const description =
  'OpenClank is a model-agnostic coding harness for your terminal, written in Rust.';

/**
 * The picture a link to the site shows where it is shared.
 * scripts/social-card.ts draws it into public/.
 */
export const card = {
  path: '/og.png',
  width: 1200,
  height: 630,
  alt: `The OpenClank wordmark. ${description}`,
};

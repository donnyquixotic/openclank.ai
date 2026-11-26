// The colours of code blocks in the dark theme and the light one: the site's
// own blue for keywords, so a page has one blue, with green for strings and
// amber for numbers. Each `keyword` matches --openclank-accent and each `page`
// matches --openclank-surface in src/styles/theme.css, which is what the page
// actually paints behind code.

/** The colours one code theme is made from. */
interface Palette {
  page: string;
  text: string;
  soft: string;
  quiet: string;
  string: string;
  number: string;
  keyword: string;
  removed: string;
}

/** A code theme from its palette. */
function theme(name: string, type: 'dark' | 'light', c: Palette) {
  const rule = (scope: string[], foreground: string, fontStyle?: string) => ({
    scope,
    settings: fontStyle ? { foreground, fontStyle } : { foreground },
  });
  return {
    name,
    type,
    colors: {
      'editor.background': c.page,
      'editor.foreground': c.text,
    },
    tokenColors: [
      rule(['comment', 'punctuation.definition.comment'], c.quiet),
      rule(['variable', 'variable.parameter', 'variable.other', 'constant.other.option'], c.soft),
      rule(['keyword.operator', 'punctuation', 'meta.brace', 'punctuation.separator', 'punctuation.definition'], c.quiet),
      rule(['string', 'string.quoted', 'punctuation.definition.string', 'markup.inline.raw'], c.string),
      rule(['constant.numeric', 'constant.language', 'constant.character'], c.number),
      rule(['keyword', 'keyword.control', 'storage', 'storage.type', 'storage.modifier'], c.keyword),
      rule(
        [
          'support.type.property-name',
          'entity.name.tag',
          'entity.other.attribute-name',
          'variable.other.key',
          'meta.object-literal.key',
          'string.unquoted.key',
        ],
        c.text,
      ),
      rule(['entity.name.table', 'support.type.property-name.table', 'entity.name.section'], c.keyword),
      rule(['entity.name.function', 'support.function', 'entity.name.command'], c.text),
      rule(['markup.heading', 'markup.bold'], c.text, 'bold'),
      rule(['markup.inserted'], c.string),
      rule(['markup.deleted'], c.removed),
    ],
  };
}

export const codeThemes = [
  theme('openclank-dark', 'dark', {
    page: '#161616',
    text: '#ededed',
    soft: '#c2c2c2',
    quiet: '#8f8f8f',
    string: '#8fd0a0',
    number: '#dcc27a',
    keyword: '#60a5fa',
    removed: '#ef8a80',
  }),
  theme('openclank-light', 'light', {
    page: '#f6f6f6',
    text: '#1a1a1a',
    soft: '#333333',
    quiet: '#666666',
    string: '#116a35',
    number: '#8a5a00',
    keyword: '#1d4ed8',
    removed: '#b3261e',
  }),
];

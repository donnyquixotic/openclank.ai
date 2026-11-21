// The colours of code blocks, dark and light, in the site's own palette:
// the page's background, the page's accent for strings, and three quiet
// colours for the rest. The accent values match src/styles/theme.css.

/** A code theme from its palette. */
function theme(name, type, c) {
  const rule = (scope, foreground, fontStyle) => ({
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
      rule(['string', 'string.quoted', 'punctuation.definition.string', 'markup.inline.raw'], c.accent),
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
      rule(['markup.inserted'], c.accent),
      rule(['markup.deleted'], c.removed),
    ],
  };
}

export const codeThemes = [
  theme('oclank-dark', 'dark', {
    page: '#000000',
    text: '#ffffff',
    soft: '#d6d6d6',
    quiet: '#8c8c8c',
    accent: '#5fd787',
    number: '#ffaf00',
    keyword: '#5fd7ff',
    removed: '#ff8080',
  }),
  theme('oclank-light', 'light', {
    page: '#ffffff',
    text: '#000000',
    soft: '#333333',
    quiet: '#6a6a6a',
    accent: '#0b6b32',
    number: '#8a4f00',
    keyword: '#005f87',
    removed: '#b3261e',
  }),
];

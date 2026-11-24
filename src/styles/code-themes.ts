// The colours of code blocks in the site's three themes. Dark and light
// are soft: cyan, green and yellow on dark, and teal, green and amber on
// light, where the first three would be too faint. Terminal is xterm's own
// green, cyan and yellow on black. Each `page` matches --oclank-surface in
// src/styles/theme.css, which is what the page actually paints behind code.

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

// Starlight shows the first dark theme and the first light one under its own
// `data-theme` values, and any other theme where `data-theme` is the theme's
// name. So the third theme's name is the value the theme menu sets: terminal.
export const codeThemes = [
  theme('oclank-dark', 'dark', {
    page: '#16191d',
    text: '#e6e9ec',
    soft: '#d5d9de',
    quiet: '#8b939c',
    string: '#8fd0a0',
    number: '#dcc27a',
    keyword: '#6fc3d6',
    removed: '#ef8a80',
  }),
  theme('oclank-light', 'light', {
    page: '#f5f6f7',
    text: '#1a1e23',
    soft: '#2b3138',
    quiet: '#5f6871',
    string: '#116a35',
    number: '#8a5a00',
    keyword: '#0e6f85',
    removed: '#b3261e',
  }),
  theme('terminal', 'dark', {
    page: '#000000',
    text: '#ffffff',
    soft: '#e5e5e5',
    quiet: '#7f7f7f',
    string: '#00cd00',
    number: '#cdcd00',
    keyword: '#00cdcd',
    removed: '#ff0000',
  }),
];

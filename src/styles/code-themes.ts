// The colours of code blocks, dark and light, in the site's own palette,
// which is xterm's: the page's background, the page's accent for strings,
// and xterm's other colours for the rest. Green, cyan and yellow read on
// black but not on white, so the light theme uses blue, magenta and red.
// The accent values match src/styles/theme.css.

/** The colours one code theme is made from. */
interface Palette {
  page: string;
  text: string;
  soft: string;
  quiet: string;
  accent: string;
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
    soft: '#e5e5e5',
    quiet: '#7f7f7f',
    accent: '#00cd00',
    number: '#cdcd00',
    keyword: '#00cdcd',
    removed: '#ff0000',
  }),
  theme('oclank-light', 'light', {
    page: '#ffffff',
    text: '#000000',
    soft: '#303030',
    quiet: '#626262',
    accent: '#0000ee',
    number: '#cd0000',
    keyword: '#cd00cd',
    removed: '#cd0000',
  }),
];

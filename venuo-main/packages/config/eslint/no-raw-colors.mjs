/**
 * VENUO Development Directive §4.1.7 item 5 — fail the build on:
 *   - raw hex / rgb() / rgba() / hsl() / hsla() color values outside tokens.css
 *   - Tailwind's default palette color-shade utilities (bg-blue-500, text-red-600, ...)
 *   - gradient/blur utility prefixes other than the two approved token-based gradients
 *     (bg-hero-cinematic / bg-scrim-image, which don't match any of these patterns)
 *
 * Implemented with core ESLint's `no-restricted-syntax` + esquery regex attribute
 * matching, scoped to className JSX attributes and cn()/clsx()/cva() call arguments,
 * so it needs no additional npm dependency.
 */

const TAILWIND_DEFAULT_COLOR_NAMES = [
  'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan',
  'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose',
  'slate', 'gray', 'zinc', 'neutral', 'stone',
].join('|');

const CLASS_STRING_SCOPE = [
  'JSXAttribute[name.name="className"] Literal',
  'CallExpression[callee.name=/^(cn|clsx|cva)$/] Literal',
].join(', ');

export const venuoColorGuardRules = [
  {
    selector: `:matches(${CLASS_STRING_SCOPE})[value=/#[0-9a-fA-F]{3,8}\\b/]`,
    message:
      'Raw hex colors are not allowed in class strings. Use a VENUO token (e.g. bg-primary) defined in tokens.css.',
  },
  {
    selector: `:matches(${CLASS_STRING_SCOPE})[value=/\\b(rgb|rgba|hsl|hsla)\\(/]`,
    message:
      'Raw rgb()/hsl() colors are not allowed in class strings. Use a VENUO token defined in tokens.css.',
  },
  {
    selector: `:matches(${CLASS_STRING_SCOPE})[value=/\\b(?:bg|text|border|ring|fill|stroke|decoration|outline|divide|accent|caret|shadow|from|via|to)-(?:${TAILWIND_DEFAULT_COLOR_NAMES})-(?:50|100|200|300|400|500|600|700|800|900|950)\\b/]`,
    message:
      "Tailwind's default color palette is disabled for VENUO (§4.1.7). Use a VENUO semantic token instead.",
  },
  {
    selector: `:matches(${CLASS_STRING_SCOPE})[value=/\\b(?:bg-gradient-|from-|via-|to-|backdrop-blur-)/]`,
    message:
      'Gradients and blur are banned except the two approved tokens, bg-hero-cinematic and bg-scrim-image (§4.1.6).',
  },
];

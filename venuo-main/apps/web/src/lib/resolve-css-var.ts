/**
 * Reads a VENUO token's resolved value straight from the live DOM, following
 * single-reference var() aliases (tokens.css never embeds var() inside a
 * longer value — every alias is `--x: var(--y);` as the whole declaration).
 * Used by the color-system preview so its numbers can never drift from
 * whatever is actually rendered for the active theme.
 */
export function resolveCssVar(name: string, element: Element, depth = 0): string {
  const raw = getComputedStyle(element).getPropertyValue(`--${name}`).trim();
  const aliasMatch = /^var\(--([\w-]+)\)$/.exec(raw);
  const aliasName = aliasMatch?.[1];
  if (aliasName && depth < 10) {
    return resolveCssVar(aliasName, element, depth + 1);
  }
  return raw;
}

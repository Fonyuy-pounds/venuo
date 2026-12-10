/**
 * Parses tokens.css directly (rather than hand-copying hex values into test
 * fixtures) so the contrast suite and the color-system preview can never
 * silently drift from the actual design tokens.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const TOKENS_CSS_PATH = join(__dirname, 'tokens.css');

function extractBlock(css: string, afterMarker: string): string {
  const markerIndex = css.indexOf(afterMarker);
  if (markerIndex === -1) {
    throw new Error(`Could not find "${afterMarker}" in tokens.css`);
  }
  const openBrace = css.indexOf('{', markerIndex);
  const closeBrace = css.indexOf('}', openBrace);
  return css.slice(openBrace + 1, closeBrace);
}

function parseDeclarations(block: string): Map<string, string> {
  const declarations = new Map<string, string>();
  const regex = /--([\w-]+):\s*([^;]+);/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(block)) !== null) {
    const [, name, value] = match;
    if (name && value) {
      declarations.set(name, value.trim());
    }
  }
  return declarations;
}

function resolve(name: string, raw: Map<string, string>, cache: Map<string, string>): string {
  if (cache.has(name)) return cache.get(name)!;
  const rawValue = raw.get(name);
  if (rawValue === undefined) return `var(--${name})`;
  const resolvedValue = rawValue.replace(/var\(--([\w-]+)\)/g, (_match, ref: string) =>
    resolve(ref, raw, cache),
  );
  cache.set(name, resolvedValue);
  return resolvedValue;
}

function resolveScope(raw: Map<string, string>): Map<string, string> {
  const cache = new Map<string, string>();
  for (const name of raw.keys()) {
    resolve(name, raw, cache);
  }
  return cache;
}

export interface TokenScopes {
  light: Map<string, string>;
  dark: Map<string, string>;
  /** Un-resolved :root declarations — used to detect accidental hex duplication
   * among primitive tokens, as opposed to intentional var() aliases. */
  rawRoot: Map<string, string>;
}

export function loadTokenScopes(): TokenScopes {
  const css = readFileSync(TOKENS_CSS_PATH, 'utf-8');

  const rootRaw = parseDeclarations(extractBlock(css, ':root'));
  const darkBlockRaw = parseDeclarations(extractBlock(css, '[data-theme="dark"]'));

  const light = resolveScope(rootRaw);

  // Dark theme only overrides specific vars; everything else cascades from :root.
  const darkRaw = new Map([...rootRaw, ...darkBlockRaw]);
  const dark = resolveScope(darkRaw);

  return { light, dark, rawRoot: rootRaw };
}

export function get(scope: Map<string, string>, name: string): string {
  const value = scope.get(name);
  if (value === undefined) {
    throw new Error(`Unknown token "--${name}"`);
  }
  return value;
}

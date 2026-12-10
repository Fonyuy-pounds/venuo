import { describe, expect, it } from 'vitest';
import { contrastRatio } from './contrast';
import { CONTRAST_PAIRINGS } from './contrast-pairings';
import { get, loadTokenScopes } from './resolve-tokens';

const { light, dark, rawRoot } = loadTokenScopes();
const SCOPES = { light, dark } as const;

describe('VENUO color-token contrast (Directive §4.1.3/§4.1.7)', () => {
  for (const pairing of CONTRAST_PAIRINGS) {
    for (const theme of pairing.themes) {
      it(`${pairing.name} meets ${pairing.minRatio}:1 in ${theme} theme`, () => {
        const scope = SCOPES[theme];
        const fg = get(scope, pairing.foreground);
        const bg = get(scope, pairing.background);
        const ratio = contrastRatio(fg, bg);
        expect(ratio).toBeGreaterThanOrEqual(pairing.minRatio);
      });
    }
  }

  it('no two distinct primitive tokens share a hex value without being an explicit alias', () => {
    const byHex = new Map<string, string[]>();

    for (const [name, value] of rawRoot) {
      const isHexLiteral = /^#[0-9a-fA-F]{3,8}$/.test(value);
      if (!isHexLiteral) continue; // var() aliases and gradients are allowed to repeat
      const normalized = value.toLowerCase();
      const names = byHex.get(normalized) ?? [];
      names.push(name);
      byHex.set(normalized, names);
    }

    const duplicates = [...byHex.entries()].filter(([, names]) => names.length > 1);
    expect(duplicates, `Duplicate raw hex values found: ${JSON.stringify(duplicates)}`).toEqual([]);
  });
});

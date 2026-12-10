import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FlatCompat } from '@eslint/eslintrc';
import { venuoBaseRules } from '@venuo/config/eslint/base.mjs';
import { venuoColorGuardRules } from '@venuo/config/eslint/no-raw-colors.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = [
  {
    // Pre-existing gap: nothing excluded the Next.js build output, so `eslint .`
    // was linting compiled webpack bundles in .next/ (thousands of noise errors).
    ignores: ['.next/**', 'next-env.d.ts'],
  },
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    files: ['src/components/**/*.{ts,tsx}'],
    rules: venuoBaseRules,
  },
  {
    // §4.1.7 item 5 must cover every source file, not just components/ — but the
    // services-isolation rule in venuoBaseRules is components-only (pages legitimately
    // call services directly), so the color guard gets its own, wider entry.
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': ['error', ...venuoColorGuardRules],
    },
  },
];

export default eslintConfig;

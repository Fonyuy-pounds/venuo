/**
 * Every foreground/background token pairing actually used by VENUO components,
 * with the WCAG 2.2 AA threshold each must meet (§4.1.3). Shared by the
 * automated test (contrast.test.ts) and the Storybook color-system preview
 * so both report the same, single source of truth.
 */
export interface ContrastPairing {
  name: string;
  foreground: string;
  background: string;
  /** 4.5 = normal text, 3 = large text (18pt/14pt bold) or meaningful UI components. */
  minRatio: 4.5 | 3;
  themes: Array<'light' | 'dark'>;
}

export const CONTRAST_PAIRINGS: ContrastPairing[] = [
  { name: 'Body text', foreground: 'foreground', background: 'background', minRatio: 4.5, themes: ['light', 'dark'] },
  { name: 'Muted text', foreground: 'muted-foreground', background: 'background', minRatio: 4.5, themes: ['light', 'dark'] },
  { name: 'Primary button label', foreground: 'primary-foreground', background: 'primary', minRatio: 4.5, themes: ['light', 'dark'] },
  {
    name: 'Laterite text on white surfaces (link style)',
    foreground: 'primary',
    background: 'surface',
    minRatio: 4.5,
    // §4.1.3: Laterite on Ivory is 4.30 (fails) and on Indigo is 3.30 (fails) —
    // Laterite text only passes on White (`surface`), not the Ivory `background`.
    themes: ['light'],
  },
  { name: 'Destructive button label', foreground: 'destructive-foreground', background: 'destructive', minRatio: 4.5, themes: ['light', 'dark'] },
  { name: 'Success fill label', foreground: 'success-foreground', background: 'success', minRatio: 4.5, themes: ['light', 'dark'] },
  { name: 'Success text on dark background', foreground: 'success', background: 'background', minRatio: 4.5, themes: ['dark'] },
  { name: 'Success text on dark surface', foreground: 'success', background: 'surface', minRatio: 4.5, themes: ['dark'] },
  { name: 'Destructive text on dark background', foreground: 'destructive', background: 'background', minRatio: 4.5, themes: ['dark'] },
  { name: 'Destructive text on dark surface', foreground: 'destructive', background: 'surface', minRatio: 4.5, themes: ['dark'] },
  { name: 'Warning fill label', foreground: 'warning-foreground', background: 'warning', minRatio: 4.5, themes: ['light', 'dark'] },
  { name: 'Info fill label', foreground: 'info-foreground', background: 'info', minRatio: 4.5, themes: ['light', 'dark'] },
  { name: 'Accent (gold) badge label', foreground: 'accent-foreground', background: 'accent', minRatio: 4.5, themes: ['light', 'dark'] },
  { name: 'Valid status badge', foreground: 'status-valid', background: 'status-valid-bg', minRatio: 4.5, themes: ['light', 'dark'] },
  { name: 'Invalid status badge', foreground: 'status-invalid', background: 'status-invalid-bg', minRatio: 4.5, themes: ['light', 'dark'] },
  { name: 'Already-scanned status badge', foreground: 'status-already-scanned', background: 'status-already-scanned-bg', minRatio: 4.5, themes: ['light', 'dark'] },
  { name: 'Pending status badge', foreground: 'status-pending', background: 'status-pending-bg', minRatio: 4.5, themes: ['light', 'dark'] },
  { name: 'Expired status badge', foreground: 'status-expired', background: 'status-expired-bg', minRatio: 4.5, themes: ['light', 'dark'] },
  { name: 'Sold-out status badge', foreground: 'status-sold-out', background: 'status-sold-out-bg', minRatio: 4.5, themes: ['light', 'dark'] },
  { name: 'Cancelled status badge', foreground: 'status-cancelled', background: 'status-cancelled-bg', minRatio: 4.5, themes: ['light', 'dark'] },
  { name: 'Input/control border vs background', foreground: 'border-strong', background: 'background', minRatio: 3, themes: ['light', 'dark'] },
  { name: 'Input/control border vs surface', foreground: 'border-strong', background: 'surface', minRatio: 3, themes: ['light', 'dark'] },
];

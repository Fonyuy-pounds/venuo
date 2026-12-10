import { describe, expect, it } from 'vitest';
import { generateQrMatrix } from './qr';

describe('generateQrMatrix', () => {
  it('generates a square QR matrix with standard 7x7 finder patterns', () => {
    const matrix = generateQrMatrix('VNU:1:tkt-demo-001:sig-demo-only');
    const size = matrix.length;

    expect(size).toBeGreaterThanOrEqual(21);
    expect(matrix.every((row) => row.length === size)).toBe(true);

    // Top-left finder corner (0,0) and center (3,3) must be dark
    expect(matrix[0]?.[0]).toBe(true);
    expect(matrix[3]?.[3]).toBe(true);
    // Top-left finder inner white ring (1,1) must be light
    expect(matrix[1]?.[1]).toBe(false);
  });
});

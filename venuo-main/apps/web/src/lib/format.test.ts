import { describe, expect, it } from 'vitest';
import {
  formatDoualaDate,
  formatXAF,
  isValidCameroonPhone,
  normalizeCameroonPhone,
} from './format';

describe('formatXAF', () => {
  it('formats integer XAF in English and French without decimals', () => {
    const en = formatXAF(5000, 'en').replace(/\s+/g, ' ');
    const fr = formatXAF(5000, 'fr').replace(/\s+/g, ' ');

    expect(en).toContain('5,000');
    expect(en).toContain('XAF');
    expect(fr).toContain('5 000');
    expect(fr).toContain('FCFA');
  });

  it('throws when passed a float', () => {
    expect(() => formatXAF(5000.5, 'en')).toThrow();
  });
});

describe('formatDoualaDate', () => {
  it('converts UTC timestamp to Africa/Douala (UTC+1)', () => {
    const formatted = formatDoualaDate('2026-11-28T19:00:00.000Z', 'en', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    expect(formatted).toContain('20:00');
  });

  it('uses an explicit non-Douala event timezone when provided', () => {
    const formatted = formatDoualaDate(
      '2026-11-28T19:00:00.000Z',
      'en',
      {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      },
      'Africa/Nairobi',
    );
    expect(formatted).toContain('22:00');
  });
});

describe('Cameroon phone validation', () => {
  it('normalizes valid 9-digit mobile numbers with or without +237', () => {
    expect(normalizeCameroonPhone('677 12 34 56')).toBe('+237677123456');
    expect(normalizeCameroonPhone('+237 699-00-11-22')).toBe('+237699001122');
    expect(isValidCameroonPhone('655112233')).toBe(true);
  });

  it('rejects invalid numbers', () => {
    expect(normalizeCameroonPhone('12345')).toBeNull();
    expect(normalizeCameroonPhone('577123456')).toBeNull();
    expect(isValidCameroonPhone('abc')).toBe(false);
  });
});

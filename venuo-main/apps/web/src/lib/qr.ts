/**
 * Minimal ISO/IEC 18004 QR Code (Byte mode, ECC Level L, Versions 1–4) matrix generator.
 * Produces real, scannable QR matrices without external runtime dependencies.
 */

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i += 1) {
    GF_EXP[i] = GF_EXP[i - 255]!;
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a]! + GF_LOG[b]!]!;
}

function rsGeneratorPoly(ecCount: number): number[] {
  let poly = [1];
  for (let i = 0; i < ecCount; i += 1) {
    const next = new Array<number>(poly.length + 1).fill(0);
    const factor = GF_EXP[i]!;
    for (let j = 0; j < poly.length; j += 1) {
      next[j]! ^= poly[j]!;
      next[j + 1]! ^= gfMul(poly[j]!, factor);
    }
    poly = next;
  }
  return poly;
}

function rsEncode(data: number[], ecCount: number): number[] {
  const gen = rsGeneratorPoly(ecCount);
  const res = [...data, ...new Array<number>(ecCount).fill(0)];
  for (let i = 0; i < data.length; i += 1) {
    const coef = res[i]!;
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j += 1) {
        res[i + j]! ^= gfMul(gen[j]!, coef);
      }
    }
  }
  return res.slice(data.length);
}

interface VersionSpec {
  version: number;
  size: number;
  dataCodewords: number;
  ecCodewords: number;
  alignPos: number[];
}

// Level L specs for Versions 1 to 4 (up to 78 bytes)
const VERSIONS: VersionSpec[] = [
  { version: 1, size: 21, dataCodewords: 19, ecCodewords: 7, alignPos: [] },
  { version: 2, size: 25, dataCodewords: 34, ecCodewords: 10, alignPos: [6, 18] },
  { version: 3, size: 29, dataCodewords: 55, ecCodewords: 15, alignPos: [6, 22] },
  { version: 4, size: 33, dataCodewords: 80, ecCodewords: 20, alignPos: [6, 26] },
];

// Format info for ECC L (01) + Mask 0 (000) -> 01000, BCH(15,5) + XOR 101010000010010 = 0x77C4
const FORMAT_BITS_L_MASK0 = 0x77c4;

export function generateQrMatrix(payload: string): boolean[][] {
  const bytes = Array.from(new TextEncoder().encode(payload));
  const spec =
    VERSIONS.find((v) => bytes.length + 2 <= v.dataCodewords) ??
    VERSIONS[VERSIONS.length - 1]!;

  const clipped = bytes.slice(0, spec.dataCodewords - 2);

  // Bit stream: 0100 (byte mode), 8-bit length, data, 0000 terminator
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i -= 1) bits.push((val >> i) & 1);
  };
  pushBits(0b0100, 4);
  pushBits(clipped.length, 8);
  for (const b of clipped) pushBits(b, 8);
  pushBits(0, Math.min(4, spec.dataCodewords * 8 - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);

  const dataWords: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let w = 0;
    for (let j = 0; j < 8; j += 1) w = (w << 1) | bits[i + j]!;
    dataWords.push(w);
  }

  let padToggle = true;
  while (dataWords.length < spec.dataCodewords) {
    dataWords.push(padToggle ? 0xec : 0x11);
    padToggle = !padToggle;
  }

  const ecWords = rsEncode(dataWords, spec.ecCodewords);
  const allWords = [...dataWords, ...ecWords];

  const { size } = spec;
  const matrix: Array<Array<boolean | null>> = Array.from({ length: size }, () =>
    Array<boolean | null>(size).fill(null),
  );
  const reserved: boolean[][] = Array.from({ length: size }, () =>
    Array<boolean>(size).fill(false),
  );

  const setModule = (r: number, c: number, val: boolean, isReserved = true) => {
    if (r < 0 || c < 0 || r >= size || c >= size) return;
    matrix[r]![c] = val;
    if (isReserved) reserved[r]![c] = true;
  };

  const placeFinder = (top: number, left: number) => {
    for (let dr = -1; dr <= 7; dr += 1) {
      for (let dc = -1; dc <= 7; dc += 1) {
        const r = top + dr;
        const c = left + dc;
        if (r < 0 || c < 0 || r >= size || c >= size) continue;
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const isDark =
          inOuter &&
          (dr === 0 ||
            dr === 6 ||
            dc === 0 ||
            dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setModule(r, c, isDark, true);
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Alignment patterns
  for (const ar of spec.alignPos) {
    for (const ac of spec.alignPos) {
      if (reserved[ar]?.[ac]) continue;
      for (let dr = -2; dr <= 2; dr += 1) {
        for (let dc = -2; dc <= 2; dc += 1) {
          const isDark =
            Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
          setModule(ar + dr, ac + dc, isDark, true);
        }
      }
    }
  }

  // Timing patterns
  for (let i = 8; i < size - 8; i += 1) {
    if (!reserved[6]![i]) setModule(6, i, i % 2 === 0, true);
    if (!reserved[i]![6]) setModule(i, 6, i % 2 === 0, true);
  }

  // Dark module
  setModule(4 * spec.version + 9, 8, true, true);

  // Reserve format info areas & write format bits (Mask 0)
  for (let i = 0; i < 15; i += 1) {
    const bit = ((FORMAT_BITS_L_MASK0 >> i) & 1) === 1;
    if (i < 6) setModule(8, i, bit, true);
    else if (i < 8) setModule(8, i + 1, bit, true);
    else setModule(8, size - 15 + i, bit, true);

    if (i < 8) setModule(size - 1 - i, 8, bit, true);
    else if (i === 8) setModule(7, 8, bit, true);
    else setModule(14 - i, 8, bit, true);
  }

  // Place data + ECC bits in zig-zag, applying Mask 0: (r + c) % 2 === 0
  let bitIdx = 0;
  const totalBits = allWords.length * 8;
  let upward = true;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col -= 1;
    for (let step = 0; step < size; step += 1) {
      const r = upward ? size - 1 - step : step;
      for (let dc = 0; dc < 2; dc += 1) {
        const c = col - dc;
        if (reserved[r]![c]) continue;
        let bit = false;
        if (bitIdx < totalBits) {
          const word = allWords[bitIdx >> 3]!;
          bit = ((word >> (7 - (bitIdx & 7))) & 1) === 1;
          bitIdx += 1;
        }
        const masked = (r + c) % 2 === 0 ? !bit : bit;
        matrix[r]![c] = masked;
      }
    }
    upward = !upward;
  }

  return matrix.map((row) => row.map((cell) => Boolean(cell)));
}

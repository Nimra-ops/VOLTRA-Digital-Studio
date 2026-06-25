const {
  normalizedOffset,
  blobParallax,
  cardTilt,
} = require('../src/parallax');

describe('normalizedOffset', () => {
  it('returns -0.5 when cursor is at the left/top edge', () => {
    expect(normalizedOffset(100, 100, 200)).toBe(-0.5);
  });

  it('returns 0 when cursor is at the center', () => {
    expect(normalizedOffset(200, 100, 200)).toBe(0);
  });

  it('returns 0.5 when cursor is at the right/bottom edge', () => {
    expect(normalizedOffset(300, 100, 200)).toBe(0.5);
  });

  it('returns 0 when size is 0 (prevents division by zero)', () => {
    expect(normalizedOffset(150, 100, 0)).toBe(0);
  });

  it('handles negative values correctly', () => {
    const result = normalizedOffset(50, 100, 200);
    expect(result).toBeCloseTo(-0.75);
  });
});

describe('blobParallax', () => {
  it('calculates translation for first blob (index 0)', () => {
    const result = blobParallax(0.5, -0.3, 0);
    expect(result.x).toBeCloseTo(0.5 * 15);
    expect(result.y).toBeCloseTo(-0.3 * 15);
  });

  it('scales factor by (index + 1)', () => {
    const r0 = blobParallax(0.5, 0.5, 0);
    const r1 = blobParallax(0.5, 0.5, 1);
    const r2 = blobParallax(0.5, 0.5, 2);
    expect(r1.x).toBeCloseTo(r0.x * 2);
    expect(r2.x).toBeCloseTo(r0.x * 3);
  });

  it('respects custom baseFactor', () => {
    const result = blobParallax(1, 1, 0, 10);
    expect(result.x).toBe(10);
    expect(result.y).toBe(10);
  });

  it('returns 0 translation when cursor is centered', () => {
    const result = blobParallax(0, 0, 2);
    expect(result.x).toBe(0);
    expect(result.y).toBe(0);
  });
});

describe('cardTilt', () => {
  it('returns correct rotations at center', () => {
    const result = cardTilt(0, 0);
    expect(result.rotateY).toBe(0);
    expect(result.rotateX).toBeCloseTo(0);
  });

  it('returns max rotation at edge', () => {
    const result = cardTilt(0.5, 0.5);
    expect(result.rotateY).toBe(3);
    expect(result.rotateX).toBe(-3);
  });

  it('respects custom maxDeg', () => {
    const result = cardTilt(0.5, 0.5, 10);
    expect(result.rotateY).toBe(5);
    expect(result.rotateX).toBe(-5);
  });

  it('inverts rotateX relative to normalizedY', () => {
    const result = cardTilt(0.3, -0.2);
    expect(result.rotateY).toBeCloseTo(0.3 * 6);
    expect(result.rotateX).toBeCloseTo(0.2 * 6);
  });
});

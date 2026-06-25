const {
  calculateStep,
  nextCounterValue,
  generateCounterSequence,
} = require('../src/counter');

describe('calculateStep', () => {
  it('returns floor(target / frames)', () => {
    expect(calculateStep(120, 60)).toBe(2);
  });

  it('returns at least 1', () => {
    expect(calculateStep(10, 60)).toBe(1);
  });

  it('returns 1 for target of 0', () => {
    expect(calculateStep(0, 60)).toBe(1);
  });

  it('handles large targets', () => {
    expect(calculateStep(6000, 60)).toBe(100);
  });

  it('uses default frames of 60', () => {
    expect(calculateStep(180)).toBe(3);
  });
});

describe('nextCounterValue', () => {
  it('increments by step', () => {
    const result = nextCounterValue(0, 5, 100);
    expect(result).toEqual({ value: 5, done: false });
  });

  it('caps at target when next exceeds it', () => {
    const result = nextCounterValue(98, 5, 100);
    expect(result).toEqual({ value: 100, done: true });
  });

  it('caps at target when next equals it exactly', () => {
    const result = nextCounterValue(95, 5, 100);
    expect(result).toEqual({ value: 100, done: true });
  });

  it('handles step of 1', () => {
    const result = nextCounterValue(99, 1, 100);
    expect(result).toEqual({ value: 100, done: true });
  });
});

describe('generateCounterSequence', () => {
  it('ends with the exact target value', () => {
    const seq = generateCounterSequence(100);
    expect(seq[seq.length - 1]).toBe(100);
  });

  it('all intermediate values are less than target', () => {
    const seq = generateCounterSequence(100);
    for (let i = 0; i < seq.length - 1; i++) {
      expect(seq[i]).toBeLessThan(100);
    }
  });

  it('values are strictly increasing', () => {
    const seq = generateCounterSequence(250);
    for (let i = 1; i < seq.length; i++) {
      expect(seq[i]).toBeGreaterThan(seq[i - 1]);
    }
  });

  it('handles small target', () => {
    const seq = generateCounterSequence(3);
    expect(seq[seq.length - 1]).toBe(3);
    expect(seq.length).toBeGreaterThan(0);
  });

  it('handles target of 1', () => {
    const seq = generateCounterSequence(1);
    expect(seq).toEqual([1]);
  });
});

const {
  REVEAL_OPTIONS,
  COUNTER_OPTIONS,
  createRevealCallback,
} = require('../src/reveal');

describe('REVEAL_OPTIONS', () => {
  it('has threshold of 0.15', () => {
    expect(REVEAL_OPTIONS.threshold).toBe(0.15);
  });

  it('has expected rootMargin', () => {
    expect(REVEAL_OPTIONS.rootMargin).toBe('0px 0px -40px 0px');
  });
});

describe('COUNTER_OPTIONS', () => {
  it('has threshold of 0.5', () => {
    expect(COUNTER_OPTIONS.threshold).toBe(0.5);
  });
});

describe('createRevealCallback', () => {
  it('returns a function', () => {
    expect(typeof createRevealCallback('visible')).toBe('function');
  });

  it('adds class and unobserves when isIntersecting is true', () => {
    const callback = createRevealCallback('visible');
    const target = document.createElement('div');
    const unobserve = jest.fn();
    const observer = { unobserve };

    const entries = [{ isIntersecting: true, target }];
    callback(entries, observer);

    expect(target.classList.contains('visible')).toBe(true);
    expect(unobserve).toHaveBeenCalledWith(target);
  });

  it('does nothing when isIntersecting is false', () => {
    const callback = createRevealCallback('visible');
    const target = document.createElement('div');
    const unobserve = jest.fn();
    const observer = { unobserve };

    const entries = [{ isIntersecting: false, target }];
    callback(entries, observer);

    expect(target.classList.contains('visible')).toBe(false);
    expect(unobserve).not.toHaveBeenCalled();
  });

  it('handles multiple entries', () => {
    const callback = createRevealCallback('show');
    const target1 = document.createElement('div');
    const target2 = document.createElement('div');
    const unobserve = jest.fn();
    const observer = { unobserve };

    const entries = [
      { isIntersecting: true, target: target1 },
      { isIntersecting: false, target: target2 },
    ];
    callback(entries, observer);

    expect(target1.classList.contains('show')).toBe(true);
    expect(target2.classList.contains('show')).toBe(false);
    expect(unobserve).toHaveBeenCalledTimes(1);
    expect(unobserve).toHaveBeenCalledWith(target1);
  });

  it('uses the className argument', () => {
    const callback = createRevealCallback('custom-class');
    const target = document.createElement('div');
    const observer = { unobserve: jest.fn() };

    callback([{ isIntersecting: true, target }], observer);
    expect(target.classList.contains('custom-class')).toBe(true);
  });
});

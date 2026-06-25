const {
  SCROLL_THRESHOLD,
  BACK_TO_TOP_THRESHOLD,
  shouldNavBeScrolled,
  shouldShowBackToTop,
  getActiveSection,
} = require('../src/navbar');

describe('shouldNavBeScrolled', () => {
  it('returns false when scrollY is 0', () => {
    expect(shouldNavBeScrolled(0)).toBe(false);
  });

  it('returns false at exact threshold', () => {
    expect(shouldNavBeScrolled(SCROLL_THRESHOLD)).toBe(false);
  });

  it('returns true just above threshold', () => {
    expect(shouldNavBeScrolled(SCROLL_THRESHOLD + 1)).toBe(true);
  });

  it('returns true at large scroll values', () => {
    expect(shouldNavBeScrolled(1000)).toBe(true);
  });
});

describe('shouldShowBackToTop', () => {
  it('returns false when scrollY is 0', () => {
    expect(shouldShowBackToTop(0)).toBe(false);
  });

  it('returns false at exact threshold', () => {
    expect(shouldShowBackToTop(BACK_TO_TOP_THRESHOLD)).toBe(false);
  });

  it('returns true just above threshold', () => {
    expect(shouldShowBackToTop(BACK_TO_TOP_THRESHOLD + 1)).toBe(true);
  });

  it('returns true at large scroll values', () => {
    expect(shouldShowBackToTop(5000)).toBe(true);
  });
});

describe('getActiveSection', () => {
  const sections = [
    { offsetTop: 0, id: 'hero' },
    { offsetTop: 600, id: 'about' },
    { offsetTop: 1200, id: 'services' },
    { offsetTop: 1800, id: 'contact' },
  ];

  it('returns empty string when scrollY is before all sections', () => {
    expect(getActiveSection(sections, -200)).toBe('');
  });

  it('returns first section id when at top', () => {
    expect(getActiveSection(sections, 0)).toBe('hero');
  });

  it('returns "about" when scrolled past its offset minus default offset', () => {
    expect(getActiveSection(sections, 600 - 120)).toBe('about');
  });

  it('returns "services" when scrolled into services region', () => {
    expect(getActiveSection(sections, 1200 - 120)).toBe('services');
  });

  it('returns last section for very large scroll', () => {
    expect(getActiveSection(sections, 10000)).toBe('contact');
  });

  it('respects custom offset parameter', () => {
    expect(getActiveSection(sections, 550, 50)).toBe('about');
  });

  it('returns empty string for empty sections array', () => {
    expect(getActiveSection([], 500)).toBe('');
  });
});

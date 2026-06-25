const { shouldShowItem, filterItems } = require('../src/portfolio');

describe('shouldShowItem', () => {
  it('returns true when filter is "all"', () => {
    expect(shouldShowItem('all', 'web')).toBe(true);
    expect(shouldShowItem('all', 'brand')).toBe(true);
    expect(shouldShowItem('all', '')).toBe(true);
  });

  it('returns true when filter matches category', () => {
    expect(shouldShowItem('web', 'web')).toBe(true);
  });

  it('returns false when filter does not match category', () => {
    expect(shouldShowItem('web', 'brand')).toBe(false);
  });

  it('is case-sensitive', () => {
    expect(shouldShowItem('Web', 'web')).toBe(false);
  });
});

describe('filterItems', () => {
  const items = [
    { category: 'web' },
    { category: 'brand' },
    { category: 'web' },
    { category: 'app' },
  ];

  it('returns all items visible when filter is "all"', () => {
    const { visible, hidden } = filterItems(items, 'all');
    expect(visible).toHaveLength(4);
    expect(hidden).toHaveLength(0);
  });

  it('filters correctly for "web"', () => {
    const { visible, hidden } = filterItems(items, 'web');
    expect(visible).toHaveLength(2);
    expect(hidden).toHaveLength(2);
    expect(visible.every((i) => i.category === 'web')).toBe(true);
  });

  it('filters correctly for "brand"', () => {
    const { visible, hidden } = filterItems(items, 'brand');
    expect(visible).toHaveLength(1);
    expect(hidden).toHaveLength(3);
  });

  it('returns all hidden for non-matching filter', () => {
    const { visible, hidden } = filterItems(items, 'nonexistent');
    expect(visible).toHaveLength(0);
    expect(hidden).toHaveLength(4);
  });

  it('handles empty items array', () => {
    const { visible, hidden } = filterItems([], 'web');
    expect(visible).toHaveLength(0);
    expect(hidden).toHaveLength(0);
  });
});

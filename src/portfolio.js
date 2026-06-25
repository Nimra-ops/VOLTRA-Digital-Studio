/**
 * Portfolio filter logic.
 */

/**
 * Given a filter string and an item's category, decide whether the item should
 * be shown.
 * @param {string} filter - The active filter value (e.g. 'all', 'web', 'brand').
 * @param {string} category - The item's data-category attribute.
 * @returns {boolean}
 */
function shouldShowItem(filter, category) {
  return filter === 'all' || category === filter;
}

/**
 * Filter a list of items. Returns two arrays: visible and hidden.
 * Each item is expected to have a `category` property.
 * @param {{ category: string }[]} items
 * @param {string} filter
 * @returns {{ visible: { category: string }[], hidden: { category: string }[] }}
 */
function filterItems(items, filter) {
  const visible = [];
  const hidden = [];
  for (const item of items) {
    if (shouldShowItem(filter, item.category)) {
      visible.push(item);
    } else {
      hidden.push(item);
    }
  }
  return { visible, hidden };
}

module.exports = { shouldShowItem, filterItems };

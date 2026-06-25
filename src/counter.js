/**
 * Counter animation utilities.
 */

/**
 * Calculate the step increment for the counter animation.
 * @param {number} target - The target number.
 * @param {number} [frames=60] - Number of animation frames.
 * @returns {number}
 */
function calculateStep(target, frames = 60) {
  return Math.max(1, Math.floor(target / frames));
}

/**
 * Compute the next counter value given a current value, step, and target.
 * @param {number} current
 * @param {number} step
 * @param {number} target
 * @returns {{ value: number, done: boolean }}
 */
function nextCounterValue(current, step, target) {
  const next = current + step;
  if (next >= target) {
    return { value: target, done: true };
  }
  return { value: next, done: false };
}

/**
 * Generate the full sequence of counter values from 0 to target.
 * @param {number} target
 * @param {number} [frames=60]
 * @returns {number[]}
 */
function generateCounterSequence(target, frames = 60) {
  const step = calculateStep(target, frames);
  const values = [];
  let current = 0;
  while (true) {
    current += step;
    if (current >= target) {
      values.push(target);
      break;
    }
    values.push(current);
  }
  return values;
}

module.exports = { calculateStep, nextCounterValue, generateCounterSequence };

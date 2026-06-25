/**
 * Parallax and tilt effect calculations.
 */

/**
 * Calculate normalized offset (-0.5 to 0.5) of a cursor position within a
 * bounding rectangle.
 * @param {number} clientPos - e.clientX or e.clientY
 * @param {number} rectStart - rect.left or rect.top
 * @param {number} rectSize - rect.width or rect.height
 * @returns {number}
 */
function normalizedOffset(clientPos, rectStart, rectSize) {
  if (rectSize === 0) return 0;
  return (clientPos - rectStart) / rectSize - 0.5;
}

/**
 * Calculate the parallax translation for a blob element.
 * @param {number} normalizedX - normalizedOffset on X axis
 * @param {number} normalizedY - normalizedOffset on Y axis
 * @param {number} index - 0-based index of the blob
 * @param {number} [baseFactor=15] - base movement factor
 * @returns {{ x: number, y: number }}
 */
function blobParallax(normalizedX, normalizedY, index, baseFactor = 15) {
  const factor = (index + 1) * baseFactor;
  return {
    x: normalizedX * factor,
    y: normalizedY * factor,
  };
}

/**
 * Calculate the tilt transform values for the hero card.
 * @param {number} normalizedX
 * @param {number} normalizedY
 * @param {number} [maxDeg=6]
 * @returns {{ rotateY: number, rotateX: number }}
 */
function cardTilt(normalizedX, normalizedY, maxDeg = 6) {
  return {
    rotateY: normalizedX * maxDeg,
    rotateX: -normalizedY * maxDeg,
  };
}

module.exports = { normalizedOffset, blobParallax, cardTilt };

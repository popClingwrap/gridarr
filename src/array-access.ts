/**Exports methods and utils for interacting with the grid using array indexes rather than x/y coords */
import { GridCoord, Wrap } from './grid.model.js';
import { normalise, wrapDirections } from './grid.utils.js';

/**
 * Converts an x/y coord on the 2D grid to an index within the 1D buffer.
 * Obeys wrapMode but does not perform checks for out-of-bounds coords where wrapMode allows such.
 * Use get(x,y) if you need out-of-bound coords to return undefined.
 * @param x - The column index (0-based).
 * @param y - The row index (0-based).
 * @returns The 1D buffer index.
 */
export function toIndex<T>(
  x: number,
  y: number,
  w: number,
  h: number,
  wrapMode: Wrap
) {
  const { wrapHoriz, wrapVert } = wrapDirections(wrapMode);
  const nx = normalise(x, w, wrapHoriz);
  const ny = normalise(y, h, wrapVert);
  return ny * w + nx;
}

/**
 * Converts an index in the 1D buffer to an x/y coord on the 2D grid
 * Does not perform checks for out-of-bounds coords.
 * Use getByIndex(i) if you need out-of-bound indexes to return undefined.
 * @param i - The linear 1D buffer index.
 * @param w - The width of the grid
 * @returns The `{ x, y }` grid coordinates
 */
export function toCoord(i: number, w: number): GridCoord {
  return { x: i % w, y: Math.floor(i / w) };
}

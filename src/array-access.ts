/**Exports methods and utils for interacting with the grid using array indexes rather than x/y coords */

import { GridArrError, GridArrErrorCode } from './error-factory.js';
import { GridCoord, Wrap } from './grid.model.js';
import { normalise, wrapDirections } from './grid.utils.js';
import { GRID_BUFFER } from './index.js';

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
 * Safe setter for cell value, using buffer index, with bounds checking. Throws OUT_OF_RANGE if out of bounds
 * @param grid
 * @param index
 * @param value
 */
export function setByIndex<T>(
  grid: { readonly [GRID_BUFFER]: T[] },
  index: number,
  value: T
): void {
  const buffer = grid[GRID_BUFFER];

  if (!indexIsInBounds(buffer, index)) {
    throw new GridArrError(GridArrErrorCode.OUT_OF_RANGE, { index });
  }
  buffer[index] = value;
}

/**
 * Safe getter using buffer index, with bounds checking. Returns undefined if out of bounds.
 * @param grid - An instance of GridArr
 * @param index - The buffer index to retrieve a value from
 * @returns <T>|undefined - Value from the buffer
 */
export function getByIndex<T>(
  grid: { readonly [GRID_BUFFER]: T[] },
  index: number
): T | undefined {
  const buffer = grid[GRID_BUFFER];
  if (!indexIsInBounds(buffer, index)) {
    return undefined;
  }
  return buffer[index];
}

/**
   * Converts an index in the 1D buffer to an x/y coord on the 2D grid
   * Does not perform checks for out-of-bounds coords.
   * Use getByIndex(i) if you need out-of-bound indexes to return undefined.
   * @param i - The linear 1D buffer index.
   * @param w - The width of the grid
   * @returns The `{ x, y }` grid coordinates
   */
  export function toCoord(i: number, w:number): GridCoord {
    return { x: i % w, y: Math.floor(i / w) };
  }

/**
 * Checks if the given index exists within buffer boundaries.
 * @param buffer
 * @param index
 * @returns boolean
 */
function indexIsInBounds<T>(buffer: T[], index: number): boolean {
  return index >= 0 && index < buffer.length;
}

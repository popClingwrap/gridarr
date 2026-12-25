/**Exports utilities and helpers to manage underlying grid calculationms */

import { Wrap } from './grid.model.js';

/**
 * Normalizes an individual coordinate axis based on whether wrapping is enabled.
 * DOES NOT guard against out-of-bounds results if no wrapping is applied
 * @param val the index within the row or col
 * @param axisMax The ceiling of the row or col (grid width or height)
 * @param shouldWrap A boolean to say if values should wrap or not
 * @returns An index within the row or col with wrapping applied if required
 */
export function normalise(val: number, axisMax: number, shouldWrap: boolean) {
  return shouldWrap ? ((val % axisMax) + axisMax) % axisMax : val;
}

/**
 * Resolves the correct Wrap value to use based on grid level and override settings
 * @param gridLevel The wrap value set on the grid at creation
 * @param override An optional, function specific override to the grid level setting
 * @returns The correct wrap value
 */
export function resolveWrapping(gridLevel: Wrap, override?: Wrap): Wrap {
  const mode = override ?? gridLevel;

  const wrapHoriz = mode === Wrap.HORIZONTAL || mode === Wrap.BOTH;
  const wrapVert = mode === Wrap.VERTICAL || mode === Wrap.BOTH;

  if (!wrapHoriz && !wrapVert) return Wrap.NONE;
  if (wrapHoriz && !wrapVert) return Wrap.HORIZONTAL;
  if (!wrapHoriz && wrapVert) return Wrap.VERTICAL;
  return Wrap.BOTH;
}

/**
 * Returns an object that specifies wrapping on each axis based on the currently active wrap mode.
 * @param mode The wrap mode being applied at at this step
 * @returns Object {wrapHoriz:boolean, wrapVert:boolean}
 */
export function wrapDirections(wrapMode: Wrap): {
  wrapHoriz: boolean;
  wrapVert: boolean;
} {
  return {
    wrapHoriz: wrapMode === Wrap.HORIZONTAL || wrapMode === Wrap.BOTH,
    wrapVert: wrapMode === Wrap.VERTICAL || wrapMode === Wrap.BOTH,
  };
}

/**
 * Checks if the given (x, y) coordinate exists within the supplied boundaries.
 * @param x
 * @param y
 * @param w
 * @param h
 * @param mode
 * @returns boolean
 */
export function isInBounds(
  x: number,
  y: number,
  w: number,
  h: number,
  wrapMode: Wrap
): Boolean {
  const { wrapHoriz, wrapVert } = wrapDirections(wrapMode);
  const xValid = wrapHoriz || (x >= 0 && x < w);
  const yValid = wrapVert || (y >= 0 && y < h);
  return xValid && yValid;
}

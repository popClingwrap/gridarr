import { describe, expect, it } from 'vitest';
import {
  isInBounds,
  normalise,
  resolveWrapping,
  wrapDirections,
} from '../grid.utils.js';
import { Wrap } from '../grid.model.js';

describe('normalise()', () => {
  it.each([
    { val: 1, axisMax: 4, shouldWrap: false, expected: 1 },
    { val: 1, axisMax: 4, shouldWrap: true, expected: 1 },
    { val: 3, axisMax: 4, shouldWrap: false, expected: 3 },
    { val: 3, axisMax: 4, shouldWrap: true, expected: 3 },
    { val: 5, axisMax: 4, shouldWrap: false, expected: 5 },
    { val: 5, axisMax: 4, shouldWrap: true, expected: 1 },
    { val: -1, axisMax: 4, shouldWrap: false, expected: -1 },
    { val: -1, axisMax: 4, shouldWrap: true, expected: 3 },
  ])('Normalises correctly', ({ val, axisMax, shouldWrap, expected }) => {
    expect(normalise(val, axisMax, shouldWrap)).toBe(expected);
  });
});

describe('resolveWrapping()', () => {
  it.each([
    { gridLevel: Wrap.NONE, override: undefined, expected: Wrap.NONE },
    { gridLevel: Wrap.NONE, override: Wrap.BOTH, expected: Wrap.BOTH },
    { gridLevel: Wrap.BOTH, override: undefined, expected: Wrap.BOTH },
    { gridLevel: Wrap.BOTH, override: Wrap.VERTICAL, expected: Wrap.VERTICAL },
  ])(
    'Return the correct wrap mode based on grid settings and overrides',
    ({ gridLevel, override, expected }) => {
      expect(resolveWrapping(gridLevel, override)).toBe(expected);
    }
  );
});

describe('wrapDirectins()', () => {
  it.each([
    { mode: Wrap.NONE, expected: { wrapHoriz: false, wrapVert: false } },
    { mode: Wrap.BOTH, expected: { wrapHoriz: true, wrapVert: true } },
    { mode: Wrap.VERTICAL, expected: { wrapHoriz: false, wrapVert: true } },
    { mode: Wrap.HORIZONTAL, expected: { wrapHoriz: true, wrapVert: false } },
  ])('Return correct values for each wrap mode', ({ mode, expected }) => {
    expect(wrapDirections(mode)).toStrictEqual(expected);
  });
});

describe('isInBounds()', () => {
  it.each([
    { x: 1, y: 1, mode: Wrap.BOTH, expected: true },
    { x: -1, y: -1, mode: Wrap.BOTH, expected: true },
    { x: 1, y: 1, mode: Wrap.NONE, expected: true },
    { x: -1, y: 1, mode: Wrap.NONE, expected: false },
    { x: 1, y: -1, mode: Wrap.VERTICAL, expected: true },
    { x: 1, y: 100, mode: Wrap.VERTICAL, expected: true },
    { x: -1, y: 1, mode: Wrap.HORIZONTAL, expected: true },
    { x: 104, y: 1, mode: Wrap.HORIZONTAL, expected: true },
    { x: 104, y: 11, mode: Wrap.HORIZONTAL, expected: false },
  ])(
    'Correctly determines if an x/y coord is within bounds',
    ({ x, y, mode, expected }) => {
      expect(isInBounds(x, y, 4, 4, mode)).toBe(expected);
    }
  );
});

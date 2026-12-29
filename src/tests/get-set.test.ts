import { describe, expect, it } from 'vitest';
import { Wrap } from '../grid.model.js';
import { GridArr } from '../index.js';
import { GridArrError, GridArrErrorCode } from '../error-factory.js';

describe('get()', () => {
  it.each([
    {
      sampleCoord: { x: 1, y: 0 },
      expected: { index: 1, x: 1, y: 0 },
      wrap: Wrap.NONE,
      desc: 'target in bounds, no wrapping',
    },
    {
      sampleCoord: { x: 1, y: 0 },
      expected: { index: 1, x: 1, y: 0 },
      wrap: Wrap.BOTH,
      desc: 'target in bounds, wrap both',
    },
    {
      sampleCoord: { x: -1, y: -1 },
      expected: { index: 15, x: 3, y: 3 },
      wrap: Wrap.BOTH,
      desc: 'negative XY target, wrap both',
    },
    {
      sampleCoord: { x: -1, y: -1 },
      expected: undefined,
      wrap: Wrap.NONE,
      desc: 'negative XY target, wrap none---',
    },
    {
      sampleCoord: { x: 5, y: 5 },
      expected: undefined,
      wrap: Wrap.NONE,
      desc: 'target out of XY bounds, no wrapping',
    },
    {
      sampleCoord: { x: 5, y: 5 },
      expected: undefined,
      wrap: Wrap.HORIZONTAL,
      desc: 'target out of XY bounds, X wrapping',
    },
    {
      sampleCoord: { x: 5, y: 5 },
      expected: undefined,
      wrap: Wrap.VERTICAL,
      desc: 'target out of XY bounds, Y wrapping',
    },
    {
      sampleCoord: { x: 6, y: 0 },
      expected: undefined,
      wrap: Wrap.VERTICAL,
      desc: 'target out of X bounds, Y wrapping',
    },
    {
      sampleCoord: { x: 1, y: 6 },
      expected: undefined,
      wrap: Wrap.HORIZONTAL,
      desc: 'target out of Y bounds, X wrapping',
    },
  ])('returns for $desc', ({ sampleCoord, expected, wrap }) => {
    const grid = new GridArr({ width: 4, height: 4, wrap });
    expect(grid.get(sampleCoord.x, sampleCoord.y, wrap)).toStrictEqual(
      expected
    );
  });
});

describe('set(x, y)', () => {
  it.each([
    { x: 0, y: 0, wrap: Wrap.NONE, val: 'foo' },
    { x: 6, y: 2, wrap: Wrap.BOTH, val: 'foo' },
    { x: 10, y: 10, wrap: Wrap.BOTH, val: 'foo' },
    { x: 0, y: 10, wrap: Wrap.VERTICAL, val: 'foo' },
    { x: 10, y: 0, wrap: Wrap.HORIZONTAL, val: 'foo' },
  ])(
    'should set the supplied value at the correct index in the buffer',
    ({ x, y, wrap, val }) => {
      const grid = new GridArr({
        width: 4,
        height: 4,
        fill: (i, x, y) => `${i}${x}${y}`,
      });
      grid.set(x, y, val, wrap);
      expect(grid.get(x, y, wrap)).toBe(val);
    }
  );

  it.each([
    { x: 6, y: 0, wrap: Wrap.NONE, val: 'foo' },
    { x: 6, y: 0, wrap: Wrap.VERTICAL, val: 'foo' },
    { x: 0, y: 6, wrap: Wrap.HORIZONTAL, val: 'foo' },
    { x: -1, y: -1, wrap: Wrap.NONE, val: 'foo' },
  ])('should throw an error on invalid coords', ({ x, y, wrap, val }) => {
    const grid = new GridArr({
      width: 4,
      height: 4,
      fill: (i, x, y) => `${i}${x}${y}`,
    });
    try {
      grid.set(x, y, val, wrap);
      expect.fail(
        `Expected GridArrError [${GridArrErrorCode.OUT_OF_RANGE}] to be thrown but get() was successful`
      );
    } catch (err) {
      expect(err).toBeInstanceOf(GridArrError);
      const error = err as GridArrError;
      expect(error.code).toBe(GridArrErrorCode.OUT_OF_RANGE);
    }
  });
});

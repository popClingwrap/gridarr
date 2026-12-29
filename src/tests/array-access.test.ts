import { describe, expect, it } from 'vitest';
import { Wrap } from '../grid.model.js';
import { getByIndex, setByIndex, toCoord, toIndex } from '../array-access.js';
import { GridArr } from '../index.js';
import { GridArrError, GridArrErrorCode } from '../error-factory.js';

describe('toIndex()', () => {
  it.each([
    { x: 0, y: 0, mode: Wrap.NONE, expected: 0 },
    { x: 6, y: 0, mode: Wrap.NONE, expected: 6 },
    { x: 0, y: 2, mode: Wrap.NONE, expected: 8 },
    { x: 0, y: -2, mode: Wrap.NONE, expected: -8 },
    { x: -2, y: 0, mode: Wrap.NONE, expected: -2 },
    { x: -2, y: -2, mode: Wrap.NONE, expected: -10 },
    { x: -2, y: -2, mode: Wrap.BOTH, expected: 10 },
    { x: 5, y: 2, mode: Wrap.BOTH, expected: 9 },
    { x: 5, y: 5, mode: Wrap.BOTH, expected: 5 },
    { x: 5, y: 5, mode: Wrap.VERTICAL, expected: 9 },
    { x: 5, y: 5, mode: Wrap.HORIZONTAL, expected: 21 },
  ])('Return the correct buffer index', ({ x, y, mode, expected }) => {
    expect(toIndex(x, y, 4, 4, mode)).toBe(expected);
  });
});

describe('setByIndex()', () => {
  describe('with in-bounds target', () => {
    it('set the supplied value at the correct buffer index', () => {
      const grid = new GridArr<string>({
        width: 10,
        height: 10,
        fill: (i, x, y) => `${i}, ${x}, ${y}`,
      });
      setByIndex(grid.buffer, 5, 'foo');
      expect(grid.get(5, 0)).toBe('foo');
    });
  });

  describe('with out-of-bounds target', () => {
    it('thrown an error when an out-of-bounds buffer index is targeted', () => {
      const grid = new GridArr<string>({
        width: 10,
        height: 10,
        fill: (i, x, y) => `${i}, ${x}, ${y}`,
      });

      try {
        setByIndex(grid.buffer, 500, 'foo');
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
});

describe('getByIndex()', () => {
  const grid = new GridArr<string>({
    width: 4,
    height: 4,
    fill: (i, x, y) => `${i}${x}${y}`,
  });
  it.each([
    { index: 0, expected: '000' },
    { index: 15, expected: '1533' },
    { index: -1, expected: undefined },
    { index: 16, expected: undefined },
  ])('Return correct value from buffer or undefined', ({ index, expected }) => {
    expect(getByIndex(grid.buffer, index)).toBe(expected);
  });
});

describe('toCoord()', () => {
  it.each([
    { i: 0, w: 4, expected: { x: 0, y: 0 } },
    { i: 6, w: 4, expected: { x: 2, y: 1 } },
    { i: -2, w: 4, expected: { x: -2, y: -1 } },
  ])('Return correct x/y coord for buffer index', ({ i, w, expected }) => {
    expect(toCoord(i, w)).toStrictEqual(expected);
  });
});

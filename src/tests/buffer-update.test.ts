import { describe, expect, it } from 'vitest';
import { GridArr } from '../index.js';

describe('mapCells()', () => {
  it('updates the value of every cell', () => {
    const grid = new GridArr({
      width: 4,
      height: 4,
      fill: (i, x, y) => `${i}${x}${y}`,
    });
    grid.mapCells((val, i, x, y) => {
      return `UPDATED ${i}`;
    });

    expect(grid.get(1, 1)).toBe('UPDATED 5');
  });
});

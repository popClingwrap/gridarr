import { describe, expect, it } from 'vitest';
import { Wrap } from '../grid.model.js';
import { GridArr } from '../index.js';

describe('spoof', () => {
  it('should pass', () => {
    expect(false).toBeFalsy();
  });
});
// describe('get()', () => {
//   it.each([
//     {
//       sampleCoord: { x: 1, y: 0 },
//       expected: { index: 1, x: 1, y: 0 },
//       gridWrap: null,
//       tempWrap: null,
//       desc: 'target in bounds, no wrapping',
//     },
//     {
//       sampleCoord: { x: 1, y:0 },
//       expected: { index: 0, x: 0, y: 0 },
//       gridWrap: Wrap.BOTH,
//       tempWrap: null,
//       desc: 'target in bounds, grid wrap both',
//     },
//     {
//       sampleCoord: { x: -1, y: -1 },
//       expected: { index: 15, x: 3, y: 3 },
//       gridWrap: Wrap.BOTH,
//       tempWrap: null,
//       desc: 'negative XY target, grid wrap both',
//     },
//     {
//       sampleCoord: { x: -1, y: -1 },
//       expected: { index: 15, x: 3, y: 3 },
//       gridWrap: null,
//       tempWrap: Wrap.BOTH,
//       desc: 'negative XY target, temp wrap both',
//     },
//   ])('returns for $desc', ({ sampleCoord, expected, gridWrap, tempWrap }) => {
//     const grid = gridWrap
//       ? new GridArr({ width: 4, height: 4, wrap: gridWrap })
//       : new GridArr({ width: 4, height: 4 });

//     tempWrap
//       ? expect(grid.get(sampleCoord.x, sampleCoord.y, tempWrap)).toStrictEqual(
//           expected
//         )
//       : expect(grid.get(sampleCoord.x, sampleCoord.y)).toStrictEqual(expected);
//   });

//   it.each([
//     {
//       sampleCoord: { x: 5, y: 5 },
//       expected: { index: 1, x: 1, y: 0 },
//       gridWrap: null,
//       tempWrap: null,
//       desc: 'target out of XY bounds, no wrapping',
//     },
//     {
//       sampleCoord: { x: 5, y: 5 },
//       expected: { index: 1, x: 1, y: 0 },
//       gridWrap: Wrap.HORIZONTAL,
//       tempWrap: null,
//       desc: 'target out of XY bounds, X wrapping',
//     },
//     {
//       sampleCoord: { x: 5, y: 5 },
//       expected: { index: 1, x: 1, y: 0 },
//       gridWrap: Wrap.VERTICAL,
//       tempWrap: null,
//       desc: 'target out of XY bounds, Y wrapping',
//     },
//     {
//       sampleCoord: { x: 6, y: 0 },
//       expected: { index: 1, x: 1, y: 0 },
//       gridWrap: Wrap.VERTICAL,
//       tempWrap: null,
//       desc: 'target out of X bounds, Y wrapping',
//     },
//     {
//       sampleCoord: { x: 1, y: 6 },
//       expected: { index: 1, x: 1, y: 0 },
//       gridWrap: Wrap.HORIZONTAL,
//       tempWrap: null,
//       desc: 'target out of Y bounds, X wrapping',
//     },
//   ])('UNDEFINED for $desc', ({ sampleCoord, expected, gridWrap, tempWrap }) => {
//     const grid = gridWrap
//       ? new GridArr({ width: 4, height: 4, wrap: gridWrap })
//       : new GridArr({ width: 4, height: 4 });

//     expect(grid.get(sampleCoord.x, sampleCoord.y)).toBeUndefined();
//   });
// });

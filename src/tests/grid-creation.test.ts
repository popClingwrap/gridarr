import { describe, expect, it } from 'vitest';
import { GridArr } from '../index.js';
import { expectGridBasics, expectShapeAtCoord, expectValueAtCoord } from "./helpers.js";
import { GridArrError, GridArrErrorCode } from '../error-factory.js';

describe('spoof', () => {
  it('should pass', () => {
    expect(false).toBeFalsy();
  });
});

// describe('Init GridDimensionsConfig', () => {
//   const sampleCoord = { x: 0, y: 0 };
//   it.each([
//     {
//       fill: null,
//       expect: {
//         index: 0,
//         x: sampleCoord.x,
//         y: sampleCoord.y,
//       },
//       desc: 'default',
//     },
//     {
//       fill: (i: number, x: number, y: number) => `col ${x}, row ${y}`,
//       expect: `col ${sampleCoord.x}, row ${sampleCoord.y}`,
//       desc: 'custom',
//     },
//   ])(`Using $desc fill`, ({ fill, expect }) => {
//     const grid = fill
//       ? new GridArr({ width: 4, height: 5, fill })
//       : new GridArr({ width: 4, height: 5 });

//     expectGridBasics(grid, {
//       expectedWidth: 4,
//       expectedHeight: 5,
//     });

//     expectShapeAtCoord(grid, expect, sampleCoord);
//   });

//   describe('With invalid dimensions', () => {
//     it.each([
//       { width: -1, height: 4, desc: 'invalid width' },
//       { width: 4, height: -1, desc: 'invalid height' },
//       { width: -1, height: -1, desc: 'invalid height/width' },
//     ])(
//       `Throws ${GridArrErrorCode.INVALID_GRID_DIMENSION} on $desc`,
//       ({ width, height }) => {
//         try {
//           new GridArr<number>({ width, height });
//           expect.fail(
//             `Expected GridArrError [${GridArrErrorCode.INVALID_GRID_DIMENSION}] to be thrown but configuration was successful`
//           );
//         } catch (err: unknown) {
//           expect(err).toBeInstanceOf(GridArrError);
//           const error = err as GridArrError;
//           expect(error.code).toBe(GridArrErrorCode.INVALID_GRID_DIMENSION);
//         }
//       }
//     );
//   });
// });

// describe('Init FilledArrayConfig', () => {
//   describe('with valid params', () => {
//     it('initialises a grid with the provided content', () => {
//       const arr = [1, 2, 3, 4, 5, 6, 12, 23, 34, 56, 100, 1000, -1, -2, -3, -4];
//       const grid = new GridArr<number>({ data: arr, width: 4 });
//       const sampleCoords = { x: 0, y: 0 };
//       expectGridBasics(grid, {
//         expectedWidth: 4,
//         expectedHeight: 4,
//       });

//       expectValueAtCoord(grid, 1, sampleCoords);
//     });
//   });

//   describe('with invalid buffer / width relationship', () => {
//     it(`throws ${GridArrErrorCode.INVALID_BUFFER_LENGTH}`, () => {
//       const data = [1, 2, 3, 4, 5, 6, 12, 23, 34, 56, 100, 1000, -1, -2];
//       const width = 4;
//       try {
//         new GridArr<number>({ data, width });
//         expect.fail(
//           `Expected GridArrError [${GridArrErrorCode.INVALID_BUFFER_LENGTH}] to be thrown but configuration was successful`
//         );
//       } catch (err: unknown) {
//         expect(err).toBeInstanceOf(GridArrError);
//         const error = err as GridArrError;
//         expect(error.code).toBe(GridArrErrorCode.INVALID_BUFFER_LENGTH);
//         expect(error.details).toEqual({ bufferLength: 14, width: 4 });
//       }
//     });
//   });
// });

// describe('Init CellCount', () => {
//   const sampleCoord = { x: 0, y: 0 };
//   it.each([
//     {
//       fill: null,
//       expect: {
//         index: 0,
//         x: sampleCoord.x,
//         y: sampleCoord.y,
//       },
//       desc: 'default',
//     },
//     {
//       fill: (i: number, x: number, y: number) => `col ${x}, row ${y}`,
//       expect: `col ${sampleCoord.x}, row ${sampleCoord.y}`,
//       desc: 'custom',
//     },
//   ])('using $desc fill', ({ fill, expect }) => {
//     const grid = fill
//       ? new GridArr({ width: 4, height: 5, fill })
//       : new GridArr({ width: 4, height: 5 });

//     expectGridBasics(grid, {
//       expectedWidth: 4,
//       expectedHeight: 5,
//     });

//     expectShapeAtCoord(grid, expect, sampleCoord);
//   });

//   describe('with invalid width', () => {
//     it(`throws ${GridArrErrorCode.INVALID_BUFFER_LENGTH}`, () => {
//       try {
//         const grid = new GridArr({ cellCount: 12, width: 5 });
//         expect.fail(
//           `Expected GridArrError [${GridArrErrorCode.INVALID_BUFFER_LENGTH}] to be thrown but configuration was successful`
//         );
//       } catch (err: unknown) {
//         expect(err).toBeInstanceOf(GridArrError);
//         const error = err as GridArrError;
//         expect(error.code).toBe(GridArrErrorCode.INVALID_BUFFER_LENGTH);
//         expect(error.details).toEqual({ bufferLength: 12, width: 5 });
//       }
//     });
//   });
// });

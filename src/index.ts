import { toIndex } from './array-access.js';
import { allocateBuffer } from './buffer-allocation.js';
import { GridArrError, GridArrErrorCode } from './error-factory.js';
import { ConfigValidation } from './grid-validation.js';
import { DefaultCellData, GridConfig, GridCoord, Wrap } from './grid.model.js';
import { isInBounds, resolveWrapping } from './grid.utils.js';

//Used to grant private-ish access to the buffer by functions that take GridArr as an arg e.g array access stuff
export const GRID_BUFFER = Symbol('gridBuffer');

export class GridArr<T = DefaultCellData> {
  private _buffer: T[] = [];
  private _width: number;
  private _height: number;
  private _wrapMode: Wrap;

  /**Creates a new GridArr instance using either a prefilled array of data or the dimensions of the empty grid */
  constructor(config: GridConfig<T>) {
    ConfigValidation.validate(config);

    const { data, width, height } = allocateBuffer(config);
    this._width = width;
    this._height = height;
    this._buffer = data;
    this._wrapMode = config.wrap ?? Wrap.NONE;
  }

  /**
   * Converts an index in the 1D buffer to an x/y coord on the 2D grid
   * Does not perform checks for out-of-bounds coords.
   * Use getByIndex(i) if you need out-of-bound indexes to return undefined.
   * @param i - The linear 1D buffer index.
   * @returns The `{ x, y }` grid coordinates
   */
  toCoord(i: number): GridCoord {
    return { x: i % this._width, y: Math.floor(i / this._width) };
  }

  /**
   * Safe getter using x/y coord, with bounds checking. Returns undefined if out of bounds.
   */
  get(x: number, y: number, wrapOverride?: Wrap): T | undefined {
    const resolvedWrapMode = resolveWrapping(this._wrapMode, wrapOverride);
    if (!isInBounds(x, y, this._width, this._height, resolvedWrapMode))
      return undefined;
    return this._buffer[
      toIndex(x, y, this._width, this._height, resolvedWrapMode)
    ];
  }

  /**
   * Safe getter using buffer index, with bounds checking. Returns undefined if out of bounds.
   */
  // getByIndex(index: number): T | undefined {
  //   if (index < 0 || index >= this._buffer.length) return undefined;
  //   return this._buffer[index];
  // }

  /**
   * Safe setter for cell value, using x/y coord, with bounds checking. Throws OUT_OF_RANGE if out of bounds.
   */
  set(x: number, y: number, value: T, wrapOverride?: Wrap): void {
    const resolvedWrapMode = resolveWrapping(this._wrapMode, wrapOverride);
    if (!isInBounds(x, y, this._width, this._height, resolvedWrapMode)) {
      throw new GridArrError(GridArrErrorCode.OUT_OF_RANGE, {
        coord: { x, y },
      });
    }
    this._buffer[toIndex(x, y, this._width, this._height, resolvedWrapMode)] =
      value;
  }

  /**
   * Safe setter for cell value, using x/y coord, with bounds checking. Throws OUT_OF_RANGE if out of bounds.
   */
  // setByIndex(index: number, value: T): void {
  //   if (!this.indexIsInBounds(index)) {
  //     throw new GridArrError(GridArrErrorCode.OUT_OF_RANGE, { index });
  //   }
  //   this._buffer[index] = value;
  // }

  /**
   * Checks if the given index exists within grid boundaries.
   */
  // indexIsInBounds(index: number): boolean {
  //   return index >= 0 && index < this._buffer.length;
  // }

  //#region Getters & Setters
  get width() {
    return this._width;
  }

  get height() {
    return this._height;
  }

  get bufferLength() {
    return this._buffer.length;
  }

  get wrapMode() {
    return this._wrapMode;
  }

  //The symbol as a key means this method is hiddem from autocomplete and keeps the buffer private-ish
  get [GRID_BUFFER](): T[] {
    return this._buffer;
  }
}

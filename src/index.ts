import { toIndex } from './array-access.js';
import { allocateBuffer } from './buffer-allocation.js';
import { GridArrError, GridArrErrorCode } from './error-factory.js';
import { ConfigValidation } from './grid-validation.js';
import { DefaultCellData, GridConfig, Wrap } from './grid.model.js';
import { isInBounds, resolveWrapping } from './grid.utils.js';

//Used to grant private-ish access to the buffer by functions that take GridArr as an arg e.g array access stuff
export const GRID_BUFFER = Symbol('gridBuffer');

export class GridArr<T = DefaultCellData> {
  private _buffer: T[] = [];
  private _width: number;
  private _height: number;
  private _wrapMode: Wrap;

  /**
   * Creates a new GridArr instance using either a prefilled array of data or the dimensions of the empty grid
   * @param config 
   */
  constructor(config: GridConfig<T>) {
    ConfigValidation.validate(config);

    const { data, width, height } = allocateBuffer(config);
    this._width = width;
    this._height = height;
    this._buffer = data;
    this._wrapMode = config.wrap ?? Wrap.NONE;
  }

  /**
   * Safe getter using x/y coord, with bounds checking. Returns undefined if out of bounds.
   * @param x 
   * @param y 
   * @param wrapOverride 
   * @returns 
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
   * Safe setter for cell value, using x/y coord, with bounds checking. Throws OUT_OF_RANGE if out of bounds.
   * @param x 
   * @param y 
   * @param value 
   * @param wrapOverride 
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

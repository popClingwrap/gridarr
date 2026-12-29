import { toIndex } from './array-access.js';
import { allocateBuffer } from './buffer-allocation.js';
import { GridArrError, GridArrErrorCode } from './error-factory.js';
import { ConfigValidation } from './grid-validation.js';
import { DefaultCellData, GridConfig, Wrap } from './grid.model.js';
import { isInBounds, resolveWrapping } from './grid.utils.js';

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

  /**
   * Safe setter for cell value, using buffer index, with bounds checking. Throws OUT_OF_RANGE if out of bounds
   * @param grid
   * @param index
   * @param value
   */
  setByIndex(index: number, value: T): void {
    if (!this.indexIsInBounds(index)) {
      throw new GridArrError(GridArrErrorCode.OUT_OF_RANGE, { index });
    }
    this._buffer[index] = value;
  }

  /**
   * Safe getter using buffer index, with bounds checking. Returns undefined if out of bounds.
   * @param grid - An instance of GridArr
   * @param index - The buffer index to retrieve a value from
   * @returns <T>|undefined - Value from the buffer
   */
  getByIndex(index: number): T | undefined {
    if (!this.indexIsInBounds(index)) {
      return undefined;
    }
    return this._buffer[index];
  }

  insertCols(indexes:number[]){

  }

  deleteCols(indexes:number[]){

  }

  resize(){

  }

  forEachBuffer(update:(i:number, x:number, y:number)=>void){

  }

  /**
   * Checks if the given index exists within buffer boundaries.
   * @param buffer
   * @param index
   * @returns boolean
   */
  indexIsInBounds(index: number): boolean {
    return index >= 0 && index < this._buffer.length;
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

  /**
   * Returns the raw grid buffer as an Array.
   * !! NOT RECOMMENDED FOR DIRECT ACCESSS - Use dedicated methods to read and write data.
   */
  // get buffer(): T[] {
  //   return this._buffer;
  // }
}

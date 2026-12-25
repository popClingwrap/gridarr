import { expect } from "vitest";
import { GridArr } from "../index.js";
import { Wrap } from "../grid.model.js";

export function expectGridBasics(
  grid: GridArr<any>,
  params: GridBasicValidationParams
) {
  expect(grid).toBeDefined();
  expect(grid.width).toBe(params.expectedWidth);
  expect(grid.height).toBe(params.expectedHeight);
  expect(grid.bufferLength).toBe(params.expectedWidth * params.expectedHeight);
  expect(grid.wrapMode).toBe(params.expectedWrapMode || Wrap.NONE);
}

export function expectShapeAtCoord(
  grid: GridArr<any>,
  expectedShape: any,
  sampleCoord: { x: number; y: number }
) {
  expect(grid.get(sampleCoord.x, sampleCoord.y)).toMatchObject(expectedShape);
}

export function expectValueAtCoord<T>(
  grid: GridArr<T>,
  expectedvalue: any,
  sampleCoord: { x: number; y: number }
) {
  expect(grid.get(sampleCoord.x, sampleCoord.y)).toBe(expectedvalue);
}

interface GridBasicValidationParams {
  expectedWidth: number;
  expectedHeight: number;
  expectedWrapMode?: Wrap;
}
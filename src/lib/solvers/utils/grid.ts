/**
 * Grid and 2D Array Utilities for Advent of Code
 *
 * Many AoC puzzles involve 2D grids. These utilities help with
 * navigation, neighbor finding, and coordinate manipulation.
 */

/**
 * A point in 2D space
 */
export interface Point {
  x: number;
  y: number;
}

/**
 * Create a point object
 *
 * @example
 * ```ts
 * const p = point(3, 4);
 * // => { x: 3, y: 4 }
 * ```
 */
export function point(x: number, y: number): Point {
  return { x, y };
}

/**
 * Convert a point to a string key (useful for Sets and Maps)
 *
 * @example
 * ```ts
 * pointToKey({ x: 3, y: 4 }); // => "3,4"
 * pointToKey(3, 4);           // => "3,4"
 * ```
 */
export function pointToKey(xOrPoint: number | Point, y?: number): string {
  if (typeof xOrPoint === "object") {
    return `${xOrPoint.x},${xOrPoint.y}`;
  }
  return `${xOrPoint},${y}`;
}

/**
 * Parse a string key back to a point
 *
 * @example
 * ```ts
 * keyToPoint("3,4"); // => { x: 3, y: 4 }
 * ```
 */
export function keyToPoint(key: string): Point {
  const [x, y] = key.split(",").map(Number);
  return { x, y };
}

/**
 * Cardinal directions (up, right, down, left)
 */
export const DIRECTIONS_4 = [
  { x: 0, y: -1 }, // up
  { x: 1, y: 0 }, // right
  { x: 0, y: 1 }, // down
  { x: -1, y: 0 } // left
] as const;

/**
 * All 8 directions including diagonals
 */
export const DIRECTIONS_8 = [
  { x: 0, y: -1 }, // up
  { x: 1, y: -1 }, // up-right
  { x: 1, y: 0 }, // right
  { x: 1, y: 1 }, // down-right
  { x: 0, y: 1 }, // down
  { x: -1, y: 1 }, // down-left
  { x: -1, y: 0 }, // left
  { x: -1, y: -1 } // up-left
] as const;

/**
 * Direction names for DIRECTIONS_4
 */
export type Direction4 = "up" | "right" | "down" | "left";

/**
 * Direction deltas by name
 */
export const DIRECTION_DELTAS: Record<Direction4, Point> = {
  up: { x: 0, y: -1 },
  right: { x: 1, y: 0 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 }
};

/**
 * Get the 4 cardinal neighbors of a point
 *
 * @example
 * ```ts
 * neighbors4(1, 1);
 * // => [{ x: 1, y: 0 }, { x: 2, y: 1 }, { x: 1, y: 2 }, { x: 0, y: 1 }]
 * ```
 */
export function neighbors4(x: number, y: number): Point[];
export function neighbors4(p: Point): Point[];
export function neighbors4(xOrPoint: number | Point, y?: number): Point[] {
  const px = typeof xOrPoint === "object" ? xOrPoint.x : xOrPoint;
  const py = typeof xOrPoint === "object" ? xOrPoint.y : y!;
  return DIRECTIONS_4.map((d) => ({ x: px + d.x, y: py + d.y }));
}

/**
 * Get all 8 neighbors of a point (including diagonals)
 *
 * @example
 * ```ts
 * neighbors8(1, 1);
 * // => all 8 surrounding points
 * ```
 */
export function neighbors8(x: number, y: number): Point[];
export function neighbors8(p: Point): Point[];
export function neighbors8(xOrPoint: number | Point, y?: number): Point[] {
  const px = typeof xOrPoint === "object" ? xOrPoint.x : xOrPoint;
  const py = typeof xOrPoint === "object" ? xOrPoint.y : y!;
  return DIRECTIONS_8.map((d) => ({ x: px + d.x, y: py + d.y }));
}

/**
 * Check if coordinates are within grid bounds
 *
 * @example
 * ```ts
 * const grid = [[1, 2], [3, 4]];
 * inBounds(grid, 0, 0); // => true
 * inBounds(grid, 2, 0); // => false
 * ```
 */
export function inBounds<T>(grid: T[][], x: number, y: number): boolean {
  return y >= 0 && y < grid.length && x >= 0 && x < grid[0].length;
}

/**
 * Get a value from a grid safely (returns undefined if out of bounds)
 *
 * @example
 * ```ts
 * const grid = [[1, 2], [3, 4]];
 * getCell(grid, 0, 0); // => 1
 * getCell(grid, 5, 5); // => undefined
 * ```
 */
export function getCell<T>(grid: T[][], x: number, y: number): T | undefined {
  if (!inBounds(grid, x, y)) return undefined;
  return grid[y][x];
}

/**
 * Set a value in a grid (mutates the grid)
 *
 * @example
 * ```ts
 * const grid = [[1, 2], [3, 4]];
 * setCell(grid, 0, 0, 9);
 * // grid is now [[9, 2], [3, 4]]
 * ```
 */
export function setCell<T>(grid: T[][], x: number, y: number, value: T): void {
  if (inBounds(grid, x, y)) {
    grid[y][x] = value;
  }
}

/**
 * Create a new grid filled with a value
 *
 * @example
 * ```ts
 * createGrid(3, 2, 0);
 * // => [[0, 0, 0], [0, 0, 0]]
 * ```
 */
export function createGrid<T>(width: number, height: number, fill: T): T[][] {
  return Array.from({ length: height }, () =>
    Array.from({ length: width }, () => fill)
  );
}

/**
 * Iterate over all cells in a grid with their coordinates
 *
 * @example
 * ```ts
 * const grid = [["a", "b"], ["c", "d"]];
 * for (const { x, y, value } of iterateGrid(grid)) {
 *   console.log(`(${x}, ${y}): ${value}`);
 * }
 * ```
 */
export function* iterateGrid<T>(
  grid: T[][]
): Generator<{ x: number; y: number; value: T }> {
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      yield { x, y, value: grid[y][x] };
    }
  }
}

/**
 * Find all positions in a grid matching a predicate
 *
 * @example
 * ```ts
 * const grid = [[".", "#"], ["#", "."]];
 * findInGrid(grid, (v) => v === "#");
 * // => [{ x: 1, y: 0 }, { x: 0, y: 1 }]
 * ```
 */
export function findInGrid<T>(
  grid: T[][],
  predicate: (value: T, x: number, y: number) => boolean
): Point[] {
  const results: Point[] = [];
  for (const { x, y, value } of iterateGrid(grid)) {
    if (predicate(value, x, y)) {
      results.push({ x, y });
    }
  }
  return results;
}

/**
 * Find the first position in a grid matching a value
 *
 * @example
 * ```ts
 * const grid = [[".", "S"], [".", "."]];
 * findFirst(grid, "S"); // => { x: 1, y: 0 }
 * ```
 */
export function findFirst<T>(grid: T[][], value: T): Point | undefined {
  for (const { x, y, value: v } of iterateGrid(grid)) {
    if (v === value) {
      return { x, y };
    }
  }
  return undefined;
}

/**
 * Rotate a direction 90 degrees clockwise
 *
 * @example
 * ```ts
 * rotateRight("up");    // => "right"
 * rotateRight("right"); // => "down"
 * ```
 */
export function rotateRight(dir: Direction4): Direction4 {
  const dirs: Direction4[] = ["up", "right", "down", "left"];
  const idx = dirs.indexOf(dir);
  return dirs[(idx + 1) % 4];
}

/**
 * Rotate a direction 90 degrees counter-clockwise
 *
 * @example
 * ```ts
 * rotateLeft("up");   // => "left"
 * rotateLeft("left"); // => "down"
 * ```
 */
export function rotateLeft(dir: Direction4): Direction4 {
  const dirs: Direction4[] = ["up", "right", "down", "left"];
  const idx = dirs.indexOf(dir);
  return dirs[(idx + 3) % 4];
}

/**
 * Get the opposite direction
 *
 * @example
 * ```ts
 * opposite("up");    // => "down"
 * opposite("left");  // => "right"
 * ```
 */
export function opposite(dir: Direction4): Direction4 {
  const opposites: Record<Direction4, Direction4> = {
    up: "down",
    down: "up",
    left: "right",
    right: "left"
  };
  return opposites[dir];
}

/**
 * Move a point in a direction
 *
 * @example
 * ```ts
 * move({ x: 0, y: 0 }, "right");     // => { x: 1, y: 0 }
 * move({ x: 0, y: 0 }, "down", 3);   // => { x: 0, y: 3 }
 * ```
 */
export function move(p: Point, dir: Direction4, steps = 1): Point {
  const delta = DIRECTION_DELTAS[dir];
  return {
    x: p.x + delta.x * steps,
    y: p.y + delta.y * steps
  };
}

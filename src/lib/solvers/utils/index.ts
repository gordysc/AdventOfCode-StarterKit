/**
 * Advent of Code Utility Library
 *
 * A collection of helper functions for solving Advent of Code puzzles.
 * Import what you need in your solver files:
 *
 * @example
 * ```ts
 * import { toLines, sum, neighbors4 } from "../utils";
 *
 * export const solver: Solver = {
 *   solve(input: string) {
 *     const lines = toLines(input);
 *     // ...
 *   }
 * };
 * ```
 */

// Input parsing utilities
export {
  toLines,
  toLinesRaw,
  toNumbers,
  parseNumbers,
  toGroups,
  toGrid,
  toNumberGrid,
  extractNumbers,
  extractPositiveNumbers,
  parseWithRegex
} from "./input";

// Math utilities
export {
  gcd,
  lcm,
  lcmAll,
  gcdAll,
  sum,
  product,
  min,
  max,
  mod,
  modPow,
  manhattan,
  inRange,
  clamp,
  range,
  frequencies,
  sign
} from "./math";

// Grid utilities
export {
  point,
  pointToKey,
  keyToPoint,
  DIRECTIONS_4,
  DIRECTIONS_8,
  DIRECTION_DELTAS,
  neighbors4,
  neighbors8,
  inBounds,
  getCell,
  setCell,
  createGrid,
  iterateGrid,
  findInGrid,
  findFirst,
  rotateRight,
  rotateLeft,
  opposite,
  move,
  type Point,
  type Direction4
} from "./grid";

// String utilities
export {
  countChar,
  countSubstring,
  reverse,
  isPalindrome,
  uniqueChars,
  isAnagram,
  charFrequency,
  findAllIndices,
  chunk,
  rotate,
  permutations,
  isNumeric,
  isAlpha,
  toCharCodes,
  fromCharCodes,
  letterPosition
} from "./strings";

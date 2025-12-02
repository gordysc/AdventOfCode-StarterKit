/**
 * Input Parsing Utilities for Advent of Code
 *
 * These utilities help parse the raw puzzle input into usable data structures.
 * Most AoC puzzles follow common patterns that these functions handle.
 */

/**
 * Split input into lines, trimming whitespace and removing empty lines
 *
 * @example
 * ```ts
 * const lines = toLines("hello\nworld\n");
 * // => ["hello", "world"]
 * ```
 */
export function toLines(input: string): string[] {
  return input
    .trim()
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

/**
 * Split input into lines, keeping empty lines (useful for paragraph-separated input)
 *
 * @example
 * ```ts
 * const lines = toLinesRaw("hello\n\nworld");
 * // => ["hello", "", "world"]
 * ```
 */
export function toLinesRaw(input: string): string[] {
  return input.trimEnd().split("\n");
}

/**
 * Parse input into an array of numbers (one per line)
 *
 * @example
 * ```ts
 * const nums = toNumbers("1\n2\n3");
 * // => [1, 2, 3]
 * ```
 */
export function toNumbers(input: string): number[] {
  return toLines(input).map(Number);
}

/**
 * Parse a single line of space or comma-separated numbers
 *
 * @example
 * ```ts
 * const nums = parseNumbers("1, 2, 3");
 * // => [1, 2, 3]
 *
 * const nums2 = parseNumbers("1 2 3");
 * // => [1, 2, 3]
 * ```
 */
export function parseNumbers(line: string): number[] {
  return line
    .trim()
    .split(/[\s,]+/)
    .filter((s) => s.length > 0)
    .map(Number);
}

/**
 * Split input into groups separated by blank lines
 *
 * @example
 * ```ts
 * const groups = toGroups("a\nb\n\nc\nd");
 * // => [["a", "b"], ["c", "d"]]
 * ```
 */
export function toGroups(input: string): string[][] {
  return input
    .trim()
    .split("\n\n")
    .map((group) => toLines(group));
}

/**
 * Parse input into a 2D character grid
 *
 * @example
 * ```ts
 * const grid = toGrid("abc\ndef");
 * // => [["a", "b", "c"], ["d", "e", "f"]]
 * ```
 */
export function toGrid(input: string): string[][] {
  return toLines(input).map((line) => line.split(""));
}

/**
 * Parse input into a 2D number grid
 *
 * @example
 * ```ts
 * const grid = toNumberGrid("123\n456");
 * // => [[1, 2, 3], [4, 5, 6]]
 * ```
 */
export function toNumberGrid(input: string): number[][] {
  return toLines(input).map((line) => line.split("").map(Number));
}

/**
 * Extract all numbers from a string (including negative numbers)
 *
 * @example
 * ```ts
 * const nums = extractNumbers("x=5, y=-3, z=10");
 * // => [5, -3, 10]
 * ```
 */
export function extractNumbers(str: string): number[] {
  const matches = str.match(/-?\d+/g);
  return matches ? matches.map(Number) : [];
}

/**
 * Extract all positive integers from a string
 *
 * @example
 * ```ts
 * const nums = extractPositiveNumbers("pos 5, neg -3");
 * // => [5, 3]
 * ```
 */
export function extractPositiveNumbers(str: string): number[] {
  const matches = str.match(/\d+/g);
  return matches ? matches.map(Number) : [];
}

/**
 * Parse a string with a regex and return captured groups
 *
 * @example
 * ```ts
 * const [x, y] = parseWithRegex("move 5 to 10", /move (\d+) to (\d+)/);
 * // x = "5", y = "10"
 * ```
 */
export function parseWithRegex(str: string, regex: RegExp): string[] {
  const match = str.match(regex);
  return match ? match.slice(1) : [];
}

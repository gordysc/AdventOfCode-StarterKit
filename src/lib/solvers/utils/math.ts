/**
 * Math Utilities for Advent of Code
 *
 * Common mathematical operations that appear frequently in AoC puzzles,
 * including number theory, combinatorics, and numerical helpers.
 */

/**
 * Greatest Common Divisor using Euclidean algorithm
 *
 * @example
 * ```ts
 * gcd(12, 8);  // => 4
 * gcd(17, 13); // => 1
 * ```
 */
export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

/**
 * Least Common Multiple
 *
 * @example
 * ```ts
 * lcm(4, 6);  // => 12
 * lcm(3, 5);  // => 15
 * ```
 */
export function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

/**
 * LCM of multiple numbers
 *
 * @example
 * ```ts
 * lcmAll([4, 6, 8]); // => 24
 * ```
 */
export function lcmAll(numbers: number[]): number {
  return numbers.reduce((acc, n) => lcm(acc, n), 1);
}

/**
 * GCD of multiple numbers
 *
 * @example
 * ```ts
 * gcdAll([12, 18, 24]); // => 6
 * ```
 */
export function gcdAll(numbers: number[]): number {
  return numbers.reduce((acc, n) => gcd(acc, n));
}

/**
 * Sum of an array of numbers
 *
 * @example
 * ```ts
 * sum([1, 2, 3, 4]); // => 10
 * ```
 */
export function sum(numbers: number[]): number {
  return numbers.reduce((acc, n) => acc + n, 0);
}

/**
 * Product of an array of numbers
 *
 * @example
 * ```ts
 * product([1, 2, 3, 4]); // => 24
 * ```
 */
export function product(numbers: number[]): number {
  return numbers.reduce((acc, n) => acc * n, 1);
}

/**
 * Minimum value in an array
 *
 * @example
 * ```ts
 * min([3, 1, 4, 1, 5]); // => 1
 * ```
 */
export function min(numbers: number[]): number {
  return Math.min(...numbers);
}

/**
 * Maximum value in an array
 *
 * @example
 * ```ts
 * max([3, 1, 4, 1, 5]); // => 5
 * ```
 */
export function max(numbers: number[]): number {
  return Math.max(...numbers);
}

/**
 * Modulo that handles negative numbers correctly
 * (JavaScript's % operator gives remainder, not modulo)
 *
 * @example
 * ```ts
 * mod(-1, 5); // => 4 (not -1)
 * mod(7, 5);  // => 2
 * ```
 */
export function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

/**
 * Modular exponentiation: (base^exp) % mod
 * Useful for large number operations in crypto-style puzzles
 *
 * @example
 * ```ts
 * modPow(2, 10, 1000); // => 24 (2^10 = 1024, 1024 % 1000 = 24)
 * ```
 */
export function modPow(base: bigint, exp: bigint, mod: bigint): bigint {
  let result = 1n;
  base = base % mod;
  while (exp > 0n) {
    if (exp % 2n === 1n) {
      result = (result * base) % mod;
    }
    exp = exp / 2n;
    base = (base * base) % mod;
  }
  return result;
}

/**
 * Manhattan distance between two points
 *
 * @example
 * ```ts
 * manhattan(0, 0, 3, 4); // => 7
 * manhattan([0, 0], [3, 4]); // => 7
 * ```
 */
export function manhattan(
  x1: number | [number, number],
  y1: number | [number, number],
  x2?: number,
  y2?: number
): number {
  if (Array.isArray(x1) && Array.isArray(y1)) {
    return Math.abs(x1[0] - y1[0]) + Math.abs(x1[1] - y1[1]);
  }
  return (
    Math.abs((x1 as number) - (x2 as number)) +
    Math.abs((y1 as number) - (y2 as number))
  );
}

/**
 * Check if a number is between min and max (inclusive)
 *
 * @example
 * ```ts
 * inRange(5, 1, 10);  // => true
 * inRange(0, 1, 10);  // => false
 * ```
 */
export function inRange(n: number, min: number, max: number): boolean {
  return n >= min && n <= max;
}

/**
 * Clamp a number between min and max
 *
 * @example
 * ```ts
 * clamp(15, 0, 10); // => 10
 * clamp(-5, 0, 10); // => 0
 * clamp(5, 0, 10);  // => 5
 * ```
 */
export function clamp(n: number, min: number, max: number): number {
  return Math.min(Math.max(n, min), max);
}

/**
 * Generate a range of numbers [start, end) or [0, end)
 *
 * @example
 * ```ts
 * range(5);      // => [0, 1, 2, 3, 4]
 * range(2, 5);   // => [2, 3, 4]
 * range(0, 10, 2); // => [0, 2, 4, 6, 8]
 * ```
 */
export function range(startOrEnd: number, end?: number, step = 1): number[] {
  const start = end === undefined ? 0 : startOrEnd;
  const stop = end === undefined ? startOrEnd : end;
  const result: number[] = [];
  for (let i = start; step > 0 ? i < stop : i > stop; i += step) {
    result.push(i);
  }
  return result;
}

/**
 * Count occurrences of each element in an array
 *
 * @example
 * ```ts
 * frequencies([1, 2, 1, 3, 1]);
 * // => Map { 1 => 3, 2 => 1, 3 => 1 }
 * ```
 */
export function frequencies<T>(arr: T[]): Map<T, number> {
  const freq = new Map<T, number>();
  for (const item of arr) {
    freq.set(item, (freq.get(item) || 0) + 1);
  }
  return freq;
}

/**
 * Sign of a number: -1, 0, or 1
 *
 * @example
 * ```ts
 * sign(-5); // => -1
 * sign(0);  // => 0
 * sign(5);  // => 1
 * ```
 */
export function sign(n: number): -1 | 0 | 1 {
  if (n < 0) return -1;
  if (n > 0) return 1;
  return 0;
}

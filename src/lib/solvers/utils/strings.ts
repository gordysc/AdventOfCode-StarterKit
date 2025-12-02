/**
 * String Utilities for Advent of Code
 *
 * Helpers for string manipulation, pattern matching, and transformations
 * commonly needed in AoC puzzles.
 */

/**
 * Count occurrences of a character in a string
 *
 * @example
 * ```ts
 * countChar("hello", "l"); // => 2
 * countChar("aaa", "a");   // => 3
 * ```
 */
export function countChar(str: string, char: string): number {
  let count = 0;
  for (const c of str) {
    if (c === char) count++;
  }
  return count;
}

/**
 * Count occurrences of a substring in a string
 *
 * @example
 * ```ts
 * countSubstring("abcabc", "abc"); // => 2
 * ```
 */
export function countSubstring(str: string, sub: string): number {
  let count = 0;
  let pos = 0;
  while ((pos = str.indexOf(sub, pos)) !== -1) {
    count++;
    pos += 1;
  }
  return count;
}

/**
 * Reverse a string
 *
 * @example
 * ```ts
 * reverse("hello"); // => "olleh"
 * ```
 */
export function reverse(str: string): string {
  return str.split("").reverse().join("");
}

/**
 * Check if a string is a palindrome
 *
 * @example
 * ```ts
 * isPalindrome("racecar"); // => true
 * isPalindrome("hello");   // => false
 * ```
 */
export function isPalindrome(str: string): boolean {
  return str === reverse(str);
}

/**
 * Get all unique characters in a string
 *
 * @example
 * ```ts
 * uniqueChars("hello"); // => Set { "h", "e", "l", "o" }
 * ```
 */
export function uniqueChars(str: string): Set<string> {
  return new Set(str);
}

/**
 * Check if two strings are anagrams
 *
 * @example
 * ```ts
 * isAnagram("listen", "silent"); // => true
 * isAnagram("hello", "world");   // => false
 * ```
 */
export function isAnagram(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  return [...a].sort().join("") === [...b].sort().join("");
}

/**
 * Get character frequency map
 *
 * @example
 * ```ts
 * charFrequency("hello");
 * // => Map { "h" => 1, "e" => 1, "l" => 2, "o" => 1 }
 * ```
 */
export function charFrequency(str: string): Map<string, number> {
  const freq = new Map<string, number>();
  for (const char of str) {
    freq.set(char, (freq.get(char) || 0) + 1);
  }
  return freq;
}

/**
 * Find all indices of a character in a string
 *
 * @example
 * ```ts
 * findAllIndices("hello", "l"); // => [2, 3]
 * ```
 */
export function findAllIndices(str: string, char: string): number[] {
  const indices: number[] = [];
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) indices.push(i);
  }
  return indices;
}

/**
 * Split string into chunks of a given size
 *
 * @example
 * ```ts
 * chunk("abcdefgh", 3); // => ["abc", "def", "gh"]
 * ```
 */
export function chunk(str: string, size: number): string[] {
  const chunks: string[] = [];
  for (let i = 0; i < str.length; i += size) {
    chunks.push(str.slice(i, i + size));
  }
  return chunks;
}

/**
 * Rotate a string by n positions (positive = left, negative = right)
 *
 * @example
 * ```ts
 * rotate("abcde", 2);  // => "cdeab"
 * rotate("abcde", -1); // => "eabcd"
 * ```
 */
export function rotate(str: string, n: number): string {
  const len = str.length;
  const shift = ((n % len) + len) % len;
  return str.slice(shift) + str.slice(0, shift);
}

/**
 * Get all permutations of a string
 * Warning: This is O(n!) - use only for small strings
 *
 * @example
 * ```ts
 * permutations("abc");
 * // => ["abc", "acb", "bac", "bca", "cab", "cba"]
 * ```
 */
export function permutations(str: string): string[] {
  if (str.length <= 1) return [str];

  const result: string[] = [];
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    const remaining = str.slice(0, i) + str.slice(i + 1);
    for (const perm of permutations(remaining)) {
      result.push(char + perm);
    }
  }
  return result;
}

/**
 * Check if string contains only digits
 *
 * @example
 * ```ts
 * isNumeric("123");  // => true
 * isNumeric("12a");  // => false
 * ```
 */
export function isNumeric(str: string): boolean {
  return /^\d+$/.test(str);
}

/**
 * Check if string contains only letters
 *
 * @example
 * ```ts
 * isAlpha("abc");  // => true
 * isAlpha("ab1");  // => false
 * ```
 */
export function isAlpha(str: string): boolean {
  return /^[a-zA-Z]+$/.test(str);
}

/**
 * Convert string to array of character codes
 *
 * @example
 * ```ts
 * toCharCodes("ABC"); // => [65, 66, 67]
 * ```
 */
export function toCharCodes(str: string): number[] {
  return [...str].map((c) => c.charCodeAt(0));
}

/**
 * Convert array of character codes to string
 *
 * @example
 * ```ts
 * fromCharCodes([65, 66, 67]); // => "ABC"
 * ```
 */
export function fromCharCodes(codes: number[]): string {
  return String.fromCharCode(...codes);
}

/**
 * Get the alphabet position of a letter (a=1, b=2, ..., z=26)
 *
 * @example
 * ```ts
 * letterPosition("a"); // => 1
 * letterPosition("Z"); // => 26
 * ```
 */
export function letterPosition(char: string): number {
  return char.toLowerCase().charCodeAt(0) - 96;
}

import type { Solver } from "../types";

/**
 * Day 1: Not Quite Lisp
 *
 * Santa is trying to deliver presents in a large apartment building,
 * but he can't find the right floor. He starts on ground floor (floor 0)
 * and follows instructions: ( means go up one floor, ) means go down one floor.
 *
 * Part 1: What floor does Santa end up on?
 * Part 2: What is the position of the first character that causes Santa to enter the basement?
 */
export const solver: Solver = {
  solve(input: string) {
    let floor = 0;
    let firstBasement: number | null = null;

    for (let i = 0; i < input.length; i++) {
      const char = input[i];
      if (char === "(") {
        floor++;
      } else if (char === ")") {
        floor--;
      }

      // Track first time entering basement (floor -1)
      if (floor === -1 && firstBasement === null) {
        firstBasement = i + 1; // 1-indexed position
      }
    }

    return {
      part1: floor,
      part2: firstBasement
    };
  }
};

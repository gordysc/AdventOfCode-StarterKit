# 🎄 Advent of Code Starter Kit 🎅

🎁🎄⛄🦌🔔🕯️✨❄️🌟🎀

A festive **starter template** for solving [Advent of Code](https://adventofcode.com) puzzles from **2015 to 2025**!

![Advent of Code Solver Screenshot](images/image.png)

## 🌟 About

This is a **template repository** for developers who want a beautiful, festive interface for solving Advent of Code puzzles. Clone it, add your own solutions, and enjoy the holiday coding season!

**This is NOT a solutions repository** - it's a starter kit for you to write your own solutions! The joy of Advent of Code is in solving the puzzles yourself. This template gives you:

- A beautiful UI to paste your input and see your answers
- A ready-to-use solver architecture
- Helpful utility functions for common AoC patterns
- Support for all years from 2015 to 2025

## ⛄ Features

- 🎄 Support for Advent of Code years **2015-2025**
- ❄️ Beautiful, festive UI built with SvelteKit and TailwindCSS
- 🦌 Fast, server-side puzzle solving with remote functions
- 🔔 Dark mode support for those cozy winter nights
- 🎁 Clean, modern interface with shadcn-svelte components
- 🧝 Utility library with 50+ helper functions for common AoC patterns

## 🕯️ Tech Stack

- **Framework**: SvelteKit 2 with Svelte 5 🎄
- **Styling**: TailwindCSS 4 ❄️
- **UI Components**: shadcn-svelte ✨
- **Language**: TypeScript 🌟

## 🎅 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
npm run preview
```

## 🦌 Commands

| Command           | Description                     |
| ----------------- | ------------------------------- |
| `npm run dev`     | 🎄 Start development server     |
| `npm run build`   | 🎁 Production build             |
| `npm run preview` | ⛄ Preview production build     |
| `npm run check`   | ✨ Type-check with svelte-check |
| `npm run lint`    | 🔔 Run Prettier and ESLint      |
| `npm run format`  | 🌟 Format code with Prettier    |

## 🧝 Adding Your Own Solutions

Want to add solutions for more puzzles? Here's how!

### Adding a Solver

Solvers live in `src/lib/solvers/{year}/day{XX}.ts`. Each solver exports a `solver` object with a `solve` function:

```typescript
// src/lib/solvers/2015/day02.ts
import type { Solver } from "../types";

export const solver: Solver = {
  solve(input: string) {
    // Parse the input
    const lines = input.trim().split("\n");

    // Your solution logic here
    let part1 = 0;
    let part2 = 0;

    // ... solve the puzzle ...

    return {
      part1, // Can be string or number
      part2 // Can be string, number, or null if not solved
    };
  }
};
```

### Adding Puzzle Descriptions

Puzzle descriptions are stored as Markdown in `src/puzzles/{year}/day{XX}.md`:

```markdown
# Day 2: Title Here

[https://adventofcode.com/2015/day/2](https://adventofcode.com/2015/day/2)

## Description

### Part One

The puzzle description for part one...

### Part Two

The puzzle description for part two...
```

You can download a Markdown version of each day's puzzle using the [Advent Of Code](https://chromewebstore.google.com/detail/advent-of-code-to-markdow/bhhioamnpnhgcakbdnkgmnjjbjolfjmj?pli=1) markdown extension for chrome.

### File Naming Convention

- **Solvers**: `src/lib/solvers/{year}/day{XX}.ts` (e.g., `day01.ts`, `day25.ts`)
- **Puzzles**: `src/puzzles/{year}/day{XX}.md` (e.g., `day01.md`, `day25.md`)

The day number should always be zero-padded to two digits.

### Example: Adding Day 2 of 2015

1. Create the solver at `src/lib/solvers/2015/day02.ts`
2. Create the puzzle description at `src/puzzles/2015/day02.md`
3. Navigate to `/2015/2` in the app
4. Paste your puzzle input and click "Solve Puzzle"!

## 🛠️ Utility Library

A comprehensive utility library is included at `src/lib/solvers/utils/` to help you solve puzzles faster. Import what you need:

```typescript
import { toLines, sum, neighbors4, countChar } from "../utils";
```

### Input Parsing

| Function              | Description                      |
| --------------------- | -------------------------------- |
| `toLines(input)`      | Split input into trimmed lines   |
| `toNumbers(input)`    | Parse lines as numbers           |
| `toGrid(input)`       | Parse into 2D character array    |
| `toNumberGrid(input)` | Parse into 2D number array       |
| `toGroups(input)`     | Split by blank lines into groups |
| `parseNumbers(line)`  | Extract numbers from a line      |
| `extractNumbers(str)` | Find all numbers in a string     |

### Math

| Function            | Description                          |
| ------------------- | ------------------------------------ |
| `sum(arr)`          | Sum of array                         |
| `product(arr)`      | Product of array                     |
| `gcd(a, b)`         | Greatest common divisor              |
| `lcm(a, b)`         | Least common multiple                |
| `lcmAll(arr)`       | LCM of multiple numbers              |
| `mod(n, m)`         | Modulo (handles negatives correctly) |
| `manhattan(p1, p2)` | Manhattan distance                   |
| `range(start, end)` | Generate number range                |
| `frequencies(arr)`  | Count occurrences                    |

### Grid / 2D

| Function               | Description                      |
| ---------------------- | -------------------------------- |
| `neighbors4(x, y)`     | Get 4 cardinal neighbors         |
| `neighbors8(x, y)`     | Get 8 neighbors (with diagonals) |
| `inBounds(grid, x, y)` | Check if position is valid       |
| `getCell(grid, x, y)`  | Safely get cell value            |
| `findInGrid(grid, fn)` | Find all matching positions      |
| `findFirst(grid, val)` | Find first occurrence            |
| `move(point, dir)`     | Move point in direction          |
| `rotateRight(dir)`     | Rotate direction 90 degrees CW   |
| `DIRECTIONS_4`         | Cardinal direction vectors       |
| `DIRECTIONS_8`         | All 8 direction vectors          |

### Strings

| Function             | Description                 |
| -------------------- | --------------------------- |
| `countChar(str, ch)` | Count character occurrences |
| `charFrequency(str)` | Get character frequency map |
| `reverse(str)`       | Reverse a string            |
| `isPalindrome(str)`  | Check if palindrome         |
| `permutations(str)`  | Get all permutations        |
| `chunk(str, size)`   | Split into chunks           |
| `letterPosition(ch)` | Get a=1, b=2, ..., z=26     |

### Example Usage

```typescript
import type { Solver } from "../types";
import { toLines, sum, extractNumbers, neighbors4, inBounds } from "../utils";

export const solver: Solver = {
  solve(input: string) {
    // Parse input into lines
    const lines = toLines(input);

    // Extract all numbers from each line and sum them
    const part1 = sum(lines.flatMap(extractNumbers));

    // Grid traversal example
    const grid = lines.map(l => l.split(""));
    let count = 0;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[0].length; x++) {
        for (const n of neighbors4(x, y)) {
          if (inBounds(grid, n.x, n.y)) {
            count++;
          }
        }
      }
    }

    return { part1, part2: count };
  }
};
```

## ❄️ License

Made with 🎄 holiday cheer 🎄

🎁🎄⛄🦌🔔🕯️✨❄️🌟🎀🎅🤶🧝🧦🍪🥛🛷☃️🌨️🎶

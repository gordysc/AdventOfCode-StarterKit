import { command } from "$app/server";
import * as v from "valibot";
import type { SolverResult } from "./types";

const SolveSchema = v.object({
  year: v.pipe(v.number(), v.minValue(2015), v.maxValue(2025)),
  day: v.pipe(v.number(), v.minValue(1), v.maxValue(25)),
  input: v.string()
});

export const solvePuzzle = command(
  SolveSchema,
  async ({ year, day, input }): Promise<SolverResult> => {
    const dayPadded = day.toString().padStart(2, "0");

    try {
      // Dynamically import the solver for this year/day
      const solverModule = await import(`./${year}/day${dayPadded}.ts`);

      if (
        !solverModule.solver ||
        typeof solverModule.solver.solve !== "function"
      ) {
        return { part1: null, part2: null };
      }

      return solverModule.solver.solve(input.trim());
    } catch {
      // Solver not implemented yet
      return { part1: null, part2: null };
    }
  }
);

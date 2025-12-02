export interface SolverResult {
  part1: string | number | null;
  part2: string | number | null;
}

export interface Solver {
  solve: (input: string) => SolverResult;
}

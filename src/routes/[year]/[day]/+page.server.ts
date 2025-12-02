import { readFile } from "fs/promises";
import { marked } from "marked";
import { error } from "@sveltejs/kit";
import path from "path";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params }) => {
  const year = parseInt(params.year);
  const day = parseInt(params.day);

  // Validate year and day
  if (isNaN(year) || year < 2015 || year > 2025) {
    throw error(404, "Invalid year. Must be between 2015 and 2025.");
  }

  if (isNaN(day) || day < 1 || day > 25) {
    throw error(404, "Invalid day. Must be between 1 and 25.");
  }

  const dayPadded = day.toString().padStart(2, "0");
  const puzzlePath = path.resolve(`src/puzzles/${year}/day${dayPadded}.md`);

  try {
    const content = await readFile(puzzlePath, "utf-8");

    // Extract Part One and Part Two sections
    const partOneMatch = content.match(
      /### Part One\n\n([\s\S]*?)(?=### Part Two|$)/
    );
    const partTwoMatch = content.match(/### Part Two\n\n([\s\S]*?)$/);

    const partOneMarkdown = partOneMatch ? partOneMatch[1].trim() : "";
    const partTwoMarkdown = partTwoMatch ? partTwoMatch[1].trim() : "";

    // Parse markdown to HTML
    const partOneHtml = await marked.parse(partOneMarkdown);
    const partTwoHtml = await marked.parse(partTwoMarkdown);

    // Extract title from markdown
    const titleMatch = content.match(/^# (.+)$/m);
    const title = titleMatch ? titleMatch[1] : `Day ${day}`;

    return {
      year,
      day,
      title,
      partOneHtml,
      partTwoHtml,
      hasPuzzle: true
    };
  } catch (err) {
    // Puzzle file doesn't exist yet - return placeholder
    return {
      year,
      day,
      title: `Day ${day}`,
      partOneHtml: "",
      partTwoHtml: "",
      hasPuzzle: false
    };
  }
};

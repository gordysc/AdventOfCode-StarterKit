import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1; // 0-indexed
  const day = now.getDate();

  // During December, redirect to current day's puzzle (if within 1-25)
  if (month === 12 && day >= 1 && day <= 25 && year >= 2015 && year <= 2025) {
    throw redirect(302, `/${year}/${day}`);
  }

  // Otherwise, redirect to the latest available year, day 1
  const latestYear = Math.min(year, 2025);
  throw redirect(302, `/${latestYear}/1`);
};

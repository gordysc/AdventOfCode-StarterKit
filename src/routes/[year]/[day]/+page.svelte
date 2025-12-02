<script lang="ts">
  import { goto } from "$app/navigation";
  import {
    PuzzleCard,
    SolutionDisplay,
    InputArea,
    YearSelector,
    DaySelector
  } from "$lib/components/aoc";
  import { Button } from "$lib/components/ui/button";
  import * as Tabs from "$lib/components/ui/tabs";
  import { ModeToggle } from "$lib/components/mode-toggle";
  import { toast } from "svelte-sonner";
  import { onMount } from "svelte";
  import { solvePuzzle as runSolver } from "$lib/solvers/solver.remote";

  let { data } = $props();

  // State for puzzle input and solutions
  let puzzleInput = $state("");
  let part1Solution = $state<string | number | null>(null);
  let part2Solution = $state<string | number | null>(null);
  let isLoading = $state(false);

  // Tab state
  let activeTab = $state("part-one");

  // Scroll state for lights effect
  let scrollY = $state(0);
  let lightsScrolled = $derived(scrollY > 50);

  // Snowflakes for animated background
  let snowflakes = $state<
    Array<{
      id: number;
      left: number;
      delay: number;
      duration: number;
      size: number;
      opacity: number;
    }>
  >([]);

  onMount(() => {
    // Generate random snowflakes with varied properties for natural feel
    snowflakes = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 15,
      duration: 12 + Math.random() * 18,
      size: 0.5 + Math.random() * 1.0,
      opacity: 0.3 + Math.random() * 0.5
    }));
  });

  // Selected year and day for navigation - initialize from route params
  let selectedYear = $state(data.year);
  let selectedDay = $state(data.day);

  // Formatted day for display
  const dayPadded = $derived(data.day.toString().padStart(2, "0"));

  // Solve the puzzle using remote function
  async function solvePuzzle(input: string) {
    isLoading = true;
    part1Solution = null;
    part2Solution = null;

    try {
      const result = await runSolver({
        year: data.year,
        day: data.day,
        input
      });

      part1Solution = result.part1;
      part2Solution = result.part2;

      if (result.part1 !== null || result.part2 !== null) {
        toast.success("Puzzle solved!", {
          description: `Part 1: ${result.part1 ?? "N/A"}, Part 2: ${result.part2 ?? "N/A"}`
        });
      } else {
        toast.info("Solver not implemented yet", {
          description: `Day ${data.day} of ${data.year} solver coming soon!`
        });
      }
    } catch (error) {
      toast.error("Error solving puzzle", {
        description: error instanceof Error ? error.message : "Unknown error"
      });
    } finally {
      isLoading = false;
    }
  }

  function handleClear() {
    part1Solution = null;
    part2Solution = null;
    puzzleInput = "";
    toast.info("Input cleared");
  }

  function handleYearChange(year: number) {
    selectedYear = year;
    navigateToPuzzle();
  }

  function handleDayChange(day: number) {
    selectedDay = day;
    navigateToPuzzle();
  }

  function navigateToPuzzle() {
    goto(`/${selectedYear}/${selectedDay}`);
  }
</script>

<svelte:window bind:scrollY />

<svelte:head>
  <title>{data.title} - Advent of Code {data.year}</title>
  <meta
    name="description"
    content="Solve Advent of Code {data.year} {data.title}"
  />
</svelte:head>

<div
  class="min-h-screen bg-linear-to-b from-background via-background to-christmas-red/10 dark:via-frost-blue-dark/5 dark:to-black/40"
>
  <!-- Animated falling snowflakes -->
  <div class="pointer-events-none fixed inset-0 overflow-hidden">
    {#each snowflakes as flake (flake.id)}
      <div
        class="snowflake absolute text-frost-blue-dark dark:text-snow-white/80"
        style="
          left: {flake.left}%;
          animation-delay: {flake.delay}s;
          animation-duration: {flake.duration}s;
          font-size: {flake.size}rem;
          opacity: {flake.opacity};
        "
      >
        ❄
      </div>
    {/each}
  </div>

  <!-- Snow accumulation at bottom -->
  <div
    class="snow-ground pointer-events-none fixed bottom-0 left-0 right-0 z-10"
  >
    <!-- Snow drifts - layered for depth -->
    <div class="snow-drift snow-drift-back"></div>
    <div class="snow-drift snow-drift-mid"></div>
    <div class="snow-drift snow-drift-front"></div>
  </div>

  <!-- Christmas decorations at bottom -->
  <div
    class="pointer-events-none fixed bottom-6 left-8 z-20 flex items-end gap-3 text-3xl sm:bottom-8 sm:left-12 sm:gap-4 sm:text-4xl"
  >
    <span class="drop-shadow-lg">⛄</span>
    <span class="drop-shadow-lg">🎄</span>
    <span class="drop-shadow-lg">🎁</span>
  </div>
  <div
    class="pointer-events-none fixed bottom-6 right-8 z-20 flex items-end gap-3 text-3xl sm:bottom-8 sm:right-12 sm:gap-4 sm:text-4xl"
  >
    <span class="drop-shadow-lg">🦌</span>
    <span class="drop-shadow-lg">🛷</span>
    <span class="drop-shadow-lg">🎅</span>
  </div>

  <!-- Decorative lights string at top -->
  <div
    class="pointer-events-none fixed left-0 right-0 top-0 flex h-6 items-end justify-around px-4 transition-all duration-500"
    class:z-20={!lightsScrolled}
    class:-z-10={lightsScrolled}
    class:blur-[2px]={lightsScrolled}
    class:opacity-50={lightsScrolled}
  >
    {#each Array(12) as _, i}
      <div
        class="christmas-light"
        style="animation-delay: {i * 0.3}s;"
        class:light-red={i % 3 === 0}
        class:light-green={i % 3 === 1}
        class:light-gold={i % 3 === 2}
      ></div>
    {/each}
  </div>

  <!-- Main content -->
  <div
    class="relative mx-auto max-w-3xl px-4 pb-40 pt-10 sm:px-6 sm:pt-14 lg:px-8"
  >
    <!-- Header -->
    <header class="mb-10">
      <div
        class="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <div class="flex items-center gap-3">
          <div
            class="flex size-12 items-center justify-center rounded-xl bg-linear-to-br from-christmas-red via-christmas-red-dark to-christmas-green shadow-lg shadow-christmas-red/50 ring-2 ring-christmas-red/40 dark:shadow-christmas-red/20 dark:ring-0"
          >
            <span class="text-2xl text-white drop-shadow-md">✨</span>
          </div>
          <div>
            <h1
              class="bg-linear-to-r from-christmas-red to-christmas-green bg-clip-text text-xl font-bold tracking-tight text-transparent dark:text-foreground sm:text-2xl"
            >
              Advent of Code
            </h1>
            <p class="text-sm font-semibold text-christmas-red">
              {data.year} Puzzle Solver
            </p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <YearSelector bind:value={selectedYear} onchange={handleYearChange} />
          <DaySelector bind:value={selectedDay} onchange={handleDayChange} />
          <div class="h-8 w-px bg-christmas-red/20"></div>
          <ModeToggle />
        </div>
      </div>
    </header>

    <!-- Puzzle Title Hero -->
    <div class="mb-8 text-center">
      <div
        class="mb-3 inline-flex items-center gap-2 rounded-full bg-frost-blue/15 px-4 py-1.5 shadow-sm shadow-frost-blue/20 ring-1 ring-frost-blue/30 dark:bg-frost-blue/10 dark:shadow-none dark:ring-frost-blue/20"
      >
        <span class="text-frost-blue">❄</span>
        <span
          class="text-sm font-semibold uppercase tracking-wider text-frost-blue-dark dark:text-frost-blue-light"
        >
          Day {dayPadded}
        </span>
        <span class="text-frost-blue">❄</span>
      </div>
      <h2
        class="bg-gradient-to-r from-christmas-red via-christmas-red-dark to-christmas-green bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl md:text-4xl"
      >
        {data.title}
      </h2>
      <div class="mx-auto mt-4 flex items-center justify-center gap-2">
        <div
          class="h-0.5 w-16 rounded-full bg-gradient-to-r from-transparent via-christmas-red/60 to-christmas-red dark:via-christmas-red/50"
        ></div>
        <span
          class="text-lg text-christmas-green drop-shadow-[0_0_4px_var(--christmas-green)] dark:drop-shadow-none"
          >*</span
        >
        <div
          class="h-0.5 w-16 rounded-full bg-gradient-to-l from-transparent via-christmas-green/60 to-christmas-green dark:via-christmas-green/50"
        ></div>
      </div>
    </div>

    <!-- Puzzle Content with Tabs -->
    <div class="space-y-6">
      <!-- Tabbed Puzzle Description -->
      <section>
        <PuzzleCard
          year={data.year}
          day={data.day}
          title="Puzzle"
          variant="default"
          showHeader={false}
        >
          {#if data.hasPuzzle}
            <Tabs.Root bind:value={activeTab} class="w-full">
              <Tabs.List
                class="mb-4 grid w-full grid-cols-2 gap-2 bg-transparent p-1"
              >
                <Tabs.Trigger
                  value="part-one"
                  class="rounded-lg border-2 border-christmas-green/50 bg-christmas-green/15 font-semibold text-christmas-green-dark transition-all hover:border-christmas-green/70 hover:bg-christmas-green/25 data-[state=active]:border-christmas-green data-[state=active]:bg-gradient-to-br data-[state=active]:from-christmas-green data-[state=active]:to-christmas-green-dark data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-christmas-green/40 dark:border-christmas-green/50 dark:bg-christmas-green/15 dark:text-christmas-green dark:hover:border-christmas-green/70 dark:hover:bg-christmas-green/25 dark:data-[state=active]:shadow-christmas-green/60 dark:data-[state=active]:shadow-xl"
                >
                  <span
                    class="mr-1.5 inline-block size-2.5 rounded-full bg-current shadow-[0_0_8px_currentColor]"
                  ></span>
                  Part One
                </Tabs.Trigger>
                <Tabs.Trigger
                  value="part-two"
                  class="rounded-lg border-2 border-christmas-red/50 bg-christmas-red/15 font-semibold text-christmas-red-dark transition-all hover:border-christmas-red/70 hover:bg-christmas-red/25 data-[state=active]:border-christmas-red data-[state=active]:bg-gradient-to-br data-[state=active]:from-christmas-red data-[state=active]:to-christmas-red-dark data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-christmas-red/40 dark:border-christmas-red/50 dark:bg-christmas-red/15 dark:text-christmas-red dark:hover:border-christmas-red/70 dark:hover:bg-christmas-red/25 dark:data-[state=active]:shadow-christmas-red/60 dark:data-[state=active]:shadow-xl"
                >
                  <span
                    class="mr-1.5 inline-block size-2.5 rounded-full bg-current shadow-[0_0_8px_currentColor]"
                  ></span>
                  Part Two
                </Tabs.Trigger>
              </Tabs.List>

              <Tabs.Content value="part-one">
                <div class="puzzle-section">
                  <div class="puzzle-section-header">
                    <div
                      class="puzzle-section-marker puzzle-section-marker--green"
                    ></div>
                    <h3
                      class="puzzle-section-title puzzle-section-title--green"
                    >
                      Part One
                    </h3>
                  </div>
                  <article class="puzzle-content">
                    {#if data.partOneHtml}
                      {@html data.partOneHtml}
                    {:else}
                      <p class="text-muted-foreground italic">
                        Part One description coming soon...
                      </p>
                    {/if}
                  </article>
                </div>
              </Tabs.Content>

              <Tabs.Content value="part-two">
                <div class="puzzle-section">
                  <div class="puzzle-section-header">
                    <div
                      class="puzzle-section-marker puzzle-section-marker--red"
                    ></div>
                    <h3 class="puzzle-section-title puzzle-section-title--red">
                      Part Two
                    </h3>
                  </div>
                  <article class="puzzle-content">
                    {#if data.partTwoHtml}
                      {@html data.partTwoHtml}
                    {:else}
                      <p class="text-muted-foreground italic">
                        Part Two description coming soon...
                      </p>
                    {/if}
                  </article>
                </div>
              </Tabs.Content>
            </Tabs.Root>
          {:else}
            <div class="py-12 text-center">
              <div class="mb-4 text-6xl">🎄</div>
              <h3 class="mb-2 text-xl font-bold text-foreground">
                Puzzle Not Available Yet
              </h3>
              <p class="text-muted-foreground">
                The puzzle for Day {data.day} of {data.year} hasn't been added yet.
              </p>
              <p class="mt-2 text-sm text-muted-foreground/70">
                Check back soon or visit <a
                  href="https://adventofcode.com/{data.year}/day/{data.day}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-christmas-green hover:underline"
                  >adventofcode.com</a
                > for the original puzzle.
              </p>
            </div>
          {/if}
        </PuzzleCard>
      </section>

      <!-- Input & Solutions Section -->
      <section class="space-y-6 pt-2">
        <div class="flex items-center gap-3">
          <div
            class="h-0.5 flex-1 bg-gradient-to-r from-christmas-red/20 via-christmas-red/60 to-transparent dark:from-christmas-red/30 dark:via-christmas-red/50"
          ></div>
          <span
            class="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-christmas-red/10 to-christmas-green/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-christmas-red-dark ring-1 ring-christmas-red/30 dark:bg-transparent dark:text-christmas-red dark:ring-0"
          >
            <span>*</span> Solve <span>*</span>
          </span>
          <div
            class="h-0.5 flex-1 bg-gradient-to-l from-christmas-green/20 via-christmas-green/60 to-transparent dark:from-christmas-green/30 dark:via-christmas-green/50"
          ></div>
        </div>

        <!-- Input Area -->
        <InputArea
          bind:value={puzzleInput}
          onsubmit={solvePuzzle}
          onclear={handleClear}
          placeholder="Paste your puzzle input here..."
        />

        <!-- Solutions -->
        <div class="space-y-4">
          <div class="flex items-center gap-2">
            <span
              class="text-xl text-christmas-green drop-shadow-[0_0_4px_var(--christmas-green)] dark:drop-shadow-none"
              >*</span
            >
            <h2 class="text-base font-bold text-foreground">Solutions</h2>
          </div>
          <SolutionDisplay
            part1={part1Solution}
            part2={part2Solution}
            loading={isLoading}
          />
        </div>
      </section>
    </div>

    <!-- Footer -->
    <footer
      class="mt-16 border-t border-christmas-red/30 pt-8 text-center dark:border-christmas-red/20"
    >
      <p class="text-sm text-muted-foreground">
        Built with
        <span
          class="mx-1 text-christmas-red drop-shadow-[0_0_3px_var(--christmas-red-light)] dark:drop-shadow-none"
        >
          ❤️
        </span>
        for the
        <a
          href="https://adventofcode.com"
          target="_blank"
          rel="noopener noreferrer"
          class="font-semibold text-christmas-green-dark underline-offset-4 transition-colors hover:text-christmas-green hover:underline dark:text-christmas-green dark:hover:text-christmas-green-light"
        >
          Advent of Code
        </a>
        community
      </p>
      <p class="mt-2 text-xs text-muted-foreground/70">
        SvelteKit + Svelte 5 + TailwindCSS 4 + shadcn-svelte
      </p>
    </footer>
  </div>
</div>

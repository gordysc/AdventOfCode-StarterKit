<script lang="ts">
  import { cn } from "$lib/utils.js";
  import { Spinner } from "$lib/components/ui/spinner";

  interface Props {
    part1?: string | number | null;
    part2?: string | number | null;
    loading?: boolean;
    class?: string;
  }

  let {
    part1 = null,
    part2 = null,
    loading = false,
    class: className
  }: Props = $props();

  const hasSolutions = $derived(part1 !== null || part2 !== null);
</script>

<div class={cn("grid gap-4 sm:grid-cols-2", className)}>
  <!-- Part 1 -->
  <div
    class={cn(
      "group relative overflow-hidden rounded-xl border-2 p-4 backdrop-blur-sm transition-all duration-300",
      part1 !== null
        ? "border-christmas-green bg-gradient-to-br from-christmas-green/15 via-christmas-green/8 to-transparent shadow-lg shadow-christmas-green/25 dark:border-christmas-green/60 dark:from-christmas-green/10 dark:to-christmas-green/5 dark:shadow-christmas-green/20"
        : "border-border/60 bg-card/95 dark:border-border/40"
    )}
  >
    <!-- Accent glow when solved - visible in both modes -->
    {#if part1 !== null}
      <div
        class="absolute -right-8 -top-8 size-28 rounded-full bg-christmas-green/25 blur-2xl dark:size-32 dark:bg-christmas-green/25 dark:blur-3xl"
      ></div>
      <div
        class="absolute -bottom-4 -left-4 size-20 rounded-full bg-christmas-green/20 blur-xl dark:size-20 dark:bg-christmas-green/20 dark:blur-2xl"
      ></div>
    {/if}

    <div class="relative space-y-3">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div
            class={cn(
              "size-2.5 rounded-full transition-all duration-300",
              part1 !== null
                ? "bg-gradient-to-br from-christmas-green-light to-christmas-green dark:from-christmas-green-light dark:to-christmas-green"
                : "bg-muted-foreground/30"
            )}
            style={part1 !== null
              ? "box-shadow: 0 0 8px var(--christmas-green), 0 0 16px var(--christmas-green)"
              : ""}
          ></div>
          <span
            class={cn(
              "text-sm font-semibold transition-colors",
              part1 !== null
                ? "text-christmas-green dark:text-christmas-green-light"
                : "text-muted-foreground"
            )}>Part One</span
          >
        </div>
        {#if loading}
          <Spinner class="size-3.5 text-christmas-green/60" />
        {/if}
      </div>

      <div class="min-h-[2.75rem]">
        {#if loading}
          <div class="flex h-[2.75rem] items-center">
            <span class="text-sm text-muted-foreground/70">Computing...</span>
          </div>
        {:else if part1 !== null}
          <div
            class="flex h-[2.75rem] items-center rounded-lg bg-gradient-to-r from-christmas-green/25 to-christmas-green/15 px-4 font-mono text-lg font-bold tabular-nums text-christmas-green-dark ring-2 ring-inset ring-christmas-green/50 transition-all duration-200 group-hover:from-christmas-green/30 group-hover:to-christmas-green/20 group-hover:ring-christmas-green/60 dark:from-christmas-green/25 dark:to-christmas-green/15 dark:text-christmas-green-light dark:ring-christmas-green/40 dark:group-hover:from-christmas-green/30 dark:group-hover:to-christmas-green/20 dark:group-hover:ring-christmas-green/50"
            style="text-shadow: 0 0 12px var(--christmas-green-light)"
          >
            {part1}
          </div>
        {:else}
          <div
            class="flex h-[2.75rem] items-center rounded-lg border-2 border-dashed border-border/50 px-4 dark:border-border/30"
          >
            <span class="text-sm text-muted-foreground/60"
              >Waiting for input</span
            >
          </div>
        {/if}
      </div>
    </div>
  </div>

  <!-- Part 2 -->
  <div
    class={cn(
      "group relative overflow-hidden rounded-xl border-2 p-4 backdrop-blur-sm transition-all duration-300",
      part2 !== null
        ? "border-christmas-red bg-gradient-to-br from-christmas-red/15 via-christmas-red/8 to-transparent shadow-lg shadow-christmas-red/25 dark:border-christmas-red/60 dark:from-christmas-red/10 dark:to-christmas-red/5 dark:shadow-christmas-red/20"
        : "border-border/60 bg-card/95 dark:border-border/40"
    )}
  >
    <!-- Accent glow when solved - visible in both modes -->
    {#if part2 !== null}
      <div
        class="absolute -right-8 -top-8 size-28 rounded-full bg-christmas-red/25 blur-2xl dark:size-32 dark:bg-christmas-red/25 dark:blur-3xl"
      ></div>
      <div
        class="absolute -bottom-4 -left-4 size-20 rounded-full bg-christmas-red/20 blur-xl dark:size-20 dark:bg-christmas-red/20 dark:blur-2xl"
      ></div>
    {/if}

    <div class="relative space-y-3">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div
            class={cn(
              "size-2.5 rounded-full transition-all duration-300",
              part2 !== null
                ? "bg-gradient-to-br from-christmas-red-light to-christmas-red dark:from-christmas-red-light dark:to-christmas-red"
                : "bg-muted-foreground/30"
            )}
            style={part2 !== null
              ? "box-shadow: 0 0 8px var(--christmas-red), 0 0 16px var(--christmas-red)"
              : ""}
          ></div>
          <span
            class={cn(
              "text-sm font-semibold transition-colors",
              part2 !== null
                ? "text-christmas-red dark:text-christmas-red-light"
                : "text-muted-foreground"
            )}>Part Two</span
          >
        </div>
        {#if loading}
          <Spinner class="size-3.5 text-christmas-red/60" />
        {/if}
      </div>

      <div class="min-h-[2.75rem]">
        {#if loading}
          <div class="flex h-[2.75rem] items-center">
            <span class="text-sm text-muted-foreground/70">Computing...</span>
          </div>
        {:else if part2 !== null}
          <div
            class="flex h-[2.75rem] items-center rounded-lg bg-gradient-to-r from-christmas-red/25 to-christmas-red/15 px-4 font-mono text-lg font-bold tabular-nums text-christmas-red-dark ring-2 ring-inset ring-christmas-red/50 transition-all duration-200 group-hover:from-christmas-red/30 group-hover:to-christmas-red/20 group-hover:ring-christmas-red/60 dark:from-christmas-red/25 dark:to-christmas-red/15 dark:text-christmas-red-light dark:ring-christmas-red/40 dark:group-hover:from-christmas-red/30 dark:group-hover:to-christmas-red/20 dark:group-hover:ring-christmas-red/50"
            style="text-shadow: 0 0 12px var(--christmas-red-light)"
          >
            {part2}
          </div>
        {:else if !hasSolutions}
          <div
            class="flex h-[2.75rem] items-center rounded-lg border-2 border-dashed border-border/50 px-4 dark:border-border/30"
          >
            <span class="text-sm text-muted-foreground/60"
              >Waiting for input</span
            >
          </div>
        {:else}
          <div
            class="flex h-[2.75rem] items-center rounded-lg border-2 border-dashed border-frost-blue/40 px-4 dark:border-frost-blue/30"
          >
            <span class="text-sm text-muted-foreground/60"
              >Complete Part One first</span
            >
          </div>
        {/if}
      </div>
    </div>
  </div>
</div>

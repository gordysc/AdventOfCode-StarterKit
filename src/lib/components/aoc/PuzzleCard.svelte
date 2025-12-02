<script lang="ts">
  import { cn } from "$lib/utils.js";
  import * as Card from "$lib/components/ui/card";
  import type { Snippet } from "svelte";

  interface Props {
    year: number;
    day: number;
    title: string;
    variant?: "default" | "part-one" | "part-two";
    showHeader?: boolean;
    class?: string;
    children?: Snippet;
  }

  let {
    year,
    day,
    title,
    variant = "default",
    showHeader = true,
    class: className,
    children
  }: Props = $props();

  const dayFormatted = $derived(day.toString().padStart(2, "0"));

  const variantStyles = $derived(() => {
    switch (variant) {
      case "part-one":
        return "border-christmas-red/50 hover:border-christmas-red/70 before:bg-gradient-to-r before:from-christmas-red/15 before:to-transparent shadow-christmas-red/10 hover:shadow-christmas-red/20 dark:border-christmas-red/30 dark:hover:border-christmas-red/50 dark:before:from-christmas-red/10 dark:shadow-christmas-red/5";
      case "part-two":
        return "border-christmas-green/50 hover:border-christmas-green/70 before:bg-gradient-to-r before:from-christmas-green/15 before:to-transparent shadow-christmas-green/10 hover:shadow-christmas-green/20 dark:border-christmas-green/30 dark:hover:border-christmas-green/50 dark:before:from-christmas-green/10 dark:shadow-christmas-green/5";
      default:
        return "border-frost-blue/50 hover:border-frost-blue/70 shadow-frost-blue/10 hover:shadow-frost-blue/15 dark:border-frost-blue/30 dark:hover:border-frost-blue/50 dark:shadow-frost-blue/5";
    }
  });

  const accentColor = $derived(() => {
    switch (variant) {
      case "part-one":
        return "christmas-red";
      case "part-two":
        return "christmas-green";
      default:
        return "frost-blue";
    }
  });
</script>

<Card.Root
  class={cn(
    "group relative overflow-hidden border-2 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg",
    "before:pointer-events-none before:absolute before:inset-0 before:opacity-60",
    "bg-gradient-to-br from-card via-card to-frost-blue/5 dark:bg-card/95 dark:from-card dark:to-transparent",
    variantStyles(),
    className
  )}
>
  <!-- Decorative corner accent - more visible in light mode -->
  <div
    class={cn(
      "absolute -right-8 -top-8 size-28 rounded-full opacity-[0.15] blur-2xl transition-opacity duration-300 group-hover:opacity-[0.22] dark:size-24 dark:opacity-[0.07] dark:group-hover:opacity-[0.12]",
      variant === "part-one" && "bg-christmas-red",
      variant === "part-two" && "bg-christmas-green",
      variant === "default" && "bg-frost-blue"
    )}
  ></div>

  {#if showHeader}
    <Card.Header class="relative pb-3">
      <div class="flex items-start justify-between gap-4">
        <div class="flex-1 space-y-2">
          <div class="flex flex-wrap items-center gap-2">
            <span
              class="inline-flex items-center gap-1.5 rounded-md bg-muted/80 px-2.5 py-1 text-xs font-medium text-muted-foreground ring-1 ring-inset ring-border/50"
            >
              <span class="opacity-70">&#9734;</span>
              {year}
            </span>
            <span
              class={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
                variant === "part-one" &&
                  "bg-christmas-red/15 text-christmas-red-dark ring-christmas-red/40 dark:bg-christmas-red/10 dark:text-christmas-red dark:ring-christmas-red/30",
                variant === "part-two" &&
                  "bg-christmas-green/15 text-christmas-green-dark ring-christmas-green/40 dark:bg-christmas-green/10 dark:text-christmas-green dark:ring-christmas-green/30",
                variant === "default" &&
                  "bg-frost-blue/15 text-frost-blue-dark ring-frost-blue/40 dark:bg-frost-blue/10 dark:text-frost-blue dark:ring-frost-blue/30"
              )}
            >
              Day {dayFormatted}
            </span>
          </div>
          <Card.Title
            class={cn(
              "text-lg font-semibold tracking-tight text-foreground sm:text-xl",
              "leading-tight"
            )}
          >
            {title}
          </Card.Title>
        </div>
      </div>
    </Card.Header>
  {/if}

  {#if children}
    <Card.Content class={cn("relative", showHeader ? "pt-0" : "pt-6")}>
      {@render children()}
    </Card.Content>
  {/if}
</Card.Root>

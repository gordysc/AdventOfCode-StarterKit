<script lang="ts">
  import { cn } from "$lib/utils.js";
  import { Textarea } from "$lib/components/ui/textarea";
  import { Button } from "$lib/components/ui/button";

  interface Props {
    value?: string;
    onsubmit?: (value: string) => void;
    onclear?: () => void;
    placeholder?: string;
    class?: string;
  }

  let {
    value = $bindable(""),
    onsubmit,
    onclear,
    placeholder = "Paste your puzzle input here...",
    class: className
  }: Props = $props();

  const lineCount = $derived(value ? value.split("\n").length : 0);
  const charCount = $derived(value ? value.length : 0);
  let isFocused = $state(false);

  function handleSubmit() {
    if (value.trim() && onsubmit) {
      onsubmit(value.trim());
    }
  }

  function handleClear() {
    value = "";
    if (onclear) {
      onclear();
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      handleSubmit();
    }
  }
</script>

<div
  class={cn(
    "group relative overflow-hidden rounded-xl border-2 p-5 backdrop-blur-sm transition-all duration-200",
    isFocused
      ? "border-frost-blue bg-gradient-to-br from-frost-blue/10 via-frost-blue/5 to-transparent shadow-md shadow-frost-blue/20 dark:border-frost-blue/50 dark:shadow-sm"
      : "border-border/60 bg-card/95 dark:border-border/50",
    className
  )}
>
  <!-- Accent glow when focused - visible in light mode -->
  {#if isFocused}
    <div
      class="absolute -right-8 -top-8 size-24 rounded-full bg-frost-blue/20 blur-2xl transition-opacity dark:bg-frost-blue/10"
    ></div>
  {/if}

  <div class="relative space-y-4">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <div
          class="size-2.5 rounded-full bg-frost-blue shadow-[0_0_6px_var(--frost-blue)] dark:bg-frost-blue/60 dark:shadow-none"
        ></div>
        <h3 class="text-sm font-semibold text-foreground">Puzzle Input</h3>
      </div>
      {#if value}
        <div
          class="flex items-center gap-2 text-xs tabular-nums text-muted-foreground"
        >
          <span>{lineCount} {lineCount === 1 ? "line" : "lines"}</span>
          <span class="text-border">|</span>
          <span>{charCount.toLocaleString()} chars</span>
        </div>
      {/if}
    </div>

    <!-- Textarea -->
    <div class="relative">
      <Textarea
        bind:value
        {placeholder}
        onkeydown={handleKeydown}
        onfocus={() => (isFocused = true)}
        onblur={() => (isFocused = false)}
        class={cn(
          "h-[160px] resize-none overflow-y-auto font-mono text-sm",
          "border-2 border-border/70 bg-background/80",
          "transition-all duration-150",
          "placeholder:text-muted-foreground/60",
          "focus:border-frost-blue focus:bg-background focus:ring-2 focus:ring-frost-blue/30",
          "dark:border-border/60 dark:bg-background/60 dark:focus:border-frost-blue/40 dark:focus:ring-1 dark:focus:ring-frost-blue/20"
        )}
        data-slot="puzzle-input"
      />
    </div>

    <!-- Footer -->
    <div class="flex items-center justify-between gap-4">
      <p class="text-xs text-muted-foreground/70">
        <kbd
          class="mr-1 inline-flex items-center rounded border border-border/70 bg-muted/50 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
        >
          {typeof navigator !== "undefined" &&
          navigator?.platform?.includes("Mac")
            ? "Cmd"
            : "Ctrl"}+Enter
        </kbd>
        <span>to solve</span>
      </p>
      <div class="flex gap-2">
        {#if value}
          <Button
            variant="ghost"
            size="sm"
            onclick={handleClear}
            class="h-8 gap-1.5 text-muted-foreground hover:text-foreground"
          >
            Clear
          </Button>
        {/if}
        <Button
          onclick={handleSubmit}
          disabled={!value.trim()}
          size="sm"
          class={cn(
            "h-8 gap-1.5 font-semibold",
            "bg-gradient-to-r from-christmas-green to-christmas-green-dark text-white shadow-md shadow-christmas-green/30 hover:from-christmas-green-light hover:to-christmas-green hover:shadow-lg hover:shadow-christmas-green/40",
            "dark:from-christmas-green-dark dark:to-christmas-green-dark/80 dark:shadow-christmas-green/15 dark:hover:from-christmas-green dark:hover:to-christmas-green-dark dark:hover:shadow-christmas-green/25",
            "disabled:bg-muted disabled:from-muted disabled:to-muted disabled:text-muted-foreground disabled:shadow-none"
          )}
        >
          Solve Puzzle
        </Button>
      </div>
    </div>
  </div>
</div>

<script lang="ts">
  import { cn } from "$lib/utils.js";
  import * as Select from "$lib/components/ui/select";

  interface Props {
    value?: number;
    onchange?: (year: number) => void;
    class?: string;
  }

  let { value = $bindable(2015), onchange, class: className }: Props = $props();

  // Generate years from 2015 to current year
  const currentYear = new Date().getFullYear();
  const years = Array.from(
    { length: currentYear - 2015 + 1 },
    (_, i) => 2015 + i
  );

  // Convert to string for Select component
  let selectedValue = $state(value.toString());

  $effect(() => {
    selectedValue = value.toString();
  });

  function handleChange(newValue: string | undefined) {
    if (newValue) {
      const year = parseInt(newValue, 10);
      value = year;
      if (onchange) {
        onchange(year);
      }
    }
  }
</script>

<div class={cn("flex items-center", className)}>
  <Select.Root
    type="single"
    bind:value={selectedValue}
    onValueChange={handleChange}
  >
    <Select.Trigger
      class={cn(
        "h-9 w-[100px] gap-1.5 border-2 bg-background/90 text-sm font-semibold",
        "border-frost-blue/40 hover:border-frost-blue/60 hover:bg-background",
        "focus:border-frost-blue focus:ring-2 focus:ring-frost-blue/30",
        "dark:border-border/60 dark:bg-background/80 dark:hover:border-border dark:focus:border-frost-blue/50 dark:focus:ring-1 dark:focus:ring-frost-blue/20",
        "transition-all duration-150"
      )}
    >
      <span class="tabular-nums">{selectedValue}</span>
    </Select.Trigger>
    <Select.Content
      class="border-2 border-frost-blue/30 bg-card shadow-lg shadow-frost-blue/10 backdrop-blur-sm dark:border-border/60 dark:bg-card/95 dark:shadow-none"
      sideOffset={4}
    >
      {#each years.toReversed() as year}
        <Select.Item
          value={year.toString()}
          label={year.toString()}
          class={cn(
            "cursor-pointer text-sm font-medium tabular-nums",
            "transition-colors duration-100",
            "hover:bg-frost-blue/15 data-highlighted:bg-frost-blue/20",
            "dark:hover:bg-frost-blue/10 dark:hover:text-foreground dark:data-highlighted:bg-frost-blue/15 dark:data-highlighted:text-foreground"
          )}
        >
          {year}
        </Select.Item>
      {/each}
    </Select.Content>
  </Select.Root>
</div>

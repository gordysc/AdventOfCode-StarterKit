<script lang="ts">
  import { cn } from "$lib/utils.js";
  import * as Select from "$lib/components/ui/select";

  interface Props {
    value?: number;
    onchange?: (day: number) => void;
    class?: string;
  }

  let { value = $bindable(1), onchange, class: className }: Props = $props();

  // Generate days from 1 to 25
  const days = Array.from({ length: 25 }, (_, i) => i + 1);

  // Convert to string for Select component
  let selectedValue = $state(value.toString());

  $effect(() => {
    selectedValue = value.toString();
  });

  function handleChange(newValue: string | undefined) {
    if (newValue) {
      const day = parseInt(newValue, 10);
      value = day;
      if (onchange) {
        onchange(day);
      }
    }
  }

  // Fun emoji decorations for each day
  const dayEmojis = [
    "🎁",
    "❄️",
    "🦌",
    "🎅",
    "⭐",
    "🔔",
    "🕯️",
    "☃️",
    "🧦",
    "🍪",
    "🛷",
    "🎿",
    "🌟",
    "🎶",
    "🧣",
    "🎀",
    "🍬",
    "🏠",
    "✨",
    "🥛",
    "🧤",
    "❤️",
    "🎉",
    "🌠",
    "🎄"
  ];
</script>

<div class={cn("flex items-center gap-2", className)}>
  <Select.Root
    type="single"
    bind:value={selectedValue}
    onValueChange={handleChange}
  >
    <Select.Trigger
      class="w-[140px] border-2 border-christmas-green/20 bg-background transition-colors hover:border-christmas-green/40 focus:border-christmas-green/50"
    >
      <span class="flex items-center gap-2">
        <span class="text-sm">{dayEmojis[value - 1]}</span>
        <span>Day {value}</span>
      </span>
    </Select.Trigger>
    <Select.Content
      class="max-h-[300px] border-2 border-christmas-green/20 bg-card"
      sideOffset={4}
    >
      {#each days as day}
        <Select.Item
          value={day.toString()}
          label={`Day ${day}`}
          class="cursor-pointer transition-colors hover:bg-christmas-green/10 data-[highlighted]:bg-christmas-green/15 dark:hover:text-foreground dark:data-[highlighted]:text-foreground"
        >
          <span class="flex items-center gap-2">
            <span class="text-sm">{dayEmojis[day - 1]}</span>
            <span>Day {day}</span>
          </span>
        </Select.Item>
      {/each}
    </Select.Content>
  </Select.Root>
</div>

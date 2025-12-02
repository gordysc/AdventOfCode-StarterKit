<script lang="ts">
  import { toggleMode, mode } from "mode-watcher";
  import { Button } from "$lib/components/ui/button";
  import Sun from "@lucide/svelte/icons/sun";
  import Moon from "@lucide/svelte/icons/moon";
</script>

<Button
  variant="outline"
  size="icon"
  onclick={toggleMode}
  class="border-2 border-christmas-gold/20 transition-colors hover:border-christmas-gold/40"
  aria-label="Toggle theme"
>
  {#if mode.current === "light"}
    <Sun class="size-4 text-christmas-gold" />
  {:else}
    <Moon class="size-4 text-frost-blue" />
  {/if}
</Button>

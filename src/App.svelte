<script lang="ts">
  import { theme } from "./lib/theme.svelte";
</script>

<button onclick={() => theme.toggle()} aria-label="change theme" >dark {theme.value === "dark" ? "yes" : "no"} </button>
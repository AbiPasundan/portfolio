<script lang="ts">
    import type { Snippet } from "svelte";

    interface Props {
        variant?: "default" | "accent";
        children: Snippet;
    }

    let { variant = "default", children }: Props = $props();

    const variantClass = $derived(
        variant === "accent"
            ? "font-semibold text-accent-text"
            : "font-medium text-content-secondary",
    );
</script>

<span
    class="inline-flex items-center rounded-full border border-border bg-card px-2.5 py-0.5 text-xs {variantClass}"
>
    {@render children()}
</span>

<script lang="ts">
    import Icon from "@iconify/svelte";

    interface Props {
        title: string;
        description: string;
        icon?: string;
        resetLabel?: string;
        onReset: () => void;
    }

    let {
        title,
        description,
        icon = "tabler:filter-off",
        resetLabel = "Reset Filter",
        onReset,
    }: Props = $props();
</script>

<div
    class="rounded-3xl border border-dashed border-border bg-muted/40 px-6 py-12 text-center flex flex-col items-center gap-3"
>
    <div class="rounded-full bg-card p-3 border border-border text-content-muted">
        <Icon {icon} width={28} height={28} aria-hidden="true" />
    </div>
    <h3 class="text-lg font-bold text-content">{title}</h3>
    <p class="text-sm text-content-secondary max-w-md">{description}</p>
    <button
        type="button"
        onclick={onReset}
        class="mt-2 min-h-10 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2 text-sm font-bold text-on-accent cursor-pointer transition-colors hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
        <Icon icon="tabler:refresh" width={16} height={16} aria-hidden="true" />
        {resetLabel}
    </button>
</div>

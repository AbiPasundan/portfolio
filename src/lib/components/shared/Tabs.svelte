<script lang="ts">
    import { tabState } from "../../tabState.svelte";

    const tabs = [
        { id: "portfolio", label: "Portfolio" },
        { id: "skills", label: "Skills" },
        { id: "certificate", label: "Certificate" },
    ];

    function handleKeydown(event: KeyboardEvent, index: number) {
        const last = tabs.length - 1;
        const next =
            event.key === "ArrowRight" ? (index === last ? 0 : index + 1)
            : event.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
            : event.key === "Home" ? 0
            : event.key === "End" ? last
            : -1;
        if (next === -1) return;

        event.preventDefault();
        const targetId = tabs[next].id;
        tabState.active = targetId;
        document.getElementById(`tab-${targetId}`)?.focus();
    }
</script>

<div
    class="flex p-1 bg-muted rounded-2xl mb-8 max-w-md mx-auto"
    role="tablist"
    aria-label="Portfolio sections"
>
    {#each tabs as tab, i (tab.id)}
        <button
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={tabState.active === tab.id}
            aria-controls={`panel-${tab.id}`}
            tabindex={tabState.active === tab.id ? 0 : -1}
            onclick={() => (tabState.active = tab.id)}
            onkeydown={(e) => handleKeydown(e, i)}
            class="flex-1 py-3 rounded-xl transition-all font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
                {tabState.active === tab.id
                ? 'bg-card text-content shadow-md'
                : 'text-content-muted hover:text-content'}"
        >
            {tab.label}
        </button>
    {/each}
</div>

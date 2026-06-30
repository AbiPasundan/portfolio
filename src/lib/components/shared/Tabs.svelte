<script>
    import { tabState } from "../../tabState.svelte";
    const tabs = [
        { id: "portfolio", label: "Portfolio" },
        { id: "skills", label: "Skills" },
        { id: "certificate", label: "Certificate" },
    ];
</script>

<div
    class="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl mb-8 max-w-md mx-auto"
>
    {#each tabs as tab}
        <button
            onclick={() => (tabState.active = tab.id)}
            class="flex-1 py-3 rounded-xl transition-all font-semibold
                {tabState.active === tab.id
                ? 'bg-white dark:bg-slate-700 shadow-md'
                : 'text-slate-500'}"
        >
            {tab.label}
        </button>
    {/each}
</div>

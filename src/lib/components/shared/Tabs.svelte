<script lang="ts">
    import Icon from "@iconify/svelte";
    import { tabState } from "../../tabState.svelte";

    const tabs = [
        { id: "all", label: "All", controls: "panel-portfolio panel-skills panel-certificate" },
        { id: "portfolio", label: "Portfolio", controls: "panel-portfolio" },
        { id: "skills", label: "Skills", controls: "panel-skills" },
        { id: "certificate", label: "Certificate", controls: "panel-certificate" },
    ];

    let listEl: HTMLDivElement | undefined;
    let canScrollLeft = $state(false);
    let canScrollRight = $state(false);

    function updateScrollState() {
        if (!listEl) return;
        const { scrollLeft, scrollWidth, clientWidth } = listEl;
        canScrollLeft = scrollLeft > 2;
        canScrollRight = scrollLeft + clientWidth < scrollWidth - 2;
    }

    $effect(() => {
        if (!listEl) return;
        updateScrollState();
        const observer = new ResizeObserver(updateScrollState);
        observer.observe(listEl);
        return () => observer.disconnect();
    });

    function selectTab(id: string, buttonEl?: HTMLElement | null) {
        tabState.active = id;
        buttonEl?.scrollIntoView({
            behavior: "smooth",
            inline: "center",
            block: "nearest",
        });
    }

    function scrollTabs(direction: -1 | 1) {
        if (!listEl) return;
        listEl.scrollBy({
            left: direction * Math.max(listEl.clientWidth / 3, 120),
            behavior: "smooth",
        });
    }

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
        const targetEl = document.getElementById(`tab-${targetId}`);
        selectTab(targetId, targetEl);
        targetEl?.focus();
    }

    function handleWheel(event: WheelEvent) {
        if (!listEl || event.deltaY === 0) return;
        if (listEl.scrollWidth <= listEl.clientWidth) return;
        event.preventDefault();
        listEl.scrollBy({ left: event.deltaY, behavior: "smooth" });
    }
</script>

<div class="flex items-center justify-center gap-2 max-w-lg mx-auto mb-8">
    <button
        type="button"
        onclick={() => scrollTabs(-1)}
        disabled={!canScrollLeft}
        aria-label="Scroll tabs left"
        class="shrink-0 flex items-center justify-center w-9 h-11 rounded-2xl bg-muted text-content transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
            {canScrollLeft
            ? 'hover:bg-border/60 active:scale-95 cursor-pointer'
            : 'opacity-30 cursor-default'}"
    >
        <Icon icon="tabler:chevron-left" width={18} />
    </button>

    <div class="flex-1 min-w-0 max-w-md p-1 bg-muted rounded-2xl">
        <div
            bind:this={listEl}
            onscroll={updateScrollState}
            onwheel={handleWheel}
            class="flex overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar rounded-xl"
            style:mask-image={canScrollLeft && canScrollRight
                ? "linear-gradient(to right, transparent, black 14px, black calc(100% - 14px), transparent)"
                : canScrollLeft
                  ? "linear-gradient(to right, transparent, black 14px)"
                  : canScrollRight
                    ? "linear-gradient(to left, transparent, black 14px)"
                    : undefined}
            role="tablist"
            aria-label="Portfolio sections"
        >
            {#each tabs as tab, i (tab.id)}
                <button
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={tabState.active === tab.id}
                    aria-controls={tab.controls}
                    tabindex={tabState.active === tab.id ? 0 : -1}
                    onclick={(e) => selectTab(tab.id, e.currentTarget)}
                    onkeydown={(e) => handleKeydown(e, i)}
                    class="w-1/3 shrink-0 snap-start py-3 px-2 rounded-xl transition-all font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
                        {tabState.active === tab.id
                        ? 'bg-card text-content shadow-md'
                        : 'text-content-muted hover:text-content'}"
                >
                    {tab.label}
                </button>
            {/each}
        </div>
    </div>

    <button
        type="button"
        onclick={() => scrollTabs(1)}
        disabled={!canScrollRight}
        aria-label="Scroll tabs right"
        class="shrink-0 flex items-center justify-center w-9 h-11 rounded-2xl bg-muted text-content transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
            {canScrollRight
            ? 'hover:bg-border/60 active:scale-95 cursor-pointer'
            : 'opacity-30 cursor-default'}"
    >
        <Icon icon="tabler:chevron-right" width={18} />
    </button>
</div>

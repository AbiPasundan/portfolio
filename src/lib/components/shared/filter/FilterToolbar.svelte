<script lang="ts">
    import Icon from "@iconify/svelte";
    import {
        createResetFilterState,
        getDefaultSort,
        hasActiveFilters,
        type FilterGroupConfig,
        type SortOption,
    } from "@/lib/utils/filter";

    interface Props {
        search?: string;
        sort?: string;
        selections?: Record<string, string[]>;
        groups?: FilterGroupConfig[];
        sortOptions?: SortOption[];
        searchPlaceholder?: string;
        searchLabel?: string;
        sortLabel?: string;
        resetLabel?: string;
        totalCount?: number;
        filteredCount?: number;
        itemLabel?: string;
        defaultSort?: string;
        onReset?: () => void;
    }

    let {
        search = $bindable(""),
        sort = $bindable(""),
        selections = $bindable<Record<string, string[]>>({}),
        groups = [],
        sortOptions = [],
        searchPlaceholder = "Search...",
        searchLabel = "Search",
        sortLabel = "Sort",
        resetLabel = "Reset",
        totalCount,
        filteredCount,
        itemLabel = "item",
        defaultSort,
        onReset,
    }: Props = $props();

    const uid = $props.id();
    const searchId = `${uid}-search`;
    const sortId = `${uid}-sort`;
    const panelId = `${uid}-panel`;
    const groupBaseId = `${uid}-group`;

    let filtersOpen = $state(false);

    const effectiveDefaultSort = $derived(
        getDefaultSort(defaultSort, sortOptions),
    );

    const hasGroups = $derived(
        groups.some((group) => group.options.length > 0),
    );

    const activeSelectionCount = $derived(
        Object.values(selections).reduce(
            (sum, list) => sum + (Array.isArray(list) ? list.length : 0),
            0,
        ),
    );

    const isFiltered = $derived(
        hasActiveFilters({ search, sort, selections }, effectiveDefaultSort),
    );

    function isSelected(groupKey: string, value: string): boolean {
        return selections[groupKey]?.includes(value) ?? false;
    }

    function toggleSelection(groupKey: string, value: string) {
        const current = selections[groupKey] ?? [];
        const next = current.includes(value)
            ? current.filter((item) => item !== value)
            : [...current, value];

        selections = {
            ...selections,
            [groupKey]: next,
        };
    }

    function handleReset() {
        const next = createResetFilterState(
            groups,
            defaultSort,
            sortOptions,
            Object.keys(selections),
        );
        search = next.search;
        sort = next.sort;
        selections = next.selections;

        onReset?.();
    }
</script>

<div class="mb-6 flex flex-col gap-3">
    <div class="flex flex-wrap sm:flex-nowrap items-center gap-2">
        <div role="search" class="relative flex-1 min-w-45">
            <label for={searchId} class="sr-only">{searchLabel}</label>
            <Icon
                icon="tabler:search"
                width={16}
                height={16}
                aria-hidden="true"
                class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-content-muted"
            />
            <input
                id={searchId}
                type="search"
                bind:value={search}
                placeholder={searchPlaceholder}
                autocomplete="off"
                class="h-10 w-full rounded-xl border border-border bg-muted/40 pl-9 pr-8 text-sm text-content placeholder:text-content-muted transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            />
            {#if search.length > 0}
                <button
                    type="button"
                    onclick={() => (search = "")}
                    aria-label="Clear search"
                    class="absolute right-1 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-lg text-content-muted hover:text-content cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                    <Icon
                        icon="tabler:x"
                        width={14}
                        height={14}
                        aria-hidden="true"
                    />
                </button>
            {/if}
        </div>

        {#if hasGroups}
            <button
                type="button"
                aria-expanded={filtersOpen}
                aria-controls={panelId}
                onclick={() => (filtersOpen = !filtersOpen)}
                class="h-10 inline-flex items-center gap-1.5 rounded-xl border px-3.5 text-sm font-medium cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
                    {filtersOpen || activeSelectionCount > 0
                    ? 'border-accent/70 bg-accent/15 text-content'
                    : 'border-border bg-muted/40 text-content-secondary hover:text-content'}"
            >
                <Icon
                    icon="tabler:adjustments-horizontal"
                    width={16}
                    height={16}
                    aria-hidden="true"
                />
                <span>Filter</span>
                {#if activeSelectionCount > 0}
                    <span
                        class="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-[11px] font-bold text-on-accent"
                    >
                        {activeSelectionCount}
                    </span>
                {/if}
            </button>
        {/if}

        {#if sortOptions.length > 0}
            <div class="relative shrink-0">
                <label for={sortId} class="sr-only">{sortLabel}</label>
                <select
                    id={sortId}
                    bind:value={sort}
                    class="h-10 appearance-none rounded-xl border border-border bg-muted/40 pl-3 pr-8 text-sm font-medium text-content cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                    {#each sortOptions as option (option.value)}
                        <option value={option.value}>{option.label}</option>
                    {/each}
                </select>
                <Icon
                    icon="tabler:chevron-down"
                    width={16}
                    height={16}
                    aria-hidden="true"
                    class="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-content-muted"
                />
            </div>
        {/if}
    </div>

    {#if hasGroups && filtersOpen}
        <div
            id={panelId}
            class="flex flex-col gap-2.5 pt-2 border-t border-border/60"
        >
            {#each groups as group (group.key)}
                {#if group.options.length > 0}
                    {@const labelId = `${groupBaseId}-${group.key}`}
                    <div
                        role="group"
                        aria-labelledby={labelId}
                        class="flex flex-wrap items-center gap-1.5"
                    >
                        <span
                            id={labelId}
                            class="mr-1 text-xs font-medium text-content-muted"
                        >
                            {group.label}:
                        </span>
                        {#each group.options as option (option.value)}
                            {@const active = isSelected(
                                group.key,
                                option.value,
                            )}
                            <button
                                type="button"
                                aria-pressed={active}
                                onclick={() =>
                                    toggleSelection(group.key, option.value)}
                                class="min-h-7 rounded-full px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
                                    {active
                                    ? 'bg-accent text-on-accent font-semibold'
                                    : 'bg-muted/70 text-content-secondary hover:bg-muted hover:text-content'}"
                            >
                                {option.label}
                            </button>
                        {/each}
                    </div>
                {/if}
            {/each}
        </div>
    {/if}

    {#if totalCount !== undefined && filteredCount !== undefined}
        <div
            class={isFiltered
                ? "flex items-center justify-between gap-2 text-xs text-content-muted"
                : "sr-only"}
        >
            <p role="status" aria-live="polite">
                Showing <span class="font-semibold text-content">
                    {filteredCount}
                </span>
                of <span class="font-semibold text-content">{totalCount}</span>
                {itemLabel}
            </p>
            {#if isFiltered}
                <button
                    type="button"
                    onclick={handleReset}
                    class="inline-flex items-center gap-1 text-xs font-medium text-accent-text hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                    <Icon
                        icon="tabler:x"
                        width={13}
                        height={13}
                        aria-hidden="true"
                    />
                    {resetLabel}
                </button>
            {/if}
        </div>
    {:else if isFiltered}
        <div class="flex justify-end">
            <button
                type="button"
                onclick={handleReset}
                class="inline-flex items-center gap-1 text-xs font-medium text-accent-text hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
                <Icon
                    icon="tabler:x"
                    width={13}
                    height={13}
                    aria-hidden="true"
                />
                {resetLabel}
            </button>
        </div>
    {/if}
</div>

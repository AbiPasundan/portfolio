<script lang="ts" generics="T extends { id: string | number }">
    import { untrack, type Snippet } from "svelte";
    import FilterToolbar from "./FilterToolbar.svelte";
    import EmptyFilterState from "./EmptyFilterState.svelte";
    import {
        applyFilterAndSort,
        createResetFilterState,
        type FieldSelector,
        type FilterGroupConfig,
        type SortComparator,
        type SortOption,
    } from "@/lib/utils/filter";

    interface EmptyStateConfig {
        title: string;
        description: string;
        icon?: string;
        resetLabel?: string;
    }

    interface Props {
        items: readonly T[];
        groups?: FilterGroupConfig[];
        sortOptions?: SortOption[];
        sorters?: Record<string, SortComparator<T>>;
        searchFields?: FieldSelector<T>[];
        selectionFields?: Record<string, FieldSelector<T>>;
        defaultSort?: string;
        itemLabel?: string;
        searchPlaceholder?: string;
        searchLabel?: string;
        sortLabel?: string;
        resetLabel?: string;
        empty: EmptyStateConfig;
        gridClass?: string;
        item: Snippet<[T]>;
    }

    let {
        items,
        groups = [],
        sortOptions = [],
        sorters = {},
        searchFields = [],
        selectionFields,
        defaultSort,
        itemLabel = "item",
        searchPlaceholder,
        searchLabel,
        sortLabel,
        resetLabel,
        empty,
        gridClass = "grid grid-cols-1 md:grid-cols-2 gap-6",
        item,
    }: Props = $props();

    const buildInitialState = () =>
        createResetFilterState(groups, defaultSort, sortOptions);

    const initialState = untrack(buildInitialState);
    let search = $state(initialState.search);
    let sort = $state(initialState.sort);
    let selections = $state<Record<string, string[]>>(initialState.selections);

    const visibleItems = $derived(
        applyFilterAndSort(
            items,
            { search, sort, selections },
            {
                searchFields,
                selectionFields,
                sorters,
            },
        ),
    );

    function resetFilters() {
        const next = buildInitialState();
        search = next.search;
        sort = next.sort;
        selections = next.selections;
    }
</script>

<FilterToolbar
    bind:search
    bind:sort
    bind:selections
    {groups}
    {sortOptions}
    {defaultSort}
    {searchPlaceholder}
    {searchLabel}
    {sortLabel}
    {resetLabel}
    totalCount={items.length}
    filteredCount={visibleItems.length}
    {itemLabel}
/>

{#if visibleItems.length > 0}
    <div class={gridClass}>
        {#each visibleItems as entry (entry.id)}
            {@render item(entry)}
        {/each}
    </div>
{:else}
    <EmptyFilterState {...empty} onReset={resetFilters} />
{/if}

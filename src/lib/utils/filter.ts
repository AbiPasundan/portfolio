export interface FilterOption {
    value: string;
    label: string;
    count?: number;
}

export interface FilterGroupConfig {
    key: string;
    label: string;
    options: FilterOption[];
}

export interface SortOption {
    value: string;
    label: string;
}

export interface FilterState {
    search: string;
    sort: string;
    selections: Record<string, string[]>;
}

export type FieldSelector<T> = keyof T | ((item: T) => unknown);

export type SortComparator<T> = (a: T, b: T) => number;

export interface FilterConfig<T> {
    searchFields?: FieldSelector<T>[];
    selectionFields?: Record<string, FieldSelector<T>>;
}

export interface FilterAndSortConfig<T> extends FilterConfig<T> {
    sorters?: Record<string, SortComparator<T>>;
}

export interface UniqueOptionsConfig {
    formatLabel?: (value: string) => string;
    sortBy?: "label" | "count" | "none";
}

/** Shared case-insensitive, numeric-aware collator for consistent sorting across pages. */
export const textCollator = new Intl.Collator("id", {
    sensitivity: "base",
    numeric: true,
});

/** Normalize string or number values for case-insensitive matching. */
export function normalizeText(value: unknown): string {
    if (value === null || value === undefined) return "";
    return String(value).trim().toLowerCase();
}

function resolveFieldValue<T>(item: T, selector: FieldSelector<T>): unknown {
    if (typeof selector === "function") {
        return selector(item);
    }
    return (item as Record<PropertyKey, unknown>)[selector];
}

function extractNormalizedValues(raw: unknown): string[] {
    if (raw === null || raw === undefined) return [];
    if (Array.isArray(raw)) {
        return raw.map(normalizeText).filter(Boolean);
    }
    const normalized = normalizeText(raw);
    return normalized ? [normalized] : [];
}

function extractRawStringValues(raw: unknown): string[] {
    if (raw === null || raw === undefined) return [];
    if (Array.isArray(raw)) {
        return raw
            .filter((v) => v !== null && v !== undefined)
            .map((v) => String(v).trim())
            .filter(Boolean);
    }
    const text = String(raw).trim();
    return text ? [text] : [];
}

/**
 * Derive unique filter options from a list of items.
 * Preserves case-insensitive uniqueness while retaining original value casing.
 */
export function getUniqueValues<T>(
    items: readonly T[],
    selector: FieldSelector<T>,
    config: UniqueOptionsConfig = {},
): FilterOption[] {
    const { formatLabel = (v) => v, sortBy = "label" } = config;
    const optionMap = new Map<string, { value: string; count: number }>();

    for (const item of items) {
        const rawValues = extractRawStringValues(resolveFieldValue(item, selector));
        const seenInItem = new Set<string>();

        for (const rawValue of rawValues) {
            const key = rawValue.toLowerCase();
            if (seenInItem.has(key)) continue;
            seenInItem.add(key);

            const existing = optionMap.get(key);
            if (existing) {
                existing.count += 1;
            } else {
                optionMap.set(key, { value: key, count: 1 });
            }
        }
    }

    const options: FilterOption[] = Array.from(optionMap.values()).map(
        ({ value, count }) => ({
            value,
            label: formatLabel(value),
            count,
        }),
    );

    if (sortBy === "label") {
        options.sort((a, b) => a.label.localeCompare(b.label));
    } else if (sortBy === "count") {
        options.sort((a, b) => (b.count ?? 0) - (a.count ?? 0) || a.label.localeCompare(b.label));
    }

    return options;
}

/**
 * Filter items by search query (across configured searchFields) and multi-select
 * group selections (OR within a group, AND across groups).
 */
export function filterItems<T>(
    items: readonly T[],
    state: Pick<FilterState, "search" | "selections">,
    config: FilterConfig<T> = {},
): T[] {
    const query = normalizeText(state.search);
    const searchFields = config.searchFields ?? [];
    const selectionFields = config.selectionFields ?? {};

    const activeSelections = Object.entries(state.selections)
        .filter(([, selected]) => Array.isArray(selected) && selected.length > 0)
        .map(([key, selected]) => ({
            key,
            selectedSet: new Set(selected.map(normalizeText).filter(Boolean)),
        }))
        .filter(({ selectedSet }) => selectedSet.size > 0);

    return items.filter((item) => {
        if (query && searchFields.length > 0) {
            const matchesSearch = searchFields.some((selector) => {
                const values = extractNormalizedValues(resolveFieldValue(item, selector));
                return values.some((val) => val.includes(query));
            });
            if (!matchesSearch) return false;
        }

        for (const { key, selectedSet } of activeSelections) {
            const selector: FieldSelector<T> =
                selectionFields[key] ?? (key as keyof T);
            const itemValues = extractNormalizedValues(resolveFieldValue(item, selector));
            const matchesGroup = itemValues.some((val) => selectedSet.has(val));
            if (!matchesGroup) return false;
        }

        return true;
    });
}

/** Return a new sorted array using the comparator matching `sortKey`. */
export function sortItems<T>(
    items: readonly T[],
    sortKey: string,
    sorters: Record<string, SortComparator<T>> = {},
): T[] {
    const comparator = sorters[sortKey];
    if (!comparator) {
        return [...items];
    }
    return [...items].sort(comparator);
}

/** Apply filtering and sorting together without mutating the source array. */
export function applyFilterAndSort<T>(
    items: readonly T[],
    state: FilterState,
    config: FilterAndSortConfig<T> = {},
): T[] {
    const filtered = filterItems(items, state, config);
    return sortItems(filtered, state.sort, config.sorters);
}

/** Resolve the effective default sort key from an explicit default or the first sort option. */
export function getDefaultSort(
    defaultSort?: string,
    sortOptions: readonly SortOption[] = [],
): string {
    return defaultSort ?? sortOptions[0]?.value ?? "";
}

/** Build a clean, reset FilterState for the given filter groups and sort options. */
export function createResetFilterState(
    groups: readonly FilterGroupConfig[] = [],
    defaultSort?: string,
    sortOptions: readonly SortOption[] = [],
    existingKeys: readonly string[] = [],
): FilterState {
    const selections: Record<string, string[]> = {};
    for (const key of existingKeys) {
        selections[key] = [];
    }
    for (const group of groups) {
        selections[group.key] = [];
    }
    return {
        search: "",
        sort: getDefaultSort(defaultSort, sortOptions),
        selections,
    };
}

/** Check whether any search term, selection, or non-default sort is active. */
export function hasActiveFilters(
    state: Pick<FilterState, "search" | "selections" | "sort">,
    defaultSort?: string,
): boolean {
    if (normalizeText(state.search).length > 0) return true;
    if (
        Object.values(state.selections).some(
            (values) => Array.isArray(values) && values.length > 0,
        )
    ) {
        return true;
    }
    if (defaultSort !== undefined && state.sort !== defaultSort) return true;
    return false;
}

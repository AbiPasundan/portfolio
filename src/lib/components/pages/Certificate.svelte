<script lang="ts">
    import Icon from "@iconify/svelte";
    import Badge from "../shared/Badge.svelte";
    import FilterableList from "../shared/filter/FilterableList.svelte";
    import {
        certificates,
        getCertificateCategoryLabel,
        type Certificate,
    } from "@/lib/data/certificates";
    import {
        getUniqueValues,
        textCollator,
        type FilterGroupConfig,
        type SortComparator,
        type SortOption,
    } from "@/lib/utils/filter";

    const filterGroups: FilterGroupConfig[] = [
        {
            key: "category",
            label: "Category",
            options: getUniqueValues(certificates, "category", {
                formatLabel: getCertificateCategoryLabel,
            }),
        },
        {
            key: "issuer",
            label: "Issuer",
            options: getUniqueValues(certificates, "issuer", {
                formatLabel: (val) => {
                    const match = certificates.find(
                        (c) => c.issuer.toLowerCase() === val,
                    );
                    return match?.issuer ?? val;
                },
            }),
        },
        {
            key: "year",
            label: "Year",
            options: getUniqueValues(certificates, "year").sort((a, b) =>
                textCollator.compare(b.value, a.value),
            ),
        },
    ];

    const sortOptions: SortOption[] = [
        { value: "newest", label: "Newest" },
        { value: "oldest", label: "Oldest" },
        { value: "name-asc", label: "Name A-Z" },
        { value: "name-desc", label: "Name Z-A" },
    ];

    const sorters: Record<string, SortComparator<Certificate>> = {
        newest: (a, b) => b.year - a.year || b.id - a.id,
        oldest: (a, b) => a.year - b.year || a.id - b.id,
        "name-asc": (a, b) => textCollator.compare(a.title, b.title),
        "name-desc": (a, b) => textCollator.compare(b.title, a.title),
    };
</script>

<FilterableList
    items={certificates}
    groups={filterGroups}
    {sortOptions}
    {sorters}
    searchFields={["title", "issuer", "skills"]}
    defaultSort="newest"
    itemLabel="certificate"
    searchPlaceholder="Search certificate or issuer..."
    searchLabel="Search certificate"
    sortLabel="Sort certificate"
    empty={{
        title: "No matching certificates found",
        description:
            "Try changing your search keywords or resetting the currently active filters.",
        icon: "tabler:certificate-off",
    }}
>
    {#snippet item(cert)}
        <article
            class="flex flex-col justify-between gap-4 rounded-3xl border border-border bg-muted p-6 transition-all duration-300 hover:shadow-lg hover:shadow-black/10"
        >
            <div class="flex flex-col gap-3">
                <div class="flex items-center justify-between gap-2">
                    <Badge variant="accent">
                        {getCertificateCategoryLabel(cert.category)}
                    </Badge>
                    <span class="text-xs font-medium text-content-muted">
                        {cert.dateLabel}
                    </span>
                </div>

                <div>
                    <h3 class="text-lg font-bold text-content leading-snug">
                        {cert.title}
                    </h3>
                    <p class="mt-1 flex items-center gap-1.5 text-sm text-content-secondary">
                        <Icon
                            icon="tabler:award"
                            width={16}
                            height={16}
                            aria-hidden="true"
                            class="shrink-0 text-accent-text"
                        />
                        <span>{cert.issuer}</span>
                    </p>
                </div>
            </div>

            {#if cert.skills.length > 0}
                <div class="flex flex-wrap gap-1.5 pt-2 border-t border-border/70">
                    {#each cert.skills as skill (skill)}
                        <Badge>{skill}</Badge>
                    {/each}
                </div>
            {/if}
        </article>
    {/snippet}
</FilterableList>

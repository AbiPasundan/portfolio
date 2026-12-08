<script lang="ts">
    import Icon from "@iconify/svelte";
    import Badge from "../shared/Badge.svelte";
    import FilterableList from "../shared/filter/FilterableList.svelte";
    import {
        getSkillCategoryLabel,
        getSkillLevelLabel,
        skillLevelRank,
        skills,
        type Skill,
    } from "@/lib/data/skills";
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
            options: getUniqueValues(skills, "category", {
                formatLabel: getSkillCategoryLabel,
            }),
        },
        {
            key: "level",
            label: "Level",
            options: getUniqueValues(skills, "level", {
                formatLabel: getSkillLevelLabel,
                sortBy: "none",
            }).sort(
                (a, b) =>
                    skillLevelRank[b.value as Skill["level"]] -
                    skillLevelRank[a.value as Skill["level"]],
            ),
        },
    ];

    const sortOptions: SortOption[] = [
        { value: "level-desc", label: "Highest Level" },
        { value: "name-asc", label: "Name A-Z" },
        { value: "name-desc", label: "Name Z-A" },
        { value: "category", label: "Category" },
    ];

    const sorters: Record<string, SortComparator<Skill>> = {
        "level-desc": (a, b) =>
            skillLevelRank[b.level] - skillLevelRank[a.level] ||
            textCollator.compare(a.name, b.name),
        "name-asc": (a, b) => textCollator.compare(a.name, b.name),
        "name-desc": (a, b) => textCollator.compare(b.name, a.name),
        category: (a, b) =>
            textCollator.compare(
                getSkillCategoryLabel(a.category),
                getSkillCategoryLabel(b.category),
            ) || textCollator.compare(a.name, b.name),
    };
</script>

<FilterableList
    items={skills}
    groups={filterGroups}
    {sortOptions}
    {sorters}
    searchFields={["name", "summary", "category"]}
    defaultSort="level-desc"
    itemLabel="skill"
    searchPlaceholder="Search skill..."
    searchLabel="Search skill"
    sortLabel="Sort skill"
    empty={{
        title: "No matching skills",
        description:
            "Try changing your search keywords or resetting the category and level filters.",
        icon: "tabler:search-off",
    }}
    gridClass="grid grid-cols-1 sm:grid-cols-2 gap-5"
>
    {#snippet item(skill)}
        <article
            class="flex flex-col justify-between gap-4 rounded-3xl border border-border bg-muted p-5 transition-all duration-300 hover:shadow-lg hover:shadow-black/10"
        >
            <div class="flex items-start gap-4">
                <div
                    class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border bg-card text-content"
                >
                    <Icon
                        icon={skill.icon}
                        width={24}
                        height={24}
                        aria-hidden="true"
                    />
                </div>
                <div class="min-w-0 flex-1">
                    <div
                        class="flex flex-wrap items-center justify-between gap-2"
                    >
                        <h3 class="text-base font-bold text-content">
                            {skill.name}
                        </h3>
                        <Badge variant="accent">
                            {getSkillLevelLabel(skill.level)}
                        </Badge>
                    </div>
                    <p class="mt-1 text-sm text-content-secondary">
                        {skill.summary}
                    </p>
                </div>
            </div>

            <div
                class="flex items-center justify-between border-t border-border/70 pt-3 text-xs text-content-muted"
            >
                <span>{getSkillCategoryLabel(skill.category)}</span>
            </div>
        </article>
    {/snippet}
</FilterableList>

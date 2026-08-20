<script lang="ts">
    import Card from "../shared/Card.svelte";
    import FilterableList from "../shared/filter/FilterableList.svelte";
    import {
        getProjectTypeLabel,
        getTechLabel,
        projects,
        type Project,
    } from "@/lib/data/projects";
    import {
        getUniqueValues,
        textCollator,
        type FilterGroupConfig,
        type SortComparator,
        type SortOption,
    } from "@/lib/utils/filter";

    type SortKey = "newest" | "oldest" | "name-asc" | "name-desc";

    const DEFAULT_SORT: SortKey = "newest";

    const filterGroups: FilterGroupConfig[] = [
        {
            key: "projectTypes",
            label: "Project Type",
            options: getUniqueValues(projects, "projectTypes", {
                formatLabel: getProjectTypeLabel,
            }),
        },
        {
            key: "techStack",
            label: "Tech Stack",
            options: getUniqueValues(projects, "techStack", {
                formatLabel: getTechLabel,
            }),
        },
    ];

    const sortOptions: (SortOption & { value: SortKey })[] = [
        { value: "newest", label: "Newest" },
        { value: "oldest", label: "Oldest" },
        { value: "name-asc", label: "Name A-Z" },
        { value: "name-desc", label: "Name Z-A" },
    ];

    const sorters: Record<SortKey, SortComparator<Project>> = {
        newest: (a, b) => b.id - a.id,
        oldest: (a, b) => a.id - b.id,
        "name-asc": (a, b) => textCollator.compare(a.title, b.title),
        "name-desc": (a, b) => textCollator.compare(b.title, a.title),
    };

    // Card shown first under the default "newest" sort; it is the mobile LCP element.
    const lcpProjectId = Math.max(...projects.map((p) => p.id));
</script>

<FilterableList
    items={projects}
    groups={filterGroups}
    {sortOptions}
    {sorters}
    searchFields={["title", "description"]}
    defaultSort={DEFAULT_SORT}
    itemLabel="project"
    searchPlaceholder="Search project..."
    searchLabel="Search project"
    sortLabel="Sort project"
    empty={{
        title: "No matching projects",
        description:
            "Try changing your search keywords or reducing the currently active filters.",
        icon: "tabler:folder-off",
    }}
    gridClass="grid grid-cols-1 md:grid-cols-2 gap-8"
>
    {#snippet item(project)}
        <Card
            title={project.title}
            description={project.description}
            link={project.link}
            img={project.img}
            badges={project.projectTypes.map(getProjectTypeLabel)}
            techStack={project.techStack}
            priority={project.id === lcpProjectId}
        />
    {/snippet}
</FilterableList>

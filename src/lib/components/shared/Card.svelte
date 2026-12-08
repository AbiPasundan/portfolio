<script lang="ts">
    import Icon from "@iconify/svelte";
    import Badge from "./Badge.svelte";
    import { getTechLabel } from "@/lib/data/projects";

    interface Props {
        title: string;
        description: string;
        link: string;
        img: string;
        badges?: string[];
        techStack?: string[];
        priority?: boolean;
    }

    let {
        title,
        description,
        link,
        img,
        badges = [],
        techStack = [],
        priority = false,
    }: Props = $props();
</script>

<article
    class="flex flex-col bg-muted border border-border rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-black/20 group"
>
    <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${title}`}
        class="relative block aspect-video overflow-hidden"
    >
        <img
            src={img}
            alt={title}
            width="800"
            height="450"
            loading={priority ? "eager" : "lazy"}
            fetchpriority={priority ? "high" : "auto"}
            decoding="async"
            class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
        />
        <div
            aria-hidden="true"
            class="absolute top-4 right-4 bg-card/80 backdrop-blur-xs p-2 rounded-full text-content opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
            <Icon icon="tabler:external-link" width={20} />
        </div>
    </a>

    <div class="p-6 flex flex-col grow">
        {#if badges.length > 0}
            <div class="flex flex-wrap gap-1.5 mb-2.5">
                {#each badges as badge (badge)}
                    <Badge>{badge}</Badge>
                {/each}
            </div>
        {/if}

        <h3 class="text-content text-xl font-bold mb-1">{title}</h3>
        <p class="text-content-secondary text-sm mb-6 grow">{description}</p>

        {#if techStack.length > 0}
            <div class="flex flex-wrap items-center gap-3 mt-auto">
                {#each techStack as tech}
                    <div
                        class="p-2 bg-card/70 rounded-full hover:bg-card transition-colors"
                        title={getTechLabel(tech)}
                        aria-label={getTechLabel(tech)}
                        role="img"
                    >
                        <Icon icon={tech} width={24} height={24} aria-hidden="true" />
                    </div>
                {/each}
            </div>
        {/if}
    </div>
</article>

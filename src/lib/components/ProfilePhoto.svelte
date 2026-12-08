<script lang="ts">
    import Modals from "./shared/Modals.svelte";

    interface Props {
        src: string;
        alt: string;
    }

    let { src, alt }: Props = $props();

    let open = $state(false);
</script>

<button
    type="button"
    aria-label="View profile photo"
    onclick={() => (open = true)}
    class="relative group cursor-zoom-in rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
>
    <div
        class="w-32 h-32 rounded-full border-4 border-accent p-1 overflow-hidden"
    >
        <img
            {src}
            {alt}
            width="512"
            height="512"
            fetchpriority="high"
            decoding="async"
            class="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500"
        />
    </div>
</button>

<Modals bind:showModal={open} ariaLabel={alt} closeLabel="Close">
    <img
        {src}
        {alt}
        width="512"
        height="512"
        loading="lazy"
        decoding="async"
        class="w-full aspect-square rounded-2xl object-cover"
    />
</Modals>

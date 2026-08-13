<script lang="ts">
    import Icon from "@iconify/svelte";
    import cv from "/CV-Muhamad-Wildan-Nursyamsi.pdf";
    import { theme } from "../theme.svelte";
    import Modals from "./shared/Modals.svelte";

    let showContactModal = $state(false);
    let submitted = $state(false);
    let formData = $state({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const inputClass =
        "min-h-12 w-full rounded-xl border border-border bg-page px-3.5 py-2.5 text-base text-content placeholder:text-content-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent user-invalid:border-red-500";

    function openContactModal() {
        submitted = false;
        showContactModal = true;
    }

    function handleSubmit(e: SubmitEvent) {
        e.preventDefault();
        submitted = true;
        formData = { name: "", email: "", subject: "", message: "" };
    }
</script>

<div class="flex flex-col items-center pt-12 pb-8 px-6 text-center">
    <button
        onclick={() => theme.toggle()}
        aria-label="Ganti tema"
        class="absolute right-6 top-6 rounded-full bg-muted p-2"
    >
        {theme.value === "dark" ? "☀️" : "🌙"}
    </button>
    <div class="relative group">
        <div
            class="w-32 h-32 rounded-full border-4 border-accent p-1 overflow-hidden"
        >
            <img
                src="https://wildan-nursyamsi.netlify.app/assets/masjid-mlnMq4_N.png"
                alt="Wildan Nursyamsi"
                class="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500"
            />
        </div>
    </div>

    <h1 class="mt-4 text-3xl font-bold tracking-tight">Wildan Nursyamsi</h1>
    <p class="text-content-secondary font-medium">Software Engineer</p>

    <!-- <HeroSocialMedia /> -->
    <div class="flex gap-4 mt-4 text-content-muted">
        <a
            href="https://github.com/AbiPasundan"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            class="hover:text-content transition-colors"
        >
            <Icon icon="mdi:github" width={26} />
        </a>
        <a
            href="https://daily.dev/wildannursyamsi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="daily.dev"
            class="hover:text-content transition-colors"
        >
            <Icon icon="simple-icons:dailydotdev" width={26} />
        </a>
        <a
            href="https://linkedin.com/in/muhamad-wildan-nursyamsi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            class="hover:text-content transition-colors"
        >
            <Icon icon="mdi:linkedin" width={26} />
        </a>
    </div>

    <div class="grid grid-cols-3 gap-8 mt-10 w-full max-w-lg">
        <div>
            <p class="text-xl font-bold">3</p>
            <p class="text-xs text-content-muted uppercase tracking-wider">
                Years of Code<br />experience
            </p>
        </div>
        <div>
            <p class="text-xl font-bold">10</p>
            <p class="text-xs text-content-muted uppercase tracking-wider">
                Completed<br />projects
            </p>
        </div>
        <div>
            <p class="text-xl font-bold">15+</p>
            <p class="text-xs text-content-muted uppercase tracking-wider">
                Tech Stack<br />Mastered
            </p>
        </div>
    </div>

    <div class="flex gap-4 mt-10">
        <a
            href={cv}
            download="CV - Muhamad Wildan Nursyamsi.pdf"
            class="flex items-center gap-2 bg-accent hover:bg-accent/90 text-on-accent font-bold py-4 px-8 rounded-2xl transition-all shadow-lg shadow-accent/20 active:scale-95"
        >
            Download CV <Icon icon="tabler:download" width={20} />
        </a>
        <button
            type="button"
            onclick={openContactModal}
            class="cursor-pointer bg-muted hover:bg-border/60 text-content font-semibold py-4 px-8 rounded-2xl transition-all active:scale-95 border border-border"
        >
            Contact me
        </button>
    </div>

    <Modals bind:showModal={showContactModal}>
        {#snippet header()}
            <h1 class="text-xl font-bold text-content">Contact Me</h1>
        {/snippet}

        {#if submitted}
            <div
                role="status"
                aria-live="polite"
                class="rounded-2xl border border-border bg-muted p-4 text-content"
            >
                <p class="font-semibold">Message sent!</p>
                <p class="mt-1 text-sm text-content-secondary">
                    Thank you for reaching out. I will get back to you soon.
                </p>
            </div>
        {:else}
            <form
                id="contact-form"
                method="POST"
                onsubmit={handleSubmit}
                class="flex flex-col gap-4"
            >
                <div class="flex flex-col gap-1.5">
                    <label
                        for="contact-name"
                        class="text-sm font-medium text-content"
                    >
                        Name <span class="text-accent-text" aria-hidden="true">
                            *
                        </span>
                    </label>
                    <!-- svelte-ignore a11y_autofocus -->
                    <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autocomplete="name"
                        enterkeyhint="next"
                        autofocus
                        required
                        bind:value={formData.name}
                        placeholder="Your name"
                        class={inputClass}
                    />
                </div>

                <div class="flex flex-col gap-1.5">
                    <label
                        for="contact-email"
                        class="text-sm font-medium text-content"
                    >
                        Email <span class="text-accent-text" aria-hidden="true">
                            *
                        </span>
                    </label>
                    <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autocomplete="email"
                        autocorrect="off"
                        autocapitalize="none"
                        spellcheck="false"
                        enterkeyhint="next"
                        required
                        bind:value={formData.email}
                        placeholder="you@example.com"
                        class={inputClass}
                    />
                </div>

                <div class="flex flex-col gap-1.5">
                    <label
                        for="contact-subject"
                        class="text-sm font-medium text-content"
                    >
                        Subject <span
                            class="text-accent-text"
                            aria-hidden="true"
                        >
                            *
                        </span>
                    </label>
                    <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        enterkeyhint="next"
                        required
                        bind:value={formData.subject}
                        placeholder="What is this about?"
                        class={inputClass}
                    />
                </div>

                <div class="flex flex-col gap-1.5">
                    <label
                        for="contact-message"
                        class="text-sm font-medium text-content"
                    >
                        Message <span
                            class="text-accent-text"
                            aria-hidden="true"
                        >
                            *
                        </span>
                    </label>
                    <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        bind:value={formData.message}
                        placeholder="Write your message..."
                        class={inputClass}></textarea>
                </div>
            </form>
        {/if}

        {#snippet footer()}
            {#if submitted}
                <button
                    type="button"
                    onclick={() => (submitted = false)}
                    class="min-h-12 cursor-pointer rounded-xl border border-border bg-muted px-4 py-2 text-sm font-semibold text-content transition-colors hover:bg-border/60"
                >
                    Send Another
                </button>
                <button
                    type="button"
                    onclick={() => (showContactModal = false)}
                    class="min-h-12 cursor-pointer rounded-xl bg-accent px-5 py-2 text-sm font-bold text-on-accent transition-colors hover:bg-accent/90"
                >
                    Close
                </button>
            {:else}
                <button
                    type="button"
                    onclick={() => (showContactModal = false)}
                    class="min-h-12 cursor-pointer rounded-xl border border-border bg-muted px-4 py-2 text-sm font-semibold text-content transition-colors hover:bg-border/60"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    form="contact-form"
                    class="min-h-12 cursor-pointer rounded-xl bg-accent px-5 py-2 text-sm font-bold text-on-accent transition-colors hover:bg-accent/90"
                >
                    Send Message
                </button>
            {/if}
        {/snippet}
    </Modals>
</div>

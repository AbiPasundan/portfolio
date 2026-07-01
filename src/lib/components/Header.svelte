<script lang="ts">
    import github from "../../assets/icons/github.svg";
    import dailydev from "../../assets/icons/dailydev.svg";
    import linkedin from "../../assets/icons/linkedin.svg";
    import download from "../../assets/icons/download.svg";
    import cv from "/CV-Muhamad-Wildan-Nursyamsi.pdf";
    import { theme } from "../theme.svelte";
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
            class="w-32 h-32 rounded-full border-4 border-yellow-400 p-1 overflow-hidden"
        >
            <img
                src="https://wildan-nursyamsi.netlify.app/assets/masjid-mlnMq4_N.png"
                alt="Wildan Nursyamsi"
                class="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500"
            />
        </div>
    </div>

    <h1 class="mt-4 text-3xl font-bold tracking-tight">Wildan Nursyamsi</h1>
    <p class="text-slate-500 dark:text-slate-400 font-medium">
        Software Engineer
    </p>

    <!-- <HeroSocialMedia /> -->
    <div class="flex gap-4 mt-4 text-slate-400">
        <a href="https://github.com/AbiPasundan" target="_blank">
            <img
                src={github}
                class="hover:text-black dark:hover:text-white cursor-pointer"
                alt="test"
                width="26"
            />
        </a>
        <a href="https://daily.dev/wildannursyamsi" target="_blank">
            <img
                src={dailydev}
                class="hover:text-black dark:hover:text-white cursor-pointer"
                alt="test"
                width="26"
            />
        </a>
        <a
            href="https://linkedin.com/in/muhamad-wildan-nursyamsi"
            target="_blank"
        >
            <img
                src={linkedin}
                class="hover:text-black dark:hover:text-white cursor-pointer"
                alt="test"
                width="26"
            />
        </a>
    </div>

    <div class="grid grid-cols-3 gap-8 mt-10 w-full max-w-lg">
        <div>
            <p class="text-xl font-bold">3</p>
            <p class="text-xs text-slate-500 uppercase tracking-wider">
                Years of Code<br />experience
            </p>
        </div>
        <div>
            <p class="text-xl font-bold">10</p>
            <p class="text-xs text-slate-500 uppercase tracking-wider">
                Completed<br />projects
            </p>
        </div>
        <div>
            <p class="text-xl font-bold">15+</p>
            <p class="text-xs text-slate-500 uppercase tracking-wider">
                Tech Stack<br />Mastered
            </p>
        </div>
    </div>

    <div class="flex gap-4 mt-10">
        <a
            href={cv}
            download="CV - Muhamad Wildan Nursyamsi.pdf"
            class="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold py-4 px-8 rounded-2xl transition-all shadow-lg shadow-yellow-400/20 active:scale-95"
        >
            Download CV <img src={download} alt="download" />
        </a>
        <span
            class="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold py-4 px-8 rounded-2xl transition-all active:scale-95 border border-transparent dark:border-slate-700"
        >
            Contact me
        </span>
    </div>
</div>

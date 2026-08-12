<script lang="ts">
    import Card from "../shared/Card.svelte";

    import jokesImg from "@/assets/img/project/jokes2bapak.png";
    import masjidImg from "@/assets/img/project/masjid.png";
    import aiSalesImg from "@/assets/img/project/ai-sales.png";
    import hifzhiImg from "@/assets/img/project/hifzhi.png";
    import portfolioImg from "@/assets/img/project/portfolio.png";
    import coffeeShopImg from "@/assets/img/project/coffeeshop.png";
    import sortlinkImg from "@/assets/img/project/sortlink.png";

    interface Project {
        id: number;
        title: string;
        description: string;
        link: string;
        img: string;
        // Iconify icon names, e.g. "simple-icons:react"
        techStack: string[];
    }

    const projects: Project[] = [
        {
            id: 7,
            title: "Jokes2Bapak",
            description:
                "Fun Project untuk membagikan lelucon khas bapak-bapak secara acak.",
            link: "https://github.com/AbiPasundan/jokesbapak2",
            img: jokesImg,
            techStack: [
                "simple-icons:react",
                "simple-icons:typescript",
                "simple-icons:netlify",
                "simple-icons:mui",
            ],
        },
        {
            id: 6,
            title: "Masjid Website",
            description:
                "Community Project untuk keperluan informasi dan kegiatan Masjid Jami As-Sunnah.",
            link: "https://github.com/AbiPasundan/Jamiassunnah",
            img: masjidImg,
            techStack: [
                "simple-icons:tailwindcss",
                "tabler:brand-threejs",
                "simple-icons:javascript",
            ],
        },
        {
            id: 5,
            title: "AI Sales Page Generator",
            description:
                "Aplikasi cerdas untuk membuat halaman penjualan secara otomatis menggunakan AI.",
            link: "https://github.com/AbiPasundan/ai-sales-page-generator",
            img: aiSalesImg,
            techStack: [
                "simple-icons:react",
                "simple-icons:tailwindcss",
                "simple-icons:laravel",
                "simple-icons:typescript",
            ],
        },
        {
            id: 4,
            title: "Hifzhi",
            description: "Hifzhi - A Web Application for Quran Memorization",
            link: "https://github.com/rezafauzan/hifzhi",
            img: hifzhiImg,
            techStack: [
                "simple-icons:react",
                "simple-icons:javascript",
                "tabler:brand-golang",
                "simple-icons:postgresql",
                "simple-icons:tailwindcss",
            ],
        },
        {
            id: 3,
            title: "Portfolio Website",
            description:
                "Website portofolio pribadi untuk memamerkan proyek dan pengalaman.",
            link: "https://github.com/AbiPasundan/portfolio",
            img: portfolioImg,
            techStack: [
                "simple-icons:react",
                "simple-icons:tailwindcss",
                "simple-icons:javascript",
                "simple-icons:nginx",
            ],
        },
        {
            id: 2,
            title: "Coffee Shop",
            description:
                "Tampilan antarmuka interaktif untuk website pemesanan kedai kopi.",
            link: "https://github.com/AbiPasundan/koda-b6-react",
            img: coffeeShopImg,
            techStack: [
                "tabler:brand-golang",
                "simple-icons:netlify",
                "simple-icons:tailwindcss",
                "simple-icons:react",
                "simple-icons:nginx",
                "simple-icons:postgresql",
            ],
        },
        {
            id: 1,
            title: "Sortlink",
            description: "Layanan pemendek URL yang cepat dan mudah digunakan.",
            link: "https://github.com/AbiPasundan/sortlink",
            img: sortlinkImg,
            techStack: [
                "tabler:brand-golang",
                "simple-icons:tailwindcss",
                "simple-icons:react",
                "simple-icons:netlify",
                "simple-icons:postgresql",
            ],
        },
    ];
</script>

<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
    {#each projects as project (project.id)}
        <Card
            title={project.title}
            description={project.description}
            link={project.link}
            img={project.img}
            techStack={project.techStack}
        />
    {/each}
</div>

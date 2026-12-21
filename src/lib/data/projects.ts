import jokesImg from "@/assets/img/project/jokes2bapak.webp";
import masjidImg from "@/assets/img/project/masjid.webp";
import aiSalesImg from "@/assets/img/project/ai-sales.webp";
import hifzhiImg from "@/assets/img/project/hifzhi.webp";
import portfolioImg from "@/assets/img/project/portfolio.webp";
import coffeeShopImg from "@/assets/img/project/coffeeshop.webp";
import sortlinkImg from "@/assets/img/project/sortlink.webp";
import tikitiki from "@/assets/img/project/tikitiki.webp";
import last30days from "@/assets/img/project/last30days.webp";
import jobFinder from "@/assets/img/project/job-finder.webp";

export interface Project {
    id: number;
    title: string;
    description: string;
    link: string;
    img: string;
    projectTypes: string[];
    /** Iconify icon ids, e.g. "simple-icons:react" */
    techStack: string[];
}

export const projectTypeLabelMap: Record<string, string> = {
    web: "Web",
    api: "API",
    "open-source": "Open Source",
};

export const techLabelMap: Record<string, string> = {
    "simple-icons:react": "React",
    "simple-icons:typescript": "TypeScript",
    "simple-icons:netlify": "Netlify",
    "simple-icons:mui": "MUI",
    "simple-icons:tailwindcss": "Tailwind CSS",
    "tabler:brand-threejs": "Three.js",
    "simple-icons:javascript": "JavaScript",
    "simple-icons:laravel": "Laravel",
    "tabler:brand-golang": "Go",
    "simple-icons:postgresql": "PostgreSQL",
    "simple-icons:nginx": "Nginx",
    "simple-icons:markdown": "markdown",
    "simple-icons:claude": "claude",
};

function toTitleCase(raw: string): string {
    return raw
        .split(/[-_\s]+/)
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

export function getProjectTypeLabel(type: string): string {
    const normalized = type.trim().toLowerCase();
    return projectTypeLabelMap[normalized] ?? toTitleCase(normalized);
}

export function getTechLabel(iconId: string): string {
    if (techLabelMap[iconId]) {
        return techLabelMap[iconId];
    }
    const rawName = iconId.split(":").pop() ?? iconId;
    const stripped = rawName.replace(/^brand-/, "");
    return toTitleCase(stripped);
}

export const projects: Project[] = [
    {
        id: 10,
        title: "job-finder",
        description:
            "Web app for colleting job post",
        link: "https://github.com/AbiPasundan/job-finder",
        img: jobFinder,
        projectTypes: ["open source", "cli"],
        techStack: [
            "simple-icons:claude",
            "simple-icons:svelte",
            "simple-icons:tailwindcss",
            "simple-icons:typescript",
        ],
    },
    {
        id: 9,
        title: "tikitiki",
        description:
            "TUI app for typing test",
        link: "https://github.com/AbiPasundan/tikitiki",
        img: tikitiki,
        projectTypes: ["open source", "cli"],
        techStack: [
            "simple-icons:go",
        ],
    },
    {
        id: 8,
        title: "Last 30 Days Skill",
        description:
            "Contribute to Documentation create README for Indonesian version",
        link: "github.com/mvanhorn/last30days-skill",
        img: last30days,
        projectTypes: ["open source"],
        techStack: [
            "simple-icons:markdown",
        ],
    },
    {
        id: 7,
        title: "Jokes2Bapak",
        description:
            "Fun Project untuk membagikan lelucon khas bapak-bapak secara acak.",
        link: "https://github.com/AbiPasundan/jokesbapak2",
        img: jokesImg,
        projectTypes: ["web", "api"],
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
        projectTypes: ["web"],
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
        projectTypes: ["web"],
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
        projectTypes: ["open-source", "web"],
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
        projectTypes: ["web"],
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
        projectTypes: ["web", "api"],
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
        projectTypes: ["web"],
        techStack: [
            "tabler:brand-golang",
            "simple-icons:tailwindcss",
            "simple-icons:react",
            "simple-icons:netlify",
            "simple-icons:postgresql",
        ],
    },
];

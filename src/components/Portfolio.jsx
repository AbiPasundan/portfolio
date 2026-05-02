import { SiMui } from "react-icons/si"; 
import React from 'react'
import PortfolioProjects from '@/components/utils/PortfolioProjects'

import { SiSupabase, SiPostgresql, SiReact, SiTailwindcss, SiNetlify, SiLaravel, SiNginx, SiTypescript, SiJavascript, SiRailway, SiHtml5 } from 'react-icons/si'
import { TbBrandGolang, TbBrandThreejs } from "react-icons/tb";

// Import gambar
import portfolio from "@/assets/img/project/portfolio.png"
import coffeeShop from "@/assets/img/project/coffeeshop.png"
import sortlink from "@/assets/img/project/sortlink.png"
import aisales from "@/assets/img/project/ai-sales.png"
import masjid from "@/assets/img/project/masjid.png"
import jokes from "@/assets/img/project/jokes2bapak.png"
import hifzhi from "@/assets/img/project/hifzhi.png"

const projects = [
    {
        id: 7,
        title: "Jokes2Bapak",
        description: "Fun Project untuk membagikan lelucon khas bapak-bapak secara acak.",
        link: "https://github.com/AbiPasundan/jokesbapak2",
        img: jokes,
        techStack: [SiReact, SiTypescript, SiNetlify, SiMui]
    },
    {
        id: 6,
        title: "Masjid Website",
        description: "Community Project untuk keperluan informasi dan kegiatan Masjid Jami As-Sunnah.",
        link: "https://github.com/AbiPasundan/Jamiassunnah",
        img: masjid,
        techStack: [SiTailwindcss, TbBrandThreejs, SiJavascript]
    },
    {
        id: 5,
        title: "AI Sales Page Generator",
        description: "Aplikasi cerdas untuk membuat halaman penjualan secara otomatis menggunakan AI.",
        link: "https://github.com/AbiPasundan/ai-sales-page-generator",
        img: aisales,
        techStack: [SiReact, SiTailwindcss, SiLaravel, SiTypescript, SiRailway, SiSupabase]
    },
    {
        id: 4,
        title: "Hifzhi",
        description: "Hifzhi - A Web Application for Quran Memorization",
        link: "https://github.com/rezafauzan/hifzhi",
        img: hifzhi,
        techStack: [SiReact, SiSupabase, SiJavascript, TbBrandGolang, SiPostgresql, SiTailwindcss]
    },
    {
        id: 3,
        title: "Portfolio Website",
        description: "Website portofolio pribadi untuk memamerkan proyek dan pengalaman.",
        link: "https://github.com/AbiPasundan/portfolio",
        img: portfolio,
        techStack: [SiReact, SiTailwindcss, SiJavascript, SiNginx]
    },
    {
        id: 2,
        title: "Coffee Shop",
        description: "Tampilan antarmuka interaktif untuk website pemesanan kedai kopi.",
        link: "https://github.com/AbiPasundan/koda-b6-react",
        img: coffeeShop,
        techStack: [TbBrandGolang, SiNetlify, SiTailwindcss, SiReact, SiHtml5, SiNginx, SiPostgresql]
    },
    {
        id: 1,
        title: "Sortlink",
        description: "Layanan pemendek URL yang cepat dan mudah digunakan.",
        link: "https://github.com/AbiPasundan/sortlink",
        img: sortlink,
        techStack: [TbBrandGolang, SiTailwindcss, SiReact, SiNetlify, SiPostgresql]
    },
];

function Portfolio() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project) => (
                <PortfolioProjects key={project.id} project={project} />
            ))}
        </div>
    )
}

export default Portfolio
export type CertificateCategory = "course" | "bootcamp";

export interface Certificate {
    id: number;
    title: string;
    issuer: string;
    year: number;
    dateLabel: string;
    category: CertificateCategory;
    skills: string[];
    credentialUrl?: string;
}

export const certificateCategoryLabelMap: Record<string, string> = {
    course: "Course",
    bootcamp: "Bootcamp",
};

export function getCertificateCategoryLabel(category: string): string {
    return certificateCategoryLabelMap[category.trim().toLowerCase()] ?? category;
}

export const certificates: Certificate[] = [
    {
        id: 6,
        title: "Menguasai PostgreSQL",
        issuer: "KODE by Hacktiv8",
        year: 2026,
        dateLabel: "April 2026",
        category: "course",
        skills: ["PostgreSQL", "SQL", "Database"],
    },
    {
        id: 5,
        title: "Fullstack Web Developer",
        issuer: "Koda Tech Academy",
        year: 2026,
        dateLabel: "Dec 2025 - Mar 2026",
        category: "bootcamp",
        skills: ["React", "Golang", "PostgreSQL", "Docker"],
    },
    {
        id: 4,
        title: "Perkenalan JavaScript Modern",
        issuer: "KODE by Hacktiv8",
        year: 2024,
        dateLabel: "July 2024",
        category: "course",
        skills: ["JavaScript", "ES6+"],
    },
    {
        id: 3,
        title: "Sertifikat Kelas Algoritma dan Pemrograman Dasar",
        issuer: "Codepolitan",
        year: 2024,
        dateLabel: "July 2024",
        category: "course",
        skills: ["Algoritma", "Pemrograman Dasar"],
    },
    {
        id: 2,
        title: "Dasar Pemrograman Web",
        issuer: "Dicoding Academy",
        year: 2023,
        dateLabel: "July 2023",
        category: "course",
        skills: ["HTML", "CSS", "Web"],
    },
    {
        id: 1,
        title: "Dasar Pemrograman JavaScript",
        issuer: "Dicoding Academy",
        year: 2023,
        dateLabel: "June 2023",
        category: "course",
        skills: ["JavaScript"],
    },
];

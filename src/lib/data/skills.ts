export type SkillCategory =
    | "frontend"
    | "backend"
    | "database"
    | "devops"
    | "testing";

export type SkillLevel = "advanced" | "intermediate" | "beginner";

export interface Skill {
    id: number;
    name: string;
    category: SkillCategory;
    level: SkillLevel;
    icon: string;
    summary: string;
}

export const skillCategoryLabelMap: Record<string, string> = {
    frontend: "Frontend",
    backend: "Backend",
    database: "Database",
    devops: "DevOps & Cloud",
    testing: "Testing & Tools",
};

export const skillLevelLabelMap: Record<string, string> = {
    advanced: "Advanced",
    intermediate: "Intermediate",
    beginner: "Beginner",
};

export const skillLevelRank: Record<SkillLevel, number> = {
    advanced: 3,
    intermediate: 2,
    beginner: 1,
};

export function getSkillCategoryLabel(category: string): string {
    return skillCategoryLabelMap[category.trim().toLowerCase()] ?? category;
}

export function getSkillLevelLabel(level: string): string {
    return skillLevelLabelMap[level.trim().toLowerCase()] ?? level;
}

export const skills: Skill[] = [
    {
        id: 1,
        name: "React",
        category: "frontend",
        level: "advanced",
        icon: "simple-icons:react",
        summary: "SPA, PWA, TanStack Query, Redux Toolkit, & React Router.",
    },
    {
        id: 2,
        name: "TypeScript",
        category: "frontend",
        level: "advanced",
        icon: "simple-icons:typescript",
        summary: "Type-safe frontend architecture & reusable UI components.",
    },
    {
        id: 3,
        name: "JavaScript (ES6+)",
        category: "frontend",
        level: "advanced",
        icon: "simple-icons:javascript",
        summary: "Modern DOM manipulation, async workflows, & Web APIs.",
    },
    {
        id: 4,
        name: "Tailwind CSS",
        category: "frontend",
        level: "advanced",
        icon: "simple-icons:tailwindcss",
        summary: "Responsive design systems, theme tokens, & utility styling.",
    },
    {
        id: 5,
        name: "Svelte",
        category: "frontend",
        level: "intermediate",
        icon: "simple-icons:svelte",
        summary: "Svelte 5 runes ($state, $derived, $props) & component design.",
    },
    {
        id: 6,
        name: "Go (Gin / Fiber)",
        category: "backend",
        level: "advanced",
        icon: "tabler:brand-golang",
        summary: "RESTful API, Clean Architecture, JWT auth, & unit testing.",
    },
    {
        id: 7,
        name: "PHP (Laravel / CodeIgniter)",
        category: "backend",
        level: "intermediate",
        icon: "simple-icons:laravel",
        summary: "MVC web apps, REST controllers, & query builder workflows.",
    },
    {
        id: 8,
        name: "PostgreSQL",
        category: "database",
        level: "advanced",
        icon: "simple-icons:postgresql",
        summary: "Relational modeling, complex JOINs, indexing, & ACID transactions.",
    },
    {
        id: 9,
        name: "MySQL",
        category: "database",
        level: "intermediate",
        icon: "simple-icons:mysql",
        summary: "Schema design, migrations, & transactional order workflows.",
    },
    {
        id: 10,
        name: "Redis",
        category: "database",
        level: "intermediate",
        icon: "simple-icons:redis",
        summary: "Caching, session storage, & high-speed data lookup.",
    },
    {
        id: 11,
        name: "Docker & Compose",
        category: "devops",
        level: "intermediate",
        icon: "simple-icons:docker",
        summary: "Containerized services & multi-container VPS orchestration.",
    },
    {
        id: 12,
        name: "Nginx",
        category: "devops",
        level: "intermediate",
        icon: "simple-icons:nginx",
        summary: "Reverse proxy, static hosting, & production web serving.",
    },
    {
        id: 13,
        name: "GitHub Actions",
        category: "devops",
        level: "intermediate",
        icon: "simple-icons:githubactions",
        summary: "Automated CI/CD build, test, & deployment pipelines.",
    },
    {
        id: 14,
        name: "Kubernetes",
        category: "devops",
        level: "beginner",
        icon: "simple-icons:kubernetes",
        summary: "Basic workload concepts: Pods, Deployments, & Services.",
    },
    {
        id: 15,
        name: "Prometheus & Grafana",
        category: "devops",
        level: "beginner",
        icon: "simple-icons:grafana",
        summary: "Metrics collection, dashboard visualization, & alerting.",
    },
    {
        id: 16,
        name: "Jest & Postman",
        category: "testing",
        level: "intermediate",
        icon: "simple-icons:jest",
        summary: "Unit/integration testing & API endpoint verification.",
    },
];

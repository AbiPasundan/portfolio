# Portfolio Website

<div align="center">

![Svelte](https://img.shields.io/badge/Svelte_5-FF3E00?style=for-the-badge&logo=svelte&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=0F172A) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

</div>

Personal portfolio website built with **Svelte 5**, **TypeScript**, **Tailwind CSS v4**, and **Vite**. Designed as a clean, responsive single-page application showcasing projects, technical skills, and certificates with interactive search, filtering, sorting, and light/dark mode.

**Live Demo:** [wildan-nursyamsi.netlify.app](https://wildan-nursyamsi.netlify.app)

---

## Features

- **Tabbed Showcase:** Switch seamlessly between **Portfolio**, **Skills**, and **Certificate** views.
- **Search, Filter & Sort:** Real-time keyword search, multi-select category/tag filters, and locale-aware sorting powered by a shared generic `FilterableList` component and `src/lib/utils/filter.ts`.
- **Light / Dark Theme:** Persistent theme toggle in the header (`src/lib/theme.svelte.ts`).
- **Profile & Contact:** Hero header with social links (GitHub, daily.dev, LinkedIn), downloadable CV (`public/CV-Muhamad-Wildan-Nursyamsi.pdf`), and an interactive contact modal.
- **Responsive & Accessible:** Mobile-first layout, keyboard focus indicators, and ARIA attributes for filter controls and modals.

---

## Tech Stack

- **Framework:** Svelte 5 (Runes & Snippets)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** `@iconify/svelte`
- **Build Tool:** Vite

---

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

```bash
git clone https://github.com/AbiPasundan/portfolio
cd portfolio
npm install
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local development server |
| `npm run check` | Run `svelte-check` and TypeScript type checking |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Project Structure

```text
├── public/
│   └── CV-Muhamad-Wildan-Nursyamsi.pdf
├── src/
│   ├── assets/                     # Hero and project preview images
│   ├── lib/
│   │   ├── components/
│   │   │   ├── pages/              # Tab views (Portfolio, Skills, Certificate)
│   │   │   ├── shared/             # Reusable UI (Badge, Card, Modals, Tabs)
│   │   │   │   └── filter/         # FilterableList, FilterToolbar, EmptyFilterState
│   │   │   ├── Footer.svelte
│   │   │   └── Header.svelte
│   │   ├── data/                   # Typed datasets (projects, skills, certificates)
│   │   ├── utils/
│   │   │   └── filter.ts           # Search, filter, sort, and collator utilities
│   │   ├── tabState.svelte.ts      # Active tab state
│   │   └── theme.svelte.ts         # Light/dark theme state
│   ├── App.svelte
│   ├── app.css
│   └── main.ts
├── index.html
├── package.json
├── svelte.config.js
└── vite.config.ts
```

---

## Customization

- **Projects, Skills, Certificates:** Update the typed data arrays in `src/lib/data/projects.ts`, `src/lib/data/skills.ts`, and `src/lib/data/certificates.ts`.
- **Profile, Social Links & Contact:** Edit `src/lib/components/Header.svelte` and `src/lib/components/Footer.svelte`.
- **Resume / CV:** Replace `public/CV-Muhamad-Wildan-Nursyamsi.pdf` and update the import path in `src/lib/components/Header.svelte` if renamed.
- **Theme Tokens:** Adjust colors and CSS variables in `src/app.css`.

---

## Design Reference

UI design inspired by Figma Community:
[Simply Portfolio Design (Community)](https://www.figma.com/design/MPkN5B7VSKV1nTxq2YvYmA/simply-portfolio-desing--Community-?node-id=0-1&p=f&t=nt1Wxu6tiC2ZWG9e-0)

---

## Deployment

Build the static output with `npm run build` and deploy the `dist/` directory to any static hosting provider such as **Netlify**, **Vercel**, **Cloudflare Pages**, or **GitHub Pages**.

---

## License

This project is licensed under the MIT License.

---

## Author

**Muhamad Wildan Nursyamsi**

- GitHub: [github.com/AbiPasundan](https://github.com/AbiPasundan)
- LinkedIn: [linkedin.com/in/muhamad-wildan-nursyamsi](https://linkedin.com/in/muhamad-wildan-nursyamsi)
- Portfolio: [wildan-nursyamsi.netlify.app](https://wildan-nursyamsi.netlify.app)

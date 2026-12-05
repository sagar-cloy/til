# Sagar — Personal Developer Portfolio

A modern, dark-themed, responsive personal portfolio website for **Sagar** (`SRN: R25EA196`), a second-year B.Tech Computer Science Engineering (AI & ML) student at **REVA University**, Bengaluru.

## Overview

- **Hero**: Split-screen introduction featuring primary links to projects and a downloadable placeholder PDF resume.
- **About Me**: Background summary, student SRN (`R25EA196`), REVA University details, and studio portrait placeholder.
- **Education**: B.Tech Computer Science Engineering (AI & ML) standing and core academic coursework.
- **Technical Skills**: Progress-free skill cards for `C`, `C++`, `Java`, `Python`, `HTML`, and `CSS`.
- **Projects**: Filterable showcase with interactive case-study modals and GitHub repository links for:
  - **AttendEase** – Smart Student Attendance Management System
  - **Dandiya Festival Online Ticket Booking System**
  - **MyFirstGitProject** – Personal Introduction Website
- **Resume**: One-click generated placeholder PDF download (`Sagar_R25EA196_Resume_Placeholder.pdf`) plus an inline document preview modal.
- **Contact**: Email address with copy-to-clipboard button, GitHub & LinkedIn links, and a validated contact message form.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** for fast development and production bundling
- **Tailwind CSS v4** for styling and responsive layout
- **Lucide React** for clean UI affordance icons
- **CSS & IntersectionObserver** for GPU-composited, reduced-motion-aware scroll reveals

## Project Structure

```text
├── index.html                    # Entry HTML with SEO metadata & JSON-LD
├── metadata.json                 # App metadata
├── package.json                  # Scripts and dependencies
├── README.md                     # Setup and customization guide
└── src/
    ├── App.tsx                   # Root layout, scroll-spy, and modal state
    ├── main.tsx                  # React entry point
    ├── index.css                 # Tailwind v4 theme tokens & utilities
    ├── assets/images/            # Portfolio visual assets
    ├── data/
    │   └── portfolio.ts          # Single source of truth for profile, skills & projects
    ├── utils/
    │   ├── contactValidation.ts  # Pure contact form validation
    │   ├── portfolioFilters.ts   # Pure project filtering logic
    │   ├── resumePdf.ts          # Standards-compliant PDF 1.4 placeholder generator
    │   └── portfolio.test.ts     # Node built-in unit tests (node:test)
    └── components/
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── SectionMarquee.tsx
        ├── About.tsx
        ├── Education.tsx
        ├── Skills.tsx
        ├── Projects.tsx
        ├── ProjectModal.tsx
        ├── ResumeSection.tsx
        ├── ResumeModal.tsx
        ├── Contact.tsx
        ├── Footer.tsx
        ├── Reveal.tsx
        └── SafeImage.tsx
```

## Getting Started

### Prerequisites

- **Node.js** `18+` (or `20+` recommended)
- **npm** `9+`

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/sagar-r25ea196/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the development server (runs at http://localhost:3000)
npm run dev
```

### Build & Checks

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Run TypeScript / lint checks
npm run lint

# Run unit tests
npx tsx --test src/utils/portfolio.test.ts
```

## Customization Guide

1. **Profile, Links & Projects**: Edit `src/data/portfolio.ts` to update your email address, GitHub profile URL, LinkedIn profile URL, project repository links, or bio copy.
2. **Profile Photo**: Replace the image referenced by `PROFILE.portraitUrl` in `src/data/portfolio.ts` with your own portrait stored in `src/assets/images/` or `public/`.
3. **Final Resume PDF**: Add your real PDF file at `public/Sagar_Resume.pdf` and update the download handler in `src/utils/resumePdf.ts` to point to `/Sagar_Resume.pdf` when you are ready to replace the generated placeholder PDF.

## Accessibility & SEO

- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and skip-to-content link.
- Keyboard-navigable modals (`Escape` to dismiss) and visible focus rings.
- Respects `prefers-reduced-motion` across transitions and the marquee divider.
- Includes Open Graph tags, Twitter card metadata, and `Person` Schema.org JSON-LD.

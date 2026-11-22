# Changelog

All notable changes to this project are documented here.

## [Unreleased]

### Added

- Vite, React, JavaScript, and Tailwind CSS v4 project with ESLint and Prettier
- Design tokens for the strata palette, light and dark themes, and typography
- Layout with sticky header, mobile navigation, footer, skip link, back-to-top button, error boundary, and loading state
- Content files for profile, experience, skills, projects, and education
- Homepage with the strata hero, summary, featured projects, experience and education previews, and a contact call to action
- About, Experience, Skills, Projects, project case-study, Education, Résumé, Contact, and 404 pages
- Project filtering by stack layer and text search; skill filtering by category
- Contact form with validation, a spam honeypot, loading and error states, and Formspree delivery
- Route-level code splitting, per-page titles and descriptions, static Open Graph tags, and SPA rewrites for Vercel
- White, terminal-inspired theme with an engineering-grid backdrop (dark mode stays available from the toggle)
- Technology logos on the Skills page and homepage, and company tiles on the Experience page and homepage, all with a springy pop-up on hover and auto-scrolling rows that pause on hover
- Animated career chart on the homepage and Experience page: one rising bar per role, with a figure that walks across each bar, steps up to the next, and waves on the current role (with a Replay link and a static reduced-motion version)
- Homepage "Projects" section now shows all six projects in a grid, featured projects first

### Changed

- Company tiles replaced by the career chart; company logos fall back to a monogram when the image file is missing
- One sans-serif font (Schibsted Grotesk) for all text; Newsreader removed
- Skills: removed Selenium and Snowflake; added Angular, Hibernate/JPA, and Vitest
- Development-only approval notes for unverified content (see `docs/CONTENT_TODO.md`)

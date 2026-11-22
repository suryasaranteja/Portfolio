# Surya Saran Teja — Portfolio

Personal portfolio of a software developer and Java full-stack developer, built with React, JavaScript, and Tailwind CSS. The site presents projects, experience, and skills through a single design idea: **the stack, cross-sectioned**.

**Live site:** [your-domain-or-vercel-url](https://your-domain-or-vercel-url)

![Portfolio screenshot](./docs/screenshot-home.png)

---

## About the design

Most portfolios say "full-stack" in a headline. This one shows it.

The signature element is a layered diagram with four horizontal bands — **Interface, API, Data, and Cloud** — styled like geological strata.

- **Hero:** on page load, a single request pulse travels down through the layers and returns `200 OK`.
- **Projects:** every project carries a small strata bar showing which layers it touched, and the project list can be filtered by layer.
- **Case studies:** each project page shows the layers it touched alongside its stack, features, and architecture.

### Design tokens

| Token | Hex | Role |
|---|---|---|
| Ink | `#0B1324` | Text |
| White | `#FFFFFF` | Page background (default theme) |
| Interface | `#7FA7D9` | Top stratum |
| API | `#4F7CAC` | Second stratum |
| Data | `#2E5A88` | Third stratum |
| Cloud | `#1B3A5C` | Bottom stratum |
| Signal | `#F2B134` | Request pulse, active navigation, focus rings |

**Typography:** Schibsted Grotesk for all text, plus monospace for the terminal-style details: the `whoami` prompt, page paths, and section labels.

**Scrolling rows:** technology logos (homepage and Skills page) scroll sideways, pause on hover, and each tile pops up with a slight springy lift on hover or keyboard focus. With reduced motion turned on, the rows stop and can be scrolled by hand.

**Career chart:** on the homepage and Experience page, each role is a bar that rises from the first internship (left) to the current role (right), with the company logo on top. When the chart scrolls into view, a small figure walks across each bar, steps up onto the next one, and ends waving on the current role; a Replay link runs it again. Bars lift on hover or keyboard focus. Company logos are files in `public/images/companies`; a monogram shows if a file is missing. With reduced motion turned on, the figure simply stands on the latest bar.

### UX principles

1. **The 30-second test.** Name, role, contact actions, and the strongest project are visible within one scroll on a laptop.
2. **Two paths.** Recruiters get a résumé link that is always in the header; engineers get detailed case studies.
3. **One motion moment.** The hero pulse runs once on load, and all motion respects `prefers-reduced-motion`.
4. **Honest content.** Only verified facts are published; unconfirmed content is flagged during development and hidden in production.
5. **Accessible by default.** Responsive layouts, a skip link, visible keyboard focus, labeled form fields, and WCAG AA contrast in both themes.

---

## Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About me |
| `/experience` | Professional experience timeline |
| `/skills` | Skills, filterable by category |
| `/projects` | Projects, filterable by stack layer and searchable |
| `/projects/:slug` | Project case study |
| `/education` | Education |
| `/resume` | Résumé preview and download |
| `/contact` | Contact form |

---

## Tech stack

| Area | Tools |
|---|---|
| Framework | React 19, JavaScript (ES modules, JSX), Vite |
| Styling | Tailwind CSS v4 with CSS-variable design tokens |
| Routing | React Router, with lazy-loaded pages |
| Icons | react-icons (technology logos on the skills sections) |
| Forms | Formspree |
| Tooling | ESLint, Prettier (with Tailwind plugin) |
| Hosting | Vercel |

---

## Project structure

```
src/
├── components/
│   ├── layout/     # Header, Footer, Layout, ThemeToggle, BackToTop, ScrollToTop
│   ├── sections/   # StrataDiagram, ProjectCard, ExperienceTimeline, ContactCta
│   └── ui/         # Icons, PageHeader, SectionHeading, StrataBar, Avatar, ErrorBoundary
├── data/           # Typed content: profile, experience, skills, projects, education
├── hooks/          # useTheme, usePageMeta
├── lib/            # Contact form validation and delivery
├── pages/          # One component per route
├── styles/         # Tailwind import and design tokens
├── App.jsx
└── main.jsx
public/
├── resume/         # Résumé PDF
├── images/         # Profile photo
├── favicon.svg
└── robots.txt
docs/
└── CONTENT_TODO.md # Content that needs review before launch
```

All site content lives in plain JavaScript files in `src/data/`, so projects and experience can be updated without touching UI code.

---

## Getting started

**Prerequisites:** Node.js 20 or later and npm.

```bash
git clone https://github.com/suryasaranteja/<repo-name>.git
cd <repo-name>
npm install
npm run dev
```

The site runs at `http://localhost:5173`.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds for production |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |
| `npm run format` | Formats the code with Prettier |

### Environment variables

Copy `.env.example` to `.env` and fill in:

```
VITE_FORMSPREE_ID=your_formspree_form_id
```

---

## Deployment

The site deploys to Vercel on every push to `main`. `vercel.json` rewrites all routes to `index.html`, so direct links such as `/projects/dineease` work. Add `VITE_FORMSPREE_ID` under the project's environment variables in Vercel.

---

## Contact

**Surya Saran Teja** — Software developer, Boston, MA

- Email: [suryasaranteja@gmail.com](mailto:suryasaranteja@gmail.com)
- GitHub: [github.com/suryasaranteja](https://github.com/suryasaranteja)
- LinkedIn: [linkedin.com/in/your-profile](https://linkedin.com/in/your-profile)

---

## License

The source code is available under the MIT License. Personal content — including text, photos, and résumé — is not covered by the license and may not be reused.

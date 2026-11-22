# Content checklist

Everything here needs your input or approval before launch. While you run `npm run dev`,
the same items appear on the pages themselves in dashed yellow boxes. Those boxes never
appear in the production build.

## Required before sharing the site

- [ ] **LinkedIn URL** — set `linkedinUrl` in `src/data/profile.js`. LinkedIn links stay hidden until then.
- [ ] **Résumé PDF** — add `public/resume/Surya_Saran_Teja_Resume.pdf`. Every "Download résumé" button points here.
- [ ] **Contact form** — create a free form at formspree.io, then set `VITE_FORMSPREE_ID` in Vercel's environment variables (and in a local `.env` for testing). Until then the form shows your email instead and does not pretend to send.
- [ ] **Company logos** — add these files to `public/images/companies/` (square PNGs). A monogram shows for any file that is missing.
  - `myedmaster.png`
  - `byte-links-systems.png`
  - `ipser-labs.png`
  - `cognizant.png`
  - `virtusa.png`
- [ ] **Profile photo** — add `public/images/profile.jpg` and set `photo` in `src/data/profile.js`. Initials show until then.

## Facts to confirm

- [ ] **Byte Links Systems** — add one or two more verified responsibilities.
- [ ] **Virtusa title** — your brief says "Java Developer Intern"; your latest notes say "Software Engineer Intern". The site currently uses "Software Engineer Intern".
- [ ] **Cognizant** — the PLM bullet says "an enterprise client" rather than naming the client. Change it only if you are allowed to name them.
- [ ] **About page copy** — read it and edit anything that doesn't sound like you.

## Projects

- [ ] Add a `githubUrl` (and `liveUrl` if deployed) for each project in `src/data/projects.js`.
- [ ] Fill in `problem`, `architecture`, `challenges`, and `lessons` for your three featured projects first. Each section appears on the case-study page automatically once filled in.
- [ ] Confirm the stack layers for Smart Airline Management System (only API is marked) and DineEase (only Data is marked).
- [ ] Confirm the one-line DineEase description and its database engine.
- [ ] Your brief lists Enterprise Banking Management System, Employee Management System, and Restaurant Management System. They are **not** on the site yet: the banking app is listed under your Cognizant role instead, and I had no verified details for the other two. If they exist as separate repositories, send me the details and I'll add them.

## Before launch

- [ ] Add `og:url` and `og:image` in `index.html` once the final domain and a 1200×630 preview image exist.
- [ ] Add `public/sitemap.xml` with the final domain.
- [ ] Run `npm run build` locally and fix anything it reports.

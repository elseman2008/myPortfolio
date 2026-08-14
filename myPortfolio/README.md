# Chandrukumar R — Backend Developer Portfolio

A modern, dark, developer-themed personal portfolio built with **React, TypeScript, Tailwind CSS, and Framer Motion**.

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion (animations)
- Lucide React (icons)

## Project Structure

```
src/
  components/     UI components (Navbar, Hero, About, Skills, ...)
  data/           Content & config, separated from UI
    config.ts     Name, email, GitHub/LinkedIn/resume links (edit this first)
    projects.ts   Project data (title, tech, features, links)
    skills.ts     Skill categories
    content.ts    Experience, AI tools, capabilities, process steps
  App.tsx
  main.tsx
  index.css
public/
  favicon.svg
  resume.pdf      Add your resume here (see below)
```

## 1. Installing dependencies

```bash
npm install
```

## 2. Running locally

```bash
npm run dev
```

This starts a local dev server (usually at `http://localhost:5173`) with hot reload.

## 3. Building for production

```bash
npm run build
```

This runs a type-check and outputs a production-ready static build to the `dist/` folder.

To preview the production build locally:

```bash
npm run preview
```

## 4. Replacing personal links

All personal links live in **one file**: `src/data/config.ts`.

```ts
export const siteConfig = {
  name: "Chandrukumar R",
  role: "Backend Developer",
  experience: "2+ Years",
  email: "chandrukumar.dev@example.com",     // ← replace
  githubUrl: "https://github.com/your-github-username",     // ← replace
  linkedinUrl: "https://linkedin.com/in/your-linkedin-username", // ← replace
  resumeUrl: "/resume.pdf",
  availability: "Available for Backend Developer Opportunities",
};
```

Project-specific GitHub/live demo links are in `src/data/projects.ts` — look for the `// TODO: replace` comments next to `githubUrl` and `liveUrl` on each project.

## 5. Adding your resume PDF

1. Export your resume as a PDF.
2. Name the file `resume.pdf`.
3. Place it inside the `public/` folder.
4. The "Download Resume" button already links to `/resume.pdf` — no code changes needed.
5. You can delete `public/resume-PLACEHOLDER.txt` once your real file is in place.

## 6. Contact form

The contact form in `src/components/Contact.tsx` is **UI-ready only** — it does not send emails yet, since no backend/email service was configured. There's a `TODO` comment in that file marking exactly where to wire up a service such as:

- [Formspree](https://formspree.io/)
- [Resend](https://resend.com/)
- [EmailJS](https://www.emailjs.com/)
- Your own API route / serverless function

## 7. Deploying the website

This is a static site (output in `dist/` after `npm run build`), so it can be deployed anywhere that serves static files:

### Vercel
```bash
npm i -g vercel
vercel
```
Or connect the GitHub repo directly at [vercel.com](https://vercel.com) — it auto-detects Vite.

### Netlify
- Build command: `npm run build`
- Publish directory: `dist`
- Drag-and-drop the `dist/` folder at [app.netlify.com/drop](https://app.netlify.com/drop), or connect your repo.

### GitHub Pages
```bash
npm run build
# then push the contents of dist/ to a `gh-pages` branch,
# or use a tool like `gh-pages` / GitHub Actions to automate it
```

## Customization notes

- **Colors & fonts**: design tokens live in `tailwind.config.js` (colors: `base`, `ink`, `signal`) and `index.html` (Google Fonts: Space Grotesk, Inter, JetBrains Mono).
- **Sections**: each section of the page is its own component in `src/components/`, composed together in `src/App.tsx`. Reorder or remove sections there.
- **Content**: all copy (skills, experience bullets, project descriptions, AI tools, capabilities) lives in `src/data/`, separate from the components — edit data files instead of hunting through JSX.

---

© 2026 Chandrukumar R. All rights reserved.

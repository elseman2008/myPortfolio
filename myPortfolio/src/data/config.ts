// ─────────────────────────────────────────────────────────────
// SITE CONFIG — edit this file to update personal links site-wide.
// Every placeholder below is safe to replace with your real info.
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  name: "Chandrukumar R",
  role: "Backend Developer",
  experience: "2+ Years",

  // TODO: replace with your real email
  email: "chandrukumar.dev@example.com",

  // TODO: replace with your real GitHub profile URL
  githubUrl: "https://github.com/your-github-username",

  // TODO: replace with your real LinkedIn profile URL
  linkedinUrl: "https://linkedin.com/in/your-linkedin-username",

  // TODO: place your resume PDF at public/resume.pdf (see README)
  resumeUrl: "/resume.pdf",

  location: "India",
  availability: "Available for Backend Developer Opportunities",

  // Extended info for premium sections
  bio: "I'm a passionate Backend Developer specializing in Node.js and TypeScript, with hands-on experience developing production-ready APIs and backend services.",
  tagline: "Building Scalable Backend Systems, Payment Integrations & AI-Powered Tools",
  avatar:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=faces&auto=format&dpr=2&w=128&h=128",

  // Social links for the dashboard / contact
  socialLinks: [
    {
      name: "GitHub",
      href: "https://github.com/your-github-username",
      icon: "Github",
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/your-linkedin-username",
      icon: "Linkedin",
    },
    {
      name: "Email",
      href: "mailto:chandrukumar.dev@example.com",
      icon: "Mail",
    },
  ] as const,

  // Theme preference
  defaultTheme: "dark" as "dark" | "light",
};

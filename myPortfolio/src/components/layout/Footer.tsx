import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "../../data/config";

const Footer = () => {
  return (
    <footer className="border-t border-base-border/50 bg-base/60 pt-12 pb-6 backdrop-blur-sm">
      <div className="section-wrap">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <p className="font-display text-xl font-semibold text-ink">
              {siteConfig.name}
              <span className="text-signal-amber">.</span>
            </p>
            <p className="mt-3 font-mono text-xs text-ink-muted">
              {siteConfig.role}
            </p>
            <p className="mt-1 font-mono text-xs text-ink-faint">
              Building scalable backend systems and AI-powered solutions.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-base-border bg-base-raised/60 text-ink-muted transition-all duration-200 hover:border-signal-amber/50 hover:bg-signal-amber/10 hover:text-signal-amber"
              >
                <Github size={18} />
              </a>
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-base-border bg-base-raised/60 text-ink-muted transition-all duration-200 hover:border-signal-amber/50 hover:bg-signal-amber/10 hover:text-signal-amber"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Send email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-base-border bg-base-raised/60 text-ink-muted transition-all duration-200 hover:border-signal-amber/50 hover:bg-signal-amber/10 hover:text-signal-amber"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display text-sm font-semibold text-ink">
              Sections
            </h4>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href="#home"
                  className="font-mono text-sm text-ink-muted transition-colors hover:text-signal-amber"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="font-mono text-sm text-ink-muted transition-colors hover:text-signal-amber"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="font-mono text-sm text-ink-muted transition-colors hover:text-signal-amber"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#dashboard"
                  className="font-mono text-sm text-ink-muted transition-colors hover:text-signal-amber"
                >
                  Dashboard
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="font-mono text-sm text-ink-muted transition-colors hover:text-signal-amber"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Quick actions */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display text-sm font-semibold text-ink">
              Quick Actions
            </h4>
            <div className="flex flex-col gap-2.5">
              <a
                href={siteConfig.resumeUrl}
                download
                className="font-mono text-sm text-ink-muted transition-colors hover:text-signal-amber"
              >
                Download Resume
              </a>
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-sm text-ink-muted transition-colors hover:text-signal-amber"
              >
                GitHub Profile
              </a>
              <button
                type="button"
                onClick={() => alert("Press Cmd + K to open the command palette")}
                className="font-mono text-sm text-ink-muted transition-colors hover:text-signal-amber"
              >
                Command Palette (Cmd + K)
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-base-border/50 pt-6">
          <p className="font-mono text-center text-xs text-ink-faint">
            © 2026 {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

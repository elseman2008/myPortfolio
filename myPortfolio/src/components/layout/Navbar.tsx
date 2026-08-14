import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { siteConfig } from "../../data/config";
import { useTheme } from "../../contexts/ThemeContext";
import { useUI } from "../../contexts/UIContext";
import { NotificationButton } from "../features/Notifications";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { openCommandPalette, openOnboarding } = useUI();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    const handleHashChange = () => setOpen(false);
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-base-border/50 bg-base/80 shadow-md backdrop-blur-lg"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="section-wrap flex h-16 items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Mobile menu trigger */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="rounded-md p-2 text-ink-muted transition-colors hover:bg-base-raised hover:text-signal-amber md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="font-display text-xl font-semibold tracking-tight text-ink"
          >
            {siteConfig.name}
            <span className="text-signal-amber">.</span>
          </a>
        </div>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-mono text-sm text-ink-muted transition-colors hover:text-signal-amber"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openCommandPalette}
            className="hidden items-center gap-2 rounded-lg border border-base-border bg-base-raised/60 px-3 py-1.5 font-mono text-xs text-ink-muted transition-all duration-200 hover:border-signal-amber/50 hover:text-signal-amber md:flex"
            aria-label="Open command palette (Cmd+K)"
          >
            <span>&#8984;</span>
            <span>K</span>
            <kbd className="rounded bg-base-border/30 px-1.5 py-0.25 text-xs opacity-50">
              /
            </kbd>
          </button>

          <NotificationButton />

          <button
            type="button"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            onClick={toggleTheme}
            className="rounded-lg border border-base-border bg-base-raised/60 p-2.5 text-ink-muted transition-all duration-200 hover:border-signal-amber/50 hover:bg-base-raised hover:text-signal-amber"
          >
            {theme === "dark" ? (
              <Sun size={18} />
            ) : (
              <Moon size={18} />
            )}
          </button>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            className="rounded-md p-2 text-ink-muted transition-colors hover:bg-base-raised hover:text-signal-amber md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-base-border bg-base/95 backdrop-blur-lg md:hidden"
          >
            <ul className="section-wrap flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="block rounded-lg px-3 py-3 font-mono text-sm text-ink-muted transition-colors hover:bg-base-raised hover:text-signal-amber"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  onClick={() => openOnboarding()}
                  className="block w-full rounded-lg px-3 py-3 text-left font-mono text-sm text-ink-muted transition-colors hover:bg-base-raised hover:text-signal-amber"
                >
                  Onboarding
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

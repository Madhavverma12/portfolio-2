"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Command, Download } from "lucide-react";
import { navLinks, resumeUrl } from "@/lib/data";
import CommandPalette from "./CommandPalette";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter(Boolean) as HTMLElement[];

    const onScroll = () => {
      let current = "home";
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 120) current = sec.id;
      });
      setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
      if (e.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[100] bg-base/75 backdrop-blur-md border-b border-borderSoft">
        <nav className="max-w-[1180px] mx-auto px-8 py-[18px] flex items-center justify-between">
          <a href="#home" className="font-mono text-base flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-teal shadow-[0_0_10px_#33D6A6]" />
            aditya.dev
          </a>

          <ul className="hidden md:flex gap-9 font-mono text-[0.86rem]">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`relative py-1 transition-colors ${
                    active === l.href.slice(1) ? "text-teal" : "text-muted hover:text-teal"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setPaletteOpen(true)}
              className="flex items-center gap-2 font-mono text-[0.78rem] text-dim border border-border rounded-md px-3 py-2 hover:border-teal hover:text-teal transition-colors"
              aria-label="Open command palette"
            >
              <Command size={13} /> K
            </button>
            <a
              href={resumeUrl}
              download="Aditya_Verma_Resume.pdf"
              className="flex items-center gap-2 font-mono text-[0.78rem] text-dim border border-border rounded-md px-3 py-2 hover:border-teal hover:text-teal transition-colors"
              aria-label="Download resume"
            >
              <Download size={13} /> Resume
            </a>
            <a
              href="#contact"
              className="font-mono text-[0.82rem] px-[18px] py-[9px] border border-teal text-teal rounded-md hover:bg-teal hover:text-base transition-colors"
            >
              Let&apos;s talk
            </a>
          </div>

          <button
            className="md:hidden text-primary"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-base border-t border-borderSoft"
            >
              <div className="flex flex-col gap-6 px-8 py-8 font-mono text-lg">
                {navLinks.map((l) => (
                  <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)}>
                    {l.label}
                  </a>
                ))}
                <a
                  href={resumeUrl}
                  download="Aditya_Verma_Resume.pdf"
                  className="text-teal"
                  onClick={() => setMobileOpen(false)}
                >
                  Download Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}

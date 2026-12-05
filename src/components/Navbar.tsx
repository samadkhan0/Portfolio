
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="site-nav">
        <a href="#top" className="nav-brand" onClick={closeMenu}>
          samad<span>.</span>
        </a>

        <div className="nav-links">
          {navLinks.map((link, index) => (
            <a href={link.href} key={link.label}>
              <span className="nav-link-number">0{index + 1}</span>
              {link.label}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-cta">
          Let's talk
          <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          className="nav-mobile-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="nav-mobile-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={link.label}
                onClick={closeMenu}
              >
                <span>0{index + 1}</span>
                {link.label}
                <ArrowUpRight size={17} />
              </a>
            ))}

            <a
              href="#contact"
              className="nav-mobile-contact"
              onClick={closeMenu}
            >
              Start a conversation <ArrowUpRight size={17} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

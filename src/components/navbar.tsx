"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["home", "experience", "projects", "process", "about", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 140 && rect.bottom >= 140;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "#home", label: "home" },
    { href: "#experience", label: "experience" },
    { href: "#projects", label: "projects" },
    { href: "#process", label: "process" },
    { href: "#about", label: "about" },
    { href: "#contact", label: "contact" },
  ];

  // const handleReplayIntro = () => {
  //   window.dispatchEvent(new CustomEvent("replay-hello-intro"));
  // };

  // Liquid glass surface styling (adapts cleanly to Dark & Daylight themes)
  const glassDockStyle = scrolled
    ? {
        backgroundColor: isDark
          ? "color-mix(in srgb, var(--bg-surface) 58%, transparent)"
          : "color-mix(in srgb, var(--bg-main) 68%, transparent)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        borderColor: isDark
          ? "rgba(255, 255, 255, 0.1)"
          : "rgba(28, 27, 24, 0.12)",
        boxShadow: isDark
          ? "inset 0 1px 0 0 rgba(255, 255, 255, 0.14), inset 0 -1px 0 0 rgba(0, 0, 0, 0.25), 0 14px 40px -12px rgba(0, 0, 0, 0.55)"
          : "inset 0 1px 0 0 rgba(255, 255, 255, 0.85), inset 0 -1px 0 0 rgba(0, 0, 0, 0.06), 0 14px 36px -12px rgba(28, 27, 24, 0.14)",
      }
    : {
        backgroundColor: "transparent",
        borderColor: "transparent",
      };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 pointer-events-none px-3 sm:px-6 transition-all duration-300">
      <div
        style={glassDockStyle}
        className={`pointer-events-auto max-w-6xl mx-auto flex items-center justify-between font-mono border transition-all duration-500 ease-out ${
          scrolled
            ? "mt-3 px-5 py-3 rounded-xl"
            : "mt-0 px-3 sm:px-0 py-5 rounded-none"
        }`}
      >
        {/* Brand */}
        <a href="#home" className="group flex flex-col items-start leading-none">
          <span className="font-serif font-bold text-xl tracking-wider text-ivory">
            FARHAN M.
          </span>
          <span className="text-[10px] text-accent font-mono mt-1 tracking-widest uppercase">
            [software_engineer]
          </span>
        </a>

        {/* Desktop Navigation with Gliding Liquid-Glass Active Pill */}
        <div className="hidden md:flex items-center space-x-1 text-xs">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace("#", "");
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 transition-colors duration-200 uppercase tracking-wider rounded-lg ${
                  isActive
                    ? "text-ivory font-semibold"
                    : "text-sand hover:text-ivory"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-liquid-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg pointer-events-none"
                    style={{
                      backgroundColor: "color-mix(in srgb, var(--accent) 15%, transparent)",
                      border: "1px solid color-mix(in srgb, var(--accent) 42%, transparent)",
                      boxShadow: isDark
                        ? "inset 0 1px 0 0 rgba(255, 255, 255, 0.22), 0 4px 16px -4px color-mix(in srgb, var(--accent) 28%, transparent)"
                        : "inset 0 1px 0 0 rgba(255, 255, 255, 0.8), 0 4px 12px -4px color-mix(in srgb, var(--accent) 20%, transparent)",
                    }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}

          {/* Command Palette Trigger */}
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
            title="Open Command Palette (Ctrl+K / Cmd+K)"
            className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] text-sand hover:text-accent border border-stone-800 hover:border-accent/50 bg-surface/30 rounded-lg transition-all duration-200 uppercase tracking-widest ml-2 font-mono cursor-pointer"
          >
            <span>[ ⌘K ]</span>
          </button>

          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            title="Toggle Light / Dark Architectural Theme"
            className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] text-ivory hover:text-accent border border-accent/40 hover:border-accent bg-accent/10 rounded-lg transition-all duration-200 uppercase tracking-widest ml-3 font-mono group cursor-pointer"
          >
            <span className="text-accent group-hover:rotate-180 transition-transform duration-500">
              {theme === "dark" ? "☼" : "☾"}
            </span>
            <span>{theme === "dark" ? "[ DAYLIGHT ]" : "[ NIGHTFALL ]"}</span>
          </button>

          {/* Replay Intro Button (hidden)
          <button
            onClick={handleReplayIntro}
            title="Replay intro animation"
            className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] text-sand hover:text-accent border border-stone-800 hover:border-accent/50 bg-surface/30 rounded-lg transition-all duration-200 uppercase tracking-widest ml-1 font-mono cursor-pointer"
          >
            <span className="w-1.5 h-1.5 bg-accent animate-pulse" />
            <span>[ replay ]</span>
          </button>
          */}
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            className="text-xs uppercase tracking-widest font-mono text-accent px-2.5 py-1 border border-accent/40 bg-accent/10 rounded-md"
          >
            {theme === "dark" ? "☼ DAY" : "☾ NIGHT"}
          </button>

          <button
            className="text-xs uppercase tracking-widest font-mono text-sand hover:text-ivory px-2.5 py-1 border border-stone-800 bg-surface/50 rounded-md"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "[ close ]" : "[ menu ]"}
          </button>
        </div>
      </div>

      {/* Mobile Menu Liquid Glass Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            style={{
              backgroundColor: isDark
                ? "color-mix(in srgb, var(--bg-main) 84%, transparent)"
                : "color-mix(in srgb, var(--bg-main) 90%, transparent)",
              backdropFilter: "blur(20px) saturate(180%)",
              WebkitBackdropFilter: "blur(20px) saturate(180%)",
              borderColor: isDark
                ? "rgba(255, 255, 255, 0.1)"
                : "rgba(28, 27, 24, 0.12)",
            }}
            className="pointer-events-auto md:hidden mt-2 max-w-6xl mx-auto rounded-xl border px-6 py-6 font-mono text-xs shadow-2xl"
          >
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`flex items-center py-2 px-3 rounded-lg transition-all duration-200 uppercase tracking-wider ${
                      isActive
                        ? "text-accent font-bold bg-accent/10 border border-accent/30"
                        : "text-sand hover:text-ivory"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}

              <div className="flex items-center justify-end border-t border-stone-800/60 pt-4 mt-2">
                {/* Replay Intro Button (hidden)
                <button
                  onClick={() => {
                    setIsOpen(false);
                    handleReplayIntro();
                  }}
                  className="flex items-center gap-2 py-2 text-accent uppercase tracking-widest font-mono text-xs"
                >
                  <span className="w-1.5 h-1.5 bg-accent animate-pulse" />
                  <span>[ replay intro ]</span>
                </button>
                */}

                <button
                  onClick={(e) => {
                    setIsOpen(false);
                    toggleTheme(e);
                  }}
                  className="flex items-center gap-2 py-2 text-ivory uppercase tracking-widest font-mono text-xs px-3 border border-accent/40 bg-accent/10 rounded-lg"
                >
                  <span>{theme === "dark" ? "☼ DAYLIGHT" : "☾ NIGHTFALL"}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

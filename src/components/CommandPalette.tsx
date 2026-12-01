"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

interface CommandItem {
  id: string;
  group: "NAVIGATION" | "ACTIONS" | "LINKS";
  label: string;
  hint: string;
  keywords: string;
  action: () => void;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const commands: CommandItem[] = useMemo(
    () => [
      // NAVIGATION
      {
        id: "nav-home",
        group: "NAVIGATION",
        label: "Go to Home",
        hint: "#home",
        keywords: "hero top start landing",
        action: () => scrollToSection("home"),
      },
      {
        id: "nav-experience",
        group: "NAVIGATION",
        label: "Go to Experience",
        hint: "#experience",
        keywords: "work jobs trogon maitexa resume career",
        action: () => scrollToSection("experience"),
      },
      {
        id: "nav-projects",
        group: "NAVIGATION",
        label: "Go to Selected Projects",
        hint: "#projects",
        keywords: "stream gateway taskflow lms erp bi-vision architecture",
        action: () => scrollToSection("projects"),
      },
      {
        id: "nav-process",
        group: "NAVIGATION",
        label: "Go to Engineering Lifecycle",
        hint: "#process",
        keywords: "workflow architecture tiers concurrency",
        action: () => scrollToSection("process"),
      },
      {
        id: "nav-about",
        group: "NAVIGATION",
        label: "Go to About & Core Skills",
        hint: "#about",
        keywords: "bio skills stack java go node php python docker",
        action: () => scrollToSection("about"),
      },
      {
        id: "nav-contact",
        group: "NAVIGATION",
        label: "Go to Contact",
        hint: "#contact",
        keywords: "email phone hire reach out availability",
        action: () => scrollToSection("contact"),
      },

      // ACTIONS
      {
        id: "act-copy-email",
        group: "ACTIONS",
        label: copiedEmail ? "Copied: farhanmedappil@gmail.com" : "Copy Email Address",
        hint: "CLIPBOARD",
        keywords: "mail contact copy farhanmedappil",
        action: () => {
          navigator.clipboard.writeText("farhanmedappil@gmail.com");
          setCopiedEmail(true);
          setTimeout(() => {
            setCopiedEmail(false);
            setIsOpen(false);
          }, 900);
        },
      },
      {
        id: "act-theme",
        group: "ACTIONS",
        label: isDark ? "Switch to Daylight Theme" : "Switch to Nightfall Theme",
        hint: isDark ? "LIGHT" : "DARK",
        keywords: "theme dark light mode color daylight nightfall",
        action: () => {
          toggleTheme();
          setIsOpen(false);
        },
      },
      {
        id: "act-raw",
        group: "ACTIONS",
        label: "Open Plain Text Version",
        hint: "/raw",
        keywords: "html plain text fast minimal curl",
        action: () => {
          setIsOpen(false);
          window.location.href = "/raw";
        },
      },
      {
        id: "act-replay",
        group: "ACTIONS",
        label: "Replay Genesis Intro",
        hint: "ANIM",
        keywords: "intro animation curtain replay hello",
        action: () => {
          setIsOpen(false);
          window.dispatchEvent(new CustomEvent("replay-hello-intro"));
        },
      },

      // LINKS
      {
        id: "link-github",
        group: "LINKS",
        label: "Open GitHub Profile",
        hint: "github.com/FrnMhd",
        keywords: "code repos git open source",
        action: () => {
          setIsOpen(false);
          window.open("https://github.com/FrnMhd", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "link-linkedin",
        group: "LINKS",
        label: "Open LinkedIn Profile",
        hint: "linkedin.com/in/farhanmp",
        keywords: "social profile network",
        action: () => {
          setIsOpen(false);
          window.open("https://linkedin.com/in/farhanmp", "_blank", "noopener,noreferrer");
        },
      },
    ],
    [copiedEmail, isDark, toggleTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.keywords.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  // Reset selection when filter changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Global keyboard shortcut (Cmd+K / Ctrl+K) + custom open event
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    const onOpenEvent = () => setIsOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  // Auto-focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  // Keep keyboard-selected item scrolled into view
  useEffect(() => {
    if (!isOpen) return;
    itemRefs.current[selectedIndex]?.scrollIntoView({ block: "nearest" });
  }, [selectedIndex, isOpen]);

  // Arrow key + Enter navigation inside palette
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[selectedIndex]?.action();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[14vh] px-4 bg-black/55 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: isDark
                ? "color-mix(in srgb, var(--bg-surface) 84%, transparent)"
                : "color-mix(in srgb, var(--bg-main) 90%, transparent)",
              backdropFilter: "blur(24px) saturate(180%)",
              WebkitBackdropFilter: "blur(24px) saturate(180%)",
              borderColor: isDark
                ? "rgba(255, 255, 255, 0.12)"
                : "rgba(28, 27, 24, 0.14)",
              boxShadow: isDark
                ? "inset 0 1px 0 0 rgba(255, 255, 255, 0.14), 0 28px 70px -15px rgba(0, 0, 0, 0.75)"
                : "inset 0 1px 0 0 rgba(255, 255, 255, 0.9), 0 28px 70px -15px rgba(28, 27, 24, 0.22)",
            }}
            className="w-full max-w-xl rounded-xl border overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-stone-800/60">
              <span className="font-mono text-sm text-accent font-bold select-none">
                &gt;_
              </span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command or jump to section..."
                className="w-full bg-transparent text-sm font-sans text-ivory placeholder:text-sand/60 focus:outline-none"
              />
              <span className="font-mono text-[9px] text-sand/70 uppercase tracking-widest px-2 py-0.5 border border-stone-800 rounded">
                ESC
              </span>
            </div>

            {/* Results List */}
            <div
              data-lenis-prevent
              className="max-h-[340px] overflow-y-auto py-2 px-2 space-y-0.5"
            >
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-sand/70">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isSelected = idx === selectedIndex;
                  const showGroupHeader =
                    idx === 0 || filtered[idx - 1].group !== item.group;

                  return (
                    <React.Fragment key={item.id}>
                      {showGroupHeader && (
                        <div className="px-3 pt-2.5 pb-1 font-mono text-[9px] uppercase tracking-widest text-brass/80">
                          {"// "}{item.group}
                        </div>
                      )}
                      <button
                        ref={(el) => {
                          itemRefs.current[idx] = el;
                        }}
                        onClick={item.action}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors duration-100 cursor-pointer ${
                          isSelected
                            ? "bg-accent/15 text-ivory border-l-2 border-accent"
                            : "text-sand hover:text-ivory border-l-2 border-transparent"
                        }`}
                      >
                        <span className="font-sans text-sm flex items-center gap-2.5">
                          <span
                            className={`w-1.5 h-1.5 rounded-full transition-opacity ${
                              isSelected ? "bg-accent opacity-100" : "opacity-0"
                            }`}
                          />
                          {item.label}
                        </span>
                        <span className="font-mono text-[10px] text-sand/70 uppercase tracking-wider">
                          {item.hint}
                        </span>
                      </button>
                    </React.Fragment>
                  );
                })
              )}
            </div>

            {/* Footer Telemetry Hints */}
            <div className="flex items-center justify-between px-4 py-2.5 border-t border-stone-800/60 font-mono text-[9px] uppercase tracking-widest text-sand/70">
              <div className="flex items-center gap-4">
                <span>↑↓ NAVIGATE</span>
                <span>↵ EXECUTE</span>
              </div>
              <span className="text-accent">{filtered.length} CMDS</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

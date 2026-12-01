"use client";

import { useState } from "react";
import { Lottie } from "lottie-react";
import { useReducedMotion } from "framer-motion";
import Reveal from "@/components/Reveal";
import compassAnimation from "@/assets/lottie/compass.json";

const SKILL_USAGE: Record<string, string> = {
  JavaScript: "Stream Gateway · Frontend & Node.js Services",
  Java: "TaskFlow Concurrency Engine (Java 21)",
  Go: "Systems Programming & Concurrent Services",
  PHP: "Enterprise LMS & ERP · Trogon Media (30K+ Users)",
  Python: "Bi-Vision Predictive Sales ETL & ML API",
  SQL: "Schema Design, Indexing & Query Optimization",
  "Node.js": "Stream Gateway Reverse-Proxy & REST APIs",
  "Spring Boot": "TaskFlow Worker Pool & State Machine",
  Laravel: "Production RBAC, Payments & Admin Workflows",
  "Express.js": "Lightweight REST Services & Middleware",
  "Next.js": "Full-Stack Web Apps & This Portfolio",
  Flask: "Bi-Vision Forecasting API Backend",
  PostgreSQL: "TaskFlow Transactional Job Persistence",
  MySQL: "Enterprise LMS & ERP Relational Core",
  MongoDB: "Document Storage for Web Services",
  Docker: "Containerized TaskFlow & Service Runtimes",
  "Linux VPS": "Production Deployment & Process Management",
  Git: "Version Control & Release Workflows",
};

export default function AboutSection() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const categories = [
    {
      title: "LANGUAGES",
      items: ["JavaScript", "Java", "Go", "PHP", "Python", "SQL"]
    },
    {
      title: "BACKEND & RUNTIMES",
      items: ["Node.js", "Spring Boot", "Laravel", "Express.js", "Next.js", "Flask"]
    },
    {
      title: "INFRASTRUCTURE & DB",
      items: ["PostgreSQL", "MySQL", "MongoDB", "Docker", "Linux VPS", "Git"]
    }
  ];

  return (
    <section
      id="about"
      className="py-32 bg-background relative overflow-hidden border-b border-stone-800"
    >
      <div className="max-w-6xl mx-auto px-6 relative">

        {/* Section Header */}
        <Reveal>
          <div className="mb-20 flex items-end justify-between">
            <div>
              <span className="text-[10px] text-brass font-mono uppercase tracking-widest block mb-3">
                [ 05 / ABOUT ]
              </span>
              <h2 className="text-4xl md:text-5xl font-light text-ivory tracking-tight">
                About <span className="font-serif italic font-normal text-accent">Me</span>
              </h2>
            </div>

            <div className="hidden sm:flex items-center justify-center">
              <Lottie
                src={compassAnimation}
                loop={!prefersReducedMotion}
                autoplay={!prefersReducedMotion}
                className="w-7 h-7"
              />
            </div>
          </div>
        </Reveal>

        {/* Biography & Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* Biography Text (7 cols) */}
          <div className="lg:col-span-7 space-y-6 font-sans text-sm md:text-base text-sand leading-relaxed">
            <Reveal delay={0.2}>
              <div>
                <span className="font-mono text-brass uppercase tracking-widest text-[10px] font-semibold block mb-2">{"// BACKGROUND"}</span>
                <p>
                  I am a backend-focused software engineer building resilient APIs, asynchronous job processing engines, and media streaming gateways.
                  Rather than being tied to any single language, I approach engineering through core system fundamentals — concurrency, data consistency, caching, and clean service decoupling.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div>
                <span className="font-mono text-brass uppercase tracking-widest text-[10px] font-semibold block mb-2">{"// FOCUS"}</span>
                <p>
                  My hands-on production experience spans high-traffic platforms serving 30,000+ active users.
                  Currently expanding across Java, Spring Boot, and Go while shipping robust Node.js and PHP/Laravel backend services.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Technical Matrix Table (5 cols) */}
          <div className="lg:col-span-5 font-mono text-xs">
            <Reveal delay={0.4}>
              <div>
                <span className="text-brass uppercase tracking-widest text-[10px] font-semibold block mb-4">{"// CORE_SKILLS"}</span>

                <div className="border-t border-stone-800 divide-y divide-stone-800">
                  {categories.map((cat, idx) => (
                    <div key={idx} className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4">

                      {/* Left category title */}
                      <div className="sm:col-span-4 text-accent font-semibold tracking-wider uppercase text-[10px]">
                        {cat.title}
                      </div>

                      {/* Right list items */}
                      <div className="sm:col-span-8 flex flex-wrap gap-2">
                        {cat.items.map((item, itemIdx) => {
                          const isSelected = activeSkill === item;
                          return (
                            <button
                              key={itemIdx}
                              type="button"
                              onMouseEnter={() => setActiveSkill(item)}
                              onMouseLeave={() => setActiveSkill(null)}
                              onClick={() =>
                                setActiveSkill((prev) => (prev === item ? null : item))
                              }
                              className={`px-2 py-0.5 border text-[10px] tracking-wide transition-colors duration-150 cursor-pointer ${
                                isSelected
                                  ? "border-accent bg-accent/15 text-accent font-semibold"
                                  : "border-stone-850 bg-surface/20 text-ivory hover:border-accent/50"
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>

                    </div>
                  ))}
                </div>

                {/* Live Skill Usage Telemetry Readout */}
                <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between gap-2 text-[10px] min-h-[28px]">
                  {activeSkill ? (
                    <>
                      <span className="text-accent font-semibold uppercase tracking-wider shrink-0">
                        [{activeSkill}] →
                      </span>
                      <span className="text-sand truncate text-right">
                        {SKILL_USAGE[activeSkill]}
                      </span>
                    </>
                  ) : (
                    <span className="text-stone-500 uppercase tracking-widest text-[9px]">
                      {"// HOVER OR TAP A SKILL TO INSPECT USAGE"}
                    </span>
                  )}
                </div>

              </div>
            </Reveal>
          </div>

        </div>

      </div>
    </section>
  );
}
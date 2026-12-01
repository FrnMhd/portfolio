"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { motion, AnimatePresence } from "framer-motion";
import ProjectTopology, { type TopologyId } from "@/components/ProjectTopology";
import ProjectCaseStudyDrawer, {
  type CaseStudyProject,
} from "@/components/ProjectCaseStudyDrawer";

interface ProjectItem extends CaseStudyProject {
  shortName: string;
  tagline: string;
  stackSummary: string;
}

export default function Projects() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [selectedCaseStudy, setSelectedCaseStudy] =
    useState<CaseStudyProject | null>(null);

  const projects: ProjectItem[] = [
    {
      num: "01",
      shortName: "Stream Gateway",
      tagline: "Lightweight HLS Streaming CDN",
      title: "Stream Gateway — Lightweight HLS Streaming CDN",
      stackSummary: "NODE.JS · HLS · REVERSE PROXY",
      desc: "A custom Node.js reverse-proxy streaming gateway for HLS video delivery. Implemented playlist processing (.m3u8), dynamic URL rewriting, and segment caching to slash upstream origin server load and optimize media request pipelines.",
      tech: ["Node.js", "HLS", "HTTP", "Reverse Proxy", "Caching", "REST APIs"],
      link: "https://github.com/FrnMhd",
      topology: "stream-gateway",
    },
    {
      num: "02",
      shortName: "TaskFlow",
      tagline: "Asynchronous Job Processing System",
      title: "TaskFlow — Asynchronous Job Processing System",
      stackSummary: "JAVA 21 · SPRING BOOT · DOCKER",
      desc: "A robust backend concurrency engine built with Java 21 and Spring Boot. Features a multi-threaded worker pool architecture for executing background jobs, state-machine lifecycle tracking (queued, processing, failure recovery), priority queues, and containerized deployment with Docker.",
      tech: ["Java 21", "Spring Boot", "PostgreSQL", "Docker", "Maven", "JUnit"],
      link: "https://github.com/FrnMhd",
      topology: "taskflow",
    },
    {
      num: "03",
      shortName: "Enterprise LMS & ERP",
      tagline: "Multi-Tenant Production Platform",
      title: "Enterprise LMS & ERP Production Platform",
      stackSummary: "PHP · LARAVEL · 30,000+ USERS",
      desc: "A high-durability production platform serving 30,000+ active students and institutional users across Kerala. Architected modular backend workflows for admissions, coursework, assessments, payment gateway integrations, and granular multi-tenant role-based access control (RBAC).",
      tech: ["PHP", "Laravel", "CodeIgniter", "MySQL", "REST APIs", "RBAC"],
      link: "https://github.com/FrnMhd",
      topology: "enterprise-lms",
    },
    {
      num: "04",
      shortName: "Bi-Vision",
      tagline: "Predictive Sales Intelligence Platform",
      title: "Bi-Vision — Predictive Sales Intelligence Platform",
      stackSummary: "PYTHON · FLASK · PROPHET ML",
      desc: "An automated data-processing and business forecasting platform. Built ETL pipelines for cleaning and transforming high-volume transaction datasets, coupled with time-series machine learning models to generate predictive revenue trends and executive insights.",
      tech: ["Python", "Flask", "Pandas", "Prophet ML", "Data Pipelines"],
      link: "https://github.com/FrnMhd/BI-Vision-sales-forecasting",
      topology: "bi-vision",
    },
  ];

  const activeProject = projects[activeIdx];

  return (
    <section
      id="projects"
      className="py-32 bg-background relative overflow-hidden border-b border-stone-800"
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <Reveal>
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] text-brass font-mono uppercase tracking-widest block mb-3">
                [ 03 / PROJECTS ]
              </span>
              <h2 className="text-4xl md:text-5xl font-light text-ivory tracking-tight">
                Selected{" "}
                <span className="font-serif italic font-normal text-accent">
                  Projects
                </span>
              </h2>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-stone-500">
              {"// SELECT OR HOVER SYSTEM TO INSPECT"}
            </span>
          </div>
        </Reveal>

        {/* Split Interactive Showcase (21st.dev Dual-Panel Sync) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Interactive Project Selector (5 cols) */}
          <div className="lg:col-span-5 border-t border-stone-800 divide-y divide-stone-800">
            {projects.map((project, i) => {
              const isActive = activeIdx === i;

              return (
                <button
                  key={project.num}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  onMouseEnter={() => setActiveIdx(i)}
                  className={`w-full text-left py-6 px-4 relative transition-colors duration-200 group cursor-pointer focus:outline-none ${
                    isActive ? "bg-surface/35" : "hover:bg-surface/15"
                  }`}
                >
                  {/* Gliding Copper Left Rail */}
                  {isActive && (
                    <motion.div
                      layoutId="active-project-rail"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute left-0 top-0 bottom-0 w-0.5 bg-accent"
                    />
                  )}

                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-mono text-xs font-bold transition-colors ${
                          isActive ? "text-accent" : "text-brass/80"
                        }`}
                      >
                        {project.num}/
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-sand/80">
                        {project.stackSummary}
                      </span>
                    </div>

                    <span
                      className={`font-mono text-xs transition-all duration-200 ${
                        isActive
                          ? "text-accent translate-x-0 opacity-100"
                          : "text-sand/40 -translate-x-1 opacity-0 group-hover:opacity-70 group-hover:translate-x-0"
                      }`}
                    >
                      →
                    </span>
                  </div>

                  <h3
                    className={`font-serif text-2xl sm:text-3xl font-light tracking-tight transition-colors duration-200 ${
                      isActive
                        ? "text-ivory"
                        : "text-sand group-hover:text-ivory"
                    }`}
                  >
                    {project.shortName}
                  </h3>
                  <p className="font-sans text-xs text-sand/75 mt-1">
                    {project.tagline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Persistent Architectural Inspection Card (7 cols) */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className="relative border border-stone-800 bg-surface/20 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              {/* Tactical Reticle Corner Brackets */}
              <span className="absolute top-2 left-2 text-accent font-mono text-xs select-none pointer-events-none">
                ┌
              </span>
              <span className="absolute top-2 right-2 text-accent font-mono text-xs select-none pointer-events-none">
                ┐
              </span>
              <span className="absolute bottom-2 left-2 text-accent font-mono text-xs select-none pointer-events-none">
                └
              </span>
              <span className="absolute bottom-2 right-2 text-accent font-mono text-xs select-none pointer-events-none">
                ┘
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.num}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Inspection Header */}
                  <div className="flex items-center justify-between border-b border-stone-800/80 pb-4 mb-5">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-brass">
                      {"// SYSTEM_"}
                      {activeProject.num}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-accent">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                      ACTIVE_SPEC
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-ivory tracking-tight mb-5">
                    {activeProject.title}
                  </h3>

                  {/* Live Architectural Topology */}
                  <div className="mb-6">
                    <ProjectTopology id={activeProject.topology} />
                  </div>

                  {/* Description */}
                  <p className="font-sans text-sm text-sand leading-relaxed mb-6">
                    {activeProject.desc}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 mb-7">
                    {activeProject.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider text-accent border border-accent/30 bg-accent/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-stone-800/60">
                    <button
                      type="button"
                      onClick={() => setSelectedCaseStudy(activeProject)}
                      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent border border-accent/60 bg-accent/10 px-5 py-2.5 hover:bg-accent hover:text-background transition-all duration-300 cursor-pointer"
                    >
                      <span>[ case study ]</span>
                    </button>

                    <a
                      href={activeProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn relative inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ivory border border-stone-700 hover:border-accent/60 px-5 py-2.5 transition-all duration-300"
                    >
                      <span>[ open project ]</span>
                      <span className="group-hover/btn:translate-x-1 transition-transform">
                        →
                      </span>
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* GitHub link button */}
        <Reveal delay={0.4}>
          <div className="mt-16 text-left">
            <a
              href="https://github.com/FrnMhd"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-sand hover:text-accent transition-colors py-2"
            >
              <span>[ view more code archives on github ]</span>
              <span className="group-hover:translate-x-1.5 transition-transform text-accent">
                →
              </span>
            </a>
          </div>
        </Reveal>
      </div>

      {/* Case Study Slide-Over Drawer */}
      <ProjectCaseStudyDrawer
        project={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
      />
    </section>
  );
}

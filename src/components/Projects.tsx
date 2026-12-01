"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { motion, AnimatePresence } from "framer-motion";
import ProjectTopology, { type TopologyId } from "@/components/ProjectTopology";
import ProjectCaseStudyDrawer, { type CaseStudyProject } from "@/components/ProjectCaseStudyDrawer";

export default function Projects() {
  const [activeProject, setActiveProject] = useState<number | null>(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudyProject | null>(null);

  const projects: {
    title: string;
    desc: string;
    tech: string[];
    link: string;
    num: string;
    topology: TopologyId;
  }[] = [
    {
      title: "Stream Gateway — Lightweight HLS Streaming CDN",
      desc: "A custom Node.js reverse-proxy streaming gateway for HLS video delivery. Implemented playlist processing (.m3u8), dynamic URL rewriting, and segment caching to slash upstream origin server load and optimize media request pipelines.",
      tech: ["Node.js", "HLS", "HTTP", "Reverse Proxy", "Caching", "REST APIs"],
      link: "https://github.com/FrnMhd",
      num: "01",
      topology: "stream-gateway",
    },
    {
      title: "TaskFlow — Asynchronous Job Processing System",
      desc: "A robust backend concurrency engine built with Java 21 and Spring Boot. Features a multi-threaded worker pool architecture for executing background jobs, state-machine lifecycle tracking (queued, processing, failure recovery), priority queues, and containerized deployment with Docker.",
      tech: ["Java 21", "Spring Boot", "PostgreSQL", "Docker", "Maven", "JUnit"],
      link: "https://github.com/FrnMhd",
      num: "02",
      topology: "taskflow",
    },
    {
      title: "Enterprise LMS & ERP Production Platform",
      desc: "A high-durability production platform serving 30,000+ active students and institutional users across Kerala. Architected modular backend workflows for admissions, coursework, assessments, payment gateway integrations, and granular multi-tenant role-based access control (RBAC).",
      tech: ["PHP", "Laravel", "CodeIgniter", "MySQL", "REST APIs", "RBAC"],
      link: "https://github.com/FrnMhd",
      num: "03",
      topology: "enterprise-lms",
    },
    {
      title: "Bi-Vision — Predictive Sales Intelligence Platform",
      desc: "An automated data-processing and business forecasting platform. Built ETL pipelines for cleaning and transforming high-volume transaction datasets, coupled with time-series machine learning models to generate predictive revenue trends and executive insights.",
      tech: ["Python", "Flask", "Pandas", "Prophet ML", "Data Pipelines"],
      link: "https://github.com/FrnMhd/BI-Vision-sales-forecasting",
      num: "04",
      topology: "bi-vision",
    },
  ];

  return (
    <section
      id="projects"
      className="py-32 bg-background relative overflow-hidden border-b border-stone-800"
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <Reveal>
          <div className="mb-20">
            <span className="text-[10px] text-brass font-mono uppercase tracking-widest block mb-3">
              [ 03 / PROJECTS ]
            </span>
            <h2 className="text-4xl md:text-5xl font-light text-ivory tracking-tight">
              Selected <span className="font-serif italic font-normal text-accent">Projects</span>
            </h2>
          </div>
        </Reveal>

        {/* Interactive List (Accordion Rows with Tactical Reticle Brackets) */}
        <div className="mt-12 border-t border-stone-800">
          {projects.map((project, i) => {
            const isExpanded = activeProject === i;
            const isHovered = hoveredIdx === i;

            return (
              <div
                key={i}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`relative border-b border-stone-800 transition-all duration-300 ${isExpanded ? "bg-surface/20" : isHovered ? "bg-surface/10" : ""
                  }`}
              >
                {/* Tactical Reticle Lock Corner Brackets on Hover/Expand */}
                <AnimatePresence>
                  {(isExpanded || isHovered) && (
                    <>
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute top-2 left-2 text-accent font-mono text-xs select-none pointer-events-none z-20"
                      >
                        ┌
                      </motion.span>
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute top-2 right-2 text-accent font-mono text-xs select-none pointer-events-none z-20"
                      >
                        ┐
                      </motion.span>
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute bottom-2 left-2 text-accent font-mono text-xs select-none pointer-events-none z-20"
                      >
                        └
                      </motion.span>
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute bottom-2 right-2 text-accent font-mono text-xs select-none pointer-events-none z-20"
                      >
                        ┘
                      </motion.span>
                    </>
                  )}
                </AnimatePresence>

                {/* Accordion Trigger Header */}
                <button
                  onClick={() => setActiveProject(isExpanded ? null : i)}
                  className="w-full py-8 px-4 flex flex-col md:flex-row md:items-center justify-between text-left group focus:outline-none relative z-10"
                >
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-accent font-bold">
                        {project.num}/
                      </span>
                      {isHovered && (
                        <span className="w-1.5 h-1.5 bg-accent rounded-full animate-ping" />
                      )}
                    </div>

                    <span className="font-serif text-3xl md:text-4xl font-light text-ivory group-hover:text-brass transition-colors duration-300">
                      {project.title}
                    </span>
                  </div>

                  <div className="mt-4 md:mt-0 font-mono text-[10px] uppercase tracking-wider text-sand group-hover:text-accent transition-colors duration-300">
                    {isExpanded ? "[ collapse ]" : "[ expand ]"}
                  </div>
                </button>

                {/* Accordion Content Panel */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out px-4 ${isExpanded ? "max-h-[750px] opacity-100 pb-12" : "max-h-0 opacity-0"
                    }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-stone-800/80 items-start">

                    {/* Left details (7 cols) */}
                    <div className="lg:col-span-7 flex flex-col justify-between">
                      <p className="font-sans text-sm text-sand leading-relaxed max-w-2xl mb-6">
                        {project.desc}
                      </p>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((t, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider text-accent border border-accent/30 bg-accent/5 hover:border-accent transition-colors duration-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedCaseStudy(project)}
                          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent border border-accent/60 bg-accent/10 px-5 py-2.5 hover:bg-accent hover:text-background transition-all duration-300 cursor-pointer"
                        >
                          <span>[ case study ]</span>
                        </button>

                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn relative inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ivory border border-stone-700 hover:border-accent/60 px-5 py-2.5 transition-all duration-300"
                        >
                          <span>[ open project ]</span>
                          <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                        </a>
                      </div>
                    </div>

                    {/* Right architectural topology schematic (5 cols) */}
                    <div className="lg:col-span-5 flex items-center">
                      <ProjectTopology id={project.topology} />
                    </div>

                  </div>
                </div>

              </div>
            );
          })}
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
              <span className="group-hover:translate-x-1.5 transition-transform text-accent">→</span>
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
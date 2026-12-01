"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";
import ProjectTopology, { type TopologyId } from "@/components/ProjectTopology";

export interface CaseStudyProject {
  num: string;
  title: string;
  desc: string;
  tech: string[];
  link: string;
  topology: TopologyId;
}

interface CaseStudyDetail {
  subtitle: string;
  problem: string;
  architecture: string;
  tradeoff: string;
  highlights: string[];
}

const CASE_STUDY_DETAILS: Record<TopologyId, CaseStudyDetail> = {
  "stream-gateway": {
    subtitle: "REVERSE-PROXY MEDIA DELIVERY & SEGMENT CACHING",
    problem:
      "Serving HLS video directly from an origin server forces every viewer to re-fetch identical playlists and media segments, saturating upstream bandwidth and increasing tail latency.",
    architecture:
      "Built a lightweight Node.js HTTP reverse-proxy gateway that intercepts .m3u8 manifests, dynamically rewrites segment URLs to route through the proxy, and caches media segments for repeat viewers.",
    tradeoff:
      "Separated cache lifetimes between mutable .m3u8 playlists (short TTL) and immutable .ts segments (aggressive caching), trading modest proxy memory for significant upstream origin offload.",
    highlights: [
      "Dynamic .m3u8 playlist parsing & URL rewriting",
      "Edge segment caching to slash origin hits",
      "Streaming pass-through with low memory footprint",
    ],
  },
  taskflow: {
    subtitle: "MULTI-THREADED WORKER POOL & JOB STATE MACHINE",
    problem:
      "Executing heavy background workloads inline blocks HTTP request threads, while naive in-memory queues drop in-flight jobs during restarts or transient downstream failures.",
    architecture:
      "Designed a Java 21 & Spring Boot concurrency engine with a bounded multi-threaded worker pool, priority-ordered dispatch, and PostgreSQL-backed lifecycle tracking (QUEUED, PROCESSING, RECOVERY).",
    tradeoff:
      "Prioritized transactional PostgreSQL state persistence over pure in-memory speed so every job transition is auditable and recoverable across worker restarts, packaged in Docker for reproducible scaling.",
    highlights: [
      "Priority queue scheduling with multi-threaded execution",
      "Deterministic state-machine lifecycle & failure recovery",
      "Containerized Docker runtime with JUnit verification",
    ],
  },
  "enterprise-lms": {
    subtitle: "HIGH-DURABILITY MULTI-TENANT INSTITUTIONAL PLATFORM",
    problem:
      "Supporting 30,000+ active students and institutional staff across admissions, coursework, exams, and fee payments requires strict role isolation and consistent relational integrity.",
    architecture:
      "Structured modular PHP/Laravel & CodeIgniter backend services behind granular Role-Based Access Control (RBAC), optimized MySQL schemas, and verified payment gateway webhook/callback flows.",
    tradeoff:
      "Enforced explicit server-side RBAC policy checks and normalized ACID transactions over denormalized shortcuts, preventing cross-role privilege leaks and payment state mismatches in production.",
    highlights: [
      "Production scale serving 30,000+ active users",
      "Granular multi-role RBAC & administrative workflows",
      "Secure payment gateway integration & query optimization",
    ],
  },
  "bi-vision": {
    subtitle: "AUTOMATED ETL PIPELINE & TIME-SERIES FORECASTING",
    problem:
      "Raw business transaction logs contain irregular timestamps, missing intervals, and seasonal spikes that distort naive linear revenue projections.",
    architecture:
      "Built an automated Pandas ETL pipeline inside a Python/Flask backend to clean, aggregate, and normalize transaction datasets before feeding them into Prophet time-series forecasting models.",
    tradeoff:
      "Chose Prophet's interpretable trend-and-seasonality decomposition over heavier neural sequence models, enabling fast retraining and transparent confidence intervals for executive reporting.",
    highlights: [
      "Automated Pandas ETL cleaning & feature normalization",
      "Prophet ML time-series revenue & trend forecasting",
      "Flask API serving structured forecast insights",
    ],
  },
};

interface ProjectCaseStudyDrawerProps {
  project: CaseStudyProject | null;
  onClose: () => void;
}

export default function ProjectCaseStudyDrawer({
  project,
  onClose,
}: ProjectCaseStudyDrawerProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  const detail = project ? CASE_STUDY_DETAILS[project.topology] : null;

  return (
    <AnimatePresence>
      {project && detail && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] bg-black/60 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            style={{
              backgroundColor: isDark
                ? "color-mix(in srgb, var(--bg-main) 92%, transparent)"
                : "color-mix(in srgb, var(--bg-main) 95%, transparent)",
              backdropFilter: "blur(24px) saturate(160%)",
              WebkitBackdropFilter: "blur(24px) saturate(160%)",
            }}
            className="w-full max-w-2xl h-full overflow-y-auto border-l border-stone-800 p-6 sm:p-10 flex flex-col justify-between shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} Case Study`}
          >
            <div>
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-stone-800 pb-4 mb-8">
                <span className="font-mono text-[10px] uppercase tracking-widest text-brass">
                  {"// CASE_STUDY_"}
                  {project.num}
                </span>
                <button
                  onClick={onClose}
                  className="font-mono text-[10px] uppercase tracking-widest text-sand hover:text-accent border border-stone-800 hover:border-accent/50 px-3 py-1.5 transition-colors cursor-pointer"
                >
                  [ ESC / CLOSE ]
                </button>
              </div>

              {/* Title */}
              <div className="mb-8">
                <p className="font-mono text-[10px] uppercase tracking-widest text-accent mb-2">
                  {detail.subtitle}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl font-light text-ivory tracking-tight leading-snug">
                  {project.title}
                </h3>
              </div>

              {/* Live Topology Schematic */}
              <div className="mb-8">
                <ProjectTopology id={project.topology} />
              </div>

              {/* Structured Engineering Breakdown */}
              <div className="space-y-6">
                <div className="border-l-2 border-stone-700 pl-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-brass block mb-1.5">
                    01 // PROBLEM_STATEMENT
                  </span>
                  <p className="font-sans text-sm text-sand leading-relaxed">
                    {detail.problem}
                  </p>
                </div>

                <div className="border-l-2 border-accent pl-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-accent block mb-1.5">
                    02 // ARCHITECTURAL_APPROACH
                  </span>
                  <p className="font-sans text-sm text-ivory/90 leading-relaxed">
                    {detail.architecture}
                  </p>
                </div>

                <div className="border-l-2 border-stone-700 pl-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-brass block mb-1.5">
                    03 // ENGINEERING_TRADE-OFF
                  </span>
                  <p className="font-sans text-sm text-sand leading-relaxed">
                    {detail.tradeoff}
                  </p>
                </div>

                {/* Key Highlights */}
                <div className="pt-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-brass block mb-3">
                    {"// KEY_SYSTEM_CAPABILITIES"}
                  </span>
                  <ul className="space-y-2 font-sans text-sm text-sand">
                    {detail.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-accent font-mono text-xs mt-0.5">-</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider text-accent border border-accent/30 bg-accent/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action */}
            <div className="mt-10 pt-6 border-t border-stone-800 flex items-center justify-between">
              <span className="font-mono text-[10px] text-sand/70 uppercase tracking-widest">
                SYSTEM_SPEC // VERIFIED
              </span>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ivory border border-accent/60 bg-accent/10 hover:bg-accent hover:text-background px-5 py-2.5 transition-all duration-300"
              >
                <span>[ view source on github ]</span>
                <span>→</span>
              </a>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

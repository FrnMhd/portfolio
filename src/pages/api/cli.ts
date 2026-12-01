import type { NextApiRequest, NextApiResponse } from "next";

const RESET = "\x1b[0m";
const BOLD = "\x1b[1m";
const DIM = "\x1b[2m";
const COPPER = "\x1b[38;2;200;112;64m"; // #c87040
const BRASS = "\x1b[38;2;194;166;120m"; // #c2a678
const IVORY = "\x1b[38;2;244;244;240m"; // #f4f4f0
const MUTED = "\x1b[38;2;156;154;150m"; // #9c9a96

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const noColor = req.query.plain === "1" || req.query.nocolor === "1";

  const c = (code: string, text: string) => (noColor ? text : `${code}${text}${RESET}`);

  const lines = [
    "",
    c(COPPER, "  ┌──────────────────────────────────────────────────────────────────────┐"),
    `  ${c(COPPER, "│")}  ${c(BOLD + IVORY, "MUHAMMAD FARHAN")}  ${c(MUTED, "//")}  ${c(COPPER, "BACKEND & DISTRIBUTED SYSTEMS ENGINEER")}         ${c(COPPER, "│")}`,
    `  ${c(COPPER, "│")}  ${c(MUTED, "Calicut, Kerala, India  •  UTC +05:30  •  Open for Opportunities")}    ${c(COPPER, "│")}`,
    c(COPPER, "  └──────────────────────────────────────────────────────────────────────┘"),
    "",
    `  ${c(BRASS, "// EXPERIENCE")}`,
    `  ${c(COPPER, "•")} ${c(BOLD + IVORY, "Backend / Full-Stack Developer")} ${c(MUTED, "@")} ${c(IVORY, "Trogon Media")} ${c(COPPER, "[JUN 2025 - PRESENT]")}`,
    `    ${c(MUTED, "- Architecting production backend modules & REST APIs for 30,000+ users.")}`,
    `    ${c(MUTED, "- RBAC, payment gateway integrations, and MySQL query optimization.")}`,
    `  ${c(COPPER, "•")} ${c(BOLD + IVORY, "Flutter Developer Intern")} ${c(MUTED, "@")} ${c(IVORY, "Maitexa Solutions")} ${c(MUTED, "[JUL 2024 - AUG 2024]")}`,
    `    ${c(MUTED, "- Cross-platform notes app with Flutter, Dart & Firebase real-time sync.")}`,
    `  ${c(COPPER, "•")} ${c(BOLD + IVORY, "Freelance Developer")} ${c(MUTED, "@")} ${c(IVORY, "Independent")} ${c(MUTED, "[MAR 2020 - PRESENT]")}`,
    "",
    `  ${c(BRASS, "// SELECTED PROJECTS")}`,
    `  ${c(COPPER, "01/")} ${c(BOLD + IVORY, "Stream Gateway")}       ${c(MUTED, "Node.js HLS reverse-proxy, .m3u8 rewrite & segment cache")}`,
    `  ${c(COPPER, "02/")} ${c(BOLD + IVORY, "TaskFlow")}             ${c(MUTED, "Java 21 + Spring Boot worker pool, priority queues, PGSQL")}`,
    `  ${c(COPPER, "03/")} ${c(BOLD + IVORY, "Enterprise LMS/ERP")}   ${c(MUTED, "Laravel / CodeIgniter multi-tenant RBAC serving 30K+ users")}`,
    `  ${c(COPPER, "04/")} ${c(BOLD + IVORY, "Bi-Vision")}            ${c(MUTED, "Python, Flask, Pandas ETL & Prophet time-series forecasting")}`,
    "",
    `  ${c(BRASS, "// CORE STACK")}`,
    `  ${c(IVORY, "Languages:")}   JavaScript, Java 21, Go, PHP, Python, SQL`,
    `  ${c(IVORY, "Runtimes:")}    Node.js, Spring Boot, Laravel, Express.js, Next.js, Flask`,
    `  ${c(IVORY, "Infra & DB:")}  PostgreSQL, MySQL, MongoDB, Docker, Linux VPS, Git`,
    "",
    `  ${c(BRASS, "// CONNECT")}`,
    `  ${c(IVORY, "Email:")}       ${c(COPPER, "farhanmedappil@gmail.com")}`,
    `  ${c(IVORY, "GitHub:")}      ${c(MUTED, "https://github.com/FrnMhd")}`,
    `  ${c(IVORY, "LinkedIn:")}    ${c(MUTED, "https://linkedin.com/in/farhanmp")}`,
    "",
    `  ${c(DIM + MUTED, "Tip: Open in a browser for the interactive WebGL & 3D architecture view.")}`,
    "",
  ];

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.status(200).send(lines.join("\n"));
}

"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export type TopologyId =
  | "stream-gateway"
  | "taskflow"
  | "enterprise-lms"
  | "bi-vision";

interface ProjectTopologyProps {
  id: TopologyId;
}

const TOPOLOGY_META: Record<
  TopologyId,
  { label: string; metric: string }
> = {
  "stream-gateway": {
    label: "EDGE_PROXY_CACHE",
    metric: "ORIGIN OFFLOAD",
  },
  taskflow: {
    label: "CONCURRENCY_POOL",
    metric: "STATE MACHINE",
  },
  "enterprise-lms": {
    label: "MULTI_TENANT_RBAC",
    metric: "30,000+ USERS",
  },
  "bi-vision": {
    label: "ETL_FORECAST_ML",
    metric: "TIME-SERIES",
  },
};

function NodeBox({
  x,
  y,
  w,
  h,
  label,
  sub,
  highlight = false,
  dashed = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  highlight?: boolean;
  dashed?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={2}
        fill={
          highlight
            ? "color-mix(in srgb, var(--accent) 14%, var(--bg-surface))"
            : "var(--bg-surface)"
        }
        stroke={highlight ? "var(--accent)" : "var(--border-strong)"}
        strokeWidth={highlight ? 1.2 : 1}
        strokeDasharray={dashed ? "3 3" : undefined}
      />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 2 : y + h / 2 + 3}
        textAnchor="middle"
        fill={highlight ? "var(--accent)" : "var(--text-ivory)"}
        fontSize="8.5"
        fontFamily="var(--font-mono), monospace"
        fontWeight={highlight ? "700" : "500"}
        letterSpacing="0.06em"
      >
        {label}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 9}
          textAnchor="middle"
          fill="var(--text-sand)"
          fontSize="6.8"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="0.04em"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function FlowPulse({
  d,
  delay = 0,
  duration = 2.4,
}: {
  d: string;
  delay?: number;
  duration?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <motion.circle
      r="2.4"
      fill="var(--accent)"
      initial={{ offsetDistance: "0%", opacity: 0 }}
      animate={{ offsetDistance: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
      style={{
        offsetPath: `path("${d}")`,
      }}
    />
  );
}

export default function ProjectTopology({ id }: ProjectTopologyProps) {
  const meta = TOPOLOGY_META[id];

  return (
    <div className="w-full border border-stone-800 bg-surface/25 p-4 relative">
      {/* Header Telemetry */}
      <div className="flex items-center justify-between border-b border-stone-800/80 pb-2 mb-3 font-mono text-[9px] uppercase tracking-widest">
        <span className="text-brass">{"// "}{meta.label}</span>
        <span className="flex items-center gap-1.5 text-accent">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          {meta.metric}
        </span>
      </div>

      {/* Architectural SVG Schematic */}
      <svg
        viewBox="0 0 360 104"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`${meta.label} system architecture diagram`}
      >
        {id === "stream-gateway" && (
          <>
            {/* Connection Lines */}
            <path
              d="M 62 52 L 100 52 M 182 52 L 214 52"
              stroke="var(--border-strong)"
              strokeWidth="1.1"
              fill="none"
            />
            <path
              d="M 284 52 L 306 52"
              stroke="var(--border-strong)"
              strokeWidth="1"
              strokeDasharray="3 3"
              fill="none"
            />
            <FlowPulse d="M 62 52 L 214 52" duration={2.2} />

            <NodeBox x={6} y={35} w={56} h={34} label="CLIENT" sub="PLAYER" />
            <NodeBox x={100} y={31} w={82} h={42} label="HLS PROXY" sub=".m3u8 REWRITE" highlight />
            <NodeBox x={214} y={35} w={70} h={34} label="SEG CACHE" sub="EDGE HIT" highlight />
            <NodeBox x={306} y={35} w={48} h={34} label="ORIGIN" sub="OFFLOAD" dashed />
          </>
        )}

        {id === "taskflow" && (
          <>
            {/* Queue -> 3 Workers -> State DB */}
            <path
              d="M 66 52 L 94 52 M 162 52 L 186 22 L 204 22 M 162 52 L 204 52 M 162 52 L 186 82 L 204 82 M 266 22 L 284 52 L 300 52 M 266 52 L 300 52 M 266 82 L 284 52"
              stroke="var(--border-strong)"
              strokeWidth="1.1"
              fill="none"
            />
            <FlowPulse d="M 66 52 L 162 52 L 186 22 L 266 22 L 284 52 L 300 52" duration={2.6} />
            <FlowPulse d="M 66 52 L 162 52 L 266 52 L 300 52" delay={0.9} duration={2.4} />
            <FlowPulse d="M 66 52 L 162 52 L 186 82 L 266 82 L 284 52 L 300 52" delay={1.6} duration={2.6} />

            <NodeBox x={6} y={35} w={60} h={34} label="API" sub="PRODUCER" />
            <NodeBox x={94} y={33} w={68} h={38} label="QUEUE" sub="PRIORITY" highlight />
            <NodeBox x={204} y={8} w={62} h={26} label="WORKER 01" />
            <NodeBox x={204} y={39} w={62} h={26} label="WORKER 02" highlight />
            <NodeBox x={204} y={70} w={62} h={26} label="WORKER 03" />
            <NodeBox x={300} y={35} w={54} h={34} label="STATE" sub="PGSQL" />
          </>
        )}

        {id === "enterprise-lms" && (
          <>
            <path
              d="M 64 52 L 96 52 M 176 52 L 198 30 L 214 30 M 176 52 L 198 74 L 214 74 M 280 30 L 298 52 L 308 52 M 280 74 L 298 52"
              stroke="var(--border-strong)"
              strokeWidth="1.1"
              fill="none"
            />
            <FlowPulse d="M 64 52 L 176 52 L 198 30 L 280 30 L 298 52 L 308 52" duration={2.5} />
            <FlowPulse d="M 64 52 L 176 52 L 198 74 L 280 74 L 298 52 L 308 52" delay={1.2} duration={2.5} />

            <NodeBox x={6} y={35} w={58} h={34} label="CLIENTS" sub="WEB / APP" />
            <NodeBox x={96} y={31} w={80} h={42} label="RBAC GATE" sub="LARAVEL API" highlight />
            <NodeBox x={214} y={14} w={66} h={32} label="CORE LMS" sub="MODULES" />
            <NodeBox x={214} y={58} w={66} h={32} label="PAYMENTS" sub="GATEWAY" highlight />
            <NodeBox x={308} y={35} w={46} h={34} label="MYSQL" sub="ACID" />
          </>
        )}

        {id === "bi-vision" && (
          <>
            <path
              d="M 64 52 L 92 52 M 162 52 L 190 52 M 274 52 L 300 52"
              stroke="var(--border-strong)"
              strokeWidth="1.1"
              fill="none"
            />
            <FlowPulse d="M 64 52 L 300 52" duration={2.4} />

            <NodeBox x={6} y={35} w={58} h={34} label="RAW DATA" sub="TXN LOGS" />
            <NodeBox x={92} y={35} w={70} h={34} label="PANDAS" sub="ETL CLEAN" />
            <NodeBox x={190} y={31} w={84} h={42} label="PROPHET ML" sub="TIME-SERIES" highlight />
            <NodeBox x={300} y={35} w={54} h={34} label="INSIGHTS" sub="FORECAST" highlight />
          </>
        )}
      </svg>
    </div>
  );
}

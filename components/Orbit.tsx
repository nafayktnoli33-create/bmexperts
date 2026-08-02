"use client";

import { useState } from "react";

type OrbitNode = {
  label: string;
  description: string;
  x: number;
  y: number;
};

const orbitNodes: OrbitNode[] = [
  {
    label: "Digital Marketing",
    description: "Build measurable acquisition campaigns",
    x: 22,
    y: 28,
  },
  {
    label: "Social Media",
    description: "Build visibility and engagement",
    x: 78,
    y: 34,
  },
  {
    label: "SEO",
    description: "Search visibility and organic growth",
    x: 50,
    y: 14,
  },
  {
    label: "AI Automation",
    description: "Automate repetitive workflows",
    x: 78,
    y: 72,
  },
  {
    label: "CRM",
    description: "Manage relationships and customer journeys",
    x: 22,
    y: 72,
  },
  {
    label: "Virtual Assistance",
    description: "Support day-to-day operations",
    x: 50,
    y: 86,
  },
];

export default function Orbit() {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      <div className="orbit-shell relative h-full w-full rounded-full border border-brand/10 bg-[radial-gradient(circle_at_top,_rgba(10,88,228,0.08),_transparent_68%)] p-3">
        <div className="absolute inset-[11%] rounded-full border border-brand/10" />
        <div className="absolute inset-[24%] rounded-full border border-brand/10" />
        <div className="absolute inset-[37%] rounded-full border border-brand/10" />

        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {orbitNodes.map((node) => (
            <line
              key={node.label}
              x1="50"
              y1="50"
              x2={node.x}
              y2={node.y}
              className="orbit-line"
              stroke="#C7DCFF"
              strokeWidth="0.8"
              strokeLinecap="round"
            />
          ))}
        </svg>

        <div className="absolute left-1/2 top-1/2 flex h-[28%] min-h-[140px] w-[28%] min-w-[140px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-brand/20 bg-brand px-4 text-center text-white shadow-soft">
          <span className="text-[1.15rem] font-semibold leading-none sm:text-[1.35rem]">
            BM EXPERTS
          </span>
          <span className="mt-2 text-[0.72rem] font-medium uppercase tracking-[0.25em] text-white/85">
            Growth System
          </span>
        </div>

        {orbitNodes.map((node) => {
          const isActive = activeNode === node.label;

          return (
            <button
              key={node.label}
              type="button"
              aria-label={`${node.label}. ${node.description}`}
              aria-pressed={isActive}
              onMouseEnter={() => setActiveNode(node.label)}
              onFocus={() => setActiveNode(node.label)}
              onMouseLeave={() => setActiveNode(null)}
              onBlur={() => setActiveNode(null)}
              className={`orbit-node absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-2 text-center text-[10px] font-semibold leading-4 shadow-sm transition-all duration-300 sm:px-3.5 sm:py-2.5 sm:text-[11px] ${
                isActive
                  ? "border-brand bg-brand text-white shadow-soft"
                  : "border-brand/10 bg-white text-ink-muted hover:border-brand/20 hover:text-brand"
              }`}
              style={{ top: `${node.y}%`, left: `${node.x}%` }}
            >
              {node.label}
            </button>
          );
        })}

        {activeNode && (
          <div className="absolute bottom-4 left-1/2 max-w-[180px] -translate-x-1/2 rounded-2xl border border-brand/10 bg-white/95 px-3 py-2 text-center text-[11px] font-medium text-ink shadow-soft sm:max-w-[220px] sm:px-4 sm:text-sm">
            {orbitNodes.find((node) => node.label === activeNode)?.description}
          </div>
        )}
      </div>
    </div>
  );
}

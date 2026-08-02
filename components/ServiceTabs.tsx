"use client";

import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/services";

const homeServices = services;

const visualMap: Record<string, { bars: string[]; accent: string }> = {
  "digital-marketing": {
    bars: ["Paid Media", "SEO", "CRO"],
    accent: "from-brand to-brand-soft",
  },
  "social-media-marketing": {
    bars: ["Content", "Community", "Reach"],
    accent: "from-[#1D5FE6] to-[#73A7FF]",
  },
  seo: {
    bars: ["Technical", "Content", "Authority"],
    accent: "from-[#0F4FD6] to-[#7FB6FF]",
  },
  "virtual-assistance": {
    bars: ["Inbox", "Ops", "Handover"],
    accent: "from-[#1259CC] to-[#92BFFF]",
  },
  "ai-automation": {
    bars: ["Workflow", "AI", "Ops"],
    accent: "from-[#0F4FD6] to-[#83B7FF]",
  },
  "crm-management": {
    bars: ["Pipeline", "Data", "Lifecycle"],
    accent: "from-[#1458C7] to-[#8FBFFF]",
  },
  "consulting-ops": {
    bars: ["Audit", "Dashboards", "SOPs"],
    accent: "from-[#0C4AC4] to-[#7FB1FF]",
  },
};

export default function ServiceTabs() {
  const [active, setActive] = useState(0);
  const s = homeServices[active];
  const visual = visualMap[s.id] ?? visualMap["digital-marketing"];

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
      <div className="flex flex-col gap-3" role="tablist" aria-label="Services">
        {homeServices.map((svc, i) => {
          const isActive = i === active;

          return (
            <button
              key={svc.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(i)}
              className={`group rounded-[1.25rem] border px-5 py-4 text-left transition-all duration-300 ${
                isActive
                  ? "border-brand/30 bg-brand-wash2 shadow-sm"
                  : "border-brand/10 bg-white hover:-translate-y-0.5 hover:border-brand/20"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className={`text-sm font-semibold ${isActive ? "text-brand" : "text-ink-faint"}`}>
                    {svc.number}
                  </div>
                  <div className="mt-1 text-[15px] font-semibold text-ink">{svc.name}</div>
                  <div className="mt-2 text-sm leading-6 text-ink-muted">
                    {svc.tagline}
                  </div>
                </div>
                <div className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "border-brand bg-brand text-white"
                    : "border-brand/10 bg-white text-brand"
                }`}>
                  ↗
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-[1.75rem] border border-brand/10 bg-white p-6 shadow-card sm:p-8" role="tabpanel">
        <div className={`rounded-[1.5rem] bg-gradient-to-br ${visual.accent} p-6 text-white sm:p-8`}>
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex rounded-full border border-white/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90">
              {s.category}
            </span>
            <span className="text-sm font-semibold text-white/80">{s.number}</span>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <h3 className="text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">{s.name}</h3>
              <p className="mt-4 max-w-md text-[15px] leading-7 text-white/85">{s.tagline}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white/90">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[1.25rem] border border-white/20 bg-white/10 p-4">
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.24em] text-white/80">
                <span>Connected</span>
                <span>System</span>
              </div>
              <div className="mt-4 flex flex-col gap-2">
                {visual.bars.map((bar) => (
                  <div key={bar} className="rounded-2xl border border-white/20 bg-white/10 px-3 py-2 text-sm font-medium text-white/90">
                    {bar}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/services" className="btn bg-white text-brand hover:bg-brand-wash">
              Explore Service
            </Link>
            <Link href={`/services#${s.id}`} className="text-sm font-medium text-white/90 hover:text-white">
              View details ↗
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

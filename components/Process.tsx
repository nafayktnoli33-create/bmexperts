"use client";

import { useState } from "react";

const steps = [
  {
    number: "01",
    title: "Understand the business.",
    description:
      "We start with your goals, audience, current systems and the challenges slowing growth down.",
  },
  {
    number: "02",
    title: "Identify what matters.",
    description:
      "We prioritize opportunities and define the right mix of marketing, automation, CRM and operational support.",
  },
  {
    number: "03",
    title: "Create the system.",
    description:
      "We turn the strategy into practical campaigns, workflows, processes and connected digital experiences.",
  },
  {
    number: "04",
    title: "Put it into action.",
    description:
      "We activate the right channels and workflows while keeping the experience consistent across the growth system.",
  },
  {
    number: "05",
    title: "Keep improving.",
    description:
      "We review performance, learn from what happens and refine the system as the business evolves.",
  },
];

export default function Process() {
  const [activeStep, setActiveStep] = useState(2);

  return (
    <section id="process" className="bg-brand-wash py-20 sm:py-24">
      <div className="container-site">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">HOW WE WORK</p>
          <h2 className="h2 mt-4">From strategy to a system that works.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-body">
            We start with the business, identify what matters most, build the right system and continuously improve it.
          </p>
        </div>

        <div className="mt-14 hidden lg:block">
          <div className="relative rounded-[2rem] border border-brand/10 bg-white/70 p-8 shadow-soft">
            <div className="absolute left-12 right-12 top-[5.2rem] h-px bg-gradient-to-r from-brand/20 via-brand/60 to-brand/20" aria-hidden="true" />
            <ol className="relative grid grid-cols-5 gap-4">
              {steps.map((step, index) => {
                const isActive = index === activeStep;

                return (
                  <li key={step.number} className="relative">
                    <button
                      type="button"
                      onClick={() => setActiveStep(index)}
                      aria-pressed={isActive}
                      className={`group flex h-full w-full flex-col rounded-[1.5rem] border px-5 py-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                        isActive
                          ? "border-brand/30 bg-white shadow-card"
                          : "border-brand/10 bg-brand-wash/70 hover:border-brand/20 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <span className={`text-[2.1rem] font-semibold leading-none tracking-[-0.03em] ${isActive ? "text-brand" : "text-ink"}`}>
                          {step.number}
                        </span>
                        <span className={`mt-1 h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                          isActive
                            ? "border-brand bg-brand"
                            : "border-brand/30 bg-brand/20 group-hover:bg-brand/40"
                        }`} aria-hidden="true" />
                      </div>
                      <div className="mt-6">
                        <h3 className={`text-lg font-semibold ${isActive ? "text-ink" : "text-ink"}`}>
                          {step.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-ink-muted">
                          {step.description}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div className="mt-10 lg:hidden">
          <ol className="relative space-y-4">
            <div className="absolute left-[1.05rem] top-2 bottom-2 w-px bg-brand/20" aria-hidden="true" />
            {steps.map((step, index) => {
              const isActive = index === activeStep;

              return (
                <li key={step.number}>
                  <button
                    type="button"
                    onClick={() => setActiveStep(index)}
                    aria-pressed={isActive}
                    className={`group relative flex w-full items-start gap-4 rounded-[1.25rem] border px-4 py-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                      isActive
                        ? "border-brand/30 bg-white shadow-card"
                        : "border-brand/10 bg-white/80 hover:border-brand/20"
                    }`}
                  >
                    <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${
                      isActive
                        ? "border-brand bg-brand text-white"
                        : "border-brand/20 bg-brand-wash text-brand"
                    }`}>
                      {step.number}
                    </span>
                    <span className="min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand/80">
                        {step.number}
                      </span>
                      <h3 className="mt-2 text-base font-semibold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-ink-muted">
                        {step.description}
                      </p>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

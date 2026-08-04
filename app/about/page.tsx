import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "About BM Experts | Digital Growth & Automation",
  description:
    "Learn how BM Experts connects digital marketing, automation, CRM and operational support into one practical growth system.",
};

const principles = [
  {
    number: "01",
    title: "Understand",
    text: "Start with the business, audience, goals and bottlenecks.",
  },
  {
    number: "02",
    title: "Connect",
    text: "Bring marketing, customer management and automation into one system.",
  },
  {
    number: "03",
    title: "Measure",
    text: "Track meaningful performance rather than vanity metrics.",
  },
  {
    number: "04",
    title: "Improve",
    text: "Continuously optimize what is working and refine what is not.",
  },
];

const reasons = [
  {
    title: "One Connected System",
    text: "Multiple growth functions working together instead of disconnected vendors.",
  },
  {
    title: "Practical Automation",
    text: "Use automation where it genuinely saves time and improves consistency.",
  },
  {
    title: "Clear Performance",
    text: "Focus on measurable outcomes and useful reporting.",
  },
  {
    title: "Built to Scale",
    text: "Create systems that can evolve as the business grows.",
  },
];

const values = [
  {
    title: "Clarity",
    text: "We make complex digital systems easier to understand.",
  },
  {
    title: "Consistency",
    text: "Growth comes from repeatable systems, not random activity.",
  },
  {
    title: "Ownership",
    text: "We take responsibility for the work and its outcomes.",
  },
  {
    title: "Adaptability",
    text: "We improve systems as businesses, customers and technology change.",
  },
];

const serviceHighlights = services.filter(
  (service) => service.id !== "consulting-ops"
);

export default function AboutPage() {
  return (
    <>
      <section className="bg-hero-glow pb-20 pt-32 sm:pt-40">
        <div className="container-site grid gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div>
            <p className="eyebrow">ABOUT BM EXPERTS</p>
            <h1 className="h1 mt-6">
              Building the systems behind better growth.
            </h1>
            <p className="mt-6 max-w-2xl text-body">
              BM Experts brings digital marketing, social media, SEO, AI
              automation, virtual assistance and CRM together into one connected
              growth system.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                Let&apos;s Work Together
              </Link>
              <Link href="/services" className="btn-outline">
                Explore Our Services
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="panel overflow-hidden p-6 sm:p-8">
              <div className="rounded-[1.5rem] border border-brand/10 bg-brand-wash p-6 sm:p-8">
                <div className="flex items-center gap-3 text-sm font-semibold text-brand">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                  Connected growth system
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {[
                    "Marketing",
                    "Automation",
                    "CRM",
                    "Operations",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-brand/10 bg-white px-4 py-4 shadow-sm"
                    >
                      <p className="text-sm font-semibold text-ink">{item}</p>
                      <p className="mt-1 text-sm text-ink-muted">
                        Working together, not in isolation.
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex items-center gap-3 rounded-2xl border border-brand/10 bg-white/80 px-4 py-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                    BM
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      One team, one operating rhythm
                    </p>
                    <p className="text-sm text-ink-muted">
                      Designed to support growth without unnecessary complexity.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <p className="eyebrow">Who We Are</p>
            <h2 className="h2 mt-4">A connected partner for modern growth.</h2>
          </div>
          <div className="panel p-8 sm:p-10">
            <p className="text-body">
              BM Experts works with businesses that need more than isolated
              services. We help bring marketing, automation, customer
              management and operational support into a single, practical
              system that is easier to run and easier to scale.
            </p>
            <p className="mt-5 text-body">
              Our work is grounded in clarity, execution and steady
              improvement. We focus on making the day-to-day business engine
              more reliable while helping growth move forward with less friction.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-wash py-20">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="eyebrow">What We Do</p>
            <h2 className="h2 mt-4">A practical range of capabilities, connected by one approach.</h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {serviceHighlights.map((service) => (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="group panel p-6 text-left hover:-translate-y-1"
              >
                <p className="text-sm font-semibold text-brand">{service.number}</p>
                <h3 className="mt-3 text-xl font-semibold text-ink">
                  {service.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">
                  {service.tagline}
                </p>
                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-brand">
                  Learn more
                  <span className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="eyebrow">Our Approach</p>
            <h2 className="h2 mt-4">How We Think About Growth</h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {principles.map((principle) => (
              <div key={principle.number} className="panel p-7">
                <p className="text-sm font-semibold text-brand">{principle.number}</p>
                <h3 className="mt-3 text-xl font-semibold text-ink">
                  {principle.title}
                </h3>
                <p className="mt-3 text-body">{principle.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-wash py-20">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="eyebrow">Why BM Experts</p>
            <h2 className="h2 mt-4">Built for practical growth, not noise.</h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {reasons.map((reason) => (
              <div key={reason.title} className="panel p-7">
                <h3 className="text-xl font-semibold text-ink">{reason.title}</h3>
                <p className="mt-3 text-body">{reason.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-site">
          <div className="panel overflow-hidden p-8 sm:p-10 lg:p-12">
            <div className="max-w-2xl">
              <p className="eyebrow">Built Around Better Work</p>
              <h2 className="h2 mt-4">Values that keep the work clear and useful.</h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {values.map((value) => (
                <div key={value.title} className="rounded-3xl border border-brand/10 bg-brand-wash p-6">
                  <h3 className="text-lg font-semibold text-ink">{value.title}</h3>
                  <p className="mt-3 text-body">{value.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-site">
          <div className="rounded-[2rem] border border-brand/10 bg-brand-gradient p-8 text-white sm:p-10 lg:p-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/80">
                Ready to build better?
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
                Ready to build a better growth system?
              </h2>
              <p className="mt-4 text-base leading-7 text-white/85">
                Tell us where your business is stuck and let&apos;s explore what could work better.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn bg-white text-brand hover:bg-brand-wash">
                Book a Meeting
              </Link>
              <Link href="/contact" className="btn border border-white/40 text-white hover:bg-white/10">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

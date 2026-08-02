import Link from "next/link";
import Orbit from "@/components/Orbit";
import TickerBand from "@/components/TickerBand";
import ServiceTabs from "@/components/ServiceTabs";
import CTABand from "@/components/CTABand";
import Process from "@/components/Process";
import { posts } from "@/lib/posts";

const stats = [
  { value: "+218%", label: "Qualified Leads", note: "For a B2B services client in six months" },
  { value: "31 hrs", label: "Saved Weekly", note: "After automating intake and reporting" },
  { value: "4.9/5", label: "Client Rating", note: "Across 120+ delivered engagements" },
];

const steps = [
  {
    n: "01",
    title: "Audit",
    text: "We map your funnel, tools, team load and leak points — then quantify the gap.",
  },
  {
    n: "02",
    title: "Build",
    text: "Campaigns, CRM, automations and assistants deploy as one connected system.",
  },
  {
    n: "03",
    title: "Scale",
    text: "Weekly reporting, iteration and a dedicated pod that owns the outcome.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-glow pb-20 pt-32 sm:pt-40 lg:pt-44">
        <div className="absolute right-[-6%] top-[-8%] h-64 w-64 rounded-full bg-brand/8 blur-3xl" aria-hidden />
        <div className="container-site grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="max-w-2xl">
            <span className="hero-animate-1 inline-flex items-center gap-3 rounded-full border border-brand/10 bg-white px-4 py-1.5 text-sm font-medium text-brand shadow-sm">
              DIGITAL GROWTH SYSTEM
            </span>
            <h1 className="hero-animate-2 h1 mt-6">
              One system. Every part of your digital growth.
            </h1>
            <p className="hero-animate-3 mt-6 max-w-xl text-lg leading-8 text-ink-muted">
              BM Experts brings digital marketing, social media, SEO, AI
              automation, virtual assistance and CRM into one connected growth
              system.
            </p>
            <div className="hero-animate-4 mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                Book a Free Growth Audit
              </Link>
              <Link href="/services" className="btn-outline">
                Explore Our Services
              </Link>
            </div>
          </div>
          <div className="hero-animate-5">
            <Orbit />
          </div>
        </div>

        {/* Stats */}
        <div className="container-site mt-20 grid gap-10 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-bold text-brand">{s.value}</p>
              <p className="mt-1 text-lg font-semibold">{s.label}</p>
              <p className="mt-1 text-sm text-ink-muted">{s.note}</p>
            </div>
          ))}
        </div>
      </section>

      <TickerBand />

      <section className="border-y border-brand/10 bg-white py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="max-w-2xl">
            <p className="eyebrow">WHY BM EXPERTS</p>
            <h2 className="h2 mt-4">
              Your growth shouldn&apos;t live in disconnected tools.
            </h2>
            <p className="mt-5 text-body">
              Marketing, automation, customer management and operational support
              work better when they are connected. BM Experts brings the right
              capabilities together into one practical growth system.
            </p>

            <div className="mt-8 rounded-[2rem] border border-brand/10 bg-brand-wash p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-brand/10 bg-white/80 px-4 py-3 text-sm font-semibold text-ink">
                <span>Disconnected</span>
                <span className="text-ink-faint">vs</span>
                <span className="text-brand">BM Experts</span>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center">
                <div className="rounded-2xl border border-brand/10 bg-white p-4 shadow-sm">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink-faint">
                    Fragmented
                  </p>
                  <div className="mt-3 flex flex-col gap-2">
                    {['Marketing', 'CRM', 'Automation', 'Operations'].map((item) => (
                      <div key={item} className="rounded-2xl border border-brand/10 bg-brand-wash px-3 py-2 text-sm font-medium text-ink-muted">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="hidden md:block">
                  <div className="flex flex-col items-center gap-2">
                    <div className="h-9 w-0.5 bg-brand/40" />
                    <div className="rounded-full border border-brand/20 bg-white px-3 py-2 text-sm font-semibold text-brand">
                      Connected
                    </div>
                    <div className="h-9 w-0.5 bg-brand/40" />
                  </div>
                </div>

                <div className="rounded-2xl border border-brand/10 bg-white p-4 shadow-sm">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink-faint">
                    Integrated
                  </p>
                  <div className="mt-3 flex flex-col gap-2">
                    {['Marketing', 'Automation', 'CRM', 'Operations'].map((item) => (
                      <div key={item} className="rounded-2xl border border-brand/10 bg-white px-3 py-2 text-sm font-medium text-brand">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                number: '01',
                title: 'One Connected System',
                text: 'Bring digital marketing, social media, SEO, CRM and automation into a coordinated growth approach.',
              },
              {
                number: '02',
                title: 'Practical Automation',
                text: 'Use AI and automation to reduce repetitive work, improve consistency and create more efficient workflows.',
              },
              {
                number: '03',
                title: 'Clear Priorities',
                text: 'Focus effort on the channels, workflows and customer touchpoints that matter most to the business.',
              },
              {
                number: '04',
                title: 'Built to Evolve',
                text: 'Build flexible systems that can adapt as your business, customers and technology change.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="group rounded-[1.5rem] border border-brand/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-card"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-brand">{card.number}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-wash text-sm font-semibold text-brand transition-transform duration-300 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-ink">{card.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink-muted">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services tabs */}
      <section className="py-20">
        <div className="container-site">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow">What we Serve</p>
              <h2 className="h2 mt-3">
                One operating system, leading many services
              </h2>
            </div>
            <p className="text-ink-muted">
              Hire them separately and you get vendors. Run them together and
              you get compounding leverage — that&apos;s the whole point of BM
              Experts.
            </p>
          </div>
          <div className="mt-12">
            <ServiceTabs />
          </div>
        </div>
      </section>

      <Process />

      {/* Testimonial + blog */}
      <section className="py-20">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Signal</p>
            <blockquote className="mt-5 text-3xl font-bold leading-snug tracking-[-0.02em] sm:text-4xl">
              “We replaced three vendors and two hires with{" "}
              <span className="text-brand">one BM Experts pod</span> — and our
              pipeline doubled in a quarter.”
            </blockquote>
            <div className="mt-7 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                SR
              </span>
              <div>
                <p className="font-semibold">S. Rehman</p>
                <p className="text-sm text-ink-muted">Founder, B2B services firm</p>
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow">From the blog</p>
            <div className="mt-5 flex flex-col gap-3">
              {posts.slice(0, 4).map((p) => (
                <Link
                  key={p.slug}
                  href={`/blogs/${p.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-brand-wash3 bg-white px-5 py-4 shadow-card transition-colors hover:border-brand/30"
                >
                  <span className="flex items-center gap-4">
                    <span className="hidden shrink-0 rounded-full bg-brand-wash2 px-3 py-1 text-xs font-medium text-brand sm:inline-flex">
                      {p.category}
                    </span>
                    <span className="text-[15px] font-medium leading-snug">
                      {p.title}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-4 text-xs text-ink-muted">
                    {p.minutes} min
                    <Arrow />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title={
          <>
            Hand over the busywork.
            <br />
            Keep the growth.
          </>
        }
        text="Tell us where you're stuck. You'll get a free 20-minute growth and automation audit — with the three fixes we'd ship first."
      />
    </>
  );
}

function Dot() {
  return <span className="text-ink-faint">·</span>;
}

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden className="text-brand transition-transform group-hover:translate-x-0.5">
      <path d="M3 9h11M10 4.5L14.5 9 10 13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

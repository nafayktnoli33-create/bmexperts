import type { Metadata } from "next";
import Link from "next/link";
import TickerBand from "@/components/TickerBand";
import CTABand from "@/components/CTABand";
import { plans, services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Digital marketing, social media, virtual assistance, automation, CRM and consulting — run together as one system.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero-glow pb-16 pt-36 sm:pt-40">
        <div className="container-site">
          <span className="inline-flex items-center gap-3 rounded-full bg-white px-4 py-1.5 text-sm text-brand shadow-nav">
            Marketing <span className="text-ink-faint">·</span> System{" "}
            <span className="text-ink-faint">·</span> Support
          </span>
          <h1 className="h1 mt-7">
            <span className="text-brand">One operating system,</span>
            <br />
            leading many services
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted">
            Hire them separately and you get vendors. Run them together and you
            get compounding leverage — that&apos;s the whole point of BM
            Experts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">
              Get a free audit
            </Link>
            <Link href="/blogs" className="btn-outline">
              Read our thinking
            </Link>
          </div>
        </div>
      </section>

      <TickerBand />

      {/* Service detail sections */}
      <section className="py-20">
        <div className="container-site flex flex-col gap-20">
          {services.slice(0, 6).map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="grid gap-8 scroll-mt-28 lg:grid-cols-[1fr_1.15fr] lg:gap-14"
            >
              <div>
                <p className="text-4xl font-bold text-brand-chip">{s.number}</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                  {s.name}
                </h2>
                <p className="mt-4 max-w-sm leading-relaxed text-ink-muted">
                  {s.tagline}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-4xl bg-brand-wash p-7 sm:p-9">
                <p className="text-sm font-medium text-brand">What you get</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {s.whatYouGet.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-[15px]">
                      <Check />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-brand/10 pt-5">
                  <p className="text-sm font-medium text-brand">Outcome</p>
                  <p className="mt-1 font-semibold">{s.outcome}</p>
                </div>
                <Link href="/contact" className="btn-primary mt-6">
                  Start with {s.shortName}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Plans */}
      <section className="pb-20">
        <div className="container-site">
          <h2 className="h2">Three ways to plug us in</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`flex flex-col rounded-4xl border p-7 ${
                  p.highlighted
                    ? "border-transparent bg-brand text-white shadow-card"
                    : "border-brand-wash3 bg-white shadow-card"
                }`}
              >
                <p className={`text-sm ${p.highlighted ? "text-white/75" : "text-brand"}`}>
                  {p.label}
                </p>
                <h3 className="mt-2 text-3xl font-bold tracking-tight">{p.name}</h3>
                <p className={`mt-3 text-[15px] leading-relaxed ${p.highlighted ? "text-white/85" : "text-ink-muted"}`}>
                  {p.description}
                </p>
                <ul className="mt-5 flex flex-col gap-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-[15px]">
                      <Check inverted={p.highlighted} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`btn mt-7 ${
                    p.highlighted
                      ? "bg-white text-brand hover:bg-brand-wash"
                      : "border border-brand/25 text-brand hover:border-brand/50"
                  }`}
                >
                  Talk to us
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title={
          <>
            Not sure which track
            <br />
            to start with?
          </>
        }
        text="Send us your current setup. We'll tell you which service returns the most in the first 30 days — free, no pitch deck."
      />
    </>
  );
}

function Check({ inverted = false }: { inverted?: boolean }) {
  return (
    <span
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
        inverted ? "bg-white/20" : "bg-brand"
      }`}
      aria-hidden
    >
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <path d="M1.5 5.2l2.3 2.3 4.7-4.8" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

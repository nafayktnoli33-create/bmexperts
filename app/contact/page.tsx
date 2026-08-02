import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";
import { company } from "@/lib/services";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Tell us where you're stuck. You'll get a free 20-minute growth and automation audit — with the three fixes we'd ship first.",
};

const nextSteps = [
  {
    title: "Reply in 1 hour",
    text: "A pod lead answers with two call slots",
  },
  {
    title: "20-min audit",
    text: "We map your funnel, tools and biggest leak.",
  },
  {
    title: "Fix plan",
    text: "You get the three fixes we'd ship first — yours to keep.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-hero-glow pb-20 pt-36 sm:pt-40">
        <div className="container-site">
          <span className="inline-flex rounded-full bg-white px-4 py-1.5 text-sm tracking-wide text-brand shadow-nav">
            Start Here
          </span>
          <h1 className="h1 mt-7">
            Tell us where <span className="text-brand">you&apos;re stuck.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
            You&apos;ll get a free 20-minute growth and automation audit — with
            the three fixes we&apos;d ship first. No decks, no pressure
          </p>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
            <ContactForm />

            <div className="flex flex-col gap-8">
              <div className="rounded-4xl bg-brand-gradient p-8 text-white">
                <p className="text-sm text-white/75">Direct lines</p>
                <p className="mt-5 text-sm text-white/75">Email</p>
                <a
                  href={`mailto:${company.email}`}
                  className="mt-1 block text-xl font-bold hover:underline"
                >
                  {company.email}
                </a>
                <p className="mt-1 text-sm text-white/75">{company.replySla}.</p>
                <p className="mt-5 text-sm text-white/75">Phone</p>
                <a
                  href={`tel:${company.phone}`}
                  className="mt-1 block text-xl font-bold hover:underline"
                >
                  {company.phoneDisplay}
                </a>
                <p className="mt-1 text-sm text-white/75">{company.hours}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-brand">What happens next</p>
                <ul className="mt-4 flex flex-col gap-5">
                  {nextSteps.map((s) => (
                    <li key={s.title} className="flex gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand" aria-hidden>
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M1.5 5.2l2.3 2.3 4.7-4.8" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <div>
                        <p className="font-semibold">{s.title}</p>
                        <p className="text-sm text-ink-muted">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQ />
    </>
  );
}

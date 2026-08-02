import Link from "next/link";
import { company } from "@/lib/services";

export default function CTABand({
  title,
  text,
}: {
  title: React.ReactNode;
  text: string;
}) {
  return (
    <section className="container-site pb-20">
      <div className="grid gap-10 rounded-4xl bg-brand-gradient p-8 text-white sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <p className="text-sm text-white/70">Next Step</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-lg text-white/85">{text}</p>
        </div>
        <div className="flex flex-col gap-3 lg:items-stretch">
          <Link
            href="/contact"
            className="btn bg-white text-brand hover:bg-brand-wash"
          >
            Contact Us
          </Link>
          <a
            href={`tel:${company.phone}`}
            className="btn border border-white/50 text-white hover:bg-white/10"
          >
            {company.phoneDisplay}
          </a>
          <p className="text-center text-sm text-white/70">{company.replySla}</p>
        </div>
      </div>
    </section>
  );
}

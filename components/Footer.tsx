import Link from "next/link";
import { company } from "@/lib/services";

export default function Footer() {
  return (
    <footer className="border-t border-brand-wash3 bg-brand-wash">
      <div className="container-site flex flex-col items-start justify-between gap-8 py-12 md:flex-row md:items-center">
        <div>
          <p className="text-xl font-extrabold tracking-tight text-brand">
            BM<span className="text-ink">.</span>{" "}
            <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-ink-muted">
              Experts
            </span>
          </p>

          <div className="mt-6 text-center md:text-left">
  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand">
    Our Motto
  </p>

  <h3 className="mt-3 text-3xl font-bold italic text-ink">
    The Riches Are In The Niches
  </h3>
</div>
        </div>

        <nav
          className="flex flex-wrap gap-x-8 gap-y-3 text-sm"
          aria-label="Footer"
        >
          <Link href="/" className="text-ink-muted hover:text-brand">
            Home
          </Link>
          <Link href="/services" className="text-ink-muted hover:text-brand">
            Services
          </Link>
          <Link href="/blogs" className="text-ink-muted hover:text-brand">
            Blogs
          </Link>
          <Link href="/contact" className="text-ink-muted hover:text-brand">
            Contact Us
          </Link>
        </nav>

        <div className="text-sm text-ink-muted">
          <a
            href={`mailto:${company.email}`}
            className="block font-medium text-ink hover:text-brand"
          >
            {company.email}
          </a>
        </div>
      </div>

      <div className="container-site py-5">
      

        <p className="text-xs text-ink-faint">
          © {new Date().getFullYear()} BM Experts. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
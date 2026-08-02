"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const desktopLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: null, label: "Process" },
  { href: null, label: "Case Studies" },
  { href: "/blogs", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

const mobileLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blogs", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-brand/10 bg-white/90 backdrop-blur">
      <div className="container-site py-4">
        <div className="relative flex items-center justify-between rounded-full border border-brand/10 bg-white/90 px-4 py-3 shadow-nav sm:px-6">
          <Link href="/" className="flex items-center gap-2" aria-label="BM Experts home">
            <BMLogo />
          </Link>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex" aria-label="Main">
            {desktopLinks.map((link) => {
              if (!link.href) {
                return (
                  <span
                    key={link.label}
                    className="cursor-default rounded-full px-5 py-2 text-[15px] text-ink-faint"
                    aria-disabled="true"
                  >
                    {link.label}
                  </span>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-5 py-2 text-[15px] transition-colors ${
                    isActive(link.href)
                      ? "bg-brand-wash2 font-medium text-brand"
                      : "text-ink-muted hover:bg-brand-wash hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact" className="btn-primary hidden md:inline-flex">
              Book a call
            </Link>
            <button
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand/20 text-brand transition-colors hover:bg-brand-wash focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 md:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label="Toggle menu"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                {open ? (
                  <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                ) : (
                  <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <div className="mt-2 rounded-[1.5rem] border border-brand/10 bg-white p-3 shadow-card md:hidden">
            {mobileLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block rounded-2xl px-4 py-3 text-[15px] ${
                  isActive(link.href)
                    ? "bg-brand-wash2 font-medium text-brand"
                    : "text-ink-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">
              Book a call
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

function BMLogo() {
  return (
    <span className="flex flex-col items-start leading-none">
      <span className="text-2xl font-extrabold tracking-tight text-brand">
        BM<span className="text-ink">.</span>
      </span>
      <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-ink-muted">
        Experts
      </span>
    </span>
  );
}

"use client";

import { useState } from "react";

const serviceOptions = [
  "Digital Marketing",
  "Social Media Marketing",
  "Virtual Assistance",
  "Automation",
  "CRM",
  "Consulting and OPs",
];

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [selected, setSelected] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  function toggle(s: string) {
    setSelected((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      fullName: String(data.get("fullName") || ""),
      email: String(data.get("email") || ""),
      company: String(data.get("company") || ""),
      phone: String(data.get("phone") || ""),
      services: selected,
      message: String(data.get("message") || ""),
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("sent");
      form.reset();
      setSelected([]);
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-3xl border border-brand-wash3 bg-white p-8 shadow-card">
        <p className="eyebrow">Audit request</p>
        <h3 className="mt-3 text-2xl font-bold">Request received.</h3>
        <p className="mt-2 text-ink-muted">
          A pod lead will reply within 1 business hour with two call slots.
        </p>
        <button className="btn-outline mt-6" onClick={() => setStatus("idle")}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-brand-wash3 bg-white p-6 shadow-card sm:p-8"
      noValidate
    >
      <p className="eyebrow">Audit request</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" name="fullName" placeholder="Your name" required />
        <Field label="Email" name="email" type="email" placeholder="Your Email" required />
        <Field label="Company" name="company" placeholder="Company name" />
        <Field label="Phone" name="phone" placeholder="Optional" />
      </div>

      <p className="mt-6 text-sm font-medium text-brand">Services you need</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {serviceOptions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => toggle(s)}
            aria-pressed={selected.includes(s)}
            className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
              selected.includes(s)
                ? "border-brand bg-brand-wash2 text-brand"
                : "border-brand-wash3 text-ink-muted hover:border-brand/30"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <label className="mt-6 block text-sm font-medium text-brand" htmlFor="message">
        What&apos;s slowing you down?
      </label>
      <textarea
        id="message"
        name="message"
        rows={4}
        placeholder="Leads, Manual work, Messy CRM..."
        className="mt-2 w-full rounded-2xl border border-brand-wash3 px-4 py-3 text-[15px] outline-none placeholder:text-ink-faint focus:border-brand"
      />

      {status === "error" && (
        <p className="mt-3 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary mt-5 w-full disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Request my free audit"}
      </button>
      <p className="mt-3 text-center text-sm text-ink-muted">
        We never share your details. Ever.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full rounded-full border border-brand-wash3 px-4 py-2.5 text-[15px] outline-none placeholder:text-ink-faint focus:border-brand"
      />
    </div>
  );
}

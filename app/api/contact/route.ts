import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Lead = {
  fullName: string;
  email: string;
  company?: string;
  phone?: string;
  services?: string[];
  message?: string;
};

function validate(body: unknown): { lead?: Lead; error?: string } {
  if (typeof body !== "object" || body === null) return { error: "Invalid request body." };
  const b = body as Record<string, unknown>;

  const fullName = typeof b.fullName === "string" ? b.fullName.trim() : "";
  const email = typeof b.email === "string" ? b.email.trim() : "";
  const company = typeof b.company === "string" ? b.company.trim() : "";
  const phone = typeof b.phone === "string" ? b.phone.trim() : "";
  const message = typeof b.message === "string" ? b.message.trim() : "";
  const services = Array.isArray(b.services)
    ? b.services.filter((s): s is string => typeof s === "string").slice(0, 10)
    : [];

  if (!fullName || fullName.length < 2) return { error: "Please enter your full name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Please enter a valid email address." };
  if (fullName.length > 120 || email.length > 200 || company.length > 200 || phone.length > 50 || message.length > 5000) {
    return { error: "One of the fields is too long." };
  }

  return { lead: { fullName, email, company, phone, services, message } };
}

// Naive in-memory rate limit (per serverless instance) to slow abuse.
const hits = new Map<string, { count: number; ts: number }>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const rec = hits.get(ip);
  if (!rec || now - rec.ts > 60_000) {
    hits.set(ip, { count: 1, ts: now });
    return false;
  }
  rec.count += 1;
  return rec.count > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const { lead, error } = validate(body);
  if (error || !lead) {
    return NextResponse.json({ error }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "BM Experts <onboarding@resend.dev>";

  if (apiKey && to) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: lead.email,
          subject: `New audit request — ${lead.fullName}${lead.company ? ` (${lead.company})` : ""}`,
          text: [
            `Name: ${lead.fullName}`,
            `Email: ${lead.email}`,
            `Company: ${lead.company || "—"}`,
            `Phone: ${lead.phone || "—"}`,
            `Services: ${lead.services?.length ? lead.services.join(", ") : "—"}`,
            "",
            "Message:",
            lead.message || "—",
          ].join("\n"),
        }),
      });
      if (!res.ok) {
        const detail = await res.text();
        console.error("Resend error:", res.status, detail);
        return NextResponse.json(
          { error: "We could not send your request right now. Please email us directly." },
          { status: 502 }
        );
      }
    } catch (e) {
      console.error("Resend request failed:", e);
      return NextResponse.json(
        { error: "We could not send your request right now. Please email us directly." },
        { status: 502 }
      );
    }
  } else {
    // Email not configured yet — log the lead so it is visible in server logs
    // (e.g. Vercel function logs) instead of silently dropping it.
    console.log("[lead] (email not configured)", JSON.stringify(lead));
  }

  return NextResponse.json({ ok: true });
}

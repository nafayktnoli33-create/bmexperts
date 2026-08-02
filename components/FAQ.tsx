const faqs = [
  {
    q: "How fast can we start?",
    a: "Most engagements kick off within 5 business days of the audit call — onboarding, access and SOPs happen in week one.",
  },
  {
    q: "Do you lock us into contracts?",
    a: "No long lock-ins. We work on rolling monthly terms after an initial 60-day build window.",
  },
  {
    q: "Can we start with one service?",
    a: "Yes. Many clients start with automation or virtual assistance, then add marketing once the system is stable.",
  },
  {
    q: "Which tools do you work in?",
    a: "HubSpot, Zoho, GoHighLevel, Zapier, Make, n8n, Meta and Google Ads, plus whatever stack you already run.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-brand-wash py-20">
      <div className="container-site">
        <p className="eyebrow">Before you ask</p>
        <h2 className="h2 mt-3">Common Questions</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-3xl border border-brand-wash3 bg-white p-6 shadow-card">
              <h3 className="text-lg font-semibold">{f.q}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export type Post = {
  slug: string;
  title: string;
  category: "Automation" | "CRM" | "Marketing" | "Virtual Assistance";
  excerpt: string;
  date: string;
  minutes: number;
  featured?: boolean;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "7-workflows-every-service-business-should-automate-first",
    title: "The 7 workflows every service business should automate first",
    category: "Automation",
    excerpt:
      "Most teams automate the wrong thing first. Here is the order that actually returns hours in week one.",
    date: "2026-07-31",
    minutes: 6,
    featured: true,
    body: [
      "Most teams start automating where the excitement is — AI content, chatbots, fancy dashboards. The problem: none of those return hours in week one. The workflows that do are boring, repetitive and already documented in someone's head.",
      "Start with lead intake. Every enquiry that arrives by email, form or DM should land in one pipeline with the same fields, tagged by source, with an owner assigned automatically. This single workflow removes the most common leak in service businesses: the lead nobody replied to.",
      "Second is meeting scheduling and follow-up. Confirmations, reminders, no-show rebooking and post-call notes are pure calendar plumbing. Third is proposal and invoice generation from CRM data — if a human is copy-pasting names into templates, that is a workflow, not a job.",
      "Four through seven: client onboarding checklists, weekly reporting pulls, review requests after delivery, and internal handoffs between sales and delivery. Each one is small; together they routinely return 10+ hours a week for a five-person team.",
      "The rule we apply with every client: automate what happens every week before what happens every quarter. Frequency beats sophistication.",
    ],
  },
  {
    slug: "why-your-timeline-is-lying-to-you",
    title: "Why your timeline is lying to you-and how to fix the data",
    category: "CRM",
    excerpt:
      "Stale stages, optimistic close dates and duplicate records turn your forecast into fiction.",
    date: "2026-07-31",
    minutes: 5,
    body: [
      "Open your CRM and look at the close dates on open deals. If more than a third of them are in the past, your pipeline is not a forecast — it is a graveyard with optimistic signage.",
      "Timelines lie for three reasons: stages that nobody updates, close dates set at creation and never revised, and duplicate records splitting one real opportunity into two half-truths.",
      "The fix is structural, not motivational. Make stage changes the only way work moves forward — proposals can only be generated from deals in the right stage. Auto-expire close dates that pass, forcing an owner decision. And run a dedupe pass monthly with merge rules agreed in advance.",
      "Once the data is honest, weighted pipeline actually means something, and the weekly forecast meeting stops being a negotiation and starts being arithmetic.",
    ],
  },
  {
    slug: "paid-media-2026-creative-volume-beats-targeting",
    title: "Paid media in 2026: creative volume beats targeting",
    category: "Marketing",
    excerpt:
      "Platform algorithms already know who to show your ad to. Your job is to give them enough.",
    date: "2026-07-31",
    minutes: 6,
    body: [
      "The targeting era is over. Meta and Google's delivery systems now out-target any manually built audience — what they cannot do is invent creative for you.",
      "The accounts winning right now share one trait: volume. Not volume of spend — volume of distinct creative concepts entering the account each month. Ten variations of one idea is one idea. Ten ideas is a testing program.",
      "Our working structure: three concepts per week per active offer, mixed across formats — static, short-form video and carousel. Kill anything below the account average after enough spend to judge, and rebuild from the winners' hooks.",
      "Creative is the new targeting. Budget follows performance automatically; ideas do not. That is where the human work now lives.",
    ],
  },
  {
    slug: "what-a-great-virtual-assistant-should-own-in-30-days",
    title: "What a great virtual assistant should own in the first 30 days",
    category: "Virtual Assistance",
    excerpt:
      "Delegation fails without a handover plan. Here is the 30-days ramp we run for clients.",
    date: "2026-07-31",
    minutes: 5,
    body: [
      "Most VA engagements fail in the first month, and it is almost never the assistant's fault. It is the absence of a handover plan.",
      "Week one is observation and access: inbox rules, calendar patterns, tool logins, and a shared doc where every recurring task gets written down as the founder does it.",
      "Week two, the assistant takes the inbox and calendar with daily handover notes. Week three adds research, data entry and client follow-up. Week four, the assistant writes the SOPs themselves — if they can document it, they own it.",
      "By day 30 the test is simple: can the founder disappear for two days without anything leaking? If yes, the ramp worked. If no, the gap is in the SOPs, not the person.",
    ],
  },
  {
    slug: "five-number-dashboard-every-founder-needs",
    title: "The five-number dashboard every founder actually needs",
    category: "CRM",
    excerpt: "Most dashboards report activity. These five numbers report health.",
    date: "2026-07-31",
    minutes: 5,
    body: [
      "Dashboards fail when they answer 'what happened' instead of 'are we healthy'. Activity metrics — posts published, calls made, emails sent — feel productive and predict nothing.",
      "The five numbers that do: qualified leads per week, cost per qualified lead, proposal-to-close rate, revenue per delivery hour, and net revenue retention. Every one of them moves when the business moves, and none of them can be gamed by working harder on the wrong thing.",
      "Put them on one screen, updated automatically, reviewed at the same time every week. If a number needs a meeting to explain, the metric is wrong or the data is.",
    ],
  },
  {
    slug: "when-to-replace-three-vendors-with-one-pod",
    title: "When to replace three vendors with one pod",
    category: "Marketing",
    excerpt:
      "Separate agencies optimise their own metric. A pod optimises yours.",
    date: "2026-07-31",
    minutes: 5,
    body: [
      "A paid media agency optimises ROAS. An SEO agency optimises rankings. A CRM consultant optimises fields. All three can hit their numbers while your pipeline stays flat — because nobody owns the number that pays the bills.",
      "The signal it is time to consolidate: you are the integration layer. If vendor A's leads die in vendor B's funnel and only you notice, you are paying three retainers and doing the systems work yourself for free.",
      "A pod flips the structure: one team, one dashboard, one weekly number. Marketing, automation and CRM decisions get made together, so the trade-offs happen inside the pod instead of in your inbox.",
      "The economics usually settle the argument — most clients consolidate at roughly the cost of two of the three vendors they replace, and the pipeline stops leaking at the seams.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

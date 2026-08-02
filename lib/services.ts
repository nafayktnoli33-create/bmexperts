export type Service = {
  id: string;
  number: string;
  name: string;
  shortName: string;
  tagline: string;
  category: string;
  tags: string[];
  whatYouGet: string[];
  outcome: string;
};

export const services: Service[] = [
  {
    id: "digital-marketing",
    number: "01",
    name: "Digital Marketing",
    shortName: "Digital Marketing",
    tagline:
      "Performance campaigns, SEO and paid media engineered around one number",
    category: "Demand",
    tags: ["Paid search and social media", "SEO Content Engine", "Landing Page CRO"],
    whatYouGet: [
      "Channel strategy & budget model",
      "Conversion tracking + attribution",
      "Campaign build and creative testing",
      "Weekly performance reporting",
    ],
    outcome: "A predictable cost per qualified lead you can scale on.",
  },
  {
    id: "social-media-marketing",
    number: "02",
    name: "Social Media Marketing",
    shortName: "Social Media Marketing",
    tagline:
      "Content systems, community and creative that make your brand impossible to scroll past.",
    category: "Attention",
    tags: ["Always-on calendar", "Short-form creative", "Community management"],
    whatYouGet: [
      "Monthly content calendar",
      "Community and DM management",
      "Short-form video & static creative",
      "Growth and engagement reporting",
    ],
    outcome: "A feed that compounds attention instead of resetting.",
  },
  {
    id: "seo",
    number: "03",
    name: "Search Engine Optimization (SEO)",
    shortName: "Search Engine Optimization (SEO)",
    tagline:
      "Technical fixes, content engines and authority building that earn compounding organic demand.",
    category: "Demand",
    tags: ["Technical SEO", "Content engine", "Link authority"],
    whatYouGet: [
      "Full technical & content audit",
      "Keyword and topical map",
      "On-page fixes and content production",
      "Monthly rankings and traffic reporting",
    ],
    outcome: "Organic pipeline that grows while you sleep.",
  },
  {
    id: "virtual-assistance",
    number: "04",
    name: "Virtual Assistant Services",
    shortName: "Virtual Assistance",
    tagline:
      "Trained remote operators absorbing inbox, scheduling, research and admin — from day one.",
    category: "Support",
    tags: ["Inbox & calendar", "Research & data entry", "Client follow-up"],
    whatYouGet: [
      "Dedicated trained assistant",
      "Inbox, calendar and CRM hygiene",
      "Documented SOPs for every task",
      "Daily handover notes",
    ],
    outcome: "Hours back in your week without another payroll line.",
  },
  {
    id: "ai-automation",
    number: "05",
    name: "AI Automation",
    shortName: "Automation",
    tagline:
      "Workflows, AI agents and integrations that delete the repeat manual work between your tools",
    category: "System",
    tags: ["Zapier / Make / n8n", "AI agents & routing", "Reporting pipelines"],
    whatYouGet: [
      "Process audit & automation map",
      "AI agents for triage and drafting",
      "Workflow build and QA",
      "Monitoring with failure alerts",
    ],
    outcome: "Manual handoffs replaced by systems that never forget.",
  },
  {
    id: "crm-management",
    number: "06",
    name: "CRM Management",
    shortName: "CRM",
    tagline:
      "Setup, migration and lifecycle automation so no lead ever falls through a crack again.",
    category: "System",
    tags: ["HubSpot / Zoho / GHL", "Pipeline architecture", "Lifecycle sequences"],
    whatYouGet: [
      "CRM selection and setup",
      "Clean data migration",
      "Dashboards for owners and reps",
      "Pipeline stages & automation",
    ],
    outcome: "One source of truth your whole team actually trusts.",
  },
  {
    id: "consulting-ops",
    number: "07",
    name: "Consulting & Ops",
    shortName: "Consulting",
    tagline:
      "Audits, dashboards and SOPs that turn scattered activity into a measurable operating system.",
    category: "System",
    tags: ["Growth audit", "KPI dashboards", "SOP library"],
    whatYouGet: [
      "Full growth and ops audit",
      "KPI framework & dashboards",
      "SOP library and training",
      "Quarterly roadmap",
    ],
    outcome: "A clear operating cadence instead of firefighting.",
  },
];

export const plans = [
  {
    label: "Starter Pod",
    name: "Launch",
    description: "One function, fully owned — ideal for testing how we work.",
    features: ["1 service track", "Weekly reporting", "Shared Slack channel"],
    highlighted: false,
  },
  {
    label: "Most chosen",
    name: "Systemise",
    description: "Marketing plus automation and CRM wired into one funnel",
    features: ["3 service tracks", "CRM + automation build", "Dedicated pod lead"],
    highlighted: true,
  },
  {
    label: "Full stack",
    name: "Command",
    description: "The entire operating system, including virtual assistance",
    features: ["All six tracks", "SOP library & dashboards", "Quarterly strategy"],
    highlighted: false,
  },
];

export const company = {
  name: "BM Experts",
  email: "hello@BMExperts.com",
  phone: "+92-30000000",
  phoneDisplay: "+92-30000000",
  hours: "Mon-Fri: 9am to 7pm",
  replySla: "Replies within 1 business hour",
};

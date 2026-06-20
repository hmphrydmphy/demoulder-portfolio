// ─────────────────────────────────────────────────────────────────────────────
// SEO service / offer landing pages.
// Each offer renders a statically-generated page at /services/[slug] with its own
// metadata, keyword-targeted copy, FAQ, and JSON-LD structured data.
// Add a new offer here and a page is generated automatically — no new code.
// ─────────────────────────────────────────────────────────────────────────────

export interface OfferFaq {
  q: string;
  a: string;
}

export interface OfferInclude {
  title: string;
  desc: string;
}

export interface OfferStep {
  title: string;
  desc: string;
}

export interface Offer {
  slug: string;
  navLabel: string; // short label for cards/links
  // SEO
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  // Page content
  eyebrow: string;
  headline: string;
  subhead: string;
  intro: string;
  painPoints: string[];
  includes: OfferInclude[];
  process: OfferStep[];
  outcomes: string[];
  faqs: OfferFaq[];
  ctaHeadline: string;
}

export const offers: Offer[] = [
  {
    slug: "automate-admin-tasks",
    navLabel: "Automate Admin Tasks",
    seoTitle: "Automate Your Admin Tasks — Done-For-You Workflow Automation",
    seoDescription:
      "Stop drowning in repetitive admin work. I audit, build, and hand off automations that handle data entry, follow-ups, scheduling, and reporting — so your team gets hours back every week.",
    keywords: [
      "automate admin tasks",
      "admin automation specialist",
      "workflow automation",
      "automate repetitive tasks",
      "business process automation",
      "GoHighLevel automation",
      "Zapier automation expert",
      "Make automation",
      "automate data entry",
    ],
    eyebrow: "Automation & Workflow Systems",
    headline: "Let me automate your admin tasks.",
    subhead:
      "The copy-paste, the follow-ups, the data entry, the reminders — I turn the repetitive work that eats your week into automations that just run. Quietly, reliably, in the background.",
    intro:
      "Most teams lose hours every day to admin work that a machine should be doing. It's not that the work is hard — it's that it's manual, scattered across tools that don't talk to each other, and easy to forget. I map exactly where your time is leaking, then build automations that close the gaps — so your team can focus on the work that actually needs a human.",
    painPoints: [
      "Copy-pasting the same data between your CRM, sheets, and email",
      "Manually chasing leads and clients for follow-ups",
      "Booking, rescheduling, and reminder messages done by hand",
      "Reports rebuilt from scratch every week",
      "Tasks slipping because nobody remembered to do them",
    ],
    includes: [
      {
        title: "Workflow audit",
        desc: "I map your current admin processes and pinpoint exactly what can be automated and what it's costing you in hours.",
      },
      {
        title: "Lead & client automations",
        desc: "Automated intake forms, email/SMS follow-up sequences, and CRM updates that trigger themselves (GoHighLevel, Zapier, Make).",
      },
      {
        title: "Scheduling & reminders",
        desc: "Bookings, confirmations, and reminder messages that send automatically — no more manual chasing.",
      },
      {
        title: "Reporting dashboards",
        desc: "Live dashboards that pull your numbers together so reports build themselves instead of eating your Monday.",
      },
      {
        title: "SOPs for the rest",
        desc: "For anything that still needs a human, clear step-by-step SOPs so the work is consistent every time.",
      },
    ],
    process: [
      { title: "Audit", desc: "I shadow your admin workflows and find the time leaks." },
      { title: "Map", desc: "We agree on what to automate first for the fastest payback." },
      { title: "Build", desc: "I build and test the automations end to end." },
      { title: "Hand off", desc: "You get a working system plus simple docs to run it." },
    ],
    outcomes: [
      "Hours back every week, off your team's plate",
      "Fewer human errors and dropped tasks",
      "Faster response times to leads and clients",
      "A system that scales without adding headcount",
    ],
    faqs: [
      {
        q: "Do I need to switch tools?",
        a: "Usually not. I work with what you already use — GoHighLevel, Zapier, Make, your CRM, Google Workspace, Notion — and connect them together. I'll only suggest a change if it clearly saves you money or headaches.",
      },
      {
        q: "How long does it take?",
        a: "Most first automations are live within 1–2 weeks. I start with the highest-impact task so you feel the time savings fast, then expand from there.",
      },
      {
        q: "What kinds of tasks can actually be automated?",
        a: "Anything repetitive and rule-based: data entry, follow-up emails and texts, lead routing, scheduling, reminders, status updates, and reporting. If you find yourself doing the same clicks over and over, it can probably be automated.",
      },
      {
        q: "What if something breaks?",
        a: "Every automation is tested before it goes live, and I document how each one works. I also offer ongoing support so if a tool changes on their end, it gets fixed quickly.",
      },
    ],
    ctaHeadline: "Get your week back.",
  },
  {
    slug: "done-for-you-project-management",
    navLabel: "Done-For-You PM",
    seoTitle: "Done-For-You Project Management — Remote & Fractional PM",
    seoDescription:
      "Hand me the moving parts. I set up the system, coordinate your team, track timelines, and make sure work ships on time and to standard — remote project management with full accountability.",
    keywords: [
      "done for you project management",
      "remote project manager",
      "fractional project manager",
      "hire a project manager",
      "project management services",
      "technical project manager",
      "outsourced project manager",
      "project management for agencies",
    ],
    eyebrow: "Project & Delivery Management",
    headline: "Done-for-you project management.",
    subhead:
      "You shouldn't be the one chasing updates, juggling deadlines, and holding the whole project in your head. I take ownership of delivery so your team ships on time — and you get your focus back.",
    intro:
      "When there's no one truly owning delivery, things slip: deadlines move, ownership gets fuzzy, and the founder ends up doing project management on top of everything else. I step in as the operational anchor — setting up the right system, coordinating the people, and driving the work forward so nothing falls through the cracks.",
    painPoints: [
      "Deadlines that quietly slip with no clear reason",
      "Unclear who owns what — so things stall",
      "Work scattered across chats, docs, and spreadsheets",
      "You doing PM yourself instead of running the business",
      "No reliable picture of what's actually on track",
    ],
    includes: [
      {
        title: "PM system setup",
        desc: "The right workspace, structured properly — Jira, Notion, Asana, ClickUp, or Trello — built around how your team actually works.",
      },
      {
        title: "Roadmap & sprint planning",
        desc: "Clear timelines, milestones, and priorities so everyone knows what's next and why.",
      },
      {
        title: "Day-to-day coordination",
        desc: "I keep the work moving — assigning, unblocking, following up, and holding owners accountable.",
      },
      {
        title: "QA & delivery checkpoints",
        desc: "Quality gates built into the process so issues get caught before they reach your client.",
      },
      {
        title: "Status reporting",
        desc: "Clear, regular updates for you and your stakeholders — no more guessing where things stand.",
      },
    ],
    process: [
      { title: "Onboard", desc: "I learn your team, tools, and goals fast." },
      { title: "Set up", desc: "I build (or fix) the PM system and workflows." },
      { title: "Run delivery", desc: "I drive day-to-day execution and accountability." },
      { title: "Report & improve", desc: "Regular updates plus continuous process tuning." },
    ],
    outcomes: [
      "Projects that ship on time, predictably",
      "Clear ownership and accountability across the team",
      "One reliable source of truth for status",
      "Your time back to focus on the business",
    ],
    faqs: [
      {
        q: "Is this full-time or part-time?",
        a: "Both are available. Many clients start with a part-time / fractional arrangement — enough to own delivery without the cost of a full-time hire — and scale up as needed.",
      },
      {
        q: "Which tools do you work in?",
        a: "Jira, Notion, Asana, ClickUp, Trello, Slack, and more. I'll work in whatever you already use, or set up the right tool from scratch if you don't have one yet.",
      },
      {
        q: "What industries have you worked with?",
        a: "Digital marketing agencies, cybersecurity, e-commerce, and beauty/wellness — 5+ industries across 15+ delivered projects, with a background in computer engineering and QA.",
      },
      {
        q: "How fast can you start?",
        a: "Usually within a few days. Onboarding is quick — I'm built to drop into a fast-moving team and start adding structure right away.",
      },
    ],
    ctaHeadline: "Let's get your projects shipping.",
  },
];

export function getOffer(slug: string): Offer | undefined {
  return offers.find((o) => o.slug === slug);
}

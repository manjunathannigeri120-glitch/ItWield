/**
 * Landing page FAQ copy. Rendered by LandingFAQ and emitted as FAQPage
 * structured data (see lib/structuredData.ts), so the two never disagree.
 */

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: "What is ItWield?",
    a: "ItWield is an AI business operating platform. Instead of a standard chatbot or workflow builder, ItWield acts as a complete AI executive team that understands your goals, plans the work, delegates to AI workers, executes authorized actions, and verifies the results.",
  },
  {
    q: "How is ItWield different from an AI chatbot?",
    a: "Chatbots wait for you to ask questions and return answers. ItWield operates continuously. You set a business objective, and ItWield coordinates its executive team to actually execute the work and verify outcomes without you needing to micromanage every step.",
  },
  {
    q: "Do I need to build workflows?",
    a: "No. You provide a plain-language business objective (e.g., 'Get me 20 new customers'). ItWield's Business Outcome Engine handles the routing, planning, and execution dynamically.",
  },
  {
    q: "What are AI workers?",
    a: "AI workers are specialized execution agents that perform specific tasks assigned by the executive team. They operate within strict authorization boundaries using connected tools and systems.",
  },
  {
    q: "What do the CEO, COO, CMO, CTO, and CFO do?",
    a: "They form your AI executive team. The CEO aligns strategy, the COO coordinates operations, the CMO drives growth and customers, the CTO handles technical execution, and the CFO monitors financial context.",
  },
  {
    q: "Can ItWield actually execute actions?",
    a: "Yes. Through Authorized Capabilities, ItWield can interact with external systems (like GitHub, Vercel, or Supabase) to perform real work, as long as you have granted the system permission.",
  },
  {
    q: "How does ItWield verify results?",
    a: "Execution is not treated as success until it is verified. ItWield checks external authoritative evidence (e.g., records in a CRM or a successful deployment log) before considering an objective complete.",
  },
  {
    q: "What happens when ItWield cannot safely complete something?",
    a: "ItWield is built for safe failure. If a task fails or requires authority beyond its permissions, it will investigate, attempt authorized fixes, and escalate to the Founder Control Center if it cannot proceed safely.",
  },
  {
    q: "Can I pause my AI company?",
    a: "Yes. You have global Pause, Resume, and Stop controls in the Founder Control Center at all times.",
  },
  {
    q: "How does ItWield protect company data?",
    a: "ItWield uses tenant isolation, ensuring your Company Brain and business data remain scoped to your workspace. We also employ prompt injection defense and strict role-based capability authorization.",
  },
  {
    q: "How does pricing work?",
    a: "Pricing is based on your operating needs. We offer a Free tier to get started, and paid plans starting at $49/month for serious workloads. Paid plans provide more AI workers, credits, and advanced capabilities.",
  },
  {
    q: "What are credits?",
    a: "Credits represent the execution capacity of your AI company. Usage limits apply according to your plan, and credits are consumed as your AI executives and workers operate.",
  },
];

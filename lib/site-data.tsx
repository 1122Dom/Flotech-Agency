import type { SVGProps } from "react";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" }
];

export const trustBadges = [
  "Trusted by businesses worldwide",
  "Secure payments with escrow",
  "Transparent milestone delivery",
  "Built for serious growth teams"
];

export const stats = [
  { value: "40%", label: "Higher conversion lifts", detail: "Typical uplift after redesigning weak website flows." },
  { value: "<2 min", label: "Lead response routing", detail: "Automated chatbot and support routing for faster follow-up." },
  { value: "24/7", label: "Customer support coverage", detail: "Always-on intake and qualification for inbound demand." },
  { value: "5 markets", label: "Primary regions served", detail: "US, UK, Canada, Germany, and wider Europe." }
];

export const serviceCards = [
  {
    title: "Website Development",
    description:
      "Premium, conversion-focused websites engineered to turn paid traffic and organic visits into qualified calls and inquiries.",
    details: ["Offer clarity and positioning", "Landing pages structured for conversion", "Fast, responsive App Router builds"],
    icon: GlobeIcon
  },
  {
    title: "AI Chatbot Integration",
    description:
      "Smart intake flows that qualify leads, answer key questions, and route inquiries before your team gets involved.",
    details: ["Lead qualification scripts", "Conversation routing logic", "CRM-ready contact capture"],
    icon: BotIcon
  },
  {
    title: "Customer Support Systems",
    description:
      "Support workflows that reduce missed messages, improve speed, and keep customer communication organized across channels.",
    details: ["Knowledge-driven responses", "Inbox and handoff structure", "Escalation and SLA thinking"],
    icon: SupportIcon
  },
  {
    title: "Online Call Center Setup",
    description:
      "Remote-ready support and sales systems for businesses that need distributed teams, better scripts, and cleaner reporting.",
    details: ["Call flow architecture", "Appointment and lead routing", "Operator dashboards and QA systems"],
    icon: HeadsetIcon
  }
];

export const escrowSteps = [
  {
    number: "1",
    title: "Funded kickoff",
    description:
      "We align on scope, deliverables, and timeline, then lock the project inside a secure escrow arrangement before execution begins."
  },
  {
    number: "2",
    title: "Visible milestones",
    description:
      "You review progress at defined checkpoints with clear demos, status visibility, and approval gates before payment release."
  },
  {
    number: "3",
    title: "Approved release",
    description:
      "Once you are satisfied with the agreed milestone outcome, funds are released and we move into launch, optimization, or support."
  }
];

export const caseStudies = [
  {
    business: "North Peak Dental",
    industry: "Dental Clinics",
    problem:
      "The clinic had strong service quality but a weak site, inconsistent inquiry handling, and too many leads dropping before booking.",
    solution:
      "FloTech rebuilt the website, added FAQ-driven chatbot qualification, and created a cleaner intake path into the reception team.",
    result: "Increased consultation conversions by 40% in 90 days."
  },
  {
    business: "Harbor Legal Group",
    industry: "Legal Services",
    problem:
      "Inbound leads were arriving after hours, contact forms were low quality, and the firm needed better qualification before partner review.",
    solution:
      "We designed a trust-led site experience with practice-area routing, after-hours chatbot screening, and staged contact capture.",
    result: "Raised qualified inquiry rate by 33% while cutting admin follow-up time."
  },
  {
    business: "Luma Home Care",
    industry: "Home Services",
    problem:
      "The team needed a more premium digital presence and a support model that could manage service requests across multiple local areas.",
    solution:
      "FloTech delivered a new multi-location website, service-specific landing pages, and a remote support workflow with scripted handoffs.",
    result: "Generated 2.1x more booked calls from local campaign traffic."
  }
];

export const pricingTiers = [
  {
    name: "Basic",
    summary: "For businesses that need a serious launch-ready website with clear offer positioning.",
    setup: "$2,500",
    monthly: "$350/mo",
    features: ["5-page premium website", "Core SEO structure", "Lead capture form", "1 revision cycle"],
    popular: false
  },
  {
    name: "Standard",
    summary: "For growing businesses that want web presence plus lead automation and customer communication.",
    setup: "$5,500",
    monthly: "$850/mo",
    features: ["Website + AI chatbot", "Escrow milestone process", "Support workflow setup", "Monthly optimization support"],
    popular: true
  },
  {
    name: "Premium",
    summary: "For operators who need a full digital growth and support system with call center readiness.",
    setup: "$9,500",
    monthly: "$1,850/mo",
    features: ["Advanced site architecture", "AI + support system stack", "Online call center setup", "Priority strategy and support"],
    popular: false
  }
];

export const testimonials = [
  {
    name: "Emma Clarke",
    business: "Owner, North Peak Dental",
    quote:
      "The site immediately felt more premium, but the real value was how the chatbot and booking flow filtered serious inquiries for our team."
  },
  {
    name: "Daniel Meyer",
    business: "Director, Harbor Legal Group",
    quote:
      "FloTech approached the project like a commercial system, not just a design job. That changed the quality of the leads we received."
  },
  {
    name: "Sofia Bennett",
    business: "Founder, Luma Home Care",
    quote:
      "We went from scattered inboxes and missed follow-ups to a process that actually feels controlled and scalable."
  }
];

export const leadFormSteps = [
  {
    options: ["Clinic or practice", "Law or finance firm", "Home or local services", "Agency or consultancy"]
  },
  {
    options: ["New website build", "AI chatbot integration", "Customer support system", "Online call center setup"]
  },
  {
    options: []
  }
];

export const availability = [
  { day: "Tuesday", time: "11:00 AM GMT" },
  { day: "Wednesday", time: "3:30 PM GMT" },
  { day: "Thursday", time: "5:00 PM GMT" },
  { day: "Friday", time: "1:00 PM GMT" }
];

function GlobeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="24" height="24" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </svg>
  );
}

function BotIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="24" height="24" {...props}>
      <rect x="5" y="7" width="14" height="11" rx="3" />
      <path d="M12 3v4M9 12h.01M15 12h.01M9 17h6" />
    </svg>
  );
}

function SupportIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="24" height="24" {...props}>
      <path d="M6 17H4a1 1 0 0 1-1-1v-3a9 9 0 0 1 18 0v3a1 1 0 0 1-1 1h-2" />
      <path d="M8 17a4 4 0 0 0 8 0" />
    </svg>
  );
}

function HeadsetIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="24" height="24" {...props}>
      <path d="M4 12a8 8 0 0 1 16 0" />
      <rect x="3" y="12" width="4" height="7" rx="2" />
      <rect x="17" y="12" width="4" height="7" rx="2" />
      <path d="M12 19v2a2 2 0 0 1-2 2H8" />
    </svg>
  );
}

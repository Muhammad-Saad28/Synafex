import {
  Activity,
  BarChart3,
  Bot,
  Boxes,
  Clock,
  ContactRound,
  Gauge,
  Handshake,
  Inbox,
  KeyRound,
  LineChart,
  Megaphone,
  MessageCircle,
  PackageCheck,
  Settings,
  ShieldCheck,
  Users,
  Workflow
} from "lucide-react";

export const navGroups = [
  {
    label: "Products",
    items: ["WhatsApp Inbox", "CRM", "Campaigns", "Automation", "Analytics"]
  },
  {
    label: "Channels",
    items: ["WhatsApp"]
  },
  {
    label: "Industries",
    items: ["Retail", "Healthcare", "Education", "Real Estate", "Services"]
  },
  {
    label: "Solutions",
    items: ["Support", "Marketing", "Operations", "Leadership"]
  },
  {
    label: "Resources",
    items: ["Guides", "API Docs", "Security", "Help Center"]
  }
];

export const features = [
  {
    icon: MessageCircle,
    title: "WhatsApp team inbox",
    text: "Route every WhatsApp conversation through one accountable workspace.",
    benefit: "Cut duplicate replies, missed handoffs, and channel switching.",
    useCase: "Support, sales, and retention teams managing shared WhatsApp inboxes."
  },
  {
    icon: ContactRound,
    title: "CRM context",
    text: "Keep contacts, tags, notes, timelines, orders, and lead status together for every interaction.",
    benefit: "Give agents the customer history before they answer.",
    useCase: "Lead qualification, account follow-up, and repeat purchase workflows."
  },
  {
    icon: Workflow,
    title: "Automation workflows",
    text: "Trigger assignments, tags, campaign sends, reminders, and internal notifications from live events.",
    benefit: "Move leads and requests forward without manual queue policing.",
    useCase: "Routing, SLA reminders, abandoned chats, and post-purchase follow-up."
  },
  {
    icon: Megaphone,
    title: "Campaign operations",
    text: "Plan broadcasts, reuse approved templates, schedule sends, and track performance from one calendar.",
    benefit: "Launch campaigns faster while keeping every reply tied to CRM context.",
    useCase: "Promotions, winback, demo reminders, and product launches."
  },
  {
    icon: Gauge,
    title: "Revenue analytics",
    text: "Monitor revenue, conversations, conversion, response time, channels, campaigns, and team output.",
    benefit: "See which conversations create pipeline, orders, and retention.",
    useCase: "Executive reporting, team coaching, and growth experiments."
  },
  {
    icon: ShieldCheck,
    title: "Enterprise controls",
    text: "Manage roles, permissions, audit logs, API keys, billing, notifications, and workspace governance.",
    benefit: "Scale customer operations with access control and traceability.",
    useCase: "Multi-team operations, regulated workflows, and leadership oversight."
  }
];

export const pricing = [
  {
    name: "Free",
    monthly: 0,
    yearly: 0,
    description: "For founders validating a WhatsApp workflow.",
    features: ["1 workspace", "2 users", "100 contacts", "Basic inbox", "Community support"]
  },
  {
    name: "Starter",
    monthly: 29,
    yearly: 290,
    description: "For small teams handling daily WhatsApp conversations.",
    features: ["5 users", "5,000 contacts", "Campaign templates", "Basic automations", "Priority support"]
  },
  {
    name: "Growth",
    monthly: 99,
    yearly: 990,
    description: "For scaling teams that need WhatsApp CRM, analytics, and automation.",
    features: ["20 users", "50,000 contacts", "Advanced workflows", "Revenue analytics", "Role permissions"],
    popular: true
  },
  {
    name: "Enterprise",
    monthly: 249,
    yearly: 2490,
    description: "For regulated or multi-team WhatsApp operations.",
    features: ["Unlimited users", "Custom limits", "Audit logs", "SAML-ready architecture", "Dedicated onboarding"]
  }
];

export const metrics = [
  { label: "Revenue", value: "$128K", change: "+18.4%", icon: BarChart3 },
  { label: "Messages", value: "42.8K", change: "+12.1%", icon: MessageCircle },
  { label: "Active conversations", value: "1,284", change: "+9.6%", icon: Inbox },
  { label: "Response time", value: "4m 18s", change: "-22.0%", icon: Activity },
  { label: "Conversion rate", value: "14.8%", change: "+3.2%", icon: Handshake },
  { label: "Leads", value: "3,492", change: "+15.7%", icon: Users },
  { label: "Orders", value: "846", change: "+10.5%", icon: PackageCheck },
  { label: "Automations", value: "76", change: "+6.1%", icon: Bot }
];

export const chartData = [
  { month: "Jan", revenue: 76000, messages: 21000, leads: 480, orders: 118 },
  { month: "Feb", revenue: 82000, messages: 23600, leads: 540, orders: 136 },
  { month: "Mar", revenue: 91000, messages: 26800, leads: 620, orders: 154 },
  { month: "Apr", revenue: 104000, messages: 31500, leads: 730, orders: 198 },
  { month: "May", revenue: 116000, messages: 37900, leads: 810, orders: 226 },
  { month: "Jun", revenue: 128000, messages: 42800, leads: 920, orders: 264 }
];

export const channelData = [
  { name: "WhatsApp", value: 65, color: "#14b8a6", icon: MessageCircle },
  { name: "Messenger", value: 20, color: "#3b82f6", icon: MessageCircle },
  { name: "Instagram", value: 15, color: "#ec4899", icon: MessageCircle }
];

export const contacts: any[] = [];

export const leadStages: any[] = [];

export const orders: any[] = [];

export const campaigns: any[] = [];

export const automations: any[] = [];

export const inbox: any[] = [];

export const dashboardNav = [
  { path: "/app", label: "Dashboard", icon: Boxes },
  { path: "/app/analytics", label: "Analytics", icon: BarChart3 },
  { path: "/app/channels", label: "Channels", icon: MessageCircle },
  { path: "/app/contacts", label: "Contacts", icon: ContactRound },
  { path: "/app/leads", label: "Leads", icon: Handshake },
  { path: "/app/orders", label: "Orders", icon: PackageCheck },
  { path: "/app/campaigns", label: "Campaigns", icon: Megaphone },
  { path: "/app/automation", label: "Automation", icon: Workflow },
  { path: "/app/inbox", label: "Team Inbox", icon: Inbox },
  { path: "/app/settings", label: "Settings", icon: Settings }
];

export const values = [
  { title: "Clarity", text: "Every workflow should reveal the next useful action." },
  { title: "Accountability", text: "Teams need ownership, auditability, and clean handoffs." },
  { title: "Momentum", text: "Automation should remove drag without hiding context." },
  { title: "Trust", text: "Security and data boundaries are product features, not footnotes." }
];

export const testimonials = [
  {
    quote: "Synafex gave our support and sales teams one operating rhythm across WhatsApp. We now see owner, stage, and next step in every thread.",
    name: "Lina Park",
    role: "COO, Northline Retail",
    result: "31% faster response time"
  },
  {
    quote: "The CRM context inside the inbox changed our response quality almost immediately, especially for high-value WhatsApp leads.",
    name: "Mateo Silva",
    role: "Head of Growth, BrightCare",
    result: "18% lift in qualified demos"
  },
  {
    quote: "Our leadership team finally has one dashboard for campaign performance, revenue, and team productivity without exporting spreadsheets.",
    name: "Sarah Collins",
    role: "VP Operations, Atlas Labs",
    result: "42K messages governed monthly"
  }
];

export const faqs = [
  ["Can Synafex replace our shared inbox?", "Yes. It is designed around assignment, internal notes, labels, history, and analytics for team-owned conversations."],
  ["Which channels are supported?", "WhatsApp is the supported communication channel in this build."],
  ["Can we use Supabase Auth?", "Yes. The architecture includes Supabase Auth, OAuth, row level security, and role-aware workspace membership."],
  ["Is there a yearly discount?", "Yes. Annual plans include two months free compared with monthly billing."]
];

export const dashboardHighlights = [
  "Security-first workspace isolation",
  "Role permissions for every team",
  "Audit logs for critical records",
  "Dedicated onboarding and support"
];

export const heroStats = [
  ["1,200+", "businesses served"],
  ["42.8M", "messages processed"],
  ["38", "countries supported"],
  ["14.8%", "avg. lead conversion"]
];

export const integrations = ["WhatsApp", "Google Sheets", "Zapier", "HubSpot", "Salesforce", "Slack", "Shopify", "Stripe", "Webhook APIs"];

export const leadership = [
  { name: "Maya Rahman", role: "CEO", focus: "Customer operations" },
  { name: "Omar Chen", role: "CTO", focus: "Realtime systems" },
  { name: "Iris Morgan", role: "CPO", focus: "Workflow design" }
];

export const comparisonRows = [
  ["Users", "2", "5", "20", "Unlimited"],
  ["Contacts", "100", "5,000", "50,000", "Custom"],
  ["Automations", "Basic", "Basic", "Advanced", "Custom"],
  ["Audit logs", "No", "No", "Yes", "Yes"],
  ["Support", "Community", "Priority", "Priority", "Dedicated"],
  ["Talk to an expert", "No", "No", "Yes", "Yes"]
];

export const productShowcases = [
  {
    title: "CRM",
    metric: "3,492 leads",
    text: "Qualify contacts, capture tags, track deal stage, and keep every WhatsApp interaction attached to a profile."
  },
  {
    title: "Analytics",
    metric: "$128K revenue",
    text: "Track revenue growth, conversion, campaign return, response times, and channel performance in one place."
  },
  {
    title: "Team Inbox",
    metric: "1,284 active",
    text: "Assign owners, add internal notes, prioritize VIPs, and resolve every conversation from a shared queue."
  },
  {
    title: "Campaigns",
    metric: "11.2% conversion",
    text: "Build broadcast audiences, schedule approved templates, and measure replies, leads, and sales."
  },
  {
    title: "Automation",
    metric: "76 workflows",
    text: "Trigger routing, tags, follow-ups, alerts, and handoffs from customer and order events."
  }
];

export const problemSolutions = [
  {
    problem: "Teams lose revenue when customer conversations sit across disconnected inboxes.",
    solution: "Synafex unifies WhatsApp history, CRM context, team ownership, and automations.",
    result: "Leads move faster, response times shrink, and every team can prove its impact."
  },
  {
    problem: "Managers cannot see which campaigns, agents, or channels create outcomes.",
    solution: "Synafex connects conversations to analytics, orders, campaigns, and lead stages.",
    result: "Leadership gets reliable reporting without manual spreadsheet work."
  }
];

export const analyticsShowcase = [
  { label: "Revenue growth", value: "+18.4%", icon: BarChart3 },
  { label: "Lead conversion", value: "14.8%", icon: Handshake },
  { label: "Campaign performance", value: "11.2%", icon: Megaphone },
  { label: "Team productivity", value: "+22%", icon: Users },
  { label: "Response times", value: "4m 18s", icon: Clock },
  { label: "Customer retention", value: "+9.6%", icon: LineChart }
];

export const enterpriseControls = [
  { title: "Security", text: "Workspace isolation, production-ready auth patterns, and controlled data access.", icon: ShieldCheck },
  { title: "Role permissions", text: "Give every agent, manager, and admin the right level of access.", icon: KeyRound },
  { title: "Audit logs", text: "Track sensitive updates across contacts, campaigns, orders, and team activity.", icon: Activity },
  { title: "Data privacy", text: "Keep operational records governed with clear ownership and retention workflows.", icon: ContactRound },
  { title: "Scalability", text: "Support multiple teams, channels, automation volume, and growing contact databases.", icon: Boxes },
  { title: "Dedicated support", text: "Get guided onboarding, rollout planning, and expert help as operations mature.", icon: Handshake }
];

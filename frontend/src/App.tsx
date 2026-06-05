import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  Menu,
  X,
  Download,
  Github,
  Globe,
  Import,
  KeyRound,
  LogOut,
  Moon,
  Plus,
  Search,
  ShieldCheck,
  Star,
  Sun,
  Upload,
  UserPlus
} from "lucide-react";
import { type ButtonHTMLAttributes, type ComponentType, type InputHTMLAttributes, type ReactNode, useEffect, useMemo, useState, lazy, Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import {
  analyticsShowcase,
  channelData,
  chartData,
  comparisonRows,
  contacts,
  dashboardHighlights,
  dashboardNav,
  enterpriseControls,
  faqs,
  features,
  heroStats,
  inbox,
  integrations,
  leadership,
  metrics,
  navGroups,
  problemSolutions,
  productShowcases,
  pricing,
  testimonials,
  values
} from "./data";
import { authFormSchema, contactRequestSchema, type AuthForm, type ContactRequest } from "./lib/schemas";
import { isSupabaseConfigured, supabase } from "./lib/supabase";
import { apiGet, apiUrl } from "./lib/api";
import { currency } from "./lib/utils";
import { useAppStore } from "./store/app-store";
import Button from "./components/Button";
import Card from "./components/Card";
import Badge from "./components/Badge";
import Section from "./components/Section";
import AuthPage from "./pages/AuthPage";
import IntegrationsPage from "./pages/IntegrationsPage";
import ProblemsPage from "./pages/ProblemsPage";
import ResourcesPage from "./pages/ResourcesPage";

// ── Global theme helper ──────────────────────────────────────────
function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
}

function useTheme() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => { applyTheme(dark); }, [dark]);

  const toggle = () => setDark(d => !d);
  return { dark, toggle };
}

type Icon = ComponentType<{ className?: string }>;

function getNavDestination(group: string, item: string) {
  const key = item.toLowerCase();

  const productRoutes: Record<string, string> = {
    "whatsapp inbox": "/app/inbox",
    crm: "/app/contacts",
    campaigns: "/app/campaigns",
    automation: "/app/automation",
    analytics: "/app/analytics"
  };

  const channelRoutes: Record<string, string> = {
    whatsapp: "/app/channels/whatsapp"
  };

  const publicRoutes: Record<string, string> = {
    retail: "/about",
    healthcare: "/about",
    education: "/about",
    "real estate": "/about",
    services: "/about",
    support: "/contact",
    marketing: "/pricing",
    operations: "/about",
    leadership: "/about",
    guides: "/resources",
    "api docs": "/resources",
    security: "/resources",
    "help center": "/contact",
    about: "/about",
    pricing: "/pricing",
    products: "/products",
    features: "/features",
    "free tools": "/free-tools",
    "contact sales": "/contact-sales",
    contact: "/contact",
    careers: "/about",
    privacy: "/about",
    terms: "/about",
    "data processing": "/about",
    status: "/contact"
  };

  if (group === "Products" || group === "Product") {
    return productRoutes[key] ?? "/app";
  }

  if (group === "Channels") {
    return channelRoutes[key] ?? "/app/channels";
  }

  return publicRoutes[key] ?? "/";
}

function Footer() {
  const footerGroups = [
    { label: "Product", items: ["Products", "Features", "Pricing", "Free Tools"] },
    { label: "Solutions", items: ["Support", "Marketing", "Operations", "Leadership"] },
    { label: "Resources", items: ["Guides", "API Docs", "Security", "Help Center"] },
    { label: "Company", items: ["About", "Contact", "Careers"] },
    { label: "Legal", items: ["Privacy", "Terms", "Data Processing", "Status"] }
  ];

  return (
    <footer className="site-footer border-t">
      <div className="container grid gap-8 py-12 md:grid-cols-[1.2fr_2fr]">
        <div className="max-w-sm">
          <div className="mb-3 flex items-center gap-2 font-bold">
            <img src="/logo.jpeg" alt="Synafex" className="h-9 w-9 rounded-lg object-cover" />
            <span className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Synafex</span>
          </div>
          <p className="text-sm text-muted-foreground">WhatsApp CRM, automation, orders, and analytics for customer-facing teams.</p>
          <div className="mt-5 flex gap-2 text-sm text-muted-foreground">
            {["LinkedIn", "X", "YouTube"].map((item) => (
              <Link key={item} className="rounded-lg border px-3 py-2 hover:text-foreground" to="/contact">
                {item}
              </Link>
            ))}
          </div>
          <label className="mt-6 grid gap-2 text-sm font-semibold">
            Newsletter
            <span className="flex rounded-lg border bg-background p-1">
              <input className="min-w-0 flex-1 bg-transparent px-3 outline-none" placeholder="Work email" />
              <Button className="min-h-9">Join</Button>
            </span>
          </label>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {footerGroups.map((group) => (
            <div key={group.label}>
              <h3 className="mb-3 text-sm font-semibold">{group.label}</h3>
              <div className="grid gap-2 text-sm text-muted-foreground">
                {group.items.map((item) => (
                  <Link key={item} className="hover:text-foreground" to={getNavDestination(group.label, item)}>
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

// `Section` component moved to `src/components/Section.tsx` and is imported above.



function NavDropdown({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1.5 font-medium hover:text-primary transition-colors">
        {title} <ChevronDown className="h-3 w-3 opacity-50 group-hover:rotate-180 transition-transform duration-300" />
      </button>
      <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0">
        <div className="flex w-56 flex-col overflow-hidden rounded-2xl border border-primary/10 bg-background/80 backdrop-blur-xl p-2 shadow-2xl dark:bg-card/90">
          {items.map((item) => (
            <Link key={item.label} to={item.href} className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium hover:bg-primary/5 hover:text-primary transition-all">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MarketingHeader() {
  const [open, setOpen] = useState(false);
  const { dark, toggle } = useTheme();

  // Pages NOT built — scroll to section on landing page instead
  const navItems = [
    {
      type: "dropdown", title: "Products", items: [
        { label: "Team Box", href: "/#feature-deep-dive" },
        { label: "AI mate", href: "/#feature-deep-dive" },
        { label: "Sales and CRM", href: "/#feature-deep-dive" },
      ]
    },
    {
      type: "dropdown", title: "Channels", items: [
        { label: "Email", href: "/#product-showcase" }
      ]
    },
    { type: "link", title: "Integrations", href: "/integrations" },
    {
      type: "dropdown", title: "Industries", items: [
        { label: "Comments", href: "/#product-showcase" }
      ]
    },
    {
      type: "dropdown", title: "Solutions", items: [
        { label: "Accounts", href: "/#problem-solution" },
        { label: "HR", href: "/#problem-solution" }
      ]
    },
    { type: "link", title: "Problems", href: "/problems" },
    {
      type: "dropdown", title: "Resources", items: [
        { label: "Careers", href: "/resources#careers" },
        { label: "Roadmap", href: "/resources#roadmap" },
        { label: "Pricing Calculator", href: "/free-tools" },
        { label: "ROI Calculator", href: "/free-tools" }
      ]
    },
    { type: "link", title: "Pricing", href: "/pricing" },
    { type: "link", title: "Free Tools", href: "/free-tools" }
  ];

  return (
    <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur">
      <div className="container flex min-h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 font-bold">
          <img src="/logo.jpeg" alt="Synafex" className="h-9 w-9 rounded-lg object-cover" />
          <span className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Synafex</span>
        </Link>
        <nav className="hidden flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-muted-foreground xl:flex">
          {navItems.map((item) => (
            item.type === "dropdown" ? (
              <NavDropdown key={item.title} title={item.title} items={item.items || []} />
            ) : (
              <Link key={item.title} to={item.href || "/"} className="hover:text-foreground whitespace-nowrap">
                {item.title}
              </Link>
            )
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="rounded-lg border border-border p-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link to="/login">
            <Button variant="ghost" className="px-3">Login</Button>
          </Link>
          <Link to="/contact-sales">
            <Button variant="secondary" className="px-3 whitespace-nowrap">Contact Sales</Button>
          </Link>
          <Link to="/demo">
            <Button className="px-3 whitespace-nowrap">Request Demo</Button>
          </Link>
        </div>
        <div className="flex items-center gap-2 xl:hidden">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="rounded-lg border border-border p-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button className="rounded-lg border p-2" aria-label="Toggle menu" onClick={() => setOpen((value) => !value)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t bg-card xl:hidden">
          <div className="container grid gap-2 py-3 max-h-[70vh] overflow-y-auto">
            {navItems.map((item) => (
              item.type === "dropdown" ? (
                <div key={item.title} className="grid gap-1">
                  <div className="px-3 py-1 font-bold text-foreground">{item.title}</div>
                  {item.items?.map(sub => (
                    <Link key={sub.label} to={sub.href} className="pl-6 py-1 text-sm font-medium text-muted-foreground hover:text-foreground" onClick={() => setOpen(false)}>
                      {sub.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link key={item.title} to={item.href || "/"} className="rounded-lg px-3 py-2 text-sm font-bold text-foreground hover:bg-muted" onClick={() => setOpen(false)}>
                  {item.title}
                </Link>
              )
            ))}
            <div className="grid gap-2 pt-4 border-t mt-2">
              <Link to="/contact-sales" onClick={() => setOpen(false)}>
                <Button variant="secondary" className="w-full">Contact Sales</Button>
              </Link>
              <Link to="/demo" onClick={() => setOpen(false)}>
                <Button className="w-full">Request Demo</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <MarketingHeader />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

function HeroSection() {
  return (
    <Section className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center !pt-8 md:!pt-12">
      <div className="opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]">
        <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">WhatsApp CRM and automation</Badge>
        <h1 className="mt-5 max-w-4xl text-4xl md:text-6xl hero-title bg-gradient-to-r from-gray-900 via-primary to-blue-600 bg-clip-text text-transparent drop-shadow-sm">Automate conversations. Grow faster with connected workflows.</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground opacity-0 translate-y-4 animate-[fadeInUp_0.7s_ease-out_forwards]">Bring WhatsApp inboxes, CRM, campaigns, automation, and analytics into one clean operating layer for sales and support teams.</p>
        <div className="mt-7 flex flex-wrap gap-3 opacity-0 translate-y-4 animate-[fadeInUp_0.9s_ease-out_forwards]">
          <Link to="/demo">
            <Button className="hover:scale-105 hover:shadow-lg transition-all duration-300">Get started <ArrowRight className="h-4 w-4" /></Button>
          </Link>
          <Link to="/features">
            <Button variant="secondary" className="hover:bg-primary/5 hover:border-primary/30 transition-all duration-300">See features</Button>
          </Link>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 opacity-0 translate-y-4 animate-[fadeInUp_1.1s_ease-out_forwards]">
          <div className="group flex items-center gap-4 rounded-2xl border bg-card/50 backdrop-blur-sm p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md hover:bg-card">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><ShieldCheck className="h-6 w-6" /></div>
            <span className="text-sm font-bold text-foreground/90">Security-first workspace isolation</span>
          </div>
          <div className="group flex items-center gap-4 rounded-2xl border bg-card/50 backdrop-blur-sm p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md hover:bg-card">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><KeyRound className="h-6 w-6" /></div>
            <span className="text-sm font-bold text-foreground/90">Role permissions for every team</span>
          </div>
          <div className="group flex items-center gap-4 rounded-2xl border bg-card/50 backdrop-blur-sm p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md hover:bg-card">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><Check className="h-6 w-6" /></div>
            <span className="text-sm font-bold text-foreground/90">Audit logs for critical records</span>
          </div>
          <div className="group flex items-center gap-4 rounded-2xl border bg-card/50 backdrop-blur-sm p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md hover:bg-card">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><UserPlus className="h-6 w-6" /></div>
            <span className="text-sm font-bold text-foreground/90">Dedicated onboarding and support</span>
          </div>
        </div>
      </div>
      <div className="opacity-0 translate-x-8 animate-[fadeInUp_0.7s_ease-out_forwards] delay-300">
        <DashboardPreview />
      </div>
    </Section>
  );
}

function BeforeAfterSection() {
  const before = [
    "Conversations are scattered across phones, teams, and tools",
    "Leads go cold because follow-ups depend on memory",
    "WhatsApp replies stay manual and often delayed",
    "Managers cannot see ownership, pipeline, or campaign impact",
    "CRM, chat, orders, and automation are managed separately"
  ];
  const after = [
    "Conversations are centralized and organized for collaboration",
    "Smart automation keeps follow-ups moving on autopilot",
    "WhatsApp messages can be routed and answered faster",
    "Teams collaborate in one platform with assignments and notes",
    "CRM, WhatsApp, and workflows come together in one workspace"
  ];

  return (
    <div id="before-after" className="bg-foreground dark:bg-[#0f172a] scroll-mt-16">
      <Section>
        <div className="grid gap-5 xl:grid-cols-2">
          <ComparisonPanel title="Before Synafex" tone="before" items={before} metric="20k" change="-18.34%" />
          <ComparisonPanel title="After Synafex" tone="after" items={after} metric="325k" change="+18.34%" />
        </div>
      </Section>
    </div>
  );
}

function ComparisonPanel({ title, tone, items, metric, change }: { title: string; tone: "before" | "after"; items: string[]; metric: string; change: string }) {
  const positive = tone === "after";
  return (
    <div className="rounded-xl bg-card dark:bg-[#1a1f36] p-6 text-foreground shadow-soft md:p-8 border">
      <h2 className="text-4xl font-semibold font-bold md:text-5xl">{title}</h2>
      <div className="mt-8 grid gap-5">
        {items.map((item) => (
          <div key={item} className="flex gap-4 text-lg md:text-xl">
            <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 ${positive ? "border-[#6fd30f] text-[#58bd08]" : "border-[#ff3b3b] text-[#ff3b3b]"}`}>
              {positive ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />}
            </span>
            <span>{item}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 grid items-end gap-5 md:grid-cols-[1.3fr_0.8fr]">
        <div className={`overflow-hidden rounded-xl border bg-card p-5 shadow-soft ${positive ? "border-[#76d33a]" : "border-[#ffb5b5]"}`}>
          <p className="text-sm text-muted-foreground">Statistics</p>
          <h3 className="text-xl font-bold">Total Leads</h3>
          <div className="mt-7 flex items-end justify-between gap-4">
            <div>
              <div className="text-5xl font-bold">{metric}</div>
              <p className={`mt-2 text-lg font-bold ${positive ? "text-[#6acb25]" : "text-[#ff6464]"}`}>{change}</p>
            </div>
          </div>
        </div>
        <div className={`rounded-xl border bg-card p-5 shadow-soft ${positive ? "border-[#76d33a]" : "border-[#ffb5b5]"}`}>
          <p className="text-xs text-muted-foreground">Statistics</p>
          <h3 className="font-bold">Total Sales</h3>
          <div className="mt-5 h-24 rounded-t-full bg-muted p-4">
            <div className={`h-full rounded-t-full ${positive ? "bg-[#68cc20]" : "bg-[#ff5656]"}`} />
          </div>
          <p className="mt-3 text-center text-2xl font-bold">{positive ? "5575" : "575"}</p>
        </div>
      </div>
    </div>
  );
}

function HighlightedVideoSection({ video, title, text, reverse }: { video: string; title: string; text: string; reverse?: boolean }) {
  return (
    <Section className="!py-20">
      <div className={`grid items-center gap-12 md:grid-cols-2`}>
        <div className={`flex flex-col justify-center space-y-6 ${reverse ? "md:order-2" : ""}`}>
          <div className="inline-flex w-fit items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-semibold text-primary">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse" />
            Watch in action
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl bg-gradient-to-br from-foreground via-foreground/90 to-primary/80 bg-clip-text text-transparent drop-shadow-sm leading-tight pb-2">{title}</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">{text}</p>
        </div>
        <div className={`relative ${reverse ? "md:order-1" : ""}`}>
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-primary/30 to-blue-500/30 opacity-50 blur-2xl" />
          <video className="relative w-full rounded-2xl border border-white/10 shadow-2xl transition-transform hover:scale-[1.02] duration-500 bg-background" src={video} autoPlay loop muted playsInline />
        </div>
      </div>
    </Section>
  );
}

function MarketingHomePage() {
  return (
    <>
      <HeroSection />
      <StatsBand />
      <BeforeAfterSection />
      <HighlightedVideoSection video="/vid1.webm" title="See the difference in action." text="Watch how Synafex brings all your customer operations into a single, unified workspace." />
      <ProductShowcase />

      <ProblemSolution />
      <FeatureDeepDive />
      <HowItWorks />
      <HighlightedVideoSection video="/vid2.webm" title="Real results, real fast." text="Discover how our customers are transforming their workflows and accelerating growth." reverse />
      <Testimonials />
      <CTA />
    </>
  );
}

function DashboardPreview() {
  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b px-5 py-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Workspace overview</p>
            <h2 className="text-xl font-bold">Operations command center</h2>
          </div>
          <Badge>Live</Badge>
        </div>
      </div>
      <div className="grid gap-4 p-5">
        <div className="grid grid-cols-2 gap-3">
          {metrics.slice(0, 4).map((metric) => (
            <div key={metric.label} className="rounded-lg border bg-background p-4">
              <metric.icon className="mb-3 h-5 w-5 text-primary" />
              <div className="text-xl font-bold">{metric.value}</div>
              <div className="text-xs text-muted-foreground">{metric.label}</div>
            </div>
          ))}
        </div>
        <div className="h-80 lg:h-96">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="synafexRevenue" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="month" />
              <YAxis hide />
              <Tooltip />
              <Area dataKey="revenue" stroke="#14b8a6" fill="url(#synafexRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  );
}

function FeatureGrid() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["messages", 1],
    queryFn: () => apiGet<{ data: any[] }>('/api/v1/messages?page=1&pageSize=20')
  });

  const messages = data?.data ?? [];

  return (
    <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
      <Card>
        <h2 className="mb-4 font-bold">Unified conversations</h2>
        <div className="grid gap-3">
          {isLoading ? <div>Loading…</div> : messages.map((msg: any) => (
            <div key={msg.id} className="rounded-lg border bg-background p-3">
              <div className="flex items-center justify-between">
                <strong>{msg.contacts?.name ?? 'Unknown'}</strong>
                <Badge>{msg.direction}</Badge>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{msg.body}</p>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <h2 className="font-bold">Conversation history</h2>
        <div className="mt-5 grid gap-3">
          {messages.slice(0, 5).map((m: any) => (
            <div key={m.id} className="max-w-xl rounded-lg border bg-background p-3 text-sm">{m.body}</div>
          ))}
        </div>
        <textarea className="focus-ring mt-5 min-h-28 w-full rounded-lg border bg-background p-3" placeholder="Add reply or internal note" />
        <Button className="mt-3">Send reply</Button>
      </Card>
    </div>
  );
}

function Showcase() {
  return (
    <Section className="grid gap-5 lg:grid-cols-3">
      <Card>
        <Badge>WhatsApp</Badge>
        <h3 className="mt-4 text-2xl font-bold">One queue, clear ownership.</h3>
        <div className="mt-5 grid gap-3">
          {inbox.map((item) => (
            <div key={item.person} className="rounded-lg border bg-background p-3">
              <div className="flex items-center justify-between">
                <strong>{item.person}</strong>
                <Badge>{item.channel}</Badge>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{item.topic}</p>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <Badge>CRM</Badge>
        <h3 className="mt-4 text-2xl font-bold">Every profile carries the history.</h3>
        <div className="mt-5 grid gap-3">
          {contacts.slice(0, 3).map((contact) => (
            <div key={contact.name} className="flex items-center justify-between rounded-lg border bg-background p-3">
              <div>
                <strong>{contact.name}</strong>
                <p className="text-sm text-muted-foreground">{contact.tags.join(" / ")}</p>
              </div>
              <span className="text-sm font-semibold text-primary">{contact.stage}</span>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <Badge>Analytics</Badge>
        <h3 className="mt-4 text-2xl font-bold">Know where momentum is coming from.</h3>
        <div className="mt-5 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={channelData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85}>
                {channelData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </Section>
  );
}

function ProductShowcase() {
  return (
    <Section id="product-showcase" className="scroll-mt-16">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <Badge>Product showcase</Badge>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">Five dashboards, one customer operating model.</h2>
          <p className="mt-3 text-muted-foreground">Each workspace view is designed around the daily decisions revenue, support, and operations teams need to make.</p>
        </div>
        <Link to="/app">
          <Button variant="secondary">Open dashboard</Button>
        </Link>
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="overflow-hidden p-0">
          <div className="border-b px-5 py-4">
            <Badge>Analytics preview</Badge>
            <h3 className="mt-3 text-2xl font-bold">Revenue, campaigns, and team output in one view.</h3>
          </div>
          <div className="grid gap-5 p-5 lg:grid-cols-[1fr_0.75fr]">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="messages" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="orders" fill="#14b8a6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid gap-3">
              {metrics.slice(0, 4).map((metric) => (
                <div key={metric.label} className="flex items-center justify-between rounded-lg border bg-background p-3">
                  <span className="text-sm text-muted-foreground">{metric.label}</span>
                  <strong>{metric.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <div className="grid gap-4">
          {productShowcases.map((item) => (
            <Card key={item.title} className="p-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-bold">{item.title}</h3>
                <span className="rounded-lg bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">{item.metric}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}

function ProblemSolution() {
  return (
    <div id="problem-solution" className="bg-card dark:bg-[#0f172a] scroll-mt-16 border-y border-border/50 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[400px] bg-primary/5 blur-3xl rounded-full pointer-events-none" />
      <Section className="relative">
        <div className="mb-12 max-w-3xl text-center mx-auto">
          <Badge className="bg-primary/10 text-primary border-primary/20 mb-6">Problem to result</Badge>
          <h2 className="text-3xl font-extrabold md:text-5xl tracking-tight bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">Replace fragmented customer work with measurable growth.</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {problemSolutions.map((item, i) => (
            <Card key={item.problem} className="group relative overflow-hidden bg-background/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative p-6 grid gap-6 md:grid-cols-3 md:items-start">
                <div className="space-y-3">
                  <span className="inline-flex items-center rounded-md bg-red-500/10 px-2 py-1 text-xs font-medium text-red-500 ring-1 ring-inset ring-red-500/20">Problem</span>
                  <p className="text-sm text-foreground/80 leading-relaxed">{item.problem}</p>
                </div>
                <div className="space-y-3 md:border-l md:border-border/50 md:pl-6">
                  <span className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/20">Synafex</span>
                  <p className="text-sm text-foreground/80 leading-relaxed">{item.solution}</p>
                </div>
                <div className="space-y-3 md:border-l md:border-border/50 md:pl-6">
                  <span className="inline-flex items-center rounded-md bg-green-500/10 px-2 py-1 text-xs font-medium text-green-500 ring-1 ring-inset ring-green-500/20">Result</span>
                  <p className="text-sm font-semibold text-foreground/90 leading-relaxed">{item.result}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}

function FeatureDeepDive() {
  return (
    <Section id="feature-deep-dive" className="scroll-mt-16 relative">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <Badge className="bg-primary/10 text-primary border-primary/20 mb-6">Feature deep dive</Badge>
        <h2 className="text-3xl font-extrabold md:text-5xl tracking-tight bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">Built for the workflows behind serious customer operations.</h2>
      </div>
      <div className="grid gap-8 lg:grid-cols-3">
        {features.slice(0, 3).map((feature) => (
          <div key={feature.title} className="group relative rounded-3xl bg-card border border-border/50 p-8 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 hover:border-primary/30 overflow-hidden dark:bg-[#151b2b]">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
              <feature.icon className="w-32 h-32" />
            </div>
            <div className="relative z-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 shadow-inner">
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-bold">{feature.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{feature.text}</p>
              <div className="mt-6 rounded-xl border bg-background/50 p-4 backdrop-blur-sm transition-colors group-hover:border-primary/30 group-hover:bg-primary/5">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">Use case</p>
                <p className="mt-2 text-sm font-medium text-foreground/90">{feature.useCase}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function IntegrationsShowcase() {
  return (
    <Section>
      <div className="grid gap-8 lg:grid-cols-[0.75fr_1fr] lg:items-center">
        <div>
          <Badge>Integrations</Badge>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">Connect with your existing tools.</h2>
          <p className="mt-3 text-muted-foreground">Bring channels, CRM systems, ecommerce, payments, spreadsheets, automations, and APIs into the same operating workspace.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {integrations.map((item) => (
            <div key={item} className="rounded-lg border bg-card px-4 py-4 text-center text-sm font-semibold shadow-soft transition hover:-translate-y-0.5 hover:text-primary">
              {item}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function AnalyticsShowcase() {
  return (
    <Section>
      <Card className="overflow-hidden p-0">
        <div className="grid gap-6 p-5 lg:grid-cols-[0.85fr_1.15fr] lg:p-8">
          <div>
            <Badge>Analytics</Badge>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">Prove how customer conversations affect revenue.</h2>
            <p className="mt-3 text-muted-foreground">Track growth, conversion, campaign performance, productivity, response time, and retention with executive-ready reporting.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {analyticsShowcase.map((item) => (
                <div key={item.label} className="rounded-lg border bg-background p-4">
                  <item.icon className="mb-3 h-5 w-5 text-primary" />
                  <div className="text-2xl font-bold">{item.value}</div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="h-80 lg:h-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line dataKey="revenue" stroke="#14b8a6" strokeWidth={3} />
                <Line dataKey="leads" stroke="#3b82f6" strokeWidth={3} />
                <Line dataKey="orders" stroke="#f43f5e" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Card>
    </Section>
  );
}

function EnterpriseSection() {
  return (
    <div className="bg-card">
      <Section>
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <Badge>Enterprise ready</Badge>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">Govern customer operations as the business scales.</h2>
            <p className="mt-3 text-muted-foreground">Synafex includes the controls leadership expects when teams, channels, and data volume keep growing.</p>
          </div>
          <Link to="/contact">
            <Button variant="secondary">Talk to an Expert</Button>
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {enterpriseControls.map((item) => (
            <Card key={item.title} className="bg-background">
              <item.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}

function HowItWorks() {
  const steps = ["Connect WhatsApp", "Invite team and import contacts", "Automate follow-up and reporting"];
  return (
    <Section>
      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <Card key={step}>
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-primary-foreground">{index + 1}</span>
            <h3 className="mt-4 text-lg font-bold">{step}</h3>
            <p className="mt-2 text-sm text-muted-foreground">Set the operating model once, then let Synafex keep the work visible and moving.</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function StatsBand() {
  return (
    <div className="bg-card">
      <div className="container grid gap-4 py-10 md:grid-cols-4">
        {dashboardHighlights.map((item) => (
          <div key={item} className="flex items-center gap-3">
            <Check className="h-5 w-5 text-primary" />
            <span className="font-semibold">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Testimonials() {
  return (
    <Section>
      <div className="mb-8 max-w-3xl">
        <Badge>Customer proof</Badge>
        <h2 className="mt-4 text-3xl font-bold md:text-4xl">Trusted by teams turning conversations into measurable outcomes.</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.name}>
            <div className="mb-4 flex gap-1 text-primary">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="text-lg font-medium">"{testimonial.quote}"</p>
            <div className="mt-5 rounded-lg border bg-background p-3 text-sm font-semibold text-primary">{testimonial.result}</div>
            <p className="mt-5 text-sm font-semibold">{testimonial.name}</p>
            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function PricingPreview() {
  return (
    <Section>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <Badge>Pricing</Badge>
          <h2 className="mt-4 text-3xl font-bold">Start small, scale cleanly on WhatsApp.</h2>
        </div>
        <Link to="/pricing">
          <Button variant="secondary">View plans</Button>
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {pricing.map((plan) => (
          <Card key={plan.name} className={plan.popular ? "ring-2 ring-primary" : ""}>
            <h3 className="text-lg font-bold">{plan.name}</h3>
            <div className="mt-4 text-3xl font-bold">${plan.monthly}</div>
            <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function FAQ() {
  return (
    <Section>
      <h2 className="mb-6 text-3xl font-bold">FAQ</h2>
      <div className="grid gap-3 md:grid-cols-2">
        {faqs.map(([question, answer]) => (
          <Card key={question}>
            <h3 className="font-bold">{question}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{answer}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function CTA() {
  return (
    <Section>
      <div className="rounded-xl border bg-foreground dark:bg-[#1a1f36] px-6 py-10 text-background dark:text-white md:px-10">
        <h2 className="text-3xl font-bold">Give your customer operations one source of truth.</h2>
        <p className="mt-3 max-w-2xl opacity-80">Launch a WhatsApp workspace with CRM, orders, campaigns, automation, analytics, and governance built in.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/register">
            <Button>Start free</Button>
          </Link>
          <Link to="/app">
            <Button variant="secondary">Open dashboard</Button>
          </Link>
        </div>
      </div>
    </Section>
  );
}

function AboutPage() {
  return (
    <>
      <Section>
        <Badge>About Synafex</Badge>
        <h1 className="mt-5 max-w-4xl text-4xl md:text-6xl hero-title fade-in-up">We help businesses run customer conversations like a revenue system.</h1>
        <p className="mt-5 max-w-3xl text-lg text-muted-foreground">Synafex began with a simple belief: teams should not lose customers because WhatsApp conversations, CRM records, campaigns, and analytics live in different places.</p>
      </Section>
      <Section className="grid gap-4 md:grid-cols-3">
        <Card>
          <Badge>Mission</Badge>
          <h2 className="mt-4 text-2xl font-bold">Make every customer conversation measurable.</h2>
          <p className="mt-3 text-muted-foreground">We help teams turn fragmented WhatsApp messages into owned workflows, qualified leads, orders, and trusted reporting.</p>
        </Card>
        <Card>
          <Badge>Vision</Badge>
          <h2 className="mt-4 text-2xl font-bold">Customer operations without blind spots.</h2>
          <p className="mt-3 text-muted-foreground">We believe every growing business should have one operating layer for WhatsApp communication, CRM, automation, and performance.</p>
        </Card>
        <Card>
          <Badge>Company story</Badge>
          <h2 className="mt-4 text-2xl font-bold">Built for fast-moving teams.</h2>
          <p className="mt-3 text-muted-foreground">Synafex was designed for teams that sell, support, and operate through WhatsApp while needing enterprise-grade accountability.</p>
        </Card>
      </Section>
      <Section>
        <div className="mb-8 max-w-3xl">
          <Badge>Values</Badge>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">The principles behind the platform.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {values.map((value) => (
            <Card key={value.title}>
              <h3 className="font-bold">{value.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{value.text}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section>
        <div className="mb-8 max-w-3xl">
          <Badge>Leadership</Badge>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">Operators, builders, and workflow thinkers.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {leadership.map((leader) => (
            <Card key={leader.name}>
              <div className="grid h-14 w-14 place-items-center rounded-lg bg-muted text-xl font-bold">{leader.name.charAt(0)}</div>
              <h3 className="mt-4 font-bold">{leader.name}</h3>
              <p className="text-sm text-muted-foreground">{leader.role} / {leader.focus}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section>
        <Card>
          <Badge>Future roadmap</Badge>
          <h2 className="mt-4 text-3xl font-bold">Where Synafex is going.</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-4">
            {["Deeper CRM enrichment", "More WhatsApp workflows", "Advanced automation rules", "Executive reporting packs"].map((item) => (
              <div key={item} className="rounded-lg border bg-background p-4 text-sm font-semibold">{item}</div>
            ))}
          </div>
        </Card>
      </Section>
      <CTA />
    </>
  );
}

function PricingPage() {
  const { billingCycle, setBillingCycle } = useAppStore();
  return (
    <>
      <Section className="opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Badge>Pricing</Badge>
            <h1 className="mt-5 text-4xl md:text-6xl hero-title bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">Four tiers for every stage.</h1>
          </div>
          <div className="inline-flex rounded-lg border bg-card p-1 shadow-sm">
            {(["monthly", "yearly"] as const).map((cycle) => (
              <button key={cycle} onClick={() => setBillingCycle(cycle)} className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors duration-200 ${billingCycle === cycle ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted"}`}>
                {cycle}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-4">
          {pricing.map((plan, i) => {
            const price = billingCycle === "monthly" ? plan.monthly : plan.yearly;
            return (
              <Card key={plan.name} className={`flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${plan.popular ? "ring-2 ring-primary scale-105 md:scale-110 z-10" : ""}`} style={{ animationDelay: `${i * 0.1}s` }}>
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold">{plan.name}</h2>
                    {plan.popular && <Badge className="bg-primary text-white">Popular</Badge>}
                  </div>
                  <div className="mt-5 text-4xl font-bold">${price}</div>
                  <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
                  <div className="mt-5 grid gap-2">
                    {plan.features.map((feature) => (
                      <span key={feature} className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-primary shrink-0" />{feature}</span>
                    ))}
                  </div>
                </div>
                <Link to={plan.name === "Enterprise" ? "/contact" : "/register"} className="mt-6">
                  <Button className="w-full hover:scale-[1.02] transition-transform">{plan.name === "Enterprise" ? "Talk to an Expert" : "Choose plan"}</Button>
                </Link>
              </Card>
            );
          })}
        </div>
      </Section>
      <Section className="py-8 opacity-0 translate-y-4 animate-[fadeInUp_0.7s_ease-out_forwards]">
        <Card className="flex flex-col justify-between gap-4 md:flex-row md:items-center bg-gradient-to-br from-card to-muted border-primary/20">
          <div>
            <Badge>Enterprise buying</Badge>
            <h2 className="mt-3 text-2xl font-bold">Need rollout planning, custom limits, or procurement support?</h2>
            <p className="mt-2 text-sm text-muted-foreground">Talk with a Synafex expert about governance, onboarding, integrations, and success milestones.</p>
          </div>
          <Link to="/contact">
            <Button className="hover:scale-105 transition-transform">Talk to an Expert</Button>
          </Link>
        </Card>
      </Section>
      <Section>
        <Card className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-3">Feature</th>
                {pricing.map((plan) => <th key={plan.name} className="py-3">{plan.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row[0]} className="border-b last:border-0">
                  {row.map((cell) => <td key={cell} className="py-3">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </Section>
      <FAQ />
      <CTA />
    </>
  );
}

function ContactPage() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactRequest>({
    resolver: zodResolver(contactRequestSchema),
    defaultValues: { topic: "demo" }
  });

  async function onSubmit(values: ContactRequest) {
    setStatus("idle");
    const response = await fetch(apiUrl("/api/contact"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values)
    });
    if (response.ok) {
      setStatus("success");
      reset({ topic: "demo", name: "", email: "", company: "", phone: "", message: "" });
    } else {
      setStatus("error");
    }
  }

  return (
    <>
      <Section className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">
        <div>
          <Badge>Contact</Badge>
          <h1 className="mt-5 text-4xl md:text-6xl hero-title fade-in-up">Talk to the Synafex team.</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">Book a product demo, plan an enterprise rollout, or get support from the team that knows WhatsApp operations.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              ["Demo booking", "See the WhatsApp inbox, CRM, campaigns, analytics, and automation with a Synafex expert."],
              ["Implementation planning", "Map workflows, permissions, integrations, and launch milestones."],
              ["Support options", "Get help with workspace setup, forms, API configuration, and rollout questions."],
              ["Response expectations", "Demo and expert requests receive a reply within one business day."]
            ].map(([title, text]) => (
              <Card key={title}><h3 className="font-bold">{title}</h3><p className="mt-2 text-sm text-muted-foreground">{text}</p></Card>
            ))}
          </div>
        </div>
        <Card>
          <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
            <Input label="Name" error={errors.name?.message} {...register("name")} />
            <Input label="Work email" error={errors.email?.message} {...register("email")} />
            <Input label="Company" error={errors.company?.message} {...register("company")} />
            <Input label="Phone" error={errors.phone?.message} {...register("phone")} />
            <label className="grid gap-2 text-sm font-semibold">
              Topic
              <select className="focus-ring rounded-lg border bg-background px-3 py-2" {...register("topic")}>
                <option value="demo">Demo request</option>
                <option value="sales">Talk to an Expert</option>
                <option value="support">Support</option>
                <option value="partnership">Partnership</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Message
              <textarea className="focus-ring min-h-32 rounded-lg border bg-background px-3 py-2" {...register("message")} />
              {errors.message && <span className="text-xs text-red-500">{errors.message.message}</span>}
            </label>
            <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending..." : "Send message"}</Button>
            {status === "success" && <p className="text-sm font-semibold text-primary">Thanks. Your request was sent and an auto responder is on its way.</p>}
            {status === "error" && <p className="text-sm font-semibold text-red-500">Something went wrong. Please try again.</p>}
          </form>
        </Card>
      </Section>
      <FAQ />
    </>
  );
}

function Input({ label, error, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  return (
    <label className="grid gap-2 text-sm font-semibold">
      {label}
      <input className="focus-ring rounded-lg border bg-background px-3 py-2" {...props} />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </label>
  );
}



function ProtectedRoute({ children }: { children: ReactNode }) {
  const [allowed, setAllowed] = useState(!isSupabaseConfigured);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    let isMounted = true;

    async function loadSession() {
      if (!supabase) {
        if (isMounted) setLoading(false);
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (isMounted) {
        setAllowed(Boolean(data.session));
        setLoading(false);
      }
    }

    loadSession();

    const subscription = supabase?.auth.onAuthStateChange((_event, session) => {
      setAllowed(Boolean(session));
      setLoading(false);
    });

    return () => {
      isMounted = false;
      subscription?.data.subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-r-transparent" />
      </div>
    );
  }

  if (!allowed) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

function DashboardLayout() {
  const location = useLocation();
  const active = location.pathname.replace(/\/$/, "");
  const { dark, toggle } = useTheme();
  return (
    <div className="min-h-screen bg-background">
      <div className="grid lg:grid-cols-[260px_1fr]">
        <aside className="sticky top-0 hidden h-screen border-r bg-card p-4 lg:block">
          <Link to="/" className="mb-6 flex items-center gap-2 font-bold">
            <img src="/logo.jpeg" alt="Synafex" className="h-9 w-9 rounded-lg object-cover" />
            <span className="text-base font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Synafex</span>
          </Link>
          <nav className="grid gap-4">
            {(() => {
              const groups = [
                { title: null, items: dashboardNav.slice(0, 2) },
                { title: 'Manage', items: dashboardNav.slice(2, 6) },
                { title: 'Workflows', items: dashboardNav.slice(6, 9) },
                { title: 'Settings', items: dashboardNav.slice(9) }
              ];

              return groups.map((group, idx) => (
                <div key={idx}>
                  {group.title && <div className="mb-2 px-1 text-xs font-semibold uppercase text-muted-foreground">{group.title}</div>}
                  <div className="grid gap-1">
                    {group.items.map((item) => (
                      <NavLink key={item.path} to={item.path} end={item.path === '/app'} className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold ${isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                        <item.icon className="h-4 w-4" />
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ));
            })()}
          </nav>
        </aside>
        <main>
          <header className="sticky top-0 z-30 flex items-center justify-between border-b bg-background/90 px-4 py-3 backdrop-blur lg:px-6">
            <div>
              <p className="text-sm text-muted-foreground">Synafex workspace</p>
              <h1 className="text-xl font-bold">{dashboardNav.find((item) => item.path === active)?.label ?? "Dashboard"}</h1>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={toggle}
                aria-label="Toggle theme"
                className="rounded-lg border border-border p-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <Link to="/app/settings">
                <Button variant="secondary"><Bell className="h-4 w-4" /></Button>
              </Link>
              <Link to="/app/settings">
                <Button variant="secondary"><UserPlus className="h-4 w-4" /> Invite</Button>
              </Link>
              <Link to="/login"><Button variant="ghost"><LogOut className="h-4 w-4" /></Button></Link>
            </div>
          </header>
          <div className="p-4 lg:p-6">
            <Routes>
              <Route index element={<DashboardHome />} />
              <Route path="analytics" element={<AnalyticsPage />} />
              <Route path="channels" element={<ChannelsPage />} />
              <Route path="channels/:channelId" element={<ChannelDetailPage />} />
              <Route path="contacts" element={<ContactsPage />} />
              <Route path="leads" element={<Suspense fallback={<div>Loading…</div>}><LeadsPageLazy /></Suspense>} />
              <Route path="orders" element={<Suspense fallback={<div>Loading…</div>}><OrdersPageLazy /></Suspense>} />
              <Route path="campaigns" element={<CampaignsPage />} />
              <Route path="automation" element={<AutomationPage />} />
              <Route path="inbox" element={<InboxPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}

function MetricGrid() {
  const { data } = useQuery({
    queryKey: ["analytics", "overview"],
    queryFn: () => apiGet<{ counts?: { contacts: number; leads: number; orders: number; messages: number } }>("/api/v1/analytics")
  });

  const counts = data?.counts ?? null;

  const display = counts
    ? [
      { label: "Contacts", value: counts.contacts, change: "+4%", icon: null },
      { label: "Leads", value: counts.leads, change: "+2%", icon: null },
      { label: "Orders", value: counts.orders, change: "+1%", icon: null },
      { label: "Messages", value: counts.messages, change: "+6%", icon: null }
    ]
    : metrics;

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {display.map((metric) => (
        <Card key={metric.label}>
          <div className="flex items-center justify-between">
            {metric.icon ? <metric.icon className="h-5 w-5 text-primary" /> : <div />}
            <span className="text-xs font-semibold text-primary">{metric.change}</span>
          </div>
          <div className="mt-4 text-2xl font-bold">{metric.value}</div>
          <p className="text-sm text-muted-foreground">{metric.label}</p>
        </Card>
      ))}
    </div>
  );
}

function DashboardHome() {
  const { data: ordersData, isLoading: ordersLoading } = useQuery({
    queryKey: ["orders", "recent"],
    queryFn: () => apiGet<{ data: any[]; meta: any }>("/api/v1/orders?pageSize=5"),
    staleTime: 30_000,
  });

  const recentOrders = ordersData?.data ?? [];

  return (
    <div className="grid gap-5 opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]">
      <MetricGrid />
      <div className="grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="opacity-0 translate-y-4 animate-[fadeInUp_0.6s_ease-out_forwards]">
          <ChartCard title="Growth metrics" type="area" />
        </div>
        <div className="opacity-0 translate-y-4 animate-[fadeInUp_0.7s_ease-out_forwards]">
          <ChannelCard />
        </div>
      </div>
      <div className="opacity-0 translate-y-4 animate-[fadeInUp_0.8s_ease-out_forwards]">
        {ordersLoading ? (
          <Card><p className="text-sm text-muted-foreground">Loading orders…</p></Card>
        ) : recentOrders.length === 0 ? (
          <Card>
            <h2 className="font-bold mb-2">Recent orders</h2>
            <p className="text-sm text-muted-foreground">No orders yet. Orders placed by your customers will appear here.</p>
          </Card>
        ) : (
          <ModuleTable
            title="Recent orders"
            rows={recentOrders.map((o: any) => [
              `#${o.id?.slice(0, 8) ?? "-"}`,
              o.contacts?.name ?? o.contact_id ?? "-",
              o.channel ?? "-",
              o.status ?? "-",
              currency(o.total_amount ?? 0)
            ])}
          />
        )}
      </div>
    </div>
  );
}


function AnalyticsPage() {
  const { data: campaignsData } = useQuery({
    queryKey: ["campaigns"],
    queryFn: () => apiGet<{ data: any[] }>("/api/v1/campaigns"),
  });
  const campaignsList = campaignsData?.data ?? [];

  const { data: messagesData } = useQuery({
    queryKey: ["messages"],
    queryFn: () => apiGet<{ data: any[] }>("/api/v1/messages?pageSize=5"),
  });
  const messagesList = messagesData?.data ?? [];

  const { data: ordersData } = useQuery({
    queryKey: ["orders", "recent"],
    queryFn: () => apiGet<{ data: any[] }>("/api/v1/orders?pageSize=5"),
  });
  const ordersList = ordersData?.data ?? [];

  return (
    <div className="grid gap-5 opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]">
      <MetricGrid />
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="opacity-0 translate-y-4 animate-[fadeInUp_0.6s_ease-out_forwards]" style={{ animationDelay: '0.1s' }}>
          <ChartCard title="Revenue" type="line" />
        </div>
        <div className="opacity-0 translate-y-4 animate-[fadeInUp_0.6s_ease-out_forwards]" style={{ animationDelay: '0.2s' }}>
          <ChartCard title="Messages and leads" type="bar" />
        </div>
        <div className="opacity-0 translate-y-4 animate-[fadeInUp_0.6s_ease-out_forwards]" style={{ animationDelay: '0.3s' }}>
          <ChannelCard />
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-3 opacity-0 translate-y-4 animate-[fadeInUp_0.8s_ease-out_forwards]">
        <ModuleTable title="Campaign performance" rows={campaignsList.length > 0 ? campaignsList.map((item: any) => [item.name, item.audience, item.status, item.conversion]) : [["No campaigns found", "", "", ""]]} />
        <ModuleTable title="Team performance" rows={messagesList.length > 0 ? messagesList.map((item: any) => [item.contacts?.name || item.contact_id || "Unknown", item.channel, "Sent", new Date(item.created_at).toLocaleDateString()]) : [["No messages found", "", "", ""]]} />
        <ModuleTable title="Orders" rows={ordersList.length > 0 ? ordersList.map((order: any) => [`#${order.id?.slice(0,8) || "-"}`, order.contacts?.name || "-", order.status, currency(order.total_amount || 0)]) : [["No orders found", "", "", ""]]} />
      </div>
    </div>
  );
}

function ChartCard({ title, type }: { title: string; type: "area" | "line" | "bar" }) {
  const { data: tsData, isLoading } = useQuery({
    queryKey: ["analytics", "timeseries"],
    queryFn: () => apiGet<{ data: typeof chartData }>("/api/v1/analytics/timeseries"),
    staleTime: 60_000,
  });

  // Use real data if available and has non-zero values, otherwise fall back to demo
  const hasRealData = tsData?.data && tsData.data.some(d => d.orders > 0 || d.leads > 0 || d.messages > 0);
  const displayData = hasRealData ? tsData!.data : chartData;

  return (
    <Card>
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-bold">{title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Last 6 months {!hasRealData && !isLoading && <span className="ml-1 text-xs text-amber-500">(demo data)</span>}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md px-3 py-1 text-sm text-muted-foreground hover:bg-muted">Range</button>
          <button className="rounded-md px-3 py-1 text-sm text-muted-foreground hover:bg-muted">Export</button>
        </div>
      </div>
      <div className="h-72">
        {isLoading ? (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">Loading…</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            {type === "bar" ? (
              <BarChart data={displayData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="messages" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="leads" fill="#14b8a6" radius={[6, 6, 0, 0]} />
              </BarChart>
            ) : type === "line" ? (
              <LineChart data={displayData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line dataKey="revenue" stroke="#14b8a6" strokeWidth={3} dot={{ r: 4 }} />
                <Line dataKey="orders" stroke="#f43f5e" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            ) : (
              <AreaChart data={displayData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area dataKey="revenue" stroke="#14b8a6" fill="#ccfbf1" />
              </AreaChart>
            )}
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  );
}

function ChannelCard() {
  const { data: chData, isLoading } = useQuery({
    queryKey: ["analytics", "channels"],
    queryFn: () => apiGet<{ data: typeof channelData }>("/api/v1/analytics/channels"),
    staleTime: 60_000,
  });

  const hasRealData = chData?.data && chData.data.length > 0;
  const displayChannels = hasRealData ? chData!.data : channelData;

  return (
    <Card>
      <h2 className="mb-4 font-bold">
        Channel distribution
        {!hasRealData && !isLoading && <span className="ml-2 text-xs font-normal text-amber-500">(demo)</span>}
      </h2>
      <div className="h-52">
        {isLoading ? (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">Loading…</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={displayChannels} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85}>
                {displayChannels.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
      <div className="mt-4 grid gap-2">
        {displayChannels.map((channel) => (
          <div key={channel.name} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: channel.color }} />
              {channel.name}
            </span>
            <strong>{channel.value}%</strong>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ChannelsPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["channels"],
    queryFn: () => apiGet<{ data: any[] }>('/api/v1/channels')
  });

  const channels = data?.data ?? channelData;

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {isLoading ? <div>Loading channels…</div> : error ? <div className="text-sm text-red-600">Error loading channels</div> : channels.map((channel: any) => (
        <Card key={channel.id ?? channel.name}>
          {channel.icon ? <channel.icon className="h-7 w-7" style={{ color: channel.color }} /> : <div className="h-7 w-7" />}
          <h2 className="mt-4 text-xl font-bold">{channel.display_name ?? channel.name}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{channel.description ?? `Connected, realtime-ready.`}</p>
          <Link to={`/app/channels/${(channel.name ?? channel.display_name ?? 'channel').toLowerCase()}`}>
            <Button className="mt-5 w-full" variant="secondary"><KeyRound className="h-4 w-4" /> Configure</Button>
          </Link>
        </Card>
      ))}
    </div>
  );
}

function ChannelDetailPage() {
  const { channelId } = useParams();
  const { data, isLoading } = useQuery({
    queryKey: ["channel", channelId],
    queryFn: async () => {
      const json: any = await apiGet(`/api/v1/channels?id=${channelId}`);
      return json.data ?? json.data;
    },
    enabled: Boolean(channelId)
  });

  const channel = data ?? channelData.find((item) => item.name.toLowerCase() === channelId);

  if (!channel && !isLoading) {
    return <Navigate to="/app/channels/whatsapp" replace />;
  }

  const channelMetrics = [
    ["Connected accounts", "4"],
    ["Messages today", "6,290"],
    ["Open conversations", "346"],
    ["Delivery health", "99.4%"]
  ];

  const activity = [
    `${channel.name} webhook delivered a new inbound message.`,
    `Routing rule assigned a ${channel.name} conversation to Maya.`,
    `${channel.name} campaign template synced successfully.`,
    `Status check confirmed ${channel.name} account health.`
  ];

  return (
    <div className="grid gap-5">
      <Card className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <span className="grid h-12 w-12 place-items-center rounded-lg bg-muted">
            <channel.icon className="h-6 w-6" style={{ color: channel.color }} />
          </span>
          <div>
            <Badge>{channel.name}</Badge>
            <h2 className="mt-2 text-2xl font-bold">{channel.name} management</h2>
            <p className="mt-1 text-sm text-muted-foreground">Overview, metrics, connected accounts, activity, and status for WhatsApp.</p>
          </div>
        </div>
        <Button variant="secondary"><KeyRound className="h-4 w-4" /> Manage credentials</Button>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {channelMetrics.map(([label, value]) => (
          <Card key={label}>
            <p className="text-sm text-muted-foreground">{label}</p>
            <div className="mt-3 text-2xl font-bold">{value}</div>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <h3 className="font-bold">Connected accounts</h3>
          <div className="mt-4 grid gap-3">
            {["Primary workspace", "Sales routing", "Support routing"].map((account) => (
              <div key={account} className="flex items-center justify-between rounded-lg border bg-background p-3">
                <div>
                  <strong>{account}</strong>
                  <p className="text-sm text-muted-foreground">{channel.name} account is active and monitored.</p>
                </div>
                <Badge>Active</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="font-bold">Recent activity</h3>
          <div className="mt-4 grid gap-3">
            {activity.map((item) => (
              <div key={item} className="rounded-lg border bg-background p-3 text-sm">{item}</div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="font-bold">Status cards</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {["Webhook online", "Template sync ready", "Realtime enabled"].map((status) => (
            <div key={status} className="rounded-lg border bg-background p-3">
              <Check className="mb-3 h-5 w-5 text-primary" />
              <strong>{status}</strong>
              <p className="mt-1 text-sm text-muted-foreground">Operational and ready for workspace workflows.</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function ContactsPage() {
  const [search, setSearch] = useState("");
  const { data: contactsData, isLoading } = useQuery({
    queryKey: ["contacts", search],
    queryFn: async () => {
      const params = new URLSearchParams({ page: "1", pageSize: "50" });
      if (search) params.set("search", search);
      return apiGet<{ data: any[] }>(`/api/v1/contacts?${params.toString()}`);
    }
  });

  const contactsList = contactsData?.data ?? [];

  return (
    <div className="grid gap-5">
      <Toolbar search={search} setSearch={setSearch} actions={[["Import CSV", Import], ["Export CSV", Download], ["New contact", Plus]]} />
      {isLoading ? (
        <Card><p className="text-sm text-muted-foreground">Loading contacts…</p></Card>
      ) : contactsList.length === 0 ? (
        <Card>
          <h2 className="font-bold mb-2">Contacts</h2>
          <p className="text-sm text-muted-foreground">No contacts found.</p>
        </Card>
      ) : (
        <ModuleTable title="Contacts" rows={contactsList.map((contact: any) => [contact.name, contact.channel, (contact.contact_tags || []).map((t: any) => t.tag).join(', '), contact.owner_id ?? '—', new Date(contact.created_at).toLocaleDateString()])} />
      )}
      <Card>
        <h2 className="font-bold">Contact details timeline</h2>
        <div className="mt-4 grid gap-3">
          {["Profile enriched", "Internal note added", "Campaign opened", "Lead converted"].map((event) => (
            <div key={event} className="rounded-lg border bg-background p-3 text-sm">{event}</div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function LeadsPage() {
  const { data: leadsData, isLoading } = useQuery({
    queryKey: ["leads"],
    queryFn: () => apiGet<{ data: any[] }>("/api/v1/leads"),
  });
  const leadsList = leadsData?.data ?? [];

  const groupedLeads = [
    { name: "New", leads: leadsList.filter((l: any) => l.lead_stages?.name === "New") },
    { name: "Qualified", leads: leadsList.filter((l: any) => l.lead_stages?.name === "Qualified") },
    { name: "Proposal", leads: leadsList.filter((l: any) => l.lead_stages?.name === "Proposal") },
    { name: "Won", leads: leadsList.filter((l: any) => l.lead_stages?.name === "Won") },
  ];

  return (
    <div className="grid gap-4 xl:grid-cols-4">
      {isLoading ? (
        <div className="col-span-4"><Card><p className="text-sm text-muted-foreground">Loading leads…</p></Card></div>
      ) : leadsList.length === 0 ? (
        <div className="col-span-4"><Card><p className="text-sm text-muted-foreground">No leads found. Move a contact to a lead stage.</p></Card></div>
      ) : (
        groupedLeads.map((stage) => (
          <Card key={stage.name}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold">{stage.name}</h2>
              <Badge>{stage.leads.length}</Badge>
            </div>
            <div className="grid gap-3">
              {stage.leads.map((lead: any) => (
                <div key={lead.id || lead.title} className="rounded-lg border bg-background p-3">
                  <h3 className="font-semibold">{lead.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{currency(lead.value)} / {lead.assignedTo || "Unassigned"}</p>
                </div>
              ))}
            </div>
          </Card>
        ))
      )}
    </div>
  );
}
const LeadsPageLazy = lazy(() => import("./pages/LeadsPage"));

const OrdersPageLazy = lazy(() => import("./pages/OrdersPage"));
const FeaturesPageLazy = lazy(() => import("./pages/FeaturesPage"));
const SolutionsPageLazy = lazy(() => import("./pages/SolutionsPage"));
const ResourcesPageLazy = lazy(() => import("./pages/ResourcesPage"));
const DemoPageLazy = lazy(() => import("./pages/DemoPage"));
const ProductsPageLazy = lazy(() => import("./pages/ProductsPage"));
const PricingPageLazy = lazy(() => import("./pages/PricingPage"));
const FreeToolsPageLazy = lazy(() => import("./pages/FreeToolsPage"));
const ContactSalesPageLazy = lazy(() => import("./pages/ContactSalesPage"));

function CampaignsPage() {
  const { data: campaignsData, isLoading } = useQuery({
    queryKey: ["campaigns"],
    queryFn: () => apiGet<{ data: any[] }>("/api/v1/campaigns"),
  });
  const campaignsList = campaignsData?.data ?? [];

  return (
    <div className="grid gap-5">
      <Toolbar actions={[["Create campaign", Plus], ["Upload template", Upload]]} />
      {isLoading ? (
        <Card><p className="text-sm text-muted-foreground">Loading campaigns…</p></Card>
      ) : campaignsList.length === 0 ? (
        <Card>
          <h2 className="font-bold mb-2">Campaigns</h2>
          <p className="text-sm text-muted-foreground">No campaigns found. Create one to get started.</p>
        </Card>
      ) : (
        <ModuleTable title="Campaigns" rows={campaignsList.map((item: any) => [item.name, item.audience, item.status, item.conversion])} />
      )}
      <ChartCard title="Campaign performance" type="bar" />
    </div>
  );
}

function AutomationPage() {
  const { data: automationsData, isLoading } = useQuery({
    queryKey: ["automations"],
    queryFn: () => apiGet<{ data: any[] }>("/api/v1/automations"),
  });
  const automationsList = automationsData?.data ?? [];

  return (
    <div className="grid gap-5">
      <Toolbar actions={[["New workflow", Plus]]} />
      {isLoading ? (
        <Card><p className="text-sm text-muted-foreground">Loading automations…</p></Card>
      ) : automationsList.length === 0 ? (
        <Card>
          <h2 className="font-bold mb-2">Automations</h2>
          <p className="text-sm text-muted-foreground">No automation workflows found. Create your first workflow.</p>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 lg:grid-cols-3">
            {automationsList.map((automation: any) => (
              <Card key={automation.id || automation.trigger}>
                <Badge>{automation.runs} runs</Badge>
                <h2 className="mt-4 font-bold">{automation.trigger}</h2>
                <p className="mt-2 text-sm text-muted-foreground">If {automation.condition}, then {automation.action}.</p>
              </Card>
            ))}
          </div>
          <ModuleTable title="Execution history" rows={automationsList.map((item: any) => [item.trigger, item.condition, item.action, `${item.runs} runs`])} />
        </>
      )}
    </div>
  );
}

function InboxPage() {
  const { data: messagesData, isLoading } = useQuery({
    queryKey: ["messages"],
    queryFn: () => apiGet<{ data: any[] }>("/api/v1/messages?pageSize=10"),
  });
  const messages = messagesData?.data ?? [];

  return (
    <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
      <Card>
        <h2 className="mb-4 font-bold">Unified conversations</h2>
        {isLoading ? (
           <p className="text-sm text-muted-foreground">Loading conversations…</p>
        ) : messages.length === 0 ? (
           <p className="text-sm text-muted-foreground">No messages yet.</p>
        ) : (
          <div className="grid gap-3">
            {messages.map((item: any) => (
              <div key={item.id} className="rounded-lg border bg-background p-3">
                <div className="flex items-center justify-between">
                  <strong>{item.contacts?.name || item.contact_id || "Unknown Person"}</strong>
                  <Badge>{item.channel || "Unknown"}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{item.body || "No message body"}</p>
              </div>
            ))}
          </div>
        )}
      </Card>
      <Card>
        <h2 className="font-bold">Conversation history</h2>
        <div className="mt-5 grid gap-3">
          {messages.slice(0, 5).map((m: any) => (
            <div key={m.id} className="max-w-xl rounded-lg border bg-background p-3 text-sm">{m.body}</div>
          ))}
        </div>
        <textarea className="focus-ring mt-5 min-h-28 w-full rounded-lg border bg-background p-3" placeholder="Add reply or internal note" />
        <Button className="mt-3">Send reply</Button>
      </Card>
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {["Workspace", "Users", "Roles", "Permissions", "Billing", "API Keys", "Integrations", "Notifications", "Themes"].map((item) => (
        <Card key={item}>
          <ShieldCheck className="h-5 w-5 text-primary" />
          <h2 className="mt-4 font-bold">{item}</h2>
          <p className="mt-2 text-sm text-muted-foreground">Configure governance, access, and operational preferences for this workspace.</p>
        </Card>
      ))}
    </div>
  );
}

function Toolbar({ search, setSearch, actions = [] }: { search?: string; setSearch?: (value: string) => void; actions?: [string, Icon][] }) {
  return (
    <Card className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
      {setSearch ? (
        <label className="flex min-h-10 flex-1 items-center gap-2 rounded-lg border bg-background px-3 text-sm">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input className="w-full bg-transparent outline-none" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search records" />
        </label>
      ) : <div />}
      <div className="flex flex-wrap gap-2">
        {actions.map(([label, IconComponent]) => (
          <Button key={label} variant="secondary"><IconComponent className="h-4 w-4" />{label}</Button>
        ))}
      </div>
    </Card>
  );
}

function ModuleTable({ title, rows, headers }: { title: string; rows: string[][]; headers?: string[] }) {
  return (
    <Card className="overflow-x-auto">
      <h2 className="mb-4 font-bold">{title}</h2>
      <table className="w-full min-w-[680px] text-left text-sm table-zebra">
        {headers && (
          <thead>
            <tr className="border-b">
              {headers.map((h) => (
                <th key={h} className="py-3 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.join("-")} className="border-b last:border-0 hover:shadow-soft hover:translate-y-[-2px]">
              {row.map((cell, i) => (
                <td key={cell} className={`py-3 ${headers ? "" : index === 0 ? "font-semibold" : ""}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function AppRoutes() {
  const SuspenseWrap = ({ children }: { children: React.ReactNode }) => (
    <Suspense fallback={<div className="flex min-h-[40vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-r-transparent" /></div>}>
      {children}
    </Suspense>
  );
  return (
    <Routes>
      <Route path="/" element={<PublicLayout><MarketingHomePage /></PublicLayout>} />
      <Route path="/features" element={<PublicLayout><SuspenseWrap><FeaturesPageLazy /></SuspenseWrap></PublicLayout>} />
      <Route path="/products" element={<PublicLayout><SuspenseWrap><ProductsPageLazy /></SuspenseWrap></PublicLayout>} />
      <Route path="/solutions" element={<PublicLayout><SuspenseWrap><SolutionsPageLazy /></SuspenseWrap></PublicLayout>} />
      <Route path="/resources" element={<PublicLayout><SuspenseWrap><ResourcesPageLazy /></SuspenseWrap></PublicLayout>} />
      <Route path="/pricing" element={<PublicLayout><SuspenseWrap><PricingPageLazy /></SuspenseWrap></PublicLayout>} />
      <Route path="/free-tools" element={<PublicLayout><SuspenseWrap><FreeToolsPageLazy /></SuspenseWrap></PublicLayout>} />
      <Route path="/contact-sales" element={<PublicLayout><SuspenseWrap><ContactSalesPageLazy /></SuspenseWrap></PublicLayout>} />
      <Route path="/demo" element={<PublicLayout><SuspenseWrap><DemoPageLazy /></SuspenseWrap></PublicLayout>} />
      <Route path="/integrations" element={<PublicLayout><IntegrationsPage /></PublicLayout>} />
      <Route path="/problems" element={<PublicLayout><ProblemsPage /></PublicLayout>} />
      <Route path="/resources" element={<PublicLayout><ResourcesPage /></PublicLayout>} />
      <Route path="/about" element={<PublicLayout><AboutPage /></PublicLayout>} />
      <Route path="/contact" element={<PublicLayout><ContactPage /></PublicLayout>} />
      <Route path="/login" element={<AuthPage initialMode="login" />} />
      <Route path="/register" element={<AuthPage initialMode="register" />} />
      <Route path="/forgot-password" element={<AuthPage initialMode="forgot" />} />
      <Route path="/reset-password" element={<AuthPage initialMode="reset" />} />
      <Route path="/app/*" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export function App() {
  return <AppRoutes />;
}

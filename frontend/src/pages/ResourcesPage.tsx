import Section from "../components/Section";
import Badge from "../components/Badge";
import { Link } from "react-router-dom";
import {
  BookOpen, Code2, Shield, HelpCircle, Calculator, TrendingUp, Map, Briefcase
} from "lucide-react";

const resources = [
  {
    icon: BookOpen,
    title: "Guides",
    tag: "Docs",
    tagColor: "text-blue-400",
    desc: "Step-by-step implementation and integration guides to get your team live fast.",
    href: "/resources/guides"
  },
  {
    icon: Code2,
    title: "API Docs",
    tag: "Developer",
    tagColor: "text-purple-400",
    desc: "Full REST API reference for developers building integrations and custom automations.",
    href: "/resources/api"
  },
  {
    icon: Shield,
    title: "Security & Compliance",
    tag: "Trust",
    tagColor: "text-green-400",
    desc: "Data protection, GDPR compliance, encryption standards, and access control documentation.",
    href: "/resources/security"
  },
  {
    icon: HelpCircle,
    title: "Help Center",
    tag: "Support",
    tagColor: "text-cyan-400",
    desc: "Browse answers to common questions, troubleshooting guides, and workspace setup tips.",
    href: "/contact"
  },
  {
    icon: Calculator,
    title: "Pricing Calculator",
    tag: "Tool",
    tagColor: "text-orange-400",
    desc: "Estimate your monthly messaging costs based on volume, destination, and template type.",
    href: "/free-tools"
  },
  {
    icon: TrendingUp,
    title: "ROI Calculator",
    tag: "Tool",
    tagColor: "text-orange-400",
    desc: "Calculate the return on investment your team can expect from adopting Synafex workflows.",
    href: "/free-tools"
  },
  {
    icon: Map,
    title: "Roadmap",
    tag: "Product",
    tagColor: "text-indigo-400",
    desc: "See what features are coming next, what's in beta, and where the platform is heading.",
    href: "#roadmap"
  },
  {
    icon: Briefcase,
    title: "Careers",
    tag: "Company",
    tagColor: "text-pink-400",
    desc: "Join a team building the next generation of customer operations software.",
    href: "#careers"
  }
];

export default function ResourcesPage() {
  return (
    <Section>
      <div className="max-w-5xl mx-auto py-16">
        <div className="mb-12">
          <Badge>All Resources</Badge>
          <h1 className="mt-6 text-5xl font-bold">Find what you need.</h1>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {resources.map((res) => {
            const Icon = res.icon;
            return (
              <Link
                key={res.title}
                to={res.href}
                className="group flex items-start gap-5 rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-lg hover:-translate-y-0.5"
              >
                <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-foreground">{res.title}</h3>
                    <span className={`text-xs font-semibold ${res.tagColor}`}>{res.tag}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{res.desc}</p>
                </div>
                <span className="mt-1 text-muted-foreground group-hover:text-primary transition-colors">→</span>
              </Link>
            );
          })}
        </div>

        {/* Roadmap section */}
        <div id="roadmap" className="mt-24 scroll-mt-20">
          <h2 className="text-3xl font-bold mb-4">Product Roadmap</h2>
          <p className="text-muted-foreground mb-8 text-lg">Here's what we're building next.</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { quarter: "Q3 2025", status: "In Beta", items: ["WhatsApp AI Reply Suggestions", "Bulk broadcast scheduling", "Custom pipeline builder"] },
              { quarter: "Q4 2025", status: "Planned", items: ["Shopify native integration", "Voice notes in inbox", "Team analytics dashboard"] },
              { quarter: "Q1 2026", status: "Exploring", items: ["Instagram DM full support", "Multi-language automation", "API v2 with webhooks"] }
            ].map(phase => (
              <div key={phase.quarter} className="rounded-xl border bg-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold">{phase.quarter}</h3>
                  <Badge>{phase.status}</Badge>
                </div>
                <ul className="space-y-2">
                  {phase.items.map(item => (
                    <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Careers section */}
        <div id="careers" className="mt-24 scroll-mt-20">
          <h2 className="text-3xl font-bold mb-4">Careers</h2>
          <p className="text-muted-foreground mb-8 text-lg">Join a team building the next generation of customer operations software.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { role: "Senior Full-Stack Engineer", dept: "Engineering", type: "Remote" },
              { role: "Product Designer", dept: "Design", type: "Remote" },
              { role: "Sales Development Rep", dept: "Sales", type: "Hybrid – Karachi" },
              { role: "Customer Success Manager", dept: "Support", type: "Remote" }
            ].map(job => (
              <div key={job.role} className="rounded-xl border bg-card p-6 flex items-center justify-between group hover:border-primary/40 transition-colors">
                <div>
                  <h3 className="font-bold">{job.role}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{job.dept} · {job.type}</p>
                </div>
                <Link to="/contact" className="text-primary font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">Apply →</Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

import React from "react";
import { Link } from "react-router-dom";
import Section from "../components/Section";
import Badge from "../components/Badge";
import Button from "../components/Button";
import SolutionCard from "../components/SolutionCard";

const SOLUTIONS = [
  {
    category: "Finance",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
      </svg>
    ),
    title: "Accounts & Finance",
    description:
      "Automate invoice reminders, payment confirmations, and financial updates through direct messaging so finance teams spend less time chasing and more time reporting.",
    outcomes: [
      "Automated payment reminder flows",
      "Instant transaction confirmations",
      "Invoice delivery via chat",
      "Reconciliation-ready reporting",
    ],
  },
  {
    category: "Human Resources",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "HR & People Ops",
    description:
      "Streamline candidate communication, onboarding workflows, and employee updates through automated messaging that keeps HR focused on people, not paperwork.",
    outcomes: [
      "Candidate interview scheduling",
      "Onboarding checklist automation",
      "Employee announcement broadcasts",
      "Leave & approval request flows",
    ],
  },
  {
    category: "Customer Support",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: "Customer Support",
    description:
      "Give support teams a unified inbox, SLA tracking, and conversation history so every agent has full context and every customer gets a fast, consistent response.",
    outcomes: [
      "Unified multi-channel inbox",
      "SLA tracking and escalations",
      "Full conversation history",
      "Canned replies and knowledge base",
    ],
  },
  {
    category: "Marketing",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
      </svg>
    ),
    title: "Marketing Campaigns",
    description:
      "Run targeted messaging campaigns with audience segmentation, delivery analytics, and conversion tracking — all from the same workspace your sales team uses.",
    outcomes: [
      "Audience segmentation & targeting",
      "Campaign delivery analytics",
      "Conversion and click tracking",
      "A/B testing support",
    ],
  },
  {
    category: "Operations",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: "Operations & Logistics",
    description:
      "Keep operations teams informed with automated order status updates, delivery confirmations, and exception alerts sent directly to customers.",
    outcomes: [
      "Order status notifications",
      "Delivery confirmations",
      "Exception alerts and escalations",
      "Vendor communication workflows",
    ],
  },
  {
    category: "Leadership",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Leadership & Governance",
    description:
      "Provide leadership with a real-time view of team performance, customer trends, and operational health through executive-ready dashboards.",
    outcomes: [
      "Real-time performance dashboards",
      "Cross-team visibility",
      "Audit logs and compliance",
      "Role-based access controls",
    ],
  },
  {
    category: "E-commerce",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    title: "E-commerce & Retail",
    description:
      "Automate abandoned cart recovery, order confirmations, and delivery tracking. Handle customer inquiries natively through messaging channels.",
    outcomes: [
      "Abandoned cart recovery flows",
      "Order and delivery tracking",
      "Product recommendation broadcasts",
      "Return and refund handling",
    ],
  },
  {
    category: "Travel",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Travel & Hospitality",
    description:
      "Send booking confirmations, travel itineraries, and manage concierge services through messaging channels to enhance guest experiences.",
    outcomes: [
      "Booking confirmations & reminders",
      "Travel itineraries delivery",
      "Digital concierge services",
      "Feedback and review collection",
    ],
  },
  {
    category: "Real Estate",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "Real Estate",
    description:
      "Automate lead qualification, schedule property viewings, and send follow-ups to keep your pipeline moving without manual effort.",
    outcomes: [
      "Automated lead qualification",
      "Property viewing scheduling",
      "New listing broadcasts",
      "Document collection workflows",
    ],
  },
  {
    category: "Education",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm0 0v7" />
      </svg>
    ),
    title: "Education",
    description:
      "Manage admissions, send fee reminders, and broadcast important announcements to students and parents through unified messaging.",
    outcomes: [
      "Admission inquiry automation",
      "Fee reminders and collections",
      "Event and exam announcements",
      "Student support helpdesk",
    ],
  },
];

export default function SolutionsPage() {
  return (
    <main>
      {/* Hero */}
      <Section className="opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]">
        <Badge className="bg-primary/10 text-primary border-primary/20">Solutions</Badge>
        <h1 className="mt-4 text-4xl font-bold md:text-6xl hero-title bg-gradient-to-r from-gray-900 via-primary to-blue-600 bg-clip-text text-transparent">
          Solutions built for every team.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Whether you run accounts, HR, support, or operations — Synafex provides workflow solutions that reduce manual effort and improve visibility across your organisation.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link to="/demo">
            <Button className="hover:scale-105 transition-transform">
              See it in action
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="secondary" className="hover:border-primary/40 transition-colors">
              Talk to an expert
            </Button>
          </Link>
        </div>
      </Section>

      {/* Solutions Grid */}
      <Section>
        <div className="mb-8">
          <Badge>All Solutions</Badge>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">The right workflow for every department.</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Synafex is designed for the teams doing the work — with flows that fit their daily operations, not generic CRM templates.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((solution, i) => (
            <SolutionCard key={solution.title} {...solution} delay={i * 0.1} />
          ))}
        </div>
      </Section>

      {/* Stats band */}
      <div className="bg-card">
        <Section>
          <div className="grid gap-6 md:grid-cols-4 text-center">
            {[
              { value: "40%", label: "Faster response times" },
              { value: "3×", label: "More leads converted" },
              { value: "60%", label: "Less manual follow-up" },
              { value: "99.9%", label: "Platform uptime" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-4xl font-bold text-primary">{stat.value}</div>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* CTA */}
      <Section>
        <div className="rounded-2xl bg-gradient-to-br from-primary to-blue-700 px-8 py-12 text-white text-center shadow-xl">
          <h2 className="text-3xl font-bold">Find the right solution for your team.</h2>
          <p className="mt-3 text-blue-100 max-w-xl mx-auto">
            Talk to a Synafex expert and we'll map the right workflows to your department's specific challenges.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/demo">
              <Button className="bg-white text-primary hover:bg-blue-50 hover:scale-105 transition-all">
                Book a demo
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary" className="border-white/30 text-white bg-white/10 hover:bg-white/20 transition-colors">
                Contact sales
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </main>
  );
}

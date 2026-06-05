import React from "react";
import { Link } from "react-router-dom";
import Section from "../components/Section";
import Badge from "../components/Badge";
import Button from "../components/Button";
import ProductCard from "../components/ProductCard";
import IndustryCard from "../components/IndustryCard";

const PRODUCTS = [
  {
    badge: "Team Box",
    title: "Team Inbox",
    description:
      "A shared inbox that unifies all inbound conversations across channels for your entire team — with assignments, notes, and real-time ownership.",
    highlights: ["Smart conversation routing", "Internal notes and mentions", "Team assignment & handoff"],
    icon: <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    accent: "#1e40af",
  },
  {
    badge: "Payment",
    title: "Payment Collection",
    description:
      "Send payment links and receive confirmations directly through your messaging channels, keeping transactions inside the conversation.",
    highlights: ["Send payment links via chat", "Automatic receipt confirmation", "Order-linked transactions"],
    icon: <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>,
    accent: "#0369a1",
  },
  {
    badge: "AI Mate",
    title: "AI Mate",
    description:
      "An AI assistant that drafts replies, suggests next steps, and summarizes conversations so your team responds faster and smarter.",
    highlights: ["AI-powered reply drafts", "Conversation summaries", "Intent detection & tagging"],
    icon: <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    accent: "#7c3aed",
  },
  {
    badge: "Sales & CRM",
    title: "Sales & CRM",
    description:
      "A full CRM layer with lead stages, deal tracking, contact enrichment, and pipeline reporting built for conversational sales teams.",
    highlights: ["Lead pipeline with stages", "Contact history timeline", "Deal value and owner tracking"],
    icon: <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
    accent: "#059669",
  },
];

const CHANNELS = [
  { name: "Email", description: "Two-way email communication with your contacts, tracked inside Synafex.", emoji: "✉️" },
  { name: "Messenger", description: "Connect Facebook Messenger for a unified social inbox experience.", emoji: "💬" },
  { name: "Instagram DM", description: "Manage Instagram direct messages alongside all your other channels.", emoji: "📸" },
  { name: "Live Chat", description: "Add a chat widget to your website and respond from the same workspace.", emoji: "🌐" },
];

const INTEGRATIONS = [
  "Shopify", "WooCommerce", "HubSpot", "Salesforce",
  "Zapier", "Make", "Google Sheets", "Slack",
  "Stripe", "PayPal", "Calendly", "Typeform",
];

const INDUSTRIES = [
  {
    emoji: "🛍️",
    title: "Retail & E-commerce",
    description: "Handle order enquiries, returns, and promotions through one conversational workspace.",
    useCases: ["Order tracking", "Returns", "Promotions"],
  },
  {
    emoji: "🏥",
    title: "Healthcare",
    description: "Manage appointment reminders, follow-ups, and patient queries at scale.",
    useCases: ["Appointment reminders", "Follow-ups", "Patient queries"],
  },
  {
    emoji: "🎓",
    title: "Education",
    description: "Engage students and parents through automated enrolment and support flows.",
    useCases: ["Enrolment", "Student support", "Fee reminders"],
  },
  {
    emoji: "🏠",
    title: "Real Estate",
    description: "Qualify leads, book viewings, and follow up on property enquiries automatically.",
    useCases: ["Lead qualification", "Viewing bookings", "Follow-ups"],
  },
];

export default function ProductsPage() {
  return (
    <main>
      {/* Hero */}
      <Section className="opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]">
        <Badge className="bg-primary/10 text-primary border-primary/20">Products</Badge>
        <h1 className="mt-4 text-4xl font-bold md:text-6xl hero-title bg-gradient-to-r from-gray-900 via-primary to-blue-600 bg-clip-text text-transparent">
          Everything your team needs in one workspace.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          From shared inboxes and AI-powered replies to CRM, payments, and automation — Synafex brings every customer-facing workflow into a single connected platform.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link to="/demo">
            <Button className="hover:scale-105 transition-transform">
              Book a demo
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
            </Button>
          </Link>
          <Link to="/pricing">
            <Button variant="secondary" className="hover:border-primary/40 transition-colors">
              View pricing
            </Button>
          </Link>
        </div>
      </Section>

      {/* Core Products */}
      <Section>
        <div className="mb-8">
          <Badge>Core Products</Badge>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">Built for the full customer journey.</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Each product is purpose-built to handle a specific part of the customer lifecycle and integrates seamlessly with the rest.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.title} {...product} delay={i * 0.1} />
          ))}
        </div>
      </Section>

      {/* Channels */}
      <div className="bg-card">
        <Section>
          <div className="mb-8">
            <Badge>Channels</Badge>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">Connect every channel your customers use.</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Synafex aggregates all your inbound and outbound communication into one unified workspace.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {CHANNELS.map((ch, i) => (
              <div
                key={ch.name}
                className="rounded-xl border bg-background p-5 opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/30"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-3xl mb-3">{ch.emoji}</div>
                <h3 className="font-bold">{ch.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{ch.description}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* Integrations */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1fr] lg:items-center">
          <div>
            <Badge>Integrations</Badge>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">Connect with your existing tools.</h2>
            <p className="mt-3 text-muted-foreground">
              Bring e-commerce, payments, CRM, automation, and spreadsheets into the same operating workspace via native integrations.
            </p>
            <Link to="/demo">
              <Button className="mt-6 hover:scale-105 transition-transform">Explore integrations</Button>
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {INTEGRATIONS.map((item, i) => (
              <div
                key={item}
                className="rounded-xl border bg-card px-4 py-4 text-center text-sm font-semibold opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards] transition-all hover:-translate-y-0.5 hover:text-primary hover:border-primary/30 cursor-default"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Industries */}
      <div className="bg-card">
        <Section>
          <div className="mb-8">
            <Badge>Industries</Badge>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">Designed for teams across every industry.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((industry, i) => (
              <IndustryCard key={industry.title} {...industry} delay={i * 0.1} />
            ))}
          </div>
        </Section>
      </div>

      {/* CTA */}
      <Section>
        <div className="rounded-2xl bg-gradient-to-br from-primary to-blue-700 px-8 py-12 text-white text-center shadow-xl">
          <h2 className="text-3xl font-bold">Ready to bring it all together?</h2>
          <p className="mt-3 text-blue-100 max-w-xl mx-auto">
            Start with any product and expand as your team grows. All Synafex products work together natively.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/demo">
              <Button className="bg-white text-primary hover:bg-blue-50 hover:scale-105 transition-all">
                Book a demo
              </Button>
            </Link>
            <Link to="/pricing">
              <Button variant="secondary" className="border-white/30 text-white bg-white/10 hover:bg-white/20 transition-colors">
                View pricing
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </main>
  );
}

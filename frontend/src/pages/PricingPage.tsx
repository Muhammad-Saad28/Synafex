import React from "react";
import { Link } from "react-router-dom";
import Section from "../components/Section";
import Badge from "../components/Badge";
import Button from "../components/Button";
import PricingCalculator from "../components/PricingCalculator";

const TIERS = [
  {
    name: "Starter",
    monthly: 29,
    yearly: 24,
    description: "For small teams getting started with messaging automation.",
    features: [
      "1 connected channel",
      "Up to 3 team members",
      "1,000 contacts",
      "Basic automation flows",
      "Email support",
    ],
    popular: false,
    cta: "Start free trial",
  },
  {
    name: "Growth",
    monthly: 79,
    yearly: 65,
    description: "For growing teams needing multi-channel ops and CRM.",
    features: [
      "3 connected channels",
      "Up to 10 team members",
      "10,000 contacts",
      "Advanced automation",
      "CRM and lead pipeline",
      "Priority support",
    ],
    popular: true,
    cta: "Start free trial",
  },
  {
    name: "Business",
    monthly: 199,
    yearly: 165,
    description: "For established teams running full customer operations.",
    features: [
      "Unlimited channels",
      "Up to 30 team members",
      "100,000 contacts",
      "AI Mate included",
      "Analytics dashboards",
      "Custom integrations",
      "SLA support",
    ],
    popular: false,
    cta: "Start free trial",
  },
  {
    name: "Enterprise",
    monthly: "Custom",
    yearly: "Custom",
    description: "For large organisations needing custom limits, governance, and procurement support.",
    features: [
      "Unlimited everything",
      "Unlimited team members",
      "Dedicated success manager",
      "Custom onboarding",
      "SOC 2 & GDPR docs",
      "SLA guarantees",
      "Custom contract & billing",
    ],
    popular: false,
    cta: "Talk to an expert",
  },
];

const FAQS = [
  ["Is there a free trial?", "Yes — all paid plans include a 14-day free trial. No credit card required."],
  ["Can I change plans later?", "You can upgrade or downgrade at any time. Changes take effect from the next billing cycle."],
  ["What counts as a contact?", "Any unique person in your CRM or inbox. Archived contacts do not count toward your limit."],
  ["Do you offer annual billing?", "Yes — annual billing saves up to 20% compared to monthly. You can switch at any time."],
  ["Is there a setup fee?", "No setup fees on any plan. Enterprise customers may have custom onboarding packages."],
  ["How does support work?", "Starter gets email support. Growth and above get priority support. Enterprise gets a dedicated success manager."],
];

export default function PricingPage() {
  const [billing, setBilling] = React.useState<"monthly" | "yearly">("monthly");

  return (
    <main>
      {/* Hero */}
      <Section className="opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Badge className="bg-primary/10 text-primary border-primary/20">Pricing</Badge>
            <h1 className="mt-4 text-4xl font-bold md:text-6xl hero-title bg-gradient-to-r from-gray-900 via-primary to-blue-600 bg-clip-text text-transparent">
              Simple, transparent pricing.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Start with a free trial on any plan. Scale as your team grows.
            </p>
          </div>
          <div className="inline-flex rounded-lg border bg-card p-1 shadow-sm">
            {(["monthly", "yearly"] as const).map((cycle) => (
              <button
                key={cycle}
                onClick={() => setBilling(cycle)}
                className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors duration-200 capitalize ${
                  billing === cycle
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                {cycle}
                {cycle === "yearly" && (
                  <span className="ml-1.5 rounded-full bg-emerald-100 px-1.5 py-0.5 text-xs font-bold text-emerald-700">
                    Save 20%
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {TIERS.map((tier, i) => (
            <div
              key={tier.name}
              className={`opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards] ${
                tier.popular ? "lg:scale-105 z-10" : ""
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                className={`h-full flex flex-col rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                  tier.popular
                    ? "border-primary ring-2 ring-primary bg-primary/5"
                    : "bg-card hover:border-primary/30"
                }`}
              >
                {tier.popular && (
                  <div className="mb-4">
                    <Badge className="bg-primary text-white border-primary">Most Popular</Badge>
                  </div>
                )}
                <h2 className="text-xl font-bold">{tier.name}</h2>
                <div className="mt-4">
                  {typeof tier.monthly === "number" ? (
                    <span className="text-4xl font-bold">
                      ${billing === "monthly" ? tier.monthly : tier.yearly}
                      <span className="text-base font-normal text-muted-foreground">/mo</span>
                    </span>
                  ) : (
                    <span className="text-3xl font-bold text-primary">Custom</span>
                  )}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{tier.description}</p>
                <ul className="mt-5 grid gap-2 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <svg className="mt-0.5 h-4 w-4 shrink-0 text-primary" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to={tier.name === "Enterprise" ? "/contact" : "/demo"} className="mt-6">
                  <button
                    className={`w-full rounded-lg py-2.5 text-sm font-semibold transition-all duration-200 hover:scale-[1.02] ${
                      tier.popular
                        ? "bg-primary text-white hover:brightness-95"
                        : "border border-primary/30 text-primary hover:bg-primary hover:text-white"
                    }`}
                  >
                    {tier.cta}
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Pricing Calculator */}
      <Section>
        <div className="mb-6">
          <Badge>Pricing Calculator</Badge>
          <h2 className="mt-4 text-3xl font-bold">Estimate your messaging costs.</h2>
          <p className="mt-2 text-muted-foreground">
            Use the calculator below to estimate your monthly and annual messaging spend based on destination and template category.
          </p>
        </div>
        <PricingCalculator />
      </Section>

      {/* Enterprise banner */}
      <Section>
        <div className="rounded-2xl border bg-gradient-to-br from-card to-muted border-primary/20 px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <Badge>Enterprise</Badge>
            <h2 className="mt-3 text-2xl font-bold">Need rollout planning, custom limits, or procurement support?</h2>
            <p className="mt-2 text-muted-foreground">
              Talk with a Synafex expert about governance, onboarding, integrations, and success milestones.
            </p>
          </div>
          <Link to="/contact">
            <Button className="hover:scale-105 transition-transform shrink-0">Talk to an expert</Button>
          </Link>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="mb-8">
          <Badge>FAQ</Badge>
          <h2 className="mt-4 text-3xl font-bold">Common pricing questions.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {FAQS.map(([q, a], i) => (
            <div
              key={q}
              className="rounded-xl border bg-card p-5 opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]"
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <h3 className="font-bold">{q}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{a}</p>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}

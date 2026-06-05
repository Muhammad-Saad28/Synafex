
import React, { useState } from "react";
import Section from "../components/Section";
import Badge from "../components/Badge";
import Button from "../components/Button";
import Card from "../components/Card";
import { apiUrl } from "../lib/api";

const USE_CASES = [
  { icon: "🚀", label: "Product demo" },
  { icon: "💼", label: "Enterprise rollout" },
  { icon: "🔌", label: "API integration" },
  { icon: "🤝", label: "Partnership" },
  { icon: "🛠️", label: "Implementation help" },
  { icon: "📊", label: "Analytics consulting" },
];

const TRUST_ITEMS = [
  { icon: "⚡", title: "Reply within 1 business day", desc: "All demo and sales requests are responded to within one business day." },
  { icon: "🔒", title: "No pressure sales", desc: "We'll understand your needs first. No unsolicited follow-ups." },
  { icon: "🎯", title: "Customised demo", desc: "Your demo is tailored to your team's specific workflows and channels." },
  { icon: "📞", title: "Dedicated expert", desc: "You'll speak directly with a Synafex solutions expert, not a call centre." },
];

export default function ContactSalesPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [useCase, setUseCase] = useState("Product demo");
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(apiUrl("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, topic: useCase }),
      });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) setForm({ name: "", email: "", company: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <main>
      {/* Hero */}
      <Section className="opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]">
        <Badge className="bg-primary/10 text-primary border-primary/20">Contact Sales</Badge>
        <h1 className="mt-4 text-4xl font-bold md:text-6xl hero-title bg-gradient-to-r from-gray-900 via-primary to-blue-600 bg-clip-text text-transparent">
          Let's talk about your team's needs.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Whether you're exploring Synafex for the first time or planning an enterprise rollout, our team is ready to help you design the right solution.
        </p>
      </Section>

      {/* Form + Trust */}
      <Section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        {/* Form */}
        <Card className="border-primary/20 shadow-lg">
          {status === "success" ? (
            <div className="py-12 text-center">
              <div className="text-5xl mb-4">✅</div>
              <h2 className="text-2xl font-bold">Message sent!</h2>
              <p className="mt-3 text-muted-foreground">
                We've received your request and will be in touch within one business day.
              </p>
              <Button className="mt-6 hover:scale-105 transition-transform" onClick={() => setStatus("idle")}>
                Send another message
              </Button>
            </div>
          ) : (
            <form className="grid gap-5" onSubmit={handleSubmit}>
              <h2 className="text-xl font-bold">Get in touch</h2>

              {/* Use case picker */}
              <div>
                <label className="mb-2 block text-sm font-semibold">What brings you here?</label>
                <div className="flex flex-wrap gap-2">
                  {USE_CASES.map((uc) => (
                    <button
                      key={uc.label}
                      type="button"
                      onClick={() => setUseCase(uc.label)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${useCase === uc.label
                          ? "bg-primary text-white"
                          : "border text-muted-foreground hover:border-primary/40 hover:text-primary"
                        }`}
                    >
                      {uc.icon} {uc.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold">
                  Full name *
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Jane Smith"
                    className="rounded-lg border bg-background px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary transition-colors hover:border-primary/40"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold">
                  Work email *
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="jane@company.com"
                    className="rounded-lg border bg-background px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary transition-colors hover:border-primary/40"
                  />
                </label>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold">
                  Company
                  <input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Acme Corp"
                    className="rounded-lg border bg-background px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary transition-colors hover:border-primary/40"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold">
                  Phone
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 555 000 0000"
                    className="rounded-lg border bg-background px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary transition-colors hover:border-primary/40"
                  />
                </label>
              </div>

              <label className="grid gap-2 text-sm font-semibold">
                Message
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your team size, current tools, and what you'd like to achieve with Synafex..."
                  rows={4}
                  className="rounded-lg border bg-background px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary transition-colors hover:border-primary/40 resize-none"
                />
              </label>

              {status === "error" && (
                <p className="text-sm font-semibold text-red-500">
                  Something went wrong. Please try again or email us directly.
                </p>
              )}

              <Button
                type="submit"
                disabled={status === "sending"}
                className="py-3 text-base hover:scale-[1.02] transition-transform"
              >
                {status === "sending" ? "Sending..." : "Send message →"}
              </Button>
            </form>
          )}
        </Card>

        {/* Trust signals */}
        <div className="grid gap-5">
          <div>
            <h2 className="text-2xl font-bold">What to expect</h2>
            <p className="mt-2 text-muted-foreground">
              We take every inquiry seriously. Here's how our sales process works.
            </p>
          </div>
          {TRUST_ITEMS.map((item, i) => (
            <div
              key={item.title}
              className="flex gap-4 rounded-xl border bg-card p-4 opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards] transition-all duration-300 hover:border-primary/30 hover:shadow-md"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xl">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-sm">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}

          {/* Social proof */}
          <div className="rounded-xl border bg-gradient-to-br from-primary/5 to-blue-50/30 p-5 border-primary/20">
            <div className="flex gap-1 text-primary mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <p className="text-sm font-medium">
              "The Synafex team understood our workflow challenges within the first call and had us live within a week."
            </p>
            <p className="mt-3 text-xs text-muted-foreground font-semibold">— Operations Director, logistics company</p>
          </div>
        </div>
      </Section>
    </main>
  );
}

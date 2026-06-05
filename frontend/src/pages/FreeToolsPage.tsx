import React, { useState } from "react";
import { Link } from "react-router-dom";
import Section from "../components/Section";
import Badge from "../components/Badge";
import Button from "../components/Button";
import PricingCalculator from "../components/PricingCalculator";

// ROI Calculator
function ROICalculator() {
  const [agents, setAgents] = useState(5);
  const [avgSalary, setAvgSalary] = useState(40000);
  const [timeSaved, setTimeSaved] = useState(30);

  const annualTimeSaved = (agents * avgSalary * timeSaved) / 100;
  const synafexCost = 79 * 12; // Growth plan annual
  const roi = ((annualTimeSaved - synafexCost) / synafexCost) * 100;

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm border-primary/20 bg-gradient-to-br from-card to-blue-50/20">
      <h3 className="text-xl font-bold">ROI Calculator</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Estimate the return on investment from adopting Synafex workflows.
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <label className="grid gap-2 text-sm font-semibold">
          Number of Agents
          <input
            type="number"
            min={1}
            max={500}
            value={agents}
            onChange={(e) => setAgents(Number(e.target.value))}
            className="rounded-lg border bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Avg. Annual Salary ($)
          <input
            type="number"
            min={10000}
            step={1000}
            value={avgSalary}
            onChange={(e) => setAvgSalary(Number(e.target.value))}
            className="rounded-lg border bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Time Saved per Agent (%)
          <input
            type="number"
            min={1}
            max={80}
            value={timeSaved}
            onChange={(e) => setTimeSaved(Number(e.target.value))}
            className="rounded-lg border bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
      </div>

      <div className="mt-2 px-1">
        <input
          type="range"
          min={1}
          max={80}
          value={timeSaved}
          onChange={(e) => setTimeSaved(Number(e.target.value))}
          className="w-full accent-primary"
        />
        <div className="mt-1 flex justify-between text-xs text-muted-foreground">
          <span>1%</span><span>80%</span>
        </div>
      </div>

      <div className="mt-6 grid gap-4 rounded-xl border bg-background p-5 md:grid-cols-3">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Annual Value Saved</p>
          <div className="mt-1 text-2xl font-bold text-primary">${annualTimeSaved.toLocaleString()}</div>
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Platform Cost (Growth)</p>
          <div className="mt-1 text-2xl font-bold">${synafexCost.toLocaleString()}</div>
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Estimated ROI</p>
          <div className={`mt-1 text-2xl font-bold ${roi >= 0 ? "text-emerald-600" : "text-red-500"}`}>
            {roi >= 0 ? "+" : ""}{roi.toFixed(0)}%
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        * Based on time saved from reduced manual work. Actual results vary by team size and workflow complexity.
      </p>

      <Link to="/demo">
        <Button className="mt-5 hover:scale-105 transition-transform">Book a demo to validate this estimate</Button>
      </Link>
    </div>
  );
}

const TOOLS = [
  {
    title: "Messaging Pricing Calculator",
    description:
      "Estimate your monthly messaging costs based on volume, destination country, and message template category.",
    tag: "Calculator",
    emoji: "🧮",
  },
  {
    title: "ROI Calculator",
    description:
      "Calculate the return on investment your team can expect by adopting Synafex workflow automation.",
    tag: "Calculator",
    emoji: "📈",
  },
  {
    title: "Response Time Benchmark",
    description:
      "Compare your current average response time against industry benchmarks to identify gaps and improvement areas.",
    tag: "Benchmark",
    emoji: "⏱️",
  },
  {
    title: "Team Capacity Planner",
    description:
      "Estimate how many agents you need to handle your current messaging volume with healthy SLA headroom.",
    tag: "Planner",
    emoji: "👥",
  },
];

export default function FreeToolsPage() {
  const [activeTool, setActiveTool] = useState<"pricing" | "roi">("pricing");

  return (
    <main>
      {/* Hero */}
      <Section className="opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]">
        <Badge className="bg-primary/10 text-primary border-primary/20">Free Tools</Badge>
        <h1 className="mt-4 text-4xl font-bold md:text-6xl hero-title bg-gradient-to-r from-gray-900 via-primary to-blue-600 bg-clip-text text-transparent">
          Free tools to plan smarter.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Use our free calculators and planning tools to estimate costs, measure ROI, and benchmark your team before you commit to anything.
        </p>
      </Section>

      {/* Tool cards overview */}
      <Section>
        <div className="mb-8">
          <Badge>Available Tools</Badge>
          <h2 className="mt-4 text-3xl font-bold">Four tools. Zero cost.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {TOOLS.map((tool, i) => (
            <div
              key={tool.title}
              className="group cursor-pointer rounded-xl border bg-card p-5 opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards] transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
              style={{ animationDelay: `${i * 0.1}s` }}
              onClick={() => {
                if (tool.title.toLowerCase().includes("roi")) setActiveTool("roi");
                else if (tool.title.toLowerCase().includes("pricing")) setActiveTool("pricing");
              }}
            >
              <div className="text-3xl mb-3">{tool.emoji}</div>
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                {tool.tag}
              </span>
              <h3 className="mt-2 font-bold group-hover:text-primary transition-colors duration-200">{tool.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{tool.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Interactive Tools */}
      <Section>
        {/* Tab switcher */}
        <div className="mb-6 flex gap-2">
          <button
            onClick={() => setActiveTool("pricing")}
            className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
              activeTool === "pricing"
                ? "bg-primary text-white shadow-sm"
                : "border text-muted-foreground hover:bg-muted"
            }`}
          >
            🧮 Pricing Calculator
          </button>
          <button
            onClick={() => setActiveTool("roi")}
            className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
              activeTool === "roi"
                ? "bg-primary text-white shadow-sm"
                : "border text-muted-foreground hover:bg-muted"
            }`}
          >
            📈 ROI Calculator
          </button>
        </div>

        <div className="opacity-0 translate-y-4 animate-[fadeInUp_0.4s_ease-out_forwards]">
          {activeTool === "pricing" ? <PricingCalculator /> : <ROICalculator />}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="rounded-2xl bg-gradient-to-br from-primary to-blue-700 px-8 py-12 text-white text-center shadow-xl">
          <h2 className="text-3xl font-bold">Ready to put the numbers into action?</h2>
          <p className="mt-3 text-blue-100 max-w-xl mx-auto">
            Book a personalised demo and we'll walk through your estimates with a Synafex expert.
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

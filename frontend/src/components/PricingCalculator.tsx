import React, { useState } from "react";
import Card from "./Card";
import Button from "./Button";

const COUNTRIES = [
  { name: "United States", rate: 0.025 },
  { name: "United Kingdom", rate: 0.032 },
  { name: "India", rate: 0.011 },
  { name: "Pakistan", rate: 0.015 },
  { name: "Brazil", rate: 0.028 },
  { name: "Germany", rate: 0.035 },
  { name: "Indonesia", rate: 0.018 },
  { name: "Mexico", rate: 0.021 },
  { name: "Australia", rate: 0.034 },
];

const CATEGORIES = [
  { name: "Marketing", multiplier: 1.0 },
  { name: "Utility", multiplier: 0.6 },
  { name: "Authentication", multiplier: 0.5 },
];

export default function PricingCalculator() {
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [messages, setMessages] = useState(10000);

  const costPerMessage = country.rate * category.multiplier;
  const totalCost = (costPerMessage * messages).toFixed(2);
  const monthlyCost = ((costPerMessage * messages) / 12).toFixed(2);

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-card to-blue-50/20">
      <div className="mb-6">
        <h3 className="text-xl font-bold">Messaging Pricing Calculator</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Estimate your monthly messaging costs based on volume, destination, and template type.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <label className="grid gap-2 text-sm font-semibold">
          Destination Country
          <select
            className="rounded-lg border bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            value={country.name}
            onChange={(e) => setCountry(COUNTRIES.find((c) => c.name === e.target.value) ?? COUNTRIES[0])}
          >
            {COUNTRIES.map((c) => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm font-semibold">
          Message Category
          <select
            className="rounded-lg border bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            value={category.name}
            onChange={(e) => setCategory(CATEGORIES.find((c) => c.name === e.target.value) ?? CATEGORIES[0])}
          >
            {CATEGORIES.map((c) => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm font-semibold">
          Messages per Month
          <input
            type="number"
            min={100}
            max={10000000}
            step={500}
            value={messages}
            onChange={(e) => setMessages(Number(e.target.value))}
            className="rounded-lg border bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
      </div>

      <div className="mt-2 px-1">
        <input
          type="range"
          min={100}
          max={500000}
          step={500}
          value={messages}
          onChange={(e) => setMessages(Number(e.target.value))}
          className="w-full accent-primary"
        />
        <div className="mt-1 flex justify-between text-xs text-muted-foreground">
          <span>100</span>
          <span>500,000</span>
        </div>
      </div>

      <div className="mt-6 grid gap-4 rounded-xl border bg-background p-5 md:grid-cols-3">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Rate per Message</p>
          <div className="mt-1 text-2xl font-bold text-primary">${costPerMessage.toFixed(4)}</div>
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Monthly Cost</p>
          <div className="mt-1 text-2xl font-bold">${monthlyCost}</div>
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Annual Cost</p>
          <div className="mt-1 text-2xl font-bold">${totalCost}</div>
        </div>
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        * Estimates are illustrative. Actual rates depend on your Business Solution Provider agreement.
        Refer to the official rate cards for accuracy.
      </p>

      <Button className="mt-5 hover:scale-105 transition-transform">
        Get a Custom Quote
      </Button>
    </Card>
  );
}

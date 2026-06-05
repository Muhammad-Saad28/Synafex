import React from "react";
import Section from "../components/Section";
import Card from "../components/Card";
import Badge from "../components/Badge";
import { features } from "../data";

export default function FeaturesPage() {
  return (
    <main>
      <Section>
        <Badge>Platform</Badge>
        <h1 className="mt-4 text-3xl font-bold">Features</h1>
        <p className="mt-2 text-muted-foreground">Core features that power Synafex for customer-facing teams.</p>
      </Section>
      <Section>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div key={f.title} className="opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]" style={{ animationDelay: `${i * 0.1}s` }}>
              <Card className="h-full transition-transform hover:-translate-y-1 hover:shadow-lg duration-300">
                <f.icon className="mb-3 h-6 w-6 text-primary transition-transform group-hover:scale-110 duration-300" />
                <h3 className="text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
              </Card>
            </div>
          ))}
        </div>
      </Section>
      <Section className="opacity-0 translate-y-4 animate-[fadeInUp_0.8s_ease-out_forwards]">
        <Badge>Workflow Execution</Badge>
        <h2 className="mt-4 text-3xl font-bold">See it in action</h2>
        <div className="mt-6 overflow-hidden rounded-xl border bg-card shadow-soft transition-transform hover:shadow-lg duration-300">
          <video className="aspect-video w-full bg-muted object-cover" src="/vid1.webm" controls muted playsInline autoPlay loop />
          <div className="p-5">
            <h3 className="text-xl font-bold">Conversation workspace</h3>
            <p className="mt-2 text-sm text-muted-foreground">Show inbox activity, CRM context, and team ownership in a single workflow.</p>
          </div>
        </div>
      </Section>
    </main>
  );
}

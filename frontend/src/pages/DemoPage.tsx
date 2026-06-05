import React from "react";
import Section from "../components/Section";
import Card from "../components/Card";
import Button from "../components/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactRequestSchema, type ContactRequest } from "../lib/schemas";
import { apiUrl } from "../lib/api";

export default function DemoPage() {
  const { register, handleSubmit } = useForm<ContactRequest>({ resolver: zodResolver(contactRequestSchema) });

  async function onSubmit(values: ContactRequest) {
    await fetch(apiUrl("/api/contact"), { method: "POST", body: JSON.stringify({ ...values, topic: "demo" }), headers: { "Content-Type": "application/json" } });
    alert("Request sent");
  }

  return (
    <main>
      <Section className="opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]">
        <h1 className="text-3xl font-bold md:text-5xl bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">Book a demo</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Tell us about your team and we'll arrange a personalized demonstration of the Synafex platform.</p>
      </Section>
      <Section className="opacity-0 translate-y-4 animate-[fadeInUp_0.7s_ease-out_forwards]">
        <Card className="max-w-xl mx-auto border-primary/20 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
            <div className="grid gap-2">
              <label className="text-sm font-semibold">Full name</label>
              <input placeholder="Jane Doe" {...register("name") as any} className="rounded-lg border bg-background p-3 focus-ring transition-colors hover:border-primary/50" />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-semibold">Work email</label>
              <input placeholder="jane@company.com" {...register("email") as any} className="rounded-lg border bg-background p-3 focus-ring transition-colors hover:border-primary/50" />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-semibold">Company</label>
              <input placeholder="Acme Corp" {...register("company") as any} className="rounded-lg border bg-background p-3 focus-ring transition-colors hover:border-primary/50" />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-semibold">Message</label>
              <textarea placeholder="Tell us about your current workflow and challenges..." {...register("message") as any} className="rounded-lg border bg-background p-3 min-h-[120px] focus-ring transition-colors hover:border-primary/50" />
            </div>
            <Button type="submit" className="mt-2 w-full py-6 text-lg hover:scale-[1.02] transition-transform">Request demo</Button>
          </form>
        </Card>
      </Section>
    </main>
  );
}

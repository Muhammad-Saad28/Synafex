import React from "react";
import Card from "./Card";

interface SolutionCardProps {
  icon: React.ReactNode;
  category: string;
  title: string;
  description: string;
  outcomes: string[];
  delay?: number;
}

export default function SolutionCard({ icon, category, title, description, outcomes, delay = 0 }: SolutionCardProps) {
  return (
    <div
      className="opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]"
      style={{ animationDelay: `${delay}s` }}
    >
      <Card className="h-full group cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/40 relative overflow-hidden flex flex-col">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-primary/70">{category}</div>
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-bold relative z-10">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground relative z-10 flex-1">{description}</p>
        <div className="mt-5 grid gap-2 relative z-10">
          {outcomes.map((outcome) => (
            <div key={outcome} className="flex items-start gap-2 text-sm">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
              <span>{outcome}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

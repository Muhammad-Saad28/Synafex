import React from "react";
import Card from "./Card";

interface IndustryCardProps {
  emoji: string;
  title: string;
  description: string;
  useCases: string[];
  delay?: number;
}

export default function IndustryCard({ emoji, title, description, useCases, delay = 0 }: IndustryCardProps) {
  return (
    <div
      className="opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]"
      style={{ animationDelay: `${delay}s` }}
    >
      <Card className="h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/40 group cursor-pointer relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full" />
        <div className="text-4xl mb-4">{emoji}</div>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {useCases.map((uc) => (
            <span
              key={uc}
              className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary group-hover:bg-primary/20 transition-colors duration-200"
            >
              {uc}
            </span>
          ))}
        </div>
      </Card>
    </div>
  );
}

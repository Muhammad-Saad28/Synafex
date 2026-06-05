import React from "react";
import type { ReactNode } from "react";
import Card from "./Card";
import Badge from "./Badge";

interface ProductCardProps {
  icon: ReactNode;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  accent?: string;
  delay?: number;
}

export default function ProductCard({ icon, badge, title, description, highlights, accent = "#1e40af", delay = 0 }: ProductCardProps) {
  return (
    <div
      className="opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]"
      style={{ animationDelay: `${delay}s` }}
    >
      <Card className="h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/40 relative overflow-hidden group cursor-pointer flex flex-col">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-blue-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-lg transition-transform group-hover:scale-110 duration-300"
          style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)` }}
        >
          {icon}
        </div>
        <Badge className="mb-3 w-fit">{badge}</Badge>
        <h3 className="text-xl font-bold relative z-10">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground relative z-10 flex-1">{description}</p>
        <ul className="mt-4 grid gap-2 relative z-10">
          {highlights.map((h) => (
            <li key={h} className="flex items-center gap-2 text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
              {h}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

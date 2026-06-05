import React from "react";

interface ResourceLinkProps {
  icon: React.ReactNode;
  label: string;
  description: string;
  href?: string;
  tag?: string;
  delay?: number;
}

export default function ResourceLink({ icon, label, description, href = "#", tag, delay = 0 }: ResourceLinkProps) {
  return (
    <a
      href={href}
      className="group flex items-start gap-4 rounded-xl border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-semibold group-hover:text-primary transition-colors duration-200">{label}</span>
          {tag && (
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
              {tag}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <span className="mt-1 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-200 text-lg">→</span>
    </a>
  );
}

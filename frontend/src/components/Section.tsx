import React from "react";
import type { ReactNode } from "react";

export default function Section({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`container py-16 lg:py-20 ${className}`}>
      {children}
    </section>
  );
}

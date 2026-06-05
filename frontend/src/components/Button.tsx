import React from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export default function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
  ...props
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const styleMap: Record<string, string> = {
    primary: "btn btn-primary",
    secondary: "btn btn-secondary",
    ghost: "btn btn-ghost"
  };

  return (
    <button type={type} disabled={disabled} {...props} className={`focus-ring ${styleMap[variant]} ${className}`}>
      {children}
    </button>
  );
}

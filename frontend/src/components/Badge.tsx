import React from "react";
import type { ReactNode, CSSProperties } from "react";

export default function Badge({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={`badge ${className}`} style={style}>
      {children}
    </span>
  );
}

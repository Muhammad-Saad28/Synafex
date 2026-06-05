import React from "react";
import type { ReactNode, CSSProperties } from "react";

export default function Card({
  children,
  className = "",
  style,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
}) {
  return (
    <div className={`card fade-in-up ${className}`} style={style} onClick={onClick}>
      {children}
    </div>
  );
}

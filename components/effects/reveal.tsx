import type { ReactNode } from "react";

export function RevealGroup({ children, className }: { children: ReactNode; className?: string; stagger?: number }) {
  return <div className={className}>{children}</div>;
}

export function Reveal({ children, className }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return <div className={className}>{children}</div>;
}

export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

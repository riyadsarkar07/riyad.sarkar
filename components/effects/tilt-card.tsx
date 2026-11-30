import type { ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  spotlight?: boolean;
}

export function TiltCard({ children, className }: TiltCardProps) {
  return <div className={["portfolio-static-card", className].filter(Boolean).join(" ")}>{children}</div>;
}

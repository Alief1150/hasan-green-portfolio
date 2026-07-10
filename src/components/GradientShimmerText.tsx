import { type ReactNode } from "react";

export function GradientShimmerText({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={`gradient-shimmer-text ${className}`}>{children}</span>;
}

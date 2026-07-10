import { type ElementType, type ReactNode } from "react";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export function KineticSection({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
}) {
  const { ref, shown } = useScrollReveal<HTMLElement>(delay);
  const Comp = Tag as ElementType;

  return (
    <Comp
      ref={ref as never}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(24px)",
        transition:
          "opacity 0.78s cubic-bezier(0.16, 1, 0.3, 1), transform 0.78s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {children}
    </Comp>
  );
}

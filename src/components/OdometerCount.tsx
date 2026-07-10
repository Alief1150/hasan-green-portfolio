import { useEffect, useMemo, useState } from "react";

import { useScrollReveal } from "@/hooks/useScrollReveal";

type OdometerCountProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
};

export function OdometerCount({
  value,
  suffix = "",
  prefix = "",
  className = "",
}: OdometerCountProps) {
  const { ref, shown } = useScrollReveal<HTMLSpanElement>(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!shown) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    let start = 0;
    const duration = 1100;

    const tick = (time: number) => {
      if (!start) start = time;
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [shown, value]);

  const text = useMemo(() => `${prefix}${display}${suffix}`, [display, prefix, suffix]);

  return (
    <span ref={ref} className={className} aria-live="polite">
      {text}
    </span>
  );
}

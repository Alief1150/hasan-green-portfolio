import { useEffect, useState } from "react";

export function KineticStat({
  value,
  className = "",
}: {
  value: number | string;
  className?: string;
}) {
  const [bump, setBump] = useState(false);

  useEffect(() => {
    setBump(true);
    const timeout = window.setTimeout(() => setBump(false), 420);
    return () => window.clearTimeout(timeout);
  }, [value]);

  return (
    <span
      aria-live="polite"
      className={`kinetic-stat ${bump ? "kinetic-stat-bump" : ""} ${className}`}
    >
      {value}
    </span>
  );
}

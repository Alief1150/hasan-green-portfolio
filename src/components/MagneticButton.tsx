import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
};

export function MagneticButton({
  children,
  className = "",
  href,
  target,
  rel,
  ariaLabel,
  onClick,
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(fine && !reduced);
  }, []);

  const move = (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    onClick?.(event);
  };

  const onPointerMove = (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 16;
    ref.current.style.transform = `translate(${Math.max(-8, Math.min(8, x))}px, ${Math.max(-8, Math.min(8, y))}px)`;
  };

  const reset = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0, 0)";
  };

  if (href) {
    return (
      <a
        ref={ref as never}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={move}
        onMouseMove={onPointerMove}
        onMouseLeave={reset}
        className={`magnetic-btn kinetic-squish ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as never}
      type={type}
      aria-label={ariaLabel}
      onClick={move}
      onMouseMove={onPointerMove}
      onMouseLeave={reset}
      className={`magnetic-btn kinetic-squish ${className}`}
    >
      {children}
    </button>
  );
}

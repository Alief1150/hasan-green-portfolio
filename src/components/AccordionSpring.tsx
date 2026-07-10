import { useId, useRef } from "react";

type AccordionSpringProps = {
  eyebrow: string;
  title: string;
  summary: string;
  details: string;
  open: boolean;
  onToggle: () => void;
};

export function AccordionSpring({
  eyebrow,
  title,
  summary,
  details,
  open,
  onToggle,
}: AccordionSpringProps) {
  const panelId = useId();
  const buttonId = useId();
  const contentRef = useRef<HTMLDivElement | null>(null);

  return (
    <article
      className={`soft-card kinetic-accordion rounded-[1.6rem] p-5 ${open ? "kinetic-accordion-open" : ""}`}
    >
      <button
        id={buttonId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="kinetic-squish flex w-full items-start justify-between gap-4 text-left"
      >
        <span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-leaf">
            {eyebrow}
          </span>
          <span className="display-card-title mt-3 block">{title}</span>
          <span className="mt-3 block text-sm leading-relaxed text-muted-foreground">
            {summary}
          </span>
        </span>
        <span className={`accordion-chevron ${open ? "accordion-chevron-open" : ""}`}>+</span>
      </button>
      <div id={panelId} role="region" aria-labelledby={buttonId} className="accordion-panel-grid">
        <div ref={contentRef} className="accordion-panel-inner">
          <p className="pt-4 text-sm leading-relaxed text-muted-foreground">{details}</p>
        </div>
      </div>
    </article>
  );
}

type MomentumMarqueeProps = {
  items: string[];
};

export function MomentumMarquee({ items }: MomentumMarqueeProps) {
  const repeated = [...items, ...items];

  return (
    <section aria-label="Momentum marquee" className="px-5 py-6 sm:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-full border border-border bg-surface/50 backdrop-blur-md">
        <div className="momentum-track">
          {repeated.map((item, index) => (
            <span key={`${item}-${index}`} className="momentum-chip">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

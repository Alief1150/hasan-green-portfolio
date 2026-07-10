import { useEffect, useMemo, useRef, useState } from "react";

const DOT_COUNT = 6;

export function CursorTrail() {
  const dots = useRef<Array<HTMLSpanElement | null>>([]);
  const target = useRef({ x: -100, y: -100 });
  const points = useRef(Array.from({ length: DOT_COUNT }, () => ({ x: -100, y: -100 })));
  const frame = useRef<number | null>(null);
  const [enabled, setEnabled] = useState(false);

  const dotIndexes = useMemo(() => Array.from({ length: DOT_COUNT }, (_, index) => index), []);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(fine && !reduced);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (event: PointerEvent) => {
      target.current = { x: event.clientX, y: event.clientY };
    };

    const onLeave = () => {
      target.current = { x: -100, y: -100 };
    };

    const tick = () => {
      let leader = target.current;
      points.current.forEach((point, index) => {
        point.x += (leader.x - point.x) * 0.26;
        point.y += (leader.y - point.y) * 0.26;
        const node = dots.current[index];
        if (node) {
          node.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`;
          node.style.opacity = leader.x < 0 ? "0" : String(Math.max(0.14, 1 - index * 0.13));
        }
        leader = point;
      });

      frame.current = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    frame.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      if (frame.current) window.cancelAnimationFrame(frame.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] hidden lg:block">
      {dotIndexes.map((index) => (
        <span
          key={index}
          ref={(node) => {
            dots.current[index] = node;
          }}
          className="cursor-trail-dot"
          style={{ width: `${12 - index}px`, height: `${12 - index}px` }}
        />
      ))}
    </div>
  );
}

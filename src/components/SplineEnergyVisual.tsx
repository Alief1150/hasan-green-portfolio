import { createElement, useEffect, useState } from "react";

const SPLINE_SCRIPT_ID = "spline-viewer-script";
const SPLINE_URL = "https://prod.spline.design/B5GQ5eagSMPCLb3Y/scene.splinecode";
const SPLINE_SCRIPT = "https://unpkg.com/@splinetool/viewer@1.12.98/build/spline-viewer.js";

export function SplineEnergyVisual() {
  const [enabled, setEnabled] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    setEnabled(!reduced && desktop);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const existing = document.getElementById(SPLINE_SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      setLoaded(true);
      return;
    }

    const script = document.createElement("script");
    script.id = SPLINE_SCRIPT_ID;
    script.type = "module";
    script.src = SPLINE_SCRIPT;
    script.async = true;
    script.onload = () => setLoaded(true);
    script.onerror = () => setLoaded(false);
    document.head.appendChild(script);
  }, [enabled]);

  if (!enabled) {
    return (
      <div className="spline-fallback">
        <div className="spline-orb" />
        <div className="spline-fallback-copy">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-leaf">
            Energy liquid
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Static fallback shown for mobile or reduced motion.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="spline-shell">
      {!loaded && (
        <div className="spline-loading">
          <div className="spline-orb" />
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Loading energy visual
          </p>
        </div>
      )}
      {createElement("spline-viewer", {
        url: SPLINE_URL,
        className: "spline-viewer",
      })}
    </div>
  );
}

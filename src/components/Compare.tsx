"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "./icons";

const pair = (src: string, w: number, h: number, height: string) => (
  <Image src={src} alt="" width={w} height={h} sizes="520px" draggable={false} style={{ display: "block", flex: "none", height, width: "auto", maxWidth: "none" }} />
);

/** "One studio, one standard": drag the handle to compare the before and after posters. */
export default function Compare() {
  const [pos, setPos] = useState(50);
  const boxRef = useRef<HTMLDivElement>(null);
  const offRef = useRef<(() => void) | null>(null);

  const setFromX = useCallback((x: number) => {
    const r = boxRef.current?.getBoundingClientRect();
    if (!r?.width) return;
    setPos(Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100)));
  }, []);

  useEffect(() => () => offRef.current?.(), []);

  const onPointerDown = (e: React.PointerEvent) => {
    setFromX(e.clientX);
    const move = (ev: PointerEvent) => setFromX(ev.clientX);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      offRef.current = null;
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    offRef.current = up;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const k = e.key;
    let d = k === "ArrowLeft" ? -5 : k === "ArrowRight" ? 5 : 0;
    if (k === "Home") d = -100;
    if (k === "End") d = 100;
    if (!d) return;
    e.preventDefault();
    setPos((p) => Math.max(0, Math.min(100, p + d)));
  };

  const label: React.CSSProperties = { position: "absolute", top: 20, padding: "6px 12px", borderRadius: 999, background: "rgba(11,10,11,0.55)", fontSize: 13, color: "#FFFFFF", pointerEvents: "none" };
  const layer: React.CSSProperties = { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 0, padding: 0 };

  return (
    <section className="wrap" aria-labelledby="intro-h" style={{ paddingTop: 120, textAlign: "center" }}>
      <p className="sh-eye">INTRODUCTION</p>
      <h2 id="intro-h" className="sh-h"><span className="sh-l1">ONE STUDIO</span><span className="sh-l2">ONE STANDARD</span></h2>
      <div
        ref={boxRef}
        onPointerDown={onPointerDown}
        style={{ position: "relative", margin: "56px auto 0", maxWidth: 1040, aspectRatio: "16 / 9", borderRadius: 28, overflow: "hidden", border: "1px solid rgba(255,255,255,0.08)", cursor: "ew-resize", userSelect: "none", WebkitUserSelect: "none", touchAction: "pan-y" }}
      >
        <div aria-hidden="true" style={{ ...layer, background: "radial-gradient(80% 70% at 50% 120%, #FF6D29 0%, #6B2A12 30%, #241B19 60%, #161316 85%)" }}>
          {pair("/assets/ea368ca90d5f73bb23e625420755ee6f.png", 1152, 1440, "100%")}
          {pair("/assets/6647c47b4ff1136d81305db0ada77066.png", 1280, 1600, "100%")}
        </div>
        <div aria-hidden="true" style={{ ...layer, background: "linear-gradient(180deg, #2E2B2C 0%, #1E1C1D 100%)", clipPath: `inset(0 ${(100 - pos).toFixed(2)}% 0 0)` }}>
          {pair("/assets/31e07921bb0bcf09ca35a8647badbaed.png", 1122, 1240, "93%")}
          {pair("/assets/f50f387f407e8365cb0ac2dc3158b6f0.png", 1080, 1080, "93%")}
        </div>
        <span aria-hidden="true" style={{ ...label, left: 20 }}>Before</span>
        <span aria-hidden="true" style={{ ...label, right: 20 }}>After</span>
        <div style={{ position: "absolute", top: 0, bottom: 0, left: `${pos.toFixed(2)}%`, width: 0 }}>
          <div aria-hidden="true" style={{ position: "absolute", top: 0, bottom: 0, left: -1, width: 2, background: "rgba(255,255,255,0.7)", boxShadow: "0 0 12px rgba(0,0,0,0.4)" }} />
          <button
            type="button"
            role="slider"
            aria-label="Compare before and after"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            aria-orientation="horizontal"
            onKeyDown={onKeyDown}
            style={{ position: "absolute", top: "50%", left: 0, width: 52, height: 52, margin: "-26px 0 0 -26px", padding: 0, borderRadius: 999, border: "1px solid rgba(255,255,255,0.25)", background: "rgba(11,10,11,0.5)", WebkitBackdropFilter: "blur(10px)", backdropFilter: "blur(10px)", color: "#FF8A4C", display: "flex", alignItems: "center", justifyContent: "center", gap: 0, cursor: "ew-resize", boxShadow: "0 10px 30px rgba(0,0,0,0.45)" }}
          >
            <ChevronLeft size={20} strokeWidth={2.4} />
            <ChevronRight size={20} strokeWidth={2.4} />
          </button>
        </div>
      </div>
      <p style={{ margin: "16px 0 0", fontSize: 14, color: "#9A9294" }}>Drag the handle to see what we start with and what we deliver.</p>
    </section>
  );
}

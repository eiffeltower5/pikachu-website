"use client";

import { Fragment, useEffect } from "react";
import { Asterisk } from "./icons";
import { MARQUEE_ROWS } from "@/lib/content";

/** Two service tickers that run in opposite directions and speed up while the page scrolls. */
export default function Marquee() {
  useEffect(() => {
    if (!document.getAnimations) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lastY = window.scrollY, lastT = performance.now(), boost = 0, target = 0, raf = 0;
    const onScroll = () => {
      const now = performance.now(), dy = Math.abs(window.scrollY - lastY), dt = Math.max(16, now - lastT);
      target = Math.min(4, ((dy / dt) * 1000) / 500);
      lastY = window.scrollY; lastT = now;
    };
    const tick = () => {
      target *= 0.92;
      boost += (target - boost) * 0.12;
      document.getAnimations().forEach((an) => {
        if ((an as CSSAnimation).animationName === "tmslide") an.playbackRate = 1 + boost;
      });
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section aria-label="Our services" style={{ padding: "64px 0 16px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5vw" }}>
        {MARQUEE_ROWS.map((row, r) => (
          <div key={r} className={r ? "tm tm-rev" : "tm"}>
            <div className="tm-track">
              {[0, 1, 2, 3].map((copy) => (
                <span key={copy} className="tm-item" aria-hidden={copy > 0 || undefined} style={{ color: "#FFFFFF" }}>
                  {row.map((word) => (
                    <Fragment key={word}>
                      <span>{word}</span>
                      <Asterisk />
                    </Fragment>
                  ))}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

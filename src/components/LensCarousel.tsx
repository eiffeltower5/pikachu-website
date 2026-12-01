"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Play } from "./icons";
import { VIDEOS } from "@/lib/content";

const CARDS = [...VIDEOS, ...VIDEOS];

/** Slowly drifting row of 9:16 video cards that swell toward the edges, like a wide lens. */
export default function LensCarousel() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 1, H = 1, cw = 1, step = 1;
    let pos = 0, speed = reduced ? 0 : 0.2, visible = true, last = 0, raf = 0;
    const base = speed;

    const size = () => {
      const r = stage.getBoundingClientRect();
      W = r.width || 1; H = r.height || 1;
      cw = Math.min(W < 640 ? W * 0.46 : W * 0.16, H * 0.34);
      step = cw * 1.14;
      stage.style.setProperty("--cw", cw.toFixed(1) + "px");
      stage.style.setProperty("--ch", ((cw * 16) / 9).toFixed(1) + "px");
    };
    const draw = () => {
      const cards = stage.querySelectorAll<HTMLDivElement>(".lc-card");
      const n = cards.length; if (!n) return;
      for (let i = 0; i < n; i++) {
        const d = (((i - pos + n / 2) % n) + n) % n - n / 2;
        const c = step / (W * 0.5);
        const x = step * (d + (0.35 * c * c * d * d * d) / 3);
        const t = Math.max(-1.4, Math.min(1.4, d * c));
        const s = 1 + 0.35 * t * t;
        const el = cards[i];
        el.style.transform = `translate3d(${x.toFixed(1)}px,0px,0) scale(${s.toFixed(4)},${s.toFixed(4)})`;
        el.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
        el.style.visibility = Math.abs(x) > W * 0.5 + step * 3 ? "hidden" : "visible";
      }
    };
    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60; last = now;
      const goal = visible ? base : 0;
      speed += (goal - speed) * Math.min(1, dt * 5);
      pos += speed * dt;
      draw();
      raf = requestAnimationFrame(frame);
    };

    size(); draw();
    const ro = new ResizeObserver(() => { size(); draw(); });
    ro.observe(stage);
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; });
    io.observe(stage);
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return (
    <div className="lc-stage" ref={stageRef} role="region" aria-roledescription="carousel" aria-label="Video work">
      {CARDS.map((v, i) => (
        <div key={i} className={`lc-card ${v.cls}`} aria-hidden="true">
          {v.img ? (
            <Image src={v.img} alt="" fill sizes="(max-width: 640px) 46vw, 16vw" draggable={false} />
          ) : (
            <span className="lc-ph">[Thumbnail · 9:16]</span>
          )}
          <span className="lc-play"><Play /></span>
        </div>
      ))}
    </div>
  );
}

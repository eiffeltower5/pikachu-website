"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { POSTERS } from "@/lib/content";

/** 3D coverflow of design posters. Drag, click a side poster, or use the dots. */
export default function Coverflow() {
  const stageRef = useRef<HTMLDivElement>(null);
  const goRef = useRef<(i: number) => void>(() => {});
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let SW = 300, pos = 0, vel = 0, target = 0, last = 0, cur = -1, raf = 0;
    let drag: { x: number; p: number; lx: number; lt: number; v: number; moved: boolean } | null = null;
    const slides = () => stage.querySelectorAll<HTMLDivElement>("[data-cf-slide]");
    const count = () => slides().length || 1;

    const size = () => {
      const w = stage.getBoundingClientRect().width || 960;
      SW = Math.round(Math.min(300, w * 0.62));
      stage.style.setProperty("--sw", SW + "px");
      stage.style.setProperty("--sh", Math.round(SW * 1.25) + "px");
    };
    const paint = () => {
      const all = slides(), n = all.length;
      for (let i = 0; i < n; i++) {
        const d = (((i - pos + n / 2) % n) + n) % n - n / 2;
        const el = all[i], ad = Math.abs(d);
        el.style.transform = `translate3d(${(d * SW).toFixed(1)}px,0,${(-100 * ad).toFixed(1)}px) rotateY(${(-40 * d).toFixed(2)}deg)`;
        el.style.zIndex = String(100 - Math.round(ad * 10));
        el.style.visibility = ad > 2.2 ? "hidden" : "visible";
        const l = el.querySelector<HTMLElement>(".cf-sh-l"), r = el.querySelector<HTMLElement>(".cf-sh-r");
        if (l) l.style.opacity = Math.min(1, Math.max(0, d)).toFixed(3);
        if (r) r.style.opacity = Math.min(1, Math.max(0, -d)).toFixed(3);
      }
      const k = ((Math.round(pos) % n) + n) % n;
      if (k !== cur) { cur = k; setIdx(k); }
    };
    const frame = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60; last = now;
      if (!drag) {
        if (reduced) { pos = target; vel = 0; }
        else { const a = (target - pos) * 140 - vel * 2 * 11.8; vel += a * dt; pos += vel * dt; }
      }
      paint();
      if (drag || Math.abs(target - pos) > 0.0005 || Math.abs(vel) > 0.001) raf = requestAnimationFrame(frame);
      else { pos = target; paint(); last = 0; }
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const go = (i: number) => {
      const n = count();
      const d = (((i - target + n / 2) % n) + n) % n - n / 2;
      target = Math.round(target + d); kick();
    };
    goRef.current = go;

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      drag = { x: e.clientX, p: pos, lx: e.clientX, lt: e.timeStamp, v: 0, moved: false };
      vel = 0;
      try { stage.setPointerCapture(e.pointerId); } catch {}
      kick();
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 4) drag.moved = true;
      const dts = Math.max(1, e.timeStamp - drag.lt) / 1000;
      drag.v = drag.v * 0.6 + (-(e.clientX - drag.lx) / SW / dts) * 0.4;
      drag.lx = e.clientX; drag.lt = e.timeStamp;
      pos = drag.p - dx / SW;
      kick();
    };
    const onUp = (e: PointerEvent) => {
      if (!drag) return;
      const d = drag; drag = null;
      if (!d.moved) {
        // Pointer capture retargets the event to the stage, so find the slide under the pointer.
        const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-cf-slide]");
        const i = hit ? Array.from(slides()).indexOf(hit as HTMLDivElement) : -1;
        if (i >= 0) go(i); else target = Math.round(pos);
      } else {
        target = Math.round(pos + Math.max(-2, Math.min(2, d.v * 0.18)));
        vel = d.v;
      }
      kick();
    };
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    size(); paint();
    const ro = new ResizeObserver(() => { size(); paint(); });
    ro.observe(stage);
    return () => {
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="cf-stage" ref={stageRef} role="region" aria-roledescription="carousel" aria-label="Design posters">
        {POSTERS.map((p, i) => (
          <div key={p.src} className="cf-slide" data-cf-slide="" aria-hidden={idx !== i}>
            <Image src={p.src} alt={p.alt} fill sizes="300px" draggable={false} />
            <span className="cf-sh cf-sh-l" aria-hidden="true" />
            <span className="cf-sh cf-sh-r" aria-hidden="true" />
          </div>
        ))}
      </div>
      <div className="cf-dots" role="group" aria-label="Choose poster">
        {POSTERS.map((p, i) => (
          <button
            key={p.src}
            type="button"
            className={idx === i ? "cf-dot on" : "cf-dot"}
            aria-label={`Show poster ${i + 1}, ${p.client}`}
            aria-current={idx === i}
            onClick={() => goRef.current(i)}
          />
        ))}
      </div>
    </>
  );
}

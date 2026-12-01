"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { TEAM } from "@/lib/content";

// Deterministic "barcode" and "QR" art generated from each member's name.
const hash = (t: string) => {
  let h = 2166136261;
  for (let q = 0; q < t.length; q++) { h ^= t.charCodeAt(q); h = Math.imul(h, 16777619); }
  return h >>> 0;
};
const rand = (seed: number) => {
  let a = seed || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const qrPath = (seed: number) => {
  const size = 21, nx = rand(seed), cs = [[0, 0], [14, 0], [0, 14]];
  let d = "";
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let c: number[] | null = null;
    for (const z of cs) if (x >= z[0] && x < z[0] + 7 && y >= z[1] && y < z[1] + 7) c = z;
    const quiet = (x < 8 && y < 8) || (x >= 13 && y < 8) || (x < 8 && y >= 13);
    let on: boolean;
    if (c) on = Math.max(Math.abs(x - c[0] - 3), Math.abs(y - c[1] - 3)) !== 2;
    else if (quiet) on = false;
    else if (x === 6 || y === 6) on = (x + y) % 2 === 0;
    else on = nx() > 0.52;
    if (on) d += `M${x} ${y}h1v1h-1z`;
  }
  return d;
};
const barsPath = (seed: number) => {
  const nx = rand(seed ^ 0x9e3779b9);
  let x = 0, d = "";
  while (x < 92) { const w = 1 + Math.floor(nx() * 3); d += `M${x} 0h${w}v20h-${w}z`; x += w + 1 + Math.floor(nx() * 2.2); }
  return { d, w: x };
};

type Api = { enter: (i: number, mx?: number) => void; leave: (i: number) => void; toggle: (i: number) => void };

/** Team ID badges hanging from a rail. They swing on hover and flip over on click to show the back. */
export default function Lanyard() {
  const stageRef = useRef<HTMLDivElement>(null);
  const api = useRef<Api>({ enter: () => {}, leave: () => {}, toggle: () => {} });
  const [active, setActive] = useState(-1);
  const [flipped, setFlipped] = useState(-1);

  const art = useMemo(
    () => TEAM.map((m) => { const seed = hash(m.name); const b = barsPath(seed); return { qr: qrPath(seed), bars: b.d, barsW: b.w, digits: String(seed % 1000000000).padStart(9, "0") }; }),
    [],
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const REST = [9, -10, 7, -8];
    const n = TEAM.length;
    const sw: number[] = [], vsw: number[] = [], ry: number[] = [], vry: number[] = [], lift: number[] = [], vlift: number[] = [];
    for (let k = 0; k < n; k++) { sw.push(0); vsw.push(reduced ? 0 : (k % 2 ? -1 : 1) * 30); ry.push(REST[k % 4]); vry.push(0); lift.push(0); vlift.push(0); }
    const st = { a: -1, f: -1, playing: !reduced };
    let timer: ReturnType<typeof setTimeout> | undefined;
    let raf = 0, last = 0;
    const sync = () => { setActive(st.a); setFlipped(st.f); };
    const stop = () => { st.playing = false; clearTimeout(timer); };

    api.current = {
      enter: (i, mx) => {
        stop();
        vsw[i] += Math.max(-26, Math.min(26, mx ? -mx * 2.2 : i % 2 ? -14 : 14));
        if (st.a !== i) { st.a = i; sync(); }
      },
      leave: (i) => { if (st.a === i && st.f !== i) { st.a = -1; sync(); } },
      toggle: (i) => {
        stop();
        if (st.f === i) st.f = -1;
        else { st.f = i; st.a = i; vsw[i] += i % 2 ? 9 : -9; vlift[i] += 6; }
        sync();
      },
    };

    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60; last = now;
      const sub = 3, h = dt / sub;
      for (let s = 0; s < sub; s++) {
        for (let i = 0; i < n; i++) {
          const tr = st.f === i ? 180 : st.a === i ? 0 : REST[i % 4];
          const tl = st.f === i || st.a === i ? 1 : 0;
          vsw[i] += (-30 * sw[i] - 2.2 * vsw[i]) * h; sw[i] = Math.max(-18, Math.min(18, sw[i] + vsw[i] * h));
          vry[i] += (-170 * (ry[i] - tr) - 2 * 0.62 * 13.04 * vry[i]) * h; ry[i] += vry[i] * h;
          vlift[i] += (-200 * (lift[i] - tl) - 2 * 0.75 * 14.14 * vlift[i]) * h; lift[i] += vlift[i] * h;
          if (reduced) { sw[i] = 0; ry[i] = tr; lift[i] = tl; }
        }
      }
      const slots = stage.querySelectorAll<HTMLDivElement>("[data-ly-slot]");
      for (let j = 0; j < slots.length && j < n; j++) {
        const slot = slots[j];
        const swing = slot.querySelector<HTMLElement>("[data-ly-swing]"), hang = slot.querySelector<HTMLElement>("[data-ly-hang]"), flip = slot.querySelector<HTMLElement>("[data-ly-flip]");
        if (swing) swing.style.transform = `rotate(${sw[j].toFixed(3)}deg)`;
        if (hang) hang.style.transform = `translate3d(0,${(-4 * lift[j]).toFixed(2)}px,0) rotate(${(-sw[j] * 0.35).toFixed(3)}deg) scale(${(1 + 0.05 * lift[j]).toFixed(4)})`;
        if (flip) {
          flip.style.transform = `perspective(900px) rotateY(${ry[j].toFixed(2)}deg)`;
          flip.style.setProperty("--shade", ((1 - Math.abs(Math.cos((ry[j] * Math.PI) / 180))) * 0.45).toFixed(3));
        }
        slot.style.zIndex = st.f === j ? "40" : st.a === j ? "30" : String(10 + j);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    // Auto-demo: once the badges scroll into view, highlight and flip each one in turn until the visitor interacts.
    const play = () => {
      if (!st.playing) return;
      const next = (st.a + 1 + n) % n;
      timer = setTimeout(() => {
        if (!st.playing) return;
        st.a = next; st.f = -1; sync();
        timer = setTimeout(() => {
          if (!st.playing) return;
          st.f = next; vlift[next] += 6; sync();
          timer = setTimeout(() => {
            if (!st.playing) return;
            st.f = -1; sync(); play();
          }, 2800);
        }, 700);
      }, st.a < 0 ? 1100 : 400);
    };
    let started = false;
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting && !started) { started = true; play(); } }, { threshold: 0.3 });
    io.observe(stage);

    return () => { cancelAnimationFrame(raf); clearTimeout(timer); io.disconnect(); };
  }, []);

  const cur = flipped >= 0 ? flipped : active;
  const person = cur >= 0 ? TEAM[cur] : null;
  const showLinks = !!(person && flipped === cur && person.links.length);

  return (
    <section id="team" className="wrap" aria-labelledby="team-h" style={{ paddingTop: 140 }}>
      <div className="sh" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, marginBottom: 40 }}>
        <div>
          <p className="sh-eye">OUR TEAM</p>
          <h2 id="team-h" className="sh-h"><span className="sh-l1">THE PEOPLE</span><span className="sh-l2">BEHIND THE PIXELS</span></h2>
        </div>
      </div>
      <div className="ly-stage" ref={stageRef} role="group" aria-label="Team badges">
        <div className="ly-rail" aria-hidden="true" />
        <span className="ly-cap" style={{ left: 4 }} aria-hidden="true" />
        <span className="ly-cap" style={{ right: 4 }} aria-hidden="true" />
        {TEAM.map((m, i) => (
          <div key={m.name} className="ly-slot" data-ly-slot="" style={{ left: m.left, color: m.tone }}>
            <span className="ly-ring" aria-hidden="true" />
            <span className="ly-swing" data-ly-swing="">
              <span className="ly-strap" style={{ height: m.strap }} aria-hidden="true" />
              <span className="ly-crimp" aria-hidden="true" />
              <span className="ly-reel" aria-hidden="true" />
              <span className="ly-cord" aria-hidden="true" />
              <span className="ly-hang" data-ly-hang="">
                <span className="ly-clip" aria-hidden="true" />
                <button
                  type="button"
                  className="ly-badge"
                  aria-label={`${m.name}, ${m.role}${flipped === i ? " — showing back" : ""}`}
                  aria-pressed={flipped === i}
                  onClick={() => api.current.toggle(i)}
                  onMouseEnter={(e) => api.current.enter(i, e.movementX)}
                  onMouseLeave={() => api.current.leave(i)}
                  onFocus={() => api.current.enter(i)}
                  onBlur={() => api.current.leave(i)}
                >
                  <span className="ly-flip" data-ly-flip="">
                    <span className="ly-face">
                      <span className="ly-band" aria-hidden="true" />
                      <span className="ly-hole" aria-hidden="true" />
                      <span className="ly-photo">
                        {m.photo ? (
                          <Image src={m.photo} alt="" width={82} height={82} sizes="82px" style={{ display: "block", width: "100%", height: "100%", borderRadius: 999, objectFit: "cover", objectPosition: m.photoPos ?? "50% 30%", background: "#FFFFFF" }} />
                        ) : (
                          <span>{m.initials}</span>
                        )}
                      </span>
                      <span className="ly-name">{m.name}</span>
                      <span className="ly-role">{m.role}</span>
                      <span className="ly-team">{m.team}</span>
                      <span className="ly-code">
                        <svg viewBox={`0 0 ${art[i].barsW} 20`} preserveAspectRatio="none" aria-hidden="true"><path d={art[i].bars} fill="currentColor" /></svg>
                        <span className="ly-digits">{art[i].digits}</span>
                      </span>
                      <span className="ly-shade" aria-hidden="true" />
                    </span>
                    <span className="ly-face ly-back">
                      <span className="ly-band" aria-hidden="true" />
                      <span className="ly-hole" aria-hidden="true" />
                      <span className="ly-bname">{m.name}</span>
                      <span className="ly-brole">{m.role}</span>
                      <span className="ly-exp">With {m.exp}</span>
                      <span className="ly-chips">{m.tags.map((t) => <span key={t} className="ly-chip">{t}</span>)}</span>
                      <span className="ly-qr"><svg viewBox="-1 -1 23 23" aria-hidden="true"><path d={art[i].qr} fill="#0B0A0B" /></svg></span>
                      <span className="ly-shade" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              </span>
            </span>
          </div>
        ))}
      </div>
      <div className="ly-caption" aria-live="polite">
        <p style={{ margin: 0, fontSize: 15, fontWeight: 500, color: "#FFFFFF" }}>
          {person ? `${person.name} — ${person.role}` : "Hover a badge to meet the team, click it to flip."}
        </p>
        <p style={{ margin: "4px 0 0", fontSize: 13, color: "#9A9294" }}>
          {person ? (flipped === cur ? "Click again to turn it back" : "Click the badge to flip it") : ""}
        </p>
        {showLinks && (
          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 12 }}>
            {person!.links.map((l) => (
              <a key={l.href} className="btn btn-g" href={l.href} target="_blank" rel="noopener" style={{ minHeight: 40, padding: "4px 16px", fontSize: 14 }}>{l.label}</a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

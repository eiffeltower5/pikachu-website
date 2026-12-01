"use client";

import { useEffect, useRef } from "react";

type RGBA = [number, number, number, number];

/** Animated dot grid behind the hero: a reveal sweep, rippling rings and a cursor glow. */
export default function PixelField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const area = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !area || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const F = { columns: 74, minCell: 14, maxCell: 24, restSize: 0.26, reveal: 1.5, rx: 50, ry: 48 };
    const RP = { strength: 1, white: 0.34, every: 2.2, travel: 5.2, width: 60, push: 5 };
    const CU = { radius: 210, glow: 1.4, pulse: 2.6, grow: 2.9, follow: 0.2 };
    const GL = { strength: 0.7, w: 105, h: 60 };
    const MID = 0.5, ZONES = 6, STEPS = 32, FILLS = ZONES * 2 * STEPS, HIDDEN = 0xffff, BAND = 70;
    const C: Record<string, RGBA> = {
      rest: [110, 48, 20, 0.45], lit: [255, 138, 76, 1], pale: [255, 217, 196, 0.6],
      crest: [255, 109, 41, 1], white: [255, 243, 234, 0.95],
    };
    const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);
    const sstep = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
    const noise = (c: number, r: number) => { const v = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453; return v - Math.floor(v); };
    const mix = (a: RGBA, b: RGBA, t: number): RGBA => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t];
    const css = (c: RGBA) => `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${c[3].toFixed(3)})`;
    const stops = (g: number) => ({ rest: mix(C.rest, C.pale, g), lit: mix(C.lit, C.white, g * 0.8), crest: mix(C.crest, C.white, g * 0.7) });

    const fills: string[] = [];
    for (let slot = 0; slot < ZONES * 2; slot++) {
      const gl = Math.floor(slot / 2) / (ZONES - 1);
      for (let st = 0; st < STEPS; st++) {
        const lv = st / (STEPS - 1), S = stops(gl);
        if (slot % 2) fills.push(css(lv > 0.3 ? mix(S.crest, C.white, Math.min(1, (lv - 0.3) / 0.4)) : mix(S.rest, S.crest, lv / 0.3)));
        else fills.push(css(lv > MID ? mix(S.lit, S.crest, (lv - MID) / (1 - MID)) : mix(S.rest, S.lit, lv / MID)));
      }
    }

    const counts = new Uint32Array(FILLS), starts = new Uint32Array(FILLS);
    const rings: { born: number; id: number }[] = [];
    const P = { x: 0, y: 0, tx: 0, ty: 0, s: 0, t: 0 };
    let W = 0, H = 0, N = 0, reach = 1, size = 0;
    let cx = new Float32Array(0), cy = cx, fo = cx, dx = cx, dy = cx, ph = cx, drx = cx, dry = cx, sc = cx;
    let zone = new Uint8Array(0), fill = new Uint16Array(0), order = new Uint32Array(0);
    let started = -1, lastRing = -Infinity, ringN = 0, raf = 0, onScreen = true;

    function layout() {
      W = area!.clientWidth; H = area!.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cell = clamp(W / F.columns, F.minCell, F.maxCell);
      const cols = Math.ceil(W / cell) + 1, rows = Math.ceil(H / cell) + 1;
      const ox = (W - (cols - 1) * cell) / 2, oy = (H - (rows - 1) * cell) / 2;
      const ox0 = (W * F.rx) / 100, oy0 = (H * F.ry) / 100;
      canvas!.width = Math.round(W * dpr); canvas!.height = Math.round(H * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      reach = Math.hypot(Math.max(ox0, W - ox0), Math.max(oy0, H - oy0));
      size = cell * F.restSize; N = cols * rows;
      cx = new Float32Array(N); cy = new Float32Array(N); fo = new Float32Array(N); dx = new Float32Array(N); dy = new Float32Array(N);
      zone = new Uint8Array(N); ph = new Float32Array(N); drx = new Float32Array(N); dry = new Float32Array(N); sc = new Float32Array(N);
      fill = new Uint16Array(N); order = new Uint32Array(N);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const i = r * cols + c, x = ox + c * cell, y = oy + r * cell, d = Math.hypot(x - ox0, y - oy0);
        cx[i] = x; cy[i] = y; fo[i] = d; dx[i] = d > 0 ? (x - ox0) / d : 0; dy[i] = d > 0 ? (y - oy0) / d : 0;
        const gx = (x - W / 2) / ((W * GL.w) / 100), gy = (H - y) / ((H * GL.h) / 100);
        zone[i] = Math.round(clamp((1 - sstep(0, 0.8, Math.hypot(gx, gy))) * GL.strength, 0, 1) * (ZONES - 1));
        ph[i] = noise(i, 0) * Math.PI * 2;
      }
    }

    function frame(now: number) {
      if (started < 0) started = now;
      const anim = !reduce;
      const prog = anim ? clamp((now - started) / (F.reveal * 1000), 0, 1) : 1;
      const revealing = prog < 1;
      const front = revealing ? (1 - Math.pow(1 - prog, 3)) * (reach + BAND * 3) : Infinity;
      const speed = reach / (RP.travel * 1000);
      if (anim && now - lastRing >= RP.every * 1000) { rings.push({ born: now, id: ringN++ }); lastRing = now; }
      while (rings.length && (now - rings[0].born) * speed > reach + RP.width * 3) rings.shift();
      P.x += (P.tx - P.x) * CU.follow; P.y += (P.ty - P.y) * CU.follow; P.s += (P.t - P.s) * 0.08;
      const lit = P.s > 0.01, pt = (now / (CU.pulse * 1000)) * Math.PI * 2;
      counts.fill(0);
      for (let i = 0; i < N; i++) {
        const d = fo[i];
        if (d > front) { fill[i] = HIDDEN; continue; }
        const x = cx[i], y = cy[i];
        let level = 0, shift = 0, best = 0, bestId = -1, grow = 1;
        if (revealing) { const o = (d - front) / BAND; level += Math.exp(-o * o) * MID * (1 - prog); }
        for (let k = 0; k < rings.length; k++) {
          const rad = (now - rings[k].born) * speed, off = (d - rad) / RP.width;
          if (off > 3 || off < -3) continue;
          const band = Math.exp(-off * off) * Math.max(0, 1 - Math.pow(rad / reach, 2));
          level += RP.strength * band; shift += RP.push * band;
          if (band > best) { best = band; bestId = rings[k].id; }
        }
        if (lit) {
          const near = Math.hypot(x - P.x, y - P.y);
          if (near < CU.radius) {
            const fall = Math.pow(1 - near / CU.radius, 2) * P.s;
            const pulse = 0.2 + 0.8 * (0.5 + 0.5 * Math.sin(pt + ph[i]));
            level += CU.glow * MID * fall * pulse; grow += (CU.grow - 1) * fall;
          }
        }
        const spark = bestId >= 0 && noise(i, bestId) < RP.white;
        const idx = (zone[i] * 2 + (spark ? 1 : 0)) * STEPS + Math.round(clamp(level, 0, 1) * (STEPS - 1));
        fill[i] = idx; counts[idx]++; drx[i] = x + dx[i] * shift; dry[i] = y + dy[i] * shift; sc[i] = grow;
      }
      let tot = 0;
      for (let f = 0; f < FILLS; f++) { starts[f] = tot; tot += counts[f]; }
      for (let j = 0; j < N; j++) if (fill[j] !== HIDDEN) order[starts[fill[j]]++] = j;
      ctx!.clearRect(0, 0, W, H);
      let q = 0;
      for (let g = 0; g < FILLS; g++) {
        const n = counts[g]; if (!n) continue;
        ctx!.beginPath();
        for (const end = q + n; q < end; q++) { const m = order[q], side = size * sc[m]; ctx!.rect(drx[m] - side / 2, dry[m] - side / 2, side, side); }
        ctx!.fillStyle = fills[g]; ctx!.fill();
      }
    }

    const loop = (now: number) => { frame(now); raf = requestAnimationFrame(loop); };
    const play = () => { if (reduce || raf || !onScreen || document.hidden) return; raf = requestAnimationFrame(loop); };
    const pause = () => { cancelAnimationFrame(raf); raf = 0; };
    const relayout = () => { layout(); if (reduce) frame(performance.now()); };
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !fine.matches) return;
      const r = canvas.getBoundingClientRect();
      P.tx = e.clientX - r.left; P.ty = e.clientY - r.top;
      if (P.s < 0.01) { P.x = P.tx; P.y = P.ty; }
      P.t = 1;
    };
    const onLeave = () => { P.t = 0; };
    const onVis = () => { if (document.hidden) pause(); else play(); };
    const ro = new ResizeObserver(relayout);
    const io = new IntersectionObserver((en) => { onScreen = en[0].isIntersecting; if (onScreen) play(); else pause(); });

    relayout();
    ro.observe(area);
    io.observe(canvas);
    document.addEventListener("visibilitychange", onVis);
    if (!reduce) {
      area.addEventListener("pointermove", onMove, { passive: true });
      area.addEventListener("pointerleave", onLeave);
      play();
    }
    return () => {
      pause(); ro.disconnect(); io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="px-field" aria-hidden="true" tabIndex={-1} />;
}

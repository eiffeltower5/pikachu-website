"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "./icons";
import { FOLDER_WORK, LINKS } from "@/lib/content";

type Sim = { cover: number; vc: number; clip: number; vk: number; prints: number[]; vp: number[] };

/** "File 01" folder: click it and the cover swings open, the binder clip pops off and the posters spread out. */
export default function FeaturedFolder() {
  const stageRef = useRef<HTMLDivElement>(null);
  const setOpenRef = useRef<(open: boolean) => void>(() => {});
  const openRef = useRef(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const q = <T extends Element>(sel: string) => stage.querySelector<T>(sel);
    const shell = q<HTMLDivElement>("[data-ff-shell]")!;
    const rig = q<HTMLDivElement>("[data-ff-rig]");
    const cover = q<HTMLDivElement>("[data-ff-cover]");
    const face = q<HTMLDivElement>("[data-ff-face]");
    const bclip = q<SVGSVGElement>("[data-ff-bclip]");
    const pclip = q<SVGSVGElement>("[data-ff-pclip]");
    const tab = q<HTMLDivElement>("[data-ff-tab]");
    const sheets = () => stage.querySelectorAll<HTMLDivElement>("[data-ff-sheet]");
    const n = sheets().length;

    const ASPECT = 0.75, SPINE = 0.07, HINT_H = 44, PRINT_RATIO = 1.36;
    const STACK = [{ dx: -0.02, r: -2.2 }, { dx: 0.025, r: 1.4 }, { dx: -0.01, r: -0.8 }, { dx: 0.015, r: 0.6 }];
    const SPREAD_R = [-3, 1.6, -1.4, 2.8];
    const c01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const rest = (isOpen: boolean): Sim => {
      const v = isOpen ? 1 : 0;
      return { cover: v, vc: 0, clip: v, vk: 0, prints: Array(n).fill(v), vp: Array(n).fill(0) };
    };
    const M = { open: false, S: rest(false), L: null as ReturnType<typeof layoutFor> | null, raf: 0, last: 0 };

    function layoutFor(W: number, H: number) {
      const compact = W < 700;
      const g = compact ? 16 : W < 1100 ? 40 : 56;
      const vp = compact ? 18 : 28;
      const cy = (H - vp - HINT_H) / 2;
      const areaH = cy * 2 - vp * 2;
      const fh = Math.max(120, Math.round(compact ? Math.min(areaH / 1.14, (W - g * 2) / 1.1 / ASPECT) : Math.min(areaH / 1.3, H * 0.66, (W / 2 - g) / 1.23 / ASPECT)));
      const fw = Math.round(fh * ASPECT);
      const closed = { x: W / 2 - fw / 2, y: cy - fh / 2 };
      const cols = compact ? 2 : Math.max(1, n);
      const rows = Math.ceil(Math.max(1, n) / cols);
      const gap = Math.max(12, Math.round(fw * 0.06));
      const turn = Math.sin(((compact ? 1.5 : 3) * Math.PI) / 180) * (PRINT_RATIO / 2);
      const pw = Math.floor(Math.min((W - g * 2 - gap * (cols - 1)) / (cols + turn * 2), fw * 0.66, compact ? (fh * 1.1 - gap * (rows - 1)) / rows / PRINT_RATIO : fw));
      const ph = Math.round(pw * PRINT_RATIO);
      const cards = [];
      for (let i = 0; i < n; i++) {
        const c = i % cols, r = Math.floor(i / cols), inRow = Math.min(cols, n - r * cols);
        cards.push({ x: W / 2 + (c - (inRow - 1) / 2) * (pw + gap), y: cy + (r - (rows - 1) / 2) * (ph + gap), r: compact ? SPREAD_R[i % 4] * 0.5 : SPREAD_R[i % 4] });
      }
      const bcW = fw * (compact ? 0.24 : 0.27);
      const jaw = { x: closed.x + fw - (bcW * 8) / 120, y: closed.y + fh * 0.415 };
      const hintTop = H - vp - HINT_H;
      const restP = compact
        ? { x: W / 2 + fw * 0.3, y: closed.y + fh + (hintTop - closed.y - fh) * 0.52, r: -16 }
        : { x: jaw.x + fw * 0.43 + bcW * 0.92, y: closed.y + fh * 0.97, r: 18 };
      const via = compact
        ? { x: jaw.x + bcW * 0.55, y: jaw.y + (restP.y - jaw.y) * 0.35 }
        : { x: jaw.x + (restP.x - jaw.x) * 0.85, y: jaw.y };
      return { W, H, compact, cy, fw, fh, closed, pw, ph, cards, bcW, jaw, rest: restP, via, vp };
    }

    function step(S: Sim, isOpen: boolean, ms: number) {
      let left = Math.min(ms, 100) / 1000;
      while (left > 1e-6) {
        const dt = Math.min(left, 0.008); left -= dt;
        const clipTo = isOpen || S.cover > 0.02 ? 1 : 0;
        S.vk += ((clipTo - S.clip) * 110 - S.vk * 19) * dt; S.clip += S.vk * dt;
        let home = true;
        for (let i = 0; i < n; i++) if (S.prints[i] > 0.06) home = false;
        const coverTo = isOpen ? (S.clip > 0.4 || S.cover > 0.001 ? 1.07 : -0.07) : home ? -0.07 : 1.07;
        S.vc += ((coverTo - S.cover) * 22 - S.vc * 5.4) * dt; S.cover += S.vc * dt;
        if (S.cover > 1) { S.cover = 1; S.vc = S.vc > 0.3 ? -S.vc * 0.3 : 0; }
        else if (S.cover < 0) { S.cover = 0; S.vc = S.vc < -0.3 ? -S.vc * 0.24 : 0; }
        for (let j = 0; j < n; j++) {
          const p = S.prints[j];
          const to = isOpen
            ? (((S.cover > 0.56 && (j === n - 1 || S.prints[j + 1] > 0.2)) || p > 0.02) ? 1 : 0)
            : ((j === 0 || S.prints[j - 1] < 0.8 || p < 0.98) ? 0 : 1);
          S.vp[j] += ((to - p) * 90 - S.vp[j] * 15.5) * dt; S.prints[j] = p + S.vp[j] * dt;
        }
      }
      const goal = isOpen ? 1 : 0;
      let still = Math.abs(S.clip - goal) < 0.002 && Math.abs(S.vk) < 0.02 && S.cover === goal && S.vc === 0;
      for (let k = 0; k < n; k++) if (Math.abs(S.prints[k] - goal) > 0.002 || Math.abs(S.vp[k]) > 0.02) still = false;
      if (still) { S.clip = goal; S.vk = 0; for (let i = 0; i < n; i++) { S.prints[i] = goal; S.vp[i] = 0; } }
      return still;
    }

    function pose(L: NonNullable<typeof M.L>, S: Sim) {
      const angle = c01(S.cover) * 180, cos = Math.cos((angle * Math.PI) / 180);
      const leftEdge = L.compact ? 0 : Math.min(0, SPINE * L.fw + (1 - SPINE) * L.fw * cos);
      const bx = L.W / 2 - (leftEdge + L.fw) / 2, by = L.closed.y;
      const prints = [];
      for (let i = 0; i < n; i++) {
        const k = STACK[i % 4], p = S.prints[i], pc = c01(p);
        const hx = bx + L.fw * (0.535 + k.dx);
        const hy = by + L.fh * (0.04 + i * 0.012) + L.ph / 2;
        const c = L.cards[i];
        const swing = Math.max(-5, Math.min(5, S.vp[i] * 1.5)) * (c.x < hx ? 1 : -1);
        prints.push({ x: hx + (c.x - hx) * p, y: hy + (c.y - hy) * p, r: k.r + (c.r - k.r) * p + swing * Math.sin(pc * Math.PI) });
      }
      const u = Math.max(0, Math.min(1.02, S.clip));
      const jx = (1 - u) * (1 - u) * L.jaw.x + 2 * (1 - u) * u * L.via.x + u * u * L.rest.x;
      const jy = (1 - u) * (1 - u) * L.jaw.y + 2 * (1 - u) * u * L.via.y + u * u * L.rest.y;
      return { bx, by, angle, front: angle < 90, flash: Math.sin((angle * Math.PI) / 180) * 0.2, clip: { x: jx, y: jy, r: L.rest.r * u }, prints };
    }

    function applyLayout() {
      const L = M.L; if (!L) return;
      shell.style.width = L.fw + "px"; shell.style.height = L.fh + "px";
      sheets().forEach((s) => { s.style.width = L.pw + "px"; s.style.height = L.ph + "px"; });
      stage!.style.setProperty("--ffl-t", Math.max(11, Math.min(19, L.fw * 0.031)).toFixed(2) + "px");
      stage!.style.setProperty("--ffl-s", Math.max(7, Math.min(10.5, L.fw * 0.0165)).toFixed(2) + "px");
      stage!.style.setProperty("--ffl-c", Math.max(9.5, Math.min(13, L.pw * 0.056)).toFixed(2) + "px");
      stage!.style.setProperty("--ffl-m", Math.max(6, Math.round(L.pw * 0.05)) + "px");
      if (tab) tab.style.display = L.compact ? "none" : "block";
      const pcH = L.fh * 0.17;
      if (pclip) {
        pclip.setAttribute("width", ((pcH * 24) / 94).toFixed(1)); pclip.setAttribute("height", pcH.toFixed(1));
        pclip.style.top = (-pcH * 0.13).toFixed(1) + "px";
      }
      if (bclip) {
        bclip.setAttribute("width", L.bcW.toFixed(1)); bclip.setAttribute("height", ((L.bcW * 64) / 120).toFixed(1));
        bclip.style.marginLeft = (L.fw - (L.bcW * 104) / 120).toFixed(1) + "px";
        bclip.style.marginTop = (L.fh * 0.415 - (L.bcW * 32) / 120).toFixed(1) + "px";
      }
      if (rig) rig.style.visibility = "visible";
    }

    function paint() {
      const L = M.L; if (!L) return;
      const P = pose(L, M.S);
      shell.style.transform = `translate3d(${P.bx.toFixed(2)}px,${P.by.toFixed(2)}px,0)`;
      shell.style.setProperty("--ffl-fl", P.flash.toFixed(3));
      if (cover) cover.style.transform = `rotateY(${(-P.angle).toFixed(2)}deg)`;
      if (face) face.style.opacity = P.front ? "1" : "0";
      sheets().forEach((s, i) => {
        const p = P.prints[i]; if (!p) return;
        s.style.transform = `translate3d(${(p.x - L.pw / 2 - P.bx).toFixed(2)}px,${(p.y - L.ph / 2 - P.by).toFixed(2)}px,0) rotate(${p.r.toFixed(3)}deg)`;
        s.style.zIndex = P.front ? "2" : "6";
      });
      if (bclip) bclip.style.transform = `translate3d(${(P.clip.x - L.jaw.x - (P.bx - L.closed.x)).toFixed(2)}px,${(P.clip.y - L.jaw.y).toFixed(2)}px,0) rotate(${P.clip.r.toFixed(2)}deg)`;
    }

    function kick() {
      if (M.raf) return;
      M.last = 0;
      const tick = () => {
        const now = performance.now();
        const dt = M.last ? Math.min(100, now - M.last) : 16;
        M.last = now;
        let still = true;
        if (reduced) M.S = rest(M.open); else still = step(M.S, M.open, dt);
        paint();
        M.raf = still ? 0 : requestAnimationFrame(tick);
      };
      M.raf = requestAnimationFrame(tick);
    }

    function measure() {
      const r = stage!.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return;
      M.L = layoutFor(r.width, r.height);
      applyLayout(); paint();
    }
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);

    setOpenRef.current = (to: boolean) => {
      if (to === M.open) return;
      M.open = to;
      openRef.current = to;
      setOpen(to);
      kick();
    };

    return () => {
      ro.disconnect();
      if (M.raf) cancelAnimationFrame(M.raf);
    };
  }, []);

  const onShellClick = (e: React.MouseEvent) => {
    const isOpen = openRef.current;
    if (isOpen && (e.target as Element).closest?.("[data-ff-sheet]")) return;
    setOpenRef.current(!isOpen);
  };

  return (
    <>
      <section id="work" className="wrap" aria-labelledby="work-h" style={{ paddingTop: 140 }}>
        <div className="sh" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, marginBottom: 40 }}>
          <div>
            <p className="sh-eye">DESIGN PROJECTS</p>
            <h2 id="work-h" className="sh-h"><span className="sh-l1">FEATURED</span><span className="sh-l2">WORK</span></h2>
          </div>
          <a className="btn btn-g" href={LINKS.behance} target="_blank" rel="noopener">View on Behance <ArrowUpRight /></a>
        </div>
      </section>
      <section aria-label="Featured work folder" style={{ padding: 0 }}>
        <div className="ff-stage" ref={stageRef}>
          <div className="ff-glow" aria-hidden="true" />
          <div className="ff-rig" data-ff-rig="">
            <div
              className="ff-shell"
              data-ff-shell=""
              role="button"
              tabIndex={0}
              aria-expanded={open}
              aria-label={open ? "Close the featured work folder" : "Open the featured work folder"}
              onClick={onShellClick}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpenRef.current(!openRef.current); }
              }}
            >
              <div className="ff-back" aria-hidden="true" />
              <div className="ff-tab" data-ff-tab="" aria-hidden="true" />
              <div className="ff-paper" aria-hidden="true" style={{ left: "10%", top: "0.25%", width: "90%", height: "95.5%", transform: "rotate(-1.6deg)" }} />
              <div className="ff-paper" aria-hidden="true" style={{ left: "9.2%", top: "3.9%", width: "94%", height: "93%", transform: "rotate(1.1deg)" }} />
              <div className="ff-paper ff-ruled" aria-hidden="true" style={{ left: "12.5%", top: "5.6%", width: "86%", height: "96%", transform: "rotate(-0.5deg)" }} />
              {FOLDER_WORK.map((f) => (
                <div key={f.code} className="ff-sheet" data-ff-sheet="" role="group" aria-label={`${f.code}: ${f.title}`} aria-hidden={!open}>
                  <div className="ff-in">
                    <div className="ff-photo">
                      <Image src={f.img} alt={f.alt} fill sizes="(max-width: 700px) 45vw, 280px" draggable={false} />
                    </div>
                    <div className="ff-cap">
                      <span className="ff-name">{f.title}</span>
                      <span className="ff-code">{f.code}</span>
                      <span className="ff-det">{f.detail}</span>
                    </div>
                  </div>
                </div>
              ))}
              <div className="ff-cover" data-ff-cover="" style={{ left: "7%", transformOrigin: "0 50%" }}>
                <div className="ff-sheen" aria-hidden="true" />
                <div className="ff-face" data-ff-face="">
                  <div className="ff-head">
                    <h3 className="ff-title">FILE 01</h3>
                    <p>Selected client work</p>
                    <p>Pikachu Creatives · 2026</p>
                  </div>
                  <div className="ff-foot">
                    <p>Tap to open</p>
                  </div>
                  <svg className="ff-pclip" data-ff-pclip="" viewBox="0 0 24 94" aria-hidden="true">
                    <defs>
                      <linearGradient id="ffp" x1="0" y1="0" x2="1" y2="0" gradientTransform="rotate(18 .5 .5)">
                        <stop offset="0" stopColor="#8fa1a6" /><stop offset=".3" stopColor="#f6fbfc" /><stop offset=".5" stopColor="#7c8d92" /><stop offset=".72" stopColor="#eef6f7" /><stop offset="1" stopColor="#6d7d82" />
                      </linearGradient>
                    </defs>
                    <path d="M9 26V72a4.5 4.5 0 0 0 9 0V12a8 8 0 0 0-16 0V80a10 10 0 0 0 20 0V30" fill="none" stroke="url(#ffp)" strokeWidth="2.1" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
              <div className="ff-spine" aria-hidden="true" />
              <svg className="ff-bclip" data-ff-bclip="" viewBox="0 0 120 64" style={{ transformOrigin: "80% 50%" }} aria-hidden="true">
                <defs>
                  <linearGradient id="ffw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3f8f9" /><stop offset=".5" stopColor="#8b9a9f" /><stop offset="1" stopColor="#dfe9eb" /></linearGradient>
                  <linearGradient id="ffb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2c3134" /><stop offset=".35" stopColor="#0c0e0f" /><stop offset="1" stopColor="#1b1f21" /></linearGradient>
                  <linearGradient id="ffg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" stopOpacity="0" /><stop offset=".5" stopColor="#ffffff" stopOpacity=".5" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></linearGradient>
                  <clipPath id="ffk"><path d="M76 5h30a5 5 0 0 1 5 5v44a5 5 0 0 1-5 5H76z" /></clipPath>
                </defs>
                <path d="M80 15C60 19 46 27 31 23.5a9 9 0 1 0 0 17C46 37 60 45 80 49" fill="none" stroke="url(#ffw)" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M76 5h30a5 5 0 0 1 5 5v44a5 5 0 0 1-5 5H76z" fill="url(#ffb)" />
                <g clipPath="url(#ffk)"><rect x="86" y="5" width="9" height="54" fill="url(#ffg)" /></g>
                <path d="M76 5v54" stroke="#3b4246" strokeWidth="1.4" />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "./icons";
import { SERVICES } from "@/lib/content";

const MONO = "var(--f-mono)";
const AMBER_GLOW = "0 0 1px rgba(255,178,62,.9), 0 0 8px rgba(255,178,62,.55)";

/** Types `text` out two characters at a time. Remount it (with a `key`) to restart. */
function Typewriter({ text }: { text: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= text.length) return;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setN(instant ? text.length : Math.min(text.length, n + 2)), n === 0 ? 0 : 22);
    return () => clearTimeout(t);
  }, [n, text]);
  return <span aria-hidden="true">{text.slice(0, n)}</span>;
}

/** Retro "SV-1" device: pick a service with the keys or the dial, and its description types out on the screen. */
export default function ServicesDevice() {
  const [svc, setSvc] = useState(0);
  const cur = SERVICES[svc];

  const knobAngle = -75 + (150 * svc) / (SERVICES.length - 1);
  const upper = cur.name.toUpperCase();

  return (
    <section id="services" className="wrap" aria-labelledby="svc-h" style={{ paddingTop: 140 }}>
      <div className="sh" style={{ marginBottom: 48 }}>
        <p className="sh-eye">WHAT WE DO</p>
        <h2 id="svc-h" className="sh-h"><span className="sh-l1">OUR</span><span className="sh-l2">SERVICES</span></h2>
      </div>

      <div style={{ position: "relative", width: "100%", maxWidth: 860, margin: "0 auto", borderRadius: 24, padding: "18px 22px 26px", color: "#221F1B", background: "linear-gradient(180deg, #F2EEE6 0%, #E6E0D3 22%, #D8D2C6 100%)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.75), inset 0 -3px 0 rgba(120,110,95,.3), 0 1px 0 #b8b2a7, 0 2px 0 #aaa498, 0 3px 0 #9d978c, 0 4px 0 #908a80, 0 5px 0 #847e74, 0 6px 0 rgba(0,0,0,.18), 0 34px 60px -22px rgba(0,0,0,.7), 0 0 120px -20px rgba(255,109,41,.25)" }}>
        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 14, padding: "0 4px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
            <div aria-hidden="true" style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ width: 16, height: 3, borderRadius: 1, background: "#FF6D29" }} />
              <span style={{ width: 16, height: 3, borderRadius: 1, background: "#A6461B" }} />
            </div>
            <span style={{ fontFamily: "var(--f-clash)", fontWeight: 600, fontSize: 17, lineHeight: 1, color: "#221F1B" }}>PIKACHU</span>
            <span style={{ font: `700 9px/1 ${MONO}`, letterSpacing: ".18em", color: "rgba(34,31,27,.7)", padding: "3px 5px", border: "1px solid rgba(34,31,27,.28)", borderRadius: 3 }}>SV-1</span>
          </div>
          <div role="status" aria-live="polite" style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10, height: 26, padding: "0 10px", borderRadius: 6, background: "linear-gradient(180deg, #0e0b07, #17120B)", boxShadow: "inset 0 1px 3px rgba(0,0,0,.8), 0 1px 0 rgba(255,255,255,.6)", font: `600 11px/1 ${MONO}`, letterSpacing: ".14em", color: "#FFB23E", textShadow: AMBER_GLOW }}>
            <span style={{ whiteSpace: "nowrap" }}>SERVICE 0{svc + 1}/06</span>
            <span aria-hidden="true" style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 12 }}>
              {SERVICES.map((_, b) => (
                <span key={b} style={{ width: 3, height: 4 + b * 1.4, borderRadius: 0.5, background: b >= 5 ? "#FF6D29" : "#FFB23E", boxShadow: "0 0 4px rgba(255,178,62,.6)", opacity: b <= svc ? 1 : 0.16 }} />
              ))}
            </span>
          </div>
          <div className="sv-grill" aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 44, height: 22, backgroundImage: "radial-gradient(circle, #6b665d 1.3px, transparent 1.7px)", backgroundSize: "6px 6px", opacity: 0.85 }} />
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#5BD46A", boxShadow: "0 0 7px rgba(91,212,106,.9)" }} />
          </div>
        </div>

        {/* Screen */}
        <div style={{ padding: 10, borderRadius: 16, background: "linear-gradient(180deg, #403d37, #2a2824)", boxShadow: "inset 0 2px 5px rgba(0,0,0,.65), 0 1px 0 rgba(255,255,255,.7)" }}>
          <div style={{ position: "relative", borderRadius: 11, overflow: "hidden", padding: "18px 22px 22px", minHeight: 190, background: "radial-gradient(ellipse 120% 90% at 50% 40%, #241b0f 0%, #17120B 60%, #0d0a06 100%)", boxShadow: "inset 0 0 0 1px rgba(0,0,0,.7), inset 0 0 50px rgba(0,0,0,.7)", color: "#FFB23E", textShadow: `${AMBER_GLOW}, 0 0 18px rgba(255,178,62,.2)`, fontFamily: MONO }}>
            <div aria-hidden="true" style={{ fontSize: 11, letterSpacing: ".12em", opacity: 0.55, marginBottom: 14, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>PIKACHU SV-1 · {upper} · READY.</div>
            <p style={{ margin: "0 0 12px", fontSize: "clamp(22px, 3vw, 30px)", fontWeight: 700, lineHeight: 1.15 }}>{upper}</p>
            <p style={{ margin: 0, display: "flex", gap: 10, fontSize: 17, lineHeight: 1.55 }}>
              <span aria-hidden="true" style={{ opacity: 0.85 }}>&gt;</span>
              <span>
                <Typewriter key={svc} text={cur.desc} />
                <span className="sv-anim" aria-hidden="true" style={{ display: "inline-block", width: ".6em", height: "1.05em", marginLeft: 2, verticalAlign: "-.18em", background: "#FFB23E", boxShadow: "0 0 8px rgba(255,178,62,.8)", animation: "svBlink 1.05s steps(1) infinite" }} />
                <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{cur.desc}</span>
              </span>
            </p>
            <div className="sv-anim" aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", backgroundImage: "repeating-linear-gradient(180deg, rgba(0,0,0,.28) 0 1px, rgba(0,0,0,0) 1px 3px)", animation: "svFlick 4s steps(8) infinite" }} />
            <div className="sv-anim" aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 0, height: "35%", pointerEvents: "none", background: "linear-gradient(180deg, transparent, rgba(255,178,62,.035), transparent)", animation: "svRoll 7s linear infinite" }} />
            <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "linear-gradient(160deg, rgba(255,255,255,.07) 0%, rgba(255,255,255,.02) 26%, rgba(255,255,255,0) 40%)" }} />
          </div>
        </div>

        {/* Controls */}
        <div className="sv-ctrl" style={{ display: "flex", alignItems: "flex-end", gap: 18, marginTop: 20, padding: "0 2px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <span aria-hidden="true" style={{ font: `700 9px/1 ${MONO}`, letterSpacing: ".18em", color: "rgba(34,31,27,.52)" }}>DIAL</span>
            <button type="button" className="sv-knob" aria-label="Next service" onClick={() => setSvc((svc + 1) % SERVICES.length)} style={{ position: "relative", width: 50, height: 50, marginBottom: 3, padding: 0, border: 0, borderRadius: "50%", cursor: "pointer", background: "radial-gradient(circle, #6f6a62 60%, #8a847a 72%)", boxShadow: "0 1px 0 rgba(255,255,255,.7), inset 0 1px 2px rgba(0,0,0,.5)" }}>
              <span style={{ position: "absolute", inset: 3, borderRadius: "50%", display: "block", transform: `rotate(${knobAngle}deg)`, transition: "transform .18s cubic-bezier(.3,1.4,.5,1)", background: "repeating-conic-gradient(from 0deg, #dcd7ce 0 6deg, #f6f3ee 6deg 12deg)", boxShadow: "0 3px 0 #9a958b, 0 6px 10px -2px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.8)" }}>
                <span style={{ position: "absolute", inset: 7, borderRadius: "50%", background: "radial-gradient(circle at 40% 30%, #fbf9f5, #EEEAE2 60%, #d6d1c8)" }} />
                <span style={{ position: "absolute", left: "50%", top: 3, width: 3, height: 11, marginLeft: -1.5, borderRadius: 2, background: "#FF6D29" }} />
              </span>
            </button>
          </div>

          <div className="sv-keys" role="group" aria-label="Choose a service" style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "10px 10px", minWidth: 0 }}>
            {SERVICES.map((sv, j) => {
              const on = j === svc;
              return (
                <button key={sv.name} type="button" className={on ? "sv-key on" : "sv-key"} aria-pressed={on} onClick={() => setSvc(j)} style={{ height: 40, marginBottom: 5, padding: "0 10px 0 8px", display: "inline-flex", alignItems: "center", gap: 8, minWidth: 0, borderRadius: 8, color: "#221F1B", font: "600 13px/1 var(--f-inter)", background: "linear-gradient(180deg, #fbf9f5 0%, #EEEAE2 46%, #e2ddd3 100%)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.7), inset 0 -2px 0 rgba(150,140,125,.4), 0 4px 0 #8f8a80, 0 5px 0 rgba(0,0,0,.22), 0 11px 16px -5px rgba(0,0,0,.4)" }}>
                  <span aria-hidden="true" style={{ flex: "none", width: 6, height: 6, borderRadius: "50%", ...(on ? { background: "#FF6D29", boxShadow: "0 0 6px rgba(255,109,41,.9)" } : { background: "rgba(34,31,27,.2)" }) }} />
                  <span aria-hidden="true" style={{ font: `700 9px/1 ${MONO}`, padding: "3px 4px", borderRadius: 3, background: "rgba(34,31,27,.08)", color: "rgba(34,31,27,.6)" }}>F{j + 1}</span>
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{sv.name}</span>
                </button>
              );
            })}
          </div>

          <div className="sv-start" style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
            <span aria-hidden="true" style={{ display: "inline-flex", alignItems: "center", gap: 6, font: `700 9px/1 ${MONO}`, letterSpacing: ".18em", color: "rgba(34,31,27,.52)" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#FF6D29", boxShadow: "0 0 7px rgba(255,109,41,.95)" }} />
              START
            </span>
            <a className="sv-go" href="#contact" style={{ height: 46, marginBottom: 5, padding: "0 22px", display: "inline-flex", alignItems: "center", gap: 10, borderRadius: 11, textDecoration: "none", font: "800 13px/1 var(--f-inter)", letterSpacing: ".06em", whiteSpace: "nowrap", background: "linear-gradient(180deg, #FF9A66 0%, #FF6D29 46%, #EC6222 100%)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.7), inset 0 -2px 0 rgba(150,60,20,.4), 0 4px 0 #9c3b10, 0 5px 0 rgba(0,0,0,.22), 0 11px 16px -5px rgba(0,0,0,.4)", transition: "transform .07s ease-out, box-shadow .07s ease-out" }}>
              START A PROJECT
              <ArrowUpRight size={16} strokeWidth={2.4} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

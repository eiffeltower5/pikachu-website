"use client";

import { useState } from "react";
import { ArrowUpRight, Plus } from "./icons";
import { PACKAGES } from "@/lib/content";

const BACK_PATH = "M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z";
const FRONT_PATH = "M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 176A22 22 0 0 1 318 198L22 198A22 22 0 0 1 0 176Z";
const LINE_WIDTHS = ["86%", "92%", "64%", "88%", "42%"];

/** Pricing as glass folders: hover to lean the front, click to fan out what each package includes. */
export default function Pricing() {
  const [open, setOpen] = useState(-1);

  return (
    <section id="pricing" className="wrap" aria-labelledby="price-h" style={{ paddingTop: 140 }}>
      <div style={{ textAlign: "center", marginBottom: 8 }}>
        <p className="sh-eye">PRICING &amp; PACKAGES</p>
        <h2 id="price-h" className="sh-h"><span className="sh-l1">SIMPLE PACKAGES</span><span className="sh-l2">SERIOUS OUTPUT</span></h2>
      </div>
      <div className="price">
        {PACKAGES.map((pkg, k) => {
          const isOpen = open === k;
          const nCls = `n${pkg.files.length}`;
          return (
            <div key={pkg.name} className="gf-col">
              <div className={["gf-root", pkg.hot && "hot", isOpen && "on"].filter(Boolean).join(" ")}>
                <div className="gf-stage">
                  <div className="gf-shadow" aria-hidden="true" />
                  <div className={`gf-back ${pkg.art}`} aria-hidden="true"><div className="gf-back-sheen" /></div>
                  <svg className="gf-back-rim" viewBox="0 0 340 272" aria-hidden="true"><path d={BACK_PATH} /></svg>
                  <ul className="gf-files" aria-label={`${pkg.name} includes`}>
                    {pkg.files.map((f, i) => (
                      <li key={f.name} className={`gf-sheet ${nCls} i${i}`}>
                        <span className="gf-sheet-head">
                          <span className="gf-sheet-name">{f.name}</span>
                          <span className="gf-sheet-meta">{f.meta}</span>
                        </span>
                        <span className="gf-lines" aria-hidden="true">
                          {LINE_WIDTHS.map((w, j) => <i key={j} style={{ width: w }} />)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="gf-front">
                    <div className="gf-tint" aria-hidden="true" />
                    <div className="gf-spec" aria-hidden="true" />
                    <svg className="gf-front-rim" viewBox="0 0 340 198" aria-hidden="true"><path d={FRONT_PATH} /></svg>
                    <button
                      type="button"
                      className="gf-hit"
                      aria-expanded={isOpen}
                      aria-label={`Show what the ${pkg.name} package includes`}
                      onClick={() => setOpen(isOpen ? -1 : k)}
                    />
                    <div className="gf-label-top">
                      <span className="gf-title">{pkg.name}</span>
                      <span className="gf-sub">{pkg.sub}</span>
                    </div>
                    {pkg.badge && <span className="gf-badge">{pkg.badge}</span>}
                    <div className="gf-label-bot">
                      <span className="gf-price">{pkg.price}</span>
                      <span className="gf-per">{pkg.per}</span>
                    </div>
                    <span className="gf-open" aria-hidden="true"><Plus /></span>
                  </div>
                </div>
              </div>
              {pkg.cta.style === "orange" ? (
                <a className="btn btn-o" href="#contact" style={{ width: "100%", justifyContent: "space-between" }}>
                  {pkg.cta.label} <span className="dot"><ArrowUpRight /></span>
                </a>
              ) : (
                <a className="btn btn-g" href="#contact" style={{ width: "100%", justifyContent: "center", minHeight: 52 }}>
                  {pkg.cta.label}
                </a>
              )}
            </div>
          );
        })}
      </div>
      <p style={{ margin: "40px 0 0", textAlign: "center", fontSize: 13, color: "#9A9294", textTransform: "uppercase" }}>
        Hover to lean · Click a folder to see what’s inside
      </p>
    </section>
  );
}

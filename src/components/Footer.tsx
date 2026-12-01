import { Plus } from "./icons";
import { LINKS } from "@/lib/content";

const COLUMNS = [
  {
    title: "Studio",
    links: [
      { href: "#work", label: "Work" },
      { href: "#services", label: "Services" },
      { href: "#portfolio", label: "Portfolio" },
      { href: "#pricing", label: "Pricing" },
      { href: "#team", label: "Team" },
    ],
  },
  {
    title: "Services",
    links: [
      { href: "#services", label: "Creative posters" },
      { href: "#services", label: "Reels & UGC" },
      { href: "#services", label: "Video production" },
      { href: "#services", label: "Content plans" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: LINKS.behance, label: "Behance", external: true },
      { href: LINKS.linkedin, label: "LinkedIn", external: true },
      { href: LINKS.facebook, label: "Facebook", external: true },
      { href: LINKS.whatsapp, label: "WhatsApp", external: true },
    ],
  },
] as { title: string; links: { href: string; label: string; external?: boolean }[] }[];

const ext = (external?: boolean) => (external ? { target: "_blank", rel: "noopener" } : {});

export default function Footer() {
  return (
    <footer className="wf" style={{ marginTop: 140 }}>
      <div className="wf-top">
        <div className="wf-brand">
          <p style={{ margin: 0, display: "flex", flexDirection: "column", fontFamily: "var(--f-clash)", fontWeight: 600, lineHeight: 0.92, color: "#FFFFFF" }}>
            <span style={{ fontSize: 22 }}>PIKACHU</span>
            <span style={{ fontSize: 13.5, color: "#FF8A4C" }}>CREATIVES</span>
          </p>
          <p className="wf-desc">A creative studio for posters, reels, video production and page management. Planned, made and posted by one team, for brands anywhere.</p>
          <p className="wf-status"><span className="wf-dot" aria-hidden="true" />Based in Dhaka, working worldwide</p>
        </div>

        <nav className="wf-nav" aria-label="Footer">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="wf-h">{col.title}</p>
              <ul className="wf-ul">
                {col.links.map((l) => (
                  <li key={l.label}><a className="wf-a" href={l.href} {...ext(l.external)}>{l.label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <nav className="wf-mnav" aria-label="Footer (mobile)">
          {COLUMNS.map((col) => (
            <details key={col.title} className="wf-d">
              <summary className="wf-s">
                <span className="wf-h" style={{ margin: 0 }}>{col.title}</span>
                <span className="wf-plus" style={{ display: "flex" }}><Plus strokeWidth={1.75} /></span>
              </summary>
              <ul className="wf-mul">
                {col.links.map((l) => (
                  <li key={l.label}><a className="wf-ma" href={l.href} {...ext(l.external)}>{l.label}</a></li>
                ))}
              </ul>
            </details>
          ))}
        </nav>
      </div>

      <div className="wf-bottom">
        <p style={{ margin: 0 }}>© 2026 Pikachu Creatives. A Deluxzen studio.</p>
        <a className="wf-a" href={LINKS.whatsapp} target="_blank" rel="noopener">{LINKS.whatsappLabel}</a>
        <a className="wf-a wf-credit" href="#top">Back to top ↑</a>
      </div>
      <p className="wf-word" aria-hidden="true">PIKACHU</p>
    </footer>
  );
}

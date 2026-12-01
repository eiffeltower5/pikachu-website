import PixelField from "./PixelField";
import { ArrowUpRight, ChevronRight } from "./icons";
import { NAV } from "@/lib/content";

const gradientText = (bg: string) => ({
  background: bg,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
});

export default function Hero() {
  return (
    <header id="top">
      <div
        className="hx"
        style={{ position: "relative", overflow: "hidden", background: "#0B0A0B", minHeight: "min(max(860px, 100svh), 1200px)", display: "flex", flexDirection: "column" }}
      >
        <div className="px-glow" aria-hidden="true" />
        <PixelField />
        <div className="hx-ellipse" aria-hidden="true" />
        <div
          aria-hidden="true"
          style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 60, zIndex: 1, pointerEvents: "none", background: "linear-gradient(180deg, rgba(11,10,11,0) 0%, rgba(11,10,11,0.35) 35%, rgba(11,10,11,0.8) 70%, #0B0A0B 100%)" }}
        />
        <div
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, background: "radial-gradient(40% 30% at 50% 52%, rgba(255,109,41,0.10) 0%, rgba(255,109,41,0) 70%)", pointerEvents: "none" }}
        />

        <nav className="hx-nav" aria-label="Main">
          <div className="hx-pill">
            <a href="#top" aria-label="Pikachu Creatives home" style={{ position: "relative", display: "flex", alignItems: "center", textDecoration: "none" }}>
              <span className="hx-logo-full" aria-hidden="true" style={{ display: "flex", flexDirection: "column", fontFamily: "var(--f-clash)", fontWeight: 600, lineHeight: 0.92, color: "#FFFFFF" }}>
                <span style={{ fontSize: 17 }}>PIKACHU</span>
                <span style={{ fontSize: 10.5, color: "#FF8A4C" }}>CREATIVES</span>
              </span>
              <span className="hx-mark" aria-hidden="true" style={{ fontFamily: "var(--f-clash)", fontWeight: 600, fontSize: 17, lineHeight: 1, color: "#FFFFFF" }}>
                P<span style={{ color: "#FF6D29" }}>C</span>
              </span>
            </a>
            <div className="navlinks hx-links">
              {NAV.map((l) => (
                <a key={l.href} href={l.href}>{l.label}</a>
              ))}
            </div>
            <div className="hx-right">
              <a className="btn btn-w hx-cta" href="#contact" style={{ position: "relative", minHeight: 44, padding: "4px 20px" }}>
                Book a call
              </a>
            </div>
          </div>
        </nav>

        <div
          className="hx-content"
          style={{ position: "relative", zIndex: 2, flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "100px 24px 240px" }}
        >
          <a className="hx-eyebrow hx-sub" href="#services">
            Design · Video · Content
            <ChevronRight />
          </a>
          <h1 className="hx-sub" style={{ margin: "28px 0 0", display: "flex", flexDirection: "column", alignItems: "center", fontWeight: 600, letterSpacing: 0, lineHeight: 0.86 }}>
            <span style={{ display: "block", fontSize: "clamp(58px, 13.5vw, 210px)", ...gradientText("linear-gradient(90deg, #FFFFFF 70%, #FBE7DD 100%)") }}>PIKACHU</span>
            <span style={{ display: "block", fontSize: "clamp(46px, 9vw, 138px)", ...gradientText("linear-gradient(90deg, #FFA06A 0%, #FF7A35 55%, #FF5A14 100%)") }}>CREATIVES</span>
          </h1>
          <p className="hx-sub" style={{ margin: "16px 0 0", fontSize: "clamp(13px, 1.1vw, 16px)", fontWeight: 700, letterSpacing: 0, lineHeight: 1.4, color: "#B5AEAF" }}>
            CONTENT YOUR AUDIENCE CAN’T SCROLL PAST.
          </p>
          <div className="hx-btns" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 22 }}>
            <a className="btn btn-glow" href="#contact">
              Start a project <span className="dot"><ArrowUpRight /></span>
            </a>
            <a className="btn btn-w" href="#work" style={{ padding: "6px 24px" }}>See our work</a>
          </div>
        </div>
      </div>
    </header>
  );
}

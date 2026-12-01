import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Compare from "@/components/Compare";
import ServicesDevice from "@/components/ServicesDevice";
import FeaturedFolder from "@/components/FeaturedFolder";
import LensCarousel from "@/components/LensCarousel";
import Coverflow from "@/components/Coverflow";
import Pricing from "@/components/Pricing";
import Lanyard from "@/components/Lanyard";
import Footer from "@/components/Footer";
import { ArrowUpRight } from "@/components/icons";
import { LINKS, RECENT, REVIEWS, STATS } from "@/lib/content";

function Heading({ eyebrow, l1, l2, id }: { eyebrow: string; l1: string; l2: string; id?: string }) {
  return (
    <>
      <p className="sh-eye">{eyebrow}</p>
      <h2 id={id} className="sh-h"><span className="sh-l1">{l1}</span><span className="sh-l2">{l2}</span></h2>
    </>
  );
}

export default function Home() {
  return (
    <div className="dx" style={{ width: "100%", minHeight: "100vh" }}>
      <Hero />
      <Marquee />
      <Compare />
      <ServicesDevice />
      <FeaturedFolder />

      {/* Video + design portfolio */}
      <section id="portfolio" aria-labelledby="pf-h" style={{ paddingTop: 140 }}>
        <div className="wrap sh" style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 36 }}>
          <div><Heading eyebrow="VIDEO PROJECTS" l1="FEATURED" l2="VIDEOS" id="pf-h" /></div>
        </div>
        <LensCarousel />
        <div className="wrap">
          <div className="sh" style={{ margin: "120px 0 16px" }}>
            <Heading eyebrow="GRAPHIC DESIGN" l1="DESIGN" l2="WORKS" />
          </div>
          <Coverflow />
          <div style={{ display: "flex", justifyContent: "center", marginTop: 32 }}>
            <a className="btn btn-g" href={LINKS.behance} target="_blank" rel="noopener">View all designs on Behance <ArrowUpRight /></a>
          </div>
        </div>
      </section>

      {/* Latest client work */}
      <section className="wrap" aria-labelledby="recent-h" style={{ paddingTop: 140 }}>
        <p className="sh-eye">LATEST CLIENT WORK</p>
        <h2 id="recent-h" className="sh-h" style={{ marginBottom: 40 }}><span className="sh-l1">FRESH OFF</span><span className="sh-l2">THE TIMELINE</span></h2>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}>
          {RECENT.map((r) => (
            <a key={r.client} className="row" href="#work">
              <span className="hide-s" style={{ color: "#9A9294", fontSize: 15 }}>{r.year}</span>
              <span style={{ fontSize: 20, fontWeight: 500 }}>{r.client}</span>
              <span className="hide-s" style={{ color: "#B5AEAF", fontSize: 16 }}>{r.what}</span>
              <span className="hide-s" style={{ color: "#9A9294", fontSize: 15, fontStyle: "italic" }}>{r.kind}</span>
              <span style={{ width: 44, height: 44, borderRadius: 999, border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}><ArrowUpRight /></span>
            </a>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="wrap" aria-labelledby="exp-h" style={{ paddingTop: 140 }}>
        <div className="sh" style={{ marginBottom: 56 }}>
          <Heading eyebrow="EXPERIENCE" l1="EXPERIENCE" l2="YOU CAN SEE" id="exp-h" />
        </div>
        <div className="stats">
          {STATS.map((s) => (
            <div key={s.label} style={{ paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.16)" }}>
              <p className="stat-n" style={{ margin: 0, fontSize: 64, fontWeight: 700, lineHeight: 1 }}>
                {s.n}{s.plus && <span style={{ color: "#FF6D29" }}>+</span>}
              </p>
              <p style={{ margin: "12px 0 0", fontSize: 15, color: "#B5AEAF" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <Pricing />
      <Lanyard />

      {/* Call to action */}
      <section id="contact" className="wrap" aria-labelledby="cta-h" style={{ paddingTop: 160, textAlign: "center" }}>
        <Heading eyebrow="GET IN TOUCH" l1="LET’S MAKE SOMETHING" l2="WORTH WATCHING" id="cta-h" />
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 36 }}>
          <a className="btn btn-o" href={LINKS.email}>Book a call <span className="dot"><ArrowUpRight /></span></a>
          <a className="btn btn-g" href={LINKS.whatsapp}>{LINKS.whatsappLabel}</a>
        </div>
      </section>

      {/* Client feedback */}
      <section id="reviews" className="wrap" aria-labelledby="rv-h" style={{ paddingTop: 160 }}>
        <div className="rv-head">
          <span className="rv-badge">CLIENT FEEDBACK</span>
          <h2 id="rv-h" className="sh-h"><span className="sh-l1">WHAT OUR</span><span className="sh-l2">CLIENTS SAY</span></h2>
          <p className="rv-sub">Brands we have made reels, films and posters for, in their own words.</p>
        </div>
        <div className="rv-grid">
          {REVIEWS.map((r) => (
            <article key={r.name} className="rv-card">
              <div className="rv-top">
                <span className="rv-av">{r.av}</span>
                <div className="rv-who">
                  <span className="rv-dep">{r.dep}</span>
                  <span className="rv-name">{r.name}</span>
                  <span className="rv-role">{r.role}</span>
                </div>
              </div>
              <p className="rv-text">{r.text}</p>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

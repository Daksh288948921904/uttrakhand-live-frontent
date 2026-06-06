import { useState, useRef } from 'react';
import { Icon, VideoFrame, Portrait, T } from '../ui.jsx';

export function AcrossState({ lang, onNav, data }) {
  const { regions, desks } = data;
  const [reg, setReg] = useState("Garhwal");
  const list = regions[reg];
  const lead = list.find(x => x.lead) || list[0];
  const rest = list.filter(x => x !== lead);

  return (
    <section className="sec" id="across" style={{ borderTop: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="kicker" style={{ marginBottom: 14 }}>{T("Section 02 · The state desk", "खंड ०२ · राज्य डेस्क", lang)}</div>
            <h2 className="display">{T("Across Uttarakhand", "उत्तराखंड भर से", lang)}</h2>
            <p style={{ color: "var(--ink-soft)", fontSize: 16, marginTop: 12, maxWidth: "52ch" }}>
              {T("Two regions, thirteen districts, one newsroom — what the hills are talking about today.", "दो मंडल, तेरह ज़िले, एक न्यूज़रूम — आज पहाड़ किस बारे में बात कर रहा है।", lang)}
            </p>
          </div>
          <div style={{ display: "flex", border: "1px solid var(--line-2)", borderRadius: 100, overflow: "hidden", flex: "0 0 auto" }}>
            {["Garhwal", "Kumaon"].map(r => (
              <button key={r} onClick={() => setReg(r)} className={lang === "hi" ? "hindi" : ""} style={{
                padding: "10px 20px", fontSize: 14, fontWeight: 700, fontFamily: "var(--sans)",
                background: reg === r ? "var(--ink)" : "transparent", color: reg === r ? "var(--snow)" : "var(--ink-soft)", transition: "background .15s"
              }}>{r === "Garhwal" ? T("Garhwal", "गढ़वाल", lang) : T("Kumaon", "कुमाऊँ", lang)}</button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1.1fr 1fr", gap: 30 }} className="across-grid reveal">
          <article className="lift card" onClick={() => onNav("coverage")} style={{ overflow: "hidden", cursor: "pointer" }}>
            <VideoFrame label={lead.thumb || "photo placeholder"} still lang={lang} ratio="16/10" glow />
            <div style={{ padding: "20px 22px 22px" }}>
              <div style={{ display: "flex", gap: 9, alignItems: "center", marginBottom: 10 }}>
                <span className="cat">{reg === "Garhwal" ? T("Garhwal", "गढ़वाल", lang) : T("Kumaon", "कुमाऊँ", lang)}</span>
                <span style={{ width: 3, height: 3, borderRadius: "50%", background: "var(--line-2)" }}></span>
                <span className="mono" style={{ fontSize: 10.5, color: "var(--ink-faint)" }}>
                  <Icon name="pin" size={11} style={{ verticalAlign: "-1px" }} /> {lead.geo} · {lead.time}
                </span>
              </div>
              <h3 className="display" style={{ fontSize: "clamp(22px,2.3vw,30px)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-.02em", textWrap: "balance" }}>{lead.title}</h3>
            </div>
          </article>

          <div className="card" style={{ padding: "6px 22px" }}>
            {rest.map((it, i) => (
              <a key={i} onClick={() => onNav("coverage")} className="hl-row" style={{ display: "block", padding: "16px 0", borderTop: i ? "1px solid var(--line)" : "none" }}>
                <div style={{ display: "flex", gap: 10, alignItems: "baseline" }}>
                  <span className="display" style={{ fontSize: 15, fontWeight: 800, color: "var(--glow-deep)", flex: "0 0 auto", width: 22 }}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <div className="hl-title" style={{ fontSize: 15.5, fontWeight: 600, lineHeight: 1.25, letterSpacing: "-.01em", transition: "color .15s" }}>{it.title}</div>
                    <div className="mono" style={{ fontSize: 10.5, color: "var(--ink-faint)", marginTop: 5 }}>{it.geo} · {it.time}</div>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {desks.map((d, i) => (
              <div key={i} className="card" style={{ padding: "14px 16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, paddingBottom: 9, borderBottom: "2px solid var(--ink)" }}>
                  <Icon name={d.icon} size={15} style={{ color: "var(--glow-deep)" }} />
                  <span className={"mono " + (lang === "hi" ? "hindi" : "")} style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}>
                    {lang === "hi" ? d.name.hi : d.name.en}
                  </span>
                </div>
                {d.items.map((t, j) => (
                  <a key={j} onClick={() => onNav("coverage")} className="hl-row" style={{ display: "flex", gap: 8, padding: "6px 0" }}>
                    <span style={{ color: "var(--glow)", flex: "0 0 auto", marginTop: 6, width: 4, height: 4, borderRadius: "50%", background: "var(--glow)" }}></span>
                    <span className="hl-title" style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.3, transition: "color .15s" }}>{t}</span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Opinion({ lang, onNav, data }) {
  const op = data.opinion;
  const featured = op[0];
  const secondary = op.slice(1);
  return (
    <section className="sec" id="opinion" style={{ background: "var(--ink)", color: "oklch(0.9 0.015 75)", position: "relative", overflow: "hidden", borderTop: "1px solid oklch(1 0 0 / .08)", padding: "32px 0" }}>
      <div className="topo" style={{ position: "absolute", inset: 0, opacity: .35, pointerEvents: "none" }}></div>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(60% 70% at 0% 50%, oklch(0.70 0.155 47 / .10), transparent 60%)", pointerEvents: "none" }}></div>
      <div className="wrap" style={{ position: "relative" }}>
        <div className="sec-head reveal" style={{ borderBottom: "1px solid oklch(1 0 0 / .12)", paddingBottom: 16, marginBottom: 24 }}>
          <div>
            <div className="kicker" style={{ marginBottom: 8, color: "var(--glow-dim)" }}>{T("Section 03 · The op-ed page", "खंड ०३ · संपादकीय पृष्ठ", lang)}</div>
            <h2 className="display" style={{ color: "#fff", fontSize: "clamp(22px, 2.5vw, 32px)" }}>{T("Opinion & editorial", "विचार व संपादकीय", lang)}</h2>
          </div>
          <a className="alink" onClick={() => onNav("opinion")} style={{ paddingBottom: 8, color: "var(--glow-dim)" }}>
            {T("All columns", "सभी स्तंभ", lang)}<Icon name="arrow" size={14} />
          </a>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 36, alignItems: "start" }} className="op-grid reveal">
          {/* Featured editorial */}
          <article onClick={() => onNav("opinion")} style={{ cursor: "pointer" }}>
            <div className="mono" style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: ".2em", color: "var(--glow)", marginBottom: 14, display: "inline-flex", alignItems: "center", gap: 7 }}>
              <span style={{ width: 18, height: 1, background: "var(--glow)", display: "inline-block" }}></span>
              {lang === "hi" ? featured.kind.hi : featured.kind.en}
            </div>
            <div style={{ position: "relative" }}>
              <span style={{ fontFamily: "Georgia, serif", fontSize: 90, lineHeight: .7, color: "oklch(0.70 0.155 47 / .18)", position: "absolute", top: -6, left: -6, pointerEvents: "none", userSelect: "none" }}>"</span>
              <h3 className="serif" style={{ fontSize: "clamp(18px, 1.9vw, 26px)", fontWeight: 400, lineHeight: 1.25, color: "#fff", fontStyle: "italic", position: "relative", paddingLeft: 2 }}>
                {featured.title}
              </h3>
            </div>
            <div style={{ width: 36, height: 2, background: "var(--glow)", margin: "16px 0" }}></div>
            <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
              <Portrait label={featured.portrait} size={38} />
              <div style={{ lineHeight: 1.3 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{featured.author}</div>
                <div className="mono" style={{ fontSize: 10, color: "oklch(0.62 0.02 75)", marginTop: 2 }}>
                  {lang === "hi" ? featured.role.hi : featured.role.en}
                </div>
              </div>
              <span className="mono" style={{ marginLeft: "auto", fontSize: 10.5, color: "var(--glow-dim)", display: "inline-flex", alignItems: "center", gap: 5 }}>
                {T("Read", "पढ़ें", lang)} <Icon name="arrow" size={11} />
              </span>
            </div>
          </article>

          {/* Secondary opinions */}
          <div style={{ display: "flex", flexDirection: "column", borderLeft: "1px solid oklch(1 0 0 / .12)" }}>
            {secondary.map((o, i) => (
              <article key={i} onClick={() => onNav("opinion")} className="op-cell" style={{
                cursor: "pointer",
                padding: "16px 22px",
                borderBottom: i < secondary.length - 1 ? "1px solid oklch(1 0 0 / .1)" : "none",
              }}>
                <div className="mono" style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: ".2em", color: "var(--glow)", marginBottom: 10, display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 12, height: 1, background: "var(--glow)", display: "inline-block" }}></span>
                  {lang === "hi" ? o.kind.hi : o.kind.en}
                </div>
                <h3 className="serif op-quote" style={{ fontSize: "clamp(14px, 1.3vw, 17px)", fontWeight: 400, lineHeight: 1.3, color: "oklch(0.93 0.01 75)", fontStyle: "italic", transition: "color .15s" }}>
                  "{o.title}"
                </h3>
                <div style={{ display: "flex", alignItems: "center", gap: 9, marginTop: 12 }}>
                  <Portrait label={o.portrait} size={30} />
                  <div style={{ lineHeight: 1.3 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#fff" }}>{o.author}</div>
                    <div className="mono" style={{ fontSize: 9.5, color: "oklch(0.58 0.02 75)", marginTop: 1 }}>
                      {lang === "hi" ? o.role.hi : o.role.en}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Watch({ lang, onNav, data }) {
  const g = data.gallery;
  const ref = useRef(null);
  const scroll = d => ref.current && ref.current.scrollBy({ left: d * 360, behavior: "smooth" });
  return (
    <section className="sec" id="watch" style={{ background: "var(--twi)", color: "#fff", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(60% 80% at 90% 0%, oklch(0.70 0.155 47 / .14), transparent 60%)" }}></div>
      <div className="topo" style={{ position: "absolute", inset: 0, opacity: .5 }}></div>
      <div className="wrap" style={{ position: "relative" }}>
        <div className="sec-head reveal">
          <div>
            <div className="kicker" style={{ marginBottom: 14, color: "var(--glow-dim)" }}>{T("Section 04 · Visual desk", "खंड ०४ · दृश्य डेस्क", lang)}</div>
            <h2 className="display" style={{ color: "#fff" }}>{T("Watch & in pictures", "देखें व तस्वीरों में", lang)}</h2>
          </div>
          <div style={{ display: "flex", gap: 9, paddingBottom: 6 }}>
            <button className="btn btn-onlight-ghost btn-sm" onClick={() => scroll(-1)} style={{ padding: 10 }} aria-label="prev"><Icon name="chevL" size={18} /></button>
            <button className="btn btn-onlight-ghost btn-sm" onClick={() => scroll(1)} style={{ padding: 10 }} aria-label="next"><Icon name="chev" size={18} /></button>
          </div>
        </div>
        <div className="hrail noscroll reveal" ref={ref}>
          {g.map((it, i) => (
            <article key={i} onClick={() => onNav("watch")} className="lift" style={{ width: i === 0 ? 460 : 320, borderRadius: "var(--r-lg)", overflow: "hidden", cursor: "pointer", border: "1px solid oklch(1 0 0 / .12)" }}>
              <div style={{ position: "relative" }}>
                <VideoFrame label={it.thumb} still={it.type === "photo"} dur={it.dur} lang={lang} ratio={i === 0 ? "16/10" : "4/3"} glow />
                <span className="chip chip-dark" style={{ position: "absolute", top: 12, left: 12, zIndex: 4 }}>
                  <Icon name={it.type === "photo" ? "camera" : "play"} size={11} />
                  {it.type === "photo" ? it.count : (T("WATCH", "देखें", lang) + " · " + it.dur)}
                </span>
              </div>
              <div style={{ padding: "16px 18px", background: "oklch(1 0 0 / .04)" }}>
                <div className="cat" style={{ color: "var(--glow-dim)", marginBottom: 7 }}>{it.geo}</div>
                <h3 className="display" style={{ fontSize: i === 0 ? 22 : 17, fontWeight: 700, lineHeight: 1.15, color: "#fff", letterSpacing: "-.02em" }}>{it.title}</h3>
              </div>
            </article>
          ))}
          <div style={{ flex: "0 0 8px" }}></div>
        </div>
      </div>
    </section>
  );
}

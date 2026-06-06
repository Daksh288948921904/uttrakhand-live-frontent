import { useState } from 'react';
import { Icon, VideoFrame, StatusChip, Byline, CAT_ICON, T } from '../ui.jsx';

function StoryCard({ s, lang, onNav, size = "md" }) {
  const big = size === "lg";
  return (
    <article className="lift card" onClick={() => onNav("coverage")} style={{ overflow: "hidden", display: "flex", flexDirection: "column", cursor: "pointer", height: "100%" }}>
      <div style={{ position: "relative" }}>
        <VideoFrame label={s.thumb} dur={s.type === "video" ? s.dur : undefined} still={s.type === "report"} lang={lang} ratio={big ? "16/9" : "16/10"} glow={big} />
        <div style={{ position: "absolute", top: 12, left: 12, zIndex: 4 }}><StatusChip status={s.status} lang={lang} dark /></div>
      </div>
      <div style={{ padding: big ? "20px 22px 22px" : "15px 16px 17px", display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 10 }}>
          <span className="cat" style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
            <Icon name={CAT_ICON[s.cat] || "doc"} size={12} />{s.cat}
          </span>
          <span style={{ width: 3, height: 3, borderRadius: "50%", background: "var(--line-2)" }}></span>
          <span className="mono" style={{ fontSize: 10.5, color: "var(--ink-faint)", display: "inline-flex", gap: 5, alignItems: "center" }}>
            <Icon name="pin" size={11} />{s.geo}
          </span>
        </div>
        <h3 className="display" style={{ fontSize: big ? "clamp(24px, 2.6vw, 34px)" : 18.5, fontWeight: 700, lineHeight: 1.08, letterSpacing: "-.02em", textWrap: "balance" }}>{s.title}</h3>
        {big && <p style={{ marginTop: 12, color: "var(--ink-soft)", fontSize: 15.5, lineHeight: 1.5, maxWidth: "54ch" }}>
          {T("Full field report with the department's logged response — and what we're still waiting on.", "विभाग की दर्ज प्रतिक्रिया सहित पूरी रिपोर्ट — और हम अभी किसका इंतज़ार कर रहे हैं।", lang)}
        </p>}
        <div style={{ marginTop: "auto", paddingTop: 14, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <Byline reporter={s.reporter} time={s.time} lang={lang} />
          <span className="mono" style={{ fontSize: 11, color: "var(--ink-faint)", display: "inline-flex", gap: 6, alignItems: "center", flex: "0 0 auto" }}>
            <Icon name="eye" size={13} />{(s.views / 1000).toFixed(1)}k
          </span>
        </div>
      </div>
    </article>
  );
}

function MostWatched({ lang, onNav, news }) {
  const all = [news.lead, ...news.top, ...news.coverage]
    .slice().sort((a, b) => b.views - a.views).slice(0, 5);
  return (
    <div className="card reveal" style={{ background: "var(--ink)", color: "oklch(0.9 0.015 75)", padding: "18px 24px", position: "relative", overflow: "hidden", marginBottom: 26 }}>
      <div className="topo" style={{ position: "absolute", inset: 0, opacity: .4 }}></div>
      <div style={{ position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 16 }}>
          <Icon name="flame" size={16} style={{ color: "var(--glow)" }} />
          <span className="display" style={{ fontSize: 16, fontWeight: 700, color: "#fff", letterSpacing: "-.02em" }}>
            {lang === "hi" ? "सर्वाधिक देखा" : "Most watched"}
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 0 }}>
          {all.map((s, i) => (
            <button key={i} onClick={() => onNav("coverage")} style={{ display: "flex", flexDirection: "column", gap: 8, padding: "12px 16px", borderLeft: i ? "1px solid oklch(1 0 0 / .1)" : "none", textAlign: "left", width: "100%" }} className="mw-row">
              <span className="display" style={{ fontSize: 26, fontWeight: 800, color: "oklch(0.4 0.04 264)", lineHeight: .8 }}>{i + 1}</span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 5 }}>
                  <span className="cat" style={{ color: "var(--glow-dim)", fontSize: 9.5 }}>{s.cat}</span>
                  {s.type === "video" && <span className="mono" style={{ fontSize: 9, color: "oklch(0.6 0.02 75)", display: "inline-flex", gap: 3, alignItems: "center" }}><Icon name="play" size={8} />{s.dur}</span>}
                </span>
                <span className="mw-title" style={{ display: "block", fontSize: 13, fontWeight: 600, color: "oklch(0.92 0.01 75)", lineHeight: 1.3, transition: "color .15s" }}>{s.title}</span>
                <span className="mono" style={{ fontSize: 10, color: "oklch(0.58 0.02 75)", marginTop: 6, display: "inline-flex", gap: 5, alignItems: "center" }}>
                  <Icon name="eye" size={10} />{s.views.toLocaleString("en-IN")}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Coverage({ lang, onRaise, onNav, data }) {
  const n = data.news;
  const feature = n.top[0];
  const secondary = n.top.slice(1);
  const grid = n.coverage;
  const cats = ["All", ...Array.from(new Set([...n.top, ...n.coverage].map(s => s.cat)))].slice(0, 8);
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? grid : grid.filter(s => s.cat === cat);

  return (
    <section className="sec" id="coverage">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="kicker" style={{ marginBottom: 14 }}>{T("Section 01 · Newsroom", "खंड ०१ · न्यूज़रूम", lang)}</div>
            <h2 className="display">{lang === "hi" ? "ताज़ा कवरेज" : "Latest coverage"}</h2>
            <p style={{ color: "var(--ink-soft)", fontSize: 16, marginTop: 12, maxWidth: "52ch" }}>
              {T("Filed from the field across all thirteen districts.", "तेरह ज़िलों से ज़मीनी रिपोर्टिंग।", lang)}
            </p>
          </div>
          <a className="alink" onClick={() => onNav("coverage")} style={{ paddingBottom: 8 }}>
            {T("All stories", "सभी ख़बरें", lang)}<Icon name="arrow" size={14} />
          </a>
        </div>
        <div className="rule-ink" style={{ marginBottom: 32 }}></div>

        <MostWatched lang={lang} onNav={onNav} news={n} />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 26, marginBottom: 26 }} className="cov-top reveal">
          <div style={{ minWidth: 0 }}><StoryCard s={feature} lang={lang} onNav={onNav} /></div>
          {secondary.map((s, i) => <div key={i} style={{ minWidth: 0 }}><StoryCard s={s} lang={lang} onNav={onNav} /></div>)}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "40px 0 26px", flexWrap: "wrap", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", padding: "16px 0" }} className="reveal">
          <span className="mono" style={{ fontSize: 11, letterSpacing: ".1em", color: "var(--ink-faint)", textTransform: "uppercase", marginRight: 4 }}>{T("Filter", "छाँटें", lang)}</span>
          {cats.map(c => {
            const on = cat === c;
            return <button key={c} onClick={() => setCat(c)} style={{
              padding: "7px 14px", borderRadius: 100, fontSize: 13, fontWeight: 600,
              border: "1px solid " + (on ? "var(--ink)" : "var(--line-2)"),
              background: on ? "var(--ink)" : "transparent", color: on ? "var(--snow)" : "var(--ink-soft)",
              fontFamily: "var(--sans)"
            }}>{c}</button>;
          })}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 26 }} className="cov-grid">
          {shown.slice(0, 6).map((s, i) => <div key={i} className="reveal" style={{ transitionDelay: (i % 3 * 60) + "ms" }}><StoryCard s={s} lang={lang} onNav={onNav} /></div>)}
        </div>
        {shown.length === 0 && <p style={{ textAlign: "center", color: "var(--ink-faint)", padding: 40 }}>
          {T("No stories in this category yet.", "इस श्रेणी में अभी कोई ख़बर नहीं।", lang)}
        </p>}
      </div>
    </section>
  );
}

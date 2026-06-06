import { useState, useRef } from 'react';
import { Icon, Count, Spark, StatusChip, T } from '../ui.jsx';

const STAGE_LABELS = {
  en: ["Filed", "Verified", "Aired", "Dept contacted", "Response", "Closed"],
  hi: ["दर्ज", "सत्यापित", "प्रसारित", "विभाग संपर्क", "प्रतिक्रिया", "बंद"],
};

function Stepper({ stage, lang }) {
  const labels = STAGE_LABELS[lang] || STAGE_LABELS.en;
  return (
    <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
      {labels.map((s, i) => {
        const done = i < stage, cur = i === stage;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", flex: i < labels.length - 1 ? "1 1 auto" : "0 0 auto" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7, flex: "0 0 auto" }}>
              <span style={{ width: 13, height: 13, borderRadius: "50%",
                background: done ? "var(--ink)" : cur ? "var(--glow)" : "var(--snow-sunk)",
                border: cur || done ? "none" : "1.5px solid var(--line-2)",
                boxShadow: cur ? "0 0 0 4px var(--glow-soft)" : "none" }}></span>
            </div>
            {i < labels.length - 1 && <div style={{ flex: 1, height: 2, background: done ? "var(--ink)" : "var(--line)", minWidth: 8 }}></div>}
          </div>
        );
      })}
    </div>
  );
}

function CaseRow({ c, lang }) {
  const labels = STAGE_LABELS[lang] || STAGE_LABELS.en;
  return (
    <div className="lift card" style={{ padding: "18px 22px", display: "grid", gridTemplateColumns: "1.5fr 2fr 0.7fr", gap: 26, alignItems: "center" }}>
      <div style={{ minWidth: 0 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 7, flexWrap: "wrap" }}>
          <span className="mono" style={{ fontSize: 11, color: "var(--glow-deep)", fontWeight: 700 }}>{c.id}</span>
          <StatusChip status={c.status} lang={lang} />
        </div>
        <div className="display" style={{ fontWeight: 700, fontSize: 17, lineHeight: 1.15, letterSpacing: "-.015em" }}>{c.title}</div>
        <div style={{ fontSize: 12, color: "var(--ink-faint)", marginTop: 6, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <span className="chip chip-geo" style={{ fontSize: 9.5 }}><Icon name="pin" size={10} />{c.geo}</span>
          <span className="mono">{c.dept}</span>
        </div>
      </div>
      <div>
        <Stepper stage={c.stage} lang={lang} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 9 }}>
          <span className="mono" style={{ fontSize: 10.5, color: "var(--ink)", fontWeight: 600 }}>{labels[Math.min(c.stage, labels.length - 1)]}</span>
          <span className="mono" style={{ fontSize: 10.5, color: "var(--ink-faint)" }}>{T("updated", "अपडेट", lang)} {c.updated}</span>
        </div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div className="display" style={{ fontWeight: 800, fontSize: 26, letterSpacing: "-.03em" }}>{c.raised}</div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-faint)", textTransform: "uppercase", letterSpacing: ".06em" }}>{T("backing", "समर्थन", lang)}</div>
      </div>
    </div>
  );
}

export function Pulse({ lang, data }) {
  const p = data.pulse;
  const stats = [
    { v: p.openCases, label: T("open cases", "खुले मामले", lang), sub: T("citizens are waiting", "नागरिक इंतज़ार में", lang), spark: true },
    { v: p.resolvedWeek, label: T("closed this week", "इस सप्ताह बंद", lang), sub: T("on our follow-up", "हमारे फॉलो-अप से", lang), accent: "ok" },
    { v: p.citizensActive, label: T("citizens active", "सक्रिय नागरिक", lang), sub: T("raising & backing issues", "मुद्दे उठाते-समर्थन करते", lang), fmt: (n) => (n / 1000).toFixed(1) + "k" },
    { v: p.avgDays, label: T("avg days to close", "औसत दिन", lang), sub: T("down from 26 in May", "मई के २६ से कम", lang), accent: "glow", suffix: "d" },
  ];
  return (
    <section style={{ background: "var(--twi)", color: "#fff", position: "relative", overflow: "hidden" }} id="pulse">
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(60% 100% at 50% 0%, oklch(0.70 0.155 47 / .14), transparent 60%)" }}></div>
      <div className="topo" style={{ position: "absolute", inset: 0, opacity: .5 }}></div>
      <div className="wrap" style={{ position: "relative", padding: "44px 32px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 28, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span className="pulse-dot" style={{ width: 9, height: 9, borderRadius: "50%", background: "var(--glow)", display: "block", color: "var(--glow)" }}></span>
            <span className="display" style={{ fontSize: "clamp(20px,2.4vw,30px)", fontWeight: 700, letterSpacing: "-.02em" }}>
              {lang === "hi" ? "राज्य, इसी वक़्त" : "The state, right now"}
            </span>
          </div>
          <span className="mono" style={{ fontSize: 11, color: "oklch(0.66 0.02 75)", letterSpacing: ".06em" }}>
            {T("live · auto-updated every 60s", "लाइव · हर ६० सेकंड अपडेट", lang)}
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0 }} className="pulse-grid">
          {stats.map((s, i) => (
            <div key={i} style={{ padding: "6px 28px", borderLeft: i ? "1px solid oklch(1 0 0 / .12)" : "none" }} className="pulse-cell">
              <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                <Count to={s.v} format={s.fmt || ((n) => n.toLocaleString("en-IN"))} className="display" style={{ fontSize: "clamp(40px, 5.5vw, 76px)", fontWeight: 800, letterSpacing: "-.04em", lineHeight: .85, color: s.accent === "glow" ? "var(--glow)" : s.accent === "ok" ? "oklch(0.72 0.13 158)" : "#fff" }} />
                {s.suffix && <span className="display" style={{ fontSize: 28, fontWeight: 700, color: "oklch(0.7 0.02 75)" }}>{s.suffix}</span>}
                {s.spark && <span style={{ marginLeft: "auto", alignSelf: "flex-end" }}><Spark data={p.sparkline} w={84} h={30} /></span>}
              </div>
              <div style={{ marginTop: 14 }}>
                <div className="mono" style={{ fontSize: 12, fontWeight: 600, letterSpacing: ".04em", color: "oklch(0.9 0.01 75)", textTransform: "uppercase" }}>{s.label}</div>
                <div style={{ fontSize: 12.5, color: "oklch(0.62 0.02 75)", marginTop: 3 }}>{s.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Accountability({ lang, cases, onRaise, onNav, data }) {
  const filters = [["all", T("All", "सभी", lang)], ["escalated", T("Escalated", "तीव्र", lang)], ["pending", T("Pending", "लंबित", lang)], ["resolved", T("Resolved", "सुलझे", lang)]];
  const [f, setF] = useState("all");
  const shown = cases.filter(c => f === "all" || c.status === f);
  const p = data.pulse;
  const resolved = data.resolved;
  const stats = [
    { v: p.openCases, label: T("open across the state", "राज्य भर में खुले", lang) },
    { v: p.resolvedWeek, label: T("closed this week", "इस सप्ताह बंद", lang), accent: "ok" },
    { v: p.avgDays, label: T("avg days to close", "औसत दिन", lang), suffix: "d", accent: "glow" },
  ];
  return (
    <section className="sec" id="follow" style={{ background: "var(--glow)", color: "oklch(0.22 0.05 50)", position: "relative", overflow: "hidden" }}>
      <div className="topo" style={{ position: "absolute", inset: 0, opacity: .2, color: "oklch(0.3 0.08 50)", pointerEvents: "none" }}></div>
      <div className="wrap" style={{ position: "relative" }}>
        <div className="sec-head reveal">
          <div>
            <div className="kicker" style={{ marginBottom: 14, color: "oklch(0.35 0.07 50)" }}>{T("Section 06 · The accountability desk", "खंड ०६ · जवाबदेही डेस्क", lang)}</div>
            <h2 className="display" style={{ maxWidth: "16ch", color: "oklch(0.18 0.05 50)" }}>{lang === "hi" ? "हम ख़बर का पीछा करते हैं" : "We follow the story"}</h2>
            <p style={{ color: "oklch(0.32 0.06 50)", fontSize: 16, marginTop: 14, maxWidth: "56ch" }}>
              {T("Reporting is step one. We chase every story to a resolution — on air, on record.", "रिपोर्टिंग पहला कदम है। हम हर ख़बर को समाधान तक ले जाते हैं।", lang)}
            </p>
          </div>
          <a className="alink" onClick={() => onNav("follow")} style={{ paddingBottom: 8, color: "oklch(0.28 0.06 50)" }}>
            {T("Open tracker", "ट्रैकर खोलें", lang)}<Icon name="arrow" size={14} />
          </a>
        </div>

        <div className="reveal" style={{ display: "flex", gap: 0, marginBottom: 26, border: "1px solid var(--line)", borderRadius: "var(--r-lg)", overflow: "hidden", background: "var(--snow)" }}>
          {stats.map((s, i) => (
            <div key={i} style={{ flex: 1, padding: "16px 22px", borderLeft: i ? "1px solid var(--line)" : "none", display: "flex", alignItems: "baseline", gap: 10 }}>
              <span style={{ display: "flex", alignItems: "baseline" }}>
                <Count to={s.v} className="display" style={{ fontSize: "clamp(26px,3vw,40px)", fontWeight: 800, letterSpacing: "-.03em", lineHeight: .9, color: s.accent === "ok" ? "oklch(0.5 0.1 158)" : s.accent === "glow" ? "var(--glow-deep)" : "var(--ink)" }} />
                {s.suffix && <span className="display" style={{ fontSize: 20, fontWeight: 700, color: "var(--ink-faint)" }}>{s.suffix}</span>}
              </span>
              <span className="mono" style={{ fontSize: 11, color: "var(--ink-faint)", lineHeight: 1.3 }}>{s.label}</span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 22, flexWrap: "wrap" }} className="reveal">
          {filters.map(([id, lbl]) => {
            const on = f === id;
            const cnt = id === "all" ? cases.length : cases.filter(c => c.status === id).length;
            return <button key={id} onClick={() => setF(id)} style={{
              padding: "8px 15px", borderRadius: 100, fontSize: 13, fontWeight: 600, fontFamily: "var(--sans)",
              border: "1px solid " + (on ? "var(--ink)" : "var(--line-2)"), background: on ? "var(--ink)" : "var(--snow)",
              color: on ? "var(--snow)" : "var(--ink-soft)", display: "inline-flex", gap: 8, alignItems: "center"
            }}>{lbl}<span className="mono" style={{ fontSize: 11, opacity: .7 }}>{cnt}</span></button>;
          })}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }} className="reveal">
          {shown.map(c => <CaseRow key={c.id} c={c} lang={lang} />)}
        </div>

        <div className="reveal" style={{ marginTop: 34 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 14 }}>
            <Icon name="check" size={16} style={{ color: "var(--ok)" }} />
            <span className="mono" style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--ink)" }}>
              {T("Closed on our watch", "हमारी नज़र में सुलझे", lang)}
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }} className="won-grid">
            {resolved.slice(0, 4).map((r, i) => (
              <article key={i} className="lift card" onClick={() => onNav("wins")} style={{ padding: "15px 16px", cursor: "pointer", display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span className="cat">{r.topic}</span>
                  <span style={{ width: 3, height: 3, borderRadius: "50%", background: "var(--line-2)" }}></span>
                  <span className="mono" style={{ fontSize: 10, color: "var(--ink-faint)" }}>{r.geo}</span>
                </div>
                <h4 className="display" style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.18, letterSpacing: "-.01em" }}>{r.title}</h4>
                <span className="chip chip-res" style={{ alignSelf: "flex-start", marginTop: "auto", fontWeight: 700 }}>
                  <Icon name="clock" size={11} />{T("closed in", "बंद", lang)} {r.days}d
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

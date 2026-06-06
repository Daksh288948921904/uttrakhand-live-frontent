import { useState } from 'react';
import { Icon, VideoFrame, Portrait, T } from '../ui.jsx';

export function AreaBand({ lang, onRaise, onNav, data }) {
  const { districtStats, districtIntel, issues } = data;
  const [sel, setSel] = useState("Dehradun");
  const d = districtIntel[sel];
  const dstat = districtStats.find(s => s.name === sel);
  const localIssue = issues.find(i => i.geo === sel) || issues[0];

  return (
    <section className="sec" id="area2" style={{ background: "var(--glow)", color: "oklch(0.22 0.05 50)", position: "relative", overflow: "hidden" }}>
      <div className="topo" style={{ position: "absolute", inset: 0, opacity: .2, color: "oklch(0.3 0.08 50)", pointerEvents: "none" }}></div>
      <div className="wrap" style={{ position: "relative" }}>
        <div className="sec-head reveal">
          <div>
            <div className="kicker" style={{ marginBottom: 14, color: "oklch(0.35 0.07 50)" }}>{T("Section 07 · Hyperlocal", "खंड ०७ · स्थानीय", lang)}</div>
            <h2 className="display" style={{ color: "oklch(0.18 0.05 50)" }}>{T("Your area, in focus", "आपका क्षेत्र, फ़ोकस में", lang)}</h2>
            <p style={{ color: "oklch(0.32 0.06 50)", fontSize: 16, marginTop: 12, maxWidth: "52ch" }}>
              {T("Every story tagged by district. Pick yours to see what's open, what's hot, and who's responsible.", "हर ख़बर ज़िले अनुसार। अपना ज़िला चुनें — क्या खुला है, क्या गरम है, ज़िम्मेदार कौन।", lang)}
            </p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1.4fr", gap: 30 }} className="area-grid reveal">
          <div className="card" style={{ overflow: "hidden" }}>
            <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--line)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="mono" style={{ fontSize: 11, letterSpacing: ".1em", color: "var(--ink-soft)", textTransform: "uppercase" }}>
                {T("Open issues by district", "ज़िलेवार खुले मुद्दे", lang)}
              </span>
              <span className="mono" style={{ fontSize: 10.5, color: "var(--ink-faint)" }}>{T("7-day trend", "७-दिन रुझान", lang)}</span>
            </div>
            <div style={{ maxHeight: 440, overflowY: "auto" }} className="noscroll">
              {districtStats.map((s, i) => {
                const on = sel === s.name;
                return (
                  <button key={s.name} onClick={() => setSel(s.name)} style={{
                    display: "grid", gridTemplateColumns: "auto 1fr auto auto", gap: 13, alignItems: "center", width: "100%",
                    padding: "11px 18px", borderBottom: "1px solid var(--line)", textAlign: "left",
                    background: on ? "var(--glow-soft)" : "transparent", transition: "background .14s"
                  }} className="dist-row">
                    <span className="mono" style={{ fontSize: 11, color: "var(--ink-faint)", width: 18 }}>{String(i + 1).padStart(2, "0")}</span>
                    <span style={{ minWidth: 0 }}>
                      <span style={{ fontSize: 14, fontWeight: on ? 700 : 600, color: "var(--ink)", display: "block" }}>{s.name}</span>
                      <span style={{ display: "block", height: 4, borderRadius: 100, background: "var(--snow-sunk)", marginTop: 5, overflow: "hidden", width: "100%" }}>
                        <span style={{ display: "block", height: "100%", width: (s.intensity * 100) + "%", background: s.intensity > 0.7 ? "var(--live)" : s.intensity > 0.4 ? "var(--glow)" : "var(--pine)", borderRadius: 100 }}></span>
                      </span>
                    </span>
                    <span className="display" style={{ fontSize: 17, fontWeight: 800, color: "var(--ink)", letterSpacing: "-.02em" }}>{s.open}</span>
                    <span className="mono" style={{ fontSize: 11, fontWeight: 600, width: 34, textAlign: "right", color: s.trend > 0 ? "var(--live)" : s.trend < 0 ? "var(--ok)" : "var(--ink-faint)" }}>
                      {s.trend > 0 ? "▲" : s.trend < 0 ? "▼" : "—"}{s.trend !== 0 ? Math.abs(s.trend) : ""}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div className="card" style={{ padding: "22px 24px", background: "var(--ink)", color: "#fff", position: "relative", overflow: "hidden" }}>
              <div className="topo" style={{ position: "absolute", inset: 0, opacity: .5 }}></div>
              <div style={{ position: "relative" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div className="mono" style={{ fontSize: 10.5, letterSpacing: ".12em", color: "var(--glow-dim)", textTransform: "uppercase" }}>{d.region} · {T("HQ", "मुख्यालय", lang)} {d.hq}</div>
                    <h3 className="display" style={{ fontSize: 34, fontWeight: 800, color: "#fff", marginTop: 6, letterSpacing: "-.03em" }}>{sel}</h3>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="display" style={{ fontSize: 40, fontWeight: 800, color: "var(--glow)", lineHeight: .8 }}>{dstat.open}</div>
                    <div className="mono" style={{ fontSize: 10, color: "oklch(0.7 0.02 75)", marginTop: 4 }}>{T("open issues", "खुले मुद्दे", lang)}</div>
                  </div>
                </div>
                <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
                  <div className="mono" style={{ fontSize: 10, letterSpacing: ".1em", color: "oklch(0.66 0.02 75)" }}>{T("WHAT PEOPLE ARE REPORTING", "लोग क्या दर्ज कर रहे", lang)}</div>
                  {d.mix.map(([topic, pct], i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ flex: "0 0 130px", fontSize: 12.5, color: "oklch(0.86 0.02 75)" }}>{topic}</span>
                      <span style={{ flex: 1, height: 6, background: "oklch(1 0 0 / .1)", borderRadius: 100, overflow: "hidden" }}>
                        <span style={{ display: "block", height: "100%", width: pct + "%", background: i === 0 ? "var(--glow)" : "oklch(0.5 0.06 264)", borderRadius: 100, transition: "width .5s" }}></span>
                      </span>
                      <span className="mono" style={{ fontSize: 11, color: "#fff", width: 32, textAlign: "right" }}>{pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="lift card" onClick={() => onNav("coverage")} style={{ padding: "16px 20px", display: "flex", gap: 16, alignItems: "center", cursor: "pointer" }}>
              <div style={{ flex: "0 0 96px" }}><VideoFrame label={localIssue.photo} dur="2:14" lang={lang} ratio="4/3" glow={false} /></div>
              <div style={{ flex: 1 }}>
                <div className="cat" style={{ marginBottom: 6 }}>{T("Top in", "शीर्ष", lang)} {sel}</div>
                <div className="display" style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.18, letterSpacing: "-.015em" }}>{d.top}</div>
              </div>
              <Icon name="arrowUR" size={20} style={{ color: "var(--glow-deep)", flex: "0 0 auto" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WelfareExperts({ lang, onNav, data }) {
  const { welfare, experts } = data;
  return (
    <section className="sec" id="welfare" style={{ background: "var(--ink)", borderTop: "1px solid oklch(1 0 0 / .08)", position: "relative", overflow: "hidden" }}>
      <div className="topo" style={{ position: "absolute", inset: 0, opacity: .3, pointerEvents: "none" }}></div>
      <div className="wrap" style={{ position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56 }} className="we-grid">

          {/* Welfare & jobs */}
          <div className="reveal">
            <div className="kicker" style={{ marginBottom: 10, color: "var(--glow-dim)" }}>{T("Section 08 · Service desk", "खंड ०८ · सेवा", lang)}</div>
            <h2 className="display" style={{ fontSize: "clamp(24px,2.8vw,36px)", marginBottom: 6, color: "#fff" }}>{T("Welfare & jobs", "योजना व नौकरी", lang)}</h2>
            <p style={{ color: "oklch(0.72 0.02 75)", fontSize: 14, marginBottom: 24, maxWidth: "42ch" }}>
              {T("Schemes, eligibility, recruitment — and what to do when benefits don't reach you.", "योजनाएँ, पात्रता, भर्ती — और जब लाभ न पहुँचे तो क्या करें।", lang)}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {welfare.map((it, i) => {
                const isScheme = it.kind === "scheme";
                return (
                  <a key={i} onClick={() => onNav("welfare")} className="we-item" style={{
                    display: "flex", gap: 16, padding: "14px 18px", cursor: "pointer", alignItems: "center",
                    background: "oklch(1 0 0 / .04)", borderRadius: "var(--r)", border: "1px solid oklch(1 0 0 / .1)",
                    borderLeft: `3px solid ${isScheme ? "var(--pine)" : "var(--glow)"}`,
                    transition: "background .15s",
                  }}>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span className="mono" style={{ display: "block", fontSize: 9, fontWeight: 700, letterSpacing: ".15em", color: isScheme ? "var(--pine)" : "var(--glow)", marginBottom: 5 }}>
                        {isScheme ? T("SCHEME", "योजना", lang) : T("JOB", "नौकरी", lang)}
                      </span>
                      <span style={{ display: "block", fontSize: 14, fontWeight: 600, lineHeight: 1.3, color: "#fff" }}>{it.title}</span>
                      <span className="mono" style={{ fontSize: 10, color: "oklch(0.6 0.02 75)", marginTop: 4, display: "block" }}>{it.meta}</span>
                    </span>
                    <Icon name="chev" size={15} style={{ color: "oklch(0.5 0.02 75)", flex: "0 0 auto" }} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Ask the expert */}
          <div className="reveal">
            <div className="kicker" style={{ marginBottom: 10, color: "var(--glow-dim)" }}>{T("Section 09 · Guidance", "खंड ०९ · मार्गदर्शन", lang)}</div>
            <h2 className="display" style={{ fontSize: "clamp(24px,2.8vw,36px)", marginBottom: 6, color: "#fff" }}>{T("Ask the expert", "विशेषज्ञ से पूछें", lang)}</h2>
            <p style={{ color: "oklch(0.72 0.02 75)", fontSize: 14, marginBottom: 24, maxWidth: "42ch" }}>
              {T("When the system fails you, here's exactly what to do next.", "जब व्यवस्था चूके, तो आगे क्या करें — साफ़ जवाब।", lang)}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {experts.map((e, i) => (
                <article key={i} onClick={() => onNav("welfare")} className="we-item" style={{
                  padding: "16px 20px", cursor: "pointer",
                  background: "oklch(1 0 0 / .04)", borderRadius: "var(--r)", border: "1px solid oklch(1 0 0 / .1)",
                  borderLeft: "3px solid oklch(0.70 0.155 47 / .5)",
                  transition: "background .15s",
                }}>
                  <p className="serif" style={{ fontSize: "clamp(15px, 1.4vw, 18px)", fontStyle: "italic", lineHeight: 1.3, color: "oklch(0.94 0.01 75)", marginBottom: 14 }}>
                    "{e.topic}"
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                    <Portrait label={e.photo} size={34} />
                    <div>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{e.name}</span>
                      <span className="mono" style={{ fontSize: 9.5, color: "var(--glow-dim)", marginLeft: 8 }}>{e.role}</span>
                    </div>
                    <span className="mono" style={{ marginLeft: "auto", fontSize: 10.5, color: "oklch(0.6 0.02 75)", display: "inline-flex", alignItems: "center", gap: 5 }}>
                      {T("Read", "पढ़ें", lang)} <Icon name="arrow" size={10} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export function Authorities({ lang, data }) {
  const auth = data.authorities;
  const icons = ["globe", "phone", "globe", "water", "power", "alert"];
  return (
    <section className="sec" id="authorities" style={{ background: "var(--twi)", color: "#fff", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(60% 80% at 85% 10%, oklch(0.70 0.155 47 / .12), transparent 60%)" }}></div>
      <div className="topo" style={{ position: "absolute", inset: 0, opacity: .5 }}></div>
      <div className="wrap" style={{ position: "relative" }}>
        <div className="sec-head reveal" style={{ marginBottom: 30 }}>
          <div>
            <div className="kicker" style={{ marginBottom: 14, color: "var(--glow-dim)" }}>{T("Section 10 · Escalation map", "खंड १० · escalation", lang)}</div>
            <h2 className="display" style={{ color: "#fff" }}>{T("Reach the right desk", "सही दफ़्तर तक", lang)}</h2>
            <p style={{ color: "oklch(0.82 0.02 75)", fontSize: 16, marginTop: 12, maxWidth: "52ch" }}>
              {T("Map your problem to the office responsible — and escalate when they stall.", "अपनी समस्या को ज़िम्मेदार दफ़्तर से जोड़ें — और देरी पर आगे बढ़ाएँ।", lang)}
            </p>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }} className="auth-grid reveal">
          {auth.map((a, i) => (
            <a key={i} className="auth-card" style={{ display: "flex", alignItems: "center", gap: 15, padding: "18px 20px", background: "oklch(1 0 0 / .05)", border: "1px solid oklch(1 0 0 / .13)", borderRadius: "var(--r-lg)", cursor: "pointer", transition: "background .15s, border-color .15s" }}>
              <span style={{ flex: "0 0 auto", width: 46, height: 46, borderRadius: 11, background: "oklch(1 0 0 / .08)", display: "grid", placeItems: "center", color: "var(--glow)" }}>
                <Icon name={icons[i]} size={21} />
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15.5, color: "#fff" }}>{a.label}</div>
                <div style={{ fontSize: 12.5, color: "oklch(0.78 0.02 75)", marginTop: 2 }}>{a.sub}</div>
              </div>
              <span className="mono" style={{ fontSize: 11, color: "var(--glow-dim)", whiteSpace: "nowrap", flex: "0 0 auto" }}>{a.n}</span>
            </a>
          ))}
        </div>
        <p className="mono" style={{ fontSize: 11, color: "oklch(0.66 0.02 75)", marginTop: 22, display: "flex", gap: 8, alignItems: "center" }}>
          <Icon name="alert" size={14} style={{ color: "var(--glow-dim)" }} />
          {T("Helpline numbers are illustrative samples for this demo.", "हेल्पलाइन नंबर इस डेमो के लिए केवल उदाहरण हैं।", lang)}
        </p>
      </div>
    </section>
  );
}

import { Icon, T } from '../ui.jsx';

function LiveWire({ lang, ticker }) {
  const tagColor = { BREAKING: "var(--live)", UPDATE: "var(--glow-dim)", RESOLVED: "var(--ok)", ALERT: "var(--warn)", EXAM: "var(--pine-soft)" };
  return (
    <div style={{ background: "var(--ink)", color: "var(--snow)", borderBottom: "1px solid oklch(1 0 0 / .08)" }}>
      <div style={{ display: "flex", alignItems: "stretch", maxWidth: "var(--maxw)", margin: "0 auto" }}>
        <div style={{ flex: "0 0 auto", display: "flex", alignItems: "center", gap: 8, padding: "9px 22px 9px 18px", background: "var(--live)", color: "#fff", fontFamily: "var(--mono)", fontSize: 11, fontWeight: 700, letterSpacing: ".16em", whiteSpace: "nowrap", clipPath: "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)" }}>
          <span className="dot blink" style={{ width: 7, height: 7, borderRadius: "50%", background: "#fff", flex: "0 0 auto" }}></span>
          {lang === "hi" ? "लाइव तार" : "LIVE WIRE"}
        </div>
        <div style={{ overflow: "hidden", flex: 1, position: "relative", display: "flex", alignItems: "center", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 30px, #000 calc(100% - 30px), transparent)", maskImage: "linear-gradient(90deg, transparent, #000 30px, #000 calc(100% - 30px), transparent)" }}>
          <div style={{ display: "inline-flex", gap: 40, whiteSpace: "nowrap", animation: "wire 42s linear infinite", paddingLeft: "100%" }}>
            {ticker.concat(ticker).map((it, i) => (
              <span key={i} style={{ display: "inline-flex", gap: 10, alignItems: "center", fontSize: 13 }}>
                <span className="mono" style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".12em", color: tagColor[it.tag] || "var(--glow-dim)" }}>{it.tag}</span>
                <span style={{ opacity: .9 }}>{it.text}</span>
                <span style={{ opacity: .3 }}>◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Nav({ lang, onNav }) {
  const items = [
    ["home", "Home", "होम"], ["live", "Live TV", "लाइव टीवी"], ["coverage", "Top News", "मुख्य समाचार"],
    ["across", "Across the State", "राज्य भर"], ["opinion", "Opinion", "विचार"], ["watch", "Watch", "देखें"],
    ["follow", "Follow-ups", "फॉलो-अप"], ["area", "Your Area", "आपका क्षेत्र"], ["authorities", "Authorities", "अधिकारी"],
  ];
  return (
    <nav style={{ borderTop: "1px solid var(--line)", background: "var(--snow)", position: "sticky", top: 0, zIndex: 50 }}>
      <div className="wrap" style={{ display: "flex", alignItems: "center", padding: "0 32px", overflowX: "auto" }}>
        <div style={{ display: "flex", alignItems: "center", flex: 1, overflowX: "auto" }} className="noscroll">
          {items.map(([id, en, hi]) => (
            <button key={id} onClick={() => onNav(id)} className={"navlink " + (lang === "hi" ? "hindi" : "")} style={{
              padding: "13px 16px", fontSize: lang === "hi" ? 15 : 13.5, fontWeight: 600, whiteSpace: "nowrap",
              color: id === "live" ? "var(--live)" : "var(--ink)", position: "relative",
              display: "inline-flex", alignItems: "center", gap: 7, letterSpacing: "-.01em"
            }}>
              {id === "live" && <span className="dot blink" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--live)" }}></span>}
              {lang === "hi" ? hi : en}
            </button>
          ))}
        </div>
        <button className="alink" onClick={() => onNav("follow")} style={{ flex: "0 0 auto", paddingLeft: 18 }}>
          {T("Track a case", "मामला ट्रैक करें", lang)}<Icon name="arrow" size={13} />
        </button>
      </div>
    </nav>
  );
}

export default function Masthead({ lang, setLang, onRaise, onNav, viewers, ticker }) {
  const dateEn = "Friday · 6 June 2026";
  const dateHi = "शुक्रवार · 6 जून 2026";
  const hills = [["Mussoorie", "17°"], ["Nainital", "19°"], ["Auli", "11°"], ["Dehradun", "28°"]];
  return (
    <header style={{ background: "var(--snow)", borderBottom: "2px solid var(--ink)" }}>
      <LiveWire lang={lang} ticker={ticker} />
      <div style={{ borderBottom: "1px solid var(--line)" }}>
        <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "7px 32px", fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-soft)", letterSpacing: ".02em" }}>
          <span className={lang === "hi" ? "hindi" : ""} style={{ display: "inline-flex", gap: 12, alignItems: "center" }}>
            <span style={{ fontWeight: 600, color: "var(--ink)" }}>{lang === "hi" ? dateHi : dateEn}</span>
            <span style={{ opacity: .4 }}>|</span>
            <span>{T("Edition № 412", "अंक ४१२", lang)}</span>
          </span>
          <span style={{ display: "inline-flex", gap: 14, alignItems: "center" }} className="hill-temps">
            <Icon name="sun" size={13} style={{ color: "var(--glow)" }} />
            {hills.map(([c, t], i) => (
              <span key={i} style={{ opacity: .85 }}><span style={{ color: "var(--ink)", fontWeight: 600 }}>{c}</span> {t}</span>
            ))}
          </span>
        </div>
      </div>

      <div className="wrap" style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 20, padding: "20px 32px 18px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }} className="mast-left">
          <button onClick={() => onNav("live")} className="lift" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 13px 8px 11px", border: "1px solid var(--line-2)", borderRadius: 100, background: "var(--snow)" }}>
            <span style={{ position: "relative", color: "var(--live)", display: "grid", placeItems: "center" }}>
              <span className="pulse-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--live)", display: "block", color: "var(--live)" }}></span>
            </span>
            <span style={{ textAlign: "left", lineHeight: 1.1 }}>
              <span className="mono" style={{ fontSize: 9.5, letterSpacing: ".14em", color: "var(--live)", fontWeight: 700, display: "block" }}>{lang === "hi" ? "लाइव" : "ON AIR"}</span>
              <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{viewers.toLocaleString("en-IN")} {lang === "hi" ? "देख रहे" : "watching"}</span>
            </span>
          </button>
        </div>

        <a onClick={() => onNav("home")} style={{ textAlign: "center", cursor: "pointer", display: "block", minWidth: 0 }}>
          <div className="mono" style={{ fontSize: 10, letterSpacing: ".42em", color: "var(--glow-deep)", textTransform: "uppercase", marginBottom: 4 }}>उत्तराखंड · Uttarakhand</div>
          <h1 className="display" style={{ fontSize: "clamp(26px, 3.6vw, 46px)", fontWeight: 800, letterSpacing: "-.035em", lineHeight: 1, whiteSpace: "nowrap" }}>
            {lang === "hi" ? <span className="hindi" style={{ fontWeight: 400 }}>उत्तराखंड लाइव</span> : "Uttrakhand Live"}
          </h1>
          <div className="mono" style={{ fontSize: 9.5, letterSpacing: ".3em", color: "var(--ink-faint)", textTransform: "uppercase", marginTop: 7 }}>
            {T("Citizens first · live · followed up", "नागरिक पहले · लाइव · फॉलो-अप", lang)}
          </div>
        </a>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 12 }}>
          <button aria-label="search" className="lift" style={{ width: 40, height: 40, borderRadius: "50%", border: "1px solid var(--line-2)", display: "grid", placeItems: "center", color: "var(--ink)", background: "var(--snow)" }}>
            <Icon name="search" size={17} />
          </button>
          <div style={{ display: "flex", border: "1px solid var(--line-2)", borderRadius: 100, overflow: "hidden", fontFamily: "var(--mono)", fontSize: 12 }}>
            {["hi", "en"].map(l => (
              <button key={l} onClick={() => setLang(l)} style={{ padding: "9px 12px", background: lang === l ? "var(--ink)" : "transparent", color: lang === l ? "var(--snow)" : "var(--ink-soft)", fontWeight: 700, transition: "background .15s" }}>
                {l === "hi" ? "हिं" : "EN"}
              </button>
            ))}
          </div>
          <button className="btn btn-glow" onClick={onRaise}><Icon name="plus" size={16} />{lang === "hi" ? "शिकायत दर्ज करें" : "Raise a complaint"}</button>
        </div>
      </div>

      <Nav lang={lang} onNav={onNav} />
    </header>
  );
}

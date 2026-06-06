import { Icon, VideoFrame, Portrait, T } from '../ui.jsx';

export default function Hero({ lang, onRaise, onNav, viewers, data }) {
  const { news, channel } = data;
  const lead = news.lead;

  return (
    <section style={{ background: "var(--twi)", color: "oklch(0.92 0.015 75)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(70% 55% at 78% 0%, oklch(0.70 0.155 47 / .22), transparent 60%), radial-gradient(60% 50% at 0% 100%, oklch(0.32 0.06 264 / .8), transparent 70%)", pointerEvents: "none" }}></div>
      <div className="topo" style={{ position: "absolute", inset: 0, opacity: .5, pointerEvents: "none" }}></div>

      <div className="wrap" style={{ position: "relative", padding: "40px 32px 56px" }}>
        <article className="reveal in" style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18, flexWrap: "wrap" }}>
            <span className="chip chip-live"><span className="dot blink"></span>{lang === "hi" ? "लाइव" : "ON AIR"} · {lead.dur}</span>
            <span className="cat" style={{ color: "var(--glow-dim)" }}>{lead.cat}</span>
            <span style={{ width: 4, height: 4, borderRadius: "50%", background: "oklch(1 0 0 / .4)" }}></span>
            <span className="mono" style={{ fontSize: 11, color: "oklch(0.78 0.02 75)", display: "inline-flex", gap: 6, alignItems: "center" }}><Icon name="pin" size={12} />{lead.geo}</span>
            <span className="mono" style={{ fontSize: 11, color: "oklch(0.7 0.02 75)" }}>{lead.time}</span>
          </div>

          <h2 className="display" style={{ fontSize: "clamp(22px, 3vw, 42px)", fontWeight: 700, letterSpacing: "-.035em", lineHeight: 1.1, color: "#fff", textWrap: "balance" }}>
            {lang === "hi"
              ? <span className="hindi" style={{ fontWeight: 400, lineHeight: 1.18, letterSpacing: 0 }}>हल्द्वानी जल संकट चौथे दिन: ४० में से सिर्फ़ ६ टैंकर पहुँचे</span>
              : lead.title}
          </h2>

          <div className="lift" style={{ marginTop: 26, borderRadius: "var(--r-lg)", overflow: "hidden", boxShadow: "0 24px 60px oklch(0.12 0.03 264 / .55)" }}>
            <VideoFrame label={lead.thumb} live dur={lead.dur} badge={lang === "hi" ? "कुमाऊँ डेस्क" : "Kumaon Desk"} lang={lang} ratio="16/8" big glow />
          </div>

          <p className="serif" style={{ marginTop: 22, fontSize: "clamp(17px, 1.6vw, 21px)", lineHeight: 1.4, color: "oklch(0.88 0.02 75)", maxWidth: "60ch", fontStyle: "italic" }}>
            {lang === "hi"
              ? "हमारी टीम ने वार्ड १४–२१ में हर टैंकर के दस्तावेज़ को ज़मीनी हक़ीक़त से मिलाया। मरम्मत की समयसीमा दो बार खिसकी।"
              : lead.dek}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 22, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
              <Portrait label="reporter" size={40} />
              <div style={{ lineHeight: 1.25 }}>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: "#fff" }}>{lead.reporter}</div>
                <div className="mono" style={{ fontSize: 10.5, color: "oklch(0.72 0.02 75)" }}>{lead.desk}</div>
              </div>
            </div>
            <span style={{ width: 1, height: 28, background: "oklch(1 0 0 / .16)" }}></span>
            <span className="mono" style={{ fontSize: 12, color: "oklch(0.78 0.02 75)", display: "inline-flex", gap: 7, alignItems: "center" }}>
              <Icon name="eye" size={14} />{lead.views.toLocaleString("en-IN")} {lang === "hi" ? "बार देखा" : "views"}
            </span>
            <button className="btn btn-glow btn-sm" style={{ marginLeft: "auto" }} onClick={() => onNav("live")}>
              <Icon name="play" size={13} />{T("Watch full report", "पूरी रिपोर्ट देखें", lang)}
            </button>
          </div>
        </article>
      </div>

      <div style={{ height: 1, background: "linear-gradient(90deg, transparent, oklch(1 0 0 / .14), transparent)" }}></div>
    </section>
  );
}

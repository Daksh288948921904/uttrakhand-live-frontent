import { useState, useEffect } from 'react';
import { Icon, VideoFrame, T } from '../ui.jsx';

export default function DistrictDesk({ lang, onNav, onRaise, data }) {
  const { districtNews, districtStats, districtIntel, districts } = data;
  const [region, setRegion] = useState("All");
  const [sel, setSel] = useState("Dehradun");

  const inRegion = (n) => region === "All" || (districtIntel[n] && districtIntel[n].region === region);
  const visible = districts.filter(inRegion);

  useEffect(() => {
    if (!visible.includes(sel) && visible.length) setSel(visible[0]);
  }, [region]);

  const d = districtNews[sel] || districtNews["Dehradun"];
  const dstat = districtStats.find(s => s.name === sel) || { open: 0, trend: 0 };
  const intel = districtIntel[sel] || districtIntel["Dehradun"];
  const region_of = intel ? intel.region : "—";
  const hq = intel ? intel.hq : "—";

  return (
    <section className="sec" id="area" style={{ borderTop: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="kicker" style={{ marginBottom: 14 }}>{T("Section 05 · The district desk", "खंड ०५ · ज़िला डेस्क", lang)}</div>
            <h2 className="display">{T("News from your district", "आपके ज़िले की ख़बरें", lang)}</h2>
            <p style={{ color: "var(--ink-soft)", fontSize: 16, marginTop: 12, maxWidth: "54ch" }}>
              {T("Thirteen districts, each with its own desk. Pick yours — every story is tagged to where it happened.", "तेरह ज़िले, हर एक का अपना डेस्क। अपना चुनें — हर ख़बर वहीं से टैग है जहाँ घटी।", lang)}
            </p>
          </div>
          <div style={{ display: "flex", border: "1px solid var(--line-2)", borderRadius: 100, overflow: "hidden", flex: "0 0 auto" }}>
            {[["All", T("All", "सभी", lang)], ["Garhwal", T("Garhwal", "गढ़वाल", lang)], ["Kumaon", T("Kumaon", "कुमाऊँ", lang)]].map(([r, lbl]) => (
              <button key={r} onClick={() => setRegion(r)} className={lang === "hi" ? "hindi" : ""} style={{
                padding: "9px 17px", fontSize: 13.5, fontWeight: 700, fontFamily: "var(--sans)",
                background: region === r ? "var(--ink)" : "transparent", color: region === r ? "var(--snow)" : "var(--ink-soft)", transition: "background .15s"
              }}>{lbl}</button>
            ))}
          </div>
        </div>

        <div className="hrail noscroll reveal" style={{ gap: 9, marginBottom: 26, paddingBottom: 4 }}>
          {visible.map(n => {
            const on = sel === n;
            const st = districtStats.find(s => s.name === n);
            return (
              <button key={n} onClick={() => setSel(n)} style={{
                flex: "0 0 auto", padding: "8px 15px", borderRadius: 100, fontSize: 13.5, fontWeight: on ? 700 : 600, fontFamily: "var(--sans)",
                border: "1px solid " + (on ? "var(--ink)" : "var(--line-2)"), background: on ? "var(--ink)" : "var(--snow)",
                color: on ? "var(--snow)" : "var(--ink-soft)", display: "inline-flex", gap: 8, alignItems: "center", whiteSpace: "nowrap"
              }}>
                {n}
                <span className="mono" style={{ fontSize: 10, opacity: on ? .7 : .5 }}>{st?.open}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 30 }} className="dd-grid reveal">
          <article className="lift card" onClick={() => onNav("coverage")} style={{ overflow: "hidden", cursor: "pointer" }}>
            <div style={{ position: "relative" }}>
              <VideoFrame label={d.lead.thumb} still={d.lead.type !== "video"} dur={d.lead.type === "video" ? d.lead.dur : undefined} lang={lang} ratio="16/9" glow />
              <span className="chip chip-dark" style={{ position: "absolute", top: 12, left: 12, zIndex: 4 }}><Icon name="pin" size={11} />{sel}</span>
            </div>
            <div style={{ padding: "22px 24px 24px" }}>
              <div style={{ display: "flex", gap: 9, alignItems: "center", marginBottom: 11 }}>
                <span className="cat">{d.lead.cat}</span>
                <span style={{ width: 3, height: 3, borderRadius: "50%", background: "var(--line-2)" }}></span>
                <span className="mono" style={{ fontSize: 10.5, color: "var(--ink-faint)" }}>{region_of} · {T("HQ", "मुख्यालय", lang)} {hq} · {d.lead.time}</span>
              </div>
              <h3 className="display" style={{ fontSize: "clamp(23px,2.4vw,32px)", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-.02em", textWrap: "balance" }}>{d.lead.title}</h3>
            </div>
          </article>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="card" style={{ padding: "6px 22px", flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0 12px", borderBottom: "2px solid var(--ink)" }}>
                <span className="mono" style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}>
                  {T("More from", "और से", lang)} {sel}
                </span>
                <span className="mono" style={{ fontSize: 10.5, color: "var(--ink-faint)" }}>{d.list.length + 1} {T("stories", "ख़बरें", lang)}</span>
              </div>
              {d.list.map((it, i) => (
                <a key={i} onClick={() => onNav("coverage")} className="hl-row" style={{ display: "flex", gap: 13, padding: "14px 0", borderTop: i ? "1px solid var(--line)" : "none", alignItems: "baseline" }}>
                  <span className="cat" style={{ flex: "0 0 76px", paddingTop: 2 }}>{it.cat}</span>
                  <div style={{ flex: 1 }}>
                    <div className="hl-title" style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.25, letterSpacing: "-.01em", transition: "color .15s" }}>{it.title}</div>
                    <div className="mono" style={{ fontSize: 10.5, color: "var(--ink-faint)", marginTop: 4 }}>{it.time}</div>
                  </div>
                </a>
              ))}
            </div>
            <div onClick={() => onNav("follow")} className="lift" style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 18px", borderRadius: "var(--r-lg)", background: "var(--glow-soft)", border: "1px solid oklch(0.70 0.155 47 / .25)", cursor: "pointer" }}>
              <span style={{ flex: "0 0 auto", width: 38, height: 38, borderRadius: 9, background: "var(--glow)", color: "oklch(0.22 0.05 50)", display: "grid", placeItems: "center" }}>
                <Icon name="scale" size={19} />
              </span>
              <div style={{ flex: 1, lineHeight: 1.3 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)" }}>{dstat.open} {T("open civic cases in", "खुले नागरिक मामले —", lang)} {sel}</div>
                <div className="mono" style={{ fontSize: 10.5, color: "var(--glow-deep)", marginTop: 2 }}>
                  {T("we're tracking each one to a response", "हम हर एक को प्रतिक्रिया तक ट्रैक कर रहे", lang)}
                </div>
              </div>
              <Icon name="arrow" size={18} style={{ color: "var(--glow-deep)", flex: "0 0 auto" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

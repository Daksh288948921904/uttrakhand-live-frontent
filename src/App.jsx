import { useState, useEffect } from 'react';
import { UKL } from './data.js';
import { useReveal, Icon, T } from './ui.jsx';
import Masthead from './components/Masthead.jsx';
import Hero from './components/Hero.jsx';
import Coverage from './components/Coverage.jsx';
import { Opinion, Watch } from './components/NewsSections.jsx';
import DistrictDesk from './components/DistrictDesk.jsx';
import { Pulse, Accountability } from './components/Pulse.jsx';
import { AreaBand, WelfareExperts, Authorities } from './components/Secondary.jsx';
import ComplaintModal from './components/ComplaintModal.jsx';

function CTABand({ lang, onRaise }) {
  return (
    <section style={{ background: "var(--glow)", color: "oklch(0.22 0.05 50)", position: "relative", overflow: "hidden" }}>
      <div className="topo" style={{ position: "absolute", inset: 0, opacity: .25, color: "oklch(0.3 0.08 50)" }}></div>
      <div className="wrap" style={{ position: "relative", padding: "60px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 30, flexWrap: "wrap" }}>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: ".18em", fontWeight: 700, marginBottom: 14, textTransform: "uppercase" }}>
            {T("Your story is next", "अगली ख़बर आपकी", lang)}
          </div>
          <h2 className="display" style={{ fontSize: "clamp(28px,4vw,52px)", fontWeight: 800, letterSpacing: "-.03em", lineHeight: .98, maxWidth: "18ch", textWrap: "balance" }}>
            {T("Got an issue your area keeps ignoring?", "क्या आपके क्षेत्र की कोई अनसुनी समस्या है?", lang)}
          </h2>
          <p style={{ fontSize: 16.5, marginTop: 14, maxWidth: "46ch", opacity: .85 }}>
            {T("Log it once. We verify, air it, and chase the department until it closes — on record.", "एक बार दर्ज करें। हम सत्यापित कर, प्रसारित कर, विभाग का पीछा करते हैं।", lang)}
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <button className="btn btn-ink btn-lg" onClick={onRaise}><Icon name="plus" size={18} />{T("Raise a complaint", "शिकायत दर्ज करें", lang)}</button>
          <button className="btn btn-lg" onClick={onRaise} style={{ border: "1px solid oklch(0.3 0.06 50 / .35)", color: "oklch(0.24 0.06 50)" }}><Icon name="mic" size={17} />{T("Call the live desk", "लाइव डेस्क कॉल करें", lang)}</button>
        </div>
      </div>
    </section>
  );
}

function Footer({ lang, onNav }) {
  const hubs = lang === "hi"
    ? ["नागरिक शिकायत", "पानी, बिजली, सफ़ाई", "सड़क व परिवहन", "स्वास्थ्य व अस्पताल", "शिक्षा व विद्यालय", "नौकरी व बेरोज़गारी", "कृषि व ग्रामीण", "आवास व शहरी", "पुलिस व सुरक्षा", "महिला, बच्चे, वरिष्ठ", "उपभोक्ता शिकायत", "पंचायत व निकाय"]
    : ["Civic grievances", "Water, power & sanitation", "Roads & transport", "Health & hospitals", "Education & schools", "Jobs & unemployment", "Agriculture & rural", "Housing & urban", "Police & safety", "Women, children & seniors", "Consumer complaints", "Panchayat & local govt"];
  return (
    <footer style={{ background: "var(--ink)", color: "oklch(0.82 0.01 75)" }}>
      <div className="wrap" style={{ padding: "56px 32px 30px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 2.4fr", gap: 48 }} className="foot-grid">
          <div>
            <div className="mono" style={{ fontSize: 9.5, letterSpacing: ".4em", color: "var(--glow-dim)", textTransform: "uppercase", marginBottom: 8 }}>उत्तराखंड · Uttarakhand</div>
            <h2 className="display" style={{ fontSize: 32, fontWeight: 800, color: "#fff", letterSpacing: "-.03em" }}>
              {lang === "hi" ? <span className="hindi" style={{ fontWeight: 400 }}>उत्तराखंड लाइव</span> : "Uttrakhand Live"}
            </h2>
            <p className="serif" style={{ fontSize: 18, fontStyle: "italic", color: "oklch(0.78 0.02 75)", marginTop: 12, maxWidth: "30ch", lineHeight: 1.4 }}>
              {T("Citizens first. Systems accountable.", "नागरिक पहले। व्यवस्था ज़िम्मेदार।", lang)}
            </p>
            <div className="mono" style={{ fontSize: 10.5, color: "oklch(0.55 0.01 75)", marginTop: 20, letterSpacing: ".08em" }}>EST. 2026 · DEHRADUN · देवभूमि</div>
          </div>
          <div>
            <div className="mono" style={{ fontSize: 11, letterSpacing: ".12em", color: "var(--glow-dim)", marginBottom: 16 }}>{T("CONTENT HUBS", "विषय केंद्र", lang)}</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "9px 24px" }} className="hub-grid">
              {hubs.map((h, i) => (
                <a key={i} onClick={() => onNav("coverage")} className={"hublink " + (lang === "hi" ? "hindi" : "")} style={{ fontSize: 13.5, color: "oklch(0.74 0.01 75)", padding: "3px 0", cursor: "pointer", transition: "color .15s", display: "flex", alignItems: "center", gap: 7 }}>{h}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="wrap" style={{ padding: "16px 32px", borderTop: "1px solid oklch(1 0 0 / .1)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <span className="mono" style={{ fontSize: 10.5, color: "oklch(0.52 0.01 75)" }}>{T("Demo prototype · sample content · not an official government site", "डेमो प्रोटोटाइप · उदाहरण सामग्री · आधिकारिक साइट नहीं", lang)}</span>
        <span className="mono" style={{ fontSize: 10.5, color: "oklch(0.52 0.01 75)" }}>{T("Designed for a new, accountable Uttarakhand", "एक नए, जवाबदेह उत्तराखंड के लिए", lang)}</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("ukl_lang") || "hi");
  const [modal, setModal] = useState(false);
  const [cases, setCases] = useState(UKL.cases);
  const [toast, setToast] = useState(null);
  const [viewers, setViewers] = useState(UKL.live.viewers);

  useEffect(() => {
    localStorage.setItem("ukl_lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const id = setInterval(() => setViewers(v => Math.max(8000, v + Math.floor(Math.random() * 9) - 3)), 2600);
    return () => clearInterval(id);
  }, []);

  useReveal();

  const openRaise = () => setModal(true);

  function onNav(id) {
    if (id === "raise") { openRaise(); return; }
    const map = { home: "top", live: "top", coverage: "coverage", across: "across", opinion: "opinion", watch: "watch", follow: "follow", wins: "wins", area: "area", welfare: "welfare", services: "area", expert: "welfare", authorities: "authorities", pulse: "pulse" };
    const anchor = map[id] || "top";
    if (anchor === "top") window.scrollTo({ top: 0, behavior: "smooth" });
    else {
      const el = document.getElementById(anchor);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 54, behavior: "smooth" });
    }
  }

  function addCase(c) {
    setCases(cs => [c, ...cs]);
    setToast(lang === "hi" ? `शिकायत ${c.id} दर्ज हुई` : `Complaint ${c.id} logged`);
    setTimeout(() => setToast(null), 4200);
  }

  return (
    <>
      <Masthead lang={lang} setLang={setLang} onRaise={openRaise} onNav={onNav} viewers={viewers} ticker={UKL.ticker} />
      <main id="top">
        <Hero lang={lang} onRaise={openRaise} onNav={onNav} viewers={viewers} data={UKL} />
        <Coverage lang={lang} onRaise={openRaise} onNav={onNav} data={UKL} />
        <DistrictDesk lang={lang} onNav={onNav} onRaise={openRaise} data={UKL} />
        <Opinion lang={lang} onNav={onNav} data={UKL} />
        <Watch lang={lang} onNav={onNav} data={UKL} />
        <Pulse lang={lang} data={UKL} />
        <Accountability lang={lang} cases={cases} onRaise={openRaise} onNav={onNav} data={UKL} />
        <AreaBand lang={lang} onRaise={openRaise} onNav={onNav} data={UKL} />
        <WelfareExperts lang={lang} onNav={onNav} data={UKL} />
        <Authorities lang={lang} data={UKL} />
        <CTABand lang={lang} onRaise={openRaise} />
      </main>
      <Footer lang={lang} onNav={onNav} />

      {modal && <ComplaintModal lang={lang} onClose={() => setModal(false)} onSubmit={addCase} data={UKL} />}

      <button className="fab" onClick={openRaise} aria-label="raise complaint"><Icon name="plus" size={24} /></button>

      {toast && (
        <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 150, background: "var(--ink)", color: "var(--snow)", padding: "13px 22px", borderRadius: 100, boxShadow: "var(--sh-3)", display: "flex", alignItems: "center", gap: 11, fontSize: 14.5, fontWeight: 600, animation: "popin .3s ease" }}>
          <span style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--ok)", display: "grid", placeItems: "center", color: "#fff" }}><Icon name="check" size={14} /></span>{toast}
        </div>
      )}
    </>
  );
}

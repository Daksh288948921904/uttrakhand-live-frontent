import { useState } from 'react';
import { Icon, CAT_ICON, T } from '../ui.jsx';

function genId() { return "UKL-26-" + Math.floor(1000 + Math.random() * 8999); }

function StepDots({ step, lang }) {
  const labels = lang === "hi" ? ["श्रेणी", "स्थान", "विवरण", "समीक्षा"] : ["Category", "Location", "Details", "Review"];
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {labels.map((l, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", flex: i < labels.length - 1 ? "1 1 auto" : "0 0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, flex: "0 0 auto" }}>
            <span style={{ width: 26, height: 26, borderRadius: "50%", display: "grid", placeItems: "center", fontFamily: "var(--mono)", fontSize: 12, fontWeight: 700, flex: "0 0 auto",
              background: i < step ? "var(--ink)" : i === step ? "var(--glow)" : "var(--snow-sunk)",
              color: i < step ? "#fff" : i === step ? "oklch(0.22 0.05 50)" : "var(--ink-faint)",
              border: i === step ? "none" : i < step ? "none" : "1px solid var(--line-2)" }}>
              {i < step ? <Icon name="check" size={13} /> : i + 1}
            </span>
            <span className={lang === "hi" ? "hindi" : ""} style={{ fontSize: 12.5, fontWeight: i === step ? 700 : 500, color: i <= step ? "var(--ink)" : "var(--ink-faint)", whiteSpace: "nowrap" }}>{l}</span>
          </div>
          {i < labels.length - 1 && <div style={{ flex: 1, height: 1.5, background: i < step ? "var(--ink)" : "var(--line)", margin: "0 13px", minWidth: 12 }}></div>}
        </div>
      ))}
    </div>
  );
}

function Field({ label, req, children }) {
  return (
    <label style={{ display: "block", marginBottom: 15 }}>
      <span style={{ display: "block", fontSize: 12, fontWeight: 700, color: "var(--ink-soft)", marginBottom: 7, fontFamily: "var(--mono)", letterSpacing: ".04em", textTransform: "uppercase" }}>
        {label}{req && <span style={{ color: "var(--glow-deep)" }}> *</span>}
      </span>
      {children}
    </label>
  );
}

function Row({ k, v, last }) {
  return (
    <div style={{ display: "flex", gap: 16, padding: "9px 0", borderBottom: last ? "none" : "1px solid var(--line)" }}>
      <span style={{ flex: "0 0 110px", fontSize: 11.5, color: "var(--ink-faint)", fontWeight: 600, fontFamily: "var(--mono)", textTransform: "uppercase", letterSpacing: ".04em" }}>{k}</span>
      <span style={{ fontSize: 14.5, color: "var(--ink)" }}>{v}</span>
    </div>
  );
}

export default function ComplaintModal({ lang, onClose, onSubmit, data }) {
  const { districts, categories } = data;
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({ category: "", district: "", area: "", emergency: false, title: "", desc: "", channel: "text", proof: [] });
  const [touched, setTouched] = useState(false);
  const [result, setResult] = useState(null);
  const set = (k, v) => setFormData(d => ({ ...d, [k]: v }));
  const L = (en, hi) => lang === "hi" ? hi : en;

  const channels = [["text", "doc", L("Text", "लिखित")], ["video", "camera", L("Video", "वीडियो")], ["audio", "mic", L("Audio", "ऑडियो")], ["call", "phone", L("Call-in", "कॉल")]];
  const sampleProofs = ["IMG_4471.jpg", "clip_tap.mp4", "voice_note.m4a", "bill_scan.pdf"];
  const valid = [() => !!formData.category, () => !!formData.district && formData.title.trim().length > 2, () => formData.desc.trim().length > 8, () => true];
  const canNext = valid[step]();

  function next() {
    if (!canNext) { setTouched(true); return; }
    setTouched(false);
    if (step < 3) setStep(step + 1);
    else {
      const id = genId();
      setResult({ id, eta: formData.emergency ? "12 hours" : "3 working days" });
      onSubmit && onSubmit({ id, topic: formData.category, geo: formData.district || "—", title: formData.title || formData.category, stage: 0, status: formData.emergency ? "escalated" : "pending", dept: "Routing…", updated: "just now", raised: 1 });
    }
  }

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 200, background: "oklch(0.2 0.03 264 / .6)", backdropFilter: "blur(4px)", display: "grid", placeItems: "center", padding: 20, overflowY: "auto" }}>
      <div onClick={e => e.stopPropagation()} style={{ width: "min(700px,100%)", background: "var(--snow)", borderRadius: "var(--r-lg)", boxShadow: "var(--sh-3)", overflow: "hidden", maxHeight: "92vh", display: "flex", flexDirection: "column", animation: "popin .3s cubic-bezier(.2,.8,.3,1)" }}>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px", background: "var(--twi)", color: "#fff", position: "relative", overflow: "hidden" }}>
          <div className="topo" style={{ position: "absolute", inset: 0, opacity: .5 }}></div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, position: "relative" }}>
            <span style={{ width: 38, height: 38, borderRadius: 9, background: "var(--glow)", color: "oklch(0.22 0.05 50)", display: "grid", placeItems: "center" }}><Icon name="mic" size={20} /></span>
            <div>
              <div className={lang === "hi" ? "hindi" : ""} style={{ fontWeight: 700, fontSize: 18, fontFamily: "var(--display)" }}>{L("Raise a complaint", "शिकायत दर्ज करें")}</div>
              <div className="mono" style={{ fontSize: 10, opacity: .8, letterSpacing: ".08em" }}>{L("LOGGED · VERIFIED · AIRED · CHASED", "दर्ज · सत्यापित · प्रसारित · फॉलो-अप")}</div>
            </div>
          </div>
          <button onClick={onClose} aria-label="close" style={{ position: "relative", background: "oklch(1 0 0 / .12)", width: 34, height: 34, borderRadius: 7, display: "grid", placeItems: "center", color: "#fff" }}>
            <Icon name="close" size={18} />
          </button>
        </div>

        {!result ? (
          <>
            <div style={{ padding: "18px 24px 6px" }}><StepDots step={step} lang={lang} /></div>
            <div style={{ padding: "14px 24px 8px", overflowY: "auto" }}>
              {step === 0 && (
                <div>
                  <h3 className="display" style={{ fontSize: 21, marginBottom: 4 }}>{L("What is the issue about?", "मुद्दा किस बारे में है?")}</h3>
                  <p style={{ color: "var(--ink-faint)", fontSize: 13.5, marginBottom: 18 }}>{L("Pick the closest category — we route it to the right department.", "नज़दीकी श्रेणी चुनें — हम सही विभाग तक पहुँचाते हैं।")}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
                    {categories.map(c => (
                      <button key={c} onClick={() => set("category", c)} style={{ display: "inline-flex", gap: 7, alignItems: "center", padding: "9px 14px", borderRadius: 100, fontSize: 13.5, fontFamily: "var(--sans)", fontWeight: formData.category === c ? 700 : 500,
                        border: "1px solid " + (formData.category === c ? "var(--ink)" : "var(--line-2)"), background: formData.category === c ? "var(--ink)" : "var(--snow)", color: formData.category === c ? "var(--snow)" : "var(--ink-soft)" }}>
                        <Icon name={CAT_ICON[c] || "doc"} size={14} />{c}
                      </button>
                    ))}
                  </div>
                  {touched && !canNext && <p style={{ color: "var(--live)", fontSize: 13, marginTop: 14, display: "flex", gap: 7, alignItems: "center" }}><Icon name="alert" size={15} />{L("Please select a category.", "कृपया श्रेणी चुनें।")}</p>}
                </div>
              )}
              {step === 1 && (
                <div>
                  <h3 className="display" style={{ fontSize: 21, marginBottom: 4 }}>{L("Where is this happening?", "यह कहाँ हो रहा है?")}</h3>
                  <p style={{ color: "var(--ink-faint)", fontSize: 13.5, marginBottom: 18 }}>{L("Geography lets neighbours back your complaint and keeps it hyperlocal.", "क्षेत्र की जानकारी से पड़ोसी समर्थन कर सकते हैं।")}</p>
                  <Field label={L("District", "ज़िला")} req>
                    <select value={formData.district} onChange={e => set("district", e.target.value)} className="uin">
                      <option value="">{L("Select district…", "ज़िला चुनें…")}</option>
                      {districts.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </Field>
                  <Field label={L("Ward / village / landmark", "वार्ड / गाँव / स्थान")}>
                    <input value={formData.area} onChange={e => set("area", e.target.value)} className="uin" placeholder={L("e.g. Ward 17, near Kathgodam", "जैसे वार्ड 17")} />
                  </Field>
                  <Field label={L("One-line summary", "एक पंक्ति सार")} req>
                    <input value={formData.title} onChange={e => set("title", e.target.value)} className="uin" placeholder={L("e.g. No water supply for 4 days", "जैसे चार दिन से पानी नहीं")} />
                  </Field>
                  <label style={{ display: "flex", alignItems: "center", gap: 11, marginTop: 4, padding: "12px 14px", border: "1px solid " + (formData.emergency ? "var(--live)" : "var(--line-2)"), borderRadius: 8, background: formData.emergency ? "var(--live-soft)" : "var(--snow)", cursor: "pointer" }}>
                    <input type="checkbox" checked={formData.emergency} onChange={e => set("emergency", e.target.checked)} style={{ width: 17, height: 17, accentColor: "var(--live)" }} />
                    <Icon name="alert" size={17} style={{ color: "var(--live)" }} />
                    <span style={{ fontSize: 13.5 }}><b>{L("Emergency", "आपातकाल")}</b> — {L("danger to life or safety. Fast-tracked.", "जान या सुरक्षा को ख़तरा। तुरंत।")}</span>
                  </label>
                  {touched && !canNext && <p style={{ color: "var(--live)", fontSize: 13, marginTop: 14, display: "flex", gap: 7, alignItems: "center" }}><Icon name="alert" size={15} />{L("Please complete the required fields.", "कृपया ज़रूरी जानकारी भरें।")}</p>}
                </div>
              )}
              {step === 2 && (
                <div>
                  <h3 className="display" style={{ fontSize: 21, marginBottom: 4 }}>{L("Tell us what's wrong", "बताएँ क्या ग़लत है")}</h3>
                  <p style={{ color: "var(--ink-faint)", fontSize: 13.5, marginBottom: 18 }}>{L("Evidence gets cases aired faster.", "सबूत से मामला जल्दी उठता है।")}</p>
                  <Field label={L("How are you reporting?", "किस रूप में?")}>
                    <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
                      {channels.map(([id, ic, lbl]) => (
                        <button key={id} onClick={() => set("channel", id)} style={{ display: "flex", gap: 7, alignItems: "center", padding: "9px 14px", borderRadius: 8, fontSize: 13.5, fontFamily: "var(--sans)", fontWeight: formData.channel === id ? 700 : 500,
                          border: "1px solid " + (formData.channel === id ? "var(--ink)" : "var(--line-2)"), background: formData.channel === id ? "var(--snow-2)" : "var(--snow)", color: formData.channel === id ? "var(--ink)" : "var(--ink-soft)" }}>
                          <Icon name={ic} size={15} />{lbl}
                        </button>
                      ))}
                    </div>
                  </Field>
                  <Field label={L("Description", "विवरण")} req>
                    <textarea value={formData.desc} onChange={e => set("desc", e.target.value)} className="uin" rows={4} placeholder={L("What happened, since when, who is affected…", "क्या हुआ, कब से, कौन प्रभावित…")} style={{ resize: "vertical" }} />
                  </Field>
                  <Field label={L("Attach proof", "प्रमाण जोड़ें")}>
                    <div style={{ display: "flex", gap: 9, flexWrap: "wrap", alignItems: "center" }}>
                      {formData.proof.map((f, i) => (
                        <span key={i} className="chip" style={{ background: "var(--snow-sunk)", color: "var(--ink)", fontSize: 11.5, padding: "6px 10px" }}>
                          <Icon name="doc" size={12} />{f}
                          <button onClick={() => set("proof", formData.proof.filter((_, j) => j !== i))} style={{ marginLeft: 2, display: "grid", color: "inherit" }}>
                            <Icon name="close" size={11} />
                          </button>
                        </span>
                      ))}
                      <button className="btn btn-line btn-sm" style={{ borderStyle: "dashed" }} onClick={() => { const a = sampleProofs.filter(p => !formData.proof.includes(p)); if (a.length) set("proof", [...formData.proof, a[0]]); }}>
                        <Icon name="plus" size={14} />{L("Add file", "फ़ाइल")}
                      </button>
                    </div>
                    <p className="mono" style={{ fontSize: 10, color: "var(--ink-faint)", marginTop: 8 }}>{L("Demo — files are simulated.", "डेमो — फ़ाइलें उदाहरण हैं।")}</p>
                  </Field>
                  {touched && !canNext && <p style={{ color: "var(--live)", fontSize: 13, marginTop: 14, display: "flex", gap: 7, alignItems: "center" }}><Icon name="alert" size={15} />{L("Please add a short description.", "कृपया विवरण जोड़ें।")}</p>}
                </div>
              )}
              {step === 3 && (
                <div>
                  <h3 className="display" style={{ fontSize: 21, marginBottom: 14 }}>{L("Review & submit", "समीक्षा व जमा")}</h3>
                  <div className="card" style={{ padding: 20, background: "var(--snow-2)" }}>
                    <Row k={L("Category", "श्रेणी")} v={formData.category} />
                    <Row k={L("Location", "स्थान")} v={[formData.area, formData.district].filter(Boolean).join(", ") || "—"} />
                    <Row k={L("Summary", "सार")} v={formData.title || "—"} />
                    <Row k={L("Details", "विवरण")} v={formData.desc} />
                    <Row k={L("Format", "रूप")} v={channels.find(c => c[0] === formData.channel)[2]} />
                    <Row k={L("Proof", "प्रमाण")} v={formData.proof.length ? formData.proof.join(", ") : L("none", "कोई नहीं")} />
                    <Row k={L("Priority", "प्राथमिकता")} v={formData.emergency ? L("Emergency", "आपातकाल") : L("Standard", "सामान्य")} last />
                  </div>
                  <p style={{ fontSize: 12.5, color: "var(--ink-faint)", marginTop: 12, display: "flex", gap: 8 }}>
                    <Icon name="check" size={15} style={{ color: "var(--ok)", flex: "0 0 auto", marginTop: 1 }} />
                    {L("On submit you get a tracking ID. We verify, air if relevant, and chase the department — you see every step.", "जमा पर ट्रैकिंग आईडी मिलेगी। हम सत्यापित कर, प्रसारित कर, विभाग का पीछा करते हैं।")}
                  </p>
                </div>
              )}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "16px 24px", borderTop: "1px solid var(--line)" }}>
              <button className="btn btn-line" onClick={() => step === 0 ? onClose() : setStep(step - 1)}>
                {step === 0 ? L("Cancel", "रद्द") : <><Icon name="chevL" size={15} />{L("Back", "पीछे")}</>}
              </button>
              <button className="btn btn-glow" onClick={next} style={{ opacity: canNext ? 1 : .5 }}>
                {step < 3 ? <>{L("Continue", "आगे")}<Icon name="chev" size={15} /></> : <><Icon name="check" size={16} />{L("Submit complaint", "शिकायत जमा करें")}</>}
              </button>
            </div>
          </>
        ) : (
          <div style={{ padding: "44px 30px", textAlign: "center" }}>
            <div style={{ width: 70, height: 70, borderRadius: "50%", background: "var(--ok-soft)", display: "grid", placeItems: "center", margin: "0 auto 20px", color: "var(--ok)" }}>
              <Icon name="check" size={36} sw={2.2} />
            </div>
            <h3 className="display" style={{ fontSize: 28 }}>{L("Complaint logged", "शिकायत दर्ज हुई")}</h3>
            <p style={{ color: "var(--ink-soft)", marginTop: 10, maxWidth: "44ch", marginInline: "auto" }}>
              {L("It's now in the public tracker. Neighbours can back it, and you'll be notified at each stage.", "यह अब सार्वजनिक ट्रैकर में है। हर चरण पर सूचना मिलेगी।")}
            </p>
            <div className="card" style={{ display: "inline-flex", flexDirection: "column", gap: 5, padding: "18px 32px", margin: "24px auto 0", background: "var(--snow-2)" }}>
              <span className="mono" style={{ fontSize: 10.5, color: "var(--ink-faint)", letterSpacing: ".12em" }}>{L("TRACKING ID", "ट्रैकिंग आईडी")}</span>
              <span className="mono" style={{ fontSize: 26, fontWeight: 700, color: "var(--glow-deep)" }}>{result.id}</span>
              <span style={{ fontSize: 12.5, color: "var(--ink-soft)", marginTop: 4 }}>
                {L("Expected first response", "अनुमानित पहली प्रतिक्रिया")}: <b>{result.eta}</b>
              </span>
            </div>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 26 }}>
              <button className="btn btn-ink" onClick={onClose}><Icon name="arrow" size={15} />{L("View in tracker", "ट्रैकर में देखें")}</button>
              <button className="btn btn-line" onClick={onClose}>{L("Done", "हो गया")}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

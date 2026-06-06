import { useState, useEffect, useRef, useCallback } from 'react';

export const TXT = {
  edition:  { en: "Uttrakhand Live", hi: "उत्तराखंड लाइव" },
  livewire: { en: "LIVE WIRE", hi: "लाइव तार" },
  onair:    { en: "ON AIR", hi: "लाइव" },
  watchlive:{ en: "Watch live", hi: "लाइव देखें" },
  raise:    { en: "Raise a complaint", hi: "शिकायत दर्ज करें" },
  topstory: { en: "Top story · developing", hi: "मुख्य ख़बर · जारी" },
  latest:   { en: "Latest coverage", hi: "ताज़ा कवरेज" },
  latestSub:{ en: "Filed from the field across all thirteen districts.", hi: "तेरह ज़िलों से ज़मीनी रिपोर्टिंग।" },
  mostwatch:{ en: "Most watched", hi: "सर्वाधिक देखा" },
  follow:   { en: "We follow the story", hi: "हम ख़बर का पीछा करते हैं" },
  followSub:{ en: "Reporting is step one. We chase every story to a resolution — on air, on record.", hi: "रिपोर्टिंग पहला कदम है। हम हर ख़बर को समाधान तक ले जाते हैं।" },
  wins:     { en: "Closed on our watch", hi: "हमारी नज़र में सुलझे" },
  pulse:    { en: "The state, right now", hi: "राज्य, इसी वक़्त" },
  views:    { en: "views", hi: "बार देखा" },
  watching: { en: "watching", hi: "देख रहे" },
  read:     { en: "Read", hi: "पढ़ें" },
  play:     { en: "Play", hi: "चलाएँ" },
  by:       { en: "by", hi: "—" },
};

export function T(en, hi, lang) {
  return (lang === "hi" && hi != null) ? hi : en;
}

export const STATUS = {
  developing: ["chip-dev", { en: "Developing", hi: "जारी" }],
  covered:    ["chip-cov", { en: "Covered", hi: "कवर" }],
  "follow-up":["chip-follow", { en: "Following up", hi: "फॉलो-अप" }],
  resolved:   ["chip-res", { en: "Resolved", hi: "सुलझा" }],
  escalated:  ["chip-dev", { en: "Escalated", hi: "तीव्र" }],
  pending:    ["chip-follow", { en: "Pending", hi: "लंबित" }],
};

export function StatusChip({ status, lang, dark }) {
  const [cls, lbl] = STATUS[status] || STATUS.covered;
  return (
    <span className={"chip " + (dark ? "chip-dark" : cls)}>
      {status === "developing" && <span className="dot blink"></span>}
      {lang === "hi" ? lbl.hi : lbl.en}
    </span>
  );
}

export function Icon({ name, size = 18, sw = 1.7, fill = "none", style, className }) {
  const P = {
    play:   <path d="M7 4.5v15l13-7.5z" fill="currentColor" stroke="none" />,
    pause:  <g fill="currentColor" stroke="none"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></g>,
    mic:    <g><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6" /></g>,
    search: <g><circle cx="11" cy="11" r="7.5" /><path d="m21 21-3.6-3.6" /></g>,
    arrow:  <g><path d="M4 12h15M13 6l6 6-6 6" /></g>,
    arrowUR:<g><path d="M7 17 17 7M9 7h8v8" /></g>,
    chev:   <path d="m9 6 6 6-6 6" />,
    chevL:  <path d="m15 6-6 6 6 6" />,
    chevD:  <path d="m6 9 6 6 6-6" />,
    close:  <g><path d="M5 5 19 19M19 5 5 19" /></g>,
    check:  <path d="m4 12 5 5 11-13" />,
    plus:   <path d="M12 5v14M5 12h14" />,
    eye:    <g><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" /></g>,
    clock:  <g><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></g>,
    pin:    <g><path d="M12 22s7-6.4 7-12a7 7 0 1 0-14 0c0 5.6 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></g>,
    flame:  <path d="M12 3c.4 3-2 4-2 7a2 2 0 0 0 4 0c2 1.6 2.5 3.4 2 5a6 6 0 1 1-9-6c1.6-1.6 2-3 1-5 2 .4 3.6 1.6 4 4 1-1 1.4-3 0-5z" />,
    signal: <g><path d="M4 20v-5M9 20v-9M14 20v-13M19 20V5" /></g>,
    water:  <path d="M12 3c3 4 6 6.7 6 10.2A6 6 0 1 1 6 13.2C6 9.7 9 7 12 3z" />,
    power:  <path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor" stroke="none" />,
    road:   <g><path d="M7 21 9 3M17 21 15 3M12 6v2M12 11v2M12 16v2" /></g>,
    alert:  <g><path d="M12 3 2 20h20z" /><path d="M12 10v4M12 17v.4" /></g>,
    doc:    <g><path d="M6 2h9l3 3v17H6z" /><path d="M9 8h6M9 12h6M9 16h4" /></g>,
    camera: <g><path d="M3 8h4l2-2h6l2 2h4v12H3z" /><circle cx="12" cy="13" r="3.4" /></g>,
    phone:  <path d="M5 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />,
    user:   <g><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4.2 5-6 8-6s6.5 1.8 8 6" /></g>,
    bolt:   <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
    globe:  <g><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></g>,
    scale:  <g><path d="M12 3v18M7 21h10M5 7h14M5 7l-2.2 6a3 3 0 0 0 6 0L7 7M19 7l-2.2 6a3 3 0 0 0 6 0L19 7" /></g>,
    heart:  <path d="M12 20S4 13.6 4 8.6A4 4 0 0 1 12 6a4 4 0 0 1 8 2.6C20 13.6 12 20 12 20z" />,
    bag:    <g><path d="M6 8h12l-1 13H7z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></g>,
    sun:    <g><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></g>,
    volume: <g><path d="M5 9v6h4l5 4V5L9 9z" /><path d="M17 9a4 4 0 0 1 0 6" /></g>,
    expand: <g><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></g>,
    menu:   <g><path d="M3 6h18M3 12h18M3 18h18" /></g>,
  }[name] || null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor"
      strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style} className={className} aria-hidden="true">
      {P}
    </svg>
  );
}

export const CAT_ICON = {
  "Water Supply": "water", "Roads": "road", "Roads & Potholes": "road",
  "Electricity": "power", "Disaster": "alert", "Weather": "alert",
  "Health": "heart", "Hospitals": "heart", "Exams": "doc", "Education": "doc",
  "Schools": "doc", "Welfare": "heart", "Civic": "scale", "Transport": "road",
  "Public Transport": "road", "Sanitation": "alert", "Pension": "scale"
};

export function useReveal() {
  useEffect(() => {
    const revealInView = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.94 && r.bottom > 0) el.classList.add("in");
      });
    };
    revealInView();
    let raf = null;
    const onScroll = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = null; revealInView(); }); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    const safety = setTimeout(() => { document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in")); }, 2600);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      clearTimeout(safety);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}

export function Count({ to, dur = 1400, format = (n) => n.toLocaleString("en-IN"), className, style }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  const done = useRef(false);
  useEffect(() => {
    const el = ref.current;
    const run = () => {
      if (done.current) return;
      done.current = true;
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const check = () => {
      if (done.current || !el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (r.top < vh * 0.92 && r.bottom > 0) run();
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    const safety = setTimeout(run, 2800);
    return () => { window.removeEventListener("scroll", check); clearTimeout(safety); };
  }, [to, dur]);
  return <span ref={ref} className={className} style={style}>{format(n)}</span>;
}

export function Spark({ data, w = 120, h = 34, color = "var(--glow)" }) {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => [i / (data.length - 1) * w, h - ((v - min) / (max - min || 1)) * (h - 4) - 2]);
  const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const area = d + ` L${w} ${h} L0 ${h} Z`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block", overflow: "visible" }}>
      <path d={area} fill={color} opacity="0.12" />
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="3" fill={color} />
    </svg>
  );
}

// Curated Unsplash photo IDs themed for Uttarakhand content
const UK_IMAGES = {
  mountain:  "1506905925346-21bda4d32df4",
  snow:      "1516912481800-c21de9f79d85",
  river:     "1433086966628-253f29c6b8ee",
  lake:      "1470770841072-f978cf4d019e",
  road:      "1464822759023-fed622ff2c3b",
  forest:    "1448375240586-882707db888b",
  temple:    "1545389336-cf090fa36486",
  village:   "1552664688-cf8fc45b1163",
  rain:      "1534274988757-a79f9a3c9a41",
  crowd:     "1524492412937-b28074a5d7da",
  hospital:  "1519494026892-57a3ba8bb77e",
  school:    "1580582932707-520aed937b7b",
  bus:       "1544620347-c4fd4a3d5957",
  market:    "1555396273-9f57fe8abf1f",
  default:   "1501854140801-50d01698950b",
};

function pickImage(label) {
  if (!label) return UK_IMAGES.default;
  const l = label.toLowerCase();
  if (l.includes("snow") || l.includes("glacier")) return UK_IMAGES.snow;
  if (l.includes("river") || l.includes("ganga") || l.includes("rishikesh") || l.includes("haridwar") || l.includes("aarti")) return UK_IMAGES.river;
  if (l.includes("lake") || l.includes("naini") || l.includes("tehri")) return UK_IMAGES.lake;
  if (l.includes("water") || l.includes("tanker") || l.includes("tap") || l.includes("pipeline") || l.includes("pump")) return UK_IMAGES.river;
  if (l.includes("road") || l.includes("bypass") || l.includes("highway") || l.includes("cracked") || l.includes("pothole") || l.includes("rajpur") || l.includes("bus stand")) return UK_IMAGES.road;
  if (l.includes("bus") || l.includes("transport") || l.includes("roadway")) return UK_IMAGES.bus;
  if (l.includes("temple") || l.includes("kedarnath") || l.includes("badrinath") || l.includes("yatra") || l.includes("pilgrim") || l.includes("faith") || l.includes("gangotri")) return UK_IMAGES.temple;
  if (l.includes("forest") || l.includes("green")) return UK_IMAGES.forest;
  if (l.includes("rain") || l.includes("monsoon") || l.includes("cloud") || l.includes("flood") || l.includes("landslide") || l.includes("alert")) return UK_IMAGES.rain;
  if (l.includes("hospital") || l.includes("health") || l.includes("mri") || l.includes("medical") || l.includes("corridor")) return UK_IMAGES.hospital;
  if (l.includes("school") || l.includes("classroom") || l.includes("education") || l.includes("teacher")) return UK_IMAGES.school;
  if (l.includes("village") || l.includes("rural") || l.includes("ration") || l.includes("queue") || l.includes("transformer")) return UK_IMAGES.village;
  if (l.includes("crowd") || l.includes("candidates") || l.includes("outside") || l.includes("protest") || l.includes("commission")) return UK_IMAGES.crowd;
  if (l.includes("market") || l.includes("shop")) return UK_IMAGES.market;
  return UK_IMAGES.mountain;
}

function labelSeed(label) {
  if (!label) return "demo";
  let h = 0;
  for (let i = 0; i < label.length; i++) h = (Math.imul(31, h) + label.charCodeAt(i)) | 0;
  return Math.abs(h).toString(36).slice(0, 8) || "demo";
}

export function VideoFrame({ label, live, dur, badge, status, lang, height, ratio = "16/9", glow = true, big, dark, still }) {
  const photoId = pickImage(label);
  const imgUrl = `https://images.unsplash.com/photo-${photoId}?w=900&h=500&fit=crop&q=80`;
  return (
    <div className="frame signal" style={{ aspectRatio: height ? undefined : ratio, height, borderRadius: "inherit", backgroundImage: `url(${imgUrl})`, backgroundSize: "cover", backgroundPosition: "center" }}>
      <div style={{ position: "absolute", inset: 0, background: still ? "oklch(0 0 0 / .18)" : "oklch(0 0 0 / .38)", zIndex: 1, borderRadius: "inherit" }}></div>
      {glow && <div className="glowfield" style={{ zIndex: 2 }}></div>}
      <div style={{ position: "absolute", top: 12, left: 12, right: 12, zIndex: 4, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
        <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
          {live && <span className="chip chip-live"><span className="dot blink"></span>{lang === "hi" ? "लाइव" : "ON AIR"}</span>}
          {badge && <span className="chip chip-dark">{badge}</span>}
        </div>
        {still && <span className="chip chip-dark"><Icon name="camera" size={10} />{lang === "hi" ? "फ़ोटो" : "PHOTO"}</span>}
        {dur && !live && !still && <span className="chip chip-dark mono"><Icon name="play" size={9} />{dur}</span>}
      </div>
      {!still && (
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", zIndex: 4 }}>
          <div className="play" style={{ width: big ? 76 : 54, height: big ? 76 : 54, color: "#fff" }}>
            <Icon name="play" size={big ? 30 : 22} />
          </div>
        </div>
      )}
      {!live && !still && (
        <div style={{ position: "absolute", left: 12, right: 12, bottom: 12, zIndex: 4, display: "flex", alignItems: "center", gap: 9 }}>
          <Icon name="play" size={13} style={{ color: "#fff", opacity: .9 }} />
          <div className="scrub" style={{ flex: 1 }}><i style={{ width: big ? "34%" : "22%" }}></i></div>
          <span className="mono" style={{ fontSize: 10, color: "oklch(0.92 0.01 75 / .85)" }}>{dur || "—"}</span>
          <Icon name="volume" size={14} style={{ color: "#fff", opacity: .85 }} />
        </div>
      )}
      {live && (
        <div style={{ position: "absolute", left: 12, right: 12, bottom: 12, zIndex: 4, display: "flex", alignItems: "center", gap: 8 }}>
          <span className="mono" style={{ fontSize: 10, color: "var(--glow-dim)", letterSpacing: ".1em" }}>● REC</span>
          <div className="scrub" style={{ flex: 1, background: "oklch(0.585 0.215 26 / .3)" }}><i style={{ width: "100%", background: "var(--live)" }}></i></div>
        </div>
      )}
    </div>
  );
}

export function Portrait({ label, size = 52 }) {
  const seed = labelSeed(label);
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", flex: "0 0 auto", overflow: "hidden", background: "var(--snow-sunk)" }}>
      <img src={`https://api.dicebear.com/7.x/personas/svg?seed=${seed}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`} alt="" width={size} height={size} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
    </div>
  );
}

export function Byline({ reporter, time, lang, light }) {
  return (
    <span className="mono" style={{ fontSize: 11, color: light ? "oklch(0.78 0.02 75)" : "var(--ink-faint)", display: "inline-flex", gap: 8, alignItems: "center", flexWrap: "wrap", minWidth: 0 }}>
      <span style={{ color: light ? "oklch(0.9 0.02 75)" : "var(--ink-soft)", fontWeight: 600, whiteSpace: "nowrap" }}>{reporter}</span>
      <span style={{ opacity: .5 }}>·</span><span style={{ whiteSpace: "nowrap" }}>{time}</span>
    </span>
  );
}

export { useState, useEffect, useRef, useCallback };

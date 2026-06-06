/* Uttarakhand Live — sample content (clearly illustrative, not real cases) */
const districts = [
  "Dehradun", "Haridwar", "Nainital", "Udham Singh Nagar", "Pauri Garhwal",
  "Tehri Garhwal", "Almora", "Pithoragarh", "Chamoli", "Rudraprayag",
  "Uttarkashi", "Bageshwar", "Champawat"
];

const ticker = [
  { tag: "BREAKING", text: "Haldwani: 3-day water cut enters day 4 — Jal Sansthan says pipeline burst near Kathgodam" },
  { tag: "UPDATE",   text: "Pithoragarh–Munsyari road reopened after 11 days; BRO clears 40m landslide debris" },
  { tag: "RESOLVED", text: "Rishikesh ward 22 streetlights restored after 6-week complaint thread" },
  { tag: "ALERT",    text: "IMD: orange alert for Chamoli, Rudraprayag — heavy rain till Thu evening" },
  { tag: "EXAM",     text: "UKSSSC Patwari result challenge: 1,200+ candidates file objections on key" },
];

const hero = {
  topic: "Water Supply", geo: "Haldwani",
  kicker: "Top unresolved issue · Day 4",
  title: "4,000 homes in Haldwani have had no piped water for four days",
  titleHi: "हल्द्वानी के 4,000 घरों में चार दिन से नल का पानी नहीं",
  dek: "A burst trunk line near Kathgodam has cut supply to wards 14–21. Jal Sansthan promised tankers; residents say only 6 of 40 promised arrived. We are tracking the repair timeline and the daily tanker count.",
  stat: { value: "11", unit: "days open", note: "first reported 23 May" },
  raised: 312, dept: "Uttarakhand Jal Sansthan", status: "escalated",
  photo: "photo: dry public tap, Haldwani ward 17"
};

const live = {
  title: "Live grievance desk · evening bulletin",
  titleHi: "लाइव शिकायत डेस्क · सांझ बुलेटिन",
  viewers: 8420,
  agenda: [
    { t: "Now", label: "Haldwani water crisis — Jal Sansthan engineer on call", live: true },
    { t: "6:40", label: "Almora: collapsed culvert on Bypass road — 2 wards cut off" },
    { t: "7:00", label: "Viewer call-in: pension delays, Pauri district" },
    { t: "7:20", label: "Expert desk: how to file an RTI for delayed benefits" },
  ],
  queue: [
    { name: "Sunita D.", place: "Rudrapur", topic: "Ration card" },
    { name: "Mahesh R.", place: "Kotdwar", topic: "Potholes" },
    { name: "Anwar K.", place: "Haridwar", topic: "Hospital billing" },
  ]
};

const issues = [
  { topic: "Roads & Potholes", geo: "Haldwani", title: "Kaladhungi road craters force daily diversions, two-wheeler falls", status: "pending", raised: 187, age: "5d", photo: "photo: pothole stretch, Kaladhungi Rd" },
  { topic: "Electricity", geo: "Pithoragarh", title: "Munsyari belt: 9 villages on 6-hour daily power cuts for 3 weeks", status: "escalated", raised: 143, age: "21d", photo: "photo: village transformer, Munsyari" },
  { topic: "Hospitals", geo: "Dehradun", title: "Doon Hospital MRI down 12 days; patients sent to private labs", status: "pending", raised: 256, age: "12d", photo: "photo: hospital corridor, Dehradun" },
  { topic: "Sanitation", geo: "Haridwar", title: "Garbage uncollected near Har-ki-Pauri approach for a week", status: "pending", raised: 98, age: "7d", photo: "photo: overflowing bin, Haridwar" },
  { topic: "Schools", geo: "Almora", title: "3 hill schools without a maths teacher since session began", status: "escalated", raised: 64, age: "30d", photo: "photo: empty classroom, Almora" },
  { topic: "Public Transport", geo: "Pauri Garhwal", title: "Roadways bus to Srinagar cut; students stranded mornings", status: "pending", raised: 121, age: "9d", photo: "photo: empty bus stand, Pauri" },
];

const alerts = [
  { icon: "water", title: "Scheduled water cut", geo: "Dehradun · Clement Town", detail: "9am–3pm, valve repair" },
  { icon: "power", title: "Power shutdown", geo: "Roorkee · Civil Lines", detail: "10am–1pm, line maintenance" },
  { icon: "road",  title: "Road closure", geo: "NH-7 · Rishikesh–Devprayag", detail: "single-lane, landslide clearing" },
  { icon: "alert", title: "IMD orange alert", geo: "Chamoli · Rudraprayag", detail: "heavy rain till Thu 8pm" },
];

const stages = ["Submitted", "Verified", "Aired", "Authority contacted", "Response", "Closed"];
const cases = [
  { id: "UKL-24-7781", topic: "Water Supply", geo: "Haldwani", title: "No piped water, wards 14–21", stage: 3, status: "escalated", dept: "Jal Sansthan", updated: "2h ago", raised: 312 },
  { id: "UKL-24-7640", topic: "Pension", geo: "Pauri", title: "Old-age pension stalled 4 months", stage: 4, status: "pending", dept: "Social Welfare", updated: "1d ago", raised: 76 },
  { id: "UKL-24-7512", topic: "Roads", geo: "Almora", title: "Collapsed culvert, Bypass road", stage: 2, status: "pending", dept: "PWD", updated: "3h ago", raised: 134 },
  { id: "UKL-24-7188", topic: "Streetlights", geo: "Rishikesh", title: "Ward 22 dark for 6 weeks", stage: 5, status: "resolved", dept: "Nagar Nigam", updated: "yesterday", raised: 89 },
];

const resolved = [
  { topic: "Sanitation", geo: "Rishikesh", title: "Ward 22 streetlights back on after 6-week citizen thread", days: 44, dept: "Nagar Nigam", photo: "photo: lit street at night, Rishikesh" },
  { topic: "Roads", geo: "Kotdwar", title: "Garhwal Motor road potholes filled within 9 days of airing", days: 9, dept: "PWD", photo: "photo: resurfaced road, Kotdwar" },
  { topic: "Ration", geo: "Rudrapur", title: "62 families' ration cards reactivated after live desk follow-up", days: 18, dept: "Supply Dept", photo: "photo: ration shop queue, Rudrapur" },
  { topic: "Water", geo: "Mussoorie", title: "Landour tank leak fixed; 300 homes off tankers", days: 12, dept: "Jal Sansthan", photo: "photo: water tank, Landour" },
];

const welfare = [
  { kind: "scheme", title: "Mukhyamantri Vatsalya Yojana — new dependents window open", meta: "Apply by 30 Jun · Social Welfare" },
  { kind: "scheme", title: "Post-matric scholarship: pending 2024 disbursals being cleared", meta: "Check status · Education Dept" },
  { kind: "job",    title: "UKSSSC: 1,544 Forest Guard posts — admit cards live", meta: "Exam 14 Jul · download now" },
  { kind: "job",    title: "UKPSC Lower PCS prelims result declared", meta: "cut-offs released · objections open" },
];

const experts = [
  { name: "Adv. Rekha Bisht", role: "RTI & public law", topic: "How to file an RTI when benefits stall", photo: "portrait: legal expert" },
  { name: "Dr. P. S. Negi", role: "Public health", topic: "Your rights at a government hospital", photo: "portrait: doctor" },
  { name: "Harish Rawat (retd. SDM)", role: "Civic process", topic: "Which office handles your road complaint?", photo: "portrait: ex-administrator" },
];

const authorities = [
  { label: "District Administration", sub: "DM / SDM offices", n: "13 districts" },
  { label: "Police", sub: "Dial 112 · cyber 1930", n: "Helpline" },
  { label: "Municipal / Nagar Nigam", sub: "water, sanitation, roads", n: "8 nigams" },
  { label: "Jal Sansthan", sub: "water supply grievances", n: "Toll-free 1916" },
  { label: "Electricity (UPCL)", sub: "outages & billing", n: "1912" },
  { label: "Disaster (SDRF)", sub: "landslide, flood, rescue", n: "1070" },
];

const categories = [
  "Water Supply", "Electricity", "Roads & Potholes", "Sanitation",
  "Public Transport", "Hospitals", "Schools", "Pension", "Ration & Subsidy",
  "Police & Safety", "Municipal Services", "Other"
];

const districtStats = [
  { name: "Dehradun",          open: 142, intensity: 0.96, trend: +8 },
  { name: "Haridwar",          open: 98,  intensity: 0.66, trend: +3 },
  { name: "Nainital",          open: 87,  intensity: 0.60, trend: +12 },
  { name: "Udham Singh Nagar", open: 76,  intensity: 0.54, trend: -2 },
  { name: "Pithoragarh",       open: 71,  intensity: 0.52, trend: +5 },
  { name: "Almora",            open: 63,  intensity: 0.46, trend: +1 },
  { name: "Chamoli",           open: 58,  intensity: 0.42, trend: +9 },
  { name: "Pauri Garhwal",     open: 54,  intensity: 0.40, trend: -4 },
  { name: "Tehri Garhwal",     open: 41,  intensity: 0.31, trend: 0 },
  { name: "Uttarkashi",        open: 39,  intensity: 0.29, trend: +2 },
  { name: "Rudraprayag",       open: 33,  intensity: 0.25, trend: -1 },
  { name: "Champawat",         open: 27,  intensity: 0.20, trend: +1 },
  { name: "Bageshwar",         open: 22,  intensity: 0.16, trend: -3 },
];

const pulse = {
  openCases: 811,
  resolvedWeek: 47,
  citizensActive: 12480,
  avgDays: 18,
  onAir: true,
  sparkline: [18, 22, 19, 27, 31, 24, 29, 38, 33, 41, 36, 44, 39, 47],
};

const mapPos = {
  "Uttarkashi": [17, 16], "Chamoli": [43, 11], "Pithoragarh": [75, 14],
  "Tehri Garhwal": [27, 34], "Rudraprayag": [47, 31], "Bageshwar": [64, 32],
  "Dehradun": [12, 53], "Pauri Garhwal": [37, 52], "Almora": [59, 50], "Champawat": [81, 44],
  "Haridwar": [18, 73], "Nainital": [60, 70], "Udham Singh Nagar": [76, 79],
};

const districtIntel = {
  "Dehradun":          { region: "Garhwal", hq: "Dehradun", mix: [["Roads & Potholes", 34], ["Hospitals", 26], ["Sanitation", 22], ["Water Supply", 18]], top: "Doon Hospital MRI down 12 days; patients sent to private labs" },
  "Haridwar":          { region: "Garhwal", hq: "Haridwar", mix: [["Sanitation", 38], ["Water Supply", 30], ["Public Transport", 18], ["Police & Safety", 14]], top: "Garbage uncollected near Har-ki-Pauri approach for a week" },
  "Nainital":          { region: "Kumaon", hq: "Nainital", mix: [["Water Supply", 44], ["Roads & Potholes", 30], ["Public Transport", 16], ["Schools", 10]], top: "Haldwani: 4,000 homes without piped water for 4 days" },
  "Udham Singh Nagar": { region: "Kumaon", hq: "Rudrapur", mix: [["Ration & Subsidy", 36], ["Electricity", 28], ["Roads & Potholes", 20], ["Schools", 16]], top: "Rudrapur: 62 families' ration cards stuck in verification" },
  "Pithoragarh":       { region: "Kumaon", hq: "Pithoragarh", mix: [["Electricity", 42], ["Roads & Potholes", 32], ["Hospitals", 14], ["Schools", 12]], top: "Munsyari belt: 9 villages on 6-hour daily power cuts for 3 weeks" },
  "Almora":            { region: "Kumaon", hq: "Almora", mix: [["Schools", 38], ["Roads & Potholes", 30], ["Water Supply", 18], ["Hospitals", 14]], top: "3 hill schools without a maths teacher since session began" },
  "Chamoli":           { region: "Garhwal", hq: "Gopeshwar", mix: [["Roads & Potholes", 40], ["Electricity", 26], ["Public Transport", 20], ["Water Supply", 14]], top: "Orange alert; Joshimath bypass cracks widen, traffic halted" },
  "Pauri Garhwal":     { region: "Garhwal", hq: "Pauri", mix: [["Public Transport", 36], ["Pension", 26], ["Roads & Potholes", 22], ["Schools", 16]], top: "Roadways bus to Srinagar cut; students stranded mornings" },
  "Tehri Garhwal":     { region: "Garhwal", hq: "New Tehri", mix: [["Water Supply", 34], ["Roads & Potholes", 30], ["Electricity", 22], ["Pension", 14]], top: "Pratapnagar villages: tanker supply erratic for a fortnight" },
  "Uttarkashi":        { region: "Garhwal", hq: "Uttarkashi", mix: [["Roads & Potholes", 44], ["Public Transport", 24], ["Hospitals", 18], ["Electricity", 14]], top: "Gangotri highway single-lane after debris slide near Netala" },
  "Rudraprayag":       { region: "Garhwal", hq: "Rudraprayag", mix: [["Roads & Potholes", 38], ["Water Supply", 26], ["Hospitals", 22], ["Schools", 14]], top: "Kedarnath route: drinking water points dry at two halts" },
  "Champawat":         { region: "Kumaon", hq: "Champawat", mix: [["Schools", 36], ["Roads & Potholes", 30], ["Electricity", 20], ["Water Supply", 14]], top: "Tanakpur–Champawat road potholes slow school transport" },
  "Bageshwar":         { region: "Kumaon", hq: "Bageshwar", mix: [["Water Supply", 40], ["Roads & Potholes", 28], ["Pension", 18], ["Hospitals", 14]], top: "Kapkot block hand-pumps dry; women walk 2km for water" },
};

const stream = [
  { topic: "Water Supply", geo: "Haldwani", who: "Sunita D.", t: "now" },
  { topic: "Roads & Potholes", geo: "Kotdwar", who: "Mahesh R.", t: "12s" },
  { topic: "Electricity", geo: "Munsyari", who: "Anwar K.", t: "31s" },
  { topic: "Hospitals", geo: "Dehradun", who: "Reena P.", t: "48s" },
  { topic: "Ration & Subsidy", geo: "Rudrapur", who: "Iqbal S.", t: "1m" },
  { topic: "Sanitation", geo: "Haridwar", who: "Geeta N.", t: "1m" },
  { topic: "Schools", geo: "Almora", who: "Dinesh B.", t: "2m" },
  { topic: "Public Transport", geo: "Pauri", who: "Kavita R.", t: "2m" },
];

const news = {
  lead: {
    kicker: "Top story · developing", cat: "Water Supply", geo: "Haldwani, Nainital",
    title: "Haldwani water crisis enters day 4: Jal Sansthan promised 40 tankers, only 6 reached wards",
    dek: "Our team tracked every tanker dispatch logbook against ground reality across wards 14–21. The repair timeline has slipped twice. Live updates as the engineer responds on air tonight.",
    reporter: "Priya Negi", desk: "Kumaon Desk", time: "18 min ago", type: "video", dur: "4:12",
    views: 24180, status: "developing", thumb: "video still: dry public tap, Haldwani ward 17",
  },
  top: [
    { cat: "Disaster", geo: "Chamoli", title: "Joshimath bypass cracks widen; BRO halts night traffic", reporter: "Arjun Rawat", time: "42 min ago", type: "video", dur: "2:38", views: 15600, status: "covered", thumb: "video still: cracked bypass road" },
    { cat: "Exams", geo: "Dehradun", title: "UKSSSC Patwari result: 1,200+ candidates file objections on answer key", reporter: "Sana Qureshi", time: "1 hr ago", type: "report", views: 31200, status: "covered", thumb: "photo: candidates outside commission" },
    { cat: "Health", geo: "Dehradun", title: "Doon Hospital MRI down 12 days — patients pushed to private labs", reporter: "Dr. Meera Joshi", time: "2 hr ago", type: "video", dur: "5:04", views: 19840, status: "follow-up", thumb: "video still: hospital corridor" },
  ],
  coverage: [
    { cat: "Roads", geo: "Pithoragarh", title: "Munsyari belt: 9 villages on 6-hour power cuts for three weeks", reporter: "Karan Bisht", time: "3 hr ago", type: "video", dur: "3:21", views: 12400, status: "follow-up", thumb: "video still: village transformer" },
    { cat: "Welfare", geo: "Rudrapur", title: "62 families' ration cards reactivated after our live desk pushed the supply office", reporter: "Neha Pant", time: "5 hr ago", type: "report", views: 28700, status: "resolved", thumb: "photo: ration shop queue" },
    { cat: "Weather", geo: "Rudraprayag", title: "IMD orange alert: heavy rain across Garhwal hills till Thursday", reporter: "Weather Desk", time: "6 hr ago", type: "report", views: 41030, status: "covered", thumb: "photo: clouds over Kedar valley" },
    { cat: "Education", geo: "Almora", title: "Three hill schools open the session without a single maths teacher", reporter: "Vivek Sah", time: "8 hr ago", type: "video", dur: "2:55", views: 9600, status: "covered", thumb: "video still: empty classroom" },
    { cat: "Civic", geo: "Rishikesh", title: "Ward 22 streetlights back on after a six-week citizen complaint thread", reporter: "Anita Thapa", time: "yesterday", type: "video", dur: "1:48", views: 17220, status: "resolved", thumb: "video still: lit street at night" },
    { cat: "Transport", geo: "Pauri", title: "Roadways cancels Srinagar morning bus; students stranded for a week", reporter: "Mohit Gusain", time: "yesterday", type: "report", views: 8300, status: "covered", thumb: "photo: empty bus stand" },
  ],
};

const channel = {
  nowTitle:   { en: "Uttrakhand Live Tonight · the 9 o'clock debate", hi: "उत्तराखंड लाइव टुनाइट · रात ९ बजे की बहस" },
  nowTopic:   { en: "Haldwani water crisis: the engineer answers", hi: "हल्द्वानी जल संकट: इंजीनियर के जवाब" },
  schedule: [
    { t: "7:00", show: { en: "Pahad Prabhat — morning bulletin", hi: "पहाड़ प्रभात — प्रातः बुलेटिन" } },
    { t: "1:00", show: { en: "Rajya Samachar — state news", hi: "राज्य समाचार" } },
    { t: "6:30", show: { en: "Live Grievance Desk", hi: "लाइव शिकायत डेस्क" }, civic: true },
    { t: "9:00", show: { en: "Uttrakhand Live Tonight — prime debate", hi: "उत्तराखंड लाइव टुनाइट — प्राइम बहस" }, now: true },
  ],
};

const headlines = [
  { cat: "Politics", geo: "Gairsain", title: "CM reviews monsoon readiness with all 13 DMs over video", time: "26 min" },
  { cat: "Yatra", geo: "Kedarnath", title: "Char Dham crosses 30 lakh pilgrims; record single-day footfall", time: "1 hr" },
  { cat: "Sports", geo: "Haldwani", title: "Uttarakhand colts qualify for national hockey quarter-finals", time: "2 hr" },
  { cat: "Urban", geo: "Dehradun", title: "Smart-city drainage work misses third deadline as monsoon nears", time: "3 hr" },
  { cat: "Tourism", geo: "Mussoorie", title: "Hoteliers seek shuttle plan as weekend gridlock returns", time: "4 hr" },
];

const regions = {
  Garhwal: [
    { title: "Char Dham crosses 30 lakh pilgrims; Kedarnath sees record single-day footfall", geo: "Rudraprayag", time: "1 hr", lead: true, thumb: "photo: Kedarnath dawn queue" },
    { title: "Dehradun smart-city drainage misses third deadline as monsoon looms", geo: "Dehradun", time: "3 hr" },
    { title: "Mussoorie hoteliers seek weekend shuttle as Mall Road gridlocks", geo: "Mussoorie", time: "5 hr" },
    { title: "Gairsain monsoon session dates announced; migration to top agenda", geo: "Gairsain", time: "7 hr" },
    { title: "Tehri lake water-sports season opens after fresh safety audit", geo: "Tehri", time: "9 hr" },
  ],
  Kumaon: [
    { title: "Naini lake level dips early this year; boat operators raise alarm", geo: "Nainital", time: "2 hr", lead: true, thumb: "photo: Naini lake boats" },
    { title: "Corbett night-safari proposal returns before the forest board", geo: "Ramnagar", time: "4 hr" },
    { title: "Pithoragarh border villages get 4G towers under saturation plan", geo: "Pithoragarh", time: "6 hr" },
    { title: "Haldwani bypass land-acquisition hearings resume next week", geo: "Haldwani", time: "8 hr" },
    { title: "Almora's Bagnath fair draws a record number of hill artisans", geo: "Almora", time: "10 hr" },
  ],
};

const desks = [
  { name: { en: "Politics", hi: "राजनीति" }, icon: "scale", items: [
    "Panchayat poll delimitation draft out for public objections",
    "Opposition demands white paper on hill migration",
  ] },
  { name: { en: "Sports", hi: "खेल" }, icon: "flame", items: [
    "Tehri to host national kayaking & canoeing trials in October",
    "Dehradun marathon route finalised; 8,000 runners expected",
  ] },
  { name: { en: "Weather", hi: "मौसम" }, icon: "alert", items: [
    "Orange alert: Garhwal hills, heavy rain till Thursday 8pm",
    "Auli snow line recedes early; tourism board monitoring",
  ] },
  { name: { en: "Culture", hi: "संस्कृति" }, icon: "heart", items: [
    "Jageshwar temple-complex conservation enters phase two",
    "Kumaoni 'Aipan' artists get GI-tag training support",
  ] },
];

const opinion = [
  { author: "Bhuwan Chandra Pant", role: { en: "Editor-in-Chief", hi: "प्रधान संपादक" }, kind: { en: "EDITORIAL", hi: "संपादकीय" },
    title: "The hills don't need another flyover. They need a bus that runs on time.", portrait: "portrait: editor" },
  { author: "Kamla Rawat", role: { en: "Garhwal columnist", hi: "गढ़वाल स्तंभकार" }, kind: { en: "COLUMN", hi: "स्तंभ" },
    title: "Migration isn't a statistic. It's the empty school in my village.", portrait: "portrait: columnist" },
  { author: "Imran Ali", role: { en: "Urban affairs", hi: "शहरी मामले" }, kind: { en: "OPINION", hi: "विचार" },
    title: "Tourism is booming. Our drains, our parking and our patience are not.", portrait: "portrait: writer" },
];

const gallery = [
  { type: "photo", title: "In pictures: Char Dham at first light", geo: "Kedarnath", count: "14 photos", thumb: "photo: temple at dawn" },
  { type: "video", title: "Watch: 90 seconds inside the Joshimath crack zone", geo: "Chamoli", dur: "1:32", thumb: "video still: cracked road" },
  { type: "photo", title: "In pictures: Monsoon clouds roll over Kumaon", geo: "Almora", count: "9 photos", thumb: "photo: clouds over hills" },
  { type: "video", title: "Watch: how Rishikesh got its ward-22 lights back", geo: "Rishikesh", dur: "2:10", thumb: "video still: lit street" },
  { type: "photo", title: "In pictures: Aipan, the threshold art of Kumaon", geo: "Bageshwar", count: "11 photos", thumb: "photo: Aipan art" },
];

const districtNews = {
  "Dehradun": { lead: { cat: "Urban", title: "Smart-city drainage misses third deadline as monsoon nears", time: "3 hr", type: "video", dur: "2:24", thumb: "video still: dug-up Rajpur Road" },
    list: [ { cat: "Health", title: "Doon Hospital MRI down 12 days; patients sent to private labs", time: "2 hr" },
            { cat: "Exams", title: "UKSSSC Patwari result objections cross 1,200", time: "5 hr" },
            { cat: "Traffic", title: "Clock Tower signal overhaul to start next week", time: "7 hr" } ] },
  "Haridwar": { lead: { cat: "Faith", title: "Ganga aarti crowd management plan revised before Somvati Amavasya", time: "1 hr", type: "photo", thumb: "photo: Har-ki-Pauri ghat" },
    list: [ { cat: "Civic", title: "Garbage uncollected near Har-ki-Pauri approach for a week", time: "4 hr" },
            { cat: "Water", title: "Bhel area tubewell repair leaves three wards dry", time: "6 hr" },
            { cat: "Transport", title: "Roadways adds Rishikesh shuttle for weekend rush", time: "8 hr" } ] },
  "Nainital": { lead: { cat: "Environment", title: "Naini lake level dips early this year; boat operators raise alarm", time: "2 hr", type: "photo", thumb: "photo: Naini lake boats" },
    list: [ { cat: "Water", title: "Haldwani: 4,000 homes without piped water for 4 days", time: "18 min" },
            { cat: "Tourism", title: "Mall Road vehicle cap proposal back before the board", time: "5 hr" },
            { cat: "Roads", title: "Kaladhungi road craters force daily two-wheeler diversions", time: "9 hr" } ] },
  "Udham Singh Nagar": { lead: { cat: "Welfare", title: "62 families' ration cards reactivated after live-desk push", time: "5 hr", type: "video", dur: "1:40", thumb: "video still: ration shop" },
    list: [ { cat: "Industry", title: "Sidcul units flag power tariff hike ahead of festive run", time: "6 hr" },
            { cat: "Power", title: "Rudrapur feeders see 4-hour evening cuts for upgrades", time: "8 hr" },
            { cat: "Sports", title: "Pantnagar to host inter-college athletics meet", time: "11 hr" } ] },
  "Pithoragarh": { lead: { cat: "Power", title: "Munsyari belt: 9 villages on 6-hour daily cuts for three weeks", time: "3 hr", type: "video", dur: "3:21", thumb: "video still: village transformer" },
    list: [ { cat: "Connectivity", title: "Border villages get 4G towers under saturation plan", time: "6 hr" },
            { cat: "Roads", title: "Thal–Munsyari stretch reopens after landslide clearing", time: "9 hr" },
            { cat: "Culture", title: "Jauljibi fair preparations begin along the Kali river", time: "12 hr" } ] },
  "Almora": { lead: { cat: "Education", title: "Three hill schools open the session without a maths teacher", time: "8 hr", type: "video", dur: "2:55", thumb: "video still: empty classroom" },
    list: [ { cat: "Culture", title: "Bagnath fair draws a record number of hill artisans", time: "10 hr" },
            { cat: "Roads", title: "Bypass culvert collapse cuts off two wards", time: "1 day" },
            { cat: "Heritage", title: "Jageshwar conservation enters phase two", time: "1 day" } ] },
  "Chamoli": { lead: { cat: "Disaster", title: "Joshimath bypass cracks widen; BRO halts night traffic", time: "42 min", type: "video", dur: "2:38", thumb: "video still: cracked bypass" },
    list: [ { cat: "Weather", title: "Orange alert: heavy rain till Thursday evening", time: "3 hr" },
            { cat: "Yatra", title: "Badrinath darshan slots open for next fortnight", time: "7 hr" },
            { cat: "Power", title: "Gopeshwar town faces scheduled maintenance cut", time: "10 hr" } ] },
  "Pauri Garhwal": { lead: { cat: "Transport", title: "Roadways cancels Srinagar morning bus; students stranded", time: "1 day", type: "report", thumb: "photo: empty bus stand" },
    list: [ { cat: "Migration", title: "Block-level report flags 40 newly emptied villages", time: "1 day" },
            { cat: "Pension", title: "Old-age pension disbursal stalled four months in two blocks", time: "1 day" },
            { cat: "Sports", title: "Kotdwar stadium track resurfacing approved", time: "2 day" } ] },
  "Tehri Garhwal": { lead: { cat: "Tourism", title: "Tehri lake water-sports season opens after fresh safety audit", time: "9 hr", type: "photo", thumb: "photo: Tehri lake" },
    list: [ { cat: "Water", title: "Pratapnagar villages: tanker supply erratic for a fortnight", time: "1 day" },
            { cat: "Power", title: "New Tehri grid upgrade to cut evening outages", time: "1 day" },
            { cat: "Roads", title: "Chamba–Dhanaulti stretch widening tender floated", time: "2 day" } ] },
  "Uttarkashi": { lead: { cat: "Yatra", title: "Gangotri highway single-lane after debris slide near Netala", time: "4 hr", type: "video", dur: "1:58", thumb: "video still: highway slide" },
    list: [ { cat: "Weather", title: "Higher reaches see season's first light snow", time: "8 hr" },
            { cat: "Transport", title: "Char Dham shuttle frequency raised for weekend", time: "11 hr" },
            { cat: "Health", title: "Bhatwari CHC gets second ambulance", time: "1 day" } ] },
  "Rudraprayag": { lead: { cat: "Yatra", title: "Kedarnath route: drinking-water points dry at two halts", time: "6 hr", type: "report", thumb: "photo: pilgrim halt" },
    list: [ { cat: "Pilgrimage", title: "Char Dham crosses 30 lakh pilgrims this season", time: "1 hr" },
            { cat: "Roads", title: "Gaurikund landslide zone gets new retaining wall", time: "10 hr" },
            { cat: "Health", title: "Medical relief posts added along the trek", time: "1 day" } ] },
  "Champawat": { lead: { cat: "Education", title: "Tanakpur–Champawat road potholes slow school transport", time: "1 day", type: "report", thumb: "photo: school bus on bad road" },
    list: [ { cat: "Power", title: "Lohaghat town feeders see frequent tripping", time: "1 day" },
            { cat: "Tourism", title: "Mayawati ashram trail gets new signage", time: "2 day" },
            { cat: "Water", title: "Champawat HQ pipeline leak repaired", time: "2 day" } ] },
  "Bageshwar": { lead: { cat: "Water", title: "Kapkot block hand-pumps dry; women walk 2km for water", time: "1 day", type: "video", dur: "2:12", thumb: "video still: hand-pump queue" },
    list: [ { cat: "Culture", title: "Aipan artists get GI-tag training support", time: "1 day" },
            { cat: "Roads", title: "Bageshwar–Kapkot road monsoon patching begins", time: "2 day" },
            { cat: "Pension", title: "Widow pension camp scheduled at block office", time: "2 day" } ] },
};

export const UKL = {
  districts, ticker, hero, live, issues, alerts, stages, cases,
  resolved, welfare, experts, authorities, categories,
  districtStats, pulse, mapPos, districtIntel, stream, news,
  channel, headlines, regions, desks, opinion, gallery, districtNews
};

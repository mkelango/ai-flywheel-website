/**
 * The AI Flywheel Education Ecosystem, as a school sees it: twelve layers in four planes,
 * the school motion, the lab ladder and kits, School Manager, the Flywheel Compact and go-live,
 * prices (Indicative, excl. GST), ways to pay and the published trust commitments.
 * Status is stated honestly: Live, In progress, or Coming <date>. FY28 = April 2027 to March 2028.
 */

export type Status = "Live" | "In progress" | `Coming ${string}`;

export const WHEN = {
  specSheets: "Coming Jan–Mar 2027",
  partners: "Coming Feb 2027",
  edge: "Coming Apr–Jun 2027",
  manager: "Coming Jul–Sep 2027",
  kits: "Coming Jul 2027–Mar 2028",
  van: "Coming 2028–29",
} as const satisfies Record<string, Status>;

/** One line a principal can repeat. */
export const ONE_PARTNER =
  "One partnership. Everything your school needs — curriculum, a lab, certified teachers, safety, reporting and a way to pay — from one accountable local partner.";

export type Layer = { n: string; name: string; line: string; status: Status };
export type Plane = { key: string; name: string; school: string; tint: string; layers: Layer[] };

export const PLANES: Plane[] = [
  {
    key: "spine",
    name: "What children learn",
    school: "The curriculum, the levels and the proof.",
    tint: "#FFE39A",
    layers: [
      { n: "01", name: "One framework", line: "Know, Make, Do, Move and levels C1–C3: the same words from Class 1 to Class 12.", status: "Live" },
      { n: "02", name: "Curriculum, Classes 1–12", line: "Play, Spark, Practitioner and Builders Club, in Tamil and English.", status: "Live" },
      { n: "03", name: "Levels you can verify", line: "Real work and one check without AI at every level; credentials anyone can verify.", status: "Live" },
    ],
  },
  {
    key: "machine",
    name: "What your school touches",
    school: "The lab, the kits and the software.",
    tint: "#DCEBFB",
    layers: [
      { n: "04", name: "Flywheel Edge and four kits", line: "A classroom AI box that works with the internet unplugged, plus KNOW, MAKE, DO and MOVE kits.", status: WHEN.edge },
      { n: "05", name: "Labs and spaces", line: "Spark Lab for Classes 1–8, Builders Lab for 9–12, a Mobile Flywheel Van for schools without a room.", status: WHEN.specSheets },
      { n: "06", name: "AI Flywheel Studio", line: "Where Classes 6–12 make, on teacher-owned accounts, with a guarded tutor.", status: "In progress" },
      { n: "07", name: "School Manager", line: "Rosters, consent, kit setup and a classroom view for principals and IT.", status: WHEN.manager },
    ],
  },
  {
    key: "people",
    name: "The people",
    school: "Teachers who can teach it, in your language.",
    tint: "#D3EEEC",
    layers: [
      { n: "08", name: "Certified teachers", line: "Flywheel Certified Educator C1–C3, Master Trainers and lab technicians.", status: "In progress" },
      { n: "09", name: "Language and access", line: "Tamil and English, offline first, unplugged for Classes 1–5.", status: "Live" },
      { n: "10", name: "Community and challenge", line: "Flywheel Day, the Inter-school Challenge for Classes 6–12, Kids camps.", status: "Live" },
    ],
  },
  {
    key: "trust",
    name: "Trust and paying",
    school: "Safe for children, and a way to pay.",
    tint: "#FBDDEA",
    layers: [
      { n: "11", name: "Safety and privacy", line: "No AI accounts for Classes 1–5, consent first, children’s data in India.", status: "Live" },
      { n: "12", name: "Paying and a local partner", line: "Per-student licence, Lab-as-a-Service, scheme paperwork and an authorised partner near you.", status: WHEN.partners },
    ],
  },
];

/** The school motion, in order. */
export const MOTION = [
  { n: 1, title: "School Flywheel Check", line: "Free, 15 minutes. A score for each stage and your next step.", href: "/check", cta: "Take the check" },
  { n: 2, title: "Demo lesson", line: "45 minutes with your own students, on site or online.", href: "/demo", cta: "Book a demo" },
  { n: 3, title: "One-term pilot", line: "One grade band, such as Classes 3–5, for one term.", href: "/pilot", cta: "Ask about a pilot" },
  { n: 4, title: "Annual partnership", line: "Curriculum licence and teacher certification, per student a year.", href: "/partnership", cta: "What’s included" },
  { n: 5, title: "Spark Lab, then Builders Lab", line: "Spark Lab for Classes 1–8 first; Builders Lab for 9–12 in year two or three.", href: "/lab", cta: "See the lab ladder" },
  { n: 6, title: "Flywheel Day and the Challenge", line: "Every class shows its work; Classes 6–12 compete between schools.", href: "/events", cta: "See the events" },
];

/** What one partnership covers, end to end. */
export const END_TO_END = [
  { icon: "book", title: "Curriculum and lesson kits", line: "Classes 1–12, in Tamil and English, ready to teach." },
  { icon: "cap", title: "Certified teachers", line: "C1 free for every teacher, C2 included, a lead teacher to C3." },
  { icon: "report", title: "A termly report", line: "By class, level and stage. No marks for Classes 1–2." },
  { icon: "lab", title: "A lab, when you’re ready", line: "Spark Lab for Classes 1–8, Builders Lab for 9–12. Build or service fee." },
  { icon: "heart", title: "Safety and consent", line: "Parent consent first, data in India, a trust centre you can show." },
  { icon: "trophy", title: "Flywheel Day and the Challenge", line: "One day at your school; Classes 6–12 compete between schools." },
] as const;

/* ---------- Labs and kits ---------- */

export type LabKey = "spark" | "builders";

export const LABS: {
  key: LabKey;
  name: string;
  classes: string;
  room: string;
  edge: string;
  build: string;
  laas: string;
  line: string;
  tint: string;
  has: string[];
  teachers: string;
  certifies: string;
}[] = [
  {
    key: "spark",
    name: "Spark Lab",
    classes: "Classes 1–8",
    room: "200–500 sq ft, or a shared classroom with a lockable store",
    edge: "Flywheel Edge S",
    build: "₹1–6 lakh",
    laas: "₹0.4–1.8 lakh a year",
    line: "Starter, Standard or Advanced. Your school’s existing devices are fine.",
    tint: "#FFE39A",
    has: ["Flywheel Edge S", "KNOW and MOVE kits, junior tier", "Unplugged card sets for Classes 1–5", "A MAKE corner", "8–20 shared stations"],
    teachers: "3 teachers at C2 and 1 lead teacher at C3",
    certifies: "C1 Aware; C2 in Generative for Classes 6–8",
  },
  {
    key: "builders",
    name: "Builders Lab",
    classes: "Classes 9–12 and ITI",
    room: "600–1,000 sq ft, with a marked machine zone and a separate store",
    edge: "Flywheel Edge B",
    build: "₹8–25 lakh",
    laas: "₹2.5–7 lakh a year",
    line: "Usually year two or three, once Classes 9–12 have made the case.",
    tint: "#D3EEEC",
    has: ["Flywheel Edge B", "All four kits, senior tier", "ROS-ready rover and a desktop robot arm", "A vision-inspection cell", "An agent bench with a physical kill switch"],
    teachers: "4 teachers at C2 and 2 at C3, one certified in Physical AI",
    certifies: "C2 across all four stages; C3 in one stage, through a capstone",
  },
];

export const SPARK_TIERS = [
  { name: "Starter", classes: "Classes 1–5", line: "Edge S, unplugged card sets and floor robots. A shared classroom is enough." },
  { name: "Standard", classes: "Classes 1–8", line: "Adds block-coded rovers with sensors, the sensor pack and a weather station." },
  { name: "Advanced", classes: "Classes 1–8", line: "Adds grippers and cameras for Classes 6–8, the MAKE corner and up to 20 stations." },
];

export const VAN = {
  name: "Mobile Flywheel Van",
  status: WHEN.van,
  line: "For schools that will never get a room: one van serves 12–20 schools on a termly rotation, with a Master Trainer aboard.",
  has: ["Flywheel Edge S or B", "Folding stations", "Junior KNOW and MOVE kits", "A generator and battery bank"],
};

export const KITS = [
  {
    key: "foundation",
    name: "KNOW Kit",
    what: "Data and sensing",
    junior: "Sensors for temperature, light, sound and soil; a data-logging board; a weather station; printed data cards.",
    senior: "Adds data loggers, a camera module, a labelling station and a small board that classifies on the device.",
  },
  {
    key: "generative",
    name: "MAKE Kit",
    what: "Creating, with consent",
    junior: "Camera, tripod, microphone, lighting and a drawing tablet; storyboard and brief cards.",
    senior: "Adds a capture-and-edit station, audio panels, a voice-consent workflow and a provenance-checking exercise.",
  },
  {
    key: "agentic",
    name: "DO Kit",
    what: "Agents, safely",
    junior: "Mostly unplugged: goal cards, tool cards, a ‘be the agent’ game and a planning wall.",
    senior: "Thin-client stations, a sandboxed tool bench, an eval-writing station and a physical kill switch that stops a running agent.",
  },
  {
    key: "physical",
    name: "MOVE Kit",
    what: "Robots",
    junior: "Floor robots for Classes 1–2; block-coded rovers for 3–5; a gripper and camera for 6–8; mats and an arena.",
    senior: "A ROS-ready mobile robot, a 4–6 axis desktop arm, a conveyor with vision inspection and a certified emergency stop.",
  },
] as const;

export const LAB_SAFETY: Record<LabKey, string[]> = {
  spark: ["A floor arena boundary for moving robots", "No mains-powered moving parts", "Supervised tool use only", "6–10 sockets on one circuit, with a UPS for the Edge"],
  builders: [
    "A hazard analysis signed before the lab opens",
    "A machine-zone barrier and eye protection",
    "A mushroom-head emergency stop at the entry",
    "No learned model anywhere in a safety chain",
    "An isolated supply for the machine zone",
  ],
};

/** Draft specification sheets (full sheets: Jan–Mar 2027). Rows: label, Spark Lab, Builders Lab. */
export const SPEC_ROWS: { label: string; spark: string; builders: string }[] = [
  { label: "Room", spark: "200–500 sq ft, or a shared classroom with a lockable store. Natural light; one power wall.", builders: "600–1,000 sq ft; a defined machine zone with floor marking; a separate store." },
  { label: "Power", spark: "6–10 sockets on one circuit; a UPS for the Edge; no three-phase supply needed.", builders: "A dedicated circuit; a UPS for the Edge; an isolated supply for the machine zone with an emergency stop at the entry." },
  { label: "Network", spark: "None required. The Edge brings its own Wi-Fi; an uplink is optional, for sync.", builders: "The Edge’s own Wi-Fi; an optional uplink; a wired point for the simulation station." },
  { label: "Compute", spark: "1 Flywheel Edge S; 8–20 shared stations (your existing devices are fine).", builders: "1 Flywheel Edge B; 15–25 stations; 1 simulation workstation." },
  { label: "KNOW", spark: "Sensor packs ×6; data-logger boards ×6; a weather station; printed data card sets.", builders: "Data loggers; camera modules; a labelling station; a small on-device classifier board." },
  { label: "MAKE", spark: "Camera, tripod, microphone, lighting, drawing tablet; storyboard and brief cards.", builders: "Capture-and-edit station; audio panels; consent and rights workflow; provenance exercise." },
  { label: "DO", spark: "Unplugged agent card sets; a planning wall; a verifier role-play kit.", builders: "Agent bench; sandboxed tool bench; eval-writing station; a physical kill switch." },
  { label: "MOVE", spark: "Floor robots ×4 (Classes 1–2); block-coded rovers ×6 with line, distance and colour sensors; grippers and cameras ×3 (Classes 6–8); mats and arena.", builders: "ROS-ready mobile robots ×2; 4–6 axis desktop arm ×1–2; conveyor with a vision-inspection cell; hazard-analysis board; certified emergency stop." },
  { label: "Furniture", spark: "Low tables; a lockable charging trolley; a display wall.", builders: "Benches for teams of 4–6; a machine-zone barrier; a project store." },
  { label: "Teachers", spark: "3 at C2 and 1 lead teacher at C3. The lab does not open without them.", builders: "4 at C2 and 2 at C3, one certified in Physical AI. The lab does not open without them." },
  { label: "Indicative price", spark: "Build ₹1–6 lakh, or Lab-as-a-Service ₹0.4–1.8 lakh a year.", builders: "Build ₹8–25 lakh, or Lab-as-a-Service ₹2.5–7 lakh a year." },
];

export const LAB_RULE = "No lab is commissioned until your teachers hold C2 and at least one holds C3.";

export const EDGE_POINTS = [
  { title: "Works with the internet unplugged", line: "Lessons run on the Edge in the room. It syncs when a link appears." },
  { title: "Children’s work stays in the building", line: "Processing on the Edge; nothing leaves without consent." },
  { title: "A budget the principal sets", line: "AI use per class is capped, so next year’s cost is a number you choose." },
  { title: "Built for power cuts", line: "A battery buffer and its own Wi-Fi. Edge S for Classes 1–8, Edge B for 9–12." },
];

/* ---------- School Manager ---------- */

export const MANAGER_FEATURES = [
  { title: "Rosters", line: "Classes, sections and teachers, set up once a year." },
  { title: "Teacher-owned accounts", line: "From Class 6, every student account is owned by a teacher until 18. None for Classes 1–5." },
  { title: "Consent ledger", line: "Verified parent consent, logged and revocable, before any data is saved." },
  { title: "Zero-touch kit setup", line: "Edge and kits arrive set up for your classes. Plug in and teach." },
  { title: "Offline sync", line: "Work saves on the Edge and syncs when the internet is back." },
  { title: "Per-class AI budgets", line: "The principal sets how much AI each class can use. It stops at the cap." },
  { title: "Classroom view, lock and hand-back", line: "The teacher sees every screen, pauses the class and hands work back." },
  { title: "Asset register", line: "Every robot, kit and device, with its warranty, in one list for audit." },
];

/* ---------- The Flywheel Compact ---------- */

export const COMPACT = [
  { n: "01", title: "A timetable slot", school: "A named period each week per band, protected in the timetable.", us: "Content that fits that slot exactly. No preparation beyond the lesson kit." },
  { n: "02", title: "Named teachers", school: "At least three teachers released for certification, with one lead teacher to C3.", us: "C1 free for every teacher; C2 included; C3 taught and assessed within the first two terms." },
  { n: "03", title: "A named owner", school: "One person accountable for the programme, with the authority to escalate.", us: "One named partner engineer and one AI Flywheel contact, with a published response time." },
  { n: "04", title: "Consent and safety", school: "Parent consent collected before any data; the lab safety rules enforced.", us: "The consent ledger, the guarded tutor, the hazard analysis and the audit trail." },
  { n: "05", title: "Participation", school: "Entry into the termly Flywheel Day and the annual Challenge.", us: "The event kit, the judging, the fixtures and the recognition." },
  { n: "06", title: "Honesty", school: "Outcomes reported as they are, including when they are poor.", us: "A termly report by class, level and stage, and a joint review when the numbers disappoint." },
];

export const GO_LIVE = [
  { days: "Days 0–10", gate: "G1", name: "Readiness", what: "Compact signed, owner named, teacher list fixed, timetable slot confirmed in writing.", pass: "No slot, no owner, no teachers: the project does not start." },
  { days: "Days 10–25", gate: "G2", name: "Site", what: "Site survey of power, network, room, storage and safety. Lab layout approved.", pass: "Electrical and safety sign-off." },
  { days: "Days 15–45", gate: "G3", name: "Capacity", what: "Every named teacher completes C1. The C2 cohort starts; the lead teacher begins C3.", pass: "All named teachers at C1; C2 cohort at least half-way." },
  { days: "Days 35–55", gate: "G4", name: "Install", what: "Lab fitted, Edge installed, kits counted, School Manager set up, consent collected.", pass: "Functional test passed; asset register complete." },
  { days: "Days 55–70", gate: "G5", name: "Teaching", what: "Two co-taught lessons per band with a Master Trainer; your teacher runs the third alone.", pass: "Observed lesson passed; C2 awarded." },
  { days: "Days 70–85", gate: "G6", name: "Live", what: "Students’ first assessed work and portfolio entries; a parent session; Flywheel Day booked.", pass: "First credentials issued; kill switch and safety drill tested." },
  { days: "Days 85–90", gate: "", name: "Handover", what: "Termly report dates agreed, support path confirmed, year-two plan outlined.", pass: "" },
];

export const PAID_PROMISE = "Your partner is paid when your first credentials are issued, not when the boxes arrive.";

/* ---------- Pricing (Indicative, excl. GST) ---------- */

export const PRICE_BOOK: { item: string; who: string; basis: string; price: string }[] = [
  { item: "Curriculum licence: Play and Spark", who: "Classes 1–5", basis: "per student a year", price: "₹2,000–3,000" },
  { item: "Curriculum licence: Practitioner and Builders Club", who: "Classes 6–12", basis: "per student a year", price: "₹3,000–4,500" },
  { item: "Teacher C1 Aware", who: "Every teacher", basis: "per teacher", price: "Free" },
  { item: "Teacher C2 Practitioner", who: "Partnership teachers", basis: "per teacher", price: "Included" },
  { item: "Teacher C3 Builder (lead teacher)", who: "Lead teachers", basis: "per teacher", price: "₹18,000–30,000" },
  { item: "Spark Lab", who: "Classes 1–8", basis: "build, or Lab-as-a-Service a year", price: "₹1–6 lakh, or ₹0.4–1.8 lakh a year" },
  { item: "Builders Lab", who: "Classes 9–12 and ITI", basis: "build, or Lab-as-a-Service a year", price: "₹8–25 lakh, or ₹2.5–7 lakh a year" },
  { item: "Student credential, C2 and above", who: "Classes 6–12", basis: "per credential", price: "₹300–800" },
];

export const TYPICAL_SCHOOL = "A typical 600-student school in year 3: about ₹16–24 lakh all-in a year.";

export const WAYS_TO_PAY = [
  { title: "Per-student licence", line: "A yearly fee per student. The easiest way to start, with no lab.", best: "Curriculum first" },
  { title: "Capital build", line: "Buy the lab once, then pay the yearly curriculum licence.", best: "Schools with a capital budget or a grant" },
  { title: "Lab-as-a-Service", line: "One yearly fee over 3–5 years: kit, refresh, support, teacher certification and reporting.", best: "Most private schools" },
  { title: "State or district programme", line: "Funded per district, with reporting by level and stage.", best: "Government and aided schools" },
  { title: "CSR funding", line: "A company funds schools as a Mission Patron, with cost per school published.", best: "Schools a funder adopts" },
];

export const SCHEMES = ["Atal Tinkering Labs", "PM SHRI", "CBSE skill labs", "State missions", "CSR"];

/* ---------- Report, trust, objections ---------- */

/** Illustrative termly report row: Class 8B. */
export const REPORT_SAMPLE = {
  cls: "Class 8B",
  students: 31,
  rows: [
    { label: "At C1 Aware", n: 28, stage: null },
    { label: "At C2 in Generative (Make)", n: 11, stage: "generative" },
    { label: "At C2 in Agentic (Do)", n: 2, stage: "agentic" },
  ],
} as const;

export const TRUST_COMMITMENTS: { area: string; promise: string; status: Status }[] = [
  { area: "Data residency", promise: "All children’s data is stored in India.", status: "Live" },
  { area: "Training", promise: "Children’s work is never used to train AI models.", status: "Live" },
  { area: "Accounts", promise: "No AI accounts for Classes 1–5. Teacher-owned accounts from Class 6 until 18.", status: "Live" },
  { area: "Consent", promise: "Verified parent consent first, logged and revocable.", status: "Live" },
  { area: "Profiling", promise: "No tracking, profiling or advertising. Ever.", status: "Live" },
  { area: "Imagery", promise: "Photographs only with written consent. First name and class only.", status: "Live" },
  { area: "Retention", promise: "The portfolio is kept for the learner; raw logs are kept to a minimum.", status: "Live" },
  { area: "Audit", promise: "An annual independent audit, with a published summary.", status: "In progress" },
  { area: "Incidents", promise: "A written runbook, a named owner, and disclosure to the school.", status: "Live" },
  { area: "Machines", promise: "A hazard analysis before any machine enters a room, and a tested stop for every moving thing.", status: "Live" },
];

/* ---------- Teachers ---------- */

export const EDUCATOR_LADDER = [
  { code: "C1", name: "Aware", who: "Every teacher", cost: "Free", how: "Self-paced, in Tamil or English. A scenario quiz taken without AI.", tint: "#DCEBFB" },
  { code: "C2", name: "Practitioner", who: "Partnership teachers", cost: "Included in any partnership", how: "A logged use in lesson planning, plus the same task done without AI.", tint: "#FFE39A" },
  { code: "C3", name: "Builder", who: "Lead teachers", cost: "₹18,000–30,000 (Indicative)", how: "One unit through the gates, then an oral defence. Your licence to teach the Builders Club.", tint: "#D3EEEC" },
];

export const MIN_DOSE = "At least 12 taught hours plus in-class coaching for every level. Not a two-hour webinar.";

/* ---------- Government ---------- */

export const STATE_LADDER = [
  { n: "01", title: "Master Trainers in state institutes", line: "Certified inside the state’s own teacher-training institutes, so the capacity stays." },
  { n: "02", title: "Mother-tongue content", line: "Tamil first, then other Indian languages. Written, not translated after." },
  { n: "03", title: "Teachers to C1, then C2", line: "Every teacher to C1; a cohort to C2. Capacity before infrastructure." },
  { n: "04", title: "Spark Labs and vans", line: "Spark Labs in cluster schools; Mobile Flywheel Vans for the rest (coming 2028–29)." },
  { n: "05", title: "Builders Labs and ITI tracks", line: "For Classes 9–12 and ITIs, where the job outcome lands." },
  { n: "06", title: "Centres of Excellence", line: "They train the next generation of Master Trainers." },
  { n: "07", title: "Independent measurement, published", line: "Including the bad numbers. Credited to institutions, not to anyone in particular." },
];

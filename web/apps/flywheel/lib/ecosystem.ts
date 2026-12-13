/**
 * The AI Flywheel Education Ecosystem: twelve layers in four planes, as published on aiflywheel.in.
 * Public facts only. Status per layer is as on the site today (December 2026).
 * Prices are indicative planning bands in rupees, excl. GST: never quotes.
 */
import { siteHref } from "@flywheel/ui/sites";

export type EcoStatusKind = "live" | "partial" | "coming";
export type EcoStatus = { kind: EcoStatusKind; label: string };

const LIVE: EcoStatus = { kind: "live", label: "Live" };
const PARTIAL: EcoStatus = { kind: "partial", label: "Partial / in progress" };
const coming = (when: string): EcoStatus => ({ kind: "coming", label: `Coming ${when}` });

/** The one-MoU promise, used verbatim on the overview, home band and llms.txt. */
export const ECO_PROMISE = "One MoU, one accountable partner, one invoice: everything a school, college or state needs, from curriculum to machines to certified teachers to finance.";

/** Honesty line kept wherever the ecosystem is described. */
export const ECO_HONESTY = "The C1 to C5 framework is proposed and not yet externally validated. We will publish the pilot result, including what did not work.";

export const INDICATIVE_NOTE = "Indicative planning bands in rupees, excl. GST. Not a quote; confirmed per institution.";

export type PlaneKey = "spine" | "machine" | "people" | "trust";

export const PLANES: { key: PlaneKey; letter: string; name: string; line: string }[] = [
  { key: "spine", letter: "A", name: "The Spine", line: "What only we supply: the standard, the curriculum and the credential." },
  { key: "machine", letter: "B", name: "The Machine", line: "What you can see and touch: the appliance, kits, labs and software." },
  { key: "people", letter: "C", name: "The People", line: "What decides whether a lab is used or locked: teachers, access, community." },
  { key: "trust", letter: "D", name: "Trust & Trade", line: "What earns the right to be in a classroom, and makes it payable." },
];

export type Layer = {
  n: string;
  plane: PlaneKey;
  name: string;
  what: string;
  includes: string[];
  status: EcoStatus;
  note?: string;
  href: string;
  cta: string;
};

export const LAYERS: Layer[] = [
  {
    n: "01",
    plane: "spine",
    name: "Framework & Standard",
    what: "One vocabulary that a Class 6 child, a PhD supervisor and a chief executive can share.",
    includes: ["Four stages: Know, Make, Do, Move", "DRIVE, the method", "CORE, the governance", "Levels C1 to C5", "The Flywheel Check"],
    status: LIVE,
    note: "Published and taught today.",
    href: "/framework",
    cta: "Read the framework",
  },
  {
    n: "02",
    plane: "spine",
    name: "Curriculum & Content",
    what: "The same framework at every depth, from Class 1 to a 12-week professional cohort.",
    includes: ["School bands for Classes 1 to 12", "UG and PG credit courses and minors", "12-week professional cohorts", "Four Studio Playbooks as textbooks", "Unplugged, no-code and code tracks", "Teacher kits, lesson plans and rubrics"],
    status: PARTIAL,
    note: "School and agentic content done; the remaining Studio tracks are in progress.",
    href: "/programmes",
    cta: "See the programmes",
  },
  {
    n: "03",
    plane: "spine",
    name: "Assessment & Credentials",
    what: "A level is earned on real work, with one check taken without AI.",
    includes: ["Portfolio of real work, gates G1 to G6", "The check without AI, at every level", "Oral defence from C3 upward", "Open Badges 3.0 and a public verify page", "Reports by level and stage"],
    status: PARTIAL,
    note: "Verify page live; mapping to national credit levels (NCrF) in progress.",
    href: "/certifications",
    cta: "See certifications",
  },
  {
    n: "04",
    plane: "machine",
    name: "Machines & Kits",
    what: "One offline-first classroom appliance and four kits, one for each stage.",
    includes: ["Flywheel Edge S, B and C", "KNOW, MAKE, DO and MOVE kits", "Trolleys, racks, cases and arenas", "A published compatibility list"],
    status: coming("Apr–Jun 2027"),
    note: "Edge v1 reference design Apr–Jun 2027; kits Jul 2027 to Mar 2028.",
    href: "/ecosystem/machines",
    cta: "See Flywheel Edge and the kits",
  },
  {
    n: "05",
    plane: "machine",
    name: "Labs & Spaces",
    what: "A ladder, not a catalogue: from a corner of a classroom to a state centre.",
    includes: ["Spark Lab, Classes 1 to 8", "Builders Lab, Classes 9 to 12 and ITI", "Four Campus Studio Labs", "Centre of Excellence", "Mobile Flywheel Van"],
    status: coming("Jan–Mar 2027"),
    note: "Specification sheets published Jan–Mar 2027; the Mobile Flywheel Van in 2028–29.",
    href: "/ecosystem/labs",
    cta: "See the lab ladder",
  },
  {
    n: "06",
    plane: "machine",
    name: "Platform & Software",
    what: "AI Flywheel Studio: where work is built and the evidence for a level is kept.",
    includes: ["Model, Generative, Agentic and Robotic Studios", "Gate log, eval suite and kill-switch record", "Portfolio and one login", "Guarded tutor in learning mode", "Bridges to your LMS and ERP", "India data residency"],
    status: coming("Feb 2027"),
    note: "Agentic Studio early access opens at the Inevitable Summit, February 2027.",
    href: siteHref("studio", "/"),
    cta: "Visit AI Flywheel Studio",
  },
  {
    n: "07",
    plane: "machine",
    name: "Deploy, Manage & Control",
    what: "The console that lets a principal and an IT coordinator approve AI in the classroom.",
    includes: ["Rosters and teacher-owned accounts", "Parental consent ledger", "Zero-touch kit set-up", "Offline sync", "Token budgets per class", "Classroom view, lock and hand-back"],
    status: coming("Jul–Sep 2027"),
    note: "School & Campus Manager v1, Jul–Sep 2027.",
    href: "/ecosystem/manager",
    cta: "See the School & Campus Manager",
  },
  {
    n: "08",
    plane: "people",
    name: "Educators & Leaders",
    what: "Teachers certified to teach it, not just trained to attend.",
    includes: ["Flywheel Certified Educator, C1 to C3", "Faculty Flywheel", "Flywheel Master Trainer", "Leadership programme for boards and principals", "IT and lab technician certification"],
    status: PARTIAL,
    note: "Faculty Flywheel is offered today; the educator ladder scales with partners from 2027.",
    href: "/ecosystem/educators",
    cta: "See educator development",
  },
  {
    n: "09",
    plane: "people",
    name: "Access, Language & Inclusion",
    what: "Built for the hardest school, so every other school is easy.",
    includes: ["Tamil and English today; Indic languages next", "Offline-first and low-bandwidth", "Unplugged track for Classes 1 to 5", "Plain-words glossary with Tamil terms", "Assistive technology", "Girls-in-AI and rural access"],
    status: PARTIAL,
    note: "Tamil and English only today.",
    href: "/ecosystem/inclusion",
    cta: "See inclusion",
  },
  {
    n: "10",
    plane: "people",
    name: "Community, Challenge & Career",
    what: "Clubs, challenges and careers that make the work worth showing.",
    includes: ["Flywheel Day each term", "Inter-school Challenge", "Inter-college hackathon", "Builders Club and Kids camps", "Industry projects and apprenticeships", "Employer verify"],
    status: PARTIAL,
    note: "Challenges exist today; the career layer is new.",
    href: "/ecosystem/community",
    cta: "See community and careers",
  },
  {
    n: "11",
    plane: "trust",
    name: "CORE Governance, Safety & Sovereignty",
    what: "What earns the right to be in a classroom, stated plainly and published.",
    includes: ["No student AI accounts below Class 6", "Verifiable parental consent", "Student data stays in India", "Never used to train models", "Hazard analysis before any machine", "Annual audit, summary published"],
    status: PARTIAL,
    note: "Commitments published; the annual audit regime is being set up.",
    href: "/trust",
    cta: "Read the trust commitments",
  },
  {
    n: "12",
    plane: "trust",
    name: "Finance, Delivery & Partners",
    what: "One accountable partner, and a way to pay that fits your budget.",
    includes: ["Four ways to pay, including Lab-as-a-Service", "Scheme-funding map", "CAPEX or OPEX, EMI, GST invoices", "The Flywheel Compact and a 90-day go-live", "The Flywheel Partner Programme"],
    status: coming("Feb 2027"),
    note: "The partner programme launches in February 2027.",
    href: "/ecosystem/funding",
    cta: "See how institutions pay",
  },
];

/** Sub-pages of /ecosystem, in menu order. Used by the sub-navigation, sitemap and search. */
export const ECO_PAGES: { href: string; label: string; title: string; description: string }[] = [
  { href: "/ecosystem", label: "Overview", title: "The AI Flywheel Education Ecosystem", description: "Twelve layers in four planes, from curriculum to machines to certified teachers to finance, delivered under one MoU by one accountable partner." },
  { href: "/ecosystem/machines", label: "Edge & kits", title: "Flywheel Edge and the four kits", description: "Flywheel Edge, an offline-first classroom appliance in three variants, and the KNOW, MAKE, DO and MOVE kits. Indicative prices; coming 2027–28." },
  { href: "/ecosystem/labs", label: "Labs", title: "The lab ladder", description: "Spark Lab, Builders Lab, four Campus Studio Labs, a Centre of Excellence and the Mobile Flywheel Van, with footprint, contents and indicative prices." },
  { href: "/ecosystem/manager", label: "Manager", title: "School & Campus Manager", description: "Rosters, teacher-owned accounts, a parental consent ledger, zero-touch kit set-up, offline sync and per-class token budgets. Coming Jul–Sep 2027." },
  { href: "/ecosystem/educators", label: "Educators", title: "Educator and leader development", description: "Flywheel Certified Educator C1 to C3, Faculty Flywheel, Master Trainer, a leadership programme and technician certification. Minimum dose 12 taught hours." },
  { href: "/ecosystem/inclusion", label: "Inclusion", title: "Access, language and inclusion", description: "Mother tongue first, offline-first, an unplugged track for Classes 1 to 5, a plain-words glossary with Tamil terms, assistive technology and rural access." },
  { href: "/ecosystem/community", label: "Community", title: "Community, challenge and career", description: "Flywheel Day, inter-school and inter-college challenges, Builders Club, industry projects, a research agenda and employer verify." },
  { href: "/ecosystem/funding", label: "Funding", title: "How an institution pays", description: "Four routes: per-student licence, capital build, Lab-as-a-Service over 3 to 5 years, or a state or CSR programme. Scheme mapping, EMI and GST invoices." },
  { href: "/ecosystem/compact", label: "Compact", title: "The Flywheel Compact", description: "Six mutual commitments and a 90-day go-live in six gates, G1 Readiness to G6 Live. The credential is awarded by AI Flywheel alone." },
  { href: "/ecosystem/measurement", label: "Measurement", title: "Measurement by level and stage", description: "We count people by level and stage, not enrolments: the institution dashboard, a termly report and a quarterly rhythm." },
];

/** Partner routes built alongside the ecosystem (pre-agreed). Used by the sitemap and search. */
export const PARTNER_ROUTES: { href: string; title: string; description: string }[] = [
  { href: "/partner-program", title: "Flywheel Partner Programme", description: "Deliver the AI Flywheel Education Ecosystem in your region. Five partner types, three tiers, recertified each year on outcomes. Launches February 2027." },
  { href: "/partner-program/authorised", title: "Flywheel Authorised Partner", description: "Sell the curriculum licence and Spark Labs, run the School Flywheel Check and demo lessons, and give first-line support." },
  { href: "/partner-program/premium", title: "Flywheel Premium Partner", description: "Everything an Authorised Partner does, plus Builders Labs, Campus Studio Labs, Lab-as-a-Service and state programmes." },
  { href: "/partner-program/learning", title: "Flywheel Learning Partner", description: "Deliver teacher and faculty certification to C2 and C3, run cohorts, host Master Trainers and deliver the leadership programme." },
  { href: "/partner-program/ecosystem", title: "Flywheel Ecosystem Partner", description: "Have your hardware, content or tools certified onto the compatibility list and into lab specifications." },
  { href: "/partner-program/country", title: "Flywheel Country Partner", description: "Lead the AI Flywheel Education Ecosystem in one country: sell, finance, install, support and localise." },
  { href: "/partners", title: "Find a partner", description: "Find a Flywheel partner near you, and the campuses that partner with AI Flywheel." },
  { href: "/employers", title: "For employers", description: "Check a candidate's AI Flywheel credential, offer industry projects and apprenticeships, and hire on evidence of real work." },
];

/* ---------- Overview ---------- */

export const AUDIENCES = [
  { who: "Schools", line: "Classes 1 to 12, from an unplugged Spark Lab to a Builders Lab.", href: siteHref("schools", "/ecosystem"), cta: "AI Flywheel at Schools", external: true },
  { who: "Colleges and universities", line: "Credit courses, Faculty Flywheel and Campus Studio Labs under one MoU.", href: "/higher-education", cta: "Higher Education" },
  { who: "States and departments", line: "District programmes, Mobile Flywheel Vans and reporting by level and stage.", href: "/government", cta: "Government" },
] as const;

export const JOIN_STEPS = [
  { t: "Check", d: "A free Flywheel Check of where your people stand.", href: "/check" },
  { t: "Demo", d: "A demo lesson with your own students or faculty." },
  { t: "Pilot", d: "One term, in one grade band or one department." },
  { t: "Partnership", d: "One MoU and the Flywheel Compact, with one accountable partner.", href: "/ecosystem/compact" },
  { t: "Lab", d: "The right rung of the lab ladder, quoted openly.", href: "/ecosystem/labs" },
  { t: "Go-live", d: "Ninety days, six gates. Live when the first credentials are issued.", href: "/ecosystem/compact#go-live" },
];

/* ---------- Machines ---------- */

export const EDGE_VARIANTS = [
  { name: "Edge S", for: "Spark Lab · Classes 1 to 8", capability: "Small language and speech models; serves the curriculum; about 20 sessions at once. No model training.", price: "₹60,000–90,000" },
  { name: "Edge B", for: "Builders Lab · Classes 9 to 12, ITIs", capability: "Adds vision, small-model fine-tuning and an agent sandbox; about 40 sessions at once.", price: "₹1.6–2.4 lakh" },
  { name: "Edge C", for: "Campus · colleges and universities", capability: "A multi-GPU node for training runs, simulation, robot fleet services and research.", price: "₹6–18 lakh" },
];

export const EDGE_INSIDE = [
  { t: "Models", d: "A curated set of small open models for language, speech and vision, including an Indic-capable model. Refreshed each quarter with a signed manifest." },
  { t: "Curriculum", d: "Your licensed bands, pre-loaded, with lesson media, Studio Lab assets and an offline glossary in English and Tamil." },
  { t: "Studio, offline", d: "AI Flywheel Studio in local mode: gate log, eval runner and a portfolio store that syncs later." },
  { t: "Management", d: "The School Manager agent: rosters, consent ledger, class token budgets, classroom lock and hand-back, asset record." },
  { t: "Guardrails", d: "A guarded tutor, age-banded content filters, no outbound student data without consent, and a full local audit log." },
  { t: "Network and power", d: "Its own Wi-Fi access point; works fully air-gapped. A battery buffer for power cuts; no moving parts in Edge S." },
];

export const KITS = [
  {
    key: "KNOW",
    name: "Data & sensing kit",
    stage: "Foundation · the floor",
    color: "#3B4BA8",
    junior: "Sensor pack, data-logging board, classroom weather station, printed data cards.",
    senior: "Adds microcontroller data loggers, a camera module, a small edge board and a labelling station.",
    campus: "A multi-node sensor mesh, campus data exercises, Indic evaluation-set tooling and a small GPU node.",
    price: "₹25,000–6 lakh",
  },
  {
    key: "MAKE",
    name: "Creator kit",
    stage: "Generative · table stakes",
    color: "#B8306F",
    junior: "Camera, tripod, microphone, green screen, lighting, drawing tablet, storyboard cards.",
    senior: "Adds a capture-and-edit station, audio panels, a voice-consent workflow and rights-ledger templates.",
    campus: "Full creator stations, 3D capture, a render node and synthetic-data generation.",
    price: "₹40,000–8 lakh",
  },
  {
    key: "DO",
    name: "Agent bench",
    stage: "Agentic · the value frontier",
    color: "#D98B0B",
    junior: "Mostly unplugged: goal cards, tool cards, a verifier role-play and the “be the agent” game.",
    senior: "Thin-client stations into the Edge, a sandboxed tool bench, an eval-writing station and a physical kill switch that stops a running agent.",
    campus: "Agent workstations, a multi-agent orchestration lab, an observability wall and a red-team bench.",
    price: "₹30,000–10 lakh",
  },
  {
    key: "MOVE",
    name: "Machine kit",
    stage: "Physical · the industrial frontier",
    color: "#13827F",
    junior: "Floor robots for Classes 1 to 2, block-coded rovers with sensors for 3 to 5, grippers and cameras for 6 to 8, mats and safety barriers.",
    senior: "A ROS-ready mobile robot, a desktop arm, a conveyor with vision inspection, a simulation station and a certified emergency stop.",
    campus: "Cobot arm, mobile manipulator, quadruped, indoor drone cage, motion capture and a safety-fenced cell.",
    price: "₹60,000–60 lakh",
  },
];

export const KIT_RULES = [
  { t: "Every kit maps to Studio Labs", d: "Each item is there because a named lab in the curriculum needs it. Nothing is there for the photograph." },
  { t: "Unplugged, no-code, code", d: "Every lab has all three tiers. A school with no devices still teaches the same idea at the same level." },
  { t: "The simplest body that does the job", d: "A rover with a hazard analysis teaches more about physical AI than a humanoid. Big machines go to campuses with a research case." },
  { t: "Certified, not exclusive", d: "We publish a compatibility list. If your robots are on it, they run our curriculum. No forced replacement." },
];

/* ---------- Labs ---------- */

export type LabRung = {
  name: string;
  tiers?: string;
  for: string;
  footprint: string;
  inside: string;
  certifies: string;
  teachers: string;
  build: string;
  laas: string;
  status: EcoStatus;
  href?: string;
};

export const LAB_LADDER: LabRung[] = [
  {
    name: "Spark Lab",
    tiers: "Starter · Standard · Advanced",
    for: "Classes 1 to 8",
    footprint: "200–500 sq ft, or a shared classroom with a lockable store",
    inside: "Edge S; KNOW and MOVE kits at junior tier; unplugged card sets; a MAKE corner; 8–20 shared stations (your existing devices are fine); a charging trolley.",
    certifies: "C1 Aware; C2 Practitioner in Generative for Classes 6 to 8",
    teachers: "3 at C2, 1 lead at C3",
    build: "₹1–6 lakh",
    laas: "₹0.4–1.8 lakh",
    status: coming("Jan–Mar 2027"),
  },
  {
    name: "Builders Lab",
    for: "Classes 9 to 12, ITI, polytechnic",
    footprint: "600–1,000 sq ft, with a marked machine zone",
    inside: "Edge B; all four kits at senior tier; ROS-ready rover and desktop arm; vision-inspection cell; agent bench with a physical kill switch; simulation station; safety barriers.",
    certifies: "C2 across all four stages; C3 Builder in one stage through a capstone",
    teachers: "4 at C2, 2 at C3 (one in physical AI)",
    build: "₹8–25 lakh",
    laas: "₹2.5–7 lakh",
    status: coming("Jan–Mar 2027"),
  },
  {
    name: "Campus Studio Lab",
    tiers: "Model · Generative · Agentic · Robotic",
    for: "UG, PG and faculty",
    footprint: "800–1,500 sq ft each",
    inside: "Edge C; one studio's full stack and its Studio licence; department-specific kit; eval and observability walls; project bays for teams of four to six.",
    certifies: "C3 Builder in that stage, on its life cycle; C4 for faculty",
    teachers: "2 faculty at C3, 1 at C4",
    build: "₹15–80 lakh",
    laas: "₹5–22 lakh",
    status: coming("Jan–Mar 2027"),
    href: "/campus-labs",
  },
  {
    name: "Centre of Excellence",
    for: "Universities, states and GCCs",
    footprint: "2,500–6,000 sq ft",
    inside: "All four Campus Studio Labs; shared compute; a safety-fenced robotic cell; motion capture; a research and industry-project office; a Master Trainer cohort room.",
    certifies: "C3 to C5; research output; Master Trainers",
    teachers: "6 at C3, 3 at C4, 1 at C5",
    build: "₹1.5–10 crore",
    laas: "₹40 lakh–2.5 crore",
    status: coming("Jan–Mar 2027"),
  },
  {
    name: "Mobile Flywheel Van",
    for: "Rural clusters and government schools",
    footprint: "One vehicle, 12–20 schools on a termly rotation",
    inside: "Edge S or B; folding stations; junior KNOW and MOVE kits; a generator and battery bank; a Master Trainer on board.",
    certifies: "C1 for all; C2 for a selected cohort in each cluster",
    teachers: "1 Master Trainer on board",
    build: "₹35–60 lakh",
    laas: "₹12–20 lakh",
    status: coming("2028–29"),
  },
];

export const CAMPUS_LABS = [
  { name: "Agentic Studio Lab", stage: "Do · ADLC", color: "#D98B0B", note: "Opens first", area: "800–1,200 sq ft", kit: "Agent workstations, a multi-agent orchestration bench, an observability wall, a red-team bench.", price: "₹15–45 lakh · ₹5–13 lakh a year", href: "/campus-labs/agentic" },
  { name: "Model Studio Lab", stage: "Know · MDLC", color: "#3B4BA8", area: "800–1,200 sq ft", kit: "A data platform bench, golden-set authoring, a bake-off rig, Indic evaluation tooling.", price: "₹20–60 lakh · ₹6–17 lakh a year", href: "/campus-labs/model" },
  { name: "Generative Studio Lab", stage: "Make · GDLC", color: "#B8306F", area: "900–1,400 sq ft", kit: "Creator stations, an audio booth, 3D capture, a render node, a rights-ledger and provenance bench.", price: "₹18–55 lakh · ₹5–15 lakh a year", href: "/campus-labs/generative" },
  { name: "Robotic Studio Lab", stage: "Move · RDLC", color: "#13827F", note: "Opens last", area: "1,200–1,500 sq ft", kit: "A cobot arm, a mobile manipulator, an indoor drone cage, motion capture, a safety-fenced cell. Needs a safety engineer.", price: "₹35–80 lakh · ₹10–22 lakh a year", href: "/campus-labs/robotic" },
];

export const COMMISSIONING_RULE = "No lab is commissioned until its teachers are certified and the first credentials are issued.";

/* ---------- Manager ---------- */

export const MANAGER_FEATURES = [
  { t: "Rosters", d: "Classes, sections and teachers, imported once and kept in step with your ERP." },
  { t: "Teacher-owned accounts", d: "No student AI accounts below Class 6. Teachers own the accounts until a learner turns 18." },
  { t: "Parental consent ledger", d: "Verifiable consent collected before any data, logged, and revocable by the parent." },
  { t: "Zero-touch kit set-up", d: "Edge and kits arrive pre-enrolled. Plug in, and the lab knows its classes." },
  { t: "Offline sync", d: "Lessons run with the internet unplugged. Work syncs when a link appears." },
  { t: "Token budgets per class", d: "The principal sets what AI may cost, per class, enforced at the Edge. No surprise bill." },
  { t: "Classroom view, lock and hand-back", d: "The teacher sees every screen, locks the room for a talk, and hands work back." },
  { t: "Asset register and warranty", d: "Every machine serialised, with its warranty, service history and refresh date." },
];

/* ---------- Educators ---------- */

export const EDUCATOR_LADDER = [
  { name: "Flywheel Certified Educator · C1", who: "Every teacher", what: "Self-paced, free.", by: "Self-paced", cert: "Automated quiz", price: "Free" },
  { name: "Flywheel Certified Educator · C2", who: "Teachers in a partnered school", what: "Included in any partnership.", by: "Partner trainer", cert: "AI Flywheel assessor", price: "Included" },
  { name: "Flywheel Certified Educator · C3", who: "Lead teachers", what: "The licence to teach the Builders Club and credit courses.", by: "Master Trainer", cert: "AI Flywheel assessor and an oral defence", price: "Licence" },
  { name: "Faculty Flywheel", who: "College and university faculty", what: "Faculty development to C1, C2 and C3.", by: "AI Flywheel faculty or an Elite partner", cert: "AI Flywheel", href: "/faculty" },
  { name: "Flywheel Master Trainer", who: "Those who train others", what: "Train-the-trainer.", by: "AI Flywheel only", cert: "AI Flywheel" },
  { name: "Leadership programme", who: "Boards and principals", what: "Two days, then a 90-day review.", by: "AI Flywheel or an Elite partner", cert: "Attendance and a 90-day review" },
  { name: "IT and lab technician", who: "Lab and IT staff", what: "Run, maintain and keep the lab safe.", by: "Partner", cert: "Partner, audited by us" },
];

/* ---------- Inclusion ---------- */

export const INCLUSION = [
  { t: "Mother tongue first", d: "Tamil and English today, with a sequenced roadmap for more Indian languages.", status: PARTIAL },
  { t: "Offline-first", d: "Every lesson runs with no internet, every lab with intermittent power, every assessment on a shared device.", status: coming("Apr–Jun 2027") },
  { t: "Unplugged track", d: "Classes 1 to 5 learn AI with cards, floor robots and stories. No student accounts, no data collected. It serves schools with no devices too.", status: PARTIAL },
  { t: "Plain-words glossary", d: "The core terms in plain English, with Tamil equivalents.", status: LIVE, href: "/glossary" },
  { t: "Assistive technology", d: "Support for vision, hearing, speech and motor needs, tested with learners who use it.", status: PARTIAL },
  { t: "Girls in AI and rural access", d: "Access programmes for girls and rural schools, and the Mobile Flywheel Van (2028–29) for clusters with no lab.", status: PARTIAL, href: "/scholarships" },
];

/* ---------- Community ---------- */

export const COMMUNITY = [
  { t: "Flywheel Day", d: "A school-wide day each term to show what was built.", status: PARTIAL },
  { t: "Inter-school Challenge", d: "An annual challenge between schools, run as one real turn.", status: PARTIAL },
  { t: "Inter-college hackathon", d: "Run as one DRIVE turn, with finals at the Inevitable Summit, week of 8 February 2027.", status: LIVE, href: "/challenges" },
  { t: "Builders Club and Kids camps", d: "Weekend clubs and holiday camps through AI Flywheel Kids.", status: PARTIAL, href: siteHref("schools", "/") },
  { t: "Industry projects and apprenticeships", d: "Real problems from GCCs and MSMEs become C3 capstones and apprenticeships.", status: PARTIAL },
  { t: "A research agenda", d: "One hundred open questions for faculty and scholars to take on.", status: PARTIAL, href: "/research/report" },
  { t: "Employer verify", d: "Employers check a credential in one click and see the real work behind it.", status: PARTIAL, href: "/employers" },
];

/* ---------- Funding ---------- */

export const PAY_ROUTES = [
  { route: "Per-student licence", shape: "An annual licence, per learner", best: "Private schools starting with curriculum only" },
  { route: "Capital build", shape: "A one-time lab build, then annual content", best: "Institutions with a capital head or a scheme grant" },
  { route: "Lab-as-a-Service", shape: "One annual fee over 3 to 5 years, all-inclusive", best: "Most private schools and colleges" },
  { route: "State or CSR programme", shape: "Funded by a state or CSR budget, per district", best: "Government schools and state missions" },
];

export const LAAS_INCLUDES = ["Kit and the Flywheel Edge", "Refresh during the term", "Support and spares", "Curriculum licence", "Teacher certification", "Termly reporting", "Buyback at the end of term"];

export const SCHEMES = [
  { t: "Atal Tinkering Labs", d: "School tinkering labs" },
  { t: "PM SHRI", d: "Model schools" },
  { t: "CBSE skill labs", d: "Skill education" },
  { t: "AICTE NEAT", d: "Ed-tech for higher education" },
  { t: "IndiaAI FutureSkills", d: "AI skilling" },
  { t: "State missions", d: "State skilling and school missions" },
  { t: "CSR", d: "Company CSR budgets" },
  { t: "NCrF", d: "National credit framework" },
];

/* ---------- Compact ---------- */

export const COMPACT = [
  { you: "A timetable slot: a named period each week per band, protected.", us: "Content that fits that slot exactly, with no preparation beyond the lesson kit." },
  { you: "Named teachers: at least three released for certification, one lead teacher to C3.", us: "C1 free for every teacher; C2 included; C3 delivered and assessed within two terms." },
  { you: "A named owner, accountable for the programme, with authority to escalate.", us: "One named partner engineer and one AI Flywheel contact, with a published response time." },
  { you: "Consent and safety: parental consent before any data; lab safety rules enforced.", us: "The consent ledger, the guarded tutor, the hazard analysis and the audit trail." },
  { you: "Participation in the termly Flywheel Day and the annual Challenge.", us: "The event kit, the judging, the fixtures and the recognition." },
  { you: "Honesty: outcomes reported as they are, including when they are poor.", us: "A termly report by class, level and stage, and a joint review when numbers disappoint." },
];

export const GO_LIVE = [
  { days: "0–10", what: "Compact signed; owner named; baseline survey; teacher list fixed; timetable slot confirmed in writing.", gate: "G1", name: "Readiness", pass: "No slot, no owner, no teachers: the project does not start." },
  { days: "10–25", what: "Site survey of power, network, room, storage and safety. Lab layout approved; order placed by the partner.", gate: "G2", name: "Site", pass: "Electrical and safety sign-off." },
  { days: "15–45", what: "Every teacher completes C1; the C2 cohort starts; the lead teacher begins C3.", gate: "G3", name: "Capacity", pass: "All named teachers at C1; C2 cohort at least half-way." },
  { days: "35–55", what: "Lab fitted; Edge installed; kits inventoried; School Manager configured; consent collected.", gate: "G4", name: "Install", pass: "Functional test passed; asset register complete." },
  { days: "55–70", what: "Two co-taught lessons per band with a Master Trainer; the teacher runs the third alone, observed.", gate: "G5", name: "Teaching", pass: "Observed lesson passed; C2 awarded." },
  { days: "70–90", what: "Students' first assessed work and portfolio entries; a parent session; Flywheel Day scheduled; handover.", gate: "G6", name: "Live", pass: "First credentials issued; kill switch and safety drill tested." },
];

export const SIGNATORIES = [
  { doc: "Commercial agreement", who: "Institution and partner" },
  { doc: "The Flywheel Compact", who: "Institution, partner and AI Flywheel (three-way)" },
  { doc: "Data processing and consent", who: "Institution and AI Flywheel" },
  { doc: "Credential authority", who: "AI Flywheel alone. Never delegated." },
];

/* ---------- Measurement ---------- */

export const DASHBOARD = [
  { t: "People by level × stage", d: "The headline: C1 to C5 across Know, Make, Do and Move." },
  { t: "Movement this term", d: "How many rose a level. The number that can fall." },
  { t: "Teachers certified", d: "C1, C2 and C3, and the ratio of certified teachers to students." },
  { t: "Turns completed", d: "Real projects reaching gate G6, by band." },
  { t: "Check-without-AI pass rate", d: "The integrity measure: it shows the tutor is not doing the learning." },
  { t: "Lab utilisation", d: "Periods used against periods timetabled." },
  { t: "Lowest pillar", d: "Which of DRIVE, CORE or the data floor is holding you back." },
];

/* ---------- Trust ---------- */

export const TRUST_COMMITMENTS: { area: string; commitment: string; status?: "Proposed" }[] = [
  { area: "Data residency", commitment: "All student data stays in India; tenants pinned to India.", status: "Proposed" },
  { area: "Training", commitment: "Student work is never used to train models." },
  { area: "Accounts", commitment: "No student AI accounts below Class 6; teacher-owned accounts until 18." },
  { area: "Consent", commitment: "Verifiable parental consent, logged and revocable.", status: "Proposed" },
  { area: "Profiling", commitment: "No tracking, profiling or advertising aimed at students, ever." },
  { area: "Imagery", commitment: "Photographs only with written consent." },
  { area: "Retention", commitment: "The portfolio is kept for the learner; raw logs are minimised.", status: "Proposed" },
  { area: "Audit", commitment: "An annual third-party audit, with a published summary.", status: "Proposed" },
  { area: "Incidents", commitment: "A runbook, a named owner, and disclosure to the institution.", status: "Proposed" },
  { area: "Machines", commitment: "A hazard analysis before deployment; a tested stop for every moving thing.", status: "Proposed" },
];

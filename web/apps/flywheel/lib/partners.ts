/**
 * The Flywheel Partner Programme: public, partner-facing content only.
 * Source: AI Flywheel Education Ecosystem, Part Five (The Channel). Internal economics and margins
 * are never published here. Status: opens February 2027 at the Inevitable Summit.
 */

export const PROGRAMME_STATUS = {
  opens: "February 2027",
  where: "the Inevitable Summit",
  line: "Opens February 2027 at the Inevitable Summit. Founding partners by application.",
} as const;

/** The promise the programme exists to keep. */
export const PARTNER_PROMISE = "One accountable local partner per institution. One invoice. Everything in the box. The same standard in Madurai, Nashik or Abu Dhabi.";

export const PRINCIPLES: { t: string; d: string }[] = [
  { t: "Certify capability, not revenue", d: "Tiers are earned on levels produced, go-live rate and renewal. No tier has a revenue target." },
  { t: "AI Flywheel alone awards levels", d: "Partners deliver, prepare and coach. Assessment and award stay with us, at every tier, in every country." },
  { t: "Paid on outcomes", d: "Your margin releases at G6, when the first credentials are issued, not at installation." },
  { t: "Your annuity is yours", d: "Consumables, spares, support and refresh belong to the partner by design." },
  { t: "One accountable partner", d: "Each institution has one partner. We stand behind you, never beside you in the room." },
  { t: "Recertified every year", d: "Tiers are re-earned annually on the same measures. A tier that cannot be lost is a badge, not a standard." },
];

export type PartnerSlug = "authorised" | "premium" | "learning" | "ecosystem" | "country";
export type PartnerCode = "FAP" | "FPP" | "FLP" | "FEP" | "FCP";

export type PartnerType = {
  slug: PartnerSlug;
  code: PartnerCode;
  name: string;
  /** Short scope line, e.g. "District level". */
  scope: string;
  line: string;
  does: string[];
  mayNot: string[];
  who: string;
  earnsOn: string[];
  /** Rights outside the shared matrix. */
  extraRights?: string[];
  tierNote: string;
  description: string;
  /** Not yet open: shown instead of the founding-partner application. */
  invitation?: string;
};

export const PARTNER_TYPES: PartnerType[] = [
  {
    slug: "authorised",
    code: "FAP",
    name: "Flywheel Authorised Partner",
    scope: "District level",
    line: "Sell the curriculum licence and Spark Labs, run the Flywheel Check and demo lessons, and give first-line support.",
    does: ["Sell the curriculum licence and Spark Labs", "Run the School Flywheel Check and demo lessons", "Give first-line support to the schools you serve"],
    mayNot: ["Deliver Builders Labs or Campus Studio Labs", "Deliver C3 teacher certification", "Award any level or credential"],
    who: "Local STEM vendors and education IT resellers with school relationships in their district.",
    earnsOn: ["Resale of the curriculum licence and kit", "Installation fees", "A support annuity on every school you serve"],
    tierNote: "From Certified, you may deliver teacher certification to C2.",
    description: "Become a Flywheel Authorised Partner: sell the AI Flywheel curriculum licence and Spark Labs in your district, run Flywheel Checks and demo lessons, and support your schools.",
  },
  {
    slug: "premium",
    code: "FPP",
    name: "Flywheel Premium Partner",
    scope: "State level",
    line: "Everything an Authorised Partner does, plus Builders Labs, Campus Studio Labs, Lab-as-a-Service contracts and state tenders.",
    does: ["Everything an Authorised Partner does", "Build Builders Labs and Campus Studio Labs", "Run Lab-as-a-Service contracts", "Bid for state tenders"],
    mayNot: ["Certify Master Trainers", "Award any level or credential"],
    who: "Regional integrators and established lab builders with a balance sheet for working capital.",
    earnsOn: ["Licence and lab-build margin, rising with tier", "Lab-as-a-Service annuity", "Installation and commissioning services", "Spares, support and refresh"],
    tierNote: "At Elite you may run a Centre of Excellence build, deliver faculty C3 and host Master Trainer cohorts.",
    description: "Become a Flywheel Premium Partner: build Builders Labs and Campus Studio Labs, run Lab-as-a-Service contracts and bid for state tenders, on one standard.",
  },
  {
    slug: "learning",
    code: "FLP",
    name: "Flywheel Learning Partner",
    scope: "People, not boxes",
    line: "Deliver teacher and faculty certification to C2 and C3, run cohorts, host Master Trainers and deliver the leadership programme.",
    does: ["Deliver teacher and faculty certification to C2 and C3", "Run cohorts", "Host Master Trainers", "Deliver the leadership programme"],
    mayNot: ["Sell hardware or labs", "Award any level or credential"],
    who: "Teacher-training organisations, skilling companies and universities.",
    earnsOn: ["A per-learner delivery fee", "A share of cohort revenue", "Event fees"],
    tierNote: "At Elite you may host Master Trainer cohorts.",
    description: "Become a Flywheel Learning Partner: deliver teacher and faculty AI certification to C2 and C3, run cohorts and host Master Trainers. AI Flywheel awards every level.",
  },
  {
    slug: "ecosystem",
    code: "FEP",
    name: "Flywheel Ecosystem Partner",
    scope: "Products, not projects",
    line: "Get your hardware, content or tools certified onto the compatibility list and into our lab specifications.",
    does: ["Submit hardware, content or tools for certification", "Appear on the compatibility list once certified", "Be written into Studio Lab and school lab specifications"],
    mayNot: ["Present yourself as delivering the AI Flywheel programme", "Award any level or credential"],
    who: "Robot makers, kit manufacturers, and content and assessment vendors.",
    earnsOn: ["Your own product revenue, pulled through our labs", "We take a listing royalty, agreed per product"],
    extraRights: ["Listing on the compatibility list", "Inclusion in lab specifications"],
    tierNote: "Tiers measure delivery, so most Ecosystem Partners stay on product certification, renewed each year.",
    description: "Become a Flywheel Ecosystem Partner: get your robots, kits, content or tools certified onto the AI Flywheel compatibility list and into lab specifications.",
  },
  {
    slug: "country",
    code: "FCP",
    name: "Flywheel Country Partner",
    scope: "One per market",
    line: "Lead rights in one country: sell, finance, install, support and localise, with sub-partners beneath you.",
    does: ["Sell, finance, install, support and localise in one country", "Appoint sub-partners under our tier structure", "Fund localisation, with our method and review"],
    mayNot: ["Alter the framework, the assessment or the credential", "Award any level or credential"],
    who: "Telcos, national integrators and sovereign education groups.",
    earnsOn: ["Every partner revenue stream, at country scale", "Financing margin on Lab-as-a-Service"],
    extraRights: ["Lead rights in one market, tied to annual volume and quality", "Co-branding: AI Flywheel, delivered by you"],
    tierNote: "Country Partners enforce our tier criteria on their sub-partners, audited by us every year.",
    description: "Flywheel Country Partners carry the AI Flywheel standard into one national market. By invitation, from 2028, once the first Indian institutions are live.",
    invitation: "By invitation, from 2028, once the first Indian institutions are live.",
  },
];

export function getPartnerType(slug: string) {
  return PARTNER_TYPES.find((t) => t.slug === slug);
}

export type Tier = { name: "Registered" | "Certified" | "Elite"; when: string; enter: string[]; hold: string; unlocks: string[] };

export const PARTNER_TIERS: Tier[] = [
  {
    name: "Registered",
    when: "Year 0",
    enter: ["Agreement signed", "Two staff at C2 and one at C3", "CORE and safety module passed", "Demo kit purchased"],
    hold: "Active delivery, plus CORE recertification every year.",
    unlocks: ["Price book and quote builder", "Deal registration", "Demo lesson rights", "Listing on Find a partner"],
  },
  {
    name: "Certified",
    when: "Typically year 1–2",
    enter: ["Five institutions live past G6", "80% go live within 90 days", "95% teacher certification per lab", "Zero safety or privacy incidents"],
    hold: "Re-earned every year on the same measures.",
    unlocks: ["Better margin", "Builders Lab and Campus Lab rights", "A co-marketing fund", "A named partner manager", "State-tender support"],
  },
  {
    name: "Elite",
    when: "Top decile only",
    enter: ["Twenty-five institutions live", "90% renewal", "A Master Trainer on staff", "A published case outcome", "Proven state-tender capability"],
    hold: "Reviewed every year and capped by region, so the badge stays scarce.",
    unlocks: ["Best margin", "Host Master Trainer cohorts", "Territory lead status", "Early access to new kits and Studios", "A seat on the partner advisory council"],
  },
];

/** ✓ = yes, – = no, or the minimum tier. Columns follow PARTNER_TYPES order: FAP, FPP, FLP, FEP, FCP. */
export type Right = "✓" | "–" | "Certified+" | "Elite";

export const RIGHTS: { right: string; v: [Right, Right, Right, Right, Right] }[] = [
  { right: "Sell the curriculum licence", v: ["✓", "✓", "–", "–", "✓"] },
  { right: "Spark Lab", v: ["✓", "✓", "–", "–", "✓"] },
  { right: "Builders Lab", v: ["–", "✓", "–", "–", "✓"] },
  { right: "Campus Studio Lab", v: ["–", "✓", "–", "–", "✓"] },
  { right: "Centre of Excellence", v: ["–", "Elite", "–", "–", "✓"] },
  { right: "Lab-as-a-Service contracts", v: ["–", "✓", "–", "–", "✓"] },
  { right: "Teacher C2 delivery", v: ["Certified+", "✓", "✓", "–", "✓"] },
  { right: "Teacher and faculty C3 delivery", v: ["–", "Elite", "✓", "–", "✓"] },
  { right: "Host Master Trainer cohorts", v: ["–", "Elite", "Elite", "–", "✓"] },
  { right: "Government tenders", v: ["–", "✓", "–", "–", "✓"] },
  { right: "Appoint sub-partners", v: ["–", "–", "–", "–", "✓"] },
  { right: "Award any credential", v: ["–", "–", "–", "–", "–"] },
];

export function rightsFor(code: PartnerCode) {
  const i = PARTNER_TYPES.findIndex((t) => t.code === code);
  return RIGHTS.map((r) => ({ right: r.right, value: r.v[i] }));
}

export const CAPABILITIES: { t: string; d: string; certify: string; audit: string }[] = [
  { t: "Diagnose", d: "Runs the Flywheel Check unaided, reads it back in the institution's language and recommends the right rung, even a smaller one.", certify: "An observed Check with a real institution, scored on a rubric", audit: "A mystery-shopper Check once a year" },
  { t: "Demonstrate", d: "Delivers the 45-minute demo lesson to real students, with their teachers watching.", certify: "Two observed demo lessons; video for remote regions", audit: "Demo-to-pilot conversion" },
  { t: "Design & quote", d: "A correct lab specification, layout, power and safety plan and a compliant quote in one working day, with the funding route.", certify: "Three quotes reviewed against the price book and specification", audit: "Quote audit and discount-floor compliance" },
  { t: "Install & commission", d: "Fits out and provisions the Edge and kits, passes the functional test, completes the asset register and runs the safety drill.", certify: "Two supervised installs, then one observed solo install", audit: "G4 pass rate and post-install defects" },
  { t: "Teach the teachers", d: "Delivers C1 and C2 teacher certification to the published syllabus; co-teaches two lessons, observes the third.", certify: "Assessed by a Master Trainer; re-observed every year", audit: "Teacher certification rate per lab, moderated centrally" },
  { t: "Govern", d: "Files consent correctly, configures age bands and token budgets, runs the hazard analysis and handles incidents in the published window.", certify: "CORE and safety module, renewed every year", audit: "One confirmed breach resets the tier. No exceptions." },
  { t: "Support & sustain", d: "Holds spares, meets response times, keeps labs in use and talks the termly report through with the institution.", certify: "Support plan reviewed; spares holding verified", audit: "Lab use, ticket response times and renewal" },
  { t: "Fund", d: "Maps the institution to the right scheme, prepares the paperwork and structures a Lab-as-a-Service deal.", certify: "Two funded deals reviewed; balance-sheet check at Certified", audit: "Collections and Lab-as-a-Service repayment record" },
];

export const ENABLEMENT_KIT: string[] = [
  "Price book, discount floors and a quote builder",
  "Lab specification sheets: CAD, power, network and safety",
  "The demo lesson, with materials and a facilitator script",
  "The Flywheel Check, scored automatically",
  "The scheme-funding map, with template applications",
  "Objection handling, references and the termly report template",
  "Deal registration and territory rules, in the partner portal",
  "The 90-day go-live runbook, with the six gates",
  "Co-marketing assets in English and Tamil",
];

export const ONBOARDING: { week: string; t: string; d: string }[] = [
  { week: "Week 0", t: "Apply and sign", d: "Business and balance-sheet review, territory check, agreement signed." },
  { week: "Weeks 1–2", t: "Framework immersion", d: "The four stages, DRIVE, CORE and the levels. Two staff to C2." },
  { week: "Weeks 3–4", t: "Product and specification", d: "Demo kit delivered; quote builder access." },
  { week: "Weeks 5–6", t: "Observed in a school", d: "An observed Check and an observed demo lesson at a live school." },
  { week: "Weeks 7–8", t: "Install and govern", d: "A supervised install, the safety and CORE module and an incident drill." },
  { week: "Weeks 9–12", t: "First account", d: "Shadowed end to end by a partner manager, through G6." },
  { week: "Week 13", t: "Registered", d: "Tier confirmed. Listed publicly; deal registration opens." },
];

/** What we give partners that money cannot. */
export const PARTNER_GIVES: { t: string; d: string }[] = [
  { t: "A reason to be believed", d: "You arrive with a published framework, four books and a credential anyone can verify, not a brochure." },
  { t: "A reason to be renewed", d: "The termly report shows each institution its progress by level and stage. It does the account management with you." },
  { t: "Real protection", d: "Deal registration and territory rules, enforced against our own people first. We never sell direct into a partner's accounts." },
  { t: "A moat of your own", d: "Your certified trainers and your installed base are assets no rival can price against." },
];

/** The annual audit: five touches, one day. */
export const AUDIT_TOUCHES = ["One mystery-shopper Check", "One observed lesson", "One quote pulled at random", "One install inspected", "One incident drill, run cold"];

export const APPLY_STEPS: { t: string; d: string }[] = [
  { t: "Apply", d: "Tell us your type, your region and the institutions you already serve." },
  { t: "Review", d: "A business, balance-sheet and territory review. Founding partners are chosen for capability, not coverage." },
  { t: "Thirteen weeks", d: "Onboarding, observed in a live institution, through your first G6." },
  { t: "Listed", d: "Registered tier confirmed; your name appears on Find a partner." },
];

/** Regions for the partner finder and the application form. */
export const REGIONS: string[] = [
  "Andhra Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir",
  "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Tamil Nadu",
  "Telangana", "Uttar Pradesh", "Uttarakhand", "West Bengal", "North-east (other states)", "Other union territories",
];

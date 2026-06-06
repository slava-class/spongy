export type SolarVisualKind =
  | "hero"
  | "problem"
  | "reverse-dr"
  | "autopilot"
  | "control-ladder"
  | "starter-kit"
  | "flywheel"
  | "beachhead"
  | "why-now"
  | "value-stack"
  | "simulation"
  | "sustainability"
  | "close";

export type SolarMetric = {
  readonly value: string;
  readonly label: string;
};

export type SolarSpongeSlide = {
  readonly id: string;
  readonly visualKind: SolarVisualKind;
  readonly kicker: string;
  readonly title: string;
  readonly body: string;
  readonly durationSeconds: number;
  readonly metrics: readonly SolarMetric[];
  readonly notes: readonly string[];
};

export const solarSpongeSlides: readonly SolarSpongeSlide[] = [
  {
    id: "home-battery-flywheel",
    visualKind: "hero",
    kicker: "OPEN",
    title: "Solar Sponge is Australia's home battery flywheel.",
    body:
      "AI Autopilot turns midday renewable surplus into household flexibility, bill savings, and locked Storage Balance credits toward real energy upgrades.",
    durationSeconds: 8,
    metrics: [
      { value: "set once", label: "outcomes and guardrails" },
      { value: "earn", label: "locked upgrade credits" },
    ],
    notes: [
      "Lead with infrastructure, not rewards. The home becomes more flexible over time.",
      "Use the phrase Australia's home battery flywheel early and often.",
    ],
  },
  {
    id: "wrong-time-energy",
    visualKind: "problem",
    kicker: "PROBLEM",
    title: "Australia has too much clean energy at the wrong time.",
    body:
      "Rooftop solar floods the grid around midday, while households still create expensive evening peaks. The gap is a coordination problem inside millions of homes.",
    durationSeconds: 8,
    metrics: [
      { value: "midday", label: "surplus pressure" },
      { value: "evening", label: "peak pressure" },
    ],
    notes: [
      "Keep this simple: clean power arrives when many homes are not ready to use it.",
      "Do not overclaim market access. The immediate value is bill and load shifting.",
    ],
  },
  {
    id: "reverse-demand-response",
    visualKind: "reverse-dr",
    kicker: "INSIGHT",
    title: "Reverse demand response rewards useful demand during surplus.",
    body:
      "Traditional demand response pays homes to use less during peaks. Solar Sponge shifts useful load into clean, cheap windows when the grid has too much solar.",
    durationSeconds: 8,
    metrics: [
      { value: "less", label: "old peak response" },
      { value: "more", label: "new solar response" },
    ],
    notes: [
      "Say shifted useful demand, not extra consumption.",
      "Make the phrase reverse demand response land as the strategic insight.",
    ],
  },
  {
    id: "set-outcomes-once",
    visualKind: "autopilot",
    kicker: "CUSTOMER",
    title: "Households set outcomes once; Autopilot handles timing.",
    body:
      "The customer enters energy profile, tariffs, comfort rules, device constraints, and deadlines. Solar Sponge chooses the cleanest and cheapest safe windows.",
    durationSeconds: 8,
    metrics: [
      { value: "7am", label: "EV ready" },
      { value: "22C", label: "comfort guardrail" },
    ],
    notes: [
      "The product promise is less mental load, not a dashboard people must babysit.",
      "Customers choose outcomes and constraints; the software chooses timing.",
    ],
  },
  {
    id: "control-ladder",
    visualKind: "control-ladder",
    kicker: "CONTROL",
    title: "The home kit is tailored, safe, and upgradeable.",
    body:
      "Selected plug-in loads can use AU-compliant smart plugs; larger loads use APIs, certified devices, installer modules, or partner integrations.",
    durationSeconds: 8,
    metrics: [
      { value: "v0", label: "monitoring and simulation" },
      { value: "v2", label: "certified load controls" },
    ],
    notes: [
      "Do not imply a small plug bundle controls a whole home. This slide is the safety boundary.",
      "Position Solar Sponge as the lifecycle and certification layer for hardware choices.",
    ],
  },
  {
    id: "starter-kit-useful-loads",
    visualKind: "starter-kit",
    kicker: "HARDWARE",
    title: "Starter kit: useful loads first, certified expansion next.",
    body:
      "Solar Sponge supplies the practical control layer: user-installed telemetry for safe plug loads, APIs for smart devices, and certified partner paths for big loads.",
    durationSeconds: 8,
    metrics: [
      { value: "demo kit", label: "safe plug-load controls" },
      { value: "roadmap", label: "certified expansion" },
    ],
    notes: [
      "This makes the pitch tangible without overclaiming what a smart plug can control.",
      "Keep the installer/API roadmap visually separate from the user-installable starter kit.",
    ],
  },
  {
    id: "battery-builder-loop",
    visualKind: "flywheel",
    kicker: "FLYWHEEL",
    title: "Every verified event builds Storage Balance toward more flexibility.",
    body:
      "Flexible load earns locked, non-cash upgrade credits. Credits fund safer controls, hot water, EV charging, batteries, and solar upgrades that unlock more events.",
    durationSeconds: 9,
    metrics: [
      { value: "locked", label: "upgrade credits" },
      { value: "more", label: "home flexibility" },
    ],
    notes: [
      "Call this an upgrade ledger, not a financial product.",
      "The loop is the product: behaviour creates infrastructure capacity.",
    ],
  },
  {
    id: "nsw-beachhead",
    visualKind: "beachhead",
    kicker: "BEACHHEAD",
    title: "Launch in NSW solar suburbs, then expand where the grid already proves the need.",
    body:
      "NSW gives scale, household solar pressure, VPP pathways, and installer channels. SA proves solar-sponge behaviour is needed; WA shows program-led VPP alignment.",
    durationSeconds: 8,
    metrics: [
      { value: "NSW", label: "household-first launch" },
      { value: "SA + WA", label: "expansion proof points" },
    ],
    notes: [
      "Use federal and NSW incentives as eligibility-dependent tailwinds, not universal promises.",
      "The first wedge is household bill savings plus a partner-ready VPP pathway.",
    ],
  },
  {
    id: "why-now",
    visualKind: "why-now",
    kicker: "TIMING",
    title: "The pieces are finally mature enough to automate the home energy stack.",
    body:
      "Smart meters, dynamic tariffs, VPP-capable batteries, EV uptake, device APIs, cheaper certified electronics, and subsidy tailwinds now converge.",
    durationSeconds: 8,
    metrics: [
      { value: "APIs", label: "EV, inverter, tariff" },
      { value: "VPP", label: "partner-ready batteries" },
    ],
    notes: [
      "This is the viability slide. Show why the same idea was harder five years ago.",
      "Avoid claiming universal integrations. Say partner-ready and supported where available.",
    ],
  },
  {
    id: "value-stack",
    visualKind: "value-stack",
    kicker: "BUSINESS",
    title: "The value stack starts with households and compounds through partners.",
    body:
      "Households save and earn upgrade credits; retailers reduce price risk; networks get constraint relief; installers and OEMs receive a qualified upgrade pipeline.",
    durationSeconds: 8,
    metrics: [
      { value: "B2C", label: "trust and adoption" },
      { value: "B2B2C", label: "scale and funding" },
    ],
    notes: [
      "Lead customer is the household. Payers and amplifiers can come later through partners.",
      "Revenue can include verified-value share, hardware/service margin, and compliant referrals.",
    ],
  },
  {
    id: "day-simulation",
    visualKind: "simulation",
    kicker: "DEMO",
    title: "A single surplus window turns into absorbed kWh, bill savings, and upgrade progress.",
    body:
      "Illustrative simulation: Autopilot shifts EV, hot water, pool and battery charging into an 11am surplus event without breaking household guardrails.",
    durationSeconds: 10,
    metrics: [
      { value: "9.6 kWh", label: "useful load shifted" },
      { value: "$1.80", label: "illustrative Storage Balance" },
    ],
    notes: [
      "Mark numbers as illustrative until backed by validated data and partner tariffs.",
      "This slide is the main score lift: concrete economics plus automation loop.",
    ],
  },
  {
    id: "sustainable-infrastructure",
    visualKind: "sustainability",
    kicker: "IMPACT",
    title: "Only useful demand moves, so savings become durable clean-energy infrastructure.",
    body:
      "Solar Sponge shifts water heating, mobility, comfort, filtration, and battery charging. Less curtailment, less evening peak pressure, more household storage capacity.",
    durationSeconds: 8,
    metrics: [
      { value: "useful", label: "not wasteful demand" },
      { value: "durable", label: "home upgrades" },
    ],
    notes: [
      "Sustainability is not gamified consumption. It is useful demand and infrastructure finance.",
      "Tie the impact back to the flywheel.",
    ],
  },
  {
    id: "partner-ask",
    visualKind: "close",
    kicker: "ASK",
    title: "Help turn Australia's solar surplus into the world's largest distributed home battery flywheel.",
    body:
      "We are looking for NSW pilot partners: retailers, DNSPs, hardware suppliers, installers, finance partners, and data/model validation support.",
    durationSeconds: 9,
    metrics: [
      { value: "pilot", label: "NSW solar suburbs" },
      { value: "validate", label: "model, hardware, partners" },
    ],
    notes: [
      "End with a partner-ready ask, not a generic investment close.",
      "Repeat the infrastructure thesis in the last sentence.",
    ],
  },
] as const;

/**
 * The Sahaj Kit product collection.
 *
 * IMPORTANT: every item here is a design concept or prototype concept.
 * None is clinically validated, certified or available for sale. Do not add
 * prices, availability, test results or reviews until they genuinely exist.
 */

export type ProductSlug =
  | "gas-knob-lever"
  | "tumbler-handle"
  | "tablet-popper"
  | "tower-bolt-lever"
  | "padlock-key-turner"
  | "thick-adaptive-grips";

export type ProductCategory = "Kitchen" | "Medication" | "Home access" | "Personal routines";

/**
 * Development stages, in order. A product's `stage` is its index here.
 * Stage 3 ("Validated") is shown as a future step — nothing has reached it.
 */
export const developmentStages = [
  {
    key: "concept",
    label: "Design concept",
    description: "An idea explored through sketches, measurements and early CAD. Not yet printed or tested.",
  },
  {
    key: "prototype-concept",
    label: "Prototype concept",
    description:
      "A concept being prepared for prototyping. Requires specific safety review and user testing before any real-world use.",
  },
  {
    key: "user-testing",
    label: "User testing",
    description: "Printed prototypes evaluated with consenting participants in a supervised pilot. Results will be published here.",
  },
  {
    key: "validated",
    label: "Validated",
    description:
      "Design validated through testing and, where required, qualified professional review. No Sahaj Kit product has reached this stage.",
  },
] as const;

export type DevelopmentStageIndex = 0 | 1 | 2 | 3;

export type Product = {
  slug: ProductSlug;
  index: string;
  name: string;
  category: ProductCategory;
  /** One-line purpose. */
  purpose: string;
  /** The everyday Indian household object it is designed around. */
  householdObject: string;
  /** The problem the person experiences today. */
  problem: string;
  /** How the concept works, in one paragraph. */
  concept: string;
  /** Short sequence describing use. */
  howItWorks: { title: string; text: string }[];
  /** Dimensions or choices that can be personalised. */
  personalisation: string[];
  /** Safety considerations that must be addressed before real-world use. */
  safety: string[];
  stage: DevelopmentStageIndex;
  /** Status line shown with the product. */
  status: string;
  /** Accent colour used for the printed part in illustrations. */
  accent: "terracotta" | "marigold";
  /** An extra note that must accompany the product wherever it appears. */
  importantNote?: string;
  /** Acknowledges existing products or open designs that address the same need. */
  priorArt?: string;
};

export const products: Product[] = [
  {
    slug: "gas-knob-lever",
    index: "01",
    name: "Gas-Knob Lever",
    category: "Kitchen",
    purpose: "Helping people with limited grip strength operate compatible gas-stove knobs more easily.",
    householdObject: "Gas-stove control knob",
    problem:
      "A small, stiff stove knob demands a strong pinch and a twist of the wrist — exactly the movement that arthritis, stroke-related weakness and reduced grip strength make painful or impossible.",
    concept:
      "An adaptive lever that fits over a compatible knob and provides a larger gripping surface, potentially allowing it to be turned with the palm rather than a pinch grip. Because many Indian gas stoves use a push-and-turn mechanism, the design must preserve the appliance’s intended operation.",
    howItWorks: [
      { title: "Fit", text: "The lever sleeve is shaped to sit over a compatible knob." },
      { title: "Push", text: "The knob can still be pushed in, preserving the stove’s push-and-turn action." },
      { title: "Turn", text: "A gentle push of the palm against the short lever turns the knob." },
    ],
    personalisation: [
      "Inner profile matched to the measured knob diameter and shape",
      "Lever length and width chosen for the person’s hand",
      "High-visibility colour so the lever is easy to see",
    ],
    safety: [
      "Requires qualified appliance-safety review and validation before any real-world use.",
      "Must preserve the stove’s push-and-turn operation and never interfere with ignition or other safety features.",
      "Must not snag a dupatta, sari pallu, sleeve or kitchen cloth.",
      "Must never block the view of the flame.",
      "Material suitability near a hob must be assessed through testing — a heat-resistance rating alone does not make it safe.",
    ],
    stage: 1,
    status: "Prototype concept — requires qualified appliance-safety review and validation before real-world use.",
    accent: "terracotta",
    importantNote:
      "This is not a tested or approved gas-safety product. It must not be used on a real stove until it has passed qualified appliance-safety assessment.",
  },
  {
    slug: "tumbler-handle",
    index: "02",
    name: "Tumbler Handle",
    category: "Kitchen",
    purpose: "Making steel tumblers easier and more comfortable to hold.",
    householdObject: "Stainless-steel tumbler",
    problem:
      "The straight, smooth sides of a steel tumbler offer little to hold on to, and steel quickly takes on the heat of tea or warm water — difficult for anyone with weak or stiff fingers.",
    concept:
      "A clip-on handle designed around compatible steel tumbler dimensions, with a gap intended to keep the fingers away from the tumbler wall — a gap that still has to be evaluated through testing — so the tumbler can be held through a handle instead of a tight wrap of the fingers.",
    howItWorks: [
      { title: "Clip", text: "The band clips around a compatible tumbler below the rim." },
      { title: "Hold", text: "Fingers pass through a handle sized to the person’s hand." },
      { title: "Lift", text: "The gap keeps fingers away from the tumbler wall while lifting." },
    ],
    personalisation: [
      "Clip diameter matched to the family’s own tumblers",
      "Handle loop sized to finger length and hand width",
      "Grip thickness chosen using printed size references",
    ],
    safety: [
      "Thermal performance, attachment strength and handling safety require testing before use with hot drinks.",
      "The handle must stay firmly attached when the tumbler is full.",
      "Material behaviour at hot-drink temperatures must be evaluated by testing, not assumed from a material’s rating.",
    ],
    stage: 1,
    status: "Prototype concept — thermal performance, attachment strength and handling safety require testing.",
    accent: "marigold",
  },
  {
    slug: "tablet-popper",
    index: "03",
    name: "Tablet Popper",
    category: "Medication",
    purpose: "Helping people who struggle with the fine finger movements needed to open blister packs.",
    householdObject: "Tablet blister pack",
    problem:
      "Pushing a tablet through foil takes a precise, forceful fingertip press — hard with stiff joints, reduced sensation or a tremor, and important to get right every day.",
    concept:
      "A palm-operated mechanism that assists with pushing a tablet through compatible blister packaging, replacing a fingertip press with a broad press of the palm.",
    howItWorks: [
      { title: "Place", text: "Position the blister pocket in the guide." },
      { title: "Press", text: "Press down on the large cap with the palm." },
      { title: "Collect", text: "The tablet is released into a small tray, ready to take." },
    ],
    personalisation: [
      "Guide shaped to compatible blister formats",
      "Press cap sized to the palm",
      "Tray height and size for easy collection",
    ],
    safety: [
      "Compatibility with each blister format must be checked.",
      "Must not crush, chip or split tablets, and must keep medication identifiable.",
      "Safe medication handling requires evaluation; it is not a substitute for advice from a doctor or pharmacist.",
    ],
    stage: 1,
    status: "Prototype concept — compatibility, tablet integrity and safe medication handling require evaluation.",
    accent: "terracotta",
  },
  {
    slug: "tower-bolt-lever",
    index: "04",
    name: "Tower-Bolt Lever",
    category: "Home access",
    purpose: "Making compatible door and window bolts easier to operate.",
    householdObject: "Tower bolt on doors and windows",
    problem:
      "The small knob of a tower bolt has to be pinched, lifted and slid — often stiff with age and paint, and frequently mounted high or low on the door.",
    concept:
      "An attachment that provides a larger, lever-like gripping surface for people who struggle with small bolt knobs, so the bolt can be moved with the whole hand.",
    howItWorks: [
      { title: "Attach", text: "The attachment fits onto the bolt’s existing knob." },
      { title: "Grip", text: "A longer lever gives the whole hand something to hold." },
      { title: "Slide", text: "Lift and slide the bolt, aiming for less pinch force." },
    ],
    personalisation: [
      "Fit matched to the bolt knob’s size",
      "Lever length and angle for the person’s reach",
      "Grip thickness for comfort",
    ],
    safety: [
      "Must allow the bolt to lock and unlock fully.",
      "Must not create a snag or bump hazard in a doorway.",
      "Attachment strength requires testing; use on exit doors needs careful consideration.",
    ],
    stage: 0,
    status: "Design concept — early exploration; not yet prototyped or tested.",
    accent: "marigold",
  },
  {
    slug: "padlock-key-turner",
    index: "05",
    name: "Padlock-Key Turner",
    category: "Home access",
    purpose: "Making small keys easier to grip and rotate.",
    householdObject: "Padlock, cupboard and almirah keys",
    problem:
      "Small keys need a tight pinch and a twist at the same time — a combination that can be painful or impossible with arthritis.",
    concept:
      "A wider key holder that allows the user to turn a compatible key using the whole hand instead of the fingertips.",
    howItWorks: [
      { title: "Seat", text: "The key’s head sits securely inside the holder." },
      { title: "Hold", text: "A broad, textured handle fills the hand." },
      { title: "Turn", text: "The whole hand turns the key, aiming for less pinch force." },
    ],
    personalisation: [
      "Key slot shaped to the key’s head",
      "Handle width matched to hand width",
      "Textured grip and colour coding for different keys",
    ],
    safety: [
      "The key must be held securely without bending under turning force.",
      "Designed for compatible keys only; fit must be checked for each key.",
      "Must not leave a key stuck in a lock.",
    ],
    stage: 0,
    status: "Design concept — early exploration; not yet prototyped or tested.",
    accent: "terracotta",
    priorArt:
      "Key turners already exist — for example in Makers Making Change’s open-source kit. Our focus is sizing to the person and to the padlock and almirah keys used in Indian homes.",
  },
  {
    slug: "thick-adaptive-grips",
    index: "06",
    name: "Thick Adaptive Grips",
    category: "Personal routines",
    purpose: "Helping people hold everyday objects more comfortably.",
    householdObject: "Spoons, pens, toothbrushes and similar handheld objects",
    problem:
      "Thin handles need a tight, closed grip. When fingers are stiff or weak and cannot close fully, a spoon, pen or toothbrush becomes hard to control.",
    concept:
      "Slip-on grip sleeves in different thicknesses. Printed circle references help find the thickness a person can hold comfortably.",
    howItWorks: [
      { title: "Choose", text: "Find a comfortable thickness using printed circle references." },
      { title: "Slide", text: "Slide the sleeve onto the spoon, pen or toothbrush." },
      { title: "Hold", text: "A thicker handle needs less finger closure to control." },
    ],
    personalisation: [
      "Sleeve thickness chosen from a range of sizes",
      "Inner channel matched to the object’s handle",
      "Length and surface texture for comfort",
    ],
    safety: [
      "Materials for spoons and toothbrushes must be assessed for food and mouth contact.",
      "Sleeves must be easy to clean and dry hygienically.",
      "The sleeve must hold the object securely so it does not slip out.",
    ],
    stage: 0,
    status: "Design concept — early exploration; not yet prototyped or tested.",
    accent: "marigold",
    priorArt:
      "Thick-handled utensils are already sold in India. Our focus is a range of sleeve sizes that fit a family’s own spoons, pens and toothbrushes.",
  },
];

export const getProduct = (slug: ProductSlug) => products.find((p) => p.slug === slug)!;

/** Illustrative grip thicknesses for the interactive grip visual (not final specifications). */
export const gripThicknesses = [
  { mm: 20, label: "Slim" },
  { mm: 25, label: "Medium" },
  { mm: 30, label: "Thick" },
  { mm: 35, label: "Extra thick" },
] as const;

/** Possible future product categories — not in development. */
export const futureCategories = [
  { name: "Pressure-cooker handles", note: "Steadier lifting and lid handling" },
  { name: "Bucket handles", note: "Wider, softer grip for carrying water" },
  { name: "Tap turners", note: "Lever extensions for stiff taps" },
  { name: "More kitchen adaptations", note: "Ladles, lids, containers and more" },
  { name: "Household grip accessories", note: "Everyday objects with small handles" },
];

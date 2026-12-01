/** The Sahaj Kit personalised design method, shared by the homepage and /how-it-works. */

export type ProcessStep = {
  number: string;
  key: "understand" | "measure" | "customise" | "create";
  title: string;
  /** Short summary used on the homepage timeline. */
  summary: string;
  /** Detailed page content. */
  stageTitle: string;
  detail: string;
  listTitle: string;
  list: string[];
  note?: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    key: "understand",
    title: "Understand",
    summary:
      "Observe the everyday challenges faced by elderly people and understand the objects they struggle to use.",
    stageTitle: "Understand the user",
    detail:
      "We begin with the person, not the product. We sit with them, ask about their day and watch how they approach the activities they find hard — always with consent, and at their pace.",
    listTitle: "We observe",
    list: [
      "The household object itself",
      "How the person currently uses it",
      "The difficulties they experience",
      "Their preferred way of interacting with it",
    ],
  },
  {
    number: "02",
    key: "measure",
    title: "Measure",
    summary:
      "Use a simple measurement guide to understand hand width across the knuckles and index-finger length.",
    stageTitle: "Measure",
    detail:
      "Our proposed fitting system starts with two simple measurements. Printed measurement templates and grip-thickness reference circles help explore a comfortable size — no special equipment needed.",
    listTitle: "Two initial measurements",
    list: ["Hand width across the knuckles", "Index-finger length"],
    note:
      "These are preliminary design measurements. They are not a clinical assessment and are not a substitute for advice from an occupational therapist or other qualified professional.",
  },
  {
    number: "03",
    key: "customise",
    title: "Customise",
    summary: "Adapt the design dimensions to the individual and the household object.",
    stageTitle: "Customise",
    detail:
      "Each design is parametric: its key dimensions can be changed without starting from scratch. We adapt the design to the person and to the exact object in their home.",
    listTitle: "Dimensions adapt to",
    list: [
      "Individual hand measurements",
      "The household object’s dimensions",
      "Grip preferences",
      "The specific activity",
    ],
  },
  {
    number: "04",
    key: "create",
    title: "Create & improve",
    summary: "3D-print the design, gather user feedback and improve it through repeated testing.",
    stageTitle: "3D printing and feedback",
    detail:
      "The design is printed and evaluated with the person who will use it. Their feedback on comfort, usability and practical function shapes the next version.",
    listTitle: "We evaluate",
    list: ["Comfort in the hand", "Ease of use", "Practical function with the real object", "What should change next"],
  },
];

/** The continuous feedback loop. */
export const feedbackLoop = [
  { title: "Observe", text: "Watch real routines in real homes, with consent." },
  { title: "Understand", text: "Identify exactly where and why a task becomes hard." },
  { title: "Design", text: "Sketch and model an adaptation for that object and hand." },
  { title: "Prototype", text: "3D-print a version that can be held and tried." },
  { title: "Evaluate", text: "Test it with the person; gather honest feedback." },
  { title: "Improve", text: "Refine the design — and begin the loop again." },
];

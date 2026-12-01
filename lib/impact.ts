/**
 * Impact content. Everything here is INTENDED impact or a PROPOSED
 * measurement framework — no outcomes have been measured yet. When pilot
 * results exist, add them to `pilotResults` with their method and sample size.
 */

export const homeImpactAreas = [
  {
    title: "Greater independence",
    text: "More everyday activities that people can carry out on their own terms.",
  },
  {
    title: "More accessible homes",
    text: "Familiar household objects that become easier and more comfortable to use.",
  },
  {
    title: "Less reliance for routine tasks",
    text: "Fewer moments of waiting for help with selected simple, daily routines.",
  },
  {
    title: "Inclusion by design",
    text: "Products shaped around people whose physical needs are often overlooked.",
  },
];

export const impactThemes = [
  {
    key: "independence",
    title: "Independence",
    text: "Helping individuals participate more independently in selected everyday activities.",
  },
  {
    key: "dignity",
    title: "Dignity",
    text: "Designing solutions that respect people’s individuality rather than making them feel dependent or excluded.",
  },
  {
    key: "accessibility",
    title: "Accessibility",
    text: "Exploring affordable adaptive tools designed around everyday Indian household objects.",
  },
  {
    key: "family",
    title: "Family support",
    text: "Supporting families and caregivers by making selected daily routines easier.",
  },
  {
    key: "inclusion",
    title: "Inclusive innovation",
    text: "Making product design more responsive to people whose physical needs are often overlooked.",
  },
] as const;

export const pilotMetrics = [
  {
    title: "Task completion time",
    method: "Time taken to complete a task with and without the aid.",
    unit: "seconds",
  },
  {
    title: "Perceived ease of use",
    method: "Participant rating of how easy the task felt.",
    unit: "1–5 scale",
  },
  {
    title: "Comfort feedback",
    method: "Structured questions about comfort in the hand.",
    unit: "qualitative",
  },
  {
    title: "Successful task completion",
    method: "Whether the task was completed as intended.",
    unit: "yes / no",
  },
  {
    title: "Product durability",
    method: "Condition of the aid after repeated use and handling checks.",
    unit: "inspection",
  },
  {
    title: "Repeat usage",
    method: "Whether participants choose to keep using the aid over time.",
    unit: "follow-up",
  },
  {
    title: "User-reported independence",
    method: "Participants’ own description of what changed for them, if anything.",
    unit: "self-report",
  },
];

/** Measured outcomes from real user testing. Empty until results exist. */
export const pilotResults: { metric: string; result: string; sample: string; method: string }[] = [];

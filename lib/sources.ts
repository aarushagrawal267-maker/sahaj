/**
 * External research and reference material cited on the site.
 * Each entry has been checked against the linked document.
 */

export type SourceKind = "Existing research" | "Existing open-source work" | "Existing work in India" | "Existing market";

export type Source = {
  id: string;
  title: string;
  publisher: string;
  year: string;
  url: string;
  kind: SourceKind;
  /** What the source is, in one sentence. */
  summary: string;
  /** Why it matters to Sahaj Kit's work. */
  relevance: string;
  /** Optional key points drawn directly from the source. */
  keyPoints?: string[];
};

export const sources: Source[] = [
  {
    id: "lasi-executive-summary",
    title: "Longitudinal Ageing Study in India (LASI) Wave 1, 2017–18: India Report – Executive Summary",
    publisher:
      "International Institute for Population Sciences (IIPS), Ministry of Health & Family Welfare, Harvard T.H. Chan School of Public Health and University of Southern California",
    year: "2020",
    url: "https://iipsindia.ac.in/sites/default/files/LASI_India_Executive_Summary_0.pdf",
    kind: "Existing research",
    summary:
      "India’s first nationally representative survey of the health, economic and social wellbeing of people aged 45 and above.",
    relevance:
      "It documents how common everyday functional limitations are among older Indians — the starting point for every Sahaj Kit design.",
    keyPoints: [
      "24% of people aged 60+ reported at least one limitation in basic activities of daily living (ADL).",
      "48% of people aged 60+ reported at least one limitation in instrumental activities of daily living (IADL), such as preparing meals or taking medicines.",
      "India had about 103 million people aged 60+ in 2011, projected to reach about 319 million by 2050.",
    ],
  },
  {
    id: "lasi-cohort-profile",
    title: "Cohort Profile: The Longitudinal Ageing Study in India (LASI)",
    publisher: "Perianayagam A., Bloom D., Lee J., Parasuraman S. et al. — International Journal of Epidemiology, 51(4), e167–e176",
    year: "2022",
    url: "https://academic.oup.com/ije/article/51/4/e167/6503318",
    kind: "Existing research",
    summary:
      "The peer-reviewed description of LASI’s design, sampling and measures, including its assessment of daily functioning.",
    relevance:
      "It explains how the LASI figures were collected, so readers can judge the evidence behind the statistics we cite.",
  },
  {
    id: "makers-making-change",
    title: "3D-Printed Low Tech Assistive Devices Kit",
    publisher: "Makers Making Change (Canada)",
    year: "Ongoing",
    url: "https://github.com/makersmakingchange/3D-Printed-Low-Tech-Assistive-Devices-Kit",
    kind: "Existing open-source work",
    summary:
      "An open-source kit of printable everyday aids — including a key turner, bottle opener, pen grips and a bag carrier — that can be altered in size and colour.",
    relevance:
      "It shows what open, printable assistive design already makes possible. We learn from this ecosystem and credit it; Sahaj Kit focuses on adaptations for objects common in Indian homes.",
  },
  {
    id: "icrc-enable-makeathon",
    title: "Enable Makeathon: Inspiring innovative solutions to help people with disabilities",
    publisher: "International Committee of the Red Cross (ICRC)",
    year: "2016",
    url: "https://icrc.org/en/document/developing-innovative-solutions-help-people-disabilities",
    kind: "Existing work in India",
    summary:
      "A global ICRC-initiated project to create assistive devices for persons with disabilities in rural settings, in India and worldwide, with persons with disabilities involved as challenge-setters, designers, users and judges. 84 of its 138 entries came from India.",
    relevance:
      "It is earlier, important work on affordable assistive innovation in India — and a model for designing with users, not just for them.",
  },
  {
    id: "ableys-adaptive-utensils",
    title: "Adaptive Utensils for Elderly – Ergonomic & Easy-to-Use Eating Tools for Seniors",
    publisher: "Abley’s (India)",
    year: "Retail listing",
    url: "https://www.ableys.in/products/adaptive-utensils-for-elderly-ergonomic-easy-to-use-eating-tools-for-seniors",
    kind: "Existing market",
    summary: "A set of four adaptive eating utensils with wide, textured handles, sold in India.",
    relevance:
      "Adaptive products are already available to Indian families. We see Sahaj Kit as complementary: personalised sizing and adaptations for specific household objects.",
  },
  {
    id: "gallup-pearce-2018",
    title: "Economic Potential for Distributed Manufacturing of Adaptive Aids for Arthritis Patients in the U.S.",
    publisher: "Gallup N., Bow J. K., Pearce J. M. — Geriatrics, 3(4), 89",
    year: "2018",
    url: "https://acris.aalto.fi/ws/portalfiles/portal/33061368/ELEC_pearche_economic_potential_gireatrics.pdf",
    kind: "Existing research",
    summary:
      "A study that printed twenty freely available adaptive-aid designs on low-cost desktop 3D printers and compared their cost with commercial equivalents.",
    relevance:
      "It shows that printed aids can be far cheaper and easier to customise — but also that functioning mechanically is not the same as working for the person. The authors call for evaluation by users and redesign where needed.",
    keyPoints: [
      "All twenty printed aids performed their mechanical functions; average savings exceeded 94% compared with commercial products (U.S. market).",
      "Parametric source files make it relatively straightforward to customise a design for a specific person.",
      "The authors note that further study is needed to have the devices evaluated by patients, and that designs should be redesigned and tested where problems are found.",
    ],
  },
];

export const getSource = (id: string) => sources.find((s) => s.id === id);

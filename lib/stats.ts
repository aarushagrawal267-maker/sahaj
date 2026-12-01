/**
 * Published statistics used on the site. Every figure links back to the
 * source it was taken from. These are historical survey and census figures,
 * not live data — never present them as continuously updating.
 */

export type Stat = {
  id: string;
  /** Numeric value used by the count-up animation. */
  value: number;
  /** Rendered prefix/suffix, e.g. "%" or " million". */
  suffix: string;
  /** Short label displayed beneath the number. */
  label: string;
  /** Longer explanation. */
  detail: string;
  /** Short source line, shown next to the stat. */
  source: string;
  year: string;
  sourceId: SourceRef;
};

type SourceRef = "lasi-executive-summary";

export const stats: Stat[] = [
  {
    id: "adl",
    value: 24,
    suffix: "%",
    label: "reported difficulty with at least one basic activity of daily living",
    detail:
      "Among people aged 60 and above, a quarter reported at least one limitation in basic activities of daily living (ADL) such as eating, dressing, bathing or getting in and out of bed.",
    source: "LASI Wave 1, India Report – Executive Summary (IIPS et al., 2020)",
    year: "Survey 2017–18",
    sourceId: "lasi-executive-summary",
  },
  {
    id: "iadl",
    value: 48,
    suffix: "%",
    label: "reported difficulty with at least one instrumental activity of daily living",
    detail:
      "Close to half of people aged 60 and above reported at least one limitation in instrumental activities (IADL) such as preparing meals, taking medicines or managing money.",
    source: "LASI Wave 1, India Report – Executive Summary (IIPS et al., 2020)",
    year: "Survey 2017–18",
    sourceId: "lasi-executive-summary",
  },
  {
    id: "population-2011",
    value: 103,
    suffix: " million",
    label: "people aged 60 and above in India",
    detail:
      "In the 2011 Census, people aged 60 and above made up 8.6% of India’s population.",
    source: "Census of India 2011, as reported in the LASI Executive Summary",
    year: "2011",
    sourceId: "lasi-executive-summary",
  },
  {
    id: "population-2050",
    value: 319,
    suffix: " million",
    label: "people aged 60 and above projected by 2050",
    detail:
      "About 319 million people aged 60 and above would make up 19.5% of India’s population in 2050 — roughly three times the 103 million counted in 2011.",
    source: "Projection reported in the LASI Executive Summary",
    year: "Projected for 2050",
    sourceId: "lasi-executive-summary",
  },
];

export const statsSourceUrl =
  "https://iipsindia.ac.in/sites/default/files/LASI_India_Executive_Summary_0.pdf";

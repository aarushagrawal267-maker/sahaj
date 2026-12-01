# Content guide

All the words, numbers and people on the Sahaj Kit website live in typed
TypeScript files in `lib/`. You do not need to touch components to change
content. Edit the relevant `lib/` file and run `npm run dev` to check the
result. TypeScript catches most mistakes, such as a missing field or a
misspelt stage.

| What you want to change              | File                         |
| ------------------------------------ | ---------------------------- |
| Product details, stage, status       | `lib/products.ts`            |
| Pilot results                        | `lib/impact.ts`              |
| Team members                         | `lib/team.ts`                |
| Research sources and references      | `lib/sources.ts`             |
| Statistics                           | `lib/stats.ts`               |
| Hero photo, taglines, mission, email | `lib/site.ts` (and env vars) |
| Design-method steps                  | `lib/process.ts`             |
| Navigation and footer links          | `lib/navigation.ts`          |
| Contact form reasons                 | `lib/contact.ts`             |

Before you edit, read [The honesty rules](#the-honesty-rules) at the end of
this guide. Every edit must follow them.

---

## Products and their status

File: `lib/products.ts`

### Development stages

`developmentStages` is an ordered list. A product's `stage` is its **index**
in that list:

| `stage` | Label               | Means                                                                                   |
| ------- | ------------------- | --------------------------------------------------------------------------------------- |
| `0`     | Design concept      | Sketches, measurements, early CAD. Not printed or tested.                               |
| `1`     | Prototype concept   | Being prepared for prototyping. Needs safety review and user testing before any real use. |
| `2`     | User testing        | Printed prototypes are being evaluated with consenting participants in a supervised pilot. |
| `3`     | Validated           | Validated through testing and, where required, qualified professional review.          |

The stage drives the `StatusBadge` and the four-step `StageMeter`
(`components/ui/StatusBadge.tsx`), so changing the number updates the badge
and meter everywhere.

As of this writing, the Gas-Knob Lever, Tumbler Handle and Tablet Popper are
at stage `1`. The Tower-Bolt Lever, Padlock-Key Turner and Thick Adaptive
Grips are at stage `0`. No product is at `2` or `3`.

### Moving a product to a new stage

Edit both of these fields together:

```ts
stage: 2,
status: "User testing — printed prototypes being evaluated with consenting participants in a supervised pilot.",
```

- `stage` must be `0`, `1`, `2` or `3`.
- `status` is the one-line status shown with the product. It should match the
  stage and name what is still outstanding. For example, the Gas-Knob Lever
  says it "requires qualified appliance-safety review and validation before
  real-world use".

Before moving a product forward, check that the move is true:

- **To `2` (User testing):** printed prototypes exist and are being tried by
  real participants who have given informed consent, under supervision.
- **To `3` (Validated):** testing is complete, results are published on the
  site (see [Pilot results](#pilot-results)), and any required professional
  review is done. For the Gas-Knob Lever this means a qualified
  appliance-safety assessment. For the Tablet Popper it means review of
  medication handling. When the first product reaches this stage, also update
  the description of the `validated` stage in `developmentStages`, which
  currently says "No Sahaj Kit product has reached this stage."

### Other product fields

| Field              | Notes |
| ------------------ | ----- |
| `purpose`          | One line. Use "helping", "designed to", "aims to". Avoid "cures", "guarantees" and "eliminates". |
| `householdObject`  | The real object the tool is designed around. |
| `problem`          | The difficulty the person has today. |
| `concept`          | How the concept is meant to work. Say "compatible" knobs, tumblers or keys. Do not imply universal fit. |
| `howItWorks`       | Three short `{ title, text }` steps. |
| `personalisation`  | What can be sized or chosen for the person. |
| `safety`           | What must be resolved before real-world use. **Never remove an item just to make the product look better.** Remove one only after it has actually been resolved, and say how in `status` or on the safety page. |
| `importantNote`    | Optional warning that must accompany the product wherever it appears (used for the Gas-Knob Lever). |
| `accent`           | `"terracotta"` or `"marigold"`, the colour of the printed part in illustrations. |

### Adding a new product

1. Add the slug to the `ProductSlug` union.
2. Add an entry to `products` with the next `index` (`"07"`), `stage: 0` and
   an honest `status`.
3. Add an illustration in `components/illustrations/products/` and register it
   in the `map` in `components/illustrations/products/index.tsx`. TypeScript
   will report an error until every slug has an illustration.
4. If it needs a new `category`, add it to `ProductCategory`.

Ideas that are not in development belong in `futureCategories`, not in
`products`.

`gripThicknesses` are illustrative sizes for the interactive grip visual. They
are not product specifications.

---

## Pilot results

File: `lib/impact.ts`

`pilotResults` is **empty on purpose**. Nothing has been measured yet, so the
impact page describes *intended* impact (`impactThemes`, `homeImpactAreas`)
and a *proposed* framework (`pilotMetrics`).

When you have real results, add one entry per measured outcome:

```ts
export const pilotResults: { metric: string; result: string; sample: string; method: string }[] = [
  {
    metric: "Perceived ease of use (Tumbler Handle prototype)",
    result: "Median rating rose from 2 to 4 on a 1–5 scale",
    sample: "8 participants aged 62–81, Pune, March 2027",
    method: "Each participant lifted a filled tumbler with and without the handle; rated ease on a 1–5 scale after each attempt. Supervised by …",
  },
];
```

The values above are a format example only. Do not publish them.

Rules for results:

- **Every result has a `method` and a `sample`.** State the number of
  participants, who they were in general terms, where and when.
- Report what was measured, including results that were neutral or negative.
- Small pilots are fine. Do not present them as proof. Words such as
  "in a small pilot of 8 participants" are honest. "Proven to" is not.
- Use the metric names from `pilotMetrics` where they apply, so results line
  up with the framework the site already describes.
- Never identify participants. Do not publish names, photos or quotes
  without separate, explicit consent.
- When results exist, update the wording in `lib/impact.ts` that calls the
  impact "intended" or the measures "proposed", where that is no longer true.

---

## Team members

File: `lib/team.ts`

`team` is empty, and the About page hides the team section while it is
empty. Add real people only, with their agreement:

```ts
export const team: TeamMember[] = [
  {
    name: "Full Name",
    role: "Co-founder, Design",
    bio: "One or two sentences, ideally in their own words.", // optional
    photo: "/images/team/full-name.jpg",                      // optional
    link: "https://www.linkedin.com/in/…",                    // optional
  },
];
```

- Put photos in `public/images/team/`. Square images of about 800×800 px
  work well. Use a JPG or WebP under 300 KB.
- Only list advisers or clinicians who have agreed to be named, and describe
  their role accurately ("advising on …"). Do not imply they endorse the
  products.

---

## Sources

File: `lib/sources.ts`

Every external reference on the Research page is a `Source`:

```ts
{
  id: "short-kebab-id",            // unique; used by stats and links
  title: "Exact title of the document",
  publisher: "Authors / organisation — journal, volume(issue), pages",
  year: "2024",                    // or "Ongoing" / "Retail listing" where accurate
  url: "https://…",                // link to the document itself
  kind: "Existing research",       // see SourceKind
  summary: "What the source is, in one sentence.",
  relevance: "Why it matters to Sahaj Kit's work.",
  keyPoints: ["Optional points taken directly from the source."],
}
```

- `kind` must be one of `"Existing research"`, `"Existing open-source work"`,
  `"Existing work in India"` or `"Existing market"`. Add a new kind to
  `SourceKind` only if none fits.
- **Read the source before adding it.** `keyPoints` must say what the source
  says, with the same numbers, population and year. Do not round, extrapolate
  or generalise.
- Prefer primary sources (the survey report or the journal article) over news
  coverage of them.
- Crediting related work is good practice. The existing entries acknowledge
  Makers Making Change, the ICRC Enable Makeathon and products already on sale
  in India. Keep that.

---

## Statistics

File: `lib/stats.ts`

Each statistic is shown with its source and year. Every field is required:

```ts
{
  id: "adl",
  value: 24,                 // number used by the count-up animation
  suffix: "%",               // e.g. "%", " million"
  label: "reported difficulty with at least one basic activity of daily living",
  detail: "Longer explanation including the population (e.g. people aged 60+).",
  source: "LASI Wave 1, India Report – Executive Summary (IIPS et al., 2020)",
  year: "Survey 2017–18",    // the year the data refers to
  sourceId: "lasi-executive-summary",
}
```

- **Always include `source` and `year`.** `year` is the period the data
  describes (survey year, census year, or "Projected for 2050"), which is not
  always the publication year.
- `sourceId` must match an `id` in `lib/sources.ts`. The `SourceRef` type in
  `lib/stats.ts` currently allows only `"lasi-executive-summary"`. If a new
  statistic comes from another source, add that source to `lib/sources.ts`
  first, then add its id to `SourceRef`.
- State the population in `label` or `detail` (for example "people aged 60
  and above"). A percentage without its population is misleading.
- These are historical figures. Do not describe them as "today", "live" or
  "currently". When a newer edition (for example a later LASI wave) is
  published, update the value, the year and the source together.
- `statsSourceUrl` is the link shown next to the statistics block. Update it
  if the statistics come from a different document.

---

## Hero photo

File: `lib/site.ts` (`heroPhoto`)

The homepage hero uses an illustration so that no unbuilt product appears in
a photograph as if it were in use. To use a real photo instead:

1. Make sure the photo is **genuine**: a real pilot participant using a real
   Sahaj Kit prototype, or a real person with an everyday object and no
   product shown. No stock photos presented as users, and no AI-generated or
   edited images.
2. Get **informed, written consent** from everyone identifiable in the photo
   for its use on the public website. Keep the consent record. Respect a
   withdrawal of consent by removing the photo.
3. Put the file in `public/images/`, for example `public/images/hero.jpg`.
   Use a landscape image of about 2000 px wide, compressed to under 400 KB.
4. Set:

   ```ts
   heroPhoto: { src: "/images/hero.jpg", alt: "An older woman turning a gas-stove knob using a printed lever prototype during a supervised pilot session" },
   ```

   The `alt` text should describe what is in the photo. If a prototype is
   shown, the surrounding copy must still make clear it is a prototype under
   test.

Set `heroPhoto` back to `null` to return to the illustration.

Other values in `lib/site.ts` (`tagline`, `mission`, `vision`, `philosophy`,
`description`) are used in page copy and metadata. The site URL and public
contact email come from the `NEXT_PUBLIC_SITE_URL` and
`NEXT_PUBLIC_CONTACT_EMAIL` environment variables, not from this file (see
[`DEPLOYMENT.md`](DEPLOYMENT.md)).

---

## The honesty rules

Sahaj Kit's users are older people and people with limited hand strength,
and some concepts would be used near a gas flame, with hot drinks or with
medication. An overstated claim on this site could lead someone to rely on
something that has not been tested. These rules apply to every page and every
`lib/` file.

1. **No unverified claims.** Do not add testimonials, reviews, user or
   household counts, partner or press logos, awards, certifications, prices,
   availability, or "clinically proven", "safe", "approved" and similar,
   unless the thing is real and you can point to evidence.
2. **Label concept, prototype and validated.** Every product shows its stage.
   Use the stage words exactly: *design concept*, *prototype concept*, *user
   testing*, *validated*. In copy, say "concept", "prototype" or "being
   tested" as appropriate, and never describe a concept as a finished
   product.
3. **Cite every statistic.** Every number about the world has a source, a
   year and a link in `lib/stats.ts` and `lib/sources.ts`. If you cannot cite
   it, leave it out.
4. **Intended is not achieved.** Use "aims to", "designed to help" and
   "could" for impact until `pilotResults` shows otherwise, and then state
   the method and sample size.
5. **Keep the safety notes.** A product's `safety` list and `importantNote`
   stay with it. They are removed only when the issue has really been
   resolved.
6. **Not medical advice.** The measurement guide and products are not a
   clinical assessment, and they do not replace an occupational therapist,
   doctor or pharmacist. Keep the existing notes that say so (for example in
   `lib/process.ts`).
7. **Consent for people.** Real names, photos and quotes need the person's
   explicit consent. Team members agree to be listed. Partners agree to be
   named.
8. **Credit others.** Acknowledge existing open-source and Indian assistive
   work instead of presenting the idea as unprecedented.

If you are unsure whether a sentence meets these rules, choose the more
modest wording.

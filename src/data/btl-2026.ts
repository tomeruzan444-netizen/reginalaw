// National Insurance general disability figures for the calculator.
// Every number here comes from btl.gov.il; update this file only, once a year (January).

const SRC = {
  rates: 'https://www.btl.gov.il/benefits/Disability/Pages/%D7%A9%D7%99%D7%A2%D7%95%D7%A8%D7%99%20%D7%94%D7%A7%D7%A6%D7%91%D7%94.aspx',
  work: 'https://www.btl.gov.il/benefits/Disability/Pages/laavod.aspx',
  t100: 'https://www.btl.gov.il/benefits/Disability/Pages/100per.aspx',
  t74: 'https://www.btl.gov.il/benefits/Disability/Pages/74Per.aspx',
  t65: 'https://www.btl.gov.il/benefits/Disability/Pages/65Per.aspx',
  t60: 'https://www.btl.gov.il/benefits/Disability/Pages/60Per.aspx',
};

export type Degree = 100 | 74 | 65 | 60;

export const btl = {
  year: 2026,
  effectiveFrom: '01.01.2026',
  lastUpdated: '2026-12-06',
  sources: SRC,

  /** Monthly pension for a single person, by incapacity degree (75% is paid as 100%). src: rates */
  base: { 100: 4711, 74: 3211, 65: 2894, 60: 2718 } as Record<Degree, number>,

  /** Spouse supplement. Partial degrees get these lower amounts only while work income is up to partialFullSupplementsFrom. src: rates */
  spouse: { 100: 1518, 74: 1123, 65: 987, 60: 911 } as Record<Degree, number>,
  /** Per child, for the first two children. Same rule as spouse. src: rates */
  child: { 100: 1214, 74: 898, 65: 789, 60: 728 } as Record<Degree, number>,
  maxChildren: 2,

  /** Spouse supplement is paid only if the spouse's total gross income is up to this, and the spouse gets no other benefit. src: rates */
  spouseIncomeCap: 7848,

  /** Partial degrees earning more than this get the full (100%) supplements. src: rates, work */
  partialFullSupplementsFrom: 2891,

  /** Work income below this is required to file a new claim. src: work */
  newClaimIncomeCap: 8261,

  /** Non-work income: ignored up to this amount; the rest is deducted only when the pension with supplements exceeds the floor, and never below it. src: rates */
  nonWorkDisregard: 1566,
  nonWorkFloor: 4711,

  /** Work income up to which nothing is deducted, by degree. src: t100, t74, t65, t60 */
  noReductionUpTo: { 100: 6916, 74: 11278, 65: 12071, 60: 12511 } as Record<Degree, number>,

  /**
   * Reduction schedule for work income, measured from the 100% threshold.
   * BTL publishes it as tables in 500 NIS steps, not as a formula. These brackets reproduce
   * every cell of all four 2026 tables (see src/lib/disability-calc.test.ts).
   * A partial degree is reduced by schedule(income) - schedule(its own threshold).
   */
  schedule: [
    { from: 6916, rate: 0.3 },
    { from: 9362, rate: 0.4 },
    { from: 12805, rate: 0.6 },
  ],

  /** The tables stop paying at the first 500 NIS row where the remainder falls below one step; we follow the tables. */
  tableStep: 500,

  /** Benefits that come with the pension are kept this long if it stopped only because of high income. src: work */
  keepBenefitsMonths: 36,
};

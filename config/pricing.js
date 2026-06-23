// =============================================================
//  PRICING CONFIGURATION  —  edit your quote logic here
// =============================================================
// All base prices are set in NAIRA (NGN) and converted on the fly
// to the currency the visitor chooses, using the exchange rates
// below. Pricing is driven by:
//
//   • Assignment type
//   • Deadline band  ->  "short" (7 days or less) vs "long" (14 / 30 days)
//   • Word count     ->  only matters for Assignment (>3000 words)
//                         and Proofreading (>5000 words)
//
// Academic level (High School / Undergraduate / Master's / PhD)
// does NOT change the price — it is collected for the quote only.
// -------------------------------------------------------------

// -------------------------------------------------------------
//  Exchange rates — BASE is NGN (rate: 1).
//  Edit these to current FX whenever you like.
//    USD rate = 1 / (naira per $1)   ->  here ₦1,600 ≈ $1
//    GBP rate = 1 / (naira per £1)   ->  here ₦2,000 ≈ £1
// -------------------------------------------------------------
const NAIRA_PER_USD = 1600;
const NAIRA_PER_GBP = 2000;

export const currencies = {
  GBP: { code: 'GBP', symbol: '£', label: 'GBP (£)', rate: 1 / NAIRA_PER_GBP, step: 1 },
  USD: { code: 'USD', symbol: '$', label: 'USD ($)', rate: 1 / NAIRA_PER_USD, step: 1 },
  NGN: { code: 'NGN', symbol: '₦', label: 'NGN (₦)', rate: 1, step: 500 },
};

export const defaultCurrency = 'GBP';

// -------------------------------------------------------------
//  Base prices in NAIRA.  Tune any number here to change pricing.
// -------------------------------------------------------------
export const pricingNGN = {
  // Essay / Coursework / Report / Case Study (and Literature Review,
  // Article Review, Presentation by default — see note below).
  essay: { long: 100000, short: 150000 },

  // Assignment: standard up to 3000 words, higher above 3000 words.
  assignment: {
    standard: { long: 100000, short: 150000 }, // ≤ 3000 words
    large: { long: 150000, short: 200000 }, //   > 3000 words
    wordThreshold: 3000,
  },

  // Research Proposal — flat fee, any level / any deadline.
  researchProposal: 100000,

  // Dissertation — flat fee, higher for short deadlines.
  dissertation: { long: 400000, short: 500000 },

  // Dissertation Chapter = dissertation fee ÷ this number.
  dissertationChapters: 5,

  // Proofreading — by word count, deadline does not change it.
  proofreading: { upTo5000: 50000, over5000: 100000, wordThreshold: 5000 },

  // Editing — flat fee, any deadline.
  editing: 100000,
};

// Deadlines that count as a "short" turnaround (7 days or less).
const SHORT_DEADLINES = ['24h', '2d', '3d', '5d', '7d'];

// -------------------------------------------------------------
//  Academic levels  (collected for the quote — no price effect)
// -------------------------------------------------------------
export const academicLevels = [
  { id: 'high-school', label: 'High School' },
  { id: 'undergraduate', label: 'Undergraduate' },
  { id: 'masters', label: "Master's" },
  { id: 'phd', label: 'PhD' },
];

// -------------------------------------------------------------
//  Deadlines
// -------------------------------------------------------------
export const deadlines = [
  { id: '24h', label: '24 Hours' },
  { id: '2d', label: '2 Days' },
  { id: '3d', label: '3 Days' },
  { id: '5d', label: '5 Days' },
  { id: '7d', label: '7 Days' },
  { id: '14d', label: '14 Days' },
  { id: '30d', label: '30 Days' },
  { id: 'custom', label: 'Custom Date' },
];

// -------------------------------------------------------------
//  Assignment types
// -------------------------------------------------------------
export const assignmentTypes = [
  { id: 'essay', label: 'Essay' },
  { id: 'assignment', label: 'Assignment' },
  { id: 'coursework', label: 'Coursework' },
  { id: 'report', label: 'Report' },
  { id: 'literature-review', label: 'Literature Review' },
  { id: 'research-proposal', label: 'Research Proposal' },
  { id: 'dissertation-chapter', label: 'Dissertation Chapter' },
  { id: 'dissertation', label: 'Dissertation' },
  { id: 'case-study', label: 'Case Study' },
  { id: 'article-review', label: 'Article Review' },
  { id: 'presentation', label: 'Presentation' },
  { id: 'proofreading', label: 'Proofreading' },
  { id: 'editing', label: 'Editing' },
];

// -------------------------------------------------------------
//  Referencing styles (no price impact — informational)
// -------------------------------------------------------------
export const referencingStyles = [
  { id: 'harvard', label: 'Harvard' },
  { id: 'apa', label: 'APA' },
  { id: 'mla', label: 'MLA' },
  { id: 'oscola', label: 'OSCOLA' },
  { id: 'ieee', label: 'IEEE' },
  { id: 'vancouver', label: 'Vancouver' },
  { id: 'other', label: 'Other' },
];

// -------------------------------------------------------------
//  Defaults for the calculator's first render.
// -------------------------------------------------------------
export const calculatorDefaults = {
  assignmentType: 'essay',
  academicLevel: 'undergraduate',
  deadline: '7d',
  wordCount: 1500,
  referencingStyle: 'harvard',
  currency: defaultCurrency,
};

// Pretty money formatting per currency.
export function formatPrice(amount, currencyCode = defaultCurrency) {
  const currency = currencies[currencyCode] || currencies[defaultCurrency];
  const rounded = Math.round(amount);
  const withSeparators = rounded.toLocaleString('en-US');
  return `${currency.symbol}${withSeparators}`;
}

// Work out whether a deadline is "short" (≤7 days) or "long" (14/30 days).
// For a custom date we measure the days from today.
export function deadlineBand(deadlineId, customDate) {
  if (deadlineId === 'custom') {
    if (customDate) {
      const days = Math.ceil(
        (new Date(customDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
      );
      return days <= 7 ? 'short' : 'long';
    }
    return 'long'; // neutral default until a date is picked
  }
  return SHORT_DEADLINES.includes(deadlineId) ? 'short' : 'long';
}

// -------------------------------------------------------------
//  Base price in NAIRA for a given selection.
// -------------------------------------------------------------
export function basePriceNGN({ assignmentType, deadline, wordCount, customDate }) {
  const band = deadlineBand(deadline, customDate); // 'short' | 'long'
  const words = Math.max(0, Number(wordCount) || 0);
  const p = pricingNGN;

  switch (assignmentType) {
    case 'assignment': {
      const tier = words > p.assignment.wordThreshold ? p.assignment.large : p.assignment.standard;
      return tier[band];
    }
    case 'research-proposal':
      return p.researchProposal;
    case 'dissertation':
      return p.dissertation[band];
    case 'dissertation-chapter':
      return p.dissertation[band] / p.dissertationChapters;
    case 'proofreading':
      return words > p.proofreading.wordThreshold
        ? p.proofreading.over5000
        : p.proofreading.upTo5000;
    case 'editing':
      return p.editing;
    // Essay group — essay, coursework, report, case study, and (by
    // default) literature review, article review & presentation.
    case 'essay':
    case 'coursework':
    case 'report':
    case 'case-study':
    case 'literature-review':
    case 'article-review':
    case 'presentation':
    default:
      return p.essay[band];
  }
}

// -------------------------------------------------------------
//  Core estimate calculator.
//  Returns { valid, total (chosen currency), totalNGN, perPage, pages, currency, band }
//  Academic level is accepted but does not affect the price.
// -------------------------------------------------------------
export function calculateEstimate({
  assignmentType,
  deadline,
  wordCount,
  customDate,
  currency = defaultCurrency,
}) {
  const cur = currencies[currency] || currencies[defaultCurrency];
  const ngn = basePriceNGN({ assignmentType, deadline, wordCount, customDate });
  const words = Math.max(0, Number(wordCount) || 0);

  if (!ngn || ngn <= 0) {
    return { valid: false, total: 0, totalNGN: 0, perPage: 0, pages: 0, currency: cur, band: deadlineBand(deadline, customDate) };
  }

  // Convert from NGN and round up to a tidy step.
  const converted = ngn * cur.rate;
  const total = Math.ceil(converted / cur.step) * cur.step;
  const pages = Math.max(1, Math.round(words / 275));
  const perPage = total / pages;

  return {
    valid: true,
    total,
    totalNGN: ngn,
    perPage,
    pages,
    currency: cur,
    band: deadlineBand(deadline, customDate),
  };
}

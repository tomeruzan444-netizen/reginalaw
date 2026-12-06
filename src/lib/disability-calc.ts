import { btl, type Degree } from '../data/btl-2026';

export type Medical = 'lt40' | '40to59' | '60plus' | 'unknown';
export type ClaimStatus = 'yes' | 'no' | 'pending';

export interface CalcInput {
  medical?: Medical;
  claim?: ClaimStatus;
  degree?: Degree | 'unknown';
  workIncome?: number;
  nonWorkIncome?: number;
  hasSpouse?: boolean;
  spouseIncome?: number;
  spouseOtherBenefit?: boolean;
  children?: number;
}

export type CheckStatus = 'ok' | 'warn' | 'missing';
export interface Check { id: string; status: CheckStatus; label: string; text: string }

export interface CalcResult {
  degree: Degree | null;
  base: number;
  spouseSupplement: number;
  childSupplement: number;
  eligibleChildren: number;
  workReduction: number;
  nonWorkReduction: number;
  total: number;
  totalWithWork: number;
  range: { min: number; max: number } | null;
  stoppedByIncome: boolean;
  checks: Check[];
}

const r = Math.round;
const fmt = (n: number) => r(n).toLocaleString('he-IL');

/** Cumulative reduction on the 100% schedule for a given work income. */
export function schedule(income: number): number {
  const s = btl.schedule;
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const lo = s[i].from;
    const hi = i + 1 < s.length ? s[i + 1].from : Infinity;
    if (income > lo) total += (Math.min(income, hi) - lo) * s[i].rate;
  }
  return total;
}

/** Income at which the schedule reaches a given amount. */
function scheduleInverse(amount: number): number {
  const s = btl.schedule;
  let acc = 0;
  for (let i = 0; i < s.length; i++) {
    const lo = s[i].from;
    const hi = i + 1 < s.length ? s[i + 1].from : Infinity;
    const cap = (hi - lo) * s[i].rate;
    if (acc + cap >= amount) return lo + (amount - acc) / s[i].rate;
    acc += cap;
  }
  return Infinity;
}

function supplements(degree: Degree, workIncome: number) {
  const full = degree === 100 || workIncome > btl.partialFullSupplementsFrom;
  const d: Degree = full ? 100 : degree;
  return { spouse: btl.spouse[d], child: btl.child[d] };
}

/** The pension for one degree, before the non-work income rule. */
export function pensionFor(degree: Degree, workIncome: number, spouseOk: boolean, kids: number) {
  const sup = supplements(degree, workIncome);
  const base = btl.base[degree];
  const spouseSupplement = spouseOk ? sup.spouse : 0;
  const childSupplement = kids * sup.child;
  const gross = base + spouseSupplement + childSupplement;
  const own = schedule(btl.noReductionUpTo[degree]);
  let reduction = Math.max(0, schedule(workIncome) - own);
  // Same stopping point for every degree: the first table row where less than one step remains.
  const full = btl.base[100] + (spouseOk ? btl.spouse[100] : 0) + kids * btl.child[100];
  const zero = scheduleInverse(full);
  const stopAt = Math.floor(zero / btl.tableStep) * btl.tableStep;
  const stopped = workIncome >= stopAt;
  if (stopped) reduction = gross;
  reduction = Math.min(reduction, gross);
  return { base, spouseSupplement, childSupplement, reduction, total: gross - reduction, stopped };
}

export function calculate(input: CalcInput): CalcResult {
  const work = Math.max(0, input.workIncome ?? 0);
  const nonWork = Math.max(0, input.nonWorkIncome ?? 0);
  const kidsIn = Math.max(0, Math.floor(input.children ?? 0));
  const kids = Math.min(kidsIn, btl.maxChildren);
  const spouseOk = !!input.hasSpouse && !input.spouseOtherBenefit && (input.spouseIncome ?? 0) <= btl.spouseIncomeCap;
  const degree: Degree | null = typeof input.degree === 'number' ? input.degree : null;
  const checks: Check[] = [];

  const applyNonWork = (total: number) => {
    if (total <= btl.nonWorkFloor) return { total, cut: 0 };
    const excess = Math.max(0, nonWork - btl.nonWorkDisregard);
    const after = Math.max(btl.nonWorkFloor, total - excess);
    return { total: after, cut: total - after };
  };

  let res = { base: 0, spouseSupplement: 0, childSupplement: 0, reduction: 0, total: 0, stopped: false };
  let nonWorkReduction = 0;
  let range: CalcResult['range'] = null;

  if (degree) {
    res = pensionFor(degree, work, spouseOk, kids);
    const nw = applyNonWork(res.total);
    nonWorkReduction = nw.cut;
    res.total = nw.total;
  } else {
    const all = ([60, 65, 74, 100] as Degree[]).map((d) => applyNonWork(pensionFor(d, work, spouseOk, kids).total).total);
    range = { min: r(Math.min(...all)), max: r(Math.max(...all)) };
  }

  // Income condition
  if (input.workIncome === undefined) {
    checks.push({ id: 'income', status: 'missing', label: 'חסר נתון', text: 'הזינו את ההכנסה החודשית מעבודה.' });
  } else if (work >= btl.newClaimIncomeCap && input.claim !== 'yes') {
    checks.push({ id: 'income', status: 'warn', label: 'שימו לב', text: `ההכנסה מעבודה מעל ${fmt(btl.newClaimIncomeCap)} ש״ח. בתביעה חדשה זה מעל התקרה.` });
  } else {
    checks.push({ id: 'income', status: 'ok', label: 'תקין', text: input.claim === 'yes' && work >= btl.newClaimIncomeCap ? 'כבר נקבעה לכם דרגה, ולכן ההכנסה רק מקטינה את הקצבה.' : 'עומדים בתנאי ההכנסה לתביעה.' });
  }

  // Medical threshold
  if (!input.medical || input.medical === 'unknown') {
    checks.push({ id: 'medical', status: 'missing', label: 'חסר נתון', text: 'אחוזי הנכות הרפואית עוד לא נקבעו, והם תנאי סף לקצבה.' });
  } else if (input.medical === 'lt40') {
    checks.push({ id: 'medical', status: 'warn', label: 'שימו לב', text: 'מתחת ל-40% נכות רפואית אין זכאות לקצבה.' });
  } else {
    checks.push({ id: 'medical', status: 'ok', label: 'תקין', text: 'אחוזי הנכות הרפואית עוברים את הסף.' });
  }

  // Spouse
  if (input.hasSpouse) {
    if (spouseOk) checks.push({ id: 'spouse', status: 'ok', label: 'תקין', text: 'יש זכאות לתוספת עבור בן או בת הזוג.' });
    else if (input.spouseOtherBenefit) checks.push({ id: 'spouse', status: 'warn', label: 'שימו לב', text: 'בן או בת זוג שמקבלים קצבה אחרת לא מזכים בתוספת.' });
    else checks.push({ id: 'spouse', status: 'warn', label: 'שימו לב', text: `הכנסת בן או בת הזוג מעל ${fmt(btl.spouseIncomeCap)} ש״ח, ולכן אין תוספת.` });
  }

  // Children
  if (kidsIn > 0) {
    checks.push(kidsIn > btl.maxChildren
      ? { id: 'children', status: 'warn', label: 'שימו לב', text: `התוספת משולמת לשני ילדים בלבד, גם כשיש ${kidsIn}.` }
      : { id: 'children', status: 'ok', label: 'תקין', text: `תוספת עבור ${kidsIn === 1 ? 'ילד אחד' : 'שני ילדים'}.` });
  }

  // Work reduction
  if (degree) {
    if (res.stopped) checks.push({ id: 'work', status: 'warn', label: 'שימו לב', text: `בהכנסה הזאת הקצבה נעצרת. ההטבות הנלוות נשמרות ${btl.keepBenefitsMonths} חודשים.` });
    else if (res.reduction > 0) checks.push({ id: 'work', status: 'warn', label: 'שימו לב', text: `ההכנסה מעבודה מקטינה את הקצבה ב-${fmt(res.reduction)} ש״ח.` });
    else checks.push({ id: 'work', status: 'ok', label: 'תקין', text: `אין הפחתה עד הכנסה של ${fmt(btl.noReductionUpTo[degree])} ש״ח מעבודה.` });
  } else {
    checks.push({ id: 'work', status: 'missing', label: 'חסר נתון', text: 'בלי דרגת אי כושר אפשר להציג טווח בלבד.' });
  }

  const total = r(res.total);
  return {
    degree,
    base: r(res.base),
    spouseSupplement: r(res.spouseSupplement),
    childSupplement: r(res.childSupplement),
    eligibleChildren: kids,
    workReduction: r(res.reduction),
    nonWorkReduction: r(nonWorkReduction),
    total,
    totalWithWork: r((degree ? total : range ? range.max : 0) + work),
    range,
    stoppedByIncome: res.stopped,
    checks,
  };
}

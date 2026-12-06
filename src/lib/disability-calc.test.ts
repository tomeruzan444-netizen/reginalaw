import { describe, expect, it } from 'vitest';
import { calculate, pensionFor } from './disability-calc';
import data from './btl-tables-2026.json';
import type { Degree } from '../data/btl-2026';

const families = [
  { spouse: false, kids: 0 }, { spouse: false, kids: 1 }, { spouse: false, kids: 2 },
  { spouse: true, kids: 0 }, { spouse: true, kids: 1 }, { spouse: true, kids: 2 },
];

describe('matches every cell of the official BTL 2026 tables', () => {
  for (const [deg, rows] of Object.entries(data.tables)) {
    for (const row of rows as { income: number[]; amounts: number[] }[]) {
      for (const income of row.income) {
        it(`${deg}% at ${income}`, () => {
          const got = families.map((f) => Math.round(pensionFor(Number(deg) as Degree, income, f.spouse, f.kids).total));
          // BTL rounds half-shekel child supplements (728.5) either way; allow 1 NIS.
          got.forEach((v, i) => expect(Math.abs(v - row.amounts[i])).toBeLessThanOrEqual(1));
        });
      }
    }
  }
});

describe('required scenarios', () => {
  it('single 100% without income = 4,711', () => {
    expect(calculate({ degree: 100, workIncome: 0 }).total).toBe(4711);
  });
  it('100% with spouse and 2 children = 8,657', () => {
    expect(calculate({ degree: 100, workIncome: 0, hasSpouse: true, spouseIncome: 0, children: 2 }).total).toBe(8657);
  });
  it('60% without family = 2,718', () => {
    expect(calculate({ degree: 60, workIncome: 0 }).total).toBe(2718);
  });
  it('3 children get a supplement for two only', () => {
    const r = calculate({ degree: 100, workIncome: 0, children: 3 });
    expect(r.eligibleChildren).toBe(2);
    expect(r.childSupplement).toBe(2428);
    expect(r.checks.find((c) => c.id === 'children')?.status).toBe('warn');
  });
  it('spouse earning 8,000 = no spouse supplement', () => {
    const r = calculate({ degree: 100, workIncome: 0, hasSpouse: true, spouseIncome: 8000 });
    expect(r.spouseSupplement).toBe(0);
    expect(r.total).toBe(4711);
  });
  it('work income 9,000 = income ceiling warning for a new claim', () => {
    const r = calculate({ degree: 100, workIncome: 9000, claim: 'no' });
    expect(r.checks.find((c) => c.id === 'income')?.status).toBe('warn');
    expect(r.total).toBe(4086);
  });
});

describe('other rules', () => {
  it('partial degree with low income gets reduced supplements', () => {
    expect(calculate({ degree: 74, workIncome: 0, hasSpouse: true, children: 1 }).total).toBe(3211 + 1123 + 898);
  });
  it('partial degree earning above 2,891 gets full supplements', () => {
    expect(calculate({ degree: 74, workIncome: 3000, hasSpouse: true, children: 1 }).total).toBe(3211 + 1518 + 1214);
  });
  it('non-work income: 1,566 ignored, not below 4,711', () => {
    expect(calculate({ degree: 100, children: 2, nonWorkIncome: 3000 }).total).toBe(7139 - (3000 - 1566));
    expect(calculate({ degree: 100, children: 2, nonWorkIncome: 9000 }).total).toBe(4711);
    expect(calculate({ degree: 100, nonWorkIncome: 9000 }).total).toBe(4711);
  });
  it('unknown degree gives a range', () => {
    expect(calculate({ degree: 'unknown', workIncome: 0 }).range).toEqual({ min: 2718, max: 4711 });
  });
  it('pension stops at the table ceiling', () => {
    expect(calculate({ degree: 100, workIncome: 17000 }).stoppedByIncome).toBe(true);
    expect(calculate({ degree: 100, workIncome: 17000 }).total).toBe(0);
  });
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { CATEGORIES, BILLS, GOALS, USDA_PLANS, HOUSEHOLD, TRANSACTIONS } from "../app/data.js";
import { money, monthTotals, spentPct, paceState, billsSummary, goalProgress, splitCheck, groceryBenchmark, txSums, donutSlices } from "../app/logic.js";

test("the worked example is zero-based: planned lines sum to take-home pay", () => {
  const t = monthTotals(CATEGORIES, HOUSEHOLD.takeHome);
  assert.equal(t.planned, HOUSEHOLD.takeHome);
  assert.equal(t.unallocated, 0);
});

test("money formats with commas and no cents", () => {
  assert.equal(money(6550), "$6,550");
  assert.equal(money(-25), "-$25");
});

test("dining is the one line over plan, and pace flags it", () => {
  const dining = CATEGORIES.find((c) => c.id === "dining");
  assert.ok(spentPct(dining) > 100);
  assert.equal(paceState(dining, HOUSEHOLD.dayOfMonth, HOUSEHOLD.daysInMonth), "over");
  const rent = CATEGORIES.find((c) => c.id === "housing");
  assert.equal(paceState(rent, 24, 30), "ok");
});

test("bills summary matches the seeded paid set", () => {
  const paid = new Set(BILLS.filter((b) => b.paid).map((b) => b.id));
  const s = billsSummary(BILLS, paid);
  assert.equal(s.total, 2818);
  assert.equal(s.paid, 2299);
  assert.equal(s.due, 519);
  assert.equal(s.paidCount, 5);
});

test("goal months are ceiling divisions of what is left", () => {
  const ef = goalProgress(GOALS[0]);
  assert.equal(ef.remaining, 3600);
  assert.equal(ef.months, 9);
  assert.equal(ef.pct, 64);
  assert.equal(goalProgress(GOALS[1]).months, 10);
  assert.equal(goalProgress(GOALS[2]).months, 20);
});

test("goal monthly contributions add up to the savings budget line", () => {
  const monthly = GOALS.reduce((t, g) => t + g.monthly, 0);
  const savings = CATEGORIES.find((c) => c.id === "savings");
  assert.equal(monthly, savings.planned);
});

test("50/30/20 split of the example plan is needs-heavy, like real families", () => {
  const s = splitCheck(CATEGORIES);
  assert.equal(s.total, 6550);
  assert.equal(s.needs, 77.7);
  assert.equal(s.wants, 10.1);
  assert.equal(s.save, 12.2);
});

test("grocery benchmark reads the USDA table", () => {
  assert.equal(groceryBenchmark(USDA_PLANS, "Family of 4", "moderate"), 1328);
  assert.equal(groceryBenchmark(USDA_PLANS, "2 adults", "thrifty"), 612);
});

test("transactions reconcile exactly with the ledger", () => {
  const s = txSums(TRANSACTIONS);
  assert.equal(s.income, HOUSEHOLD.takeHome);
  const t = monthTotals(CATEGORIES, HOUSEHOLD.takeHome);
  assert.equal(s.spent, t.spent);
  for (const c of CATEGORIES) assert.equal(s.perCat[c.id], c.spent, c.id);
  assert.equal(s.net, t.leftToSpend);
});

test("donut slices cover the full circle in order", () => {
  const slices = donutSlices(CATEGORIES.map((c) => ({ id: c.id, value: c.spent })));
  assert.equal(slices[0].from, -90);
  assert.ok(Math.abs(slices[slices.length - 1].to - 270) < 1e-9);
  const housing = slices.find((s) => s.id === "housing");
  assert.ok(Math.abs(housing.share - 1850 / 5975) < 1e-9);
});

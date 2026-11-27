[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/donghua9711-oss/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/donghua9711-oss/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# Ledger & Larder — the household budget book

A working household budget site: one family's month, planned to the dollar
against real published figures, with every tool live.

- **The month** — a zero-based ledger for a worked-example household
  (2 adults, 2 kids, $6,550 take-home): planned vs spent on 11 lines, pace
  flags, a donut of where the money went, and a note on each line comparing
  it with a published average.
- **Transactions** — all 41 entries behind the ledger, reconciling exactly
  with it (spending sums to each category's spent figure, pay sums to
  take-home), with search, category filters and a working add-entry form.
- **Planner** — type your own pay and amounts; the 50/30/20 split, the
  housing-over-30% warning and the USDA grocery benchmark recompute as you type.
- **Bills** — the month's fixed bills in due-date order; mark them paid and
  the totals move. Your ticks are kept in your own browser.
- **Goals** — three savings goals whose months-to-goal are computed from the
  same $800/month the ledger sets aside.
- **Real numbers** — the sources: U.S. Bureau of Labor Statistics, Consumer
  Expenditures 2024 (average household $78,535/year), and the USDA Food
  Plans, Cost of Food at Home (January 2025).

Static files, no build step, no network requests: open `app/index.html`
through any static server, on desktop or phone.

## Run the entry

```
node main.ts   # copies app/ + screenshots/ to the output folder and writes dossier.json
node serve.ts  # local preview of app/
node --test test/   # the budget maths, tested
```

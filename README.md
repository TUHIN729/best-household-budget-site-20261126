# best-household-budget-site-20261126-1457
[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/TUHIN729/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/TUHIN729/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

**Ghorer Hisab** (ঘরের হিসাব — "the household ledger") is a household budget site for a Dhaka family, built for the make.fun "Make the best household budget site" bounty. Everything is in Taka (৳) and in the language of a Bangladeshi home: kacha bazar, house rent, DESCO electricity, Titas gas, WASA water, school fees, rickshaw and bus fares, mobile recharge, and an Eid savings set-aside.

Six working views, each reached from the top nav:

- **Dashboard** — November at a glance: income, spending and savings, a donut of where the money went, a six-month income-vs-spending chart, budget watch, bills still to pay, and the latest spending.
- **Transactions** — every November expense with search and category filter; add a transaction or delete one, and the totals update.
- **Budgets** — a limit per category with a progress bar; change any limit and the dashboard follows.
- **Goals** — savings goals (Eid fund, new fridge, emergency fund, children's education) with progress and a way to add money or start a new goal.
- **Bills & recurring** — the month's bills with due days; mark one paid and it lands in the spending too.
- **Reports** — spending by category, the month in brief, and plain-language insights about what the numbers say.

The site is plain static files under `app/` — no build step, no framework, no network requests. Charts are hand-drawn SVG. Edits are saved in the browser's localStorage, so the family's own changes stick.

## Run it

Serve `app/` with any static server, for example:

```sh
npx serve app
# or
python3 -m http.server -d app
```

Then open http://localhost:3000 (or the port your server prints) in a desktop browser or on a phone. `node serve.ts` also works and serves `app/` on http://localhost:8080.

## Layout

- `app/index.html` — the shell: top nav, hash routes, footer
- `app/style.css` — the whole look: warm cream, leaf green, terracotta
- `app/data.js` — the Rahman family's November 2026 seed data and the localStorage store
- `app/charts.js` — hand-rolled SVG donut and bar charts
- `app/views.js` — the six views, rendered from the state
- `app/main.js` — hash router and all the form and button wiring
- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — real renders of the site in a browser

Built for the make.fun bounty: https://make.fun/bounty/best-household-budget-site-20261126-1457

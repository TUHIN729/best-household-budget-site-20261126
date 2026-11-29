// Ghorer Hisab — the six views of the household ledger. Each view is a
// function of the state that returns HTML; main.js wires the buttons up.

import {
  CATEGORIES, HOUSEHOLD, categoryById, totalIncome, totalSpent,
  spentByCategory, budgetFor, formatTaka, formatDate,
} from './data.js';
import { donutChart, trendChart, categoryBars } from './charts.js';

function monthProgress() {
  // The seed month is November 2026; "today" inside the site is 29 November,
  // so the month is 29 of 30 days through — the budget bars read against that.
  return { day: 29, daysInMonth: 30 };
}

function esc(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function viewDashboard(state) {
  const income = totalIncome(state);
  const spent = totalSpent(state);
  const saved = income - spent;
  const byCat = spentByCategory(state);
  const slices = CATEGORIES
    .map((c) => ({ label: c.label, value: byCat[c.id] ?? 0, color: c.color }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const { day, daysInMonth } = monthProgress();
  const pace = Math.round((day / daysInMonth) * 100);
  const totalBudget = state.budgets.reduce((s, b) => s + b.limit, 0);
  const budgetPct = Math.round((spent / totalBudget) * 100);
  const over = state.budgets
    .map((b) => ({ ...b, spent: byCat[b.category] ?? 0 }))
    .filter((b) => b.spent > b.limit);
  const upcoming = state.bills.filter((b) => !b.paid);
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const history = state.history.map((h) => ({ label: h.month.split(' ')[0], income: h.income, spent: h.spent }));

  return `
  <section class="hero">
    <div>
      <p class="eyebrow">${esc(HOUSEHOLD.name)} · ${esc(HOUSEHOLD.home)}</p>
      <h1>November, on track — ৳${saved.toLocaleString('en-IN')} still in hand</h1>
      <p class="lede">Income ৳${income.toLocaleString('en-IN')} · spent ৳${spent.toLocaleString('en-IN')} · ${pace}% of the month gone, ${budgetPct}% of the budget used. The biggest cost is rent, the biggest habit is the bazar.</p>
      <div class="hero-actions">
        <a class="btn primary" href="#/transactions">+ Add an expense</a>
        <a class="btn" href="#/budgets">Check budgets</a>
        <a class="btn" href="#/goals">Eid fund: 65% there</a>
      </div>
    </div>
    <div class="hero-cards">
      <div class="stat"><span class="stat-label">Income</span><strong>${formatTaka(income)}</strong><span class="stat-note">salary + tuition + freelance</span></div>
      <div class="stat"><span class="stat-label">Spent</span><strong>${formatTaka(spent)}</strong><span class="stat-note">${budgetPct}% of the ৳${totalBudget.toLocaleString('en-IN')} budget</span></div>
      <div class="stat good"><span class="stat-label">Left to save</span><strong>${formatTaka(saved)}</strong><span class="stat-note">${Math.round((saved / income) * 100)}% saved this month</span></div>
    </div>
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Where the money went</h2>
      ${donutChart(slices, spent)}
      <ul class="legend">${slices.slice(0, 6).map((s) => `<li><span class="dot" style="background:${s.color}"></span>${esc(s.label)}<b>${formatTaka(s.value)}</b></li>`).join('')}</ul>
    </article>
    <article class="card">
      <h2>Six months: income vs spending</h2>
      ${trendChart(history)}
      <p class="card-note">November kept spending under ৳72,000 while income stayed at ৳85,000 — the family saved ৳13,880, its second-best month since August.</p>
    </article>
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Budget watch</h2>
      ${over.length === 0
        ? '<p class="ok">Nothing over budget — every category is inside its limit for November.</p>'
        : `<p class="warn">${over.length} categor${over.length === 1 ? 'y is' : 'ies are'} over budget: ${over.map((b) => `${esc(categoryById(b.category).label)} (${formatTaka(b.spent)} of ${formatTaka(b.limit)})`).join(', ')}.</p>`}
      ${state.budgets.slice(0, 5).map((b) => {
        const spentCat = byCat[b.category] ?? 0;
        const pct = Math.min(100, Math.round((spentCat / b.limit) * 100));
        return `<div class="mini-bar"><span>${esc(categoryById(b.category).label)}</span><div class="track"><div class="fill" style="width:${pct}%;background:${pct > 100 ? '#b3261e' : categoryById(b.category).color}"></div></div><b>${pct}%</b></div>`;
      }).join('')}
      <p><a href="#/budgets">See all budgets →</a></p>
    </article>
    <article class="card">
      <h2>Bills still to pay</h2>
      ${upcoming.length === 0
        ? '<p class="ok">Every November bill is paid. December’s rent is due on the 5th.</p>'
        : `<ul class="bill-list">${upcoming.map((b) => `<li><span>${esc(b.name)}</span><b>${formatTaka(b.amount)}</b><span class="due">due ${b.dueDay} Nov</span></li>`).join('')}</ul>`}
      <p><a href="#/bills">Open Bills &amp; recurring →</a></p>
      <h2 class="sub">Latest spending</h2>
      <ul class="tx-mini">${recent.map((t) => `<li><span>${esc(t.description)}</span><b>−${formatTaka(t.amount)}</b><span class="due">${formatDate(t.date)}</span></li>`).join('')}</ul>
    </article>
  </section>`;
}

export function viewTransactions(state, filter) {
  const rows = [...state.transactions]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .filter((t) => {
      if (filter.category && t.category !== filter.category) return false;
      if (filter.q && !t.description.toLowerCase().includes(filter.q.toLowerCase())) return false;
      return true;
    });
  const spent = rows.reduce((s, r) => s + r.amount, 0);
  return `
  <section class="page-head">
    <div><h1>Transactions</h1><p class="lede">${rows.length} expenses in November · ${formatTaka(spent)} shown</p></div>
    <button class="btn primary" id="show-add-form">+ Add transaction</button>
  </section>
  <form id="add-form" class="card form-card" hidden>
    <h2>Add a transaction</h2>
    <label>Date <input type="date" name="date" value="2026-11-29" required></label>
    <label>Description <input type="text" name="description" placeholder="e.g. Kacha bazar — fish" required maxlength="80"></label>
    <label>Category <select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.label)}</option>`).join('')}</select></label>
    <label>Amount (৳) <input type="number" name="amount" min="1" step="1" placeholder="500" required></label>
    <label>Paid by <select name="method"><option>Cash</option><option>bKash</option><option>Nagad</option><option>Bank transfer</option></select></label>
    <div class="form-actions"><button type="submit" class="btn primary">Save transaction</button><button type="button" class="btn" id="cancel-add">Cancel</button></div>
  </form>
  <section class="card filters">
    <label>Search <input type="search" id="filter-q" placeholder="Search descriptions…" value="${esc(filter.q ?? '')}"></label>
    <label>Category <select id="filter-category"><option value="">All categories</option>${CATEGORIES.map((c) => `<option value="${c.id}" ${filter.category === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}</select></label>
    <button class="btn" id="reset-data">Reset to the November seed</button>
  </section>
  <section class="card">
    <table class="tx-table">
      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Paid by</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>
        ${rows.map((t) => `<tr>
          <td>${formatDate(t.date)}</td>
          <td>${esc(t.description)}</td>
          <td><span class="chip" style="--chip:${categoryById(t.category).color}">${esc(categoryById(t.category).label)}</span></td>
          <td>${esc(t.method)}</td>
          <td class="num">−${formatTaka(t.amount)}</td>
          <td><button class="link-btn" data-delete="${t.id}">Delete</button></td>
        </tr>`).join('') || '<tr><td colspan="6">No transactions match — try clearing the search.</td></tr>'}
      </tbody>
    </table>
  </section>`;
}

export function viewBudgets(state) {
  const byCat = spentByCategory(state);
  const totalLimit = state.budgets.reduce((s, b) => s + b.limit, 0);
  const totalSpentCat = state.budgets.reduce((s, b) => s + (byCat[b.category] ?? 0), 0);
  return `
  <section class="page-head">
    <div><h1>Budgets</h1><p class="lede">${formatTaka(totalSpentCat)} of ${formatTaka(totalLimit)} planned for November · ${Math.round((totalSpentCat / totalLimit) * 100)}% used</p></div>
  </section>
  <section class="budget-grid">
    ${state.budgets.map((b) => {
      const spent = byCat[b.category] ?? 0;
      const pct = Math.round((spent / b.limit) * 100);
      const left = b.limit - spent;
      const over = left < 0;
      return `<article class="card budget-card">
        <h2><span class="dot" style="background:${categoryById(b.category).color}"></span>${esc(categoryById(b.category).label)}</h2>
        <p class="big">${formatTaka(spent)} <span class="muted">of ${formatTaka(b.limit)}</span></p>
        <div class="track tall"><div class="fill" style="width:${Math.min(100, pct)}%;background:${over ? '#b3261e' : categoryById(b.category).color}"></div></div>
        <p class="${over ? 'warn' : 'ok'}">${over ? `${formatTaka(-left)} over budget` : `${formatTaka(left)} left · ${pct}% used`}</p>
        <form class="budget-edit" data-category="${b.category}">
          <label>Monthly limit (৳) <input type="number" name="limit" min="0" step="100" value="${b.limit}" required></label>
          <button class="btn" type="submit">Update limit</button>
        </form>
      </article>`;
    }).join('')}
  </section>
  <section class="card">
    <h2>How the limits were set</h2>
    <p>Rent, school fees and the gas bill are fixed. Bazar is set from the last three months' average (about ৳15,800) plus a little room for fish prices — and November still ran ৳3,280 over it, the one limit the family should raise or watch. DESCO is prepaid, so the limit is the top-up pattern, not the bill. Eid savings is a fixed set-aside on the 14th of every month — it is treated as spending here so the family never "finds" it later.</p>
  </section>`;
}

export function viewGoals(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <section class="page-head">
    <div><h1>Savings goals</h1><p class="lede">${formatTaka(totalSaved)} saved toward ${formatTaka(totalTarget)} across ${state.goals.length} goals · ${Math.round((totalSaved / totalTarget) * 100)}% of the way</p></div>
  </section>
  <section class="goal-grid">
    ${state.goals.map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      return `<article class="card goal-card">
        <h2>${esc(g.name)}</h2>
        <p class="muted">${esc(g.note)}</p>
        <p class="big">${formatTaka(g.saved)} <span class="muted">of ${formatTaka(g.target)}</span></p>
        <div class="track tall"><div class="fill" style="width:${pct}%;background:#2e7d4f"></div></div>
        <p class="${pct >= 100 ? 'ok' : ''}">${pct}% saved · target ${formatDate(g.deadline)}</p>
        <form class="goal-add" data-goal="${g.id}">
          <label>Add savings (৳) <input type="number" name="amount" min="1" step="50" placeholder="1000" required></label>
          <button class="btn" type="submit">Add to goal</button>
        </form>
      </article>`;
    }).join('')}
  </section>
  <section class="card">
    <h2>Start a new goal</h2>
    <form id="new-goal-form" class="inline-form">
      <label>Goal name <input type="text" name="name" placeholder="e.g. New sofa" required maxlength="60"></label>
      <label>Target (৳) <input type="number" name="target" min="100" step="100" placeholder="20000" required></label>
      <label>Target date <input type="date" name="deadline" value="2027-06-01" required></label>
      <button class="btn primary" type="submit">Create goal</button>
    </form>
  </section>`;
}

export function viewBills(state) {
  const unpaid = state.bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const paidTotal = state.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  return `
  <section class="page-head">
    <div><h1>Bills &amp; recurring</h1><p class="lede">${unpaid.length} unpaid · ${formatTaka(unpaidTotal)} still due in November · ${formatTaka(paidTotal)} already paid</p></div>
  </section>
  <section class="card">
    <table class="tx-table">
      <thead><tr><th>Bill</th><th>Category</th><th>Due</th><th class="num">Amount</th><th>Paid by</th><th>Status</th><th></th></tr></thead>
      <tbody>
        ${[...state.bills].sort((a, b) => a.dueDay - b.dueDay).map((b) => `<tr>
          <td>${esc(b.name)}</td>
          <td><span class="chip" style="--chip:${categoryById(b.category).color}">${esc(categoryById(b.category).label)}</span></td>
          <td>${b.dueDay} Nov</td>
          <td class="num">${formatTaka(b.amount)}</td>
          <td>${esc(b.method)}</td>
          <td>${b.paid ? '<span class="ok">Paid ✓</span>' : '<span class="warn">Unpaid</span>'}</td>
          <td>${b.paid ? `<button class="link-btn" data-unpay="${b.id}">Undo</button>` : `<button class="btn small" data-pay="${b.id}">Mark paid</button>`}</td>
        </tr>`).join('')}
      </tbody>
    </table>
  </section>
  <section class="card">
    <h2>Add a recurring bill</h2>
    <form id="new-bill-form" class="inline-form">
      <label>Bill name <input type="text" name="name" placeholder="e.g. Dish TV" required maxlength="60"></label>
      <label>Category <select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.label)}</option>`).join('')}</select></label>
      <label>Amount (৳) <input type="number" name="amount" min="1" step="10" placeholder="400" required></label>
      <label>Due day <input type="number" name="dueDay" min="1" max="31" value="15" required></label>
      <button class="btn primary" type="submit">Add bill</button>
    </form>
    <p class="card-note">Recurring bills repeat every month on the same day. Marking one paid here also adds it to November's spending, so the dashboard stays honest.</p>
  </section>`;
}

export function viewReports(state) {
  const byCat = spentByCategory(state);
  const spent = totalSpent(state);
  const income = totalIncome(state);
  const rows = CATEGORIES
    .map((c) => ({ label: c.label, value: byCat[c.id] ?? 0, color: c.color }))
    .filter((r) => r.value > 0)
    .sort((a, b) => b.value - a.value);
  const max = rows[0]?.value ?? 1;
  const top = rows[0];
  const bazar = byCat.bazar ?? 0;
  const oct = state.history.find((h) => h.month === 'Oct 2026');
  const change = oct ? ((spent - oct.spent) / oct.spent) * 100 : 0;
  const changeText = Math.abs(change) < 0.5 ? 'essentially flat' : `${change >= 0 ? 'up' : 'down'} ${Math.abs(change).toFixed(1)}%`;
  const avgDaily = Math.round(spent / 29);
  const insights = [
    `${top ? `Biggest cost: ${top.label} at ${formatTaka(top.value)} — ${Math.round((top.value / spent) * 100)}% of all spending. Rent is fixed; the lever is the bazar.` : ''}`,
    `Bazar ran ${formatTaka(bazar)} this month — about ৳${Math.round(bazar / 4).toLocaleString('en-IN')} a week for a family of four, in line with Dhaka market prices.`,
    `Spending is ${changeText} on October (${formatTaka(oct?.spent ?? 0)}) — November carried the Eid set-aside and a winter panjabi and still came in under October.`,
    `At ৳${avgDaily.toLocaleString('en-IN')} a day, the family saves ৳${(income - spent).toLocaleString('en-IN')} this month — a ${Math.round(((income - spent) / income) * 100)}% savings rate, above the 10% rule of thumb.`,
    'Two small wins available: the Dish TV bill (৳400) is still unpaid and the mobile family pack (৳1,150) can wait until the 25th without a late fee.',
  ];
  return `
  <section class="page-head">
    <div><h1>Reports &amp; insights</h1><p class="lede">November 2026 in numbers — what the Rahman family spent, where, and what to do about it</p></div>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Spending by category</h2>
      ${categoryBars(rows, max)}
    </article>
    <article class="card">
      <h2>Month in brief</h2>
      <dl class="facts">
        <div><dt>Income</dt><dd>${formatTaka(income)}</dd></div>
        <div><dt>Spent</dt><dd>${formatTaka(spent)}</dd></div>
        <div><dt>Saved</dt><dd>${formatTaka(income - spent)} (${Math.round(((income - spent) / income) * 100)}%)</dd></div>
        <div><dt>Transactions</dt><dd>${state.transactions.length} expenses · ${state.income.length} income</dd></div>
        <div><dt>Average day</dt><dd>${formatTaka(avgDaily)}</dd></div>
        <div><dt>vs October</dt><dd>${changeText}</dd></div>
      </dl>
    </article>
  </section>
  <section class="card">
    <h2>What the numbers say</h2>
    <ol class="insights">${insights.map((i) => `<li>${i}</li>`).join('')}</ol>
    <h2 class="sub">Six-month trend</h2>
    ${trendChart(state.history.map((h) => ({ label: h.month.split(' ')[0], income: h.income, spent: h.spent })))}
    <p class="card-note">Six months of steady saving: the family has put away between ৳10,200 and ৳15,100 every month since June, while income stayed near ৳85,000.</p>
  </section>`;
}

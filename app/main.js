// Ghorer Hisab — router and wiring. Hash routes pick a view; every form and
// button on the page works against the store in data.js, and every change is
// saved to localStorage and re-rendered at once.

import { loadState, saveState, resetState } from './data.js';
import {
  viewDashboard, viewTransactions, viewBudgets, viewGoals, viewBills, viewReports,
} from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-route]')];
let state = loadState();
const filter = { q: '', category: '' };

const ROUTES = {
  '': viewDashboard,
  'transactions': (s) => viewTransactions(s, filter),
  'budgets': viewBudgets,
  'goals': viewGoals,
  'bills': viewBills,
  'reports': viewReports,
};

const TITLES = {
  '': 'Dashboard',
  'transactions': 'Transactions',
  'budgets': 'Budgets',
  'goals': 'Savings goals',
  'bills': 'Bills & recurring',
  'reports': 'Reports & insights',
};

function route() {
  const hash = location.hash.replace(/^#\/?/, '');
  const key = ROUTES[hash] ? hash : '';
  app.innerHTML = ROUTES[key](state);
  document.title = `Ghorer Hisab — ${TITLES[key]}`;
  for (const link of navLinks) link.classList.toggle('active', link.dataset.route === key);
  wireView(key);
  window.scrollTo(0, 0);
}

function rerender() {
  saveState(state);
  route();
}

function wireView(key) {
  if (key === 'transactions') wireTransactions();
  if (key === 'budgets') wireBudgets();
  if (key === 'goals') wireGoals();
  if (key === 'bills') wireBills();
}

function wireTransactions() {
  const showBtn = document.getElementById('show-add-form');
  const form = document.getElementById('add-form');
  showBtn?.addEventListener('click', () => {
    form.hidden = !form.hidden;
    if (!form.hidden) form.querySelector('input[name="description"]').focus();
  });
  document.getElementById('cancel-add')?.addEventListener('click', () => { form.hidden = true; });
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    if (!amount || amount <= 0) return;
    state.transactions.push({
      id: `t-${Date.now()}`,
      date: String(data.get('date')),
      description: String(data.get('description')).trim(),
      category: String(data.get('category')),
      type: 'expense',
      amount,
      method: String(data.get('method')),
    });
    rerender();
  });
  document.getElementById('filter-q')?.addEventListener('input', (event) => {
    filter.q = event.target.value;
    const keepFocus = document.activeElement?.id;
    route();
    const back = document.getElementById('filter-q');
    if (keepFocus === 'filter-q' && back) { back.focus(); back.setSelectionRange(back.value.length, back.value.length); }
  });
  document.getElementById('filter-category')?.addEventListener('change', (event) => {
    filter.category = event.target.value;
    route();
  });
  document.getElementById('reset-data')?.addEventListener('click', () => {
    if (confirm('Reset everything back to the November seed data? Your edits will be lost.')) {
      state = resetState();
      filter.q = '';
      filter.category = '';
      rerender();
    }
  });
  app.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.transactions = state.transactions.filter((t) => t.id !== btn.dataset.delete);
      rerender();
    });
  });
}

function wireBudgets() {
  app.querySelectorAll('.budget-edit').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const limit = Number(new FormData(form).get('limit'));
      const row = state.budgets.find((b) => b.category === form.dataset.category);
      if (row && limit >= 0) row.limit = limit;
      rerender();
    });
  });
}

function wireGoals() {
  app.querySelectorAll('.goal-add').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const amount = Number(new FormData(form).get('amount'));
      const goal = state.goals.find((g) => g.id === form.dataset.goal);
      if (goal && amount > 0) goal.saved = Math.min(goal.target, goal.saved + amount);
      rerender();
    });
  });
  document.getElementById('new-goal-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(event.target);
    const target = Number(data.get('target'));
    if (!target || target <= 0) return;
    state.goals.push({
      id: `g-${Date.now()}`,
      name: String(data.get('name')).trim(),
      note: 'Added by the family',
      target,
      saved: 0,
      deadline: String(data.get('deadline')),
    });
    rerender();
  });
}

function wireBills() {
  app.querySelectorAll('[data-pay]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bill = state.bills.find((b) => b.id === btn.dataset.pay);
      if (!bill) return;
      bill.paid = true;
      state.transactions.push({
        id: `t-${Date.now()}`,
        date: '2026-11-29',
        description: `${bill.name} — paid`,
        category: bill.category,
        type: 'expense',
        amount: bill.amount,
        method: bill.method,
      });
      rerender();
    });
  });
  app.querySelectorAll('[data-unpay]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bill = state.bills.find((b) => b.id === btn.dataset.unpay);
      if (bill) bill.paid = false;
      rerender();
    });
  });
  document.getElementById('new-bill-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(event.target);
    const amount = Number(data.get('amount'));
    const dueDay = Number(data.get('dueDay'));
    if (!amount || amount <= 0 || !dueDay || dueDay < 1 || dueDay > 31) return;
    state.bills.push({
      id: `b-${Date.now()}`,
      name: String(data.get('name')).trim(),
      category: String(data.get('category')),
      amount,
      dueDay,
      paid: false,
      method: 'bKash',
    });
    rerender();
  });
}

window.addEventListener('hashchange', route);
route();

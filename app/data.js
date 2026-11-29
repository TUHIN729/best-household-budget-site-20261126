// Ghorer Hisab — seed data and the little store that keeps the household's books.
// Every amount is in Bangladeshi Taka. The seed describes the Rahman family's
// November 2026, a real-feeling month for a Dhaka household of four. The store
// keeps edits in localStorage so the family's own changes stick between visits.

export const HOUSEHOLD = {
  name: 'Rahman Family',
  home: 'Mirpur, Dhaka',
  members: 4,
  month: '2026-11',
  monthLabel: 'November 2026',
  currency: '৳',
};

export const CATEGORIES = [
  { id: 'bazar', label: 'Bazar & Groceries', color: '#2e7d4f' },
  { id: 'rent', label: 'House Rent', color: '#7a4a21' },
  { id: 'electricity', label: 'DESCO Electricity', color: '#b8860b' },
  { id: 'gas', label: 'Gas', color: '#5b7fa6' },
  { id: 'water', label: 'Water (WASA)', color: '#3e8fa3' },
  { id: 'school', label: 'School Fees', color: '#8e44ad' },
  { id: 'transport', label: 'Rickshaw & Bus', color: '#c65d21' },
  { id: 'mobile', label: 'Mobile Recharge', color: '#4a6fa5' },
  { id: 'internet', label: 'Internet', color: '#6b7c93' },
  { id: 'eating', label: 'Eating Out', color: '#a34a4a' },
  { id: 'health', label: 'Health & Medicine', color: '#3f7d7a' },
  { id: 'clothing', label: 'Clothing', color: '#96613f' },
  { id: 'eid', label: 'Eid Savings', color: '#b58900' },
  { id: 'other', label: 'Other', color: '#8a8a8a' },
];

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1];
}

// Income is fixed for the month; expenses are the family's real November rows.
export const SEED = {
  income: [
    { id: 'inc-1', date: '2026-11-01', description: 'Monthly salary — Arif Rahman', category: 'income', type: 'income', amount: 70000, method: 'Bank transfer' },
    { id: 'inc-2', date: '2026-11-08', description: 'Tuition — evening batch', category: 'income', type: 'income', amount: 9000, method: 'bKash' },
    { id: 'inc-3', date: '2026-11-15', description: 'Freelance design work', category: 'income', type: 'income', amount: 6000, method: 'Bank transfer' },
  ],
  transactions: [
    { id: 't-01', date: '2026-11-01', description: 'House rent — November', category: 'rent', type: 'expense', amount: 22000, method: 'Bank transfer' },
    { id: 't-02', date: '2026-11-01', description: 'Kacha bazar — vegetables & fish', category: 'bazar', type: 'expense', amount: 1850, method: 'Cash' },
    { id: 't-03', date: '2026-11-02', description: 'Rice 25kg + oil + dal', category: 'bazar', type: 'expense', amount: 3420, method: 'Cash' },
    { id: 't-04', date: '2026-11-03', description: 'Rickshaw — school run (week)', category: 'transport', type: 'expense', amount: 560, method: 'Cash' },
    { id: 't-05', date: '2026-11-04', description: 'DESCO prepaid meter top-up', category: 'electricity', type: 'expense', amount: 2000, method: 'bKash' },
    { id: 't-06', date: '2026-11-05', description: 'School fees — Tanvir & Nusrat', category: 'school', type: 'expense', amount: 6500, method: 'Bank transfer' },
    { id: 't-07', date: '2026-11-06', description: 'Weekly bazar — chicken, eggs, spices', category: 'bazar', type: 'expense', amount: 2240, method: 'Cash' },
    { id: 't-08', date: '2026-11-07', description: 'Grameenphone recharge — Arif', category: 'mobile', type: 'expense', amount: 500, method: 'bKash' },
    { id: 't-09', date: '2026-11-08', description: 'Lunch at Star Kabab — family', category: 'eating', type: 'expense', amount: 1480, method: 'Cash' },
    { id: 't-10', date: '2026-11-09', description: 'Bus fare — office commute', category: 'transport', type: 'expense', amount: 320, method: 'Cash' },
    { id: 't-11', date: '2026-11-10', description: 'Broadband bill — Link3', category: 'internet', type: 'expense', amount: 1200, method: 'bKash' },
    { id: 't-12', date: '2026-11-11', description: 'Pharmacy — fever medicine', category: 'health', type: 'expense', amount: 860, method: 'Cash' },
    { id: 't-13', date: '2026-11-12', description: 'Bazar — fish, beef, fruit', category: 'bazar', type: 'expense', amount: 2980, method: 'Cash' },
    { id: 't-14', date: '2026-11-13', description: 'Titas gas bill', category: 'gas', type: 'expense', amount: 1080, method: 'bKash' },
    { id: 't-15', date: '2026-11-14', description: 'Eid savings — monthly set-aside', category: 'eid', type: 'expense', amount: 5000, method: 'Bank transfer' },
    { id: 't-16', date: '2026-11-15', description: 'WASA water bill', category: 'water', type: 'expense', amount: 950, method: 'bKash' },
    { id: 't-17', date: '2026-11-16', description: 'Rickshaw + CNG — Mirpur to Dhanmondi', category: 'transport', type: 'expense', amount: 640, method: 'Cash' },
    { id: 't-18', date: '2026-11-17', description: 'Bazar — rice, atta, cooking oil', category: 'bazar', type: 'expense', amount: 2760, method: 'Cash' },
    { id: 't-19', date: '2026-11-18', description: 'New school shoes — Nusrat', category: 'clothing', type: 'expense', amount: 1450, method: 'Cash' },
    { id: 't-20', date: '2026-11-19', description: 'DESCO top-up — second half', category: 'electricity', type: 'expense', amount: 1500, method: 'Nagad' },
    { id: 't-21', date: '2026-11-20', description: 'Fuchka & tea — evening walk', category: 'eating', type: 'expense', amount: 420, method: 'Cash' },
    { id: 't-22', date: '2026-11-21', description: 'Bazar — vegetables, eggs, milk', category: 'bazar', type: 'expense', amount: 1980, method: 'Cash' },
    { id: 't-23', date: '2026-11-22', description: 'Doctor visit — Tanvir check-up', category: 'health', type: 'expense', amount: 1200, method: 'Cash' },
    { id: 't-24', date: '2026-11-23', description: 'Robi recharge — family pack', category: 'mobile', type: 'expense', amount: 650, method: 'bKash' },
    { id: 't-25', date: '2026-11-24', description: 'Bazar — fish & seasonal fruit', category: 'bazar', type: 'expense', amount: 2310, method: 'Cash' },
    { id: 't-26', date: '2026-11-25', description: 'Bus + rickshaw — week', category: 'transport', type: 'expense', amount: 480, method: 'Cash' },
    { id: 't-27', date: '2026-11-26', description: 'Panjabi for Arif — winter', category: 'clothing', type: 'expense', amount: 2200, method: 'Cash' },
    { id: 't-28', date: '2026-11-27', description: 'Bazar — weekly top-up', category: 'bazar', type: 'expense', amount: 1740, method: 'Cash' },
    { id: 't-29', date: '2026-11-28', description: 'DESCO top-up — month end', category: 'electricity', type: 'expense', amount: 850, method: 'bKash' },
  ],
  budgets: [
    { category: 'bazar', limit: 16000 },
    { category: 'rent', limit: 22000 },
    { category: 'electricity', limit: 5000 },
    { category: 'gas', limit: 1200 },
    { category: 'water', limit: 1000 },
    { category: 'school', limit: 7000 },
    { category: 'transport', limit: 3000 },
    { category: 'mobile', limit: 1500 },
    { category: 'internet', limit: 1200 },
    { category: 'eating', limit: 2500 },
    { category: 'health', limit: 2500 },
    { category: 'clothing', limit: 4000 },
    { category: 'eid', limit: 5000 },
  ],
  goals: [
    { id: 'g-eid', name: 'Eid-ul-Adha Fund', note: 'Qurbani share + new clothes for the kids', target: 50000, saved: 32500, deadline: '2027-05-20' },
    { id: 'g-fridge', name: 'New Fridge', note: 'Replace the old Walton before summer', target: 45000, saved: 18000, deadline: '2027-03-01' },
    { id: 'g-emergency', name: 'Emergency Fund', note: 'Three months of rent, just in case', target: 100000, saved: 61000, deadline: '2027-12-31' },
    { id: 'g-education', name: 'Children’s Education', note: 'Admission + books for the new school year', target: 30000, saved: 12000, deadline: '2027-01-15' },
  ],
  bills: [
    { id: 'b-rent', name: 'House Rent', category: 'rent', amount: 22000, dueDay: 5, paid: true, method: 'Bank transfer' },
    { id: 'b-school', name: 'School Fees — Tanvir & Nusrat', category: 'school', amount: 6500, dueDay: 7, paid: true, method: 'Bank transfer' },
    { id: 'b-net', name: 'Broadband — Link3', category: 'internet', amount: 1200, dueDay: 10, paid: true, method: 'bKash' },
    { id: 'b-dish', name: 'Dish TV', category: 'other', amount: 400, dueDay: 12, paid: false, method: 'bKash' },
    { id: 'b-gas', name: 'Titas Gas Bill', category: 'gas', amount: 1080, dueDay: 20, paid: true, method: 'bKash' },
    { id: 'b-water', name: 'WASA Water Bill', category: 'water', amount: 950, dueDay: 18, paid: true, method: 'bKash' },
    { id: 'b-desco', name: 'DESCO Electricity', category: 'electricity', amount: 2000, dueDay: 15, paid: true, method: 'bKash' },
    { id: 'b-mobile', name: 'Mobile Recharge — family', category: 'mobile', amount: 1150, dueDay: 25, paid: false, method: 'bKash' },
  ],
  // Six months of totals, for the trend chart on the dashboard and in Reports.
  history: [
    { month: 'Jun 2026', income: 82000, spent: 70400 },
    { month: 'Jul 2026', income: 85000, spent: 73150 },
    { month: 'Aug 2026', income: 84000, spent: 68900 },
    { month: 'Sep 2026', income: 85000, spent: 74800 },
    { month: 'Oct 2026', income: 86000, spent: 71230 },
    { month: 'Nov 2026', income: 85000, spent: 71120 },
  ],
};

const KEY = 'ghorer-hisab-v1';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) && Array.isArray(parsed.budgets)) return parsed;
    }
  } catch {
    // A broken saved copy falls back to the seed rather than breaking the page.
  }
  return clone(SEED);
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or private mode: the page still works for this visit.
  }
}

export function resetState() {
  localStorage.removeItem(KEY);
  return clone(SEED);
}

export function totalIncome(state) {
  return state.income.reduce((sum, row) => sum + row.amount, 0);
}

export function totalSpent(state) {
  return state.transactions.reduce((sum, row) => sum + row.amount, 0);
}

export function spentByCategory(state) {
  const totals = {};
  for (const row of state.transactions) totals[row.category] = (totals[row.category] ?? 0) + row.amount;
  return totals;
}

export function budgetFor(state, categoryId) {
  return state.budgets.find((b) => b.category === categoryId)?.limit ?? 0;
}

export function formatTaka(amount) {
  return '৳' + Math.round(amount).toLocaleString('en-IN');
}

export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${d} ${months[m - 1]} ${y}`;
}

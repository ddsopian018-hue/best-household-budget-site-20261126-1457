// Harbor Ledger store — the household's state, loaded from localStorage when
// present, seeded from data.js on first visit. Every change saves immediately.
import { BUDGETS, GOALS, HOUSEHOLD, INCOME, OCTOBER, TRANSACTIONS } from "./data.js";

const KEY = "harbor-ledger-v1";

function seed() {
  return {
    month: HOUSEHOLD.month,
    income: INCOME.map((x) => ({ ...x })),
    transactions: TRANSACTIONS.map((x) => ({ ...x })),
    budgets: BUDGETS.map((x) => ({ ...x })),
    goals: GOALS.map((x) => ({ ...x })),
    october: JSON.parse(JSON.stringify(OCTOBER)),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return seed();
    return parsed;
  } catch {
    return seed();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode or a full quota: the site still works for the visit.
  }
}

export function resetState() {
  localStorage.removeItem(KEY);
  return seed();
}

// Totals for a month. Savings transfers count as money set aside, not spending.
export function monthTotals(state) {
  const income = state.income.reduce((s, x) => s + x.amount, 0);
  const saved = state.transactions
    .filter((t) => t.category === "savings")
    .reduce((s, t) => s + t.amount, 0);
  const spent = state.transactions
    .filter((t) => t.category !== "savings")
    .reduce((s, t) => s + t.amount, 0);
  return { income, saved, spent, remaining: income - spent - saved };
}

export function spentByCategory(state) {
  const out = {};
  for (const t of state.transactions) {
    if (t.category === "savings") continue;
    out[t.category] = (out[t.category] || 0) + t.amount;
  }
  return out;
}

export function addTransaction(state, tx) {
  const id = "t-" + Date.now().toString(36);
  state.transactions.unshift({ id, ...tx });
  saveState(state);
  return id;
}

export function deleteTransaction(state, id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveState(state);
}

export function updateBudget(state, category, limit) {
  const row = state.budgets.find((b) => b.category === category);
  if (row) row.limit = limit;
  saveState(state);
}

export function addToGoal(state, goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (goal) goal.saved = Math.min(goal.target, goal.saved + amount);
  saveState(state);
}

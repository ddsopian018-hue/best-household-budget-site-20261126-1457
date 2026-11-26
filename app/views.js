// Harbor Ledger views — one render function per section, each building its
// HTML from the state and wiring its own controls. Nothing here fetches.
import { CATEGORIES, GOALS, HOUSEHOLD, MONTHLY_HISTORY } from "./data.js";
import { drawCategoryBars, drawMonthlyBars } from "./charts.js";
import { esc, money, money0, pct, shortDate } from "./format.js";
import {
  addToGoal,
  addTransaction,
  deleteTransaction,
  loadState,
  monthTotals,
  resetState,
  saveState,
  spentByCategory,
  updateBudget,
} from "./store.js";

function catName(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.name : id;
}

function catColor(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.color : "#57534e";
}

// The month the household is looking at: November's live lists, or October's
// saved snapshot. Budgets and goals are the same in both months.
export function activeMonth(state) {
  if (state.month === "2026-10") {
    return {
      label: "October 2026",
      income: [{ id: "inc-oct", date: "2026-10-01", description: "Household income — October", category: "income", amount: state.october.income }],
      transactions: state.october.transactions,
      october: true,
    };
  }
  return { label: "November 2026", income: state.income, transactions: state.transactions, october: false };
}

function monthSwitcher(state) {
  const nov = state.month !== "2026-10";
  return `<div class="month-switch" role="group" aria-label="Choose month">
    <button class="btn ghost small" data-month="2026-10" ${nov ? "" : "disabled"}>← October</button>
    <strong>${nov ? "November 2026" : "October 2026"}</strong>
    <button class="btn ghost small" data-month="2026-11" ${nov ? "disabled" : ""}>November →</button>
  </div>`;
}

function budgetBar(state, budget, spent) {
  const p = pct(spent, budget.limit);
  const cls = p > 100 ? "red" : p > 85 ? "amber" : "";
  const diff = budget.limit - spent;
  const note =
    diff >= 0
      ? `<span class="under">${money0(diff)} left</span>`
      : `<span class="over">${money0(-diff)} over</span>`;
  return `<div class="bar-row">
    <div class="bar-head"><b>${esc(catName(budget.category))}</b>
      <span>${money(spent)} of ${money0(budget.limit)} · ${note}</span></div>
    <div class="bar-track"><div class="bar-fill ${cls}" style="width:${Math.min(p, 100)}%"></div></div>
    <div class="bar-note">${p}% of budget used</div>
  </div>`;
}

function transactionRows(list, allowDelete) {
  return list
    .map(
      (t) => `<tr>
        <td>${shortDate(t.date)}</td>
        <td>${esc(t.description)}</td>
        <td><span class="cat cat-${t.category}">${esc(catName(t.category))}</span></td>
        <td class="num ${t.category === "income" ? "amount-pos" : "amount-neg"}">${t.category === "income" ? "+" : "−"}${money(t.amount)}</td>
        <td class="num">${allowDelete && t.category !== "income"
          ? `<button class="btn ghost small" data-edit="${t.id}">Edit</button>
             <button class="btn danger small" data-delete="${t.id}">Delete</button>`
          : ""}</td>
      </tr>`,
    )
    .join("");
}

// ---- Dashboard: totals, budgets and goals in one frame -------------------
export function renderDashboard(state, root, rerender) {
  const m = activeMonth(state);
  const totals = monthTotals({ income: m.income, transactions: m.transactions });
  const byCat = spentByCategory({ transactions: m.transactions });
  const rate = pct(totals.saved, totals.income);
  const topBudgets = state.budgets.slice(0, 5);
  const recent = [...m.transactions].slice(0, 5);

  root.innerHTML = `
  <div class="page-head"><h1>${m.label} at a glance</h1>${monthSwitcher(state)}</div>
  <div class="grid cols-4">
    <section class="card stat"><div class="label">Monthly income</div>
      <div class="value">${money(totals.income)}</div>
      <div class="sub">Maya $4,200 · Daniel $2,650</div></section>
    <section class="card stat"><div class="label">Spent so far</div>
      <div class="value">${money(totals.spent)}</div>
      <div class="sub">${money0(totals.spent)} of ${money0(totals.income)} earned</div></section>
    <section class="card stat good"><div class="label">Set aside</div>
      <div class="value">${money(totals.saved)}</div>
      <div class="sub">Savings rate ${rate}% of income</div></section>
    <section class="card stat ${totals.remaining < 0 ? "bad" : ""}"><div class="label">Still to spend</div>
      <div class="value">${money(totals.remaining)}</div>
      <div class="sub">${totals.remaining >= 0 ? "On track for the month" : "Over the month's income"}</div></section>
  </div>
  <div class="grid dash-grid" style="margin-top:14px">
    <section class="card"><h2>Budgets this month</h2>
      ${topBudgets.map((b) => budgetBar(state, b, byCat[b.category] || 0)).join("")}
      <p><a href="#/budgets">See all ${state.budgets.length} budgets →</a></p></section>
    <section class="card"><h2>Savings goals</h2>
      ${state.goals.map((g) => `
        <div class="bar-row"><div class="bar-head"><b>${esc(g.name)}</b>
          <span>${money0(g.saved)} of ${money0(g.target)}</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct(g.saved, g.target)}%"></div></div>
        <div class="bar-note">${pct(g.saved, g.target)}% saved · ${money0(g.target - g.saved)} to go</div></div>`).join("")}
      <p><a href="#/goals">Add money to a goal →</a></p></section>
  </div>
  <div class="grid dash-grid" style="margin-top:14px">
    <section class="card"><h2>Spending by month</h2>
      <canvas class="chart" id="dash-chart" aria-label="Bar chart of monthly spending, June to November 2026"></canvas>
      <p class="note">November is the lightest month so far — $3,839 tracked, against $5,480 in September.</p></section>
    <section class="card"><h2>Recent spending</h2>
      <table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
      <tbody>${recent.map((t) => `<tr><td>${shortDate(t.date)}</td><td>${esc(t.description)}</td>
        <td><span class="cat cat-${t.category}">${esc(catName(t.category))}</span></td>
        <td class="num amount-neg">−${money(t.amount)}</td></tr>`).join("")}</tbody></table>
      <p><a href="#/transactions">See all ${m.transactions.length} transactions →</a></p></section>
  </div>
  <p class="note" style="margin-top:14px">Groceries is the one budget over its limit this month — $174 over $650.
  <button class="btn ghost small" id="reset-data">Reset demo data</button></p>`;

  drawMonthlyBars(root.querySelector("#dash-chart"), MONTHLY_HISTORY);
  root.querySelector("#reset-data").addEventListener("click", () => {
    const fresh = resetState();
    Object.assign(state, fresh);
    rerender();
  });
  wireMonthSwitch(root, state, rerender);
}

function wireMonthSwitch(root, state, rerender) {
  root.querySelectorAll("[data-month]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.month = btn.dataset.month;
      document.getElementById("month-label").textContent =
        state.month === "2026-10" ? "October 2026" : "November 2026";
      saveState(state);
      rerender();
    });
  });
}

// ---- Transactions ---------------------------------------------------------
export function renderTransactions(state, root, rerender) {
  const m = activeMonth(state);
  const all = [...m.income, ...m.transactions].sort((a, b) => (b.date < a.date ? -1 : 1));
  const options = CATEGORIES.filter((c) => c.id !== "income")
    .map((c) => `<option value="${c.id}">${esc(c.name)}</option>`)
    .join("");

  root.innerHTML = `
  <div class="page-head"><h1>Transactions</h1>${monthSwitcher(state)}
    <p>${all.length} lines · ${m.label}</p></div>
  <section class="card" style="margin-bottom:14px"><h2>Add a transaction</h2>
    <form class="inline" id="tx-form">
      <div class="field"><label for="tx-date">Date</label>
        <input id="tx-date" type="date" value="2026-11-26" required></div>
      <div class="field" style="flex:2;min-width:200px"><label for="tx-desc">Description</label>
        <input id="tx-desc" type="text" placeholder="e.g. Harbor Market — groceries" required></div>
      <div class="field"><label for="tx-cat">Category</label>
        <select id="tx-cat">${options}</select></div>
      <div class="field"><label for="tx-amount">Amount ($)</label>
        <input id="tx-amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></div>
      <button class="btn" type="submit" id="tx-submit">Add transaction</button>
      <button class="btn ghost" type="button" id="tx-cancel" hidden>Cancel edit</button>
    </form>
    <p class="note" id="tx-status">Saved on this device straight away. Use Edit on a row to change it.</p>
  </section>
  <section class="card"><h2>All transactions</h2>
    <div class="toolbar">
      <div class="field"><label for="tx-search">Search</label>
        <input id="tx-search" type="search" placeholder="Search descriptions…"></div>
      <div class="field"><label for="tx-filter">Category</label>
        <select id="tx-filter"><option value="">All categories</option>${options}</select></div>
    </div>
    <table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
    <tbody id="tx-rows">${transactionRows(all, true)}</tbody></table>
    <p class="note" id="tx-count">${all.length} transactions shown</p></section>`;

  const form = root.querySelector("#tx-form");
  let editingId = null;
  const applyFilter = () => {
    const q = root.querySelector("#tx-search").value.trim().toLowerCase();
    const cat = root.querySelector("#tx-filter").value;
    const shown = all.filter(
      (t) => (!cat || t.category === cat) && (!q || t.description.toLowerCase().includes(q)),
    );
    root.querySelector("#tx-rows").innerHTML = transactionRows(shown, true);
    root.querySelector("#tx-count").textContent = `${shown.length} of ${all.length} transactions shown`;
    wireRowButtons();
  };
  const wireRowButtons = () => {
    root.querySelectorAll("[data-delete]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (m.october) state.october.transactions = state.october.transactions.filter((t) => t.id !== btn.dataset.delete);
        else deleteTransaction(state, btn.dataset.delete);
        saveState(state);
        rerender();
      });
    });
    root.querySelectorAll("[data-edit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = all.find((x) => x.id === btn.dataset.edit);
        if (!t) return;
        editingId = t.id;
        root.querySelector("#tx-date").value = t.date;
        root.querySelector("#tx-desc").value = t.description;
        root.querySelector("#tx-cat").value = t.category;
        root.querySelector("#tx-amount").value = t.amount.toFixed(2);
        root.querySelector("#tx-submit").textContent = "Save changes";
        root.querySelector("#tx-cancel").hidden = false;
        root.querySelector("#tx-status").textContent = `Editing “${t.description}” — save to keep the change.`;
        form.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  };
  wireRowButtons();
  root.querySelector("#tx-search").addEventListener("input", applyFilter);
  root.querySelector("#tx-filter").addEventListener("change", applyFilter);
  root.querySelector("#tx-cancel").addEventListener("click", () => {
    editingId = null;
    form.reset();
    root.querySelector("#tx-submit").textContent = "Add transaction";
    root.querySelector("#tx-cancel").hidden = true;
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const tx = {
      date: root.querySelector("#tx-date").value,
      description: root.querySelector("#tx-desc").value.trim(),
      category: root.querySelector("#tx-cat").value,
      amount: Math.round(Number(root.querySelector("#tx-amount").value) * 100) / 100,
    };
    if (!tx.description || !(tx.amount > 0)) return;
    if (editingId) {
      const list = m.october ? state.october.transactions : state.transactions;
      const row = list.find((x) => x.id === editingId);
      if (row) Object.assign(row, tx);
      saveState(state);
      root.querySelector("#tx-status").textContent = "Changes saved.";
    } else {
      if (m.october) {
        state.october.transactions.unshift({ id: "t-" + Date.now().toString(36), ...tx });
        saveState(state);
      } else {
        addTransaction(state, tx);
      }
      root.querySelector("#tx-status").textContent = `Added “${tx.description}” — ${money(tx.amount)}.`;
    }
    rerender();
  });
  wireMonthSwitch(root, state, rerender);
}

// ---- Budgets ---------------------------------------------------------------
export function renderBudgets(state, root, rerender) {
  const m = activeMonth(state);
  const byCat = spentByCategory({ transactions: m.transactions });
  const totalLimit = state.budgets.reduce((s, b) => s + b.limit, 0);
  const totalSpent = state.budgets.reduce((s, b) => s + (byCat[b.category] || 0), 0);
  const over = state.budgets.filter((b) => (byCat[b.category] || 0) > b.limit);

  root.innerHTML = `
  <div class="page-head"><h1>Budgets</h1>${monthSwitcher(state)}
    <p>${m.label} · ${money0(totalSpent)} spent of ${money0(totalLimit)} budgeted</p></div>
  <p class="tip">${over.length
    ? `<strong>${over.length} budget${over.length > 1 ? "s" : ""} over:</strong> ${over.map((b) => `${esc(catName(b.category))} by ${money0((byCat[b.category] || 0) - b.limit)}`).join(", ")}. The rest are inside their limits.`
    : "Every category is inside its budget this month — nicely done."}</p>
  <div class="grid cols-2">
    ${state.budgets.map((b) => {
      const spent = byCat[b.category] || 0;
      const diff = b.limit - spent;
      return `<section class="card"><h2>${esc(catName(b.category))}</h2>
        ${budgetBar(state, b, spent)}
        <form class="inline" data-budget="${b.category}">
          <div class="field"><label>Monthly limit ($)</label>
            <input type="number" min="0" step="10" value="${b.limit}" required></div>
          <button class="btn small" type="submit">Update limit</button>
        </form></section>`;
    }).join("")}
  </div>`;

  root.querySelectorAll("[data-budget]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const limit = Number(form.querySelector("input").value);
      if (limit >= 0) updateBudget(state, form.dataset.budget, limit);
      rerender();
    });
  });
  wireMonthSwitch(root, state, rerender);
}

// ---- Savings goals ---------------------------------------------------------
export function renderGoals(state, root, rerender) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);

  root.innerHTML = `
  <div class="page-head"><h1>Savings goals</h1>
    <p>${money0(totalSaved)} saved toward ${money0(totalTarget)} across ${state.goals.length} goals</p></div>
  <div class="grid cols-2">
    ${state.goals.map((g) => `
      <section class="card"><h2>${esc(g.name)}</h2>
        <p class="note">${esc(g.note)}</p>
        <div class="goal-amount">${money0(g.saved)} <span class="goal-meta">of ${money0(g.target)}</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct(g.saved, g.target)}%"></div></div>
        <p class="goal-meta">${pct(g.saved, g.target)}% saved · ${money0(g.target - g.saved)} to go</p>
        <form class="inline" data-goal="${g.id}">
          <div class="field"><label>Add money ($)</label>
            <input type="number" min="1" step="1" placeholder="100" required></div>
          <button class="btn small" type="submit">Add to goal</button>
        </form></section>`).join("")}
  </div>
  <p class="tip" style="margin-top:14px">The household moves $1,400 into savings on the 1st of every month —
  $800 to the emergency fund, $350 to the vacation fund and $250 to the car fund — before anything else is spent.</p>`;

  root.querySelectorAll("[data-goal]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const amount = Number(form.querySelector("input").value);
      if (amount > 0) addToGoal(state, form.dataset.goal, amount);
      rerender();
    });
  });
}

// ---- Reports ---------------------------------------------------------------
export function renderReports(state, root, rerender) {
  const m = activeMonth(state);
  const byCat = spentByCategory({ transactions: m.transactions });
  const rows = CATEGORIES.filter((c) => byCat[c.id])
    .map((c) => ({ name: c.name, amount: byCat[c.id], color: c.color }))
    .sort((a, b) => b.amount - a.amount);
  const biggest = [...m.transactions]
    .filter((t) => t.category !== "savings")
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);
  const totals = monthTotals({ income: m.income, transactions: m.transactions });

  root.innerHTML = `
  <div class="page-head"><h1>Reports</h1>${monthSwitcher(state)}
    <p>${m.label}</p></div>
  <div class="grid dash-grid">
    <section class="card"><h2>Spending by month</h2>
      <canvas class="chart" id="rep-monthly"></canvas>
      <p class="note">Tracked spending, June – November 2026. November is the lightest month so far.</p></section>
    <section class="card"><h2>Where the money went</h2>
      <canvas class="chart" id="rep-cats" style="height:${rows.length * 30 + 8}px"></canvas></section>
  </div>
  <div class="grid dash-grid" style="margin-top:14px">
    <section class="card"><h2>Biggest single expenses</h2>
      <table><thead><tr><th>Date</th><th>What</th><th class="num">Amount</th></tr></thead>
      <tbody>${biggest.map((t) => `<tr><td>${shortDate(t.date)}</td><td>${esc(t.description)}</td>
        <td class="num amount-neg">−${money(t.amount)}</td></tr>`).join("")}</tbody></table></section>
    <section class="card"><h2>What the numbers say</h2>
      <p><strong>Housing is half the story.</strong> Rent is $${money0(byCat.housing || 0)} of the ${money0(totals.spent)} spent — ${pct(byCat.housing || 0, totals.spent)}% of all spending.</p>
      <p><strong>Groceries ran over.</strong> $${money0(byCat.groceries || 0)} against a $${money0(650)} budget — six shops this month, two of them over $140. One fewer takeaway a week would cover the gap.</p>
      <p><strong>Saving is automatic.</strong> $${money0(totals.saved)} moved to goals on the 1st, a ${pct(totals.saved, totals.income)}% savings rate, and $${money0(totals.remaining)} is still unspent with five days of the month left.</p>
      <p><a href="#/budgets">Adjust a budget →</a> · <a href="#/goals">Top up a goal →</a></p></section>
  </div>`;

  drawMonthlyBars(root.querySelector("#rep-monthly"), MONTHLY_HISTORY);
  drawCategoryBars(root.querySelector("#rep-cats"), rows);
  wireMonthSwitch(root, state, rerender);
}

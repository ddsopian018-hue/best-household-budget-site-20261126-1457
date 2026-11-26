// Harbor Ledger router — hash routes to the five sections, one per page.
// The state lives in localStorage; every view re-renders from it.
import { loadState } from "./store.js";
import {
  renderBudgets,
  renderDashboard,
  renderGoals,
  renderReports,
  renderTransactions,
} from "./views.js";

const state = loadState();
const root = document.getElementById("app");

const ROUTES = {
  "": renderDashboard,
  transactions: renderTransactions,
  budgets: renderBudgets,
  goals: renderGoals,
  reports: renderReports,
};

function render() {
  const route = window.location.hash.replace(/^#\/?/, "").split("/")[0];
  const view = ROUTES[route] || renderDashboard;
  document.querySelectorAll(".nav a").forEach((a) => {
    a.classList.toggle("active", a.dataset.route === route);
  });
  view(state, root, render);
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();

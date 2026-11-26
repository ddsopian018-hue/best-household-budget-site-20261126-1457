// Harbor Ledger charts — plain canvas bar charts, drawn with no libraries.
// Every chart reads its data from the arguments it is given, nothing else.
import { money0 } from "./format.js";

function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 600;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.font = "12px system-ui, sans-serif";
  return { ctx, width, height };
}

// Vertical bars with a value label above each bar and a month label below.
export function drawMonthlyBars(canvas, rows) {
  const { ctx, width, height } = setupCanvas(canvas, 190);
  const max = Math.max(...rows.map((r) => r.spent), 1);
  const pad = { left: 8, right: 8, top: 26, bottom: 22 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const slot = plotW / rows.length;
  const barW = Math.min(46, slot * 0.55);
  ctx.clearRect(0, 0, width, height);
  rows.forEach((row, i) => {
    const x = pad.left + slot * i + (slot - barW) / 2;
    const barH = (row.spent / max) * plotH;
    const y = pad.top + (plotH - barH);
    ctx.fillStyle = i === rows.length - 1 ? "#1f6f4a" : "#9db8a8";
    ctx.fillRect(x, y, barW, barH);
    ctx.fillStyle = "#22302a";
    ctx.textAlign = "center";
    ctx.fillText(money0(row.spent), x + barW / 2, y - 6);
    ctx.fillStyle = "#6b7a70";
    ctx.fillText(row.month, x + barW / 2, height - 6);
  });
}

// Horizontal bars: one row per category, label left, value right.
export function drawCategoryBars(canvas, rows) {
  const rowH = 30;
  const { ctx, width, height } = setupCanvas(canvas, rows.length * rowH + 8);
  const max = Math.max(...rows.map((r) => r.amount), 1);
  ctx.clearRect(0, 0, width, height);
  rows.forEach((row, i) => {
    const y = 8 + i * rowH;
    ctx.fillStyle = "#22302a";
    ctx.textAlign = "left";
    ctx.fillText(row.name, 0, y + 14);
    const barX = 130;
    const barW = ((width - barX - 80) * row.amount) / max;
    ctx.fillStyle = row.color;
    ctx.fillRect(barX, y + 4, Math.max(barW, 2), 12);
    ctx.fillStyle = "#22302a";
    ctx.textAlign = "right";
    ctx.fillText(money0(row.amount), width, y + 14);
  });
}

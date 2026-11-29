// Ghorer Hisab — hand-rolled SVG charts. No chart library: a donut for the
// spending split and grouped bars for the six-month trend, drawn as plain SVG
// strings so the page stays small and works offline.

function polar(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

function arcPath(cx, cy, rOuter, rInner, start, end) {
  const [x1, y1] = polar(cx, cy, rOuter, start);
  const [x2, y2] = polar(cx, cy, rOuter, end);
  const [x3, y3] = polar(cx, cy, rInner, end);
  const [x4, y4] = polar(cx, cy, rInner, start);
  const large = end - start > 180 ? 1 : 0;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOuter} ${rOuter} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rInner} ${rInner} 0 ${large} 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z`;
}

/** Donut of spending by category. `slices` is [{label, value, color}]. */
export function donutChart(slices, total) {
  const size = 240;
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = 104;
  const rInner = 66;
  let angle = 0;
  const parts = slices
    .filter((s) => s.value > 0)
    .map((s) => {
      const sweep = (s.value / total) * 360;
      const start = angle;
      angle += sweep;
      const end = Math.min(angle, start + 359.9);
      const d = sweep >= 359.9
        ? `M ${cx - rOuter} ${cy} a ${rOuter} ${rOuter} 0 1 0 ${2 * rOuter} 0 a ${rOuter} ${rOuter} 0 1 0 ${-2 * rOuter} 0`
        : arcPath(cx, cy, rOuter, rInner, start, end);
      return `<path d="${d}" fill="${s.color}"><title>${s.label}: ৳${s.value.toLocaleString('en-IN')}</title></path>`;
    })
    .join('');
  const pct = total > 0 ? Math.round((slices[0]?.value / total) * 100) : 0;
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category donut chart" class="chart-svg">${parts}
    <text x="${cx}" y="${cy - 6}" text-anchor="middle" class="donut-centre-big">৳${total.toLocaleString('en-IN')}</text>
    <text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-centre-small">spent in November</text>
    <text x="${cx}" y="${cy + 34}" text-anchor="middle" class="donut-centre-small">largest share ${pct}%</text>
  </svg>`;
}

/** Grouped bars: income vs spending across months. `rows` is [{label, income, spent}]. */
export function trendChart(rows) {
  const w = 560;
  const h = 220;
  const padL = 52;
  const padB = 28;
  const padT = 14;
  const max = Math.max(...rows.flatMap((r) => [r.income, r.spent])) * 1.08;
  const innerW = w - padL - 12;
  const innerH = h - padT - padB;
  const groupW = innerW / rows.length;
  const barW = Math.min(22, groupW / 3);
  const y = (v) => padT + innerH - (v / max) * innerH;
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const gy = padT + innerH * (1 - f);
    return `<line x1="${padL}" y1="${gy}" x2="${w - 12}" y2="${gy}" class="grid-line"/><text x="${padL - 6}" y="${gy + 4}" text-anchor="end" class="axis-label">${Math.round((max * f) / 1000)}k</text>`;
  }).join('');
  const bars = rows.map((r, i) => {
    const gx = padL + i * groupW + groupW / 2;
    return `<rect x="${(gx - barW - 3).toFixed(1)}" y="${y(r.income).toFixed(1)}" width="${barW}" height="${(padT + innerH - y(r.income)).toFixed(1)}" rx="3" fill="#2e7d4f"><title>${r.label} income ৳${r.income.toLocaleString('en-IN')}</title></rect>
    <rect x="${(gx + 3).toFixed(1)}" y="${y(r.spent).toFixed(1)}" width="${barW}" height="${(padT + innerH - y(r.spent)).toFixed(1)}" rx="3" fill="#c65d21"><title>${r.label} spent ৳${r.spent.toLocaleString('en-IN')}</title></rect>
    <text x="${gx.toFixed(1)}" y="${h - 8}" text-anchor="middle" class="axis-label">${r.label}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Income versus spending, last six months" class="chart-svg">${grid}${bars}
    <text x="${padL}" y="${padT - 2}" class="axis-label" fill="#2e7d4f">■ income</text>
    <text x="${padL + 62}" y="${padT - 2}" class="axis-label" fill="#c65d21">■ spent</text>
  </svg>`;
}

/** Simple horizontal bars for one category breakdown, used in Reports. */
export function categoryBars(rows, maxValue) {
  return rows
    .map((r) => {
      const pct = maxValue > 0 ? Math.round((r.value / maxValue) * 100) : 0;
      return `<div class="hbar-row"><span class="hbar-label">${r.label}</span><div class="hbar-track"><div class="hbar-fill" style="width:${pct}%;background:${r.color}"></div></div><span class="hbar-value">৳${r.value.toLocaleString('en-IN')}</span></div>`;
    })
    .join('');
}

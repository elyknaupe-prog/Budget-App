// IV/RV-at-entry regime re-test of the rules-v2 QQQ put spread (45 DTE, 0.20 delta, hold to expiry, 45% risk). Run: node options/tools/ivrvRetest.mjs
import { loadDaily, simulate } from '../src/optimize.js';
const rows = loadDaily(new URL('../data/qqq_vix_daily.csv', import.meta.url).pathname);
const ivrv = rows.map((r, i) => {
  if (i < 21) return null;
  const lr = []; for (let k = i - 19; k <= i; k++) lr.push(Math.log(rows[k].c / rows[k - 1].c));
  const m = lr.reduce((a, b) => a + b, 0) / lr.length;
  const rv = Math.sqrt(lr.reduce((a, b) => a + (b - m) ** 2, 0) / (lr.length - 1) * 252);
  return (1.2 * r.vix / 100) / rv;
});
const idx = new Map(rows.map((r, i) => [r.date, i]));
const base = { dte: 45, delta: 0.20, tp: null, sl: null, exitDte: 0, riskFrac: 0.45 };
const buckets = [['all', () => true], ['<0.85', (v) => v < 0.85], ['0.85-1.0', (v) => v >= 0.85 && v < 1], ['1.0-1.3', (v) => v >= 1 && v < 1.3], ['>=1.3', (v) => v >= 1.3], ['>=0.85 (filter)', (v) => v >= 0.85]];
const fmt = (s) => `n=${String(s.trades).padStart(3)} win ${(s.winRate * 100).toFixed(0)}% CAGR ${(s.cagr * 100).toFixed(1)}% DD ${(s.maxDD * 100).toFixed(0)}%`;
for (const [name, f] of buckets) {
  const p = { ...base, filter: (rs, i) => { const v = ivrv[idx.get(rs[i].date)]; return v != null && f(v); } };
  const tr = simulate(rows.filter(r => r.date < '2020-01-01'), p), te = simulate(rows.filter(r => r.date >= '2020-01-01'), p), all = simulate(rows, p);
  console.log(name.padEnd(16), '| ALL', fmt(all), '| train', fmt(tr), '| test', fmt(te));
}
const share = ivrv.filter(v => v != null && v < 0.85).length / ivrv.filter(v => v != null).length;
console.log('share of days IV/RV<0.85:', (share * 100).toFixed(0) + '%');

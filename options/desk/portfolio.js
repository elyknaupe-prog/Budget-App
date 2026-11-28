#!/usr/bin/env node
// Paper stock portfolio for the trading desk. NEVER places real orders.
//
//   node options/desk/portfolio.js apply <orders.json>   apply approved orders at the given quotes, mark to market
//   node options/desk/portfolio.js mark <quotes.json>    mark to market only (no orders)
//   node options/desk/portfolio.js report                rebuild PORTFOLIO.md
//
// orders.json:
// { "date": "YYYY-MM-DD", "time": ISO,
//   "quotes": { "SPY": { "bid": 700.1, "ask": 700.2, "last": 700.15 }, "MSFT": {...} },
//   "orders": [ { "symbol": "MSFT", "side": "buy", "dollars": 150, "thesis": "...", "exitPlan": "...",
//                 "confidence": "medium", "approvedBy": "cfo", "source": "stock-trader" },
//               { "symbol": "MSFT", "side": "sell", "shares": "all", "reason": "..." },
//               { "symbol": "XYZ", "side": "short", "dollars": 100, "thesis": "...", "exitPlan": "..." },
//               { "symbol": "XYZ", "side": "cover", "shares": "all", "reason": "..." } ],
// Shorts: proceeds stay in cash as collateral; cash must stay >= 1.5x the short market value (Reg-T style).
//   "note": "optional" }
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
// DESK_LEDGER=<path> runs against a separate (e.g. dry-run) ledger; PORTFOLIO.md is written next to it.
const LEDGER = process.env.DESK_LEDGER ? path.resolve(process.env.DESK_LEDGER) : path.join(DIR, 'portfolio', 'ledger.json');
const REPORT = path.join(path.dirname(LEDGER), process.env.DESK_LEDGER ? 'PORTFOLIO-dryrun.md' : 'PORTFOLIO.md');

export const LIMITS = {
  startCash: 1000,
  maxPositionPct: 0.20,         // single stocks, long OR short (CFO's own risk choice; owner removed other caps)
  indexEtfs: ['SPY', 'VOO', 'IVV', 'QQQ', 'VTI'], // allowed up to 100%
  bannedPatterns: ['SQQQ', 'TQQQ', 'SPXU', 'UPRO', 'SOXL', 'SOXS', 'UVXY', 'SVXY'], // leveraged / inverse
  maxPositions: Infinity,       // owner: as many positions as the desk wants
  shortCollateral: 1.5,         // cash >= 1.5 x short market value
  minTrade: 25,
  maxSpreadPct: 0.005,          // refuse fills when bid/ask is wider than 0.5% (after-hours / illiquid quotes)
};

const r2 = (x) => Math.round(x * 100) / 100;
const r6 = (x) => Math.round(x * 1e6) / 1e6;
const px = (q) => q.last ?? (q.bid + q.ask) / 2;

export function createLedger(spyPrice, date) {
  return { startDate: date, startCash: LIMITS.startCash, cash: LIMITS.startCash, positions: {}, trades: [], days: [],
    benchmark: { symbol: 'SPY', shares: LIMITS.startCash / spyPrice, startPrice: spyPrice } };
}

export function shortValue(ledger, quotes) {
  return Object.entries(ledger.positions).filter(([, p]) => p.shares < 0)
    .reduce((a, [s, p]) => a + -p.shares * (quotes[s] ? px(quotes[s]) : p.lastPrice ?? p.avgCost), 0);
}
const collateralOk = (ledger, quotes) => ledger.cash + 1e-9 >= LIMITS.shortCollateral * shortValue(ledger, quotes);

export function equity(ledger, quotes) {
  return ledger.cash + Object.entries(ledger.positions).reduce((a, [s, p]) => a + p.shares * (quotes[s] ? px(quotes[s]) : p.lastPrice ?? p.avgCost), 0);
}

export function applyOrders(ledger, { date, quotes, orders = [] }) {
  const filled = [], rejected = [];
  for (const o of orders) {
    const sym = (o.symbol || '').toUpperCase();
    const q = quotes[sym];
    const reject = (reason) => rejected.push({ ...o, symbol: sym, reason });
    if (LIMITS.bannedPatterns.includes(sym)) { reject('leveraged/inverse ETFs are banned'); continue; }
    if (!q) { reject('no quote'); continue; }
    if (q.bid != null && q.ask != null) {
      const mid = (q.bid + q.ask) / 2, spread = (q.ask - q.bid) / mid;
      if (spread > LIMITS.maxSpreadPct) { reject(`bid/ask spread ${(spread * 100).toFixed(2)}% > ${LIMITS.maxSpreadPct * 100}% (market closed or illiquid; trade during regular hours)`); continue; }
    }
    if (o.side === 'buy') {
      const fill = q.ask ?? px(q);
      const dollars = Number(o.dollars);
      if (!(dollars >= LIMITS.minTrade)) { reject(`below $${LIMITS.minTrade} minimum`); continue; }
      if (!o.thesis || !o.exitPlan) { reject('buy needs thesis and exitPlan'); continue; }
      if (ledger.positions[sym]?.shares < 0) { reject('position is short: use cover'); continue; }
      const spendable = ledger.cash - LIMITS.shortCollateral * shortValue(ledger, quotes);
      if (dollars > spendable + 1e-9) { reject(`not enough free cash ($${r2(Math.max(0, spendable))} after short collateral)`); continue; }
      const isNew = !ledger.positions[sym];
      if (isNew && Object.keys(ledger.positions).length >= LIMITS.maxPositions) { reject(`max ${LIMITS.maxPositions} positions`); continue; }
      const eq = equity(ledger, quotes);
      const after = ((ledger.positions[sym]?.shares ?? 0) * px(q) + dollars) / eq;
      if (!LIMITS.indexEtfs.includes(sym) && after > LIMITS.maxPositionPct + 1e-9) { reject(`would be ${(after * 100).toFixed(1)}% of equity (max ${LIMITS.maxPositionPct * 100}%)`); continue; }
      const shares = dollars / fill;
      const p = ledger.positions[sym] ?? { shares: 0, avgCost: 0, openedAt: date, thesis: o.thesis, exitPlan: o.exitPlan, confidence: o.confidence };
      p.avgCost = (p.avgCost * p.shares + dollars) / (p.shares + shares);
      p.shares = r6(p.shares + shares);
      p.thesis = o.thesis; p.exitPlan = o.exitPlan; p.confidence = o.confidence ?? p.confidence;
      ledger.positions[sym] = p;
      ledger.cash = r6(ledger.cash - dollars);
      const t = { date, symbol: sym, side: 'buy', shares: r6(shares), price: fill, dollars: r2(dollars), thesis: o.thesis, exitPlan: o.exitPlan, confidence: o.confidence, source: o.source, approvedBy: o.approvedBy };
      ledger.trades.push(t); filled.push(t);
    } else if (o.side === 'short') {
      const fill = q.bid ?? px(q);
      const dollars = Number(o.dollars);
      if (!(dollars >= LIMITS.minTrade)) { reject(`below $${LIMITS.minTrade} minimum`); continue; }
      if (!o.thesis || !o.exitPlan) { reject('short needs thesis and exitPlan'); continue; }
      if (ledger.positions[sym]?.shares > 0) { reject('position is long: sell it first'); continue; }
      {
        const eq = equity(ledger, quotes);
        const after = (-(ledger.positions[sym]?.shares ?? 0) * px(q) + dollars) / eq;
        if (after > LIMITS.maxPositionPct + 1e-9) { reject(`short would be ${(after * 100).toFixed(1)}% of equity (max ${LIMITS.maxPositionPct * 100}%)`); continue; }
      }
      const shares = dollars / fill;
      const p = ledger.positions[sym] ?? { shares: 0, avgCost: 0, openedAt: date };
      const total = -p.shares + shares;
      p.avgCost = (p.avgCost * -p.shares + dollars) / total;
      p.shares = r6(p.shares - shares);
      p.thesis = o.thesis; p.exitPlan = o.exitPlan; p.confidence = o.confidence ?? p.confidence; p.side = 'short';
      ledger.positions[sym] = p;
      ledger.cash = r6(ledger.cash + dollars);
      if (!collateralOk(ledger, quotes)) { // undo
        ledger.cash = r6(ledger.cash - dollars); p.shares = r6(p.shares + shares);
        if (p.shares === 0) delete ledger.positions[sym];
        reject(`not enough cash to hold ${LIMITS.shortCollateral}x collateral`); continue;
      }
      const t = { date, symbol: sym, side: 'short', shares: r6(shares), price: fill, dollars: r2(dollars), thesis: o.thesis, exitPlan: o.exitPlan, confidence: o.confidence, source: o.source, approvedBy: o.approvedBy };
      ledger.trades.push(t); filled.push(t);
    } else if (o.side === 'cover') {
      const p = ledger.positions[sym];
      if (!p || p.shares >= 0) { reject('no short position to cover'); continue; }
      const shares = o.shares === 'all' ? -p.shares : Math.min(Number(o.shares), -p.shares);
      if (!(shares > 0)) { reject('bad share count'); continue; }
      const fill = q.ask ?? px(q);
      const cost = shares * fill;
      const pnl = (p.avgCost - fill) * shares;
      p.shares = r6(p.shares + shares);
      ledger.cash = r6(ledger.cash - cost);
      if (Math.abs(p.shares) <= 1e-6) delete ledger.positions[sym];
      const t = { date, symbol: sym, side: 'cover', shares: r6(shares), price: fill, dollars: r2(cost), realized: r2(pnl), reason: o.reason, source: o.source, approvedBy: o.approvedBy };
      ledger.trades.push(t); filled.push(t);
    } else if (o.side === 'sell') {
      const p = ledger.positions[sym];
      if (!p || p.shares <= 0) { reject('not held long (to short, use side "short")'); continue; }
      const shares = o.shares === 'all' ? p.shares : Math.min(Number(o.shares), p.shares);
      if (!(shares > 0)) { reject('bad share count'); continue; }
      const fill = q.bid ?? px(q);
      const proceeds = shares * fill;
      const pnl = (fill - p.avgCost) * shares;
      p.shares = r6(p.shares - shares);
      ledger.cash = r6(ledger.cash + proceeds);
      if (p.shares <= 1e-6) delete ledger.positions[sym];
      const t = { date, symbol: sym, side: 'sell', shares: r6(shares), price: fill, dollars: r2(proceeds), realized: r2(pnl), reason: o.reason, source: o.source, approvedBy: o.approvedBy };
      ledger.trades.push(t); filled.push(t);
    } else reject('side must be buy, sell, short or cover');
  }
  return { filled, rejected };
}

export function mark(ledger, { date, time, quotes, note }) {
  for (const [s, p] of Object.entries(ledger.positions)) if (quotes[s]) p.lastPrice = px(quotes[s]);
  const eq = equity(ledger, quotes);
  const spy = quotes.SPY ? px(quotes.SPY) : null;
  const bench = spy ? ledger.benchmark.shares * spy : ledger.days.at(-1)?.benchmark ?? LIMITS.startCash;
  const row = { date, time, equity: r2(eq), cash: r2(ledger.cash), benchmark: r2(bench), positions: Object.keys(ledger.positions).length, note: note ?? '' };
  const i = ledger.days.findIndex((d) => d.date === date);
  if (i >= 0) ledger.days[i] = row; else ledger.days.push(row);
  return row;
}

function maxDD(xs) { let pk = -Infinity, dd = 0; for (const x of xs) { pk = Math.max(pk, x); dd = Math.max(dd, 1 - x / pk); } return dd; }

export function report(l) {
  const last = l.days.at(-1) ?? { date: l.startDate, equity: l.startCash, benchmark: l.startCash, cash: l.cash };
  const pct = (x) => `${((x / l.startCash - 1) * 100).toFixed(2)}%`;
  const realized = l.trades.filter((t) => t.realized != null).reduce((a, t) => a + t.realized, 0);
  return [
    '# Desk paper stock portfolio ($1,000 start, no real orders)', '',
    `**As of ${last.date}:** equity **$${last.equity.toFixed(2)}** (${pct(last.equity)}) vs SPY **$${last.benchmark.toFixed(2)}** (${pct(last.benchmark)}). Cash $${last.cash.toFixed(2)}. Realized P&L $${realized.toFixed(2)}.`,
    `Max drawdown: desk ${(maxDD(l.days.map((d) => d.equity)) * 100).toFixed(1)}% / SPY ${(maxDD(l.days.map((d) => d.benchmark)) * 100).toFixed(1)}%.`, '',
    '## Holdings', '', '| Symbol | Shares | Avg cost | Last | Value | P&L | Weight | Confidence | Thesis | Exit plan |', '|---|---|---|---|---|---|---|---|---|---|',
    ...Object.entries(l.positions).map(([s, p]) => { const lp = p.lastPrice ?? p.avgCost, v = p.shares * lp;
      return `| ${s}${p.shares < 0 ? ' (SHORT)' : ''} | ${p.shares.toFixed(4)} | $${p.avgCost.toFixed(2)} | $${lp.toFixed(2)} | $${v.toFixed(2)} | $${((lp - p.avgCost) * p.shares).toFixed(2)} | ${((v / last.equity) * 100).toFixed(1)}% | ${p.confidence ?? ''} | ${p.thesis} | ${p.exitPlan} |`; }), '',
    '## Trades', '', '| Date | Side | Symbol | Shares | Price | $ | Realized | Why |', '|---|---|---|---|---|---|---|---|',
    ...[...l.trades].reverse().map((t) => `| ${t.date} | ${t.side} | ${t.symbol} | ${t.shares} | $${t.price} | $${t.dollars} | ${t.realized != null ? '$' + t.realized : ''} | ${t.thesis ?? t.reason ?? ''} |`), '',
    '## Daily', '', '| Date | Equity | SPY | Positions | Note |', '|---|---|---|---|---|',
    ...[...l.days].reverse().map((d) => `| ${d.date} | $${d.equity} | $${d.benchmark} | ${d.positions} | ${d.note} |`), '',
  ].join('\n');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const [, , cmd, file] = process.argv;
  const load = () => (fs.existsSync(LEDGER) ? JSON.parse(fs.readFileSync(LEDGER, 'utf8')) : null);
  const save = (l) => { fs.mkdirSync(path.dirname(LEDGER), { recursive: true }); fs.writeFileSync(LEDGER, JSON.stringify(l, null, 2) + '\n'); fs.writeFileSync(REPORT, report(l)); };
  if (cmd === 'apply' || cmd === 'mark') {
    const input = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!input.quotes?.SPY) { console.error('quotes must include SPY'); process.exit(1); }
    const l = load() ?? createLedger(px(input.quotes.SPY), input.date);
    const res = cmd === 'apply' ? applyOrders(l, input) : { filled: [], rejected: [] };
    const row = mark(l, input);
    save(l);
    for (const t of res.filled) console.log(`FILLED ${t.side} ${t.symbol} ${t.shares} @ $${t.price} ($${t.dollars})`);
    for (const t of res.rejected) console.log(`REJECTED ${t.side} ${t.symbol}: ${t.reason}`);
    console.log(`Equity $${row.equity} vs SPY $${row.benchmark} | cash $${row.cash}`);
  } else if (cmd === 'report') { const l = load(); if (!l) { console.log('no ledger yet'); process.exit(0); } fs.writeFileSync(REPORT, report(l)); console.log('PORTFOLIO.md rebuilt'); }
  else console.log('usage: apply <orders.json> | mark <quotes.json> | report');
}

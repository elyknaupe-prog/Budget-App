#!/usr/bin/env node
// Paper tracker for one-off option ideas (bought options), kept separate from the QQQ spread journal.
// NEVER places real orders.
//
//   node options/paper/ideas.js run <snapshot.json>   fill pending ideas at buyFill, mark open ones at sellFill, settle expired ones
//   node options/paper/ideas.js report                 rebuild IDEAS.md
//
// snapshot.json: { "date": "YYYY-MM-DD", "spots": { "XLF": 57.19 },
//   "quotes": { "<instrumentId>": { "buyFill": high_fill_rate_buy_price, "sellFill": high_fill_rate_sell_price,
//                                   "bid":, "ask":, "mark":, "delta":, "iv": } } }
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.join(DIR, 'ideas.json');
const REPORT = path.join(DIR, 'IDEAS.md');
const FEE = 0.03; // per contract per side
const r2 = (x) => Math.round(x * 100) / 100;

export function runIdeas(state, snap) {
  const log = [];
  for (const i of state.ideas) {
    const q = snap.quotes?.[i.instrumentId];
    const spot = snap.spots?.[i.symbol];
    if (i.status === 'pending') {
      if (!q) { log.push(`WAIT ${i.id}: no quote`); continue; }
      const cost = q.buyFill * 100 * i.qty + FEE * i.qty;
      if (cost > i.budget) { log.push(`SKIP ${i.id}: cost $${r2(cost)} > budget $${i.budget}`); i.status = 'skipped'; continue; }
      Object.assign(i, { status: 'open', entryDate: snap.date, entryPrice: q.buyFill, cost: r2(cost), spotAtEntry: spot, ivAtEntry: q.iv, deltaAtEntry: q.delta });
      log.push(`OPEN ${i.id}: bought ${i.qty} @ $${q.buyFill} = $${r2(cost)} (XLF ${spot})`);
    }
    if (i.status !== 'open') continue;
    if (snap.date > i.expiry) { // settle at intrinsic using the spot given
      const intrinsic = i.type === 'call' ? Math.max(spot - i.strike, 0) : Math.max(i.strike - spot, 0);
      const value = intrinsic * 100 * i.qty;
      Object.assign(i, { status: 'closed', exitDate: snap.date, exitPrice: r2(intrinsic), pnl: r2(value - i.cost), reason: 'expired' });
      log.push(`CLOSE ${i.id}: expired, intrinsic $${r2(intrinsic)} -> P&L $${i.pnl}`);
      continue;
    }
    if (!q) { log.push(`WARN ${i.id}: no quote, mark unchanged`); continue; }
    const value = q.sellFill * 100 * i.qty - FEE * i.qty;
    i.lastMark = { date: snap.date, price: q.sellFill, value: r2(value), pnl: r2(value - i.cost), spot, delta: q.delta, iv: q.iv };
    log.push(`MARK ${i.id}: worth $${r2(value)} (P&L $${r2(value - i.cost)}), ${i.symbol} ${spot}`);
  }
  return log;
}

export function report(state) {
  return ['# Paper option ideas (tracked separately; no real orders)', '',
    '| Idea | Status | Entry | Cost | Now / exit | P&L | Break-even | Why |', '|---|---|---|---|---|---|---|---|',
    ...state.ideas.map((i) => `| ${i.id} | ${i.status} | ${i.entryDate ?? 'next 10:07 run'} @ ${i.entryPrice ?? '-'} | $${i.cost ?? '-'} | ${i.status === 'closed' ? '$' + i.exitPrice + ' (' + i.exitDate + ')' : i.lastMark ? '$' + i.lastMark.value + ' (' + i.lastMark.date + ')' : '-'} | $${i.pnl ?? i.lastMark?.pnl ?? 0} | ${i.symbol} ${i.type === 'call' ? i.strike + (i.entryPrice ?? 0) : i.strike - (i.entryPrice ?? 0)} | ${i.thesis} |`),
    '', 'Note: this idea did NOT pass the backtest gate (result depends on whether XLF options stay cheap vs its realized volatility). Tracked to learn, not as an approved strategy.', ''].join('\n');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const [, , cmd, file] = process.argv;
  const state = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  if (cmd === 'run') {
    const snap = JSON.parse(fs.readFileSync(file, 'utf8'));
    console.log(runIdeas(state, snap).join('\n'));
    fs.writeFileSync(FILE, JSON.stringify(state, null, 2) + '\n');
  }
  fs.writeFileSync(REPORT, report(state));
  if (cmd !== 'run') console.log('IDEAS.md rebuilt');
}

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createLedger, applyOrders, mark, equity } from '../desk/portfolio.js';

const Q = { SPY: { bid: 699.9, ask: 700.1, last: 700 }, MSFT: { bid: 399.9, ask: 400.1, last: 400 }, NVDA: { bid: 149.9, ask: 150.1, last: 150 }, TQQQ: { bid: 50, ask: 50.1, last: 50 } };
const buy = (symbol, dollars, extra = {}) => ({ symbol, side: 'buy', dollars, thesis: 't', exitPlan: 'x', confidence: 'medium', ...extra });

test('starts with $1,000 cash and a SPY benchmark', () => {
  const l = createLedger(700, '2026-11-30');
  assert.equal(l.cash, 1000);
  assert.ok(Math.abs(l.benchmark.shares - 1000 / 700) < 1e-9);
});

test('buys fill at the ask, fractional, and reduce cash', () => {
  const l = createLedger(700, '2026-11-30');
  const r = applyOrders(l, { date: '2026-11-30', quotes: Q, orders: [buy('MSFT', 150)] });
  assert.equal(r.filled.length, 1);
  assert.ok(Math.abs(l.positions.MSFT.shares - 150 / 400.1) < 1e-6);
  assert.equal(l.cash, 850);
});

test('enforces 20% single-stock cap but allows SPY up to 100%', () => {
  const l = createLedger(700, '2026-11-30');
  const r = applyOrders(l, { date: '2026-11-30', quotes: Q, orders: [buy('NVDA', 250), buy('SPY', 900)] });
  assert.equal(r.rejected.length, 1);
  assert.match(r.rejected[0].reason, /max 20%/);
  assert.equal(r.filled[0].symbol, 'SPY');
});

test('rejects leveraged ETFs, shorting, overspending, tiny trades and buys without a thesis', () => {
  const l = createLedger(700, '2026-11-30');
  const r = applyOrders(l, { date: '2026-11-30', quotes: Q, orders: [
    buy('TQQQ', 100), { symbol: 'MSFT', side: 'sell', shares: 1 }, buy('SPY', 2000), buy('SPY', 10), { symbol: 'SPY', side: 'buy', dollars: 100 } ] });
  assert.equal(r.filled.length, 0);
  assert.equal(r.rejected.length, 5);
});

test('sell all at the bid realizes P&L and frees the slot', () => {
  const l = createLedger(700, '2026-11-30');
  applyOrders(l, { date: '2026-11-30', quotes: Q, orders: [buy('MSFT', 200)] });
  const up = { ...Q, MSFT: { bid: 440, ask: 440.2, last: 440.1 } };
  const r = applyOrders(l, { date: '2026-12-07', quotes: up, orders: [{ symbol: 'MSFT', side: 'sell', shares: 'all', reason: 'target hit' }] });
  assert.ok(r.filled[0].realized > 19 && r.filled[0].realized < 20);
  assert.equal(l.positions.MSFT, undefined);
});

test('mark-to-market tracks equity vs SPY benchmark', () => {
  const l = createLedger(700, '2026-11-30');
  applyOrders(l, { date: '2026-11-30', quotes: Q, orders: [buy('SPY', 500)] });
  const row = mark(l, { date: '2026-12-01', quotes: { ...Q, SPY: { bid: 769.9, ask: 770.1, last: 770 } } });
  assert.ok(Math.abs(row.benchmark - 1100) < 0.01);
  assert.ok(Math.abs(row.equity - (500 + (500 / 700.1) * 770)) < 0.01);
  assert.equal(equity(l, Q) > 0, true);
});

test('no position-count limit: 12 small positions all fill', () => {
  const l = createLedger(700, '2026-11-30');
  const quotes = { SPY: Q.SPY };
  const orders = [];
  for (let i = 0; i < 12; i++) { quotes['S' + i] = { bid: 10, ask: 10, last: 10 }; orders.push(buy('S' + i, 50)); }
  assert.equal(applyOrders(l, { date: '2026-11-30', quotes, orders }).filled.length, 12);
});

test('short then cover: profit when price falls, collateral rule enforced, 20% cap applies', () => {
  const l = createLedger(700, '2026-11-30');
  const sh = (sym, dollars) => ({ symbol: sym, side: 'short', dollars, thesis: 't', exitPlan: 'x' });
  let r = applyOrders(l, { date: '2026-11-30', quotes: Q, orders: [sh('NVDA', 300)] });
  assert.match(r.rejected[0].reason, /max 20%/);
  r = applyOrders(l, { date: '2026-11-30', quotes: Q, orders: [sh('NVDA', 150)] });
  assert.equal(r.filled.length, 1);
  assert.ok(l.positions.NVDA.shares < 0);
  assert.equal(l.cash, 1150);
  // free cash for buys = 1150 - 1.5*150 = 925
  r = applyOrders(l, { date: '2026-11-30', quotes: Q, orders: [buy('SPY', 950)] });
  assert.match(r.rejected[0].reason, /free cash/);
  const down = { ...Q, NVDA: { bid: 134.9, ask: 135, last: 135 } };
  assert.ok(Math.abs(equity(l, down) - (1000 + (150 / 149.9) * (149.9 - 135))) < 0.05);
  r = applyOrders(l, { date: '2026-12-02', quotes: down, orders: [{ symbol: 'NVDA', side: 'cover', shares: 'all', reason: 'target' }] });
  assert.ok(r.filled[0].realized > 14 && r.filled[0].realized < 15);
  assert.equal(l.positions.NVDA, undefined);
});

test('refuses fills on wide after-hours quotes and checks the leveraged-ETF ban before quotes', () => {
  const l = createLedger(700, '2026-11-30');
  const r = applyOrders(l, { date: '2026-11-28', quotes: { SPY: Q.SPY, MSFT: { bid: 492.71, ask: 502.28, last: 497 } }, orders: [buy('MSFT', 100), buy('SQQQ', 100)] });
  assert.match(r.rejected[0].reason, /spread/);
  assert.match(r.rejected[1].reason, /banned/);
});

# Monthly desk review: December 2026 (paper only)

Marks:
- The options journal was last run Dec 31 at 10:10 ET.
- The stock book was last marked Dec 31 at 10:41 ET. Its Dec 31 close is given where noted.
- Jan 1 was closed.

## 1. Books vs benchmarks
| Book | Nov 30 | Dec 31 | December | Since start | Benchmark since start |
|---|---|---|---|---|---|
| Options journal (from Nov 24) | $1,040.94 | **$1,113.42** | **+$72.48 (+7.0%)** | **+11.3%** | QQQ buy-and-hold $1,046.98 (+4.7%); Dec +1.7% |
| Stock book (from Nov 30) | $999.67 | **$990.14** | -$9.53 (-0.95%) | -1.0% | SPY $988.81 (-1.1%); Dec -1.09% |
| **Combined** | $2,040.61 | **$2,103.56** | +3.1% | **+5.2%** | QQQ+SPY $2,035.79 (+1.8%) |
| XLF Jan-15 58C idea | $109.07 | $5.47 | -$103.60 | -$107.36 on $112.83 | — |

- At the Dec 31 close, the stock book was $989.65 vs SPY $988.78 (+$0.87).
- **Verdict:** the options journal is the desk's whole edge so far: +6.6 points ahead of QQQ. The stock book matched SPY: it was ahead by $0.87-1.33 at month end, after trailing by ~$0.90 most of the month because of cash drag.

## 2. Options
**Trades:**
| Trade | Opened | Closed | Credit | Result |
|---|---|---|---|---|
| QQQ Dec-24 600/595P | Nov 24 | Dec 17, discretionary | $101 | **+$89.48** (win) |
| QQQ Jan-22 625/620P | Dec 18 | open | $71 | +$24.04 at Dec 31 (WATCH) |

- **Win rate:** 1/1 closed (100%). The backtest expects ~91-97%, so one trade says nothing yet.
- **Discretionary early close, scored:** the Dec-24 600/595P expired worthless on Dec 24 (QQQ ~$680).
  - Holding would have earned about $100.94, against $89.48 realized: **the close cost about $11.**
  - It removed ~$386 of risk for 7 days through MU earnings, triple witching and the Jan-hike repricing. The trade-off was sensible, but it cost money this time.
  - Keep the ~80%-captured bar. After 5+ discretionary closes, compare them as a group against holding.
- **Model vs real price:** 0.99x (Nov 24) and 1.03x (Dec 18), **average 1.01x**. The backtest's pricing keeps matching the live market.
- **Status days in December:** WATCH 9 (Dec 4, 7, 8, 11, 15, 21, 22, 23, 31), **DANGER 0**. No stops were triggered or needed.
- **IV/RV (ATM IV ÷ 20-day realized vol):**
  - It ranged 0.62-0.97 and was below 1.0 every day.
  - The lowest readings (0.62-0.63) came just after entry on Dec 18-21, when the Nov crash was still in the realized-vol window.

## 3. Stocks
**Trades** (no shorts):
| Date | Side | Symbol | Shares | Price | $ | Realized |
|---|---|---|---|---|---|---|
| Nov 30 | buy | SPY | 1.230567 | $731.37 | $900 | — |
| Dec 30 | sell | SPY | 0.068141 | $733.77 | $50 | +$0.16 |
| Dec 30 | buy | GOOGL | 0.177437 | $281.79 | $50 | — |
| Dec 31 | sell | SPY | 0.069147 | $723.10 | $50 | -$0.57 |
| Dec 31 | buy | VST | 0.355038 | $140.83 | $50 | — |

- **Realized:** -$0.41.
- **Unrealized at the Dec 31 close:**
  - SPY -$9.03
  - GOOGL -$0.13 ($281.04)
  - VST -$0.78 ($138.64)
  - Cash $100

**Agent scorecard:**
- **news-analyst: B.** 22 December briefings, with no missed days.
  - Good: flagged AVGO's 10-K, MU earnings, the GOOGL 8-K, the FOMC path and auction weakness.
  - Weak: all of it comes from search snippets, because WebFetch is blocked for news sites. It had some quote conflicts (resolved with Robinhood data), and it missed that the chip law would become law unsigned (Dec 27) until Dec 31.
- **fundamentals-analyst: A-.** The calls so far worked:
  - AVGO: the 10-K guarantee test FAILED ($72-77.5B vs a $45B limit), so the $150 switch was cancelled. AVGO is now $386.71. I have no clean Dec 17 price, so this is scored on process: the AVOID was based on disclosed risk.
  - MU: WATCH, not buy, at $771.53 on Dec 18. It is now $680.21 (**-11.8%**). Good call.
  - NVDA: AVOID. It went from ~$137 in early December to $134.78 (-1.9%).
  - GOOGL and VST: specific buy bands that later triggered, with exits written down. Outcomes are not known yet.
  - Confidence is medium on AVGO and GOOGL: full SEC text is blocked, so figures came from XBRL tags.
- **stock-trader: B.** It followed the plans: no chasing of the Dec 21 pops, and it waited for the bands. It split GOOGL and VST 5%/5% and funded both from SPY to keep the cash buffer. Cost: ~$0.90 of cash drag while no picks had triggered.
- **covered-call-researcher: B+.** Five weekly screens; nothing passed (IV below realized vol). PLUG was backtested and failed the gate. It added a tradability condition (a real strike within ~0.05 delta of 0.30, spread < 20% of mid). It correctly recommended nothing.

## 4. Missed or failed runs
- **None.** 22 trading days, each with a morning options run and a desk cycle.
- Dec 25 and Jan 1 were correctly skipped as holidays.
- The container was reset before Dec 25. Everything had been pushed, so nothing was lost.
- Data gaps: full SEC text and most news sites cannot be read (snippets only).
- **Still open: the dividend crediting fix.** The ledger does not credit dividends (SPY went ex-dividend in December, about $2-2.50 on this position).
  - The SPY benchmark doesn't credit them either, so the *comparison* is unaffected today.
  - It will matter once single names pay dividends that SPY doesn't.
  - Proposal: add a `dividend` entry type that credits cash and the benchmark with the confirmed per-share amount. It was not done tonight because I can't verify the exact December SPY amount from the allowed sources.

## 5. Live data vs backtests: the IV/RV re-test (proposed in November, run tonight)
**Question:** live IV/RV has been below 1.0 since the test began. Does the QQQ spread do worse when it is entered in that regime?

**Method:** `node options/tools/ivrvRetest.mjs`. It takes the rules-v2 spread (45 DTE, 0.20 delta, hold to expiry, 45% risk) on 2011-2026 QQQ+VIX data and lets it enter only inside each IV/RV band. IV is approximated as 1.2 × VIX.

| Entry IV/RV | Trades | Win | CAGR (all) | Train 2011-19 | Test 2020-26 |
|---|---|---|---|---|---|
| Any (current rules) | 123 | 92% | 5.9% | 17.7% | 17.6% |
| < 0.85 (10% of days) | 35 | 94% | 5.6% | 10.1% | -0.1% |
| 0.85-1.0 | 59 | 95% | 9.7% | 10.9% | 8.3% |
| 1.0-1.3 | 97 | 92% | 9.5% | 17.0% | 0.4% |
| ≥ 1.3 | 93 | 94% | 11.1% | 3.5% | 21.9% |
| Filter: only ≥ 0.85 | 120 | 93% | 10.6% | 10.9% | 1.9% |

**Findings:**
- Win rates are 90-95% in every band. Entering at low IV/RV does **not** lower the win rate.
- Returns by band are inconsistent between train and test; no band wins in both.
- A "skip when IV/RV < 0.85" filter looked better over the full period but worse on unseen 2020-26 data (1.9% vs 17.6%).
- **Conclusion: no rule change.** The live IV/RV reading is not a reason to stop or filter trades. This closes the November question.

**New concern: drawdown.** At 45% of equity risked per spread, the backtest's worst drawdown is **45-79%**, because one max loss costs ~45% of the account. The backtest gate passed on return, but for real money this is the biggest issue. **Proposal for the January settings talk:** re-test at 20-25% risk per spread before any real money. Rules stay unchanged until that test has run and the owner has seen it.

## 6. Go-live checklist (options/desk/RULES.md)
| Item | Status |
|---|---|
| 1. ≥ 3 months of runs, no breaches, no gaps > 2 days | **~5.5 weeks done (~42%)**; no breaches or gaps; target end of Feb 2027 |
| 2. Stock book beat SPY after costs | **Matched** (+$0.87 at the close). Too early to credit agents; first picks are 1-2 days old |
| 3. Options fills match the backtest model | **On track** (1.01x average); results are within the backtest's range |
| 4. Strategies passed the gate | QQQ spread yes. XLF puts, F and PLUG covered calls, and XLF long calls failed. The XLF 58C idea (run outside the gate at the owner's request) is -95% |
| 5. Plan fits a real $1,000 account | Stocks: yes (fractional). Spreads need Level 3 + limited margin, and **45% risk per spread is too high for real money** (see §5). Shorts are paper-only |
| 6. Owner confirms the first real trade | Pending; settings talk due this month |

## For the January settings talk
1. Lower the spread risk to 20-25% per trade, after a re-test.
2. Stock book cash: keep the 10% buffer, since it helped on down days, or drop it to ~5%.
3. The dividend entry type.
4. Keep approvals off during paper testing (the owner's current choice).

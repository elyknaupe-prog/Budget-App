# Monthly desk review: November 2026 (test began Nov 24; stock book began Nov 30) — paper only

## 1. Books vs benchmarks (as of Nov 30 marks)
| Book | Start | Nov 30 | Benchmark | Difference |
|---|---|---|---|---|
| Options journal (QQQ spread) | $1,000 (Nov 24) | **$1,040.94 (+4.1%)** | QQQ buy-and-hold $1,029.56 (+3.0%) | **+1.1 pts** |
| Stock book | $1,000 (Nov 30) | **$999.67 (0.0%)** | SPY $999.71 | -$0.04 (fill cost) |
| XLF Jan-15 58C idea | $112.83 cost (Nov 30) | $109.07 | — | -$3.76 (bid/ask) |
| **Combined** | $2,000 | **$2,040.61 (+2.0%)** | QQQ+SPY $2,029.27 (+1.5%) | +0.5 pts |
(Dec 1 marks, for reference: options $1,063.94 vs $1,041.85; stock $1,007.20 vs $1,008.08; XLF idea $92.77.)

## 2. Options
- Trades: 1 opened (QQQ Dec-24 600/595P, $101 credit, max loss $399), 0 closed. **Win rate: n/a** (no closed trades; backtest expects ~91-97%).
- **Model-vs-real price check: 0.99x** (model $1.05 vs real mid $1.06), so the backtest's option pricing matched the live market.
- Status days: DANGER 1 (Nov 25, QQQ 2.6% above strike, paper P&L -$61), WATCH 2, OK by Dec 1. Held through DANGER with no stop, as the rules say; recovered to +$41 by Nov 30.
- Discretionary early closes: **none** (owner allows them; none met the bar of ~80% captured with weeks left or a broken thesis).
- **IV/RV: 0.80-0.81 every logged day** (0.74 on Dec 1).

## 3. Stocks
- Trades: 1 — BUY 1.230567 SPY @ $731.37 ($900), Nov 30. No shorts. Realized P&L $0; unrealized -$0.04 at Nov 30.
- Agent scorecard (too early to judge outcomes; graded on process):
  - **news-analyst:** 3 briefings; good sourcing discipline and labeled unconfirmed items. Weakness: WebFetch blocked for news sites, so everything comes from search snippets.
  - **fundamentals-analyst:** 4 files (NVDA, AMZN, CRM, AVGO), all HOLD with dated, testable claims; numbers from filings/Robinhood tools. First test: CRM Dec 2.
  - **stock-trader:** chose SPY default + conditional plans; avoided buying before earnings and shorting NVDA into testimony. Reasonable; no outcomes yet.
  - **covered-call-researcher:** 19-name screen; F backtest **failed** the gate; nothing recommended. Correct use of the gate.

## 4. Missed / failed runs
None. Thanksgiving (Nov 26) correctly skipped. One dry run (Nov 28) exposed that subagents cannot spawn subagents; fixed (main session orchestrates). The Dec 1 cycle skipped fundamentals/stock-trader by CFO judgment (no tests due).

## 5. Live data vs backtests
- **Contradiction to watch:** the QQQ backtest assumes option sellers are paid a premium (IV ~1.2x VIX, above realized movement). Live **IV/RV has been 0.74-0.81**: options have been cheap relative to how much QQQ actually moved, the condition in which selling puts loses money. The 20-day window includes the Nov 20-25 crash, so this may normalize.
- **Proposed re-test (not a rule change):** split the 2011-2026 QQQ spread backtest by IV/RV at entry (computed from VIX and trailing 20-day realized vol) to see how trades entered at IV/RV < 0.85 performed. An IV/RV entry filter did not help in the earlier test, but that test used thresholds >= 1.0; this would check the low end. Report to owner before any change.
- Pricing itself matched (0.99x), so the model is sound; the question is the regime.

## 6. Go-live checklist (options/desk/RULES.md)
| Item | Status |
|---|---|
| 1. >= 3 months of runs, no breaches | 1 week done (~8%); target end of Feb 2027 |
| 2. Stock book beat SPY after costs | Too early (0.0% vs 0.0%) |
| 3. Options fills match backtest model | **On track** (0.99x) |
| 4. Strategies passed gate | QQQ spread yes; XLF puts, F covered calls, XLF long calls failed |
| 5. Plan fits a real $1,000 account | Spreads need Level 3 + limited margin; shorts need margin/$2k |
| 6. Owner confirms first real trade | Pending (settings discussion ~Jan) |

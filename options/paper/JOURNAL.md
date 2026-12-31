# Paper-trading journal ($1,000 start, no real orders)

Strategy: QQQ put credit spreads, short ~0.2 delta, 35-52 DTE, entered at the 10:07 ET run, max loss <= 45% of equity per trade,
<= 45% total. Rules v2: hold to expiration, no stop; on expiration morning let it expire if QQQ is 2%+ above the short strike, else close. Fills use Robinhood "high fill rate" prices + fees.

**As of 2026-12-31:** equity **$1113.42** (11.34%) vs buy-and-hold QQQ **$1046.98** (4.70%).
Closed trades: 1 (1 winners), realized P&L $89.48. Open: 1, risk in use $429.

## Open positions

| Spread | Opened | DTE | Credit | Max loss | Breakeven | P&L now | Delta $/pt | Theta $/day | Vega $/vol | Cushion | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| QQQ 2027-01-22 625/620P | 2026-12-18 | 22 | $71 | $429 | 624.29 | $24.04 | 1.97 | 1.33 | -3.61 | 6.58% / 0.97 EM | WATCH |

Delta: $ gained per $1 QQQ rise. Theta: $ earned per day from time decay. Vega: $ change per 1-point rise in implied vol. Cushion: % and expected moves (EM = 1 std-dev to expiry) above the short strike.

## Week by week

| Week of | Days | Equity (end) | Change | Change % | Buy & hold % | Opened | Closed | Realized P&L |
|---|---|---|---|---|---|---|---|---|
| 2026-12-28 | 4 | $1113.42 | $-22 | -1.94% | -2.42% | 0 | 0 | $0 |
| 2026-12-21 | 4 | $1135.42 | $46 | 4.22% | 2.57% | 0 | 0 | $0 |
| 2026-12-14 | 5 | $1089.42 | $69.48 | 6.81% | 4.8% | 1 | 1 | $89.48 |
| 2026-12-07 | 5 | $1019.94 | $-28 | -2.67% | -3.05% | 0 | 0 | $0 |
| 2026-11-30 | 5 | $1047.94 | $51 | 5.12% | 2.57% | 0 | 0 | $0 |
| 2026-11-23 | 3 | $996.94 | $-3.06 | -0.31% | 0.37% | 1 | 0 | $0 |

## Stats

| Metric | Value |
|---|---|
| Trades closed | 1 |
| Win rate | 100% (backtest: ~91-97%) |
| Avg win / avg loss | $89.48 / $0.00 |
| Max drawdown: journal / buy & hold | 6.1% / 5.1% |
| Days logged | 26 |
| Backtest model vs real credit at entry | 1.01x (1.00 = exact; below 1 = backtest was conservative) |

## Closed trades

| Spread | Opened | Closed | Credit | Paid to close | Reason | P&L |
|---|---|---|---|---|---|---|
| QQQ 2026-12-24 600/595P | 2026-11-24 | 2026-12-17 | $101 | $11 | discretionary: 89% of max profit captured with 7 days left; ~$11 left vs ~$386 risk through MU earnings, Dec 18 triple witching/Nasdaq-100 rebalance and Jan-hike repricing | $89.48 |

## Daily log

| Date | QQQ | VIX | IV/RV | Equity | Buy & hold | Actions | Note |
|---|---|---|---|---|---|---|---|
| 2026-12-31 | 666.14 | 17.45 | 0.97 | $1113.42 | $1046.98 | WATCH: QQQ 2027-01-22 625/620P QQQ 6.58% above short strike (0.97 expected moves); no stop by rule, holding; NO NEW TRADE: one spread at a time: a position is already open | QQQ 666.14 (-0.5% from Wed close 669.63, after FOMC minutes); VIX 17.5. New Year's Eve; Jan 1 closed. Holding by rule. |
| 2026-12-30 | 676.61 | 15.43 | 0.91 | $1134.42 | $1063.43 | NO NEW TRADE: one spread at a time: a position is already open | QQQ 676.61 (+0.3% from Tue close 674.72); VIX 15.4. FOMC minutes 2pm. ~64% captured, below discretionary bar: holding. |
| 2026-12-29 | 677.7 | 15.6 | 0.91 | $1135.42 | $1065.15 | NO NEW TRADE: one spread at a time: a position is already open | QQQ 677.70 (-0.1% from Mon close 678.67); VIX 15.6. ~65% captured, below discretionary bar: holding. |
| 2026-12-28 | 675.83 | 16.42 | 0.88 | $1128.42 | $1062.21 | NO NEW TRADE: one spread at a time: a position is already open | QQQ 675.83 (-0.7% from Thu close 680.84) after Christmas; VIX 16.4. ~57% captured, below discretionary bar: holding. |
| 2026-12-24 | 682.66 | 15.24 | 0.86 | $1135.42 | $1072.94 | NO NEW TRADE: one spread at a time: a position is already open | QQQ 682.66 (+0.8%), VIX 15.2. Christmas Eve, 1pm close. ~65% of credit captured (below ~80% discretionary bar): holding. Review note: the Dec-24 600/595P closed Dec 17 for $0.114 would have expired worthless today (QQQ 682.66 >> 600), so holding would have earned ~$11 more. |
| 2026-12-23 | 672.73 | 16.82 | 0.88 | $1113.42 | $1057.34 | WATCH: QQQ 2027-01-22 625/620P QQQ 7.64% above short strike (0.95 expected moves); no stop by rule, holding; NO NEW TRADE: one spread at a time: a position is already open | QQQ 672.73 (+0.5% from Tue close 669.19) after PCE/GDP release; VIX 16.8. Holding by rule. |
| 2026-12-22 | 665.845 | 17.97 | 0.7 | $1096.42 | $1046.51 | WATCH: QQQ 2027-01-22 625/620P QQQ 6.54% above short strike (0.79 expected moves); no stop by rule, holding; NO NEW TRADE: one spread at a time: a position is already open | QQQ 665.85 (-1.8% from Mon close 677.99); VIX 18.0. GDP/PCE tomorrow. Holding by rule (no stop). |
| 2026-12-21 | 673.48 | 17.78 | 0.62 | $1109.42 | $1058.51 | WATCH: QQQ 2027-01-22 625/620P QQQ 7.76% above short strike (0.91 expected moves); no stop by rule, holding; NO NEW TRADE: one spread at a time: a position is already open | QQQ 673.48 (-0.5% from Fri close 677.90; QQQ ex-dividend today). VIX 17.8, lowest in weeks. Nasdaq-100 changes effective today. GDP/PCE Wed Dec 23. Holding by rule. |
| 2026-12-18 | 665.525 | 19.31 | 0.63 | $1089.42 | $1046.01 | OPEN QQQ 2027-01-22 625/620P: sell 625P @6.628, buy 620P @5.92, credit $71, max loss $429, breakeven 624.29 | QQQ 665.5 (-0.3% after Thu +4.5% chip-export rally to 667.39); VIX 19.3. MU reported last night. Triple witching + Nasdaq-100 rebalance at today's close. No spread open; new v2 entry Jan-22 (35 DTE). |
| 2026-12-17 | 659.06 | 21.24 | 0.92 | $1089.48 | $1035.85 | CLOSE QQQ 2026-12-24 600/595P (discretionary: 89% of max profit captured with 7 days left; ~$11 left vs ~$386 risk through MU earnings, Dec 18 triple witching/Nasdaq-100 rebalance and Jan-hike repricing) pay 0.11 -> P&L $89.48; NO NEW TRADE: no candidate quotes | QQQ +3.1% to 659.06 (closed 638.94 Wed); VIX 21.2. Spread ~89% of credit captured with 7 days left: remaining ~$11 upside vs ~$386 risk through MU tonight, Fri triple witching + Nasdaq-100 rebalance and ~80% Jan-hike odds. DISCRETIONARY CLOSE per owner grant (bar: >=~80% captured with real event risk left). Scored vs holding in the monthly review. |
| 2026-12-16 | 635.99 | 24.58 | 0.91 | $1046.94 | $999.59 | NO NEW TRADE: one spread at a time: a position is already open | QQQ closed Tue 626.53 (lowest close since entry week; still above ~620 review level), +1.5% to 635.99 now; VIX 24.6. Spread ~46% captured, 8 days left, 6.0% above 600. Holding by rule. Retail sales today, MU Thu, opex+rebalance Fri. |
| 2026-12-15 | 634.16 | 24.84 | 0.96 | $1036.94 | $996.72 | WATCH: QQQ 2026-12-24 600/595P QQQ 5.69% above short strike (0.9 expected moves); no stop by rule, holding; NO NEW TRADE: one spread at a time: a position is already open | QQQ closed Mon 631.80 (-1.4% from 640.57 Fri, reversing the morning bounce); +0.4% to 634.16 after ORCL; VIX 24.8. Spread ~37% captured, 9 days left, 5.7% above 600; above ~620 review level. Holding by rule. |
| 2026-12-14 | 648.59 | 22.51 | 0.92 | $1066.94 | $1019.39 | NO NEW TRADE: one spread at a time: a position is already open | QQQ +1.3% to 648.59 (Fri close 640.57); VIX 22.5. Spread ~66% captured, 10 days left, 8.1% above 600. Below ~80% discretionary bar; holding into ORCL tonight. |
| 2026-12-11 | 635.03 | 25.44 | 0.93 | $1019.94 | $998.08 | WATCH: QQQ 2026-12-24 600/595P QQQ 5.84% above short strike (0.77 expected moves); no stop by rule, holding; NO NEW TRADE: one spread at a time: a position is already open | QQQ fell 3.2% Thu (653.69 -> 632.60 close) after the hawkish Fed/dots; +0.4% to 635.03 now; VIX 25.4. Spread profit down to ~20% of credit; 5.8% above 600 with 13 days left. Still above the ~620 discretionary-review level; holding by rule (no stop). |
| 2026-12-10 | 648.69 | 22.02 | 0.96 | $1048.94 | $1019.55 | NO NEW TRADE: one spread at a time: a position is already open | Day after Fed/AVGO/ADBE; CPI this morning. QQQ -0.8% to 648.69 (closed 653.69 Wed); VIX 22.0. Spread ~48% captured, 14 days left, 8.1% above 600. Holding by rule. |
| 2026-12-09 | 654.48 | 20.79 | 0.93 | $1060.94 | $1028.65 | NO NEW TRADE: one spread at a time: a position is already open | QQQ +0.7% to 654.48 ahead of Fed 2pm + AVGO/ADBE after close + NVDA 10-Q deadline; VIX 20.8. Spread ~60% captured, 15 days left; below ~80% discretionary bar, no thesis break. Holding through the event by rule. |
| 2026-12-08 | 647.97 | 22.6 | 0.96 | $1042.94 | $1018.42 | WATCH: QQQ 2026-12-24 600/595P QQQ 7.99% above short strike (0.92 expected moves); no stop by rule, holding; NO NEW TRADE: one spread at a time: a position is already open | QQQ +0.6% to 647.97 after closing 644.16 Mon; VIX 22.6. Spread ~42% captured, 16 days left, ~8% above 600 (above ~620 discretionary-review level). Holding into tomorrow's Fed + AVGO + NVDA 10-Q deadline. |
| 2026-12-07 | 648.35 | 22.7 | 0.9 | $1042.94 | $1019.02 | WATCH: QQQ 2026-12-24 600/595P QQQ 8.06% above short strike (0.92 expected moves); no stop by rule, holding; NO NEW TRADE: one spread at a time: a position is already open | QQQ -0.9% to 648.35 (Fri close 654.41); VIX 22.7. Spread ~43% captured, 17 days left, QQQ ~8% above 600 (above the ~620 level where the CFO would evaluate a discretionary close). Holding by rule. Fed + AVGO Wed. |
| 2026-12-04 | 654.99 | 21.44 | 0.89 | $1047.94 | $1029.45 | WATCH: QQQ 2026-12-24 600/595P QQQ 9.17% above short strike (0.96 expected moves); no stop by rule, holding; NO NEW TRADE: one spread at a time: a position is already open | Payrolls day: QQQ -2.6% to 654.99 from 672.16 close, VIX 21.4. Spread gave back profit (~47% captured vs ~71% Thu); still ~9% above 600 with 20 days left. Holding by rule (no stop; no thesis break). |
| 2026-12-03 | 668 | 19.5 | 0.75 | $1070.94 | $1049.9 | NO NEW TRADE: one spread at a time: a position is already open | QQQ +0.3% to 668.00; VIX 19.5. Huang Senate Banking hearing today. Spread ~71% of credit captured, 21 days left; below ~80% discretionary bar, holding. XLF -1.4%. |
| 2026-12-02 | 666.34 | 19.02 | 0.72 | $1070.94 | $1047.29 | NO NEW TRADE: one spread at a time: a position is already open | QQQ -0.5% to 666.34 after closing 670.01 Tue; VIX 19. Spread ~70% of credit captured, 22 days left: remaining ~$30 upside vs ~$370 risk, approaching the ~80% discretionary-close bar but not there; holding. CRM reports after the close. |
| 2026-12-01 | 662.88 | 20.33 | 0.74 | $1063.94 | $1041.85 | NO NEW TRADE: one spread at a time: a position is already open | QQQ +0.7% to 662.88, VIX 20.3 (lowest since entry). Spread ~63% of credit captured, 23 days left; below the ~80% discretionary-close bar, holding. Fed Dec 9 + AVGO same day remain the main risks. |
| 2026-11-30 | 655.06 | 23.24 | 0.8 | $1040.94 | $1029.56 | WATCH: QQQ 2026-12-24 600/595P QQQ 9.18% above short strike (0.88 expected moves); no stop by rule, holding; NO NEW TRADE: one spread at a time: a position is already open | QQQ +0.6% early, extending last week's rebound; VIX down to 23. Spread ~41% of credit captured with 24 days left; holding by rule (no thesis break, not enough captured for a discretionary close). |
| 2026-11-27 | 638.58 | 27.14 | 0.81 | $996.94 | $1003.66 | WATCH: QQQ 2026-12-24 600/595P QQQ 6.43% above short strike (0.57 expected moves); no stop by rule, holding; NO NEW TRADE: one spread at a time: a position is already open | Post-Thanksgiving half day (1pm close). QQQ recovered Wed from 615 to close 633.93 and is 638.58 now; VIX 32 -> 27. Spread back near entry value. |
| 2026-11-25 | 615.33 | 32.22 | 0.81 | $938.94 | $967.12 | DANGER: QQQ 2026-12-24 600/595P QQQ 2.55% above short strike (0.22 expected moves); no stop by rule, holding; NO NEW TRADE: one spread at a time: a position is already open | QQQ -3.6% at the open (to 615.33 from 638.10), VIX 32: chip/AI selloff resumes the day before Thanksgiving. Spread is underwater but above both strikes; holding by rule (no stop). |
| 2026-11-24 | 636.25 | 27.16 |  | $999.94 | $1000 | OPEN QQQ 2026-12-24 600/595P: sell 600P @12.07, buy 595P @11.059, credit $101, max loss $399, breakeven 598.99 | First entry (afternoon setup run). QQQ -2.3% on the day, VIX 27: puts are rich, which favors selling premium but the tape is weak. |

IV/RV: at-the-money implied vol / 20-day realized vol. Above ~1.2 = options rich (2011-2026 median 1.23). Logged for study; as an entry filter it did not improve backtests.

# Desk rules (hard limits; the CFO enforces, `portfolio.js` checks the numeric ones)

## Money
- PAPER ONLY. No agent may call any Robinhood place/cancel/review/exercise order tool.
- Stock book: $1,000 paper, fractional shares. Options journal: separate $1,000 paper (options/paper).
- Benchmark: SPY bought with the same $1,000 on day one.

## Stock book limits (enforced in code)
- Long only. No shorting, no margin, no leverage or inverse ETFs.
- Cash may never go below $0; keep a 10% cash buffer target (the trader's job, not code-enforced).
- Max 20% of equity in any single stock after a trade (SPY / broad index ETFs may be up to 100%).
- Max 10 positions. Minimum trade $25.
- Every buy needs a thesis, an exit plan and a confidence level.

## Process rules (CFO judgment)
- New buys need a fundamentals file dated within 30 days rated BUY-candidate.
- At most 2 new positions per week; no buying the same ticker twice in a week.
- Prefer doing nothing over low-conviction trades; idle money goes to SPY or cash.
- Options: only strategies that passed the backtest gate (options/README.md). Currently: QQQ put credit spread v2 only.
- Rule changes require evidence and are reported to the owner first.

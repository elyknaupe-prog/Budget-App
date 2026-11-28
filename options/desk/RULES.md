# Desk rules (hard limits; the CFO enforces, `portfolio.js` checks the numeric ones)

## Money
- PAPER ONLY. No agent may call any Robinhood place/cancel/review/exercise order tool.
- Stock book: $1,000 paper, fractional shares. Options journal: separate $1,000 paper (options/paper).
- Benchmark: SPY bought with the same $1,000 on day one.

## Stock book limits (enforced in code)
- Long AND short allowed (owner, 2026-11-28). Shorts keep cash >= 1.5x short market value as collateral. No margin borrowing for longs, no leveraged/inverse ETFs.
- Cash may never go below $0; keep a 10% cash buffer target (the trader's job, not code-enforced).
- Max 20% of equity in any single stock, long or short (CFO's own risk choice: a short can lose more than 100%). SPY / broad index ETFs may be up to 100% long.
- No limit on number of positions (owner). Minimum trade $25.
- Every buy or short needs a thesis, an exit plan and a confidence level.

## Process rules (CFO judgment)
- New buys need a fundamentals file dated within 30 days rated BUY-candidate.
- Pace is the desk's call; avoid churning (each trade has costs and must have a reason).
- Prefer doing nothing over low-conviction trades; idle money goes to SPY or cash.
- Options: only strategies that passed the backtest gate (options/README.md). Currently: QQQ put credit spread v2 only.
- Options early exits are at the desk's discretion (owner) but default is hold to expiry; each discretionary close needs a written reason and is scored monthly vs holding.
- Owner granted the desk full control of the paper books (2026-11-28). Real-money settings are to be discussed with the owner ~Jan 2027.
- Rule changes require evidence and are reported to the owner first.

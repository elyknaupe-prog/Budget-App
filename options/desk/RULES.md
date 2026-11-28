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

## Go-live checklist (owner plans to fund $1,000 real and let the desk decide)
Real money only after ALL of these are true on the paper books, reviewed with the owner:
1. At least 3 months of daily runs (target review: end of Feb 2027) with no rule breaches and no missed-run gaps > 2 days.
2. Stock book beat SPY after costs since start, or matched it with clearly lower drawdown, and the CFO can say which agents' calls drove it.
3. Options journal: real fills kept matching the backtest model (model-vs-real ~1.0) and results are within the backtest's range.
4. Every strategy proposed for real money passed the backtest gate (or, for discretionary stock picks, the forward paper record).
5. The plan fits what a real $1,000 account can do: fractional stocks/ETFs yes; spreads need Level 3 + limited margin
   (~40% of $1,000 per spread); short selling needs margin and typically >= $2,000 equity, so it is paper-only at $1,000;
   covered calls need 100 shares (stocks under $10 only).
6. Owner turns trade approvals on/off by choice and confirms the first real trade.

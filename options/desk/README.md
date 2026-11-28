# Trading desk (multi-agent, PAPER ONLY)

Six agents (definitions in `.claude/agents/`) work together on a paper portfolio whose goal is to beat SPY.

| Agent | Job | Writes |
|---|---|---|
| `news-analyst` | Daily market/company news from many outlets, with sources | `research/news/YYYY-MM-DD.md` |
| `fundamentals-analyst` | Reads filings & financial statements, scores quality/valuation, looks for an edge | `research/fundamentals/<TICKER>.md` |
| `stock-trader` | Turns research into buy/sell/hold proposals with thesis + exit plan | `proposals/YYYY-MM-DD-stocks.json` |
| `options-trader` | Runs the backtested QQQ spread journal; tests new options ideas against the gate | `../paper/` |
| `covered-call-researcher` | Hunts for rich call premiums (IV vs realized vol), backtests before recommending | `research/covered-calls/YYYY-MM-DD.md` |
| `cfo` | Runs the cycle, enforces `RULES.md`, approves/rejects, updates the book, reports to the owner | `reports/YYYY-MM-DD.md` |

## Daily cycle (weekdays ~10:37 ET, after the options run)
news -> fundamentals (max 3 tickers) -> stock-trader proposals -> CFO review -> `node options/desk/portfolio.js apply orders.json` -> report.

## Books
- Stock book: `portfolio/ledger.json` / `portfolio/PORTFOLIO.md` ($1,000 paper vs SPY).
- Options book: `../paper/journal.json` / `../paper/JOURNAL.md` ($1,000 paper vs QQQ).

## Honest limits
- News: web search only. WSJ/NYT full text is paywalled and X/Twitter is not directly accessible; agents use what search shows and must cite it.
- Discretionary stock picking cannot be backtested without hindsight bias, so the forward paper record vs SPY *is* the test. Most professional managers fail to beat the S&P 500 over time.

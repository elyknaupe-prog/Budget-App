# AMZN (Amazon.com) fundamentals

## 2026-11-28 (Saturday; data as of Fri Nov 27 close, half-day session)

**Question from the news desk:** two drivers, the holiday season and the ~14.6% Anthropic stake.
**Short answer:** the holiday season is the smaller driver. In Q3, Online stores grew only +1.6% y/y, while AWS supplied 63% of operating income. The Anthropic stake is large (about $177B at Friday's ANT price) and will make Q4 GAAP EPS swing. The real issue the desk should watch is cash: TTM free cash flow is **-$46.9B** and long-term debt rose by $107B in nine months.

*Disclosure: this analysis was produced by an Anthropic model. All ANT figures below come from Robinhood tool data or labeled news snippets, not from judgment about Anthropic.*

### Price and setup (Robinhood tools)
- Last trade $254.24 (Nov 27). Market cap $2.749T, 10.81B shares.
- 52-week range $196.00 (Feb 17, 2026) to $287.20 (Aug 3, 2026).
- Robinhood P/E 20.5, P/B 4.5. No dividend.
- Recent closes: Oct 29 $243.79, then Oct 30 $240.35 after Q3. Nov 4 +6.1% to $266.03. Nov 20 $246.82. Nov 25 $244.43. Nov 27 $254.12 (+4.0% vs Wednesday).

### Financials: last 8 quarters (get_financials; $B)
| Quarter | Revenue | y/y | Gross margin | Net income | Net margin |
|---|---|---|---|---|---|
| Q4-24 | 187.79 | n/a | 47.3% | 20.00 | 10.7% |
| Q1-25 | 155.67 | n/a | 50.6% | 17.13 | 11.0% |
| Q2-25 | 167.70 | n/a | 51.8% | 18.16 | 10.8% |
| Q3-25 | 180.17 | n/a | 50.8% | 21.19 | 11.8% |
| Q4-25 | 213.39 | +13.6% | 48.5% | 21.19 | 9.9% |
| Q1-26 | 181.52 | +16.6% | 51.8% | 30.26 | 16.7% |
| Q2-26 | 200.61 | +19.6% | 52.3% | 62.65 | 31.2% |
| Q3-26 | 201.94 | +12.1% | 53.2% | 20.69 | 10.2% |

- **Net income is distorted by Anthropic marks.** The 9M 2026 upward price adjustments on non-marketable equity were $62.9B, of which **$62.8B was Anthropic** (10-Q facts). Nearly all of it hit Q2-26. Q3-26 non-operating income was -$1.2B.
- **Operating income** (10-Q facts): Q3-26 $28.1B (13.9% margin) vs Q3-25 $17.4B (9.7%). 9M-26 $79.4B vs $55.0B.

### Q3 2026 segments (10-Q 0001018724-26-000040 facts; $B)
| Segment | Q3-26 revenue | y/y | Q3-26 op income | Q3-25 op income |
|---|---|---|---|---|
| AWS | 45.98 | **+39.3%** | 17.77 (38.6% margin) | 11.43 |
| North America | 112.85 | +6.2% | 8.72 | 4.79 |
| International | 43.11 | +5.4% | 1.58 | 1.20 |

- By revenue line: Online stores $68.5B, **+1.6%**. Third-party seller services $46.5B (+9.4%). Advertising $19.6B (+10.9%). Subscriptions $14.0B (+11.4%). Physical stores $5.7B (+2.4%).
- RPO (backlog) was $578B at Sep 30, 2026. OpenAI alone was $38B of RPO at Mar 31, 2026.

### 3 years (get_financials, annual; $B)
| FY | Revenue | Gross margin | Net income | Net margin |
|---|---|---|---|---|
| 2023 | 574.79 | 47.0% | 30.43 | 5.3% |
| 2024 | 637.96 | 48.9% | 59.25 | 9.3% |
| 2025 | 716.92 | 50.3% | 77.67 | 10.8% |

### Cash flow, debt, dilution (10-Q facts)
| Metric | TTM to Sep-25 | TTM to Sep-26 |
|---|---|---|
| Operating cash flow | 130.7 | 168.3 |
| Capex (PaymentsToAcquireProductiveAssets) | 120.1 | **215.2** |
| FCF (OCF minus capex) | +10.6 | **-46.9** |

- Q3-26 alone: OCF $42.4B, capex $77.3B, so FCF -$34.8B.
- **Capex check:** a search snippet says Amazon still expects about $220B of 2026 cash capex. That conflicts with 9M-26 capex of $175.7B plus a $77.3B Q3 run rate, because it implies Q4 capex of about $44B. The definitions probably differ (gross vs. net of incentives or leases). Do not rely on the $220B figure until the 10-K.
- Long-term debt (noncurrent) went from $65.6B (Dec 2025) to **$173.1B** (Sep 2026), plus $6.8B current. In Sep 2026 AMZN issued £4.25B of sterling notes at 5.2-6.65% (8-K 0001104659-26-107526).
- Cash $55.8B plus marketable securities $58.4B, so $114.2B, down from $123.0B in December. Net debt is about $66B, excluding leases.
- Non-marketable equity investments went from $16.2B to **$143.7B**. That includes $92.5B of preferred stock, of which Series C preferred is $50.0B. Amazon paid $50.0B for Series C in Q1-Q3 2026 and $5.0B for Series G in Q2. The tags do not name the issuers of the Series C and G stock.
- Diluted shares went from 10.845B (Q3-25) to 10.929B (Q3-26): +0.8% dilution, with no buyback.

### Anthropic stake (ANT, IPO Nov 19 at $83 per the news briefing)
- ANT has 13.22B shares outstanding (get_equity_fundamentals). The news briefing puts Amazon's stake at about 14.6%, or about **1.93B shares**. Both inputs are from news, not a filing.
- Value at the ANT last trade of $91.74 (Nov 27): about **$177B**, roughly 6.4% of AMZN's market cap. ANT traded between $73.85 (Nov 25) and $115.10 (Nov 19) in its first week, which moves Amazon's stake by about **$79B**.
- Because ANT is now listed, the stake should be marked at market prices from Q4 on (Level 1). The difference between Dec 31 market value and carrying value will run through Q4 GAAP net income. Anthropic's share of the $143.7B carrying value is **not disclosed** in the tagged data, so the size of the Q4 gain or loss cannot be computed here.

### 8-Ks since the last 10-Q
- Oct 29 (0001018724-26-000038): Q3 results. The exhibits were not readable. Per search: Q4 revenue guidance $240-247B (+12-16%), operating income $28.5-33.5B (vs $25.0B in Q4-25), and "meaningfully more" capex planned in 2027.
- Sep 9 (0001018724-26-000036): Kevin Mandia (ex-Mandiant CEO) joined the board and the Audit Committee. Related-party item: his sister-in-law is an employee earning a $185K salary. Immaterial.
- Sep 14: the sterling notes (above).

### Valuation
| Metric | AMZN now | Peers (Robinhood P/E) |
|---|---|---|
| P/E (RH) | 20.5, flattered by about $62.8B of pre-tax Anthropic gains | WMT 50.9, MSFT 25.7, GOOGL 14.4 |
| EV / TTM sales | ~3.5x (EV ~$2.81T; TTM revenue $797.5B) | |
| EV / TTM operating income | ~27x (TTM op income ~$104.4B, using $25.0B for Q4-25 from search) | |
| EV / FCF | not meaningful (FCF negative) | |

- 5-year multiple range: the tools give 5 years of prices but not 5 years of share counts and earnings, so I could not compute a clean own-history P/E or EV/sales range. **Data gap.** On price alone, AMZN is 3.0x its Dec-2022 monthly close of $84.00 and 11.5% below its 52-week high.

### Earnings history (get_earnings_results + daily bars)
| Report | EPS actual vs est | Next-day close move |
|---|---|---|
| Feb 5, 2026 (Q4-25) | 1.95 vs 1.97 (miss) | not pulled daily; February monthly bar -11.9% |
| Apr 29, 2026 (Q1-26) | 2.78 vs 1.64 (beat; includes gains) | +0.8% |
| Jul 30, 2026 (Q2-26) | 5.75 vs 1.82 (Anthropic gain) | +15.3% (235.50 to 271.58) |
| Oct 29, 2026 (Q3-26) | 1.89 vs 1.97 (miss) | -1.4% (opened -4.6%) |

- **Next earnings:** Feb 4, 2027 after the close (tentative). Q4 EPS estimate $2.41. That estimate probably excludes any ANT mark, so a headline "beat" or "miss" will be noise.

### Analysts (updated Nov 7)
69 Buy, 4 Hold, 0 Sell. Mean target $327.94 (+29%), range $230-405.

### Scorecard (1-5)
| Growth | Profitability | Balance sheet | Cash flow | Valuation | **Overall** |
|---|---|---|---|---|---|
| 4 | 4 | 3 | 1 | 3 | **3** |

### Bull case
1. AWS is reaccelerating: +39.3% y/y to $46.0B, with $17.8B of operating income (up 55%). RPO is $578B.
2. Margins are at record highs: 13.9% operating margin and 53.2% gross margin in Q3. North America operating income rose 82% y/y to $8.7B.
3. Hidden asset: the ANT stake is worth about $177B at $91.74, about 6.4% of market cap, and is now liquid and marked to market.

### Bear case
1. Cash burn: TTM FCF is -$46.9B (it was +$10.6B a year earlier). Q3 capex of $77.3B was 1.8x OCF, and management says 2027 capex will be higher.
2. Leverage: long-term debt went from $65.6B to $173.1B in nine months, and $55B+ was spent on preferred-stock stakes in 2026.
3. Retail is soft just as the holidays arrive: Online stores +1.6% y/y and International +5.4%. Q3 revenue missed estimates (search). Cyber Monday headlines can move the stock but not the thesis.

### What the market may be missing (testable)
**Claim:** the market trades AMZN as a holiday and Anthropic story, but the value driver is AWS, and the risk is the cash burn. **Test on Feb 4, 2027 (Q4-26 report):**
1. AWS revenue growth is at least 35% y/y. If it is, the capex spending is earning a return.
2. Q4 operating income is at least $31.0B (the guide midpoint).
3. OCF closes the gap with capex. Trigger to downgrade: Q4 FCF below -$30B again with AWS growth under 35%.

A second, mechanical point: Q4 GAAP EPS will include the ANT mark from carrying value to the Dec 31 price. The desk should read through to operating income and ignore the EPS headline.

### Red flags
- Negative and worsening FCF: from +$10.6B to -$46.9B TTM.
- Long-term debt +$107.5B in nine months.
- Non-marketable equity of $143.7B, of which at least $55B in 2026 went to preferred stock of issuers the tags do not name. That makes the investments concentrated and opaque.
- Earnings volatility from Level 1 ANT marks starting in Q4.
- The capex figure from search (~$220B) does not reconcile with the filed 9M number.

### Verdict: **HOLD**, confidence **medium**
AWS is excellent, but at about 27x EV/operating income and with negative FCF, the stock is not cheap enough to buy ahead of Feb 4. The Black Friday and Cyber Monday moves are not a fundamental catalyst.

### Sources
- 10-Q Q3-26: accession 0001018724-26-000040 (filed 2026-10-29; XBRL facts used, text not readable in the tool)
- 8-K Q3 results: 0001018724-26-000038
- 8-K director (Mandia): 0001018724-26-000036
- 8-K sterling notes: 0001104659-26-107526
- 10-Q Q2-26: 0001018724-26-000026; 10-K FY25: 0001018724-26-000004
- Robinhood tools: get_financials, get_equity_fundamentals (AMZN, ANT, peers), get_equity_quotes (AMZN, ANT), get_earnings_results, get_equity_analyst_ratings, get_equity_historicals
- Context only (WebSearch snippets): https://aboutamazon.com/news/company-news/amazon-earnings-q3-2026-report ; https://www.zacks.com/stock/news/3019798/amazon-q3-revenues-miss-estimates,-aws-growth-hits-near-5-year-high ; https://www.mediapost.com/publications/article/419125/amazon-quarterly-ad-sales-rise-11-but-miss-targe.html ; Anthropic stake % from the news briefing options/desk/research/news/2026-11-28.md (Fortune / 24/7 Wall St snippets)
- Data gaps: Anthropic's share of the carrying value; the issuers of the Series C and G preferred; a 5-year own-multiple history; Q4 guidance seen only via search.

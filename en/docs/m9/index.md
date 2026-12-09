# Module 9 — Market Microstructure and A-shares

> Order books and liquidity, A-share constraints, a full factor falsification, and compliance red lines.

---

LLMS index: [llms.txt](/en/llms.txt)

---

> **English edition.** This is a full English translation of the Chinese chapter. Formulas, code, links and figures are unchanged; the Chinese original remains authoritative.

> **Pre-reading background (zero basics)**: This chapter will use "order book, spread, T+1". If you are not familiar with it yet, first read Sections 05 and 10 of [Starting from Zero](/en/docs/zero/). This chapter first answers a question:**Why is the transaction based on the closing price in the backtest possible, but it may not be possible in reality?**

The first eight modules default to "the market is smooth": if the signal is established, the transaction will be completed, and the transaction price is the closing price. This module adds the final layer of reality - how order books and liquidity price your entry and exit (9.1), how A-share institutional constraints rewrite strategic conclusions and data pipelines (9.2), a complete falsification process of real factors (9.3), and personal quantification of compliance red lines (9.4).

## 9.1 Order book and liquidity: spread is the price of liquidity

### learning objectives

- Understand the three elements of the order book: bid and offer quotes, spread, and depth
- Establish intuition about "spread = price of liquidity" and market impact
- Master the least labor-intensive way to stress test the "fill at closing price" hypothesis
- Recognize the structural advantages of "no capacity constraints" for small personal funds

### text

**Let’s talk about people first.** You want to buy 100,000 shares, but there are only 10,000 shares listed - your big order will push the price up. This chapter talks about the order book, bid-ask spread, order depth and market impact, and tells you how expensive the assumption of "executing at the closing price" is.

The core of any exchange matching is the order book. Buy orders are queued from high to low, and sell orders are queued from low to high. The highest buying price is called bid, and the lowest selling price is called ask:

```
bid = 10.02 (buy one price, pending order 500 lots)
ask = 10.04 (sell one price, pending order 300 lots)
mid    = (bid + ask) / 2 = 10.03
spread = ask − bid = 0.02
Relative spread s = (ask − bid) / mid ≈ 0.2%
```

Symbols: `bid` is the buying price, `ask` is the selling price, `mid` is the middle price, `spread` is the bid-ask spread, `s` is the relative spread (spread divided by mid, converted into a percentage); 1 lot of A shares = 100 shares, 500 lots is 50,000 shares. The 0.2% here is the magnitude of the spread cost to be paid once for "buy now, sell immediately" - the round trip is about 0.4%, not counting commissions and stamp duties.

**spread is the price of liquidity.** If you want to "execute immediately" (market order takes the opponent's order), you have to pay the spread; if you are willing to "queue the order" (limit order), you can save the spread, but you have to bear the risk of non-execution and adverse selection - your limit order is most likely to be executed by "people who know the news". For stocks with good liquidity, this "ticket for immediate transaction" is cheap; for stocks with poor liquidity, the ticket is so expensive that it can eat up all expected returns.

Depth determines market impact. If you buy 100 shares, 300 lots of sell one is enough, and the transaction price is ask; if you buy 1 million shares, you will suffer from sell one all the way to sell five or even deeper, and the average transaction price is significantly higher than the ask when the order is placed - this is a market impact. The famous square root approximation in engineering:

```
impact ≈ k · σ · √(Q / ADV)
```

`Q` is the order volume, `ADV` is the average daily turnover (or trading volume), `σ` is the daily volatility, and `k` is the experience coefficient. The units must be aligned: `Q` and `ADV` either use the number of shares or the amount, not one yuan per share; `σ` use decimals (2% is written as 0.02). `k` is a dimensionless experience coefficient. The common magnitude of stock impact is about 0.1~1 - different markets and different calibers vary greatly. In backtesting, you should infer from your own transaction data and do not copy it. Calculation example: `σ=2%`, `Q/ADV=1%`, take `k=0.5`, then `impact ≈ 0.5×0.02×√0.01 = 0.5×0.02×0.1 = 0.001 = 0.1%`, that is, the average impact of this transaction is about 10 basis points. The meaning of the square root: The impact grows much slower with scale than linearly - when the volume is amplified by 10 times, the impact is amplified by about 3 times; but it also means that any large funds cannot enter and exit for free small illiquid tickets.

Why this is fatal for backtesting: The backtesting engine trades at the closing price, implying the assumption of "zero spread, zero impact". The most labor-saving stress test is to move the transaction price in the unfavorable direction by half the spread (buying is based on ask, selling is based on bid) and running it again to see how much Sharpe attenuation is. Large attenuation means that your "income" originally lives in the gaps in the microstructure and cannot be replicated in the real market.

The last lesson is the most counter-intuitive advantage of individual investors:**Small funds have no capacity constraints.** Once the scale of an institution's strategy is so large that impact costs erode returns, the capacity must be limited; your hundreds of thousands of funds are noise to the ADV of most A-share targets, and you can freely enter and exit small and medium-sized caps that institutions dare not touch. This is the foreshadowing of the m10.1 organization vs. individual strengths and weaknesses table, and is also the structural footing of individual play styles.

### Project confirmation

> **Reference project verification**
> The simulation disk matchmaking layer of the reference project has paid tuition in this course: the "frozen tickbuffer false slippage accident" detailed in m3.4 - once the assumptions about the transaction price in the matchmaking process deviate, the entire performance evaluation chain will be distorted, and the project has three lines of defense against slippage. The lesson is the same as the formula in this section: any link (spread, impact, slippage) that is "free by default" by the model will become a certain cost in the real market. The only difference is who discovers it first.

<figure><svg viewBox="0 0 640 300" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="32" font-size="14" fill="var(--fg)" text-anchor="middle">spread = 流动性的价格</text>
  <rect x="340" y="52" width="188" height="22" fill="var(--accent)" fill-opacity="0.18" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="346" y="67" font-size="12" fill="var(--fg)">1100 手</text>
  <text x="534" y="67" font-size="12" fill="var(--fg2)">10.06</text>
  <rect x="340" y="80" width="120" height="22" fill="var(--accent)" fill-opacity="0.18" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="346" y="95" font-size="12" fill="var(--fg)">700 手</text>
  <text x="466" y="95" font-size="12" fill="var(--fg2)">10.05</text>
  <rect x="340" y="108" width="51" height="22" fill="var(--accent)" fill-opacity="0.18" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="346" y="123" font-size="12" fill="var(--fg)">300 手</text>
  <text x="397" y="123" font-size="12" fill="var(--fg2)">10.04</text>
  <line x1="30" y1="153" x2="160" y2="153" stroke="var(--border)" stroke-width="1.5"/>
  <line x1="460" y1="153" x2="610" y2="153" stroke="var(--border)" stroke-width="1.5"/>
  <text x="606" y="147" font-size="12" fill="var(--fg2)" text-anchor="end">mid = 10.03</text>
  <line x1="320" y1="132" x2="320" y2="168" stroke="var(--accent)" stroke-width="1.5"/>
  <line x1="314" y1="132" x2="326" y2="132" stroke="var(--accent)" stroke-width="1.5"/>
  <line x1="314" y1="168" x2="326" y2="168" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="308" y="154" font-size="12" fill="var(--accent)" text-anchor="end">spread = 0.02（≈0.2%）</text>
  <rect x="214" y="170" width="86" height="22" fill="var(--ok)" fill-opacity="0.18" stroke="var(--ok)" stroke-width="1.5"/>
  <text x="208" y="185" font-size="12" fill="var(--fg2)" text-anchor="end">10.02</text>
  <text x="294" y="185" font-size="12" fill="var(--fg)" text-anchor="end">500 手</text>
  <rect x="146" y="198" width="154" height="22" fill="var(--ok)" fill-opacity="0.18" stroke="var(--ok)" stroke-width="1.5"/>
  <text x="140" y="213" font-size="12" fill="var(--fg2)" text-anchor="end">10.01</text>
  <text x="294" y="213" font-size="12" fill="var(--fg)" text-anchor="end">900 手</text>
  <rect x="62" y="226" width="238" height="22" fill="var(--ok)" fill-opacity="0.18" stroke="var(--ok)" stroke-width="1.5"/>
  <text x="56" y="241" font-size="12" fill="var(--fg2)" text-anchor="end">10.00</text>
  <text x="294" y="241" font-size="12" fill="var(--fg)" text-anchor="end">1400 手</text>
  <rect x="40" y="265" width="14" height="14" rx="4" fill="var(--ok)" fill-opacity="0.18" stroke="var(--ok)" stroke-width="1.5"/>
  <text x="62" y="276" font-size="12" fill="var(--fg)">买单深度（bid，挂单排队）</text>
  <rect x="250" y="265" width="14" height="14" rx="4" fill="var(--accent)" fill-opacity="0.18" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="272" y="276" font-size="12" fill="var(--fg)">卖单深度（ask）</text>
  <text x="390" y="276" font-size="12" fill="var(--fg2)">深度越长，市场冲击越小</text>
</svg><figcaption>图 9.1-1 订单簿深度示意：bid 10.02（挂单 500 手）/ ask 10.04（挂单 300 手），spread = 0.02 ≈ 0.2%——spread 就是"立刻成交"的价格，深度越长冲击越小</figcaption></figure>

### Functional verification

**What to verify**: Estimating liquidity costs from the perspective of transaction spread and activity

**Entrance**: Market → Market Data Center → Market Panorama/Dragon and Tiger List; Trading → Simulated Trading → Signals and Transactions

**How ​​to do it**:

1. Open the market panorama and see the turnover, turnover and trading activity.
2. Go to simulated trading signals and transactions, and randomly check the difference between the transaction price and the signal price.
3. For low-liquidity targets, estimate the one-time entry and exit costs according to the spread logic in the text; if there is no L2 page, just estimate it from the side.

**What to look at**: Transaction spread, turnover, turnover, activity; the reference project does not have an L2 order book page.

**Boundary**: Don’t pretend to be able to see the market depth; spread can only be estimated from transaction and public data.

### References

- Corwin & Schultz, "A Simple Way to Estimate Bid-Ask Spreads from Daily High and Low Prices", Journal of Finance, 2012 — The classic method of estimating spreads from daily high and low prices, the source of the functional verification in this section
- [vnpy](https://github.com/vnpy/vnpy) — Domestic open source event-driven trading framework, reference implementation of order book, slippage and matching modeling
- [microsoft/qlib](https://github.com/microsoft/qlib) — Microsoft open source quantitative platform, including engineering examples of transaction costs and execution layers

### Self-test

1. What is the economic meaning of spread?
<details><summary>View answer</summary>
It is the price of "immediate transaction": market order pays spread in exchange for immediacy, limit order saves spread but bears the risk of non-execution and adverse selection. The worse the liquidity, the more expensive the tickets.
</details>

2. What does the square root shock model say?
<details><summary>View answer</summary>
impact ≈ k·σ·√(Q/ADV): ​​The impact grows with the square root of the scale (10 times the volume is about 3 times the impact), and is positively related to the volatility and relative transaction size; it also explains the large fund limit and the individual no capacity constraint.
</details>

3. How to perform the most labor-saving microstructure stress test for backtesting "according to closing price"?
<details><summary>View answer</summary>
Press ask to buy and bid to sell (move half the price difference each) and run the backtest again to see the Sharpe attenuation; a large attenuation indicates that the income relies on the zero-impact assumption, and the real offer cannot be copied.
</details>

4. What are the structural advantages of individual small funds over institutions?
<details><summary>View answer</summary>
No capacity constraints: Funds are noise relative to ADV, and can freely enter and exit small and medium-sized markets that institutions dare not touch due to impact costs. There is no need to limit capacity or sacrifice signal for scale.
</details>

5. **Variable Migration**: Change the situation of "several hundred thousand personal funds" to a large order amount relative to the ADV. How do you judge whether you can still buy this ticket?
<details><summary>View answer</summary>
Judgment basis: Use `impact ≈ k·σ·√(Q/ADV)` to calculate the impact - `Q` relative to `ADV`. The greater the impact, the more expensive it is. If the impact cost eats up the expected return, it must be limited or abandoned; the judgment standard is the ratio of the impact cost to the expected return, not "whether you want to buy it or not." The most common mistake: only looking at whether it can be bought, not counting the impact on the ledger on both sides of the entry and exit. Recommended practice: m9.1.
</details>

## 9.2 A-share system constraints: T+1, price limit and dead links in data pipelines

### learning objectives

- Explain clearly the three specific constraints of T+1 on the daily frequency strategy
- Understand that the price limit is a "liquidity wall": targets with continuous price limits cannot actually be traded
- Keep in mind the fee structure: stamp duty is 0.05% for the seller only
- Learn to identify "dead links" in data pipelines: Do not connect fields that are always 0.

### text

**Let’s talk about people first.** In the backtest, if you buy today, you can sell it today; if you buy A shares today, you can sell them tomorrow. This chapter talks about how this rule, price limit, trading suspension, ST and other institutional constraints can rewrite the strategic conclusion and even turn the data pipeline into a dead link.

T+1: Stocks purchased on the same day can be sold on the next trading day. There are three specific constraints on the daily frequency strategy:

1. **"Buy on the same day, stop loss on the same day" does not exist.** If you take a short position at night after opening a position in late trading, you can only watch the overnight risk materialize - overnight gapping is a compulsory tax for every position holder under the T+1 system.
2. **Intraday reversal is not possible for ordinary accounts.** The method of netting the same stock on the same day to earn the price difference is prohibited by the system.
3. **Signals and transactions are naturally overnight.** The signal for the closing of day T will be executed as early as the opening of T+1 - this is why the evaluation of various ratings of reference projects starts from T+1, not the same day.

Price limit: Main board ±10%, GEM and Science and Technology Innovation Board ±20% (main board ST shares ±5%).**The essence of the price limit is a liquidity wall, not a price guardrail.** Just because the price is sealed on the daily limit board, it does not mean that you can make a deal - your buy order is queued up at the daily limit price, and there are hundreds of millions of orders ahead of it. If the seller doesn't show up for a day, you won't be able to buy. "Strong stocks" with continuous daily limit are precisely the targets that are most likely to be overvalued in backtesting: in backtesting, "buying on signal days" often cannot be traded at all, and the real market can only watch it connect. Backtesting discipline: Signal days that hit the daily limit will be deemed untradable (or the next day's opening price will be used instead), otherwise momentum strategies will be systematically beautified.

The fee structure is recorded in two numbers: the commission is based on your brokerage agreement (on the order of one ten thousandth to three ten thousandths), and the**stamp tax is only 0.05% for the seller** (current caliber). The unilateral levy of stamp duty means that there is no charge for buying and 0.05% for selling - this is a deterministic tax for high-frequency hand-changing strategies.

The intraday real-time trading disclosure of northbound funds (Shanghai Stock Connect/Shenzhen Stock Connect) will be stopped from 2024-08. Northbound data used to be the input source for many "smart money" factors. Once the system changed, all factor inputs that relied on real-time intraday northbound flow were directly cut off.

### Project confirmation

> **Reference project verification**
> This system change of northbound suspension of disclosure has become a data pipeline discipline in the reference project: the project has removed the northbound real-time link - after the suspension of disclosure, the Shanghai Stock Connect/Shenzhen Stock Connect net buy and stop disclosure is constant 0, which is a dead link with "the field exists but is never valid", do not connect it back; the southbound is retained (disclosure is not affected); another active link is confirmed: the "Shenzhen Stock Connect exclusive" seat on the Longhu List is still disclosed normally and can be used as a low-frequency agent for foreign investment trends. Rule of thumb: Before receiving any external data, ask "Will this field still change under the current system?" - fields with constant 0, constant null, and constant are all time bombs.

### Functional verification

**What to verify**: Bullish price limit, T+1, trading suspension, ST. How to intercept orders

**Entrance**: Trading → Simulated Trading → Day Plan/Order; Settings → Market Data → Data Checkup

**How ​​to do it**:

1. Open the day's plan and see if there are any upper limit/lower limit/suspension/ST marks.
2. Go to the order sheet to see the rejected or delayed orders and read the reasons.
3. Return to the data check to see the coverage and update time of these status fields.

**What to look at**: price limit, T+1, trading suspension, ST mark, reason for rejection; institutional constraints are hard boundaries.

**Boundary**: The "must close" assumption in backtesting often does not hold true in A-shares; look at the system first, and then talk about strategies.

### References

- "Trading Rules" and "Implementation Rules for Margin and Securities Lending Transactions" of the Shanghai and Shenzhen Stock Exchanges - the authoritative original text of T+1, price increase and decrease and fee systems (available on the official website of the exchange, no volatile links are posted)
- [vnpy](https://github.com/vnpy/vnpy) — Engineering implementation reference for A-share trading interface and institutional constraints
- [microsoft/qlib](https://github.com/microsoft/qlib) — Backtesting framework including A-share data samples and cost assumptions

### Self-test

1. What are the three specific constraints that T+1 imposes on the daily frequency strategy?
<details><summary>View answer</summary>
There is no stop loss on the same day of buying (overnight risks cannot be avoided); intraday reversal is not feasible; signals and transactions are naturally overnight, and evaluation must be calculated from T+1.
</details>

2. Why is the price limit said to be a liquidity wall? How to deal with it in backtest?
<details><summary>View answer</summary>
When the market is closed, buy orders queue up and the seller does not come out. The price stops but the transaction cannot be completed. Most of the "signal day buys" with continuous daily limit bids cannot be completed. Backtesting should treat signals that hit the daily limit as untradable (eliminate or postpone transactions to the next day), otherwise the momentum strategy will be systematically overvalued.
</details>

3. What is the current standard for A-share stamp duty?
<details><summary>View answer</summary>
0.05% (one side) levied on seller only. There is no stamp duty on purchases and 0.05% on sales.
</details>

4. What are the characteristics and solutions for "dead links"?
<details><summary>View answer</summary>
After the system changes, the link will always be 0/Hong Kong (for example, the northbound intraday real-time disclosure will stop from 2024-08, and the Shanghai-Hong Kong Stock Connect/Shenzhen-Hong Kong Stock Connect net buy-and-stop disclosure will always be 0); the disposal is to remove it and do not put it back. When necessary, replace it with a low-frequency agent that is still disclosed normally (such as the "Shenzhen-Hong Kong Stock Connect exclusive" seat on the Dragon Tiger List).
</details>

5. **Variation Migration**: Change the assumption of "the backtest is executed based on the closing price" to the real time series under the T+1 system (the signal is visible at the close of day T and executed on T+1). How do you rearrange the test criteria?
<details><summary>View answer</summary>
Judgment basis: Signals and transactions are naturally overnight, and evaluation must be calculated from T+1; if the daily limit is reached on the signal day, it will be deemed untradable, and the transaction will be changed to the opening price of T+1 or eliminated; overnight gapping is a compulsory tax under the T+1 system, and it cannot be assumed that the loss can be stopped on the same day. The most common mistake: only changing the transaction price without changing the evaluation starting point, the virtual income on T day is still included in the performance. Recommended training: m9.2.
</details>

## 9.3 Falsification of a factor: Anatomy of the five-dimensional score of the Dragon and Tiger List

### learning objectives

- Repeat the complete closed loop of "propose hypothesis → test → falsify", and reduce the m2/m8 methodology to a real factor
- Learn to interpret "noise level" numbers like ρ≈0.017 and +0.22pp
- Establish the discipline of "not removing rules that have not been falsified based on intuition"
- Understanding the falsification of conclusions is also a research output, and writing it in the log is an asset.

### text

**Let’s talk about people first.** Is buying institutional seats on the Dragon and Tiger list “smart money”? This chapter uses a complete factor falsification process to tell you: intuition has to pass four tests - whether the prediction is accurate, whether there is a gradient after grouping, whether it is still profitable after deducting costs, and whether it is still valid after changing to a period outside the sample; if it cannot pass, you have to admit that it is just a story.

The Dragon and Tiger List is the details of changing stock seats disclosed by the exchange every day: which sales department seats were bought and how many were sold. It is the public data that is most likely to stimulate intuition - "Institutional seat buying = smart money enters the market", "Lhasa seat (retail investor base camp) on the list = wants to take over", each of which sounds like a factor. By systematizing this kind of intuition, we can get the five-dimensional score of the Dragon and Tiger List: the seat information is divided into several dimensions for weighted scoring, and those with higher scores are given priority.

Then comes the inspection. The process is consistent with the eight steps of m2: point-in-time calculation (only use data visible after disclosure) → calculate IC sequence → look at hierarchical monotonicity → test after deducting costs. The conclusion is finished with two figures:

```
rank IC：ρ ≈ 0.017
Excess return: +0.22pp (noise level)
```

`ρ` is the rank correlation coefficient (rank IC, the caliber is the same as m2: the correlation between factor ranking and future return ranking); `pp` is the percentage point, and `+0.22pp` is `+0.22%`. The IC of 0.017 and the excess of 0.22% are both of "almost zero" magnitude in terms of daily frequency noise.

How to read these two numbers: According to the t-test framework of m1, the mean value of 0.22pp is excessively put into the test, and the noise within the sample can easily cover it; IC 0.017 is statistically close to zero.**False conclusion: This factor has no usable predictive power.**

There is a more important discipline after falsification -**Lhasa seat counts +10 points if it has not been falsified, do not remove it based on intuition.** Intuitively, it is tempting to say that "retail investor seats are a reverse indicator", but the conclusion after this sub-item has been tested is "not falsified": there is no evidence that it is harmful, and there is no evidence that it is effective. Removing an unfalsified rule is the same mistake as retaining an unproven rule—substituting intuition for data. The retirement mechanism of m8 talks about the same principle: whether to deactivate or not, the data has the final say.

Finally, there is the mentality level: falsification is not failure. When zero output is written into the research journal, it eliminates a direction for you so that you don’t have to spend two weeks testing the same intuition next time. The review of m8.3 is the same as this: the engine rejects the family of weak hypotheses, which precisely pushes research resources in the right direction.

### Project confirmation

> **Reference project verification**
> The five-dimensional scoring of the Dragon and Tiger List has completed a complete closed loop in the research line of the reference project: it ran a test before going online, and the measured rank IC ρ≈0.017, excess +0.22pp - noise level, falsification. At the same time, a counter-intuitive archive was left: the sub-item of Lhasa seat count +10 points has not been falsified, so do not remove it based on intuition - intuition says that "retail seats are a reverse indicator", but the data does not support removal, so the rules will remain as they are until stronger evidence is available. The value of this archive is not in the score itself (it has been falsified), but in the fact that it demonstrates the rule of "data approval is required for removal".

### Functional verification

**What to verify**: Use the five-dimensional score of the Dragon and Tiger List to verify the intuition of "the daily limit will continue to rise the next day"

**Entrance**: Market → Market Data Center → Dragon and Tiger List (five-dimensional score + AI review); Investment Research → Factor Workbench → Factor Verification

**How ​​to do it**:

1. Open the Dragon and Tiger List to see the five-dimensional score and AI review.
2. Randomly check the performance on the next day/five days after scoring and compare it with the benchmark.
3. Go to factor verification to see the t value and the return after cost; if it cannot pass the threshold, it will be falsified, and do not change the caliber to save it.

**What to look at**: five-dimensional score, next-day performance, t-value, benefit after cost; an intuition is ultimately determined by the falsification process.

**Boundary**: The Dragon and Tiger list is public data, not insider information; high ratings do not mean future increases.

### References

- Jegadeesh & Titman, "Returns to Buying Winners and Selling Losers", Journal of Finance, 1993 — An original test of the momentum factor, against your micro-falsification
- [microsoft/qlib](https://github.com/microsoft/qlib) — Engineering implementation of factor testing and event studies
- Path within the project: `src/backend/app/services/rs/playbook/` (the implementation location of the standardized inspection process)

### Self-test

1. ρ≈0.017, excess +0.22pp How to judge these two numbers together?
<details><summary>View answer</summary>
Noise level: IC is almost zero, and the excess mean value is easily covered by sample noise when put into the t test; the conclusion is that there is no usable predictive power and is falsified.
</details>

2. "Lhasa seat count +10 points has not been falsified" Why can't it be taken?
<details><summary>View answer</summary>
Both removal and retention require a decision based on data: not being falsified means that there is no evidence that it is harmful. Removal based on intuition is equivalent to replacing testing with intuition, which is the same mistake as "weighting something without confirmation".
</details>

3. What is the research value of falsifying conclusions?
<details><summary>View answer</summary>
After writing it into the research log, it will rule out a direction for you to avoid repeated verification of the same intuition; the accumulation of multiple falsifications can also describe "which type of intuition is systematically unreliable."
</details>

4. What is the most pitfall to guard against when inspecting dragon and tiger ranking data?
<details><summary>View answer</summary>
Look-ahead bias: visible only after seat details. Any calculation of "the same day using the same day list" is a future function; it must be calculated at the moment, and the signal is executed at T+1 at the earliest.
</details>

5. **Variation migration**: Replace the "five-dimensional score ρ≈0.017 was falsified" with your own new intuition factor that came out at t=2.4 (passed the conventional 2-fold line, but did not pass t≥3). How should you decide whether to keep it, remove it, or continue to observe?
<details><summary>View answer</summary>
Judgment basis: both removal and retention require a decision based on data - t=2.4 is "unconfirmed" rather than "falsified". Write a three-line report and archive it in the log, follow m8's decommissioning principle and other stronger evidence, instead of weighting it based on intuition or throwing it away directly. The most common mistake: mistaking "nearly significant" as "basically significant" and raising rights in advance to enter the firm offer. Recommended training: m9.3.
</details>

## 9.4 Compliance boundaries: open data, no inside information, open source opportunities

### learning objectives

- Draw clear data boundaries: Low-frequency crawling of public data is feasible, but undisclosed information must never be accessed
- Understand the difference between "technically feasible" and "compliantly safe"
- Think clearly about the decision-making logic of open source timing: why postpone it until stable profitability
- Minimal checklist for establishing warehouse credential hygiene

### text

**Let’s talk about people first.** The easiest compliance red line to step on in personal quantification is not the strategy itself, but the data source and inside information. This chapter talks about three sentences: public data, low-frequency acquisition; do not touch undisclosed information; open source should wait until the strategy is stable.

Personally quantified compliance boundaries can be condensed into three sentences.

**The first sentence: public data, low-frequency crawling.** Exchange disclosures, listed company announcements, and index quotes are all public information, and the acquisition itself is legal. But "public" does not mean "unlimited crawling": low frequency, speed limit, compliance with robots and terms of service, not cracking encryption, and not bypassing anti-crawling are not only polite to the data source, but also a legal safety pad. Just because you can technically bypass anti-climbing doesn't mean you should. For the data level of personal research (several million daily lines), daily incremental synchronization is completely sufficient, and high-frequency crawling is not required.

**Second sentence: Do not touch undisclosed information.**Insider trading is a criminal red line, not a gray area. "Undisclosed major information" includes pre-announcement performance reports, mergers and acquisitions, regulatory penalty decisions, etc.; more hidden is the "small composition" communication chain - the so-called internal information circulated in the group, the dissemination and use of which are equally responsible. There is only one default action when encountering ambiguous information: don’t use it. Any piece of information in the revenue model requires "the ability to write a public source."

**The third sentence: Open source is postponed until stable profitability.** The strategy code is your asset. Open source before stable profitability is equivalent to exposing your own alpha, and will also introduce compliance complexities for third-party use. This doesn’t mean never open source—wait until the combination of strategies fails faster than the cost of a leak. Layered open source is a safe path: infrastructure code (data pipeline, backtesting framework) can be open sourced first, and signals and position rules can be open sourced last.

It is equipped with**Warehouse Credential Hygiene**: API keys, database passwords, and brokerage tokens will not be entered into git; `.env` will be entered into `.gitignore`; once the key has been entered into the history submission, it is considered to have been leaked and rotated immediately instead of deleting the file - it is still in the git history.

### Project confirmation

> **Reference project verification**
> The reference project implements this boundary at the engineering layer: the warehouse's harness self-check (`scripts/harness-check.sh`) has built-in sensitive configuration checks, and AGENTS.md clearly lists the prohibited submission list - `.env*`, `*.pem`, `credentials.json`, and local configurations containing token/api_key/secret; `.playwright-mcp/`, `.codegraph/` and other product directories are also included in `.gitignore`. In terms of the rhythm of open source, the project chooses to stabilize internal strength first and then open source, which is consistent with the principle of "postponing until profitability is stable". Experience: Compliance is not a post-facto review, it is a default constraint written into the tool chain - boundaries that cannot be maintained by human memory, but can only be maintained by pre-commit and harness.

### Functional verification

**What to verify**: Check whether there are keys, black data, and untraceable sources in the configuration and warehouse

**Entrance**: Settings → Configuration Center/AI Service; key scanning and .gitignore of project warehouse

**How ​​to do it**:

1. Open the configuration center/AI service and confirm that the plaintext key is not displayed on the page.
2. Run a key scan in the repository to check whether `.gitignore` contains sensitive files.
3. Randomly check data sources and confirm that each data source can be clearly stated; there is no compliance page, compliance is an engineering discipline.

**What to look for**: Whether the key is entered into the interface/submitted, whether the data source is traceable, whether sensitive files are ignored; there is no product button in this section.

**Boundaries**: Disclose data, do not touch insider information, and do not submit keys; compliance is a habit, not a page function.

### References

- "Securities Law of the People's Republic of China" and judicial interpretations related to insider trading - the authoritative text of compliance red lines (available through official channels, no volatile links are posted)
- [microsoft/qlib](https://github.com/microsoft/qlib) — Demonstration of open source quantitative infrastructure from big manufacturers: open source framework and private signal layering
- [vnpy](https://github.com/vnpy/vnpy) — Data interface compliance implementation reference of the open source transaction framework

### Self-test

1. What are the three safety pads for public data scraping?
<details><summary>View answer</summary>
Low-frequency speed limit, comply with robots and terms of service, do not crack or bypass anti-crawling. "Technically feasible" and "compliance and safety" are two different things.
</details>

2. What is the only correct action when encountering "inside information" from ambiguous sources?
<details><summary>View answer</summary>
Need not. Any information that enters the model must be written from a public source; the use of the "small composition" communication chain also has legal responsibilities.
</details>

3. Timing principles for open source policy code?
<details><summary>View answer</summary>
Postpone it until profits are stable; wait until the strategy fails faster than the leakage loss. The infrastructure can be open sourced first, and the signals and position rules can be open sourced last.
</details>

4. The key has been committed to git history, what is the correct treatment?
<details><summary>View answer</summary>
Considered to have been leaked: rotate the key immediately, then clean up the history (filter-repo/BFG), and check clones and forks; just deleting the file without changing the history means no processing.
</details>

5. **Variation Migration**: Replace "the key has entered the git history" with "a message of unknown origin circulating in the group points to a certain target". How do you judge whether it can be used?
<details><summary>View answer</summary>
Judgment basis: The same bottom line as the key - information that cannot be written from a public source will not be used; the dissemination and use of "small compositions" are equally responsible, and the default action for fuzzy information is "don't use", not "try after verification". The most common mistake: Mistaking "many people are spreading" as public information. Recommended training: m9.4.
</details>

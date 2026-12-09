# Module 4 — Performance Evaluation

> Metric systems, annualization traps, return attribution, and tail-risk measurement.

---

LLMS index: [llms.txt](/en/llms.txt)

---

> **English edition.** This is a full English translation of the Chinese chapter. Formulas, code, links and figures are unchanged; the Chinese original remains authoritative.

> **Pre-reading background (zero basis)**: This chapter will use "return, volatility, retracement". If you are not familiar with it yet, first read Sections 02 and 03 of [Starting from Zero](/en/docs/zero/). This chapter first answers a question:**How ​​to judge whether a net worth curve is due to skill or luck?**

Performance evaluation is the grading after backtesting: for the same net worth curve, if you use the right indicators, you will see your real skill after risk adjustment, and if you use the wrong indicators, you will see luck. This module covers four things: indicator system and realistic scale (4.1), annual caliber pitfalls (4.2), income attribution (4.3), and tail risk measurement (4.4). Core position: Performance numbers are first and foremost a communication language - if the caliber is not unified, there will be no comparability between strategies, between reports, between you and your future self, and all dialogue will fail.

## 4.1 Indicator system and realistic scale

### learning objectives

- Master the definitions and applicable scenarios of four core indicators: Sharp, Sortino, Calmar, maximum drawdown + recovery days
- Establish a personal quantitative reality scale and stay alert to "Sharp 3+"
- To understand why a single indicator lies, you must read it in groups

### text

**Let’s talk about people first.** Two equity curves, one with a sharp rise and the other with a small retracement, which one is better? Don't rush to compare returns, first ask three things: how much volatility it has endured, how long it will take to recover after falling, and how deep the worst pain is. This chapter uses four indicators to answer these three questions and tells you under what circumstances each indicator will deceive people.

**Sharpe Ratio**: excess return from unit fluctuation, `Sharpe = mean(r_excess) / std(r) × sqrt(244)`. `r_excess = r − r_f` is the part that exceeds the risk-free interest rate in each period, `mean()` is the average, `std(r)` is the total fluctuation of income (both rise and fall are considered risks), `sqrt(244)` annualizes the daily frequency ratio into an annual caliber. Calculation example: daily excess average value is 0.03%, daily fluctuation is 1%, daily Sharp = 0.03, annualized ≈ 0.03 × √244 ≈ 0.47. It is the most common "risk-adjusted return" language, but it treats upward fluctuations as risk penalties and will be deceived by the fat tail (m1.2).

**Sortino**: Only penalizes downward fluctuations, `Sortino = mean(r_excess) / std(r_excess | r_excess < MAR) × sqrt(244)`. `MAR` is the minimum acceptable return (minimum acceptable return), and a single strategy usually takes 0; `std(· | ·)` is the conditional standard deviation, and only counts those days that "fall below MAR". It is more fair to the strategy of "rapid rise and slow fall". Note that it is annualized at the same frequency as Sharp, otherwise the two are not comparable.

**Calmar**:`年化收益 / |最大回撤|`. `|·|` is an absolute value; the maximum drawdown is usually written as a negative number (such as −30%), and the denominator is 30%. It directly links "how much you earn" to "how much it hurt the most", and is particularly suitable for trend assessment and position-holding strategies.

**Maximum retracement + recovery days**: The depth of retracement is only half of the pain. "How long you have been in the water" is the experience. The algorithm for the maximum retracement is `min(nav / nav.cummax() − 1)`: `nav` is the net value sequence, `cummax()` is the highest historical net value as of that day, `nav/cummax()` is "how many percent of the current net value is equivalent to the historical high", subtract 1 to get the retracement (negative number), and the minimum value is the deepest one. A -30% but three-month payback strategy is better than -25% for two years - an in-depth description of the most painful moment, and the number of recovery days describes the duration of pain.

Personal scale (realistic calibration values, not textbook numbers):**Sharpe 1 is acceptable, 1.5 is good, 2 is strong, 3+ suspects overfitting first**. The top strategies of institutions are only 1.5~2 gears in the long run; if you run 3+, the high probability is that the sample is too short, the cost is not deducted, the look-ahead is residual, or the parameters are fitted with noise - make a correction of 3.5 first, and then celebrate.

Why it matters: Indicators are the common language for conversations between strategies, and between you and the market. It is meaningless to look at returns alone (it does not say what risks are taken). If you look at Sharpe alone, you will be deceived by the fat tail. If you look at retracement alone, you will miss the high Sharpe and high volatility style - four indicators are read in groups and verified against each other.

### Theory Supplement: Statistical Error in the Sharpe Ratio

**One sentence conclusion.** Sharpe is an estimator and is not an inherent constant of the strategy. The shorter the sample, the more unstable it is; the difference between a Sharpe of 1.0 in one year and a Sharpe of 2.0 in one year is likely just sampling noise.

**What are you counting?** Under the assumption that daily returns are independently and identically distributed and approximately normal, the standard error of the annualized Sharpe estimate can be approximately written as:

`SE(SR年化) ≈ sqrt((244 + SR年化² / 2) / T天)`

Symbol: `SR年化` is the annualized Sharpe (such as 1.0), `T天` is the number of daily return samples, `244` is the number of trading days in a year (commonly used caliber for A shares; 252 is available for US stocks). This formula is derived from the Sharpe standard error formula of Lo (2002) and is expressed in `√244` years; it measures "how much the Sharpe estimate would fluctuate if a period of the same length of history were drawn again."

**Hand calculation example.** Assuming annualized Sharpe 1.0, sample 1 year (`T天=244`):

`SE ≈ sqrt((244 + 1²/2) / 244) = sqrt(244.5/244) ≈ 1.00`

The 95% confidence interval is about `1.0 ± 1.96×1.0`, which is `[−1.0, 3.0]`—crossing 0, you can’t say it’s really positive. The sample is extended to 4 years (`T天=976`), `SE ≈ sqrt(244.5/976) ≈ 0.50`, and the interval is narrowed to `[0.02, 1.98]`, which is just significant enough. 10 years (`T天=2440`)`SE ≈ 0.32`, with an interval of about `[0.38, 1.62]`. If the real Sharpe is only 0.5, the 1-year interval is about `[−1.46, 2.46]`, and it would take about 15 years to eliminate 0 - this is the mathematical reason for "don't use one-year Sharpe ranking for personal quantification".

**Conditions for establishment.** Daily returns are independent, identically distributed, with limited variance, no strategy change, and no parameter adjustment. If any of these are not true, the real uncertainty is greater than the formula: fat tails allow extreme days to dominate estimates, fluctuation aggregation reduces effective samples, autocorrelation makes `T天` falsely high, and strategy and parameter search directly introduce selection bias. Therefore, the above formula is the most optimistic lower bound, not the precise confidence interval.

**Does not apply when.** Do not use this formula to "issue a certificate" to Sharp when the sample is less than 2 to 3 years old, the parameters of the strategy are changed midway, the returns have strong autocorrelation, or you have already selected the champion from N candidates. In this case, block bootstrap, Deflated Sharpe (m3.5) should be used instead, or the rolling window distribution should be reported directly instead of a point estimate.

**Meaning for reference project.** The "best full-scale Sharpe 0.63" of the project cannot be regarded as the true ability: if there is only one year of sample, the standard error of 0.63 is about 1.0; even if calculated based on 3 years, `SE ≈ sqrt(244.2/732) ≈ 0.58`, the 95% interval still spans 0. At most, it shows that "this batch of strategies is not obviously positive", which is consistent with the conclusion that 262 candidates 0 cross the line. So the project writes "sample length, cost, PBO, Deflated Sharpe" into the gate, rather than taking the one-year Sharpe ranking - this is not conservative, it is the nature of the estimator itself.

<figure>
<svg viewBox="0 0 680 330" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="夏普估计的 95% 置信带随样本年数收窄">
<title>夏普估计的 95% 置信带</title>
<desc>点估计年化夏普为 1.0，阴影为 iid 正态假设下的 95% 置信带；1 年时区间约负 1 到 3，跨过 0；10 年时下界才高于 0。</desc>
<text x="80" y="24" font-size="12" fill="var(--fg)">年化夏普点估计 = 1.0</text>
<text x="330" y="24" font-size="12" fill="var(--fg2)">阴影 = 95% 置信带（iid 正态假设）</text>
<line x1="80" y1="40" x2="80" y2="280" stroke="var(--border)" stroke-width="1.5"/>
<line x1="80" y1="280" x2="630" y2="280" stroke="var(--border)" stroke-width="1.5"/>
<line x1="80" y1="214.5" x2="630" y2="214.5" stroke="var(--fg3)" stroke-width="1.2" stroke-dasharray="4 4"/>
<text x="72" y="218" text-anchor="end" font-size="11" fill="var(--fg3)">0</text>
<text x="72" y="164" text-anchor="end" font-size="11" fill="var(--fg3)">1</text>
<text x="72" y="109" text-anchor="end" font-size="11" fill="var(--fg3)">2</text>
<text x="72" y="55" text-anchor="end" font-size="11" fill="var(--fg3)">3</text>
<text x="26" y="160" text-anchor="middle" font-size="12" fill="var(--fg2)" transform="rotate(-90 26 160)">年化夏普</text>
<path d="M80,53.0 L140,84.3 L200,98.2 L260,106.5 L320,112.1 L380,116.3 L440,119.6 L500,122.2 L560,124.3 L620,126.2 L620,193.8 L560,195.7 L500,197.8 L440,200.4 L380,203.7 L320,207.9 L260,213.5 L200,221.8 L140,235.7 L80,267.0 Z" fill="var(--accent)" opacity=".16"/>
<path d="M80,160 L140,160 L200,160 L260,160 L320,160 L380,160 L440,160 L500,160 L560,160 L620,160" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
<circle cx="80" cy="160" r="4" fill="var(--accent)"/>
<circle cx="620" cy="160" r="4" fill="var(--accent)"/>
<text x="94" y="252" font-size="12" fill="var(--fg)">1 年：区间跨 0</text>
<text x="620" y="112" font-size="12" fill="var(--fg)" text-anchor="end">10 年：区间才不跨 0</text>
<text x="80" y="302" text-anchor="middle" font-size="11" fill="var(--fg3)">1</text>
<text x="200" y="302" text-anchor="middle" font-size="11" fill="var(--fg3)">3</text>
<text x="320" y="302" text-anchor="middle" font-size="11" fill="var(--fg3)">5</text>
<text x="440" y="302" text-anchor="middle" font-size="11" fill="var(--fg3)">7</text>
<text x="620" y="302" text-anchor="middle" font-size="11" fill="var(--fg3)">10</text>
<text x="350" y="322" text-anchor="middle" font-size="12" fill="var(--fg2)">样本年数（日收益，244 天/年）</text>
</svg>
<figcaption>Figure 4.1-1 95% confidence band of Sharpe estimate (point estimate 1.0, iid normality assumption): approximately [−1.0, 3.0] at 1 year, crossing 0; narrowing to [0.4, 1.6] at 10 years. True fat tails, autocorrelation and strategic screening will make the interval wider.</figcaption>
</figure>

### Project confirmation

> **Reference project verification**
> This set of indicator systems and rulers runs through two lines in the reference project: the playbook batch backtest of the research line ranks candidates according to risk adjustment caliber, and the simulation performance report uses the same set of indicators. The Sharp scale (1 acceptable / 1.5 good / 2 very strong / 3+ suspect overfitting first) is the default intuition when reviewing your own results. This ruler has repeatedly played a "cooling" role in the actual project - no matter how beautiful a candidate backtest curve is, three things should be asked first: how long is the sample, whether the cost has been deducted, and how much Sharp is left after correction. The purpose of the indicator system is not to celebrate, but to prevent yourself from being deceived by your own curve.

### Functional verification

**What to verify**: Put the four core indicators on the same table, instead of just focusing on Sharp

**Entrance**: Trading → Simulation performance → Net value and drawdown/sub-strategy attribution; Trading → Portfolio management → Performance comparison

**How ​​to do it**:

1. Open the simulated trading performance and write down the Sharpe, maximum drawdown, annualization and recovery days.
2. To compare portfolio management performance, see Sortino, Calmar and benchmark differences.
3. Classify the four indicators according to "return/risk/retracement/recovery" to determine whether they tell the same story.

**What to look at**: Sharp, Sortino, Calmar, maximum retracement, recovery days; there will be fights between indicators, and the fight is information.

**Boundary**: Short-sample annualized indicators can only be used as observation values; do not use a Sharpe to draw final conclusions on the strategy.

### References

- [ranaroussi/quantstats](https://github.com/ranaroussi/quantstats) — An open source library that generates all-indicator performance reports with one line of code. Indicator definitions can be read as quick lookup tables.
- Lo, A. W. (2002). "The Statistics of Sharpe Ratios." Financial Analysts Journal, 58(4), 36–52 — Sharpe standard errors and confidence intervals, source of this theoretical supplement
- Ilmanen "Expected Returns" (Wiley, 2011) - The realistic magnitude of various risk premiums, setting a benchmark for "what is normal return"
- Project table `factor_scores_daily` — Performance experimental field after scoring sequence and net value are aligned

### Self-test

1. What is the essential difference between Sharpe and Sortino?
<details><summary>View answer</summary>The denominators are different: Sharpe uses full volatility (upward movement counts as risk), Sortino only uses downward movement (falling below the target counts as risk). For the strategy of "rapid rise and slow fall", Sortino will be significantly higher than Sharpe.</details>

2. Why should Sharp 3+ suspect overfitting first rather than celebrate it first?
<details><summary>View answer</summary>The institution's top strategy is only 1.5~2 levels in the long term; personal backtest results of 3+ are more likely to come from too short samples, undeducted costs, look-ahead bias or parameter fitting noise. Press m3.5 to run PBO/Deflated Sharpe calibration first, and then talk about strength after calibration.</details>

3. Why should "recovery days" be tied to the maximum drawdown?
<details><summary>View answer</summary>Drawback depth describes the moment of greatest pain, and recovery days describes how long the pain lasts. -25% But the experience of soaking for two years is completely different from the -30% three-month payback experience; looking only at depth will underestimate the psychological and financial costs of long-term underwater strategies.</details>

4. **Variation Migration**: Change [Strategy Style] to "Slow rise but almost no retracement" - which indicator in the indicator package will rank it first? What could one misjudge it by just looking at Sharp?
<details><summary>View answer</summary>
Judgment basis: Almost no retracement means the maximum retracement is very small, Calmar (`年化收益 / 最大回撤`) will rank it first; Sharp will penalize upward fluctuations that "rise slowly" based on total fluctuations, and will underestimate it as mediocre; Sortino only penalizes downward fluctuations, and if the downward fluctuation is indeed small, it will also give high scores. The judgment standard is to read the four indicators in groups and verify each other - the position where the sorting is reversed is where the style is revealed. The most common mistake: only ranking with one Sharpe number, misjudged the low volatility and slow rise strategy as "nothing". Recommended training: m4.1.
</details>

## 4.2 Annualized pitfall: ±3% caused by a constant

### learning objectives

- Master the correct formulas and applicable prerequisites for annualized returns and fluctuations
- Understand the systemic harm of inconsistent annualized base numbers
- Be wary of the noise amplification of "short-term sample annualization"

### text

**Let’s talk about people first.** For the same income, annualized by 244 days, 250 days, or 252 days, the figure can differ by 3%. 3% doesn’t sound like much, but the real difference between candidates is often only 1 to 2 points – the base numbers are not uniform, and the rankings are overturned. This chapter talks about this most inconspicuous pitfall.

There are two annualization formulas: income is annualized according to `(1 + R_total)^(244/T) − 1` compound interest; fluctuations are annualized according to `σ_daily × sqrt(244)` (under the assumption that daily income is approximately independent and identically distributed). Symbol: `R_total` is the cumulative return in the interval (end net value / beginning net value − 1), `T` is the number of trading days in the range, `σ_daily` is the standard deviation of daily returns, `244` is the average annual number of trading days for A shares. There is a number hidden in both formulas:**annualized base**.

The harm of inconsistent base numbers is systemic: for the same net worth, annualized according to three bases: 244, 252, and 250, the historical figures differ by ±3%. 3% may not sound big, but the norm in quantitative research is that the real difference between candidates is only 1 to 2 points - the base is not uniform, your ranking order is directly flipped, and cross-module and cross-time comparisons lose all comparability. Even more troubling is that it is extremely difficult to detect: each individual report is "correct" and only contradictory when put together.

The engineering revision is not to "remember everyone to use 244", but to prevent other numbers from being written elsewhere: the base converges to the unique definition of the constant layer, and writing literals is prohibited in business code. This is a general solution to caliber bugs - isomorphic to the weighted caliber and unit caliber of m3.3.

The second pitfall is**short-term sample annualized**: earning 10% in three months, the annualized is about (1.1)^4 − 1 ≈ 46%. This is not "earning 46% a year", but a period of noise amplified by the square level of compound interest. The reliability of annualized figures decays with the length of the sample, and annualized figures for samples less than one year can only be used as a reference.

Vernacular intuition: annualization is "translation", translating the returns of different lengths into the same language for comparison. The translation exchange rate is wrong (the base number is wrong), and all the translation results are wrong together - and the mistakes are so neat that it cannot be seen in a single report.

### Project confirmation

> **Reference project verification**
> The project once mixed three annualized bases of 244/252/250, with a difference of ±3% in historical figures; now it has unified the CML constant 244 and banned writing local literals in business code. The value of this case is that it is not a mathematical error but an engineering error: everyone is right when looking at their own statements, but when put together they contradict each other. The common feature of caliber bugs (annualized base, weighted caliber, unit caliber - see m3.3) is "local correctness, global distortion". The revision method is to converge to the unique definition point and prohibit loose writing - the agreement that relies on consciousness rather than mechanism will eventually be destroyed by a rush to work.

### Functional verification

**What to verify**: Check which annualized base is used on the page to avoid mixing 244/250/252 calibers

**Entrance**: Trading → Simulation performance → Caliber and assumptions; Portfolio management → Performance comparison; Factor workbench → Factor backtesting

**How ​​to do it**:

1. Open the "Caliber and Assumptions" of the simulated performance and look at the annualized base and sample days.
2. Go to portfolio management and factor backtesting and look at their annualized instructions respectively.
3. Calculate the same period of income at 244/250/252 and note the difference; do not annualize short samples.

**What to look at**: Annualized base, sample days, and caliber description; the difference usually comes from the base and sample length, not a change in strategy.

**Boundary**: The annualized calibers between pages may be different; unify them before comparing, otherwise you are comparing numbers rather than strategies.

### References

- [ranaroussi/quantstats](https://github.com/ranaroussi/quantstats) — See how mature libraries manage annualized parameters centrally instead of using loose literals
- López de Prado "Advances in Financial Machine Learning" (Wiley, 2018) — Chapter 14 "Backtest Statistics" discusses annualization and backtest statistical calibers
- Project Constant Layer CML—Unique definition point for annualized base 244

### Self-test

1. What are the formulas and premise for the annualization of daily frequency fluctuations?
<details><summary>View answer</summary>Annualized fluctuation = daily fluctuation × sqrt (base), provided that daily returns are approximately independently and identically distributed. When there is significant autocorrelation in returns, this formula will underestimate or overestimate the annualized fluctuation, and autocorrelation correction needs to be done first.</details>

2. Why are the harms of inconsistent base numbers "systemic"?
<details><summary>View answer</summary>It's not a random error, it's a fixed offset with direction: the same strategy annualized in different bases gives a difference of ±3%. When the real difference between candidates is only 1~2 points, the ranking order is flipped by the base difference, and it is completely invisible in a single report.</details>

3. Why can’t the three-month sample annualized rate of 46% be regarded as “one-year expected return”?
<details><summary>View answer</summary>Short-sample annualization amplifies noise by (1+R)^(244/T) compound interest, and the estimated variance is extremely large; the confidence interval of the point estimate is extremely wide. The reliability of annualized numbers decays with the sample length. Short sample annualized numbers can only be used as a reference and not as an expectation.</details>

4. **Variation Migration**: Change the [Comparison Object] to another performance report that is annualized on 252 trading days. Can Sharp compare the two sides directly? How should you judge?
<details><summary>View answer</summary>
Basis for judgment: There is a base hidden in the annualization formula - Sharpe multiplier `sqrt(基数)`, income compounded to the power of `(base/T)`, and the side-by-side annualization of 244 and 252 is the source of the text "The same net worth difference ±3%". The real difference between candidates is often only 1 to 2 points, the cardinality is not uniform enough to reverse the sorting, and each report is correct when viewed individually, but only contradictory when put together. Judgment criteria: Unify the base before comparing reports across reports (converge to a unique definition point, prohibit local literals), and comparison conclusions with inconsistent calibers will not be counted. The most common mistake: Thinking that "each is internally consistent" can be compared with each other - caliber deviations are bad in that they are locally correct and globally distorted. Recommended training: m4.2.
</details>

## 4.3 Attribution analysis: Where does the revenue come from?

### learning objectives

- Understand the questions answered by attribution: Sharp says "how much you earn", while attribution says "why you earn it"
- Master the Allocation/Stock Picking Breakdown of Brinson Attribution
- Regression framework for mastering style attribution: α is the residual that cannot be explained by style
- Know the division of labor and use of the project style_attribution three perspectives

### text

**Let’s talk about people first.** Your portfolio made 15%. How much of it was due to betting on the right sector, how much of it was due to picking the right stocks, and how much of it was just a general rise in the market? This chapter is about attribution: breaking down revenue into explainable sources rather than just looking at a total.

Brinson attributed excess returns for "portfolio vs. benchmark", split in half:

- **Allocation effect**: Your weight w_i in a certain sector deviates from the benchmark weight w_b_i, multiplied by the sector's benchmark return `Σ (w_i − w_b_i) × R_b_i` - this is the money for "betting in the right direction".
- **Stock Selection Effect**: Under the same weight, the stocks you choose outperform the sector benchmark by `Σ w_i × (r_i − R_b_i)` - this is "better-selected" money.

Symbol: `w_i` is the weight of the portfolio in sector i, `w_b_i` is the weight of the benchmark in sector i, `R_b_i` is the benchmark return of sector i, `r_i` is the actual return of the portfolio’s position in sector i, `Σ` represents the sum of all sectors. The sum of the two items = the total excess return of the portfolio relative to the benchmark; the allocation item looks at "whether the sector is biased", and the stock selection item looks at "whether the selection within the sector is good or not". Calculation example: benchmark 50/50, portfolio 70/30, benchmark return of the two sectors is 5%/8%, stock selection return in the portfolio is 6%/7% - allocation item = 0.2×5% + (−0.2)×8% = −0.6%, stock selection option = 0.7×1% + 0.3×1% = +0.4%, totaling −0.2%.

Style attribution is another way: regression with a set of style factor returns:

```
r_p = α + β1×momentum + β2×market cap + β3×volatility + … + ε
```

`r_p` is the excess return of the portfolio in each period, `动量`, `市值`, and `波动` are the returns of each style factor in each period, `β1`, `β2`, and `β3` are the portfolio’s exposure to each style, `α` is the intercept, and `ε` is the residual. The regression intercept α is the part that cannot be explained by style - this is the counterpart of m2 on the evaluation side: "I personally dig the α factor": α is significant and the exposure is controllable, which is the real skill; α is not significant but β is beautiful, which means you just added leverage to a certain style, and the income fluctuates with that style.

Vernacular intuition: Performance without attribution is like a physical examination that only reports weight - good numbers do not mean health. Attribution divides the income into three piles of "luck/style/real ability". Only the third pile is sustainable, replicable, and worth adding to the position.

Why it matters: Strategies with Sharpe 1.5 and significant α can be amplified; strategies with Sharpe 1.5 but all come from a certain bet or a single style exposure, and the original shape will be revealed when the style reverses. Attribution determines whether you dare to add money or not, not just whether the report looks good or not.

### Project confirmation

> **Reference project verification**
> The project has been implemented from the three perspectives of style_attribution, which disassembles and evaluates the portfolio returns along the style dimension, and serves as a bridge between the pms portfolio layer and the research layer: the research line answers "Does this signal have α?" (IC and hierarchical backtesting of m2), and the attribution layer answers "How much of the returns of the real portfolio are really α?" The division of labor between the two layers corresponds to the two formulas in this section - stratification looks at the explanatory power of factors on the cross-section, and attribution looks at the exposure of a single net value to the style surface. After the caliber was opened up, "the strategy ranked high" could be translated into "how much weight should be given in the combination" for the first time.

### Functional verification

**What to verify**: Split the income into three parts: strategy, allocation and benchmark

**Entrance**: Trading → Simulation performance → Strategies attribution; Portfolio management → Performance comparison; AI team → AI attribution division

**How ​​to do it**:

1. Turn on strategy-specific attribution to see the number of closed positions, winning rate, and realized profit and loss for each strategy.
2. Go to Portfolio Management Performance Comparison to see the difference between the portfolio and the benchmark.
3. Open AI Attribution and look at its explanation of the source of revenue; separate "what is explained by beta" and "what is left by alpha".

**What to look at**: Strategies profit and loss, winning rate, benchmark difference, attribution explanation; attribution is the source of separation, not a reason for the income.

**Boundary**: Attribution depends on caliber and classification; if the classification changes, the conclusion will also change. Recording caliber is more important than remembering the conclusion.

### References

- Brinson, Hood, Beebower "Determinants of Portfolio Performance", Financial Analysts Journal, 1986 — The original text of Brinson's attribution
- Ilmanen "Expected Returns" (Wiley, 2011) — a systematic discussion of style premium and its persistence
- [ranaroussi/quantstats](https://github.com/ranaroussi/quantstats) — Performance report base that can be spliced ​​with self-written attribution layers

### Self-test

1. What do "allocation effect" and "stock selection effect" measure respectively in Brinson attribution?
<details><summary>View answer</summary>Allocation effect: deviation of the weight relative to the benchmark × sector benchmark return (excess of betting in the right direction); stock selection effect: excess of your positions in the sector relative to the sector benchmark (excess of better selection).</details>

2. Why does the α of style attribution look at the t value and not just the size?
<details><summary>View answer</summary>α is the mean of the regression residuals, which is naturally subject to sampling error; when the sample is short and the noise is large, a positive α can easily be luck. A t-value (approximately equal to α divided by the standard error) of more than 2 indicates that α is significantly nonzero—the same origin as the hypothesis test of m1.</details>

3. A strategy has a Sharpe of 1.5 but momentum β=0.9 and α is not significant. How should we understand it?
<details><summary>View answer</summary>It is essentially a leveraged momentum style exposure, not an independent α. Income rises and falls with the momentum factor, and retraces when the style reverses; in terms of evaluation, it cannot be treated as "real ability" and can only be valued based on style exposure.</details>

4. **Variation migration**: Change the [test object] to "the rolling estimate of α is large in the first half and approaches 0 in the second half" - can this α still be used as an ability? How should you judge?
<details><summary>View answer</summary>
Judgment basis: The caliber of the text is that one-time large α and continuous small α have completely different meanings - the former is likely to be luck, and the latter is like ability; rolling α decays to 0, indicating that the source of income has disappeared, and using the full sample α to evaluate the current situation will be systematically overestimated. Judgment criteria: Look at the stability of the rolling α sequence rather than the full sample point estimate, and the t value (> 2 threshold) must also be recalculated in the rolling segment. The most common mistake: taking the one-time α + t value of the full-sample regression and drawing the conclusion of “real ability” to cover up the decline in ability. Recommended training: m4.3.
</details>

## 4.4 Tail risk: three approaches to VaR and CVaR

### learning objectives

- Understand the definition of VaR and three estimation methods: parametric method, historical method, and EWMA method
- Understand why parametric methods systematically underestimate risk under fat tails (echoing m1.2)
- Understand the relationship between CVaR and VaR and their respective applications
- Understand the engineering meaning of "wired=False": caliber is implemented first, wiring is an independent decision

### text

**Let’s talk about people first.** Some people say "95% of the days are at best 3%", but what about the remaining 5%? This chapter talks about tail risk: one line can only tell you where the threshold is, and the other line tells you how much you will lose on average after crossing the threshold; each of the three estimation methods has its own blind spots.

**VaR (Value at Risk)**: The level beyond which losses will not be exceeded during a given holding period at a confidence level p (e.g. 95%). Three estimation methods:

1. **Parametric method**: Assume normal distribution, `VaR_p = μ − z_p × σ`. `μ` is the mean daily return, `σ` is the daily volatility, and `z_p` is the quantile of the standard normal distribution at confidence level p (95% uses 1.65 and 99% uses 2.33). VaR is customarily reported as negative profit or loss amount: `μ=0`, `σ=2%`, 95% of the day VaR = `0 − 1.65×2% = −3.3%`, which means "about 95% of the trading days have a loss of no more than 3.3%". The advantage is that the formula is one line; the fatal injury is the fat tail of financial returns - m1.2 has already given 10σ level events (1987 US stocks, A shares 2015), the parametric method is useless in these days,**systematic underestimation of tail risks**.
2. **Historical method**: Directly take the historical return quantile (such as the worst 5% quantile) without assuming distribution. Be honest, but completely bound to the sample - it doesn't know the tail that doesn't appear in the sample.
3. **EWMA method**: Exponentially Weighted Moving Average makes exponentially weighted updates to volatility, `σ²_t = λ·σ²_{t−1} + (1−λ)·r²_{t−1}`. `σ²_t` is today's variance estimate, `σ²_{t−1}` is yesterday's, `r²_{t−1}` is the square of yesterday's return, `λ` is the attenuation coefficient; the classic parameter λ=0.94 (RiskMetrics caliber), corresponding to a half-life of about 11 trading days - the more recent returns have a greater weight, VaR adapts to the market state: tightening in calm periods, rising in turbulent periods, the ratio is constant σ Closer to reality.

**CVaR (Conditional VaR / Expected Loss)**: `CVaR_p = E[r | r ≤ VaR_p]`——`E[· | ·]` is the conditional expectation, that is, "the average loss on those days when the loss exceeds VaR". Calculation example: 95% VaR = −3.3%, the average return of the worst 5% days is −5%, then CVaR = −5%. Compared with VaR, it answers one more layer of "how much pain does it hurt on average when something really happens" and satisfies subadditivity (the paradox of "merger risk is greater" will not occur under a decentralized framework), making it a theoretically more coherent risk measurement.

Vernacular intuition: VaR is "the weather forecast says it won't go over 30 degrees" and CVaR is "average 35 degrees on days over 30 degrees". Personal accounts die from the tail rather than the average - there must be a line in the evaluation system dedicated to describing the tail.

Why it matters: Sharp and retracement are both based on "average", and the tail is the invisible dimension of the average. The underestimation of the parametric method under fat tail is not an accuracy problem but a directional error - what you think happens once in a century is actually once in ten years.

### Project confirmation

> **Reference project verification**
> The project has been implemented in the report caliber EWMA VaR (λ=0.94), and the current status is wired=False - the measurement caliber has been implemented and the data has been output, but it has not yet been wired into the mandatory process of the main link (such as the risk control gate). This is an engineering posture worth learning: first get the measurement caliber right, hang it on the report and observe it for a period of time, and then decide whether to connect or not after confirming that the caliber is stable; directly connect the new risk measurement to the risk control gate. Once there is a bug in the caliber, it will accidentally damage the transaction (m6.5 Three Gates of Risk Control will talk about the seriousness of the gate). "Reporting first, wiring later" is the safe path to go online for risk-related functions.

<figure><svg viewBox="0 0 640 320" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
  <text x="16" y="22" font-size="13" font-weight="bold" fill="var(--fg)">净值曲线</text>
  <path d="M40 120 L90 102 L140 80 L190 62 L240 54 L290 96 L330 132 L380 74 L410 52 L470 42 L600 30" fill="none" stroke="var(--accent)" stroke-width="2"/>
  <circle cx="240" cy="54" r="4" fill="var(--accent)"/>
  <circle cx="330" cy="132" r="4" fill="var(--accent)"/>
  <circle cx="410" cy="52" r="4" fill="var(--ok)"/>
  <text x="240" y="42" font-size="12" text-anchor="middle" fill="var(--fg2)">前高（回撤起点）</text>
  <text x="410" y="40" font-size="12" text-anchor="middle" fill="var(--ok)">收复前高</text>
  <line x1="240" y1="62" x2="240" y2="198" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <line x1="330" y1="140" x2="330" y2="186" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <line x1="330" y1="206" x2="330" y2="266" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <line x1="410" y1="60" x2="410" y2="198" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <text x="16" y="182" font-size="13" font-weight="bold" fill="var(--fg)">回撤（水下区域）</text>
  <line x1="30" y1="210" x2="610" y2="210" stroke="var(--border)" stroke-width="1.5"/>
  <text x="616" y="214" font-size="12" fill="var(--fg2)">0</text>
  <path d="M240 210 L330 272 L410 210 Z" fill="var(--accent)" fill-opacity="0.25"/>
  <path d="M240 210 L330 272 L410 210" fill="none" stroke="var(--accent)" stroke-width="2"/>
  <circle cx="330" cy="272" r="4" fill="var(--accent)"/>
  <text x="330" y="292" font-size="12" text-anchor="middle" fill="var(--fg)">最大回撤深度 -30%</text>
  <line x1="246" y1="202" x2="404" y2="202" stroke="var(--fg2)" stroke-width="1.5"/>
  <polygon points="240,202 248,198 248,206" fill="var(--fg2)"/>
  <polygon points="410,202 402,198 402,206" fill="var(--fg2)"/>
  <text x="325" y="198" font-size="12" text-anchor="middle" fill="var(--fg)">恢复天数 ≈ 3 个月</text>
  <text x="610" y="306" font-size="12" text-anchor="end" fill="var(--fg2)">时间 →</text>
</svg><figcaption>图 4.4-1 回撤水下图：上为净值曲线、下为回撤填充区。最大回撤深度（-30%）度量最疼时刻，恢复天数（收复前高约 3 个月）度量疼痛持续多久——两者必须成组读</figcaption></figure>

### Functional verification

**What to verify**: Watch the tail with Max Drawdown, Stop Loss and QVIX, don’t pretend the page has VaR

**Entrance**: Trading → Risk Control Center → Dashboard (Risk Control Overview/Circuit Stop Loss/QVIX Wave Index); Simulated Trading Performance → Maximum Drawdown

**How ​​to do it**:

1. Open the risk control center and look at the risk control overview, circuit breaker and stop loss, and QVIX index in order.
2. Return to the simulated trading performance and find the maximum retracement and retracement recovery time.
3. Separate "what VaR is" from "what can be seen on the page": the page does not have independent VaR, but retracement, stop loss and volatility all describe the tail.

**What to look for**: Max Drawdown, Stop Loss Trigger, QVIX, Position Factor; don’t fake a VaR reading.

**Boundary**: VaR/CVaR is a mathematical language, not every system will create separate pages; understanding indicators is more important than finding buttons.

### References

- [ranaroussi/quantstats](https://github.com/ranaroussi/quantstats) — The performance report contains tail and retracement indicators, which can be compared with the self-examination standards
- Ilmanen, "Expected Returns" (Wiley, 2011) — tails and extreme risks are discussed throughout the book
- Rockafellar & Uryasev "Optimization of Conditional Value-at-Risk", Journal of Risk, 2000 — the founding paper of CVaR
- Project report caliber EWMA VaR (λ=0.94) - project implementation site of the formula in this section

### Self-test

1. What is the fatal flaw of the parametric method VaR?
<details><summary>View answer</summary>The normal assumption systematically underestimates the tails under fat tails: extreme losses in the true distribution are far more frequent and deep than z_p×σ (events of magnitude 10σ are nearly impossible under normality and are seen in real markets within a decade). What is underestimated is the direction - the risk is systematically said to be small.</details>

2. What is the improvement of the EWMA method over constant fluctuation VaR?
<details><summary>View answer</summary>Using the index weighting of λ=0.94 makes recent returns more weighted, and the volatility estimate adapts to the market state: VaR tightens during calm periods and rises during turbulent periods, which is closer to the reality that "the fluctuation of risk itself is also volatile" than constant σ.</details>

3. What does it mean for CVaR to be "more coherent" than VaR?
<details><summary>View answer</summary>Subadditivity: the CVaR of the portfolio does not exceed the sum of the CVaRs of each part, and the risk return of diversification is correctly reflected under the CVaR framework; VaR does not satisfy subadditivity, and the counter-intuitive conclusion that "the combined VaR is greater" will appear on some combinations, and VaR does not answer how deep the average loss in the tail is.</details>

4. **Variation Migration**: Change the [Confidence Level] from 95% to 99% and recalculate the three VaRs of the same sequence: Will the gap between the parametric method and the historical method become larger or smaller? Which caliber is more credible?
<details><summary>View answer</summary>
Basis for judgment: The outer quantile under the fat tail deviates more from the normal assumption - the normal assumption still uses `μ − z×σ` to give the 99% quantile, and the extreme tail of the real return is the 10σ level event cluster (m1.2), so the systematic underestimation of the parametric method at 99% is more serious than that at 95%, and the gap between the two methods becomes larger. Judgment criteria: The tail risk report is based on the historical method/EWMA and is supplemented by CVaR to look at the average loss in the tail. The parametric method is only used as a quick calculation for one line. The most common mistake: assuming that "the parametric method is OK" when the two methods are close at 95% - as the confidence level increases, the defects are magnified. Recommended training back to: m4.4 (fat tail review back to m1.2).
</details>

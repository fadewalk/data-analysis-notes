# Module 5 — Portfolio and Position Sizing

> The mathematics of diversification, position sizing as multiplication, volatility targeting, and code-level guards.

---

LLMS index: [llms.txt](/en/llms.txt)

---

> **English edition.** This is a full English translation of the Chinese chapter. Formulas, code, links and figures are unchanged; the Chinese original remains authoritative.

> **Pre-reading background (zero basics)**: This chapter will use "combination, correlation, and position". If you are not familiar with it yet, please read Section 09 of [Starting from Zero](/en/docs/zero/) first. This chapter first answers a question: Why does buying many stocks not mean diversification?**

The first four modules all answer "Is the strategy feasible?"; this module answers "How many positions should be given and how to place them so that a good strategy will not be ruined by bad positions." Position management does not generate Alpha, but it determines whether Alpha can survive until the end of the year. Four main lines: the mathematics of diversification (5.1), the multiplication of positions and advantages (5.2), handing over positions to volatility (5.3), and turning it all into code gates (5.4). Core position: Positioning is the link that is most likely to "feel good but actually lose control", so it must be mathematicalized and then engineered.

## 5.1 MPT and decentralization

### learning objectives

- Understand the mathematical origin of "diversification reduces portfolio variance" in the mean-variance framework
- Master the strict inequality behind the sentence "Relevance is the only free lunch"
- Understand the problem of the instability of the correlation matrix in a crisis, and know that you cannot take the correlation calculated last year and use it directly for one year
- Able to conduct a rolling correlation experiment on the synchronized daily data of the reference project

### text

**Let’s talk about people first.** You buy ten stocks, thinking they are diversified; if they are all in the same industry, rising and falling at the same time, you actually only bought one risk. This chapter talks about combinations and correlation: why "not falling together" is called diversification.

In 1952, Markowitz transformed "portfolio" from a list of positions into an optimization problem in "Portfolio Selection" - this is the starting point of Modern Portfolio Theory (MPT): given the expected return μ of each asset and the covariance matrix Σ, find the weight vector w to maximize the return under the variance constraint (or minimize the variance under the return constraint). The two-asset version is best remembered:

```text
σ_p² = w₁²σ₁² + w₂²σ₂² + 2·w₁·w₂·ρ·σ₁σ₂
```

Symbol: `σ_p²` is the portfolio variance, `w₁`, `w₂` are the weights of the two assets (usually the sum is 1), `σ₁`, `σ₂` are their respective volatility, `ρ` is the correlation coefficient between the two (−1 to 1). Calculation example: Each pair is matched with 50%, volatility is 10% and 20%, ρ=0.3, then `σ_p² = 0.25×0.01 + 0.25×0.04 + 2×0.25×0.3×0.02 = 0.0155`, the square root gives a combined fluctuation of ≈ 12.5% ​​- lower than the simple average of the two volatility rates of 15%.

Vernacular intuition: The benefits of diversification do not come from "buying a lot of stocks", but from "buying a lot of stocks without them falling together". Subtract the portfolio variance from the “weighted average of the variances” (w₁σ₁² + w₂σ₂²), and the difference is the diversification bonus:

```
w₁σ₁² + w₂σ₂² − σ_p² = w₁w₂(σ₁−σ₂)² + 2·w₁w₂·(1−ρ)·σ₁σ₂
```

The left side is the "weighted average of variance − portfolio variance", which is the risk saved by diversification; the two items on the right are**volatility mixed bonus** (`w₁w₂(σ₁−σ₂)²`, only related to the difference between two volatility rates) and**correlation bonus** (`2·w₁w₂·(1−ρ)·σ₁σ₂`, the smaller ρ is, the larger it is, and returns to zero when ρ=1). The second item is a strict version of "correlation is the only free lunch": expected returns come at a cost, and risk reduction usually requires sacrificing returns. Only the fact that "two things do not move completely in sync" reduces risk at no cost. The first term is just the arithmetic result of "not fully betting on the high-volatility one" and has nothing to do with correlation.

Following the above example: weighted average variance = `0.5×0.01 + 0.5×0.04 = 0.025`, portfolio variance 0.0155, total dividend 0.0095; among which correlation dividend `2×0.25×0.7×0.02 = 0.007`, volatility mixed dividend `0.25×(0.1−0.2)² = 0.0025`, the sum of the two items is exactly 0.0095. Both terms are non-negative, so as long as the weight is positive, the portfolio variance will not exceed the weighted average of the variance; only when "the two volatility rates are equal and completely positively correlated" are both zero at the same time, then "buying ten tickets that fluctuate simultaneously is equivalent to buying one".

When there are N assets, it is written in matrix form `σ_p² = wᵀΣw`: `w` is the column vector of the weight of each asset, `wᵀ` is its transpose (sideways), and `Σ` is the covariance matrix (the diagonal is the variance of each asset, and the off-diagonal is the pairwise covariance). When equally weighted, with the same volatility σ̄, and the average correlation coefficient ρ̄, it can be written as `σ_p² = σ̄²/N + (1 − 1/N)·ρ̄·σ̄²`: `N` is the number of assets, `σ̄` is the average volatility, and `ρ̄` is the pairwise average correlation coefficient. The first term `σ̄²/N` is the diagonal term (respective variance) reduced by 1/N, and the second term `(1−1/N)·ρ̄·σ̄²` is the contribution of the off-diagonal term (covariance), which stops at the average covariance level - this is the reason why "when positions are dispersed enough, the portfolio fluctuation approaches the average market volatility": No matter how large N is, the first term approaches 0 and the second term approaches `ρ̄·σ̄²`, the unique risks of individual stocks can be broken up, but the systemic risks that rise and fall together cannot be eliminated.

Why it’s important: A heavy position on a single ticket means that you bet on the sum of the four levels of risk of "stock selection + industry + style + market" at the same time. If any one level goes bad, you will be fully covered. Diversification is one of the few things that is "mathematically guaranteed" for individual investors.

But MPT has a weakness: it assumes that Σ is stable, while in reality the correlation is time-varying. Assets that appear to be complementary in a bull market will quickly approach 1 in a sharp decline (the so-called correlation goes to one in crises) - diversification is weakest when you need it most. There are three engineering responses: rolling window estimation instead of full sample estimation; shrinkage estimation (such as Ledoit-Wolf shrinkage) to pull the sample covariance toward the structured target (diagonal matrix, constant correlation matrix), sacrificing a bit of fitting in exchange for stable estimation; and segmented estimation according to market status (regime). Remember the conclusion:**For a portfolio optimized using historical Σ, the actual risk in a crisis is almost always higher than the backtest value**, so leave a margin for the risk budget.

### Project confirmation

> **Reference project verification**
> In the module division of the reference project, the factor/research layer (rs/pred/ins) answers "what to buy", and the combination layer (pms) answers "how much to buy and in what structure". The current most substantial implementation point at the portfolio level is the three-trend experiment on the ETF low-correlation basket (see 5.3), which is essentially the last rehearsal before moving the "diversification dividend" from the textbook to the actual market. Another available diagnostic surface is the correlation between factors: first check the pairwise correlation of each factor score in `factor_scores_daily`, and then perform orthogonalization - the highly correlated factor family will not contribute much increment at the combination level. This diagnosis is done before digging for new factors, which is much more economical than screening after digging.

<figure><svg viewBox="0 0 640 330" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
  <line x1="50" y1="280" x2="600" y2="280" stroke="var(--border)" stroke-width="1.5"/>
  <polygon points="600,280 592,276 592,284" fill="var(--border)"/>
  <line x1="50" y1="280" x2="50" y2="42" stroke="var(--border)" stroke-width="1.5"/>
  <polygon points="50,42 46,50 54,50" fill="var(--border)"/>
  <text x="62" y="38" font-size="13" fill="var(--fg)">预期收益</text>
  <text x="350" y="308" font-size="13" fill="var(--fg)">风险（波动 σ）</text>
  <text x="60" y="120" font-size="12" fill="var(--ok)">ρ&lt;1 → 曲线向左弯出免费午餐</text>
  <line x1="340" y1="218" x2="560" y2="88" stroke="var(--fg2)" stroke-width="1.5" stroke-dasharray="5 5"/>
  <path d="M560 88 C470 64 350 84 285 136 C258 158 268 194 340 218" fill="none" stroke="var(--accent)" stroke-width="2"/>
  <circle cx="340" cy="218" r="4" fill="var(--fg2)"/>
  <circle cx="560" cy="88" r="4" fill="var(--fg2)"/>
  <circle cx="285" cy="136" r="4" fill="var(--accent)"/>
  <circle cx="458" cy="78" r="4" fill="var(--ok)"/>
  <text x="420" y="52" font-size="12" font-weight="bold" text-anchor="middle" fill="var(--ok)">组合 P</text>
  <text x="410" y="68" font-size="12" text-anchor="middle" fill="var(--ok)">比 B 风险更低、收益更高</text>
  <text x="550" y="64" font-size="12" text-anchor="middle" fill="var(--accent)">有效前沿</text>
  <text x="270" y="132" font-size="12" text-anchor="end" fill="var(--accent)">最小方差组合</text>
  <text x="280" y="230" font-size="12" text-anchor="middle" fill="var(--fg2)">无效前沿</text>
  <text x="350" y="232" font-size="12" fill="var(--fg2)">单资产 A</text>
  <text x="570" y="92" font-size="12" fill="var(--fg2)">单资产 B</text>
  <text x="490" y="202" font-size="12" text-anchor="middle" fill="var(--fg2)">ρ = 1：相关性红利归零</text>
</svg><figcaption>图 5.1-1 有效前沿示意：ρ&lt;1 时组合曲线向左弯出"免费午餐"——组合 P 风险低于单资产 B 而收益更高；ρ=1 时组合退化为 A、B 连线，相关性红利归零</figcaption></figure>

### Functional verification

**What to verify**: Look at portfolio fluctuations and correlations to determine whether diversification is really working.

**Entrance**: Trading → Portfolio Management → Performance Comparison; Investment Research → Factor Workbench → Factor Verification (Correlation Diagnosis)

**How ​​to do it**:

1. Open the portfolio management performance comparison to see the differences in portfolio volatility, maximum drawdown, and equal weight/benchmark.
2. Go to the correlation diagnosis of factor verification to see the correlation between positions or factors.
3. If the correlation jumps to 1 during a sharp decline, diversification is discounted; record this period.

**What to look for**: Portfolio volatility, retracement, correlation; diversification is not about buying more, but low correlation.

**Boundary**: Correlation is time-varying; using last year's correlation to directly predict this year is a typical mistake mentioned in the text.

### References

- [Markowitz, H. (1952). "Portfolio Selection." Journal of Finance 7(1)](https://www.jstor.org/stable/2975974) — The original paper on the mean-variance framework, explaining the free lunch in two pages.
- "Active Portfolio Management" (Grinold & Kahn, 2000) - the industry standard textbook on active portfolio management, the basic rule IR = IC × √BR.
- Expected Returns (Ilmanen, 2011) — There is extensive cross-asset empirical evidence on correlation robustness and diversification failures.

### Self-test

1. Why is relevance the only free lunch?
2. Does decentralization still make sense when ρ = 1?
3. How do correlations change in crises? What does this mean for combinations optimized with historical Σ?
4. What is the Ledoit-Wolf shrinkage estimate doing? Why not use naked sample covariance in small samples?

<details><summary>View answer</summary>

1. There is a price to pay for expected returns, and risk reduction usually involves sacrificing returns; only diversification has no cost: as long as the weight is positive, the portfolio variance will not exceed the weighted average of the variance, and will be strictly lower except for "the two volatilities are equal and completely positively correlated."
2. The correlation dividend is gone: σ_p is equal to the weighted average of the two volatilities, and the portfolio is just a scaling of the same source of risk. But the portfolio variance can still be lower than the weighted average of variances - the difference is `w₁w₂(σ₁−σ₂)²`, just looking at the volatility difference: 10% and 30% volatility assets are equally weighted, the portfolio volatility is 20%, the variance is 0.04, and the weighted average of variances is 0.05. It is a common clerical error to write "volatility is equal to the weighted average" instead of "variance is also equal to the weighted average"; only when the volatility of two stocks is also equal, buying ten tickets that fluctuate simultaneously is strictly equivalent to buying one.
3. Correlation approaches 1 during sharp declines, and diversification fails when it is needed most; therefore, the real crisis drawdown of the historical Σ-optimized portfolio is almost always greater than the backtest, and the risk budget must leave margin.
4. Shrink the sample covariance toward the structured prior (diagonal matrix/constant correlation matrix) to reduce the estimation error; the sample covariance is noisy under small samples, and the optimizer will "use the noise" to produce extreme weights.
</details>

5. **Variation Migration**: Replace [asset structure] with 20 stocks in the same industry with a pairwise correlation of about 0.9 - how much diversification dividend is left? How do you decide whether going from 5 to 20 is worth it?
<details><summary>View answer</summary>
Judgment basis: The dividend is determined by the pairwise correlation - when `0 ≤ ρ < 1`, the portfolio variance is still strictly lower than the weighted average variance, but the closer ρ is to 1, the smaller the dividend is. The 20 stocks with ρ ≈ 0.9 are far inferior to several low-correlated assets. Judgment criteria: When adding positions, only look at the pairwise correlation of incremental assets. Only those with low correlation with existing positions will bring new dividends; continuing to pile up related assets after the positions are sufficiently diversified will have limited improvement in portfolio volatility. The most common mistake: only counting positions without looking at correlations, and taking "20" as "more dispersed". Recommended training: m5.1.
</details>

## 5.2 Kelly’s formula and position discipline

### learning objectives

- Master the binary and continuous forms of Kelly's formula and understand what it maximizes
- Remember the counter-intuitive fact that 2×Kelly’s long-term compound growth is zero
- Understand why only 1/4~1/2 Kelly is used in practice
- Ability to estimate fractional Kelly positions using your own backtested return series

### text

**Let’s talk about people first.** Given a positive opportunity, how much should you bet? An all-in bet may result in zero losses, but an all-in bet may be a waste of opportunity. This chapter talks about the Kelly formula: theoretically, how much to bet on for the fastest long-term growth, and why in practice only 1/4~1/2 of the Kelly position is used.

Kelly's formula answer: Given a positive expectation bet, what proportion should be bet each time to achieve the fastest long-term compound growth. Binary version (win rate p, odds b, win b times, loss 1 times):

```text
f* = (b·p − q) / b, where q = 1 − p
```

`f*` is the optimal betting ratio (proportion of total funds), `p` is the winning rate, `q = 1 − p` is the losing rate, and `b` is the odds (net profit of b times the principal when winning, and loss of 1 times the principal when losing). Calculation example: `p=0.55`, `b=1` (win and loss are doubled each), `f* = (1×0.55 − 0.45)/1 = 0.10`, that is, 10% of the funds are bet each time; if the odds are `b=2`, `f* = (2×0.55 − 0.45)/2 = 0.325`, that is, 32.5% - the advantage remains unchanged and the odds become better, the position should be increased.

When the daily income is nearly continuous, it is more practical to use the continuous version:

```text
f* = μ / σ²
```

`μ` is the average return of the strategy in each period, and `σ²` is the variance of the return. Both must have the same frequency (both daily or annualized). What it maximizes is `E[ln(1 + f·r)]`—logarithmic growth, the expectation of compound growth. This equation is not a slap in the face: take the derivative of `E[ln(1+f·r)]` with respect to f and make it zero, and you can solve for `f* = μ/σ²`. Calculation example: annualized `μ=10%`, annualized `σ=20%` (`σ²=0.04`), `f* = 0.10/0.04 = 2.5` - Theoretically, the bet should be 2.5 times the capital; the Kelly position of the low-volatility strategy is often much greater than 1, and will actually be constrained by the leverage limit and drawdown tolerance.

Vernacular intuition: Position is a multiplier of advantage. When the advantage is positive, a position that is too small will waste the advantage, and a position that is too large will destroy the advantage - the loss is asymmetrical under logarithmic utility (a loss of 50% requires an increase of 100% to recover the capital), and over betting will cause the compound growth to fall instead of rising. The most counter-intuitive fact: under continuous approximation, the growth rate `g(f) = f·μ − f²σ²/2` is a parabola opening downward (`g(f)` is the long-term compound growth rate under the position ratio f, μ, σ² are the same as above), the vertex is at `f* = μ/σ²`, substitute `f = 2f*`: `g(2f*) = 2μ²/σ² − 2μ²/σ² = 0`——**Betting twice Kelly’s strategy has a long-term compound growth rate of zero**, more than 2f* Then the growth is negative, which is equivalent to liquidation sooner or later.

Why only 1/4~1/2 Kelly is used in practice: First, μ and σ² are estimated values, and backtested μ is usually systematically overestimated (overfitting). Going all-in based on estimates is equivalent to going all-in on the estimation error; second, the path of full Kelly fluctuates greatly, and the maximum retracement depth exceeds the psychological endurance of most people - Kelly maximizes long-term growth, but it doesn’t matter whether your hands shake or not; third, the return distribution has a fat tail (m1.2), and extreme losses will destroy the premise of logarithmic approximation. Half Kelly retains approximately 3/4 of the growth rate, with volatility and drawdowns significantly reduced, and this exchange is almost always a good deal for humans.

Why it matters: Sharp describes "output per unit of risk", and the position determines how many units of risk you actually carry. A positive expectation strategy without position discipline has the same long-term outcome as a gambler—it just dies a little slower. In turn, position discipline itself does not create an advantage, it only protects it.

### Project confirmation

> **Reference project verification**
> The reference project does not directly connect Kelly's formula, but uses two of its engineered substitutes. One is the status position band + hard upper limit (see 5.4, the position band exceeding 30% is the deterministic prefix of the code rules): the spirit of Semi-Kelly is to "scale the position according to the superior quality and leave a margin for the estimation error". The status position band replaces the "advantage quality" with the "market status score", and the hard upper limit is the bottom line for the estimation error. The other is the vol targeting of 5.3: scaling the position according to the realized fluctuation, which is exactly the form after f ∝ 1/σ² fixes the molecule. Two clues lead to the same sentence:**Positions are determined by discipline, not by emotions at the time**.

### Functional verification

**What to verify**: Look at the position coefficient and upper limit, and understand the semi-Kelly engineering stand-in

**Entrance**: Trading → Risk Control Center → Dashboard (Position Coefficient); Trading → Simulated Trading → Settings/Day Plan

**How ​​to do it**:

1. Open the risk control center and find the position coefficient and single/total position limit.
2. Go to the simulated trading settings and day plan to see how the target position is cut by the upper limit.
3. Compare the Kelly formula in the text to determine whether the current position is more like full Kelly, half Kelly or quarter Kelly.

**What to look at**: Position coefficient, single limit, total position limit, target position; don't look for the "Kelly input box", it is usually replaced by engineering rules.

**Boundary**: The positions on the page are a compromise between rules and estimation errors, not theoretical optimal; the estimation error of μ is much larger than σ.

### References

- Kelly, J. L. (1956). "A New Interpretation of Information Rate." Bell System Technical Journal 35(4) — The original paper was based on information transmission rate, which was discovered in financial terms by casinos and Wall Street respectively.
- "The Kelly Capital Growth Investment Criterion" (edited by MacLean, Thorp, Ziemba) - A collection of essays on the Kelly Criterion, including the complete debate between full Kelly vs. half Kelly.
- "Quantitative Trading" (Ernest Chan, 2008) - a position and risk framework from an individual trader's perspective, which is more relevant to your scenario than institutional textbooks.

### Self-test

1. Write a continuous version of Kelly's formula. What does it maximize?
2. Why is 2×Kelly’s long-term compound growth zero?
3. Full Kelly What are three practical issues?
4. For a strategy with a Sharpe of 1.5 and an annualized volatility of 20%, is the position limit given by Kelly binding on individuals?

<details><summary>View answer</summary>

1. `f* = μ/σ²`, maximizing E[ln(1 + f·r)], which is the long-term compound growth rate.
2. The growth rate g(f) = fμ − f²σ²/2 opens downward, the vertex is at f*, g(2f*) = 0; if it exceeds 2f*, the growth is negative, and the position will be liquidated sooner or later.
3. μ/σ² is an estimate and μ is systematically overestimated; path fluctuations and retracements are beyond human psychology; fat tails destroy the premise of logarithmic approximation.
4. f* = 20% / (20%)² = 5, far exceeding 1, Kelly does not constitute an actual constraint; for individuals, the real constraint comes from the maximum retracement tolerance and psychological endurance, and in engineering it falls to the position band and hard upper limit (see 5.4).
</details>

5. **Variation migration**: Change the [error source] from "the backtest μ is overestimated" to "the sample happens to fall in the calm period and σ² is underestimated" - will the score Kelly be overestimated or underestimated? How do you fix it?
<details><summary>View answer</summary>
Judgment basis: `f* = μ / σ²`, the denominator σ² is underestimated and directly raises f*; and the shape of `g(f) = fμ − f²σ²/2` is misestimated accordingly. According to the falsely high f*, going all-in may have exceeded the real 2f*, and the compound growth is pushed into the negative zone. The correction method is consistent with the text: the fraction Kelly (1/4~1/2) is the bottom line for estimation errors. For short samples σ̂, it is necessary to change to a longer window or shrink the estimate and re-estimate it before entering the formula. The most common mistakes: only worrying about μ overestimation, defaulting to "accurate calculation" of σ, and ignoring that volatility estimates are also dominated by the sample period. Recommended training: m5.2.
</details>

## 5.3 Volatility targeting (vol targeting)

### learning objectives

- Understand the meaning of the one-step formula "Position = Target Volatility / Achieved Volatility"
- Master the rolling estimates of volatility and the clipping boundaries of positions
- Understand the effect boundary of vol targeting: it stabilizes risks but does not guarantee increased returns
- Ability to replay a volatility-targeted position sequence on ETF/index data

### text

**Let’s talk about people first.** Take less when the market is volatile and take more when the market is less volatile - this is volatility targeting. This chapter explains how to use volatility to adjust positions so that the volatility of the portfolio remains near a target level.

Vol targeting pegs the annualized fluctuation of the portfolio layer at a target value. One line of core formula:

```text
Position = target volatility / realized volatility
```

`目标波动` is the annualized fluctuation that you want the portfolio to maintain in the long term (such as 15%), and `实现波动` is the current estimated annualized fluctuation (such as the past 20 days); both must have the same frequency and the same unit. Calculation example: target 15%, current realization 20%, position = 0.15/0.20 = 0.75, that is 75% position; current realization 10%, theoretical position 1.5, is cut to full position 1 by the upper limit. The realized volatility is estimated by the annualized standard deviation of daily returns in the past N days (N usually ranges from 20 to 60), and the position results are clipped to [0, upper limit](the upper limit is usually 1, that is, a full position). Positions are automatically enlarged when the market is quiet and automatically reduced when the market is manic. There are also two commonly used variants of the portfolio layer: inverse volatility weighting (`wᵢ ∝ 1/σᵢ`, `∝` pronounced as "proportional to", so that each asset contributes approximately equal volatility) and minimum variance portfolio (directly minimizing `wᵀΣw`).

Vernacular intuition: A large part of the fluctuations in your portfolio's income is not "unstable advantages" but "increased overall noise in the market." Vol targeting smoothes out the noise, and the remaining fluctuations are more of the advantage itself. It is especially friendly to compound interest - the fluctuation drag of m1.1 `几何 ≈ 算术 − σ²/2` shows that under the same arithmetic mean, the smaller σ, the higher the long-term terminal value.

Why it matters: Volatility is not neutral to compound returns. Vol targeting is a way for individuals to get this mathematical dividend at the lowest engineering cost - no prediction is required, only measurement: calculate a rolling σ, divide it, and crop it, three lines of code.

The boundary conditions must be made clear: vol targeting improves the robustness of risk-adjusted performance and does not guarantee improved returns. The volatility management portfolio study of Moreira & Muir (2017, JF) shows that in some markets, returns are not lower in low-volatility periods, and reducing positions in low-volatility periods actually increases returns; however, this conclusion does not hold true for some assets. Another pitfall: realized volatility is a lagging indicator. It has not risen on the first day of the sharp drop, and there is no time to reduce the position - vol targeting smoothes the mid-term fluctuations and cannot stop the first jump. Used with the 5.4 hard gate, it is a complete solution.

### Project confirmation

> **Reference project verification**
> The largest real experiment at the portfolio level is the three-trend portfolio experiment: 10/15/200,000 × `etf_momentum` / `ma20_hold` / `turtle_donchian` × 6 ETFs each. The three sets of trend strategies have different capital levels, target baskets, and trigger engines. The design intention is to achieve three things at the same time: low correlation between strategies (the three sets of engines have different holding and trigger logics, and receive a diversification bonus of 5.1), diversification within a single strategy (each with 6 ETFs), and volatility at the portfolio level can be pinned (volume targeting smoothing on the synthetic net value). The value of this experiment is that it compresses the correlation of 5.1, the position discipline of 5.2 and the volatility targeting of this section into the same observable carrier - rather than three reading notes that reference each other.

<figure><svg viewBox="0 0 640 330" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
  <text x="16" y="24" font-size="13" font-weight="bold" fill="var(--fg)">实现波动率 σ̂（20 日滚动，年化）</text>
  <line x1="40" y1="95" x2="600" y2="95" stroke="var(--fg2)" stroke-width="1.5" stroke-dasharray="5 5"/>
  <text x="44" y="88" font-size="12" fill="var(--fg2)">目标波动 15%</text>
  <path d="M40 132 L100 120 L160 72 L200 55 L240 80 L300 118 L360 130 L420 120 L480 95 L540 75 L600 85" fill="none" stroke="var(--accent)" stroke-width="2"/>
  <circle cx="200" cy="55" r="3" fill="var(--accent)"/>
  <circle cx="360" cy="130" r="3" fill="var(--accent)"/>
  <text x="16" y="192" font-size="13" font-weight="bold" fill="var(--fg)">仓位 = 目标波动 / 实现波动（裁剪到 [0, 1]）</text>
  <line x1="40" y1="205" x2="600" y2="205" stroke="var(--ok)" stroke-width="1.5" stroke-dasharray="5 5"/>
  <text x="606" y="209" font-size="12" fill="var(--ok)">1.0</text>
  <text x="496" y="199" font-size="12" text-anchor="end" fill="var(--ok)">上限 1（满仓）</text>
  <path d="M40 205 H140 V247 H220 V226 H300 V205 H500 V228 H600" fill="none" stroke="var(--accent)" stroke-width="2"/>
  <line x1="40" y1="310" x2="600" y2="310" stroke="var(--border)" stroke-width="1.5"/>
  <text x="606" y="314" font-size="12" fill="var(--fg2)">0</text>
  <line x1="200" y1="62" x2="200" y2="240" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <line x1="360" y1="136" x2="360" y2="199" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <text x="200" y="264" font-size="12" text-anchor="middle" fill="var(--fg)">波动升 → 仓位降</text>
  <text x="395" y="222" font-size="12" text-anchor="middle" fill="var(--fg)">波动降 → 仓位升（触及上限 1）</text>
</svg><figcaption>图 5.3-1 vol targeting 双区图：上半为实现波动率（对照目标 15%），下半为仓位阶梯——波动抬升段仓位自动压缩，波动回落段仓位放大、触及上限 1 后被裁剪在满仓</figcaption></figure>

### Functional verification

**What to verify**: See how the volatility level affects the position coefficient

**Entrance**: Trading → Risk Control Center → Dashboard (QVIX Wave Index/Position Coefficient); Trading → Simulation Performance

**How ​​to do it**:

1. Open the QVIX index and see the current fluctuation level and position coefficient.
2. Return to the simulation performance to see if the net value fluctuation is nailed near the target.
3. If the page prompts "The volatility profile is not in effect", record it truthfully: this constraint is not currently in the link.

**What to look at**: QVIX, position coefficient, net value fluctuation, and unvalidated prompts; do not regard the prompts as having taken effect.

**Boundary**: Volatility targeting is a position rule, not a return guarantee; it reduces volatility and may also reduce returns.

### References

- Moreira, A. & Muir, T. (2017). "Volatility-Managed Portfolios." Journal of Finance 72(4) — vol targeting The academic masterpiece, "Returns in low volatility periods are not lower" is the source of the boundary condition of this section.
- "Expected Returns" (Ilmanen, 2011) — A cross-asset empirical review of the relationship between volatility and returns.
- "Systematic Trading" (Robert Carver, 2015) — a set of volatility position rules for individual systematic traders with a high degree of engineering.

### Self-test

1. Write the position formula for vol targeting. How to estimate each part?
2. Why is vol targeting friendly to compound interest? Which formula should be used to explain it?
3. Is it guaranteed to improve earnings? What are the boundary conditions?
4. Why can't vol targeting stop the sharp drop on the first day? What does this say it should be used with?

<details><summary>View answer</summary>

1. `仓位 = 目标波动 / 实现波动`; The realized fluctuation is taken as the annualized standard deviation of daily returns for nearly N days (about 20~60 days), and the result is clipped to [0, upper limit].
2. Under the same arithmetic mean, geometry ≈ arithmetic − σ²/2. After σ is pegged small, the fluctuation drag is reduced, and the long-term terminal value is higher.
3. cannot. What stabilizes it is the risk-adjusted performance; "returns are not lower during low volatility periods" is only true for some assets and does not apply to all markets.
4. Realization volatility is a lagging indicator, and σ̂ has not yet come up when the first jump occurs; therefore, it must be coordinated with a deterministic hard gate (ex-ante position upper limit, see 5.4).
</details>

5. **Variation Migration**: Change the [Estimation Window] from rolling 20 days to 60 days to recalculate σ̂ and then generate the position sequence - what is the difference between the two position curves? How to choose a window?
<details><summary>View answer</summary>
Judgment basis: The realized fluctuation is a rolling estimate. A short window means it is sensitive to recent fluctuations - frequent position switching, quick response to sharp drops but high noise; a long window means smoothness, less switching but longer lag. The common range given in the text is N ≈ 20~60 days. Judgment criteria: Compare the degree of volatility of the two sequences to the target and the cost of position turnover. The goal is "the robustness of risk-adjusted performance", not maximization of returns. The most common mistake: Adjusting the window as a hyperparameter to maximize returns - vol targeting stabilizes risks and does not guarantee increased returns. Recommended training: m5.3.
</details>

## 5.4 Warehouse gate project

### learning objectives

- Understanding position gate positioning: a layer of deterministic rules between signals and orders
- Master the "discipline card" style position band design: status setting → position band mapping → hard upper limit
- Understand the distribution coverage verification discipline that must be done before the calibrator is put online
- Ability to write a gate function with hard cap and audit log

### text

**Let’s talk about people first.** It is useless to write the rules on paper. They must be written into the gate before the order is generated: the over-limit position should not be turned into an order at all. This chapter talks about the three properties of position gates: certainty, pre-positioning, and auditability.

The first two sections talk about "how many positions should be given", and this section talks about "how to ensure that you always give according to the rules". The position gate is a layer of deterministic rules between signals and orders: the input is the market state (regime), target weight, and current position, and the output is the trimmed position plus an audit log. Three non-negotiable properties:

First,**certainty**. The same input must produce the same output, and there is no model calling or probability judgment allowed inside the gate - the probability judgment is left to the calibrator, and the gate only does rule mapping. Second,**pre-position**. The gate is executed before the order is generated, and the over-limit position will not be turned into an order at all, instead of being remedied by post-event risk control and order cancellation. Third, it is**auditable**. Each cut is recorded: original weight, post-cut weight, and which rule was triggered.

The most practical design pattern is the "discipline card": compress the decision-making process into a few fixed steps - set the market status → check the status corresponding to the position band → scale within the band → hard upper limit cutting → log entry - every step is code, there is no manual discretion. The mapping table from status to position band is part of the strategy. Changing it requires code review, rather than casually changing parameters during the day.

The calibrator needs to be discussed separately: when you want the position band to evolve from manual mapping to statistical calibration (for example, using conformal prediction to give the position interval with confidence based on historical distribution), you must first verify and then wire. The promise of a conformal calibrator is a coverage guarantee—the intervals it gives do cover the true results with the target probability on historical data. If the calibrator output is degraded (for example, outputting the same value for all inputs), the mechanism is broken, and the wiring is equivalent to hard-coding the bad mapping into production. First draw the coverage map (historical coverage of the prediction interval to the actual landing point). If the coverage does not exceed the line, the connection will be refused.

Why it matters: The weakest link in position management is not math, it’s execution. People have states, emotions, and luck; there are no gates. Engineering position discipline is to outsource the "unity of knowledge and action" to the code - you only need to change the code when the market is not open, and there is no need to bet against yourself during the market.

### Project confirmation

> **Reference project verification**
> On the position side, I placed two pieces of engineering. One is a five-step discipline card: set the tone → position band, the mapping table is `_REGIME_POSITION_BAND`, and the position band exceeding 30% is the deterministic prefix of the code rules - if any weight wants to break through it, it will not be able to generate an order at all, instead of blocking it after it is generated. The other one is a brake: I once connected a set of conformal position calibrators. When re-testing, I found that the mechanism was degraded - 45/45 was fully 0.25 deep down, and all samples output the same value. This was because the calibrator was broken, not the market consensus, and I decided not to wire it. The common lessons from both times point to the same sentence:**The calibrator must first verify the distribution coverage before applying**. It is better not to have a calibrator with a coverage map that is not over the line; deterministic rules would rather be simple and not ambiguous.

### Functional verification

**What to verify**: See how an over-limit is rejected by the position gate, rather than relying on people's conscious awareness

**Entrance**: Trading → Risk Control Center → Dashboard/Configuration Log; Trading → Simulated Trading → Order; Settings → Configuration Center

**How ​​to do it**:

1. Open the risk control center, check the rules and configuration logs, and confirm the single transaction/total position/industry upper limit.
2. Go to the simulated trading order, find the rejected or trimmed record, and read the rejection reason.
3. Compare the gate function in the text to confirm whether the same input will give the same output and whether it will be cut if it exceeds the limit.

**What to look at**: Rules, reasons for interception, clipping records, configuration logs; the key is not "whether the order can be placed", but "whether the order will be rejected if it exceeds the limit".

**Boundary**: Don’t place over-limit orders just for testing purposes; just use historical interception records and configuration logs to verify.

### References

- "Advances in Financial Machine Learning" (López de Prado, 2018) — Boundary demarcation of deterministic rules and statistical models, and meta-tag ideas.
- "Systematic Trading" (Robert Carver, 2015) — A similar practice of disciplined card position rules, including complete code ideas for position size and fluctuation scaling.
- Quantitative Portfolio Management (Lehalle & Zerhouni, eds., 2019) — A collection of institutional perspectives on the interface between portfolio construction and execution.

### Self-test

1. What are the three non-negotiable properties of position gates?
2. Why do hard caps have to be front-loaded rather than blocked after the fact?
3. conformal What must be verified before wiring the position calibrator? What does degeneration look like?
4. How should the mapping table from status to position band be changed?

<details><summary>View answer</summary>

1. Deterministic (same input, same output, no probabilistic component), proactive (executed before order is generated), auditable (leave logs for each cut).
2. Front-loading means that no order will be generated at all if the over-limit weight is exceeded; post-event interception means that the order has been generated and may have been issued, and the cover cost and risk exposure are both greater.
3. Distribution coverage: Whether the historical coverage of the prediction interval to the true landing point reaches the target confidence level. In the degraded form, if all inputs and outputs have the same value (actually measured in this project, 45/45 and all 0.25), wiring is refused at this time.
4. The mapping table is part of the strategy. Changes are subject to code review and regression testing, and manual parameter changes during the day are prohibited.
</details>

5. **Variation Migration**: Change the [gate object] from "position cutting before order" to "intraday emergency position reduction order" - are the three properties (certainty, pre-positioning, and auditable) still valid? Which one is most likely to be broken by an "emergency"?
<details><summary>View answer</summary>
Judgment basis: The definition of the three properties remains unchanged, but the preemptiveness is most easily destroyed by urgency - emergency reduction occurs after the order, which is naturally a post-event action. The preemptive semantics of "over-limit weight does not generate an order at all" no longer applies here, and can only be degenerated into post-event interception and auditing. Certainty and auditability must be retained: emergency paths also follow fixed rules and keep logs, and human discretion cannot be reintroduced into the gate in the name of "emergency". The most common mistakes: skipping rule mapping and audit logs on the grounds of urgency, and the gate returns to "betting against yourself in the market". Recommended training: m5.4.
</details>

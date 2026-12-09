# Module 1 — Statistical Foundations

> Log returns and volatility drag, the real shape of return distributions, significance tests, and multiple testing.

---

LLMS index: [llms.txt](/en/llms.txt)

---

> **English edition.** This is a full English translation of the Chinese chapter. Formulas, code, links and figures are unchanged; the Chinese original remains authoritative.

> **Pre-reading background (zero basics)**: This chapter will use "return, compound interest, and volatility". If you are not familiar with it yet, first read Sections 02 and 03 of [Starting from Zero](/en/docs/zero/). This chapter first answers a question:**Why does only looking at the "average return" underestimate the losses of the real account?**

The upper limit of quality of quantitative research is determined by statistical skills. This module completes three foundations: the correct measurement of returns (1.1), the true shape of return distribution (1.2), and the discipline of determining "what counts as significant" (1.3, 1.4).

## 1.1 Logarithmic returns and volatility drag

### learning objectives

- Understand the additivity of logarithmic returns and its conversion relationship with simple returns
- Hand push +50%/−50% example to establish the intuition that "fluctuation itself is a cost"
- Master geometry ≈ arithmetic − σ²/2 approximation and its applicable boundaries
- Be able to quantify the magnitude of the drag on volatility on your own data

### text

**Let’s talk about people first.** Let’s do some elementary school arithmetic first: if 100 yuan first rises by 50% and then falls by 50%, how much is left? Not 100, but 75. This chapter starts from this question, explaining why "the rise and fall look symmetrical", but the account is shrinking.

There are two algorithms for returns. Simple income: `r = P_t / P_{t-1} − 1`, multi-period compound multiplication: `R = (1+r_1)(1+r_2)…(1+r_n) − 1`. Logarithmic return: `r = ln(P_t / P_{t-1})`, direct addition of multiple periods: `R = r_1 + r_2 + … + r_n`.**Additivity is a core advantage of logarithmic returns** - regressions, aggregations, and intertemporal comparisons are therefore clean.

Symbol: `P_t` is the closing price of period t, `r` is the single-period return rate, `R` is the multi-period cumulative return rate, and `ln` is the natural logarithm. Calculation example: The price rises from 100 to 110, the simple return is `110/100 − 1 = 10%`, and the logarithmic return is `ln(1.10) ≈ 9.53%`; the smaller the increase or decrease, the closer the two are, and the deeper the decline, the greater the difference - this is also the intuitive source of "logarithmic return can be added, simple return can only be multiplied".

The zero return example is first pushed by hand: first +50% and then −50%. The arithmetic mean of the simple return is 0, which looks like a "tie". The actual capital is `1.5 × 0.5 = 0.75`, and the net loss is 25%. Repeat this pairing: `0.75^k → 0`, and the account tends to return to zero.** Fluctuations do not change the arithmetic mean, but they actually eat up compound interest.**

The quantitative description is the fluctuation drag formula. Assuming that the arithmetic average return of a single period is `a`, the standard deviation is `σ`, and the geometric mean of long-term compound interest is `g`, it is approximately:

```
g ≈ a − σ²/2
```

`a`, `σ`, and `g` must have the same frequency and the same unit (usually annualized and decimal). Calculation example: `a = 8%`, `σ = 20%`, then `g ≈ 8% − 2% = 6%`——Light fluctuation eats up about 2 percentage points every year. This is the quantified version of "the fluctuation itself is a cost".

The applicable condition is that the return rate is not too extreme (|r| is far less than 1, and both daily and weekly frequencies are met). Use the zeroing example to verify: `a = 0`, `σ = 0.5`, approximately gives `g ≈ 0 − 0.125`; the true value is `ln(0.75) ≈ −0.288`. The signs are consistent and the magnitudes are in the same direction, but when σ is large, it is approximately optimistic - this is exactly the meaning of the condition "the return rate is not too extreme".

Why it matters:

- **Risk is not just "the possibility of losing a lot of money", volatility itself is the enemy of compound interest.** Two strategies with the same arithmetic mean, the one with lower volatility is richer in the long run.
- Using the arithmetic mean annualized rate to convert total returns will systematically overestimate; if the backtest report only reports the arithmetic mean, you have already overestimated yourself.
- This explains why mature portfolios do "volatility targeting" (detailed in m5): pressing σ is equal to directly raising g.

A counter-intuitive corollary concludes: a 50% drop requires a 100% rise to recover. The recovery from deep retracement is super linear, so "controlling retracement" is not a matter of mentality, but a matter of compound interest mathematics.

### Project confirmation

> **Reference project verification**
> The performance report layer of the reference project has encountered similar caliber pitfalls for this purpose: Historically, the annualized base numbers have been mixed with 244/252/250 (see the annualized chapter of m4 for details, the historical figure difference is ±3%). The root cause is consistent with "inconsistent measurement calibers" - the same history, if the caliber is changed, the conclusion will drift. Let me lend you a lesson first: before calculating any income, ask "what is the caliber?" The function verification in this section compares the cumulative income and the annualized caliber in the simulated performance. You will see that the more volatile the combination, the greater the difference between the two calibers - that is what σ²/2 looks like in terms of the real net worth.

<figure>
<svg viewBox="0 0 640 300" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
<line x1="70" y1="60" x2="70" y2="250" stroke="var(--border)" stroke-width="1.5"/>
<line x1="70" y1="250" x2="600" y2="250" stroke="var(--border)" stroke-width="1.5"/>
<circle cx="70" cy="250" r="3" fill="var(--fg)"/>
<text x="64" y="254" text-anchor="end" font-size="12" fill="var(--fg2)">1.0</text>
<text x="52" y="155" text-anchor="middle" font-size="12" fill="var(--fg2)" transform="rotate(-90 52 155)">净值</text>
<line x1="85" y1="72" x2="115" y2="72" stroke="var(--ok)" stroke-width="2"/>
<text x="121" y="76" font-size="12" fill="var(--fg)">年化 σ = 10%</text>
<line x1="85" y1="94" x2="115" y2="94" stroke="var(--accent)" stroke-width="2"/>
<text x="121" y="98" font-size="12" fill="var(--fg)">年化 σ = 20%</text>
<line x1="85" y1="116" x2="115" y2="116" stroke="var(--fg)" stroke-width="2"/>
<text x="121" y="120" font-size="12" fill="var(--fg)">年化 σ = 30%</text>
<polyline points="70,250 136.3,241.5 202.5,230.7 268.8,217.1 335,199.9 401.3,177.9 467.5,150.1 533.8,114.8 600,70" fill="none" stroke="var(--ok)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<polyline points="70,250 136.3,243 202.5,234.4 268.8,224 335,211.2 401.3,195.5 467.5,176.6 533.8,153.2 600,124.8" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<polyline points="70,250 136.3,245.3 202.5,240 268.8,233.8 335,226.8 401.3,218.7 467.5,209.4 533.8,198.7 600,186.5" fill="none" stroke="var(--fg)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<text x="606" y="74" font-size="12" font-weight="bold" fill="var(--ok)">×6.7</text>
<text x="606" y="129" font-size="12" font-weight="bold" fill="var(--accent)">×5.0</text>
<text x="606" y="190" font-size="12" font-weight="bold" fill="var(--fg)">×3.0</text>
<text x="335" y="272" text-anchor="middle" font-size="12" fill="var(--fg2)">时间（年，20 年区间）</text>
<text x="335" y="292" text-anchor="middle" font-size="12" fill="var(--fg2)">算术均值相同（10%/年），仅波动不同：g ≈ a − σ²/2，σ 越大长期复利越低</text>
</svg>
<figcaption>Figure 1.1-1 Three strategies with the same arithmetic mean, 20-year compound interest net value under annualized fluctuations of 10%/20%/30%: the greater the fluctuation, the lower the final value</figcaption>
</figure>

### Functional verification

**What to verify**: Use a real net worth curve to feel the difference between the arithmetic mean and the geometric mean

**Entrance**: Trading → Simulation performance → Net value and retracement; Trading → Portfolio management → Performance comparison

**How ​​to do it**:

1. Select a simulated portfolio that has been running for a period of time, open "Net Value and Drawdown", and record the cumulative return and maximum drawdown.
2. Open "Performance Comparison" and compare annualized returns and fluctuations to determine the approximate drag of fluctuations.
3. Calculate by hand using the formula in the text: geometric return ≈ arithmetic return − σ²/2, and compare it with the annualized difference on the page.

**What to look at**: Cumulative return, maximum drawdown, annualization and volatility; focus on "whether high volatility eats up compound interest" rather than just looking at the final return.

**Boundary**: The page will not distinguish arithmetic/geometric calibers for you; the annualization of short samples can only be used as observation values.

### References

- "Advances in Financial Machine Learning" (Marcos López de Prado, Wiley) — an engineering discussion of return measurement and sampling size
- "Quantitative Trading" (Ernest Chan) — A personal practical perspective on backtesting return measurement

### Self-test

1. +50% and then −50%, what is the final net worth? What is the arithmetic mean return?
<details><summary>View answer</summary>
Net value 0.75, net loss 25%; arithmetic mean 0%. This is the trap of "evening the average and losing a quarter of the account."
</details>

2. What is the form and applicable conditions of the volatility drag formula?
<details><summary>View answer</summary>
g ≈ a − σ²/2; suitable for scenarios where the return rate is not too extreme (|r| is much less than 1), and daily and weekly frequencies are usually satisfied; this approximation will overestimate g under extreme fat tails.
</details>

3. Why is it said that "controlling drawdowns is a compound interest math problem"?
<details><summary>View answer</summary>
There is asymmetry between loss and loss recovery: if you fall x%, you need to rise x/(1−x)% to recover your investment, and deep retracements restore super-linearity; volatility drags down σ²/2 and continues to erode compound interest, so suppressing retracements and suppressing volatility directly improves long-term compound returns.
</details>

4. What is the greatest engineering advantage of logarithmic returns over simple returns?
<details><summary>View answer</summary>
Additivity: The direct sum of multi-period logarithmic returns equals the total logarithmic return. Aggregation, regression, and inter-temporal comparison do not require compound multiplication.
</details>

5. **Variable migration**: Replace the ordinary positions in the experiment with leveraged products - the single-period fluctuation σ is magnified by about 3 times, the arithmetic mean remains unchanged, and the volatility drag (σ²/2 term) becomes how many times the original? How do you judge whether this strategy can be held for the long term?
<details><summary>View answer</summary>
Judgment basis: The drag term in `g ≈ a − σ²/2` grows with the square of σ, σ×3 is σ²/2×9; recalculate the geometric mean, if g changes from positive to negative, the compound interest mechanism is isomorphic to the zeroing example (`0.75^k → 0`), and it tends to return to zero in the long term. The most common mistake: Thinking that drag amplifies linearly with σ, or thinking that it is okay if the arithmetic mean does not change. Recommended training: m1.1.
</details>

## 1.2 Distribution and Moments: Your returns are not normal

### learning objectives

- Review the fourth moment and remember that kurtosis = 3 is the measure of the normal distribution
- Use real data to verify the fat tail of financial returns (kurtosis far exceeds 3)
- Understand the impact of 10σ events such as 1987/A-share 2015 on the normality assumption
- Explain the two systematic consequences of the normality assumption: Sharp overestimation and VaR underestimation.

### text

**Let’s talk about people first.** You don't need to understand the word "moment" first. First, remember one fact: Real market returns do not fluctuate gently around the average, and there are more extreme days than in textbooks. This chapter explains why you cannot use a normal curve to manage risk.

The fourth moments of a distribution: mean (position), variance (dispersion), skewness (asymmetry), kurtosis (thickness of the tail). You are already familiar with the first two; the definitions of the latter two are:

```
mean = E[r]
Variance = E[(r − μ)²]
Skewness = E[(r − μ)³] / σ³
Kurtosis = E[(r − μ)⁴] / σ⁴
```

`r` is the single-period return, `μ` is the mean, `σ` is the standard deviation, and `E[·]` is the average of the entire sample. The variance is the second power, the skewness is the third power, and the kurtosis is the fourth power; the higher the degree, the more extreme values ​​are amplified: a day of −10σ has a limited impact on the mean and variance, but it is astronomical to the fourth power - so kurtosis is specifically used to measure "how thick the tail is." Normal distribution kurtosis = 3, subtract 3 to get**excess kurtosis**, normal excess kurtosis = 0; measured values ​​of 5, 10 or even higher mean that extreme days are much more frequent than predicted by normality.**The measured kurtosis of financial daily returns is often 5, 10 or even higher - fat tails are the norm, not an anomaly.**

The intuitive consequence of fat tails is that extreme events are much more frequent than predicted by normality. The one-day plunge in the U.S. stock market in October 1987 and the 1,000-share A-share price limit in 2015 were all 10σ events according to normal assumptions - if daily returns were truly normal, the probability of a 10σ event would be so small that it would be almost impossible to encounter it, but it has happened many times in history visible to our naked eyes. This isn't bad luck, it's the assumption of the distribution shape that's wrong. (Strictly speaking, the σ multiple depends on which volatility range is used to estimate: In 1987, the S&P single-day discount was about −20σ based on the current volatility; in 2015, A-shares were more about individual stock limit drops and liquidity events, and the index caliber was not as exaggerated as 10σ. “10σ level” is a colloquial term for magnitude, not an accurate estimate.)

Two systematic consequences of the normality assumption:

- **Sharpe overestimation**: Sharpe = mean / standard deviation, only looking at the first two moments. Under the fat-tail distribution, the "risk-adjusted return" calculated using the historical mean and standard deviation is systematically optimistic, and the tail risk does not enter the denominator at all.
- **VaR Underestimation**: VaR (Value at Risk) answers "95% of the days, what is the maximum loss in a day". Under the normal assumption, it only looks at σ (95% daily VaR ≈ `μ − 1.645σ`; `1.645` is the 5% quantile of the standard normal distribution, `μ`, `σ` are the daily frequency mean and fluctuation), the real quantile under the fat tail is much deeper than the normal quantile, and the risk exposure is systematically underestimated. The tail risk chapter of m4 will compare the three calibers of parametric method / historical method / EWMA.

Vernacular intuition: Market returns are like the distribution of vehicle speeds on a highway—steady most of the time, with the occasional person driving the wrong way at 300 kilometers per hour. Using "average vehicle speed ± a little fluctuation" to manage highways will fail on the day when braking is most needed.

What to do, three pragmatic steps:

1. Always measure kurtosis first, never assume distribution
2. Risk indicators preferentially use historical quantiles or calibers that are more sensitive to the tail (CVaR, conditional VaR: the average loss of the part where the loss exceeds VaR, detailed in m4.4)
3. Take "normality assumption only holds true in naive models" as the default understanding, and discount any conclusion based on normality.

### Project confirmation

> **Reference project verification**
> According to the actual measurement on the stock_history of the reference project (about 6.13 million daily lines), the kurtosis of the daily returns of the major broad-based indexes generally far exceeds 3, and individual extreme days are 10σ events. This directly affects two design decisions of the project: first, the daily loss circuit breaker of risk control does not set a threshold value based on the normal quantile (the absolute loss amount is used for the rms three-gate circuit breaker); second, the VaR caliber of the performance report is finally selected as the main historical method, supplemented by EWMA (λ=0.94, the report caliber has been implemented, wired=False) - the underestimation of the parametric method normal VaR under the fat tail is a conclusion that has been measured in practice, not copied from a book.

<figure>
<svg viewBox="0 0 640 300" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
<line x1="85" y1="62" x2="120" y2="62" stroke="var(--fg2)" stroke-width="1.5" stroke-dasharray="6 4"/>
<text x="126" y="66" font-size="12" fill="var(--fg)">正态分布（峰度 = 3）</text>
<line x1="85" y1="84" x2="120" y2="84" stroke="var(--accent)" stroke-width="2"/>
<text x="126" y="88" font-size="12" fill="var(--fg)">金融日收益实测（肥尾）</text>
<path d="M 60 214 L 60 230 L 160 230 L 160 207 Z" fill="var(--accent)" fill-opacity="0.18"/>
<path d="M 480 207 L 580 214 L 580 230 L 480 230 Z" fill="var(--accent)" fill-opacity="0.18"/>
<line x1="60" y1="230" x2="580" y2="230" stroke="var(--border)" stroke-width="1.5"/>
<line x1="320" y1="52" x2="320" y2="228" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>
<path d="M 60 226 C 150 226 200 210 250 150 C 280 115 300 60 320 60 C 340 60 360 115 390 150 C 440 210 490 226 580 226" fill="none" stroke="var(--fg2)" stroke-width="1.5" stroke-dasharray="6 4"/>
<path d="M 60 214 C 130 212 180 205 240 175 C 280 155 300 110 320 110 C 340 110 360 155 400 175 C 460 205 510 212 580 214" fill="none" stroke="var(--accent)" stroke-width="2"/>
<text x="498" y="150" text-anchor="middle" font-size="12" font-weight="bold" fill="var(--fg)">10σ 级事件真实发生过</text>
<text x="498" y="168" text-anchor="middle" font-size="12" fill="var(--fg2)">1987 美股 · 2015 A 股千股跌停</text>
<line x1="505" y1="176" x2="522" y2="202" stroke="var(--accent)" stroke-width="1.5"/>
<text x="103" y="248" text-anchor="middle" font-size="12" fill="var(--fg2)">−5σ</text>
<text x="190" y="248" text-anchor="middle" font-size="12" fill="var(--fg2)">−3σ</text>
<text x="320" y="248" text-anchor="middle" font-size="12" fill="var(--fg2)">0</text>
<text x="450" y="248" text-anchor="middle" font-size="12" fill="var(--fg2)">+3σ</text>
<text x="537" y="248" text-anchor="middle" font-size="12" fill="var(--fg2)">+5σ</text>
<text x="320" y="272" text-anchor="middle" font-size="12" fill="var(--fg2)">日收益（以 σ 为单位）</text>
<text x="320" y="292" text-anchor="middle" font-size="12" fill="var(--fg2)">正态假设的两个后果：夏普高估、VaR 低估</text>
</svg>
<figcaption>Figure 1.2-1 Overlay comparison between normal distribution and fat-tail distribution: the tail areas on both sides are highlighted, and 10σ events have actually occurred</figcaption>
</figure>

### Functional verification

**What to verify**: Look at tail risk in terms of real net value, rather than just looking at a smooth curve

**Entrance**: Trading → Simulation performance → Net value and retracement / sub-strategy attribution; Trading → Risk control center → Dashboard

**How ​​to do it**:

1. Open the net value and retracement, find the time period when the maximum retracement occurred, see how long it fell and how long it took to recover.
2. Turn on sub-strategy attribution to determine whether the retracement was contributed by a certain strategy or whether multiple strategies failed at the same time.
3. Go to the risk control center to check the stop loss trigger and position coefficient, and confirm whether the system automatically reduces risks when the tail comes.

**What to look at**: Maximum retracement, retracement duration, stop loss triggering, position coefficient; the fat tail manifests itself as "piercing the curve on a few days", which is not a normal distribution chart.

**Boundary**: There is no income histogram on the page; when you need the distribution shape, go back to the text and look at the kurtosis and tail examples. Do not use a curve to replace the distribution.

### References

- "Advances in Financial Machine Learning" (López de Prado) — A consistent position on return non-normality and sampling issues
- Expected Returns (Antti Ilmanen, Wiley) — A realist discussion of risk premiums and distribution shapes

### Self-test

1. What is the kurtosis of a normal distribution? How do financial daily returns usually measure?
<details><summary>View answer</summary>
Normal kurtosis = 3 (excess kurtosis 0); measured financial daily returns generally far exceed 3, showing sharp peaks and thick tails (fat tails).
</details>

2. Why can 10σ events occur multiple times?
<details><summary>View answer</summary>
If returns are normal, the probability of a 10σ event is so small that it is almost impossible to encounter; its repeated occurrence indicates that the distribution itself has fat tails—the normality assumption is wrong in the shape, not the sample length.
</details>

3. What are the two major systematic consequences of the normality assumption?
<details><summary>View answer</summary>
Sharp overestimation (the first two moments ignore tail risk) and VaR underestimation (the normal quantile is shallower than the true fat-tail quantile).
</details>

4. In the face of fat tail, three pragmatic countermeasures?
<details><summary>View answer</summary>
First, measure kurtosis; risk indicators use tail-sensitive calibers such as historical quantiles/CVaR; discount all conclusions based on the normal assumption.
</details>

5. **Variation Migration**: Change the window of "finding extreme days in the past 5 years" to the past 1 year. If there is no trading day other than 3σ in this year, will the fat-tail conclusion still hold? How should you judge?
<details><summary>View answer</summary>
Judgment basis: Fat tail is a long-term property of the distribution shape - 10σ level events have occurred many times in the history visible to the naked eye (1987, 2015). A calm short window does not mean that the distribution is not fat-tailed; the discipline of this chapter is "always measure the kurtosis first, do not assume the distribution", the actual measurement should be done on a long enough window, and the conclusion should be reported together with the sample window. The most common mistake: using "no extreme days" in a short window to overturn the long-term shape conclusion, or treating an extreme day in a short window as the new normal. Recommended training: m1.2.
</details>

## 1.3 Hypothesis testing and confidence intervals: How many samples are needed to draw conclusions?

### learning objectives

- Can count `t = mean / (std / √n)` and explain each ingredient
- A 95% confidence interval will be used to determine whether a record deviates significantly from the baseline
- Through the Nominating Officer T+5 case (n≈580), it is equally important to understand that "significantly worse" is as important as "significantly better"
- Establish the intuition that "sample size determines how small a signal you can hear"
- It can simultaneously report the significance level, power and required sample size for "detecting a 2pp winning rate difference"

### text

**Let’s talk about people first.** You backtest a curve with an annualized rate of 20%, how do you know it is not luck? This chapter talks about what "significant" means: how long the sample is and how big the gap is before we dare to say "this is not a coincidence."

The most common problem in quantitative research is not that you can't calculate returns, but that you don't know whether a performance is luck. Hypothesis testing is a tool for answering this question.

Never mind the formula for now. Think of it like a courtroom debate: first assume "this record is just luck" (the null hypothesis), and then see how far the sample in hand is from this assumption. The t-value is a measure of this distance—the farther the distance, the harder it is to explain it by luck; the closer the distance, the less luck can be ruled out.

Core formula:

```
t = mean / (std / √n)
```

- `mean`: sample mean (such as average excess return, or winning rate − 50%)
- `std`: Sample standard deviation (fluctuation of a single result)
- `√n`: Sample size square root——**Signal press √n to enlarge**, this is the most important component of the whole formula

Strictly written, `t = (mean − μ₀) / (std / √n)`: `μ₀` is the mean under the null hypothesis. When testing whether the return is zero, `μ₀ = 0`; when testing whether the winning rate is 50%, replace `mean` with `p − 0.5` and `μ₀` and it will still be 0. The larger the absolute value of t, the farther the sample mean is from the null hypothesis, and the harder it is to explain "it's luck".

Empirical scale: `|t| ≥ 2` (strict value 1.96) ≈ significant at 95% confidence, `|t|` is an absolute value, only looking at how far away from 0 it is, not positive or negative. Confidence interval:

```
CI ≈ mean ± 1.96 × std / √n
```

`1.96` is the critical value of the 95% two-sided interval of the standard normal distribution (95% in the middle, 2.5% on each side); `std/√n` is the standard error, that is, "how much fluctuation does the sample mean itself have?" What it means is: if you resample many times, about 95% of the intervals will cover the true mean.

There is a more trouble-free formula for winning rate problems: winning rate p, sample n, standard error ≈ `sqrt(p(1-p)/n)`, which is approximately equal to `0.5 / √n` near 50%.

Case breakdown. According to the "Nomination Officer" link in a certain research process (the rules for nominating candidate stocks every day), its T+5 record is calculated: winning rate 41.4%, average excess −0.92pp, sample n≈580. Standard error ≈ 0.5/√580 ≈ 2.1%, 95% confidence interval about ±4pp:

```
41.4% ± 4pp → [37.4%, 45.4%]
```

The interval overall falls below 50%, and the t-statistic ≈ (41.4 − 50)/2.1 ≈ −4, well above ±2. Conclusion:**Significantly worse than flipping a coin** - It's not bad luck, it's this link that is systematically holding back.

More informative is the second set of numbers: T+10 with the same rules has a win rate of only 30%. The longer it is held, the worse it gets, indicating that the quality of the nomination decays over time - the signal has a short half-life, or is overwhelmed by market drift. "Significant difference" is much more valuable than "not significant": not significant means that we are busy, and significant difference means that there is an immediate direction for improvement.

Two disciplines:

1. **Sample size and confidence interval must be reported when reporting results.** Any behavior that only reports winning percentage is considered unprofessional.
2. When the sample size is small (n < 100), differences within a few percentage points are treated as noise - √n cannot amplify things that do not exist.

When calculating the sample size in reverse, the three numbers must be reported together. The significance level asks "How likely am I to falsely report when there is no effect" (α), and the power level asks "How likely am I to detect the effect when it actually exists" (1−β). The sample size is determined by these two thresholds, the gap to be detected δ and the variance of the winning rate itself:

```
n = (z_α·√(p₀(1−p₀)) + z_β·√(p₁(1−p₁)))² / (p₁−p₀)²
```

`p₀` is the base winning rate (50%), `p₁` is the real winning rate you want to detect, `δ = p₁ − p₀` is the gap to be detected, `z_α` takes 1.96, which corresponds to 5% on both sides, and `z_β` takes 0.84, which corresponds to 80% certainty. Both variances are about 0.25 when the win rate is around 50%, which can be simplified to `n ≈ (z_α+z_β)² × 0.25 / δ²`. Use it to answer "How many moves are needed to detect a strategy with a true winning rate of 52%": Just find that the expected value of t is just enough to reach 1.96 (only 50% sure), about 2,400 moves; 80% sure, about 4,900 moves; 90% sure, about 6,600 moves. Two common mistakes will distort this number - leaving out the variance term `p(1−p)` will overestimate demand by a factor of four (the same question came up with about 9,600), and not writing confidence means the number is meaningless: 50% confidence means that you will discard half of the true strategies as noise.

### Project confirmation

> **Reference project verification**
> The nominating officer’s T+5 win rate is 41.4% (average excess −0.92pp, n≈580, 95%CI ±4pp=[37.4%,45.4%], significantly worse than 50%), T+10 is only 30%, and the longer it gets worse, the worse it gets—this set of numbers comes from a real audit of the reference project research line. It changed two things: First, the nominating officer link was sentenced to death by data, and auditing was done first to reduce the power, and then talk about optimization, instead of continuing to adjust parameters and extend life; second, the project has since written "all performance reports must contain n and confidence intervals" into the research specifications, and the winning rate without sample size will be returned. The decay curve of T+10 also gave rise to a holding period sensitivity check: any signal must report the results of multiple holding periods T+1/T+5/T+10 at the same time to prevent it from looking good only in a single window.

### Functional verification

**What to verify**: Look at the significance conclusion of a factor/strategy to determine whether the sample size is sufficient

**Entrance**: Investment Research → Factor Workbench → Factor Verification; Investment Research → Strategy Workbench → Online Physical Examination

**How ​​to do it**:

1. Select a factor in factor validation and note the IC, t-value, and sample interval.
2. Open the online physical examination and look at the evidence chain and conclusion of this strategy; note that the page gives "pass/fail", not a complete derivation.
3. Back to the text, use the relationship between t and sample size to judge: on what sample t was obtained, and whether it is enough to support the conclusion.

**What to look for**: IC, t value, sample interval, online physical examination conclusion; when the sample is too short, be cautious no matter how large t is.

**Boundary**: The page will not show the complete hypothesis testing process; the premises (independence, normality, stable variance) are still in the text.

### References

- "Advances in Financial Machine Learning" (López de Prado) — Requirements for significance reporting in backtest statistics
- "Quantitative Trading" (Ernest Chan) — Personal practice of hypothesis testing in strategy screening

### Self-test

1. What is the formula for the t-statistic? What does the √n term mean?
<details><summary>View answer</summary>
t = mean / (std/√n). √n means that the sample size amplifies the signal: for the same mean difference, the larger n is, the more likely it is to be significant.
</details>

2. What is the conclusion in the Nominating Officer case? Why is "significantly different" valuable?
<details><summary>View answer</summary>
T+5 win rate of 41.4% (mean excess −0.92pp, n≈580, 95%CI [37.4%, 45.4%]) is significantly worse than 50%, and T+10 is only 30% worse the longer it goes. Significant difference gives a clear direction for improvement (there is a problem with the link itself) and is more informative than "not significant" (cannot distinguish noise from invalidity).
</details>

3. Approximately how wide is the confidence interval for winning percentage when n=100?
<details><summary>View answer</summary>
Standard error ≈ 0.5/√100 = 5%, 95% CI about ±10pp - unless the difference is huge, all conclusions under n=100 should be regarded as noise level.
</details>

4. Why must the record report give the winning rate, n and confidence interval at the same time?
<details><summary>View answer</summary>
The winning rate is meaningless without the sample size; the confidence interval quantifies "this winning rate may be luck". Only the combination of the three can determine the credibility of the conclusion, and one of them is indispensable.
</details>

5. Someone said: "A strategy with a true winning rate of 52% requires at least about 9,600 moves to detect significance." What is wrong with this sentence? What is the correct number?
<details><summary>View answer</summary>
Two mistakes: missing the variance term of winning rate `p(1−p)=0.25` (overestimating demand four times), and not explaining the degree of certainty. Press `n ≈ (z_α+z_β)²×0.25/δ²`: The expectation of only asking for t reaches 1.96 (50% sure) for about 2,400 moves, and 80% sure for about 4,900 moves. The sample size, significance level, and power must be reported together - only one sample size number is reported, and others cannot judge the false alarm rate and missed detection rate it corresponds to.
</details>

6. **Variation Migration**: Change the case sample into a small sample - a certain strategy has a winning rate of 55% in 30 transactions. How do you judge whether it is significant?
<details><summary>View answer</summary>
Judgment basis: standard error ≈ `0.5/√30 ≈ 9%`, t = (0.55 − 0.5)/0.09 ≈ 0.5, far less than 2; the rule in this chapter is that when n < 100, differences within a few percentage points are treated as noise - √n cannot amplify weak signals in small samples. The most common mistake: declaring it valid if the winning rate exceeds 50%, not reporting the sample size and not counting the confidence interval. Recommended training: m1.3.
</details>

## 1.4 Multiple testing: It is not bad news that there are no treasures among 262 candidates

### learning objectives

- Understand the multiple testing problem: test N candidates, expect N/20 false positives
- Know the conclusion of Harvey-Liu-Zhu 2016 on 316 published factors: t>2 is not enough, ≥3 is required
- Understanding the Intuition of Bailey & López de Prado 2014 Deflated Sharpe
- Learn to correctly interpret "zero results" through playbook 262 candidate 0 crossing cases

### text

**Let’s talk about people first.** You try 100 strategies and pick the best one - it's probably just the one that happens to be significant out of 100 times. This chapter talks about multiple tests: why the more you try, the higher the threshold must be; and why "annihilation" may mean that the engine is normal.

Suppose you test a strategy at the 5% significance level. Even if it has no true alpha, there is still a 5% chance that it "happens to be significant". Now test N candidates:**Expected false positives = N × 5% = N/20**. Test 100 ideas and expect 5 "fake treasures"; test 1,000 ideas and expect 50. The bad habit of individual researchers is to report only the most significant ones and forget how many they have tested - the number of tests is your own mine, and only you know how many you have buried.**

Academia has already paid the price. Harvey, Liu, and Zhu (2016, Review of Financial Studies) took stock of**316** cross-sectional return factors published by academics and concluded: Considering that these 316 are survivors of massive experiments,**the new factor's t>2 is no longer qualified and requires t≥3** - this is the famous t-stat threshold increase.

The corresponding tool in the financial engineering world is the Deflated Sharpe Ratio (Bailey & López de Prado, 2014, Journal of Portfolio Management): taking into account the number of strategies you have tried, the sample length, and the skewness-kurtosis of the return distribution, answer "Is this Sharpe considered high in the context of all your experiments?"

The implementation discipline of individual researchers:

1. **Record the number of tests**: Register each candidate tested. This is not a ritual, it is an input into a corrective formula.
2. **Threshold raised**: Your candidate must be at least t≥3; the more trials, the higher the threshold.
3. **Separation of discovery and confirmation**: The patterns discovered on the exploration set must be confirmed on data that has never participated in the experiment.

The case is the most important zero result in the entire course. The research engine playbook has**262** playstyle candidates (24 engine variants + 238 candidates), and the number of passes:**0**. The top candidate had an overall Sharpe of just 0.63. How to interpret it?

- If the threshold is loose, there will be a high probability of a few "passing the line" among the 262 candidates - but according to the logic of multiple testing, those passing the line are just false positives in N/20
- Engine rejects all candidates after correction =**Engine is working correctly**
- 0/262 does not mean that the engine is broken, but that the sources of assumptions (rule families) themselves are weak - the correct response is to change the sources of assumptions (new fields such as fundamentals, market value, dividends, etc. enter the search space), rather than lowering the threshold

"Zero results + high threshold + documented" is one of the healthiest states in quantitative research. You will return to this case repeatedly in m3 (overfitting correction) and m8 (review methodology).

### Project confirmation

> **Reference project verification**
> playbook 262 playbook candidates (24 engine variants + 238 candidates) 0 passed the line, the best overall Sharp 0.63 - this is the real record of the reference project research line, and it is also the core case repeatedly cited in this course. The conclusion of the review is written into the research specifications: do not lower the threshold or relax the significance, but instead expand the sources of assumptions (the fields of fundamentals, market value, and dividends have entered the search space). At the same time, the project put Harvey-Liu-Zhu's t≥3 spirit into the gate parameters and "each candidate must register test metadata" into the engine input. You will see the second interpretation of the same case in the context of PBO/CSCV and Deflated Sharpe in m3.

<figure>
<svg viewBox="0 0 640 300" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
<line x1="90" y1="50" x2="90" y2="240" stroke="var(--border)" stroke-width="1.5"/>
<line x1="90" y1="240" x2="580" y2="240" stroke="var(--border)" stroke-width="1.5"/>
<text x="44" y="145" text-anchor="middle" font-size="12" fill="var(--fg2)" transform="rotate(-90 44 145)">期望假阳性数</text>
<text x="82" y="244" text-anchor="end" font-size="12" fill="var(--fg2)">0</text>
<line x1="86" y1="183.3" x2="90" y2="183.3" stroke="var(--border)" stroke-width="1.5"/>
<text x="82" y="187" text-anchor="end" font-size="12" fill="var(--fg2)">5</text>
<line x1="86" y1="126.7" x2="90" y2="126.7" stroke="var(--border)" stroke-width="1.5"/>
<text x="82" y="130" text-anchor="end" font-size="12" fill="var(--fg2)">10</text>
<line x1="86" y1="70" x2="90" y2="70" stroke="var(--border)" stroke-width="1.5"/>
<text x="82" y="74" text-anchor="end" font-size="12" fill="var(--fg2)">15</text>
<rect x="155" y="228.7" width="90" height="11.3" rx="8" fill="var(--accent)" fill-opacity="0.8"/>
<rect x="285" y="183.3" width="90" height="56.7" rx="8" fill="var(--accent)" fill-opacity="0.8"/>
<rect x="415" y="70" width="90" height="170" rx="8" fill="var(--accent)" fill-opacity="0.8"/>
<text x="200" y="221" text-anchor="middle" font-size="14" font-weight="bold" fill="var(--fg)">1</text>
<text x="330" y="175" text-anchor="middle" font-size="14" font-weight="bold" fill="var(--fg)">5</text>
<text x="460" y="62" text-anchor="middle" font-size="14" font-weight="bold" fill="var(--fg)">15</text>
<text x="200" y="262" text-anchor="middle" font-size="12" fill="var(--fg)">候选数 20</text>
<text x="330" y="262" text-anchor="middle" font-size="12" fill="var(--fg)">候选数 100</text>
<text x="460" y="262" text-anchor="middle" font-size="12" fill="var(--fg)">候选数 300</text>
<text x="335" y="288" text-anchor="middle" font-size="12" fill="var(--fg2)">5% 显著水平下期望假阳性 = N × 5% = N/20；候选越多，假宝藏越必然</text>
</svg>
<figcaption>Figure 1.4-1 At the 5% significance level, the expected number of false positives corresponding to the number of candidates 20/100/300 is 1/5/15</figcaption>
</figure>

### Functional verification

**What to verify**: See how a batch test is blocked by multiple test corrections

**Entrance**: Investment Research → Strategy Workbench → Strategy Evolution; Investment Research → Research Bench → Evolution

**How ​​to do it**:

1. Open Strategy Evolution and find the number of variants and "test winning/promotion" records.
2. Look at the three correction results of PBO, DSR, and Reality Check to confirm whether it was intercepted when it failed to pass the line.
3. Back to the main text, think of 262 candidates as one batch of trials rather than 262 independent stories.

**What to look at**: Number of variants, PBO, DSR, Reality Check, and promotion/blocking status; 262 is the batch result, not the page button.

**Bounds**: Don't use the good net worth of a single variant to argue against multiple testing; calibration is about "how many times it was tried."

### References

- Harvey, Liu & Zhu, "… and the Cross-Section of Expected Returns", Review of Financial Studies, 2016 — 316 Factors and the t≥3 Threshold Original Article
- Bailey & López de Prado, "The Deflated Sharpe Ratio: Correcting for Selection Bias, Backtest Overfitting and Non-Normality", Journal of Portfolio Management, 2014 — Sharpe’s Multiple Testing Correction
- Grossman & Stiglitz, American Economic Review, 1980 — Information costs and sources of alpha (echoing m0.1)

### Self-test

1. Testing 200 uncorrelated candidates at the 5% level, how many false positives can be expected?
<details><summary>View answer</summary>
200 × 5% = 10. The false positive expectation increases linearly with more trials.
</details>

2. The core conclusion of Harvey-Liu-Zhu 2016?
<details><summary>View answer</summary>
316 published cross-sectional factors were inventoried; since they are survivors of massive multiple testing, the significance threshold for new factors should be raised from t>2 to t≥3.
</details>

3. How to interpret playbook 0/262?
<details><summary>View answer</summary>
262 play style candidates (24 engine variants + 238 candidates) were all rejected after correction, and the best overall Sharpe was only 0.63 - the engine correctly rejected the weak hypothesis family; the correct response was to change the hypothesis source rather than lower the threshold.
</details>

4. What question does Deflated Sharpe answer?
<details><summary>View answer</summary>
This Sharpe is not unusually high after taking into account the number of trials, sample length, and return skewness kurtosis—the multiple testing corrected version of Sharpe.
</details>

5. Three minimum disciplines for individual researchers to combat multiple testing?
<details><summary>View answer</summary>
Register the number of tests; the threshold is raised according to the number of tests (at least t ≥ 3); discovery and confirmation are separated - the exploratory set rules must be retested on clean samples.
</details>

6. **Variation Migration**: Replace "262 candidates 0 crossing the line" with your own situation - 3 candidates with t>2 ran out on the exploration set. How do you judge whether this is a discovery?
<details><summary>View answer</summary>
Judgment basis: First ask about the total number of registered tests N - the expected false positive at the 5% level is N/20. If N has hundreds of times, 3 "crossing lines" may not exceed the noise baseline; the self-research candidate threshold is at least t≥3, and discovery and confirmation are separated, and must be retested on data that has never participated in the test. The most common mistakes: only reporting the significant ones, not registering the total number of tests, and treating N/20 false positives as treasure. Recommended training: m1.4.
</details>

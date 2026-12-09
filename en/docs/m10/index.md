# Module 10 — Expectations and Roadmap

> Calibrating realistic expectations, the leverage points from a current project to a mature system, and a layered reading list.

---

LLMS index: [llms.txt](/en/llms.txt)

---

> **English edition.** This is a full English translation of the Chinese chapter. Formulas, code, links and figures are unchanged; the Chinese original remains authoritative.

> **Pre-reading background (zero basics)**: This chapter will use "Sharp, retracement, and excess". If you are not familiar with it yet, first read Sections 02 and 04 of [Starting from Zero](/en/docs/zero/). This module first answers:**How ​​to judge whether you are making steady progress or chasing an unrealistic income target?**

The last stop of the course isn't in the code, it's in your expectation management. This module does three things: calibrate realistic expectations (10.1), provide a ranking of leverage points from current projects to mature systems (10.2), and provide a depth-stratified book list and graduation project (10.3).

## 10.1 Realistic expectations for personal quantification: Calibrate the ruler first and then talk about efforts

### learning objectives

- Accept personal quantification Sharpe scale: 1 is acceptable, 1.5 is good, 2 is very strong, 3+ suspect overfitting first.
- Establishing annualized expectations: exceeding 10-15% for 3 consecutive years is already a master
- Treat a 20% retracement as a norm rather than a sign of failure
- Use the organization vs. individual advantages and disadvantages table to determine the playing style that suits you

### text

**Let’s talk about people first.** There are "50% annualized" and "Sharp 3" statements everywhere on the Internet. How much is normal for a person to quantify in a year? This chapter first calibrates three rulers: Sharp, annualized excess, and maximum drawdown, and then discusses the direction of efforts.

If the ruler is not calibrated, all efforts will be spent in the wrong direction.

**First: Sharp Ruler** (m4.1 details its ins and outs):

```
Sharp 1 → Acceptable
Sharp 1.5 → Not bad
Sharp 2 → very strong
Sharp 3+ → Suspect overfitting first, celebrate later
```

3+ is not "stronger". In the sample size and multiple testing environment of personal research (m1.4, m3.5), the first thing to ask is "Is this number the product of backtest bias?" Taking 3+ as an achievable goal will make you unconsciously increase the number of trials and adjust parameters until the curve looks good - that is the standard process of over-fitting.

**Second: Annualized scale. Surplusing 10-15% for 3 years is a master.** Note the two qualifiers. The first is "continuous 3 years": a single year's performance has a huge element of luck, and only three consecutive years will count. The second is "excess": the part that outperforms the benchmark is called alpha, and the beta given to you by the market itself does not count. The "annual doubling" in the media narrative is either a small sample of survivors or an unsustainable lever. Using it as a yardstick will only make you make deformed decisions.

**The third one: Retracement ruler. Drawdowns of 20% are the norm.** It is not a sign of management error, but a mathematical inevitability of volatility: for a portfolio with a double-digit annualized excess and a volatility of about 18%, the probability of hitting −20% in any given year is not low. People who regard the 20% retracement as "the system is broken" will cut off the strategy that should be continued at this position and replace the long-term expectations of the strategy with their own low point; those who regard it as normal will check two things - whether the retracement is within the historical distribution and whether the preset risk control line (m6.5 event circuit breaker) has been triggered - and then continue to execute. The criterion is not the retracement depth itself, but whether it is within the expected distribution.

**Organization vs. Individual Advantages and Disadvantages Table** to help you position your play style:

| Dimension | Organization | Individual |
|------|------|------|
| Data | Paid terminal, tick level, time point database | Free daily starting, backfill pitfalls |
| Manpower | Research/engineering/transaction division of labor and collaboration | One person for the whole stack, bandwidth is a hard constraint |
| Cost and Capacity | The impact cost is significant and the capacity must be limited | No capacity constraints (m9.1) |
| Nature of funds | Application and redemption pressure, quarterly assessment | No redemption, available time for space |
| Compliance | System and internal risk control | It’s up to you to keep the boundaries (m9.4) |
| Emotions | Institutionalized processes isolate emotions | Completely built by system and discipline |

Conclusion: The individual’s winning potential is not in competing with organizations for speed and data, but in**small capacity + medium and low frequency + systematic discipline** - using the capacity advantage of m9.1 to hit corners that organizations cannot enter, and using the "systematic discipline to replace emotions" mentioned by m0.1 to turn disadvantaged items into engineering problems one by one. Once the expectations are calibrated, the routes in the next two sections will make sense.

### Project confirmation

> **Reference project verification**
> The biggest change in the reference project today is not the code, but the expectations. The experience of annihilation in large-scale screening of playbook (detailed by m1/m8) has written "it is normal for most candidates to be rejected" into the expectation; the unification of annualized caliber (detailed by m4) has cleared the scale of "the conclusion will drift if the base is changed". These three rulers are not chicken soup, but are the calibration results of the project in exchange for real testing: if Sharp exceeds 3 years, you will first suspect overfitting, if you exceed 10-15% for 3 years, you will be a master, and if you retrace 20%, it will be normal within the distribution. Accept these numbers first, and you'll have a stable denominator for every engineering decision.

<figure>
<svg viewBox="0 0 640 260" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
  <line x1="30" y1="110" x2="600" y2="110" stroke="var(--fg)" stroke-width="2"/>
  <polygon points="600,104 614,110 600,116" fill="var(--fg)"/>
  <g stroke="var(--fg)" stroke-width="2">
    <line x1="60" y1="104" x2="60" y2="116"/>
    <line x1="190" y1="104" x2="190" y2="116"/>
    <line x1="320" y1="104" x2="320" y2="116"/>
    <line x1="450" y1="104" x2="450" y2="116"/>
    <line x1="575" y1="104" x2="575" y2="116"/>
  </g>
  <g font-size="13" fill="var(--fg)" text-anchor="middle">
    <text x="60" y="94">0.5</text>
    <text x="190" y="94">1</text>
    <text x="320" y="94">1.5</text>
    <text x="450" y="94">2</text>
    <text x="578" y="94">3+</text>
  </g>
  <g fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5">
    <rect x="190" y="128" width="130" height="44" rx="8"/>
    <rect x="320" y="128" width="130" height="44" rx="8"/>
    <rect x="450" y="128" width="125" height="44" rx="8"/>
  </g>
  <rect x="575" y="128" width="45" height="44" rx="8" fill="var(--bg2)" stroke="var(--fg2)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <g font-size="13" text-anchor="middle">
    <text x="255" y="154" fill="var(--accent)">可接受</text>
    <text x="385" y="154" fill="var(--accent)">不错</text>
    <text x="512" y="154" fill="var(--accent)">很强</text>
    <text x="597" y="150" fill="var(--fg)">先怀疑</text>
    <text x="597" y="166" fill="var(--fg)">过拟合</text>
  </g>
  <text x="320" y="235" font-size="12" fill="var(--fg2)" text-anchor="middle">夏普 3+ 先要问的是"这个数字是不是回测偏差的产物"（m1.4 / m3.5）</text>
</svg>
<figcaption>Figure 10.1-1 Personal quantification Sharpe scale: 1 is acceptable, 1.5 is good, 2 is very strong, 3+ suspect overfitting first.</figcaption>
</figure>

### Functional verification

**What to verify**: Calibrate expectations with real indicators instead of setting goals with wishes

**Entrance**: Trading → Simulation performance; Trading → Portfolio management → Performance comparison; Trading → Daily trading briefing

**How ​​to do it**:

1. Open the simulated trading performance and note down the annualization, Sharpe, maximum drawdown and sample length.
2. to portfolio management performance comparisons, and benchmark/equal weight comparisons.
3. Use the realistic ruler in the text to judge whether this level is luck, market environment or ability; if the sample is too short, write "uncertain".

**What to look at**: annualization, Sharpe, maximum retracement, sample length, basis deviation; calibrate first, then talk about effort.

**Boundary**: High Sharpe in a short sample is not proof of ability; don’t use one year’s performance to push ten years of compound interest.

### References

- Antti Ilmanen, "Expected Returns" (Wiley) — A realist overview of expected returns across asset classes, an in-depth version of this section's ruler
- Grinold & Kahn, "Active Portfolio Management" (McGraw-Hill) — Basic Laws of Active Management, 10.2 Theoretical Framework for Leverage Point Sequencing
- Path within the project: `docs/02-规范与标准/CLAUDE-架构速查.md` (authoritative caliber for 9 module comparison)

### Self-test

1. Sharp 3+ Why should we suspect overfitting first?
<details><summary>View answer</summary>
Based on the sample size of personal research and the multiple testing environment, the Sharpe of 3+ is more likely to be the product of backtest bias (large number of tests, parameters adjusted to a good-looking curve); the calibration frameworks of m1.4 and m3.5 both endorse this.
</details>

2. Which two qualifiers are the most critical in "A 10-15% excess for 3 consecutive years is already a master"?
<details><summary>View answer</summary>
"Sustained for 3 years" (a huge amount of luck in a single year) and "excess" (outperforming the benchmark is alpha, not beta).
</details>

3. What is the correct criterion for judging when a 20% retracement occurs?
<details><summary>View answer</summary>
Don't look at the depth itself, but look at two points: whether it is within the historical distribution of the strategy and whether the preset risk control line is triggered; if it is within the distribution and is not triggered, the action is to continue execution.
</details>

4. What are the structural strengths of the individual? What kind of play does it correspond to?
<details><summary>View answer</summary>
No capacity constraints (m9.1); corresponds to the "small capacity + medium and low frequency + systematic discipline" approach, hitting corners that institutions cannot enter due to impact on costs.
</details>

5. **Variation Migration**: Replace the "Sharp 3+ first suspect overfitting" scale with a real record of "Annualized excess by 40%, only ran for one year". How should you read it?
<details><summary>View answer</summary>
Judgment basis: There is a huge element of luck in a single year's performance, and the two qualifiers "continued for 3 years" and "excess" are not satisfied. Don't use the number as a ruler; then ask "how did this number come from" - the sample length, number of trials, and parameter adjustment history have the same origin as the m1.4/m3.5 deviation investigation. The most common mistake: being amazed by the absolute returns and forgetting that the function of the ruler is to calibrate expectations rather than amplify desires. Recommended training: m10.1.
</details>

## 10.2 From Project to System: Evolutionary Route Sorted by Leverage Points

### learning objectives

- Learn to sort your improvement list by "magnification of benefits per unit of effort" rather than by interest
- Understand why the execution funnel transaction rate is the current maximum leverage point
- Understand the significance of stock physical examination supplementation through "L2 strategy 35 have backtest records 0"
- Arrange fundamental factor families, portfolio layer vol targeting, and research log habits into the roadmap

### text

**Let’s talk about people first.** Everyone has a list of improvements, which one should be done first? First do the link that can amplify your existing work as a whole: make orders actually completed, have existing strategies recorded, and make research logs reusable. This chapter is sorted by "revenue amplification times per unit of effort": first fix the loopholes in the implementation link, then expand the signal source, and finally move to the combination layer.

The ranking criterion is not interest, but "the gain amplification factor per unit of effort." Grinold-Kahn's basic laws give the theoretical framework:

```
IR = IC × √BR
```

Symbol: `IR` is the information ratio (annualized excess return of the active portfolio ÷ tracking error, measuring how much excess is gained per unit of active risk); `IC` is the information coefficient (the correlation coefficient between predicted value and actual return, about −1~1; m2’s rank IC is a specific algorithm in factor testing); `BR` It’s breadth, which refers to the number of**independent** bets made in a year—not the number of transactions, but the number of decisions that are unrelated to each other and can independently contribute statistical evidence. Calculation example: IC=0.05, 244 independent bets per year, IR ≈ 0.05×√244 ≈ 0.78; if the bets are highly correlated and the effective BR is only 60, IR drops to 0.05×√60 ≈ 0.39. Reading method: IC doubles, IR doubles; BR quadruples, IR doubles - Expansion is usually cheaper than picking IC, but only if the new bets are truly independent.

Information ratio = information coefficient × square root of depth. It tells us: Improving `IC` (signal quality) is the most expensive lever, while increasing "breadth" (more independent betting opportunities, less realization losses) is the cheaper lever. The following five leverage points are arranged from cheap to expensive based on this logic.

**Leverage point one: Execution funnel transaction rate = maximum leverage point.** Signal → Plan → Commission → Deal is a funnel, with multiplicative losses at each level. What increases the transaction rate is amplifying everything downstream: effective samples, realized returns, and the consistency between backtests and real offers - and there is no need for new factors or new backtests. What is changed is the implementation rate of the same code. It is the cheapest of all levers. Method: Calculate the conversion rate step by step, find out the level with the largest loss (m6.4 has a real case: expired plan items are the biggest blocking point), and add planned TTL, order chasing, and partial transaction processing in a targeted manner.

**Leverage point two: L2 strategy 35 have backtest records and 0 physical examinations have been completed.** This is a problem with existing assets: there are 0 backtest records - without measurement, there is no management. These 35 strategies are all black boxes in terms of priority, volume, and retirement. Physical examination = complete the three-piece set one by one: there is backtesting, there is rating, and there is status. Only after they are completed can they enter the m8.4 life cycle (monitoring, release, and retirement). "No measurement, no management", first install a dashboard on existing assets.

**Leverage point three: Fundamental factor family.**Review conclusion of m8.3: 0/262 crossing the line means that the engine is not broken, but the rule family is weak. The correct response is to change the hypothesis source rather than lower the threshold. The fundamentals field has entered the search space (m8.3), and expanding from volume and price to fundamentals is a natural next step: low frequency of earnings reports means low signal frequency, which correlates with low correlation with existing daily frequency strategies - this also increases the `BR` (independence in breadth) of the portfolio.

**Leverage point four: Combination layer vol targeting.** The volatility targeting of m5.3 needs to be upgraded from the single strategy to the combination layer: `仓位 = 目标波动 / 实现波动`, and volatility budget allocation is done at the combination layer. m1.1 talked about the volatility drag of σ²/2 - suppressing portfolio volatility is a free lever that directly increases long-term compound interest, and the changes are concentrated in one module at the portfolio layer.

**Leverage point five: Study journaling habits.** m8's idea flywheel and research cycle are the premise of "the system has memory". The log turns every falsification into an asset (m9.3), so that you don’t have to repeat the detours you made today three months later. This lever is the cheapest and most overlooked because it doesn’t require coding.

The sorting principle is one sentence: first fill the holes in the implementation layer (funnel, physical examination, log), then expand the signal layer (fundamental family), and finally move to the combination layer (vol targeting) - cheap levers are fully used first, and expensive levers are carefully calculated.

### Project confirmation

> **Reference project verification**
> These five leverage points are the actual sequencing of the reference project's current roadmap. The current status of the physical examination is shocking but honest: 35 L2 strategies, 0 with backtest records - these 35 must be completed one by one for backtesting, ratings, and status before we can talk about management; the transaction rate of the execution funnel is the biggest blocking point in the entire link (m6.4 case: 94% of the plan items have expired), and statistics on hidden points and conversion rates are the next step. On the research side, the fundamental/market value/dividend fields have entered the hypothesis search space (the final decision of m8.3), and the combination layer vol targeting has taken shape in the three-trend combination experiment of m5.3. Each item on the roadmap corresponds to a proven method for a module - the system is not a reinvention of the system, but a twist on existing pipelines to achieve greater flow rates.

<figure>
<svg viewBox="0 0 640 240" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="m10f2a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="var(--fg2)"/>
    </marker>
    <marker id="m10f2b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="var(--fg)"/>
    </marker>
  </defs>
  <circle cx="55" cy="122" r="9" fill="var(--ok)"/>
  <text x="55" y="154" font-size="12" fill="var(--fg)" text-anchor="middle">当前位置</text>
  <line x1="66" y1="122" x2="80" y2="122" stroke="var(--fg)" stroke-width="1.5" marker-end="url(#m10f2b)"/>
  <g fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5">
    <rect x="90" y="92" width="88" height="60" rx="8"/>
    <rect x="196" y="92" width="88" height="60" rx="8"/>
    <rect x="302" y="92" width="88" height="60" rx="8"/>
    <rect x="408" y="92" width="88" height="60" rx="8"/>
    <rect x="514" y="92" width="88" height="60" rx="8"/>
  </g>
  <g stroke="var(--fg2)" stroke-width="1.5">
    <line x1="180" y1="122" x2="192" y2="122" marker-end="url(#m10f2a)"/>
    <line x1="286" y1="122" x2="298" y2="122" marker-end="url(#m10f2a)"/>
    <line x1="392" y1="122" x2="404" y2="122" marker-end="url(#m10f2a)"/>
    <line x1="498" y1="122" x2="510" y2="122" marker-end="url(#m10f2a)"/>
  </g>
  <g font-size="13" fill="var(--accent)" text-anchor="middle">
    <text x="134" y="84">①</text>
    <text x="240" y="84">②</text>
    <text x="346" y="84">③</text>
    <text x="452" y="84">④</text>
    <text x="558" y="84">⑤</text>
  </g>
  <g font-size="12" fill="var(--fg)" text-anchor="middle">
    <text x="134" y="118">执行漏斗</text>
    <text x="134" y="136">成交率</text>
    <text x="240" y="118">L2 策略</text>
    <text x="240" y="136">体检补齐</text>
    <text x="346" y="118">基本面</text>
    <text x="346" y="136">因子族</text>
    <text x="452" y="118">组合层</text>
    <text x="452" y="136">vol targeting</text>
    <text x="558" y="118">研究日志</text>
    <text x="558" y="136">习惯</text>
  </g>
  <g font-size="12" fill="var(--fg2)" text-anchor="middle">
    <text x="134" y="170">实现层</text>
    <text x="240" y="170">实现层</text>
    <text x="346" y="170">信号层</text>
    <text x="452" y="170">组合层</text>
    <text x="558" y="170">实现层</text>
  </g>
  <text x="134" y="188" font-size="12" fill="var(--accent)" text-anchor="middle">最大杠杆点</text>
  <text x="345" y="208" font-size="12" fill="var(--fg2)" text-anchor="middle">排序原则：便宜的杠杆先拉满，贵的杠杆精打细算</text>
  <line x1="90" y1="220" x2="600" y2="220" stroke="var(--fg2)" stroke-width="1.5" stroke-dasharray="6 4" marker-end="url(#m10f2a)"/>
</svg>
<figcaption>Figure 10.2-1 Evolutionary route starting from the current position: Execution funnel transaction rate → L2 physical examination completion → Fundamental factor family → Combination layer vol targeting → Research log habits</figcaption>
</figure>

### Functional verification

**What to verify**: Find bottlenecks by research → execution → risk control → operation and maintenance, sort by leverage points

**Entrance**: Investment Research → Research Bench → Today’s Conclusion/Evolution; Investment Research → Strategy Workbench → Strategy Evolution/Online Physical Examination; Settings → System Health

**How ​​to do it**:

1. Look at the research desk to see where it is stuck today: no ideas, no verification, no funds to close the loop, and still no execution.
2. Go to the strategy evolution/online physical examination to see the strategy quality and promotion bottlenecks.
3. Check the system health to see if the pipeline is lagging behind; sort the bottlenecks by "impact × modifiable".

**What to look at**: The status of research, execution, risk control, and operation and maintenance; don’t try evenly, fix the most stuck link first.

**Boundary**: The roadmap is not a feature list; solve bottlenecks first, then stack modules.

### References

- Grinold & Kahn, "Active Portfolio Management" (McGraw-Hill) — Basic law IR = IC×√BR, the theoretical framework for leverage point ranking
- Marcos López de Prado, "Advances in Financial Machine Learning" (Wiley) — A reference book on process engineering
- Path within the project: `src/backend/app/services/rs/playbook/` (inspection assembly line), `docs/04-架构决策记录/` (ADR-046/049/051/052, research engineering decision record)

### Self-test

1. Why is execution funnel close rate the "maximum leverage point"?
<details><summary>View answer</summary>
Each level of the funnel is a multiplicative loss; increasing the transaction rate amplifies everything downstream (valid samples, realized profits, backtesting and real offer consistency), and does not require new factors and new backtesting - changing the implementation rate of the same code is the cheapest leverage.
</details>

2. What management issues does "35 L2 strategies have backtest records and 0" indicate?
<details><summary>View answer</summary>
Existing assets cannot be managed without measurement: priority, release, and retirement are all black boxes. Physical examination = complete backtesting, ratings, and status one by one before entering into life cycle management.
</details>

3. Why are fundamental factor families worthy of being the next step in the signaling layer?
<details><summary>View answer</summary>
The conclusion of m8.3 is to change the source of assumptions instead of lowering the threshold; the frequency of fundamental signals is low and related to the existing daily frequency volume and price strategy, while increasing the independence of portfolio bets (the breadth term in the basic law).
</details>

4. What is the ordering principle?
<details><summary>View answer</summary>
First fill the holes in the implementation layer (funnel transaction rate, stock physical examination, research log), then expand the signal layer (fundamental factor family), and finally move to the combination layer (vol targeting); cheap leverage is filled first.
</details>

5. **Variation Migration**: Replace the judgment that "the transaction rate is the biggest blocking point" with the fact that your funnel's step-by-step conversion rate is not low, but the signal IC is low all year round. How should you rearrange the leverage points?
<details><summary>View answer</summary>
Judgment basis: According to `IR = IC × √BR` Attribution - When achieving no leakage and the bottleneck is signal quality, the cheaper leverage is to expand the breadth first (more independent betting opportunities, such as low-frequency signals related to low daily frequency volume and price), rather than continuing to optimize the funnel; improving IC is the most expensive lever, so be careful with your calculations. Most common mistake: Arranging lists by interest or by "most expensive = most important". Recommended training: m10.2.
</details>

## 10.3 Three-layer book list and graduation project: install the course into your system

### learning objectives

- Arrange the book list according to the three levels of entry/advanced/depth, not according to "looks advanced"
- Know which level of problems each book solves, and choose books based on current pain points
- Calibrating the Bias of "Textbook Simplified Version" Using Original Proceedings
- Use a graduation project to implement the course back to the reference project
- Ability to use four items of special qualification evidence and comprehensive acceptance to review a graduation work

### text

**Let’s talk about people first.** The more books in the list, the better, and the bigger the graduation project, the better. This chapter gives you a three-tiered book list and an acceptable graduation project, so that the course ends up in your own research file, rather than just "finished".

The booklet has three levels, each of which solves one level of problems.

**Entry level (build map first):**

- Rishi K. Narang, "Inside the Black Box" (Wiley) - A panoramic map of the quantitative industry: how alpha production, risk management, and execution work together to establish an "institutional perspective"
- Ernest Chan, "Quantitative Trading" (Wiley) - a personal roadmap for building a quantitative business from scratch, most relevant to the reader profile of this course
- Gareth James et al., "An Introduction to Statistical Learning" - Basics of Statistical Learning, free electronic version official website statlearning.com, mathematical foundation of m1/m7

**Advanced level (complementary methodology):**

- Marcos López de Prado, "Advances in Financial Machine Learning" (Wiley) - Backtesting science, meta-annotation, Purged K-Fold; the theoretical origin of m3/m7
- Grinold & Kahn, "Active Portfolio Management" (McGraw-Hill) - The basic law of active management IR = IC×√BR, the foundation of portfolio theory
- Antti Ilmanen, "Expected Returns" (Wiley) — A realist overview of expected returns across asset classes, a deeper version of 10.1 Expectations Calibration
- Stefan Jansen, "Machine Learning for Algorithmic Trading" (Packt) - a complete engineering book on ML for trading, supporting code repository stefan-jansen/machine-learning-for-trading

**Depth level (read the original paper, calibrate the simplified version):** The "textbook conclusion" of each chapter of this course has an original source. The meaning of reading the paper is to calibrate the conditions and traps that are omitted in the textbook:

| Paper | Source/Year | Corresponding module |
|------|-----------|----------|
| Markowitz, "Portfolio Selection" | Journal of Finance, 1952 | m5.1 Portfolio and Diversification |
| Kelly, "A New Interpretation of Information Rate" | Bell System Technical Journal, 1956 | m5.2 Kelly's formula |
| Grossman & Stiglitz, "On the Impossibility of Informationally Efficient Markets" | American Economic Review, 1980 | The theoretical foundation of m0.1 Alpha |
| Fama & French (two articles) | Journal of Financial Economics, 1992 / 1993 | m2.1 CAPM cross-section and three factors |
| Jegadeesh & Titman, "Returns to Buying Winners and Selling Losers" | Journal of Finance, 1993 | m2.1 Momentum, m9.3 Micro-falsification |
| Carhart, "On Persistence in Mutual Fund Performance" | Journal of Finance, 1997 | m2.1 four-factor model |
| Harvey, Liu & Zhu | Review of Financial Studies, 2016 | m1.4 factor zoo with t≥3 |
| Bailey & López de Prado, Deflated Sharpe | Journal of Portfolio Management, 2014 | m3.5 Sharpe’s overfitting correction |
| Bailey et al., PBO | Journal of Computational Finance, 2017 | m3.5 backtest overfitting probability |
| Kelly & Xiu, "Financial Machine Learning" | 2023 Overview | m7.1 ML and Asset Pricing Panorama |

Reading method: The third level is not a sequential reading. At the entry level, read one book each to build a map; at the advanced level, choose according to the current pain points (AFML for backtesting, Ilmanen for expected pain); one article per week for the in-depth level, write three lines of notes in the research log after reading.

The last step is**Graduation Project** - put the course back into the reference project and choose one of the four (if you have done [Throughout the Practical Line](/en/docs/lab/), A and C already have semi-finished products: just move the entry script and inspection report to the market data of the reference project; if there is no database, continue to use offline CSV):

- A: Make m2’s eight-step process into a reusable inspection template (notebook or CLI)
- B: Create a step-by-step focus and conversion rate dashboard for the execution funnel (implementation of leverage point 1 in 10.2)
- C: Reproduce the complete test report of the momentum factor on the market data of the reference project (including t≥3 threshold and post-cost test); if there is no database, use offline CSV
- D: Add a monthly falsification report to the research cycle (implementation of 10.2 Leverage Point Five)

Deliver a reproducible record in a unified manner: including data or event sources, operation entrances, results, conclusions and subsequent review conditions, and register them in the research log. Statistical test values ​​are only one type of evidence: topics (A, C) that are concluded with statistical judgments are required; the execution funnel board (B) provides event definitions, denominators, step-by-step transformations, and untransaction paths; and the monthly falsification report (D) provides registration assumptions, expiration evidence, and decision records. Specific qualifying evidence for each topic:

| Topic selection | Minimum qualifying evidence |
|---|---|
| A factor test template | The same entrance can rerun an input, record the factor direction, sample segmentation, statistical test and cost test, and output a clear judgment |
| B Execution Funnel Kanban | Define events, denominators, observation intervals and state calibers, use the same batch of samples to manually calculate a step-by-step transformation, and explain at least one untransacted path |
| C Momentum Factor Report | State the sample, benchmark, statistical criteria and cost assumptions, give out-of-sample and after-cost results, and document support, rejection, or insufficient evidence |
| D Monthly falsification report | Has registered assumptions, expiration evidence, decision rules and review records to explain a choice of continued observation, suspension or retirement |

Finally, there is**Comprehensive Acceptance** - the six abilities (statistical judgment, research design, signal backtesting, portfolio risk, execution operation and maintenance, review and migration) have all reached the independent level, and only if the following four items are passed, the mastery goal of the course can be determined:

1. **Reproduction**: The reviewer can reproduce the key output according to the data version, parameters and operation steps in your file.
2. **Response**: Explain why the benchmark, sample split, cost model and risk control threshold were chosen, and provide evidence that would overturn the conclusion.
3. **Fault Diagnosis**: Independently locate a key failure in a given abnormal case—future information entering features, missing fees, or position and transaction mismatch—and use a retest to demonstrate the repair effect.
4. **Migration**: Bring the method to an unseen sample and change a condition in the holding period, fee or transaction constraint; state the expected changes in advance, and use the new results afterwards to explain whether the original conclusion can be retained. When the policy is falsified, offline replay can still be used to complete the combination and execution verification after recording the rejection basis, and indicate that the replay only verifies system behavior.

The timing of the data is unclear, the out-of-sample selection is contaminated, key expenses are missed, and the transactions do not match the ledger - any occurrence must be corrected and passed re-inspection. The acceptance, rejection or suspension of a strategy will always be based on the evidence.

### Project confirmation

> **Reference project verification**
> The order of chapters in this course is organized in the order of reference projects: the foundation of statistics corresponds to the historical lessons of performance caliber, the science of backtesting corresponds to forward-looking and cost accidents, and research engineering corresponds to the idea flywheel and decommissioning mechanism - the book list can therefore be directly mapped to the project code: wherever you read the AFML chapter, go to see the corresponding implementation of `src/backend/app/services/rs/playbook/`, and after reading the basic laws of Grinold-Kahn, go to the position gate of m5 to find the implementation. The key points and monthly falsification reports corresponding to Graduation Projects B and D are exactly the items (10.2) that have been scheduled on the project roadmap - do it directly after learning, not simulation questions.

### Functional verification

**What to verify**: Choose a graduation project and use the scoring sheet to complete the course

**Entrance**: Course homepage, functional map, actual battle line

**How ​​to do it**:

1. Choose your weakest module from the functional map as the direction of your graduation project.
2. Open the score sheet for the live line and confirm the deliverables and acceptance criteria.
3. Put course links, research files and review records in one place to form your own system.

**What to see**: Graduation project topic, deliverables, rubrics, research files; there is no product button in this section.

**Boundary**: Graduation project is not about reading the course again; it is about going through the chain of evidence with a real problem.

### References

- [《An Introduction to Statistical Learning》](https://www.statlearning.com) — Statistical Learning free electronic version official website
- [stefan-jansen/machine-learning-for-trading](https://github.com/stefan-jansen/machine-learning-for-trading) — ML4T full book code repository
- [microsoft/qlib](https://github.com/microsoft/qlib) — An open source reference for advanced coding practices
- [vnpy](https://github.com/vnpy/vnpy) — Open source reference for trading system and execution layer
- Path within the project: `docs/01-开发指南/` (Development Guide), `docs/02-规范与标准/CLAUDE-架构速查.md` (9 module architecture caliber)

### Self-test

1. What problems do the three layers of book lists solve?
<details><summary>View answer</summary>
A map of introductory layer-building industries and methods; advanced layer-by-layer research methodologies (backtesting science, combination theory, expectation management, ML engineering); in-depth layer-reading of original papers to calibrate the conditions and pitfalls omitted in the simplified version of the textbook.
</details>

2. Why does the depth layer read the original paper instead of just the textbook?
<details><summary>View answer</summary>
The "conclusion version" of the textbook omits the prerequisites and applicable boundaries of the original paper; returning to the original text can calibrate these deviations (for example, Harvey-Liu-Zhu's t≥3 is the conclusion of multiple testing correction, not a universal threshold).
</details>

3. What leverage points or modules do the four graduation project topics correspond to?
<details><summary>View answer</summary>
A corresponds to the eight-step process of m2; B corresponds to 10.2 leverage point one (execution funnel buried point); C corresponds to the factor test of m2/m9 (complete falsification of the momentum factor); D corresponds to 10.2 leverage point five (research log and monthly falsification report).
</details>

4. What are the unified acceptance criteria for graduation projects?
<details><summary>View answer</summary>
A unified delivery of reproducible records (source/entry/result/conclusion/reexamination conditions) + special evidence for topic selection is required. Graduation requires passing the comprehensive acceptance of four items (reproduction/defense/fault diagnosis/migration).
</details>

5. **Variation Migration**: Replace "make a graduation project for yourself" with "review classmates' graduation works". How do you check whether it has passed the comprehensive acceptance?
<details><summary>View answer</summary>
Judgment basis: one by one according to the four comprehensive acceptance items - recurrence (can the key output be recovered using the data version, parameters and steps in his file), defense (can the selection of benchmark/sample segmentation/cost model/risk control threshold be explained and evidence that will overturn the conclusion can be cited), fault diagnosis (can a key failure be independently located and a re-inspection is used to demonstrate the repair), migration (can the original conclusion be retained after changing conditions); at the same time, compare the special qualified evidence of the selected topic (clear judgment of A, B The denominator and untransacted path of , the out-of-sample and after-cost results of C, the review record of D). The most common mistake: only looking at the result numbers without verifying reproducibility. Recommended practice: m10.3.
</details>

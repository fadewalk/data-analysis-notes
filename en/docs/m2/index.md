# Module 2 — Factor Research

> From CAPM to the factor zoo, IC and layered tests, the standard research workflow, and a real engineering incident.

---

LLMS index: [llms.txt](/en/llms.txt)

---

> **English edition.** This is a full English translation of the Chinese chapter. Formulas, code, links and figures are unchanged; the Chinese original remains authoritative.

> **Pre-reading background (zero basis)**: This chapter will use "revenue, benchmark, beta, alpha". If you are not familiar with it yet, first read Sections 04, 07, and 08 of [Starting from Zero](/en/docs/zero/). This chapter first answers a question:**Why do some people only make money in the market for the same stock, while others can make money outside the market?**

Factor research is the core technique of quantitative research. This module gives the pedigree (2.1), inspection indicators (2.2), standard process (2.3) and a real engineering accident (2.4), and aligns it with the playbook pipeline in the reference project.

## 2.1 Factor Model Lineage: From CAPM to Factor Zoo

### learning objectives

- First explain CAPM in your own words: what problem it wants to solve, what β and α are, and why it is not enough
- Draw the main line of evolution from CAPM → FF3 → Carhart → FF5, and know what is added at each step
- Understand the relationship between "factor zoo" (316+ published factors) and multiple testing (undertaken from m1.4)
- Establish the definition of "α factor = residual that cannot be explained by the style factor"
- Learn to use the regression framework to determine whether your candidate is just exposed in style

### text

**Let’s talk about people first.** A stock you bought rose by 20%. Is this because the market as a whole is rising, or is it really rising more than the market? The Capital Asset Pricing Model (CAPM) is the first ruler used to separate these two things: it first calculates "how much you should have earned by taking the market risk", and only the extra part can be used.

> **Let’s talk about the background first (what exactly is CAPM talking about):** If the words “market portfolio”, “risk premium” and “β” are still unfamiliar, go back to [Before you start | Terminology and Background](/en/docs/m00/#术语与背景) and read a page of the human version; below, we will put CAPM back to the era of its birth.

**CAPM is the abbreviation of Capital Asset Pricing Model, which is called capital asset pricing model in Chinese.** Before it appeared, everyone talked about "high risk, high return", but no one could tell clearly: what kind of risk should be compensated and how much should be compensated. CAPM was the first computable answer given by Sharpe, Lintner, Mossin and others in the 1960s.

It first conducted a thought experiment:**Suppose everyone in the market takes the same "market portfolio" - that is, a large portfolio of all stocks in proportion to their market value - then a certain stock is more sensitive than the market, how much more expected return should it give you?**

CAPM has only one answer:**You can only get compensation for "market risks that cannot be diversified"; the market does not pay for individual stock risks that can be diversified by buying more stocks.**

This sentence can be broken down into a formula:

`r_i − r_f = α + β·(r_m − r_f) + ε`

- `r_i`: return of stock i; `r_f`: risk-free interest rate;
- `r_m`: The income of the market portfolio is often replaced by broad-based indexes such as CSI 300 and CSI 500 in practice;
- `r_m − r_f`: Market risk premium - the additional compensation the market gives you for taking on market risks;
- `β`: The stock’s sensitivity to the market. `β = 1.2` means that for every 1% increase in the market, it expects an additional 1.2% increase; for every 1% market decrease, it also expects an additional 1.2% decrease. β is not "total risk", but "the extent to which it moves with the market";
- `α`: Average return that cannot be explained by the market. Positive α refers to “the portion exceeding market risk compensation”; negative α refers to “taking on market risks but not even receiving market compensation”;
- `ε`: Residual error, random fluctuations that cannot be explained by α on a specific day.

Strictly speaking, CAPM describes the equilibrium relationship between**expected returns**, not the actual returns every day; in the real market, only historical returns can be used to regress and estimate α and β, so the estimated values ​​themselves contain errors.

**An example of being able to calculate by hand.** The risk-free interest rate is 2%, the market expected return is 10%, and β = 1.2 for a certain stock. CAPM says it should give you `2% + 1.2 × (10% − 2%) = 11.6%`. If it actually annualizes 14% over the long term, the extra `2.4%` is a candidate for α; if it's only 9%, it's negative α. Pay attention to the word "candidate": α also depends on the sample length, t value, and whether the small market capitalization/value style is at work, not just on this difference.

**Assumptions for CAPM.** Everyone has the same information and the same expectations; only look at expected returns and fluctuations; you can borrow unlimited money at the risk-free interest rate; there are no taxes and transaction costs; the market portfolio includes all assets. None of these assumptions hold true in reality, so CAPM is not the truth, just a benchmark.

**Why it's not enough.** Empirical evidence quickly found that small-capitalization stocks outperformed large-capitalization stocks in the long run, and low-valuation stocks outperformed high-valuation stocks in the long run. CAPM cannot be explained by a β. This is not to say that CAPM is wrong, but that "only using the market as a ruler" is not enough. The subsequent multi-factor model is to add a few rulers next to this ruler.

<figure>
<svg viewBox="0 0 680 226" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="策略收益分解：无风险利率、市场贝塔、风格、阿尔法和噪声">
  <title>策略收益分解</title>
  <desc>一条策略的收益可以粗拆成无风险利率、市场贝塔收益、风格收益、阿尔法和噪声五块；阿尔法只是扣掉前面几块后剩下的部分。</desc>
  <text x="40" y="26" font-size="14" font-weight="bold" fill="var(--fg)">一条策略的收益，可以粗拆成五块</text>
  <rect x="40" y="48" width="80" height="48" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <rect x="120" y="48" width="210" height="48" fill="var(--accentSoft)" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="330" y="48" width="130" height="48" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <rect x="460" y="48" width="110" height="48" fill="var(--accentSoft)" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="570" y="48" width="70" height="48" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="80" y="77" text-anchor="middle" font-size="12" fill="var(--fg)">无风险</text>
  <text x="225" y="70" text-anchor="middle" font-size="12" font-weight="bold" fill="var(--fg)">β × 市场溢价</text>
  <text x="225" y="87" text-anchor="middle" font-size="11" fill="var(--fg2)">市场给的</text>
  <text x="395" y="70" text-anchor="middle" font-size="12" font-weight="bold" fill="var(--fg)">风格收益</text>
  <text x="395" y="87" text-anchor="middle" font-size="11" fill="var(--fg2)">小盘/价值/动量</text>
  <text x="515" y="70" text-anchor="middle" font-size="12" font-weight="bold" fill="var(--fg)">α</text>
  <text x="515" y="87" text-anchor="middle" font-size="11" fill="var(--fg2)">自己剩下的</text>
  <text x="605" y="70" text-anchor="middle" font-size="12" fill="var(--fg)">噪声</text>
  <text x="605" y="87" text-anchor="middle" font-size="11" fill="var(--fg2)">ε</text>
  <text x="40" y="126" font-size="12" fill="var(--fg2)">总收益 = 无风险利率 + 市场风险补偿 + 风格补偿 + α + 噪声</text>
  <rect x="40" y="148" width="600" height="52" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="340" y="170" text-anchor="middle" font-size="12" fill="var(--fg)">α 不是“总收益”，是扣掉市场、风格之后仍然显著的平均残差</text>
  <text x="340" y="189" text-anchor="middle" font-size="11" fill="var(--fg2)">所以看到“年化 30%”先别激动：先问 β 多大、风格暴露多少、α 的 t 值多少</text>
</svg>
<figcaption>Figure 2.1-1 Strategy income decomposition: first deduct the risk-free rate, then deduct the market β, then deduct the style, and the rest is α</figcaption>
</figure>

#### From CAPM to multifactor: What is being added at each step?

The factor model answers a question:**What systematic variables can explain the return differences of different stocks at the same point in time?** The main line of evolution is not "the more complex and advanced the model is", but rather to add a factor every time a stable pattern that cannot be explained by CAPM is found.

- **CAPM (1960s)**: Market factors only. It says that the difference in returns comes only from the sensitivity to market fluctuations, β. The model is `r_i − r_f = α + β·(r_m − r_f) + ε`. The four returns must be of the same frequency and unit.
- **Fama-French three factors (1992/1993, JFE)**: CAPM cannot explain small market capitalization and value stocks, so two factors are added.**SMB** (Small Minus Big, small minus big) is the combined return of "buying small market capitalization and selling large market capitalization";**HML** (High Minus Low, high minus low) is the combined return of "buying high book-to-market ratio and selling low book-to-market ratio". Book-to-market ratio = Net assets ÷ Market capitalization. A high ratio is generally called a value stock, while a low ratio is generally called a growth stock.
- **Carhart Four Factors (1997)**: Add momentum**UMD** (Up Minus Down, winners minus losers), buy the good ones and sell the bad ones in the past 3–12 months. The theoretical basis is the earnings continuation phenomenon of Jegadeesh-Titman 1993.
- **Fama-French Five Factors (2015)**: Add profit**RMW** (Robust Minus Weak, high profits reduce profits) and investment**CMA** (Conservative Minus Aggressive, low investment expansion minus high investment expansion) to FF3.
- **Factor Zoo**: Harvey-Liu-Zhu (2016) counted**316** published factors - size, value, momentum, volatility, liquidity, analysts, macro sensitivity... This number itself is a wake-up call for multiple testing (m1.4): many of the academically "significant" factors are just survivors of repeated trials from the same data.

<figure>
<svg viewBox="0 0 680 258" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="因子模型演化：CAPM、Fama-French 三因子、Carhart 四因子、Fama-French 五因子">
  <title>因子模型演化</title>
  <desc>从 CAPM 的市场 beta，到 FF3 增加规模与价值，到 Carhart 增加动量，再到 FF5 增加盈利与投资；每加一个因子，就多一种市场之外的收益解释。</desc>
  <defs>
    <marker id="m21arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="var(--accent)"/>
    </marker>
  </defs>
  <text x="28" y="26" font-size="14" font-weight="bold" fill="var(--fg)">从一把尺到一套尺：因子模型演化</text>
  <rect x="24" y="52" width="140" height="100" rx="8" fill="var(--bg2)" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="94" y="76" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--fg)">CAPM</text>
  <text x="94" y="96" text-anchor="middle" font-size="11" fill="var(--fg2)">1960s</text>
  <text x="94" y="118" text-anchor="middle" font-size="12" fill="var(--fg)">市场 β</text>
  <text x="94" y="138" text-anchor="middle" font-size="11" fill="var(--fg2)">只补偿市场风险</text>
  <rect x="188" y="52" width="140" height="100" rx="8" fill="var(--bg2)" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="258" y="76" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--fg)">FF3</text>
  <text x="258" y="96" text-anchor="middle" font-size="11" fill="var(--fg2)">1992/1993</text>
  <text x="258" y="118" text-anchor="middle" font-size="12" fill="var(--fg)">+ SMB + HML</text>
  <text x="258" y="138" text-anchor="middle" font-size="11" fill="var(--fg2)">规模 + 价值</text>
  <rect x="352" y="52" width="140" height="100" rx="8" fill="var(--bg2)" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="422" y="76" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--fg)">Carhart</text>
  <text x="422" y="96" text-anchor="middle" font-size="11" fill="var(--fg2)">1997</text>
  <text x="422" y="118" text-anchor="middle" font-size="12" fill="var(--fg)">+ UMD</text>
  <text x="422" y="138" text-anchor="middle" font-size="11" fill="var(--fg2)">动量</text>
  <rect x="516" y="52" width="140" height="100" rx="8" fill="var(--bg2)" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="586" y="76" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--fg)">FF5</text>
  <text x="586" y="96" text-anchor="middle" font-size="11" fill="var(--fg2)">2015</text>
  <text x="586" y="118" text-anchor="middle" font-size="12" fill="var(--fg)">+ RMW + CMA</text>
  <text x="586" y="138" text-anchor="middle" font-size="11" fill="var(--fg2)">盈利 + 投资</text>
  <line x1="164" y1="102" x2="184" y2="102" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#m21arrow)"/>
  <line x1="328" y1="102" x2="348" y2="102" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#m21arrow)"/>
  <line x1="492" y1="102" x2="512" y2="102" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#m21arrow)"/>
  <rect x="24" y="178" width="632" height="56" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="340" y="201" text-anchor="middle" font-size="12" font-weight="bold" fill="var(--fg)">共同逻辑：风格暴露 × 风格收益 + α + 噪声</text>
  <text x="340" y="221" text-anchor="middle" font-size="11" fill="var(--fg2)">每加一个因子，就多一把解释收益的尺；α 是所有这些尺都解释完之后，仍然显著的那部分</text>
</svg>
<figcaption>Figure 2.1-2 Factor model evolution: CAPM → FF3 → Carhart → FF5; it is not that the more complex the model, the better, but that each ruler must have empirical and economic explanations</figcaption>
</figure>

Vernacular intuition: Style factors are the "public explanatory variables" of the market, like a shared instruction manual. The return of any strategy can be broken down into "style exposure × style return + residual". The part of the residual that is significantly positive is called α**. The purpose of personal factor mining is not to create another SMB, but to find the sources of residuals that cannot be explained by style: A-share unique system (m9), Dragon and Tiger List behavior, announcement rhythm, capital structure, etc.

The regression framework is a decision tool:

```
r_strategy − r_f = α + β_1·MKT + β_2·SMB + β_3·HML + β_4·UMD + ε
```

This is a multiple regression: The left side is the excess return of the strategy over the risk-free rate; `MKT`, `SMB`, `HML`, and `UMD` are the returns of the four style factors of market, size (small minus large), value (high book-to-market ratio minus large), and momentum (winners minus losers) respectively; `β_1…β_4` is the strategy’s exposure to each style, `α` is the average return that cannot be explained by the four styles, and `ε` is the residual. For example: `β_2 = 0.8` means that the strategy is heavily exposed to the small-cap style. It will be carried away in years when small-caps outperform, and dragged away in years when small-caps underperform. At this time, even if `α` is positive, this style income must be deducted first before talking about "skills".

Judgment discipline:**α’s t≥2 (self-research candidate recommendation t≥3, undertaking m1.4) and it is economically feasible** is worthy of entering the standard eight-step process (2.3). If t is not enough, or all α is eaten up by the style item, it means that what you dug up is just a vest with a different style.

### Project confirmation

> **Reference project verification**
> The gate design of the reference project research line (`src/backend/app/services/rs/playbook/`) naturally has orthogonal thinking: in addition to self-test, the candidate play must also answer "What do you explain more than the existing factor system?" 0/262 One of the conclusions of the review of that battle (m1.4) is to change the source of assumptions - including fundamentals, market capitalization, and dividend fields into the search space is essentially expanding the candidate sources of "residuals that cannot be explained by style" instead of digging through the old fields under different names (see ADR-044 and ADR-046 for related architectural decisions).

### Functional verification

**What to verify**: Put a factor into the factor spectrum and see what type of return it explains

**Entrance**: Investment Research → Factor Workbench → Factor Dictionary/Factor Arena; Stock Selection → Factor Stock Selection

**How ​​to do it**:

1. Open a factor in the factor dictionary to see its definition, classification and direction.
2. Go to the factor arena to do a side-by-side comparison to see its correlation with classic factors/other factors.
3. Open factor stock selection, see which factors are at play in the current stock selection results, and determine whether it is α or style exposure.

**What to look at**: Factor definition, classification, correlation, factor exposure of stock selection results; don’t just look at single-factor IC.

**Boundary**: The factor model is projection, not causation; the page can tell you "what it is like", but cannot tell you "why".

### References

- Fama & French, "The Cross-Section of Expected Stock Returns", Journal of Finance, 1992 — Cross-sectional evidence on size and book-to-market ratios
- Fama & French, "Common Risk Factors in the Returns on Stocks and Bonds", Journal of Financial Economics, 1993 — Original text on the three-factor construction
- Jegadeesh & Titman, "Returns to Buying Winners and Selling Losers: Implications for Market Efficiency", Journal of Finance, 1993 — Original paper on the momentum effect
- Harvey, Liu & Zhu, Review of Financial Studies, 2016 — 316 Factors and Factor Zoo
- [microsoft/qlib](https://github.com/microsoft/qlib) — Microsoft’s open source quantitative research framework, factor calculation and model pipeline can be compared and learned

### Self-test

1. In your own words: What are β and α of CAPM? Why doesn't a high beta mean "the strategy must make more money"?
<details><summary>View answer</summary>
β is the sensitivity of the asset to market fluctuations. It only describes the "degree of movement with the market" and does not describe the total risk and does not guarantee returns; α is the average excess return remaining after deducting market risk compensation. A high β only means that when the market rises and falls, it amplifies more, and when the market falls, losses also amplify; only if α is significantly positive, it means that there is more than the market compensation.
</details>

2. What factors are added from CAPM to FF5?
<details><summary>View answer</summary>
CAPM only has market factors; FF3 adds size SMB and value HML; Carhart adds momentum UMD; FF5 adds profit RMW and investment CMA.
</details>

3. What is the strict definition of "alpha factor"?
<details><summary>View answer</summary>
After regressing the existing style factors, the intercept α is significantly positive (self-study candidate suggestion t ≥ 3) and the source of the residuals makes sense with economic logic; the return explained only by style exposure is not α.
</details>

4. What does the Factor Zoo (316+ factors) mean for individual researchers?
<details><summary>View answer</summary>
Two meanings: First, a large number of "discovered" factors represent known style exposures, and individual candidates must first be orthogonal to them; second, the number 316 itself is the survivor size of multiple tests (m1.4), reminding you that your threshold is higher.
</details>

5. **Variation transfer**: Change the judgment of "whether α is significant" to - the regression shows that the t value of α crosses the line, but the β of SMB is very large. How do you tell if this counts as an alpha factor?
<details><summary>View answer</summary>
Judgment basis: Under the regression framework `r_strategy − r_f = α + β_1·MKT + β_2·SMB + … + ε`, α is the residual that cannot be explained by the style factor; a large β_smb indicates that the majority of returns come from small market capitalization style exposure - the discipline requirement for determination is "t≥2 (self-research candidate t≥3) and it is economically reasonable", and only style exposure is not α. The most common mistake: focusing only on the significance of α without examining the style composition and economic logic of each β. Recommended training: m2.1.
</details>

## 2.2 Factor classification and inspection indicators: IC, stratification, change of hands

### learning objectives

- Master the first indicator of factor testing: IC and its sequence indicator ICIR
- Can do hierarchical backtesting and use "quantile monotonicity" to judge factor quality
- Understand how turnover rate and capacity eat up paper Alpha
- will concatenate the IC sequence with the t-test of m1.3

### text

**Let’s talk about people first.** You hear that the "small market capitalization factor" and "the coincidence between the factor score and the future rise and fall is only 0.05", what are these numbers really talking about? This chapter breaks down the factor test into three things: whether the prediction is accurate, whether this accuracy is stable or not, and whether it is still profitable after deducting transaction costs.

Factors are divided into families according to information sources. Common family trees include: value (reciprocal of valuation), growth (revenue/profit growth), quality (return on equity ROE/gross margin/debt ratio), momentum (continuation of past earnings), reversal (short-term overreaction), size (market value), volatility (low-wave anomaly), liquidity (change of hands/transaction volume), analysts and expectations. When individuals mine α factors, they first confirm which family the candidate belongs to and how relevant it is to the existing factors in that family.

**IC (information coefficient)**, the first indicator of single-period inspection:

```
IC = corr(rank(f_t), r_{t+K})
```

That is, the correlation coefficient between the cross-sectional ranking of factor values ​​in period t and the return ranking in future K periods. `f_t` is the factor value of each stock on day t, `r_{t+K}` is its return on K days in the future, `rank()` is the ranking from low to high within the cross-section on that day, and `corr()` is the correlation coefficient. Ranking (Spearman rank correlation) is used to be robust to outliers - A-share extreme returns occur frequently every day, and the original value correlation is easily biased by a single point. IC>0 means that stocks with high factor values ​​will rise more in the future; IC=0.03 means "ranking correlation is about 3%", the direction is right but very weak, and it is considered usable in the daily frequency (see the empirical scale below). Single period IC noise is large, it depends on the sequence:

```
ICIR = mean(IC) / std(IC)
```

`mean(IC)` is the average value of the IC sequence, and `std(IC)` is the fluctuation of the IC sequence; ICIR measures "how many times the average predictive power is the fluctuation of the predictive power", and the larger the value, the more stable it is. t-test connected back to m1.3:**t ≈ ICIR × √N** (N is the number of IC sample periods). For example, ICIR=0.05, monthly IC has 60 periods in five years, t≈0.39 - not significant; ICIR=0.1, daily IC has 244 periods in one year, t≈1.56 - still not enough. This conversion allows you to directly estimate "how much data you need to accumulate to confirm the factor."

**Hiered backtesting** is the second pillar: divide stocks into 5 or 10 groups according to factor values ​​in each period, and construct equal-weighted portfolios to see returns. The sign of a good factor is that it is quantile monotonic: Q1 > Q2 > … > Q10 (or inversely) and is stable across time. Factors that are only significant at both ends and jump randomly in the middle are mostly driven by extreme values ​​or small samples, and their robustness is questionable.

The third pillar is**turnover rate and capacity**. High IC does not mean making money:

- Turnover rate: Factor signals change quickly → portfolio positions are adjusted frequently → costs eat up profits. The annual turnover of the long-short portfolio × bilateral cost should be compared with the gross income brought by IC
- Capacity: Many small market capitalization α factors fail as the scale grows; small personal funds are a structural advantage (m0), but you must be clear that what you are eating is a period that "institutions cannot absorb"

Vernacular intuition: IC is "whether the prediction is accurate", stratification is "whether the grouping is neat", and changing hands is "how much does it cost to be accurate". After passing all three, it is the turn of backtesting science (m3).

### Project confirmation

> **Reference project verification**
> The two tables `factor_value` and `factor_scores_daily` of the reference project are the daily cross-sectional drop tables prepared for IC and layered inspection: the factors are scored by the whole market every day and entered into the database, and the downstream gate (rs/playbook) grades the candidates accordingly. The record of 0/262 (m1.4) also reminds you of the hierarchical relationship of inspection indicators: the gate ultimately looks at "post-cost calibers" such as Sharp throughout the process, while IC / ICIR / stratification are more upstream diagnostic quantities - good upstream diagnosis and poor downstream caliber are mostly due to changes in hands or costs in the middle, which is exactly the meaning of the existence of the third pillar.

<figure>
<svg viewBox="0 0 640 320" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="26" text-anchor="middle" font-size="14" fill="var(--fg)">分层检验：好因子分位单调，坏因子中段塌陷</text>
  <text x="320" y="48" text-anchor="middle" font-size="12" fill="var(--accent)">IC = corr(rank(f_t), r_{t+K})，IC 序列 t≥2（自研候选 t≥3）</text>
  <line x1="320" y1="66" x2="320" y2="292" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="6,4"/>
  <text x="168" y="84" text-anchor="middle" font-size="13" fill="var(--ok)">通过：Q1→Q5 单调递增</text>
  <line x1="40" y1="270" x2="300" y2="270" stroke="var(--border)" stroke-width="1.5"/>
  <rect x="54" y="240" width="36" height="30" rx="8" fill="var(--ok)"/>
  <rect x="104" y="210" width="36" height="60" rx="8" fill="var(--ok)"/>
  <rect x="154" y="175" width="36" height="95" rx="8" fill="var(--ok)"/>
  <rect x="204" y="135" width="36" height="135" rx="8" fill="var(--ok)"/>
  <rect x="254" y="90" width="36" height="180" rx="8" fill="var(--ok)"/>
  <text x="72" y="288" text-anchor="middle" font-size="12" fill="var(--fg2)">Q1</text>
  <text x="122" y="288" text-anchor="middle" font-size="12" fill="var(--fg2)">Q2</text>
  <text x="172" y="288" text-anchor="middle" font-size="12" fill="var(--fg2)">Q3</text>
  <text x="222" y="288" text-anchor="middle" font-size="12" fill="var(--fg2)">Q4</text>
  <text x="272" y="288" text-anchor="middle" font-size="12" fill="var(--fg2)">Q5</text>
  <text x="472" y="84" text-anchor="middle" font-size="13" fill="var(--fg2)">不通过：中段塌陷、只有两端显著</text>
  <line x1="350" y1="270" x2="610" y2="270" stroke="var(--border)" stroke-width="1.5"/>
  <rect x="364" y="215" width="36" height="55" rx="8" fill="var(--fg2)"/>
  <rect x="414" y="135" width="36" height="135" rx="8" fill="var(--fg2)"/>
  <rect x="464" y="205" width="36" height="65" rx="8" fill="var(--fg2)"/>
  <rect x="514" y="125" width="36" height="145" rx="8" fill="var(--fg2)"/>
  <rect x="564" y="180" width="36" height="90" rx="8" fill="var(--fg2)"/>
  <text x="382" y="288" text-anchor="middle" font-size="12" fill="var(--fg2)">Q1</text>
  <text x="432" y="288" text-anchor="middle" font-size="12" fill="var(--fg2)">Q2</text>
  <text x="482" y="288" text-anchor="middle" font-size="12" fill="var(--fg2)">Q3</text>
  <text x="532" y="288" text-anchor="middle" font-size="12" fill="var(--fg2)">Q4</text>
  <text x="582" y="288" text-anchor="middle" font-size="12" fill="var(--fg2)">Q5</text>
  <text x="320" y="312" text-anchor="middle" font-size="12" fill="var(--fg2)">只有两端显著、中间乱跳的因子，多半被极端值或小样本驱动，稳健性存疑</text>
</svg>
<figcaption>Figure 2.2-1 Comparison of stratified monotonicity: monotonically increasing returns in the left quintile indicates passing; collapse of the middle section and random jumps at both ends on the right indicates failure (see the label for IC caliber)</figcaption>
</figure>

### Functional verification

**What to verify**: Use the three dimensions of IC, stratification, and handover to determine whether a factor value is worth continuing.

**Entrance**: Investment Research → Factor Workbench → Factor Verification / Factor Backtesting

**How ​​to do it**:

1. Looking at IC, ICIR, hierarchical monotonicity, and switching hands in factorial verification.
2. Switch to factor backtesting and look at net value, annualization, maximum drawdown and Sharpe.
3. Record three things separately: "Is it accurate (IC)", "Is it neat (layered)" and "Is it expensive (change hands)"? Do not use one IC to draw conclusions.

**What to look for**: IC/ICIR, tiered spread, turnover, net value after cost; high IC but high turnover may be eaten up by costs.

**Boundary**: Factor verification and factor backtesting are two tabs, don’t just look at one of them; the sample pool and position adjustment period must be noted down.

### References

- [quantopian/alphalens](https://github.com/quantopian/alphalens) — Standard tool for factor testing: one-stop analysis of IC, stratification, and handover
- "Quantitative Trading" (Ernest Chan) — Personal practice chapter on factor IC testing

### Self-test

1. What is the definition of IC? Why use rank instead of raw value?
<details><summary>View answer</summary>
IC = corr(rank(f_t), r_{t+K}), the correlation coefficient between factor ranking and future K-period return ranking; rank correlation is robust to outliers, A-share extreme returns occur frequently, and the original value correlation is easily biased by a single point.
</details>

2. What is the conversion relationship between ICIR and t statistics?
<details><summary>View answer</summary>
t ≈ ICIR × √N, N is the number of IC sequence periods. The ICIR is first divided by the standard deviation of the IC sequence mean, and then amplified into a t value according to the sample size.
</details>

3. What does a "good factor" look like in stratified backtesting?
<details><summary>View answer</summary>
The returns of each quantile portfolio are arranged monotonically (increasing or decreasing) with the factor quantiles, and the monotonicity is stable across time, instead of being significant at both ends and jumping randomly in the middle.
</details>

4. Why might a factor with high IC not be profitable?
<details><summary>View answer</summary>
Signals are updated too quickly, resulting in high turnover, and costs eat up gross profits; or the effective range is concentrated in corners with limited capacity such as small market capitalization, and it becomes ineffective under the scale of the institution.
</details>

5. **Variation Migration**: Change the next 5-day window of IC in the experiment to K=1 (next day) or K=20 (approximately monthly). How to re-judge whether the factor is stable or not based on IC, ICIR and t?
<details><summary>View answer</summary>
Judgment basis: `IC = corr(rank(f_t), r_{t+K})` As the holding period K changes, the number of IC series periods N also changes after K is replaced. For the same ICIR, when there are about 244 periods in a daily year and 60 periods in a monthly five years, there is a huge difference in t calculated based on `t ≈ ICIR × √N` and must be compared together with N. The most common mistake: after changing the holding period, only compare the average IC without excluding ICIR and t, or compare t under different N directly with each other. Recommended training: m2.2.
</details>

## 2.3 Standard eight-step process: from an idea to funding

### learning objectives

- Remember the eight steps: Definition → Point-time calculation → IC sequence → Hierarchical monotonicity → Post-cost test → Orthogonalization → Out-of-sample → Shadow period
- Understand what pitfalls to guard against at every step
- Match the eight steps with the gate and shadow mechanism in the reference project

### text

**Let’s talk about people first.** When an idea goes from inspiration in your mind to being funded, you cannot rely on "I feel it will work" in the middle. This chapter gives you an eight-step checklist. Each step is to prevent one kind of death: wrong definition, wrong timing, wrong direction, cost leakage, and out-of-sample failure.

The eight-step process is the standard operating procedure for factor research, and each step has a clear goal:

| Steps | What to do | What to guard against |
|---|---|---|
| 1 Definition | Write down assumptions, economic logic,**factor direction statement** (positive = big value, high return?) | Fuzzy ideas, choose the direction after the fact |
| 2 point-in-time calculations | Calculate factor values ​​using only the data available at that time (point-in-time) | Look-ahead deviation (m3 details) |
| 3 IC sequence | Calculate IC time series, t≥2; self-developed candidates are mentioned as t≥3 according to m1.4 | Single-period noise, multiple testing |
| 4 Hierarchical monotonicity | Quantile portfolio return monotonicity check | Two-end driven, unstable |
| 5 Inspection after cost | Deduct bilateral costs and slippage before looking at the income | Paper Alpha (m3 details) |
| 6 Orthogonalization | For regression of existing style factors, only significant residuals are considered new α | Style vest (2.1) |
| 7 out-of-sample | Set aside periods that have never participated in parameter adjustment for retest | Overfitting |
| 8 shadow period | If you don’t win real money, track it for a while on the simulated market | Final out-of-sample confirmation |

A few expansions:

**Direction statement is the first step** It is not a formalism - 2.4 will show you a real accident. The direction must be stored as metadata along with the factor value and no downstream guessing is allowed.

The**point is in time** is the prerequisite for the credibility of the backtest: when calculating the factor value of 2024-06-01, only the data available on and before 2024-06-01 is allowed. Financial report data is particularly dangerous: the date of report publication is not equal to the reporting period, and using reporting period data before the publication date constitutes looking ahead.

The**shadow period** is the step that is easiest for individuals to skip and the step that should be least skipped: the strategy is run on the simulation board for one to three months, and no parameters are adjusted during this period. It is truly out-of-sample—not "another episode in history," but "the future." The deviation between the shadow period performance and the backtest is the first actual measurement of the true quality of your strategy.

Vernacular intuition: The eight steps are a funnel, and each step filters out a type of error. It is a normal ratio for 100 ideas to come in and less than 10 to be left in the shadow period - 0/262 of the playbook is a more strictly executed version.

### Project confirmation

> **Reference project verification**
> The gate sequence of the reference project research line corresponds to the eight-step height (see ADR-044 and ADR-046 for architecture decisions, implemented in `src/backend/app/services/rs/playbook/`): Candidate play methods must enter the engine with a declared direction and hypothesis description. The gates pass through significance, layering, and cost-benefit in order, and those who pass the line enter the simulation disk shadow tracking. In 0/262 cases, most candidates died in the first four steps - this is not because the process is too strict, but because the economic logic of the idea was not clearly thought out in the definition stage. The current improvement direction of the project just confirms the negative value of the eight steps: expanding the source of assumptions in step 1 (fundamentals, market capitalization, and dividend fields have entered the search space), rather than relaxing the threshold in steps 3-5.

<figure>
<svg viewBox="0 0 640 300" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="30" text-anchor="middle" font-size="14" fill="var(--fg)">因子研究八步流程：一个漏斗，每一步过滤一类错误</text>
  <rect x="26" y="55" width="120" height="54" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="86" y="78" text-anchor="middle" font-size="12" fill="var(--accent)">第 1 步</text>
  <text x="86" y="98" text-anchor="middle" font-size="13" fill="var(--fg)">定义</text>
  <rect x="182" y="55" width="120" height="54" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="242" y="78" text-anchor="middle" font-size="12" fill="var(--accent)">第 2 步</text>
  <text x="242" y="98" text-anchor="middle" font-size="13" fill="var(--fg)">点在时计算</text>
  <rect x="338" y="55" width="120" height="54" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="398" y="78" text-anchor="middle" font-size="12" fill="var(--accent)">第 3 步</text>
  <text x="398" y="98" text-anchor="middle" font-size="13" fill="var(--fg)">IC 序列</text>
  <rect x="494" y="55" width="120" height="54" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="554" y="78" text-anchor="middle" font-size="12" fill="var(--accent)">第 4 步</text>
  <text x="554" y="98" text-anchor="middle" font-size="13" fill="var(--fg)">分层回测</text>
  <line x1="146" y1="82" x2="172" y2="82" stroke="var(--accent)" stroke-width="2"/><polygon points="172,76 172,88 181,82" fill="var(--accent)"/>
  <line x1="302" y1="82" x2="328" y2="82" stroke="var(--accent)" stroke-width="2"/><polygon points="328,76 328,88 337,82" fill="var(--accent)"/>
  <line x1="458" y1="82" x2="484" y2="82" stroke="var(--accent)" stroke-width="2"/><polygon points="484,76 484,88 493,82" fill="var(--accent)"/>
  <polyline points="554,109 554,147 86,147 86,176" fill="none" stroke="var(--accent)" stroke-width="2"/>
  <polygon points="80,176 92,176 86,184" fill="var(--accent)"/>
  <rect x="26" y="185" width="120" height="54" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="86" y="208" text-anchor="middle" font-size="12" fill="var(--accent)">第 5 步</text>
  <text x="86" y="228" text-anchor="middle" font-size="13" fill="var(--fg)">成本后检验</text>
  <rect x="182" y="185" width="120" height="54" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="242" y="208" text-anchor="middle" font-size="12" fill="var(--accent)">第 6 步</text>
  <text x="242" y="228" text-anchor="middle" font-size="13" fill="var(--fg)">正交化</text>
  <rect x="338" y="185" width="120" height="54" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="398" y="208" text-anchor="middle" font-size="12" fill="var(--accent)">第 7 步</text>
  <text x="398" y="228" text-anchor="middle" font-size="13" fill="var(--fg)">样本外</text>
  <rect x="494" y="185" width="120" height="54" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="554" y="208" text-anchor="middle" font-size="12" fill="var(--accent)">第 8 步</text>
  <text x="554" y="228" text-anchor="middle" font-size="13" fill="var(--fg)">影子期</text>
  <line x1="146" y1="212" x2="172" y2="212" stroke="var(--accent)" stroke-width="2"/><polygon points="172,206 172,218 181,212" fill="var(--accent)"/>
  <line x1="302" y1="212" x2="328" y2="212" stroke="var(--accent)" stroke-width="2"/><polygon points="328,206 328,218 337,212" fill="var(--accent)"/>
  <line x1="458" y1="212" x2="484" y2="212" stroke="var(--accent)" stroke-width="2"/><polygon points="484,206 484,218 493,212" fill="var(--accent)"/>
  <text x="320" y="274" text-anchor="middle" font-size="12" fill="var(--fg2)">想法进来 100 个，走到影子期剩不足 10 个是正常比例——playbook 的 0/262 是执行得更严的版本</text>
</svg>
<figcaption>Figure 2.3-1 Eight-step process of factor research: definition → point calculation → IC sequence → hierarchical backtesting → post-cost test → orthogonalization → out-of-sample → shadow period, filtering errors layer by layer</figcaption>
</figure>

### Functional verification

**What to verify**: Compare the eight-step process to see what steps are missing for a candidate factor from idea to full-time implementation

**Entrance**: Investment Research → Research Bench → Research Ledger/Experiment; Investment Research → Factor Workbench → Candidate Factor

**How ​​to do it**:

1. Find a topic in the research ledger and see where it is now and what the verdict is.
2. Open the candidate factor and observe the status changes from creation, verification to positive.
3. Compare the eight-step process in the text and mark the missing steps; the missing step is often the most fatal.

**What to see**: Project status, rulings, verification records of candidate factors; there is no "one click and eight steps" button.

**Boundary**: The process is a discipline, not a page wizard; the page only records the status and cannot decide for you whether to continue.

### References

- "Advances in Financial Machine Learning" (López de Prado) — an engineered representation of research processes and out-of-sample disciplines
- Within the project: `src/backend/app/services/rs/playbook/` and ADR-044, ADR-046 (architectural decisions on research gates and processes)

### Self-test

1. What is the eight-step process in sequence?
<details><summary>View answer</summary>
Definition (including direction statement) → Point-in-time calculation → IC sequence (t≥2, self-study t≥3) → Hierarchical monotonicity → Post-cost test → Orthogonalization → Out-of-sample → Shadow period.
</details>

2. What should we guard against at this time? Give a specific example of financial report data.
<details><summary>View answer</summary>
Prevent forwardsight deviation. Example: The reporting period of the 2024 annual report is 2024-12-31, but the publication date is in 2025 - using annual report data at any backtest time point before the publication date is looking forward.
</details>

3. What is the difference between the shadow period and "out of historical sample"?
<details><summary>View answer</summary>
The data outside the historical sample is still data that has already occurred, which may have been implicitly exposed by you during exploration; the shadow period is a simulation tracking for the future, and no parameter adjustment is allowed during this period, which is the first real verification of the strategy.
</details>

4. Why do post-cost tests come before orthogonalization?
<details><summary>View answer</summary>
If the return is deducted and returned to zero, the style exposure analysis is meaningless - first confirm that there is a net return worth explaining, and then explain its source; if the order is reversed, the analysis will be wasted on paper strategies.
</details>

5. **Variation Migration**: Replace the out-of-sample exercise of "cutting history in half" with - your factor has only been adjusted upward in the past 5 years of data. How should you design it out-of-sample?
<details><summary>View answer</summary>
Judgment basis: The essence of step 7 is to set aside periods that have never been involved in parameter adjustment for retesting - if the parameter adjustment only uses data from the past 5 years, the earlier period is a clean sample and can be retested on it; the final confirmation still relies on the shadow period of step 8 (future-oriented simulation disk tracking, no parameter adjustment during this period). The most common mistakes: treating data that has been implicitly touched during exploration as out of the sample, or skipping the shadow period and directly investing in funds. Recommended training: m2.3.
</details>

## 2.4 Direction pit: How to use factors in reverse with a row of missing metadata

### learning objectives

- Understand why "Factor Direction" must be first-class citizen metadata
- Build engineering intuition by fixing commit `4dd8ab41`’s direction crash
- Master the consistency checking methods of direction declaration in storage, transmission and display

### text

**Let’s talk about people first.** The same "volatility" field, when used in the forward direction, means "high volatility, low returns", and when used backwards, it becomes "high volatility, high returns" - the conclusion is completely opposite. This chapter talks about the cheapest and most fatal engineering pitfall: the direction of the factors is not clearly written.

Let’s first look at the definition of direction: high momentum factor value → high return (positive direction); high volatility factor value → low return (negative direction). The same original field (such as 20-day volatility) can be used directly (negative), or can be negative and used as a positive factor. If the direction is wrong, everything is reversed: negative factors are used as positive, and the worst stocks are taken from the Top position.**The more significant the IC is, the more stable the loss**.

The most dangerous form is not "wrong direction" (easy to find), but "undeclared direction" (downstream can only guess). A line of dict is passed to the memory. There is no direction key in the field. By default, the downstream processing is in the forward direction - the negative candidates are all written in reverse. The scary thing about this kind of bug: it's not an accidental error, it's a**systematic flip**. In the backtest, the performance is "all negative factors are steadily losing money", which can easily be misdiagnosed as "the negative factors are invalid", and then draw wrong research conclusions.

Three engineering countermeasures:

1. **Direction is first-class citizen metadata**: Explicitly stored at the same level as factor name and date (the factor table or candidate row carries the direction field), and is not allowed to be inferred from "where it is called"
2. **Entry statement, exit verification**: Candidates must explicitly bring the direction when entering the engine; after the engine calculates the IC, the verification symbol is consistent with the statement. If it is inconsistent, an error will be reported directly, and the engine will not continue silently.
3. **The sign is only determined in one place**: The normalization action of taking the negative/reciprocal is only allowed to occur at one place where the factor is stored, and the downstream only consumes in the same direction.

This is essentially the projection of the "data pipeline and idempotence" ideas that m6 will develop in the research field: missing metadata is not a small bug, but a flaw that will cause the entire research link to produce opposite conclusions.

### Project confirmation

> **Reference project verification**
> There was a real direction accident in the researcher promotion link: the memory candidate line lacked the "declared direction" field, and the negative candidates were all written in reverse - the direction information was lost in the transmission link, and the downstream processing was by default positive, and the IC and sorting were all reversed. The fix commit is `4dd8ab41`. After that, the project solidifies "direction declaration required + symbol check" as a required check item for candidate entry engines. The teaching value of this accident is that bugs in the research system may not necessarily manifest as a crash, but may also manifest as "quietly producing opposite conclusions" - and the opposite conclusions will be taken seriously by downstream users. In engineering, metadata integrity checking is equally important as numerical accuracy.

### Functional verification

**What to verify**: Check the direction field of the factor to avoid using valid factors in reverse

**Entrance**: Investment Research → Factor Workbench → Factor Dictionary; Factor Verification

**How ​​to do it**:

1. Open the factor dictionary, find semantic fields such as `direction`, and confirm whether it exists and is consistent with the definition.
2. Go to factor verification to see the IC symbol and layering direction, and compare it with the fields.
3. If a field is missing, fill in the metadata first and then talk about verification; do not rely on the default value to guess the direction.

**What to look for**: Direction field, IC symbol, hierarchical direction; the page may still run when the fields are missing, but the conclusion will be reversed.

**Boundary**: This is a data governance issue, not a model issue; one missing row of metadata is enough to reverse factors.

### References

- Within the project: `src/backend/app/services/rs/playbook/` (candidate structure and gate implementation), ADR-044, ADR-046
- Designing Data-Intensive Applications (Martin Kleppmann, O'Reilly) — A general methodology for metadata and data pipeline correctness

### Self-test

1. Why is "direction not declared" more dangerous than "direction misremembered"?
<details><summary>View answer</summary>
If it is not declared, the downstream can only take the default (usually positive), causing a systematic overall reversal rather than an occasional error; it shows the illusion of "stable loss of negative factors" and is easily misdiagnosed as a research conclusion rather than an engineering bug.
</details>

2. Three engineering strategies for direction metadata?
<details><summary>View answer</summary>
Explicitly stored at the same level as the factor value; entry declaration and exit verification signs are consistent; sign normalization only occurs at one place of warehousing, and downstream only consumes in the same direction.
</details>

3. What are the typical symptoms of direction accidents in backtesting?
<details><summary>View answer</summary>
All negative candidates lose money neatly and stably, and the IC is significantly negative but is used as a positive one - the more significant the IC, the more stable the loss, rather than random fluctuations.
</details>

4. What are the general implications of this accident for "researching system bugs"?
<details><summary>View answer</summary>
The bug may not necessarily crash, but may quietly produce the opposite conclusion and be accepted by downstream; metadata integrity check is as important as numerical correctness, and semantic fields such as direction must be managed as first-class citizen metadata.
</details>

5. **Variation Migration**: Replace "Direction Undeclared" with "Holding Period K Undeclared" - each caller defaults to a K. How do you judge the nature of the problem and countermeasures for this type of design?
<details><summary>View answer</summary>
Judgment basis: isomorphic to the direction accident - when semantic metadata is missing, the downstream relies on default values, resulting in systematic deviations rather than occasional errors, and the deviations may be "quietly" taken seriously by the downstream; the three countermeasures are the same: explicit storage at the same level as the factor value, entry declaration and exit verification, and normalization are only determined in one place. The most common mistake: mistaking "can run" as "right" and only checking the correctness of values ​​but not the integrity of metadata. Recommended training: m2.4.
</details>

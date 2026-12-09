# Start from Zero — Ten Ideas

> Ten questions that turn stocks, returns, risk, benchmarks, strategies, backtests, factors, alpha, portfolios, and systems into intuition.

---

LLMS index: [llms.txt](/en/llms.txt)

---

> **English edition.** This is a full English translation of the Chinese chapter. Formulas, code, links and figures are unchanged; the Chinese original remains authoritative.

> This page is the background for the entire course. You don’t need a finance degree or the ability to code; just follow these 10 questions and turn words like “stock, return, risk, benchmark, strategy, backtest, factor, alpha, portfolio, system” into intuition.
>
> Reading method: Only remember one sentence for each section: "What question is it answering?" If you don't understand the formula, skip it first, and the modules will be expanded later. After reading, proceed to [Glossary](/en/docs/m00/#术语与背景) and Module 0.

## A main line starting from scratch

### 01 Stocks, indices, markets: What are you buying?

**Stock** is a small share of ownership in a company. When you buy a company's stock, you are buying a very small part of the company; the price rises and falls due to the different judgments of buyers and sellers about the company's future.

**Index** is a number calculated by weighting a basket of stocks according to rules and is used to represent a certain market. The often-heard CSI 300 selects a group of large and liquid companies in the A-share market; the CSI 500 is more mid-cap. An index is not a company, it is a "thermometer" of the market.

**Market** is the sum of transactions by all participants. When we say "the market has gone up today," we usually mean that a certain index has gone up, not all stocks.

In a word:**Buying stocks is part of buying a company; the index is a thermometer to look at the market, not the company itself.**

### 02 Income and Compound Interest: Why an increase of 50% and then a decrease of 50% is not a tie

**Profit** measures how much you made or lost. The simplest algorithm:

`收益率 =（期末价格 − 期初价格）÷ 期初价格`

If 100 yuan rises to 110 yuan, the profit will be 10%; if 110 yuan falls back to 100 yuan, the loss will be about 9.09%, not 10%. Because the "denominator" changed the second time.

**Compound interest** means continuing to invest the money you earn to make the base of the next round larger. If it first rises by 50% and then falls by 50%, the account becomes `1.5 × 0.5 = 0.75`, and the actual loss is 25%. The more it rises and the deeper it falls, the harder it is to recover your capital: if you lose 50%, you need to rise 100% to recover your capital.

**Annualized** is to convert income of different lengths into "roughly how much per year." Doubling in three years does not mean earning 30% every year; the annualized figures for short samples are very fictitious and cannot be directly used as future income.

In a word:**Look at the compounded money, don’t just look at the percentage in a single period; the fluctuation itself will eat up the compound interest.**

### 03 Risk: It’s not “will it fall?”, it’s “how much pain will it feel after a fall and how long will it take to come back?”

**Volatility** measures how much returns go up and down. It does not distinguish between rising and falling, but only measures "whether the shaking is severe or not."

**Maximum retracement** measures the maximum loss from the historical high point to the lowest point. For example, if the net value falls from 1.0 to 0.7, the maximum drawdown is 30%.

**Recovery Days** measures how long it takes to rise from the lowest point back to the previous high. Falling 30% but coming back in three months, and falling 25% but not coming back in two years, are completely different experiences.

**Fat tail** means: extreme events are more frequent than predicted by the "normal distribution". The normal model in the book says that a 10σ event is almost impossible to happen, but it has happened many times in the real market.

In a word:** risk is not just "falling once", but "whether you can withstand the fall and how long it will take to come back."**

### 04 Benchmark and Excess: Making money does not mean outperforming

Let’s say the market is up 20% this year and your account is up 15%. You did make money, but**underperformed the benchmark by 5 percentage points**. If you only look at “I made 15%”, you will misjudge your abilities.

**Benchmark** is the income you can get by "doing nothing". Broad-based indexes, equal-weighted portfolios or a fixed strategy are often used instead.**Excess Return** is your return minus the benchmark return.

Going one level further down,**alpha** is the average excess return that remains after deducting market risk (β) and style exposure. It is not "total income", but "the part that others cannot explain".

In a word:**If you don’t talk about benchmark returns, you are talking about yourself; beat the benchmark first, and then talk about alpha.**

### 05 Strategies, signals, and positions: not “bullish”

**Strategy** is a set of buying and selling rules that can be executed repeatedly. It must answer at least four things: under what conditions to buy, under what conditions to sell, how much to buy each time, and when not to buy.

**Signal** is the trigger condition of "when to take action", such as "the 20-day moving average crosses the 60-day moving average".**Position** is "how much money to bet this time." For the same signal, someone has a full position and someone has a 10% position, but the results are completely different.

**Transaction costs** include handling fees, slippage (the difference between the signal price and the transaction price) and impact costs (large orders push the price away). Ignoring costs in backtesting is like not counting gas costs when driving.

In a word: The best strategy is not "I am bullish", but "what conditions, how much to buy, when to sell, and what the cost is."**

### 06 Backtesting: Use history to simulate, but history can be deceiving

**Backtest** is to use historical data to simulate a set of strategies: what would be the result today if you traded according to the rules at that time. It is a laboratory for quantitative research, used to weed out bad ideas at low cost.

Three things that are most likely to deceive people in backtesting:

- **Forward Sight Bias**: Using information that was not known at the time. For example, the signal generated using the closing price of the day is executed at the closing price of the day.
- **Overfitting**: Repeatedly adjust parameters until the historical curve is beautiful; if you change a piece of data, it will become invalid.
- **Ignore cost**: In the backtest, the full deal is made at the ideal price. In reality, it may not be available to buy or sell, and the slippage will be huge.

In a sentence:**Backtesting is used to kill bad ideas, not to prove one's ability; making money through backtesting is just to get the admission ticket for the real exam.**

### 07 Factor: Common characteristics of a group of stocks

A**factor** is a certain characteristic that a group of stocks are collectively exposed to. Common ones include: small market capitalization (stocks with small market capitalization), value (stocks with low valuations), momentum (stocks that have risen well in the past), and quality (companies with stable profits).

The**Factor Model** uses these common characteristics to explain stock returns: a stock may rise not because it is "skilled," but because it happens to fall into the small-cap/value/momentum category. CAPM uses only one market factor; the three Fama-French factors plus size SMB and value HML.

Factors are not cause and effect, nor do they mean "it goes up if you buy it". It just says:**This type of stock tends to rise and fall together in history; after deducting this type of public income first, what is left may be alpha.**

In a sentence: The** factor is the "public specification" that explains the returns; alpha is the part that is not written in the specification.**

### 08 alpha and beta: what the market gives and what you earn

**beta** measures the sensitivity of a stock or strategy to the market. β=1.2 means: when the market rises by 1%, it tends to rise by 1.2%; when the market falls by 1%, it also tends to fall by 1.2%. Beta is not "total risk", just "the extent to which it moves with the broader market."

**alpha** is the average return remaining after market compensation is deducted. The formula for CAPM is:

`r_i − r_f = α + β·(r_m − r_f) + ε`

- `r_i` is the stock or strategy return, `r_f` is the risk-free rate;
- `r_m` is the market return, `r_m − r_f` is the market risk premium;
- `β` is the sensitivity to the market;
- `α` is the average return that cannot be explained by the market;
- `ε` is the residual, the random fluctuation on a specific day.

Example: The risk-free interest rate is 2%, the market expected return is 10%, β=1.2, and the CAPM says it should give you `2% + 1.2×(10%−2%) = 11.6%`. If the actual annualized rate is 14%, the extra 2.4% is a candidate for alpha; it also depends on the t-value, sample length, and style exposure.

In a word:**beta is given by the market, alpha is what you have to prove; high beta only means that the rise and fall are amplified, but it does not mean that it will make more money.**

### 09 Portfolio and position: first think about “what to do if you lose”

**Portfolio** is dividing your money into multiple assets/strategies.**Diversification** is not "buy a lot of stocks", but "buy a lot of stocks** and they don't fall together". If ten stocks are in the same industry and rise and fall at the same time, that is not called diversification.

**Correlation** measures the extent to which two assets move together. The lower the correlation, the better the dispersion effect; however, the correlation will increase together during a crisis, and the dispersion calculated in normal times may be invalid.

**Position** is how much money each strategy/asset holds.**Kelly formula** answers "Theoretically, how much bet can achieve the fastest long-term growth", but in practice, only 1/4~1/2 Kelly is used, because the income and volatility are estimated, and if the estimate is wrong, all-in will cause the position to be liquidated.**vol targeting** will adjust the position in reverse according to the market fluctuation: if the fluctuation is large, take less, and if the fluctuation is small, take more.

In a word: first think about "how much you can lose in the worst case and whether you can bear it", and then think about "how much you can make"; your position determines whether you can survive until the day when the strategy takes effect.**

### 10 Trading Systems: Strategy is just the tip of the iceberg

A signal goes through many layers from idea to transaction:

**Data → Research → Combination → Execution → Risk Control → Operation and Maintenance**

- Data layer: Quotes, financial reports, and announcements must be organized according to “what is known at the time”;
- Research layer: factors, backtesting, verification;
- Combination layer: Which ones to buy and how much of each;
- Execution layer: order placement, transaction, slippage;
- Risk control layer: position limit, stop loss, circuit breaker;
- Operation and maintenance layer: scheduled tasks, monitoring, alarms, and review.

The functional map of the reference project is organized according to this link; you do not need to read the database, but you need to know which menu each principle falls on and what to see after opening it.

In a word: Strategy is just the tip of the iceberg; under the water are data, execution, risk control and operation and maintenance. Without these, no matter how good the strategy is, it will never work.**

<figure>
<svg viewBox="0 0 680 250" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="从想法到交易：数据、研究、组合、执行、风控、复盘">
  <title>从想法到交易的主链路</title>
  <desc>一条量化策略从数据开始，经过研究、组合、执行、风控，最后回到复盘；任何一层缺失，策略都无法稳定落地。</desc>
  <defs>
    <marker id="zeroarrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="var(--accent)"/>
    </marker>
  </defs>
  <text x="340" y="28" text-anchor="middle" font-size="14" font-weight="bold" fill="var(--fg)">一条策略从想法到交易，要过六道关</text>
  <rect x="24" y="56" width="96" height="86" rx="8" fill="var(--bg2)" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="72" y="84" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--fg)">数据</text>
  <text x="72" y="106" text-anchor="middle" font-size="11" fill="var(--fg2)">行情 / 财报</text>
  <text x="72" y="124" text-anchor="middle" font-size="11" fill="var(--fg2)">当时可知</text>
  <rect x="136" y="56" width="96" height="86" rx="8" fill="var(--bg2)" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="184" y="84" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--fg)">研究</text>
  <text x="184" y="106" text-anchor="middle" font-size="11" fill="var(--fg2)">因子 / 回测</text>
  <text x="184" y="124" text-anchor="middle" font-size="11" fill="var(--fg2)">验证</text>
  <rect x="248" y="56" width="96" height="86" rx="8" fill="var(--bg2)" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="296" y="84" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--fg)">组合</text>
  <text x="296" y="106" text-anchor="middle" font-size="11" fill="var(--fg2)">买什么</text>
  <text x="296" y="124" text-anchor="middle" font-size="11" fill="var(--fg2)">买多少</text>
  <rect x="360" y="56" width="96" height="86" rx="8" fill="var(--bg2)" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="408" y="84" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--fg)">执行</text>
  <text x="408" y="106" text-anchor="middle" font-size="11" fill="var(--fg2)">下单 / 成交</text>
  <text x="408" y="124" text-anchor="middle" font-size="11" fill="var(--fg2)">滑点</text>
  <rect x="472" y="56" width="96" height="86" rx="8" fill="var(--bg2)" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="520" y="84" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--fg)">风控</text>
  <text x="520" y="106" text-anchor="middle" font-size="11" fill="var(--fg2)">仓位 / 止损</text>
  <text x="520" y="124" text-anchor="middle" font-size="11" fill="var(--fg2)">熔断</text>
  <rect x="584" y="56" width="72" height="86" rx="8" fill="var(--bg2)" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="620" y="84" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--fg)">复盘</text>
  <text x="620" y="106" text-anchor="middle" font-size="11" fill="var(--fg2)">归因</text>
  <text x="620" y="124" text-anchor="middle" font-size="11" fill="var(--fg2)">退役</text>
  <line x1="120" y1="99" x2="132" y2="99" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#zeroarrow)"/>
  <line x1="232" y1="99" x2="244" y2="99" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#zeroarrow)"/>
  <line x1="344" y1="99" x2="356" y2="99" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#zeroarrow)"/>
  <line x1="456" y1="99" x2="468" y2="99" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#zeroarrow)"/>
  <line x1="568" y1="99" x2="580" y2="99" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#zeroarrow)"/>
  <rect x="24" y="176" width="632" height="52" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="340" y="198" text-anchor="middle" font-size="12" fill="var(--fg)">任何一层缺失，策略都落不了地：数据错 → 研究白做；执行差 → 回测收益吃光；风控缺 → 一次事故出局</text>
  <text x="340" y="217" text-anchor="middle" font-size="11" fill="var(--fg2)">先按这条链路建立地图，再进模块看每一层的原理和对应菜单</text>
</svg>
<figcaption>Figure 0-1 The main link from idea to transaction: data → research → combination → execution → risk control → review</figcaption>
</figure>

### Suggested learning order: Don’t read the most difficult ones first

If you have absolutely zero knowledge, follow this order and don’t start with Module 7 Machine Learning:

1. **Step 0 (1 day)**: This page + [Glossary](/en/docs/m00/#术语与背景). Just want to know what each word means, without memorizing the definition.
2. **Week 1**: Introduction to Module 0 + 1.1~1.2 of Module 1. First establish the intuition of "return, compound interest, volatility, and retracement".
3. **Week 2**: 1.3~1.4 of Module 1 + Module 2 Factorial Study. First understand “what is significant and what is alpha”.
4. **Week 3**: Module 3 The Science of Backtesting + Module 4 Performance Review. First understand "why backtesting can be deceptive and how to read net worth".
5. **Week 4**: Module 5 Combinations and Positions + Module 6 Trading System Architecture. First understand "how not to liquidate your position and how to run the system."
6. **After**: Module 7 Machine Learning, Module 8 Research Engineering, Module 9 Microstructure, Module 10 Mindset and Pathways. `lab` The actual battle line is at the end, read it again if you want to take action.

**If you only have 30 minutes today**: Read 02 (Return vs. Compounding), 04 (Benchmark vs. Excess), 06 (Backtesting), 08 (alpha vs. beta) first. These four sections can best prevent you from being fooled by words such as "50% annual growth".

**Read each chapter in four steps**: First read the "Speaking of People's Words" at the beginning to know what specific problems this chapter is solving; then look at the definitions, formulas and symbols; then find the corresponding menu in the function map; and finally take a self-test. The course does not require you to read databases or write code; you must first build up your judgment.

---

Backlinks:

- [Course](/en/docs/)
- [00 Introduction](/en/docs/m0/)
- [Terms and Map](/en/docs/m00/)
- [01 Statistical Foundations](/en/docs/m1/)
- [10 Expectations](/en/docs/m10/)
- [02 Factor Research](/en/docs/m2/)
- [03 Backtesting](/en/docs/m3/)
- [04 Performance](/en/docs/m4/)
- [05 Portfolio](/en/docs/m5/)
- [06 Trading Systems](/en/docs/m6/)
- [07 Machine Learning](/en/docs/m7/)
- [08 Research Engineering](/en/docs/m8/)
- [09 Microstructure](/en/docs/m9/)

# Before You Start — Terms and Map

> Plain-language explanations of CAPM, alpha, beta, IC, and PBO, plus where each idea lives in the reference project.

---

LLMS index: [llms.txt](/en/llms.txt)

---

> **English edition.** This is a full English translation of the Chinese chapter. Formulas, code, links and figures are unchanged; the Chinese original remains authoritative.

> This course does not require you to read databases or write code. It is first of all a theoretical textbook:**First add the background, then talk about the principles, and finally tell you which menu and page this principle falls on in the reference project.**
>
> If you have no basic knowledge, first read [Starting from Zero Basics](/en/docs/zero/); then return to this page to look up the terminology. When you encounter the words CAPM, α, β, IC, and PBO, first look up a human explanation on this page; then go back to the chapter to read the formulas and derivation; finally, open the page according to the function map and take a look. Don't memorize symbols right from the start, and don't pretend that you already understand them.

## Terminology and background

### Why read this page first

- You don’t need a financial background, but you do need to know what question each word is answering. Otherwise the formula is just an arrangement of letters.
- This page is not a comprehensive definition, but a "background patch": first establish your intuition, and then go back to the chapter to see the strict caliber.
- The terms are grouped by topic; the "in which section" in the table is the first time it is discussed systematically. Come back to it after reading it.
- A one-sentence explanation does not replace the main text. Its function is to prevent you from having no idea what the other person is talking about when you encounter this word in the text.

### three minimal intuitions

1. **Income is not a piece of cake.** The return of a strategy can be roughly broken down into: risk-free interest rate + β return given by the market + return given by the style + your own remaining α + noise. The so-called "digging for alpha" is to find the last part that cannot be explained by others and can appear repeatedly.
2. **There are two types of risks.** Risks such as thunderstorms in individual stocks and management scandals can be diversified by buying a few more stocks, and the market will not pay extra for them; market-wide risks such as interest rates and economic cycles cannot be diversified, so the market will pay for them. CAPM is talking about the latter.
3. **Benchmark is the return of "doing nothing".** Without a benchmark, it doesn’t make sense to talk about “making 20%” – it could just be that the market went up 25%. Excess return = your return − benchmark return; alpha is the remainder after deducting style exposure.

### CAPM: First treat it as a "reference ruler"

**CAPM is the abbreviation of Capital Asset Pricing Model, which is called capital asset pricing model in Chinese.** It is the first equilibrium model of "how much expected return should stocks give" proposed by Sharpe et al. in the 1960s. No one takes this as truth today, but it is still the most commonly used benchmark in quantification: first calculate "how much market risk should have given you", and only the extra part is worthy of further explanation.

The question it asks is simple:**If everyone in the market holds the same "market portfolio", then a certain stock is more risky than the market, how much more return should it give you?**

CAPM’s answer is a ruler:

`r_i − r_f = α + β·(r_m − r_f) + ε`

- `r_i`: The return of this stock (or this strategy);
- `r_f`: Risk-free interest rate, a short-term interest rate that theoretically does not default, and is often replaced by treasury bond or deposit interest rates;
- `r_m`: The income of the market portfolio is often replaced by broad-based indexes such as CSI 300 and CSI 500 in practice;
- `r_m − r_f`: Market risk premium - the additional compensation the market gives you for taking on market risks;
- `β`: The stock’s sensitivity to the market. `β = 1.2` means: for every 1% increase in the market, it expects an additional 1.2% increase; for every 1% market decrease, it also expects an additional 1.2% decrease. β is not "total risk", but "the extent to which it moves with the market";
- `α`: Average return that cannot be explained by the market. Positive α is the "part beyond market risk compensation", which is what everyone often calls "ability"; but to be significant and sustainable, it depends on whether it is just a vest of a certain style;
- `ε`: Residual error, this time the random fluctuations that cannot be explained by α in the specific results.

**An example of being able to calculate by hand.** The risk-free interest rate is 2%, the market expected return is 10%, and β = 1.2 for a certain stock. CAPM says it should give you:

`2% + 1.2 × (10% − 2%) = 11.6%`

If it actually annualizes 14% over the long term, the extra `14% − 11.6% = 2.4%` is a candidate for α. Note that it is only a "candidate": it also depends on the sample length, t value, and whether the small market capitalization/value style is at play. If it's actually only 9%, that's negative alpha - taking on more volatility than the market without even getting compensated by the market.

**The assumptions behind CAPM, and why it is insufficient.** It assumes that everyone has the same information and expectations, only looks at returns and fluctuations, can borrow unlimited money at the risk-free rate, has no taxes and transaction costs, and the market portfolio includes all assets. None of this holds true in reality. What's even more fatal is the empirical evidence: small-capitalization stocks outperform large-capitalization stocks in the long term, and low-valuation stocks outperform high-valuation stocks in the long run. CAPM cannot be explained by a β. So there is the subsequent multi-factor model - it is not that CAPM is wrong, but that "only using the market as a ruler" is not enough.

**One sentence to remember: CAPM is a benchmark, not a truth. It is responsible for answering "how much is market risk worth?" and is not responsible for explaining additional benefits such as small market capitalization, value, and momentum.**

### Factor model abbreviation table

| Abbreviation | Full name / Chinese | One sentence | In which section |
|---|---|---|---|
| CAPM | Capital Asset Pricing Model / Capital Asset Pricing Model | A benchmark model that only uses market beta to explain expected returns | 2.1 |
| FF3 | Fama-French Three Factors | Adding Size SMB and Value HML Beyond Market | 2.1 |
| Carhart | Carhart Four Factors | Adding Momentum UMD to FF3 | 2.1 |
| FF5 | Fama-French Five Factors | Adding Profitable RMW and Investment CMA to FF3 | 2.1 |
| MKT | Market / Market Factor | The excess return of the market portfolio relative to the risk-free rate | 2.1 |
| SMB | Small Minus Big / Size factor | The return difference of the small-cap stock portfolio minus the large-cap stock portfolio | 2.1 |
| HML | High Minus Low / Value factor | A high book-to-market portfolio reduces the return difference of a book-to-market portfolio | 2.1 |
| UMD | Up Minus Down / Momentum Factor | The return difference between the past winner portfolio minus the past loser portfolio | 2.1 |
| RMW | Robust Minus Weak / Profit Factor | A high-profit portfolio reduces the return difference of a profitable portfolio | 2.1 |
| CMA | Conservative Minus Aggressive / Investment Factor | Low investment expansion portfolio reduces the return difference of high investment expansion portfolio | 2.1 |
| EMH | Efficient Market Hypothesis / Efficient Market Hypothesis | Whether the price has reflected the information; divided into three levels: weak form, semi-strong form and strong form | 0.1 |

### General terminology quick check

#### Returns and Risks

| Terminology | Human explanation | In which section |
|---|---|---|
| Risk-free interest rate `r_f` | Theoretically a short-term interest rate that does not default, the “income you can get even if you deposit it in a bank” in the formula | 2.1 |
| Excess Return | Your return minus the benchmark return; return numbers without the benchmark are meaningless | 0.1 |
| Benchmark | The income that can be obtained by "doing nothing" is usually replaced by a broad-based index or an equal-weighted portfolio | 4.2 |
| Market Portfolio | A portfolio that theoretically includes all investable assets and is weighted by market value; in practice, it is often replaced by a broad-based index | 2.1 |
| β (beta) | Sensitivity to market fluctuations; β=1.2 means the market moves 1%, and it tends to move 1.2% | 2.1 |
| α (alpha) | The remaining average excess return after deducting the part explained by market/style | 2.1 |
| Volatility `σ` | The degree to which returns fluctuate around the mean; not the "maximum loss" | 1.1 |
| Maximum retracement | The extent of the drop from the highest net worth in history to the lowest point; measuring "how uncomfortable it is when you are most uncomfortable" | 4.1 |
| Retracement recovery days | How long does it take to rise from the maximum retracement bottom to the previous high; it affects the holder’s experience more than the retracement depth | 4.1 |
| Sharpe Ratio | How much excess return is obtained for each unit of total volatility; the most commonly used risk-adjusted return indicator | 4.1 |
| Sortino | Only consider downside moves as risk-adjusted returns; do not penalize upside moves | 4.1 |
| Calmar | Annualized Return ÷ Maximum Drawdown; measures return traded against worst-case drawdown | 4.1 |
| VaR | Value at Risk, "95% of the days, the maximum loss in a day" | 4.4 |
| CVaR | Conditional value at risk; after the loss exceeds VaR, how much more will be lost on average in the tail | 4.4 |
| Fat tail | Extreme events are predicted more frequently than the normal distribution; 10σ events also occur in real markets | 1.2 |

#### Factors and Statistics

| Terminology | Human explanation | In which section |
|---|---|---|
| Factor | A group of stocks that are collectively exposed to a source of return, such as small cap, value, momentum | 2.1 |
| Cross-section | Comparison between different stocks at the same time point; time series is the same stock at different times | 2.1 |
| Regression | Use known variables to explain returns and split the returns into "explainable parts + residuals" | 2.1 |
| Residuals `ε` | What remains after the model has been interpreted; α is the mean of the residuals | 2.1 |
| Style factors | Public explanatory variables for returns outside the market, such as size, value, and momentum | 2.1 |
| Factor Zoo | 316 published factors inventoried by Harvey-Liu-Zhu; most are survivors of multiple testing | 2.1 |
| IC | Information Coefficient, the cross-sectional correlation between factor value and future returns; positive IC means high factor value and high future return tendency | 2.2 |
| ICIR | IC mean ÷ IC fluctuation; measures the stability of the predictive power of the factor | 2.2 |
| Hierarchical backtesting | Sort and group by factor values ​​to see whether the future returns of each group are monotonic; test whether the factors really distinguish between good and bad stocks | 2.2 |
| Orthogonalization | Regress the candidate factors on the existing factors and take the residuals; avoid only digging for style-changing vests | 2.3 |
| t value | The estimated value divided by the standard error; a rough way of looking at "how far this number is from 0", a commonly used threshold is 2 | 1.3 |
| p-value | The probability of seeing the current result assuming there is no effect; not the "probability that the conclusion is true" | 1.3 |
| Confidence interval | The range in which the parameter may fall; if the interval spans 0, it cannot be said to be significant | 1.3 |
| Multiple testing | If you try many hypotheses at the same time, one of them will happen to be significant; the more you try, the higher the threshold will be | 1.4 |
| PBO | Probability of Backtest Overfitting, probability of backtest overfitting; probability of training champion falling out of sample | 3.5 |
| CSCV | Combined symmetric cross-validation; cut the profit matrix into multiple groups of training/tests to estimate PBO | 3.5 |
| DSR | Deflated Sharpe Ratio; Sharpe after deducting the number of tests, sample length, and skewness kurtosis | 3.5 |
| IR | Information Ratio; active portfolio annualized excess return ÷ tracking error, measuring how much excess is earned per unit of active risk | 10.2 |
| BR | Breadth; the number of bets placed in a year that are independent of each other and can independently contribute statistical evidence | 10.2 |
| In-sample / out-of-sample | Data used for parameter adjustment / completely untouched data; only the latter can test generalization | 3.5 |
| Look-ahead bias | Backtesting uses information that is not known at the time; the most typical is that the closing signal is traded at the close of the day | 3.2 |
| PIT | Point-in-Time, organize data according to "what is known at the time"; financial reports are based on announcement date rather than reporting period | 6.2 |
| walk-forward | rolling training-test: train with the past window, test with the next future window, and then roll forward | 7.3 |
| embargo | The isolation period between training and testing prevents the label window from leaking future information into training | 7.3 |
| Pre-registration | Write down hypotheses, samples, and criteria before taking action; prevent changing your caliber after seeing the results | 8.2 |
| Shadow period | New strategies should be tracked on a small scale or on paper for a period of time before investing real money | 8.2 |

#### Combinations and Trading

| Terminology | Human explanation | In which section |
|---|---|---|
| MPT | Modern Portfolio Theory, modern portfolio theory; use correlation to combine assets and pursue higher returns under the same risk | 5.1 |
| Efficient frontier | The set of portfolios with the highest expected return that can be achieved for a given risk | 5.1 |
| Kelly | Position formula that maximizes long-term logarithmic growth; in practice, only 1/4~1/2 Kelly | 5.2 |
| Score Kelly | Use the theoretical Kelly position at a discount to reduce estimation errors and path fluctuations | 5.2 |
| vol targeting | Adjust positions in reverse according to the realized volatility to keep the portfolio volatility at the target level | 5.3 |
| Slippage | The difference between the signal price and the actual transaction price; the most easily underestimated cost in backtesting | 3.4 |
| Impact costs | Additional costs caused by large orders pushing up prices | 9.1 |
| ADV | Average Daily Volume, average daily trading volume or turnover; measures the size of a transaction relative to the market | 9.1 |
| Turnover rate | How often the combination is replaced; the higher it is, the greater the cost and the smaller the capacity | 2.2 |
| Transaction rate | The proportion of planned orders that are actually completed; a low transaction rate may mean that risk control is working correctly | 6.4 |
| T+1 | A shares can be bought on the same day and sold on the next trading day | 9.2 |
| Price limit | The price limit on the daily rise and fall; it may not be available to buy or sell, and backtesting cannot assume that a transaction will be completed | 9.2 |
| Order Book | The price and quantity of pending orders; spread is the difference between the best bid price and the best sell price | 9.1 |
| QVIX | Refer to the volatility index caliber in the project; used to determine market fluctuation levels and position coefficients | 5.3 |
| LHB | Dragon and Tiger List; the changing seat data disclosed by the exchange, reference projects use it for five-dimensional scoring and next-day verification | 9.3 |

#### Machine Learning and Engineering

| Terminology | Human explanation | In which section |
|---|---|---|
| Features | Model inputs such as valuation, momentum, volatility | 7.2 |
| Tags | The target to be predicted by the model, such as returns in the next 5 days | 7.2 |
| Overfitting | The model also learns the noise from the training set and fails out of sample | 7.1 |
| Deviation-variance | The model is too simple and under-fitting, too complex and over-fitting; the total error is U-shaped | 7.1 |
| Data leakage | Information from the future or test set is used during training, resulting in falsely high out-of-sample values ​​| 7.4 |
| PSI | Population Stability Index, the degree of drift of the feature distribution from the training period to the validation period | 7.2 |
| SHAP | Use game theory to allocate the contribution of each prediction to each feature, and you can see the direction and magnitude | 7.2 |
| gain importance | The importance of tree model summation by splitting gain; fast, but prefers high cardinality continuous features | 7.2 |
| DAL | Data Access Layer, data access layer; business code does not directly touch the database | 6.1 |
| DMS | Data migration layer (project internal code name); schema changes are migrated uniformly, and tables are not created lazily at runtime | 6.1 |
| MDM | Master Data Management, master data management; responsible for the collection, cleaning and unification of multi-source data | 6.1 |
| Idempotent key | A sign that repeated execution of the same task will not produce repeated side effects | 6.2 |
| Scheduling | Trigger tasks regularly or by dependency; it depends on the last run, next run and failure record | 6.3 |
| Circuit breaker | Mechanism to automatically stop trading/reduce positions when loss or abnormal threshold is triggered | 6.5 |

### How to pronounce the Greek letters in formulas

| Symbols | Pronunciation | Common meanings |
|---|---|---|
| α | alpha, alpha | intercept, excess return, significance level (see context) |
| β | beta, beta | market sensitivity, regression coefficient |
| σ | sigma, sigma | volatility, standard deviation |
| μ | mu, mu | mean, expected return |
| ε | epsilon, epsilon | residual, error term |
| λ | lambda, lambda | risk price, attenuation coefficient, ranking quantile |
| ρ | rho, soft | correlation coefficient |
| Δ | delta, delta | change amount |

## Function map: Principle → Menu → Operation

### How to use this map

- **● There is an independent page**: you can enter directly from the menu and follow the steps.
- **◐ Embedded in the process**: There is no separate button, but it can be seen in the tab, results table or log of a certain page.
- **○ No separate page**: It is a background rule, engineering discipline or research action. The page only gives results; just know where it takes effect.
- In each section, we first look at the "entry", then look at the "how to do it", and finally look at the "what to see". Don't look for the database as soon as you get started, and don't regard the numbers on the page as the principle itself.
- If you want to read the system: read the text in module order; if you want to check the function: directly search the chapter number or menu name of this page; if you want to do it: go to the `lab` actual line, which uses offline CSV and does not rely on the database.

<figure>
<svg viewBox="0 0 680 260" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="课程学习路径：原理、功能地图、页面操作、自测">
  <defs>
    <marker id="m00arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="var(--accent)"/>
    </marker>
  </defs>
  <text x="340" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="var(--fg)">这套课程怎么用：先懂原理，再找入口，最后看结果</text>
  <rect x="24" y="58" width="150" height="94" rx="10" fill="var(--bg2)" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="99" y="86" text-anchor="middle" font-size="14" font-weight="bold" fill="var(--fg)">① 原理</text>
  <text x="99" y="108" text-anchor="middle" font-size="12" fill="var(--fg2)">公式 / 符号 / 手算例</text>
  <text x="99" y="128" text-anchor="middle" font-size="12" fill="var(--fg2)">成立条件 / 失效边界</text>
  <rect x="206" y="58" width="220" height="94" rx="10" fill="var(--bg2)" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="316" y="86" text-anchor="middle" font-size="14" font-weight="bold" fill="var(--fg)">② 功能地图</text>
  <text x="316" y="108" text-anchor="middle" font-size="12" fill="var(--fg2)">● 独立页面　◐ 流程内　○ 后台规则</text>
  <text x="316" y="128" text-anchor="middle" font-size="12" fill="var(--fg2)">菜单 → 页面 → 看什么</text>
  <rect x="458" y="58" width="198" height="94" rx="10" fill="var(--bg2)" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="557" y="86" text-anchor="middle" font-size="14" font-weight="bold" fill="var(--fg)">③ 打开页面</text>
  <text x="557" y="108" text-anchor="middle" font-size="12" fill="var(--fg2)">按 2–3 步操作</text>
  <text x="557" y="128" text-anchor="middle" font-size="12" fill="var(--fg2)">看指标 / 状态 / 记录</text>
  <line x1="174" y1="105" x2="202" y2="105" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#m00arrow)"/>
  <line x1="426" y1="105" x2="454" y2="105" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#m00arrow)"/>
  <rect x="24" y="178" width="632" height="56" rx="10" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="340" y="202" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--fg)">找不到按钮时：先判断它属于哪一类，不要为了验证概念去读数据库</text>
  <text x="340" y="222" text-anchor="middle" font-size="12" fill="var(--fg2)">页面没有的，正文说明它落在哪条后台流程；最后用自测检验自己有没有真的懂</text>
</svg>
<figcaption>Figure m00-1 Course learning path: Principle → Function map → Page operation → Self-test; the three entrance marks correspond to "independent page/in-process/no independent page"</figcaption>
</figure>

### Module 0｜Introduction

- **Where does 0.1 Alpha come from** ● Home page (today’s conclusion, index score) → Market → Market Signals. Look at what the system thinks is happening and what events are flowing today; then write down whether your advantage belongs to information, technology or structure. Don't ask "what to buy" first.
- **0.2 How the organization does it vs. reference projects** ● Settings → System Health → Service Status/Data Source Status/Data Freshness/Ready Before Disk. The four tabs answer respectively "Is the service alive, where does the data come from, is the data new, and is it ready before the market opens?"; then compare the 9 modules to see which layer has pages and which layer is only in the background.
- **0.3 Learning Map and Instructions** ○ Course homepage, course tree on the left, search box, and this page. Use the left tree to see the structure, use search to find concepts, and use "mark complete" to record progress; there is no product button in this section.

### Module 1｜Statistical Foundation

- **1.1 Logarithmic return and volatility drag** ● Trading → Simulation performance → Net value and drawdown; Portfolio management → Performance comparison. Look at the cumulative return, maximum drawdown, annualization and Sharpe, and then use the formula in the text to manually calculate the difference between the arithmetic mean and the geometric mean.
- **1.2 Distribution and Moment: Return is not normal** ◐ Simulation performance → Net value and retracement / sub-strategy attribution; Risk control center → Dashboard. The page does not draw a profit histogram, but focuses on the maximum retracement, retracement recovery and stop loss triggering; the fat tail is reflected in "a few days when the curve is penetrated", which is not a normal curve.
- **1.3 Hypothesis Testing and Confidence Interval** ◐ Investment Research → Factor Workbench → Factor Verification; Strategy Workbench → Online Physical Examination. Look at the IC, t value, sample interval and conclusion; the page gives the test results, and the sample size and premise are still judged in the text.
- **1.4 Multiple Test** ◐ Investment Research → Strategy Workbench → Strategy Evolution; Research Bench → Evolution. Look at the number of variants, PBO, DSR, Reality Check; 262 candidates are batch results, not a page button.

### Module 2｜Factor Study

- **2.1 Factor Model Genealogy** ● Investment Research → Factor Workbench → Factor Dictionary/Factor Arena; Stock Selection → Factor Stock Selection. Let’s first look at the factor definitions and classifications, then look at the comparison on the same stage in the arena, and finally look at which factor exposures are brought into positions on the stock selection page.
- **2.2 Factor classification and testing indicators** ● Factor Workbench → Factor Verification/Factor Backtesting. Factor verification looks at IC, ICIR, stratification and turnover; factor backtest looks at net value, annualization, drawdown and Sharpe; the two tabs combined are "accurate, profitable, expensive or not."
- **2.3 Standard eight-step process** ◐ Research Bench → Research Ledger/Experiment; Factor Workbench → Candidate Factor. Look at the status changes of a candidate factor from creation, verification to positive, and find the missing items according to the eight-step process; there is no button to "complete the eight steps with one click".
- **2.4 Direction Pit** ● ​​Factor Workbench → Factor Dictionary; Factor Verification. Open the factor definition and look at the semantic fields such as `direction`, and then look at the IC symbol of the verification result; when the direction field is missing, the page may still run, but the conclusion will be reversed.

### Module 3｜The Science of Backtesting

- **3.1 Vectorization vs. Event-driven** ● Strategy workbench → Strategy backtesting; Simulated trading → Signals and transactions/review. For the same strategy, first look at the backtest net value, and then look at the actual transactions and net value of the simulated market; the difference between the two curves is the difference between "map" and "driving".
- **3.2 Look Ahead Bias** ◐ Strategy Workbench → Backtest Consistency; Strategy Backtest. Check whether the classmates' reruns and the actual transactions on the simulated market match up, and focus on checking whether there is any misalignment between the signal day and the transaction date; the page will not automatically mark "Look ahead here", so you have to explain the difference yourself.
- **3.3 Data Trap** ● Settings → Market Data → Data Checkup; System Health → Data Freshness/Data Source Status. The data physical examination looks at missing, duplicate, unit and coverage rates; the freshness looks at the last update time; when the data is not clean, all subsequent backtests will not count.
- **3.4 Cost Friction** ● Strategy workbench → Strategy backtesting (cost parameters); Simulation performance → Caliber and assumptions; Transaction → Transaction flow. Run the cost switch once before and after, and then look at the change of hands and transaction price difference; slippage is not a book number, but the deviation between the transaction price and the signal price.
- **3.5 Overfitting Correction** ● Strategy Workbench → Strategy Evolution; Research Bench → Evolution. Look at the number of variants, PBO, DSR and Reality Check; the page will intercept promotions that fail to pass, and you don’t need to manually calculate PBO.

### Module 4｜Performance Evaluation

- **4.1 Indicator system and realistic scale** ● Simulation performance → Net value and drawdown/sub-strategy attribution; Portfolio management → Performance comparison. Look at Sharp, Sortino, Calmar, maximum drawdown and recovery days together; if you look at Sharp alone, you will be deceived by the tail risk.
- **4.2 Pitfalls of annualization** ● Simulation performance → caliber and assumptions; portfolio management → performance comparison; factor workbench → factor backtesting. It depends on whether the page uses 244, 250 or 252 trading days. Don’t take the annualized value of the short sample as a conclusion; the caliber is written in the tooltip or description.
- **4.3 Attribution analysis** ● Simulation performance → attribution by strategy; portfolio management → performance comparison; AI team → AI attribution division. Let’s first look at the profit and loss and winning rate of the sub-strategy, then look at the benchmark difference, and finally look at the explanation of AI attribution; attribution is to separate the source, not to find a reason for the income.
- **4.4 Tail risk** ◐ Risk control center → Dashboard; Simulated performance → Maximum drawdown; Portfolio management → Performance comparison. The reference project does not have an independent VaR page. Tail risk mainly depends on the maximum retracement, stop loss trigger, QVIX and position coefficient; VaR/CVaR is the mathematical language for understanding these indicators.

### Module 5 | Combinations and Positions

- **5.1 MPT and decentralization** ● Portfolio management → Performance comparison; Factor workbench → Factor verification (correlation diagnosis). Look at the portfolio volatility, retracement and correlation, and compare it with the equal-weighted portfolio; diversification is not about "buying more", but "low correlation".
- **5.2 Kelly's Formula and Position Discipline** ◐ Risk Control Center → Dashboard (Position Coefficient); Simulated Trading → Settings/Day Plan. Look at the position coefficient, single limit and total position limit, and understand the "semi-Kelly spirit" on the page; don't expect to have a "Kelly position" input box.
- **5.3 Volatility Targeting** ◐ Risk Control Center → Dashboard (QVIX, position coefficient); simulated performance. Look at how the volatility gear suppresses the position coefficient, and then see if the net value fluctuations are pinned; when the page prompts "The volatility gear is not in effect," record it truthfully and don't pretend that the strategy has this constraint.
- **5.4 Position Gate Project** ● ​​Risk Control Center → Dashboard/Rules; Simulated Trading → Order; Settings → Configuration Center. Look at the rules, reasons for interception and audit logs; the point is not "whether you can place an order", but "whether the system will reject it for you when it exceeds the limit".

### Module 6｜Trading system architecture

- **6.1 Organization layering vs 9 modules** ● Settings → System Health (Service Status/Data Source/Freshness/Pre-disk Readiness). Go through the four tabs and then check the 9 modules; the layers that can be seen on the page are "pipelines", and the layers that cannot be seen are often research methodologies.
- **6.2 Data Pipeline and Time-Point Data** ● Settings → Market Data → Data Checkup; System Health → Data Freshness. Look at `as_of`, last update time, coverage and abnormal rows; PIT is not a switch on the page, but asks "Did you know it at the time" every time you get the number?
- **6.3 Scheduling and Guardian** ● Settings → Scheduled tasks; Notification Center; System Health. Look at the last run, next run, failure record and notification of the task; guarding is not "the timer does not hang up", but "someone knows and can heal itself after it hangs up".
- **6.4 Execution System** ● Trading → Simulated Trading → Day Plan/Order/Signal and Transaction; Trading → Transaction Flow. Press "Plan → Commission → Transaction" to look at the funnel and calculate the transaction rate and rejection reasons; a low transaction rate is not necessarily a bad thing, it may be that the risk control is working correctly.
- **6.5 Three gates of risk control system** ● Risk control center → Dashboard/Rules; Simulated trading → Order; Settings → Configuration center. Look at what was blocked in the pre-inspection, circuit breaker during the event, and post-audit; the reason for the interception is much more useful than the three words "rejected".

### Module 7｜Machine Learning

- **7.1 The difference between quantitative ML and Kaggle** ● Investment research → Model workbench → Model training / prediction tracking / physical examination file. First look at how to split the training set and verification set, then look at prediction tracking, and finally check whether it is qualified to go online; the enemy of quantitative ML is not accuracy, but out-of-sample and low signal-to-noise ratio.
- **7.2 Feature Engineering and Importance Interpretation** ● Factor Workbench → Factor Dictionary/Candidate Factor; Model Workbench → Model Training. Look at the feature list, importance and direction, and then go back to the factor dictionary to confirm the definition; high importance does not mean causation, it may be leakage or collinearity.
- **7.3 Walk-forward and rolling verification** ● Model workbench → Model training / prediction tracking / physical examination file. Look at the rolling window, the results of each fold and the out-of-sample performance; the beautiful results of one segmentation do not count, it depends on whether it is stable when changing the window.
- **7.4 ML Engineering Pit** ● ​​Model workbench → Model training; system health; notification center. Look at the model version, training time, products and failure records; the most common pitfalls in ML engineering are not the algorithm, but the data version and feature timing.

### Module 8｜Research Engineering

- **8.1 Complete Research Cycle** ● Research Bench → Today’s Conclusion/Research Ledger/Experiment/Evolution. From "what to watch today" to "where is the topic?" to "who really made money"; research is not a one-time backtest, it is a state machine.
- **8.2 Pre-registration and reproducibility** ◐ Research Bench → Research Account/Experiment; Strategy Workbench → Online physical examination. Check whether the hypotheses, samples, and criteria have been registered before taking action, and then look at the seven-step evidence for the online physical examination; pre-registration is not a ceremony, but to prevent subsequent changes in caliber.
- **8.3 A real review** ● Simulated trading → review; trading → daily trading briefing → review; AI team → AI attribution division. Select a transaction and review it according to "Plan → Execution → Result → Reason"; the review should leave a searchable record, not just write "pay attention next time".
- **8.4 Retirement Mechanism** ● Strategy Workbench → Strategy Catalog/Online Physical Examination/Strategy Evolution; Research Bench → Ledger. Look at the strategy level, status and last backtest; retirement and downgrade are not failures, they are to prevent bad strategies from continuing to eat up funds.

### Module 9｜Microstructure and A shares

- **9.1 Order Book and Liquidity** ◐ Market Data Center → Market Panorama/Dragon and Tiger List; Simulated Trading → Signals and Transactions. Look at the difference between the transaction price and the signal price, buying and selling activity, and hand changes; the reference project does not have an L2 order book page, and spread can only be estimated from the transaction and market data.
- **9.2 A-share system constraints** ● Simulated trading → Day plan/order; Settings → Market data → Data physical examination. Bullish limit, T+1, suspension, ST interception and mark; institutional constraints are not assumptions in backtesting, but a hard boundary for whether an order can be filled.
- **9.3 Falsification of a factor** ● Market Data Center → Dragon and Tiger List (five-dimensional scoring + AI review); Factor Workbench → Factor Verification. First look at the five-dimensional score, then look at the next day's performance and t-value; whether an intuition can be used will ultimately be determined by the falsification process.
- **9.4 Compliance Boundary** ○ Settings → Configuration Center/AI Service; Key Scan of Project Repository. There is no "Compliance" menu. Compliance is engineering discipline: open data, do not touch insider information, do not submit keys, and trace sources; this section is about habits, not pages.

### Module 10｜Mental Expectations and Routes

- **10.1 Realistic expectations** ● Simulation performance; portfolio management → performance comparison; trading → daily trading briefing. Look at the annualization, Sharpe, maximum retracement and sample length, and then compare it with the actual scale of the text; calibrate first, and then talk about efforts.
- **10.2 From Project to System** ● Research Bench → Today’s Conclusion/Evolution; Strategy Workbench → Strategy Evolution/Online Physical Examination; System Health. Press "Research → Execution → Risk Control → Operation and Maintenance" to find bottlenecks, sort by leverage points, and do not use even force.
- **10.3 Three-layer book list and graduation project** ○ Course homepage, this page, and actual battle line. Choose a graduation project and register for acceptance according to the score sheet; there is no product entry in this section, and the output is your own research file.

### last sentence

**When you cannot find a button, first determine which category it belongs to:** If there is an independent page (●), click the menu; if it is embedded in the process (◐), go to the tab and result table of the corresponding page to find it; if there is no page (○), go back to the background rules and engineering disciplines. Don't read the database to find a button that doesn't exist - the course teaches you judgment, not table lookup.

---

Backlinks:

- [Course](/en/docs/)
- [00 Introduction](/en/docs/m0/)
- [02 Factor Research](/en/docs/m2/)
- [Start from Zero](/en/docs/zero/)

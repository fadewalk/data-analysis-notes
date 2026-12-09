# Module 7 — Machine Learning

> How quant ML differs from Kaggle, feature engineering, walk-forward validation, and ML engineering traps.

---

LLMS index: [llms.txt](/en/llms.txt)

---

> **English edition.** This is a full English translation of the Chinese chapter. Formulas, code, links and figures are unchanged; the Chinese original remains authoritative.

> **Pre-reading background (zero foundation)**: This chapter will use "features, labels, and overfitting". If you are not familiar with it yet, first read Sections 06 and 07 of [Starting from Zero](/en/docs/zero/). This chapter first answers a question:**What exactly does machine learning amplify in quantification?**

Machine learning has a polarizing reputation in quantification: either it is praised as having the Midas touch, or it is dismissed as an advanced overfitter. This module wants you to stand in the middle - know where it works (amplifying weak real signals), where it fails (high complexity models on low signal-to-noise ratio data), and what engineering disciplines are required to safely connect it to a reference project. Chapter Four: Cognitive Differences (7.1), Feature Engineering and Importance Interpretation (7.2), Walk-forward and Rolling Verification (7.3), ML Engineering Pitfalls (7.4). Core position: The success or failure of quantitative ML lies half in methodology (restraint) and half in engineering (separation of training and inference).

## 7.1 The difference between quantitative ML and Kaggle

### learning objectives

- Name the three core differences between quantitative ML and Kaggle competitions: signal-to-noise ratio, non-stationarity, and small samples
- Explain why financial time series do not use accuracy evaluation, but use IC
- Estimate the true sample size of 12-year daily data and constrain the model complexity accordingly
- Establish the expectation that "ML is a signal amplifier, not something out of thin air"

### text

**Let’s talk about people first.** In Kaggle competitions, high accuracy is king; in quantification, high accuracy may just be overfitting. This chapter talks about three fundamental differences between financial time series and Kaggle: low signal-to-noise ratio, non-stationarity, and small samples.

**Look at a comparison table first.** Almost every intuition you develop on Kaggle must be reversed in financial time series:

| Dimensions | Kaggle competition | Quantitative daily frequency prediction |
|------|-------------|--------------|
| Signal-to-noise ratio | High (image label determined) | Very low, predictable components are often on the order of 1%~2% R² |
| Distribution | Training/testing is approximately identically distributed | Non-stationary, market style drifts over time |
| Sample size | One hundred thousand to one million level | 12-year daily line ≈ 2900 trading day cross-section points |
| Evaluation | accuracy / AUC | IC / ICIR (ranking related, not classification right or wrong) |

**Signal to noise ratio.** Very little of the daily stock return can be predicted by yesterday's information - most of the explainable variance is occupied by noise (random fluctuations, news shocks, liquidity jitters). This means that even if the model learns true signals, its prediction accuracy is only in the single-digit percentage range. Vernacular intuition: Kaggle is like driving on a highway during the day, while quantitative ML is about finding a way in dense fog with a sense of contours - turning the steering wheel (high complexity model) will only cause a crash (overfitting), and small corrections (shallow model + strong regularization) are correct.

**Non-stationary.** The cat in the image will still be a cat five years from now, but the meaning of "momentum" in 2015 and 2020 may be completely different: the structure of participants has changed, supervision has changed, and styles have rotated. The inconsistency between the training distribution and the future distribution is a unique curse of quantized ML, which directly determines that the verification protocol must go in time series (walk-forward in 7.3) instead of randomly slicing.

**Small sample size.** The 12-year daily line ≈ 2900 trading days, and this is not 2900 independent samples - daily returns are autocorrelated, cross-sectional stocks rise and fall at the same time, and effective samples are discounted. The sample size directly limits the upper limit of model complexity: deep networks often have millions of parameters, which is a disaster for 2900 effective sample points. Adding stocks horizontally can expand the sample, but the amount of effective information is much smaller than the nominal sample number.

**Evaluation indicators: Why not use accuracy.** The true distribution of the ups and downs classification is close to 50/50, and accuracy ≈ 50% is an information-free baseline; and the contribution of weak true signals to accuracy is drowned by noise, and you cannot tell whether the model is good or bad at all. Related to switching from quantitative evaluation to ranking:

```
IC = corr(rank(f_t), r_{t+K})
```

`f_t` is the cross-sectional prediction score (or factor value) on day t, `r_{t+K}` is the future K-day return, and the Spearman correlation is calculated after rank. Empirical scale: Daily average IC absolute value 0.02~0.05 is available. Above 0.05 is rare and overfitting should be suspected; stability is evaluated with `ICIR = mean(IC) / std(IC)`. Note that this is the same ruler as the factor test of m2 - the ML model only replaces factor scoring with machine scoring, and the evaluation language remains unchanged.

**Why it matters.** These three differences determine the three inevitable choices for quantitative ML: choose shallow models (linear regression, shallow gradient boosting trees), choose sequential verification protocols (walk-forward, not K-fold), and choose conservative expectations management (IC 0.03 is success, don’t use Kaggle’s 0.9 AUC to imagine quantification).

### Project confirmation

> **Reference project verification**
> The `stock_history` table of the reference project has about 6.13 million daily lines, which looks very "big data", but for the timing test of a single signal, the independent time section you can use is the 12-year daily line ≈ 2900 trading days - more data does not mean more samples. This is the first lesson to be reminded repeatedly before expanding the ML line for the pred layer. After studying the candidate play styles that have been tested online, almost none of them survived under the strict timing gate, which also proves the cruelty of the low signal-to-noise ratio environment: the problem is not that the model is not strong enough, but that the signal itself is so weak that it requires extremely restrained methods to avoid being overwhelmed by the noise.

### Functional verification

**What to verify**: Look at how model training/verification is cut, and determine whether it is quantified ML rather than Kaggle

**Entrance**: Investment Research → Model Workbench → Model Training/Prediction Tracking/Physical Examination File

**How ​​to do it**:

1. Open model training and first look at the training set, validation set and time segmentation.
2. Go to prediction tracking to see out-of-sample performance, and then go to the physical examination file to see if you are qualified to go online.
3. If the slicing is random rather than timed, stop first: this is more like Kaggle, not quantization.

**What to look for**: training/validation segmentation, out-of-sample performance, online status; high accuracy does not mean that it can be traded.

**Boundary**: Under low signal-to-noise ratio, complex models can easily remember the noise; look at walk-forward first, then model complexity.

### References

- "Advances in Financial Machine Learning" (López de Prado, Wiley, 2018) — Chapter 1~2 systematically talks about the signal-to-noise ratio and sample issues of financial ML
- [stefan-jansen/machine-learning-for-trading](https://github.com/stefan-jansen/machine-learning-for-trading) — ML4T open source book warehouse, starting from the characteristics of transaction data and then moving on to the model
- Kelly & Xiu 2023 Review "Financial Machine Learning" (SSRN working paper) - a panoramic review of the current status of financial ML in the academic community
- Within the project: `src/backend/app/services/pred/` (prediction and AI layer), `src/backend/app/services/rs/playbook/` (playing method verification)

### Self-test

1. Why can’t the 12-year daily line be regarded as 2900 independent samples?
<details><summary>View answer</summary>There is autocorrelation in daily returns, and cross-section stocks rise and fall at the same time, resulting in high correlation. The effective sample is much smaller than the nominal sample number; 2900 is only the upper limit of the time section, not the amount of independent information. Expanding the sample can only add stocks horizontally, but effective information must still be discounted based on cross-sectional correlation.</details>

2. Why does accuracy have no information in the second financial classification?
<details><summary>View answer</summary>The distribution of ups and downs is close to a 50-50 split, and the accuracy of the uninformed baseline is about 50%; the contribution of the weak true signal (daily average IC 0.03 magnitude) to the classification is drowned by the noise, and no model difference can be seen. Ranking correlation (IC) reflects the model's ability to "rank the good ones first".</details>

3. What is the average daily IC available? What indicators are used to measure stability?
<details><summary>View answer</summary>Absolute values ​​of 0.02~0.05 are available, and values ​​above 0.05 are rare and overfitting is suspected first; for stability, ICIR = mean(IC)/std(IC) is used, and is often combined with hierarchical monotonicity (m2) cross-validation.</details>

4. What two types of errors will Kaggle's random K-fold make in financial timing?
<details><summary>View answer</summary>Autocorrelation leakage (samples from adjacent trading days are highly similar, and the training set has "seen" the test day twins) and label overlap leakage (K-day return labels cause the label windows of adjacent samples to overlap with each other). See purge and embargo in 7.3 for details.</details>

5. **Variation Migration**: Change the sample from "about 2900 trading days on the 12-year daily line" to "only look at the daily line in the past 3 years". How to adjust the upper limit of your model complexity and IC expectations?
<details><summary>View answer</summary>
Judgment basis: The effective samples are reduced from about 2900 time section points to about 700, and they are still discounted according to autocorrelation and cross-section correlation - the sample size directly seals the upper limit of the model complexity. The fewer the samples, the lower the upper limit, the model family should be shallower and the regularity should be stronger; IC expects to maintain the conservative scale unchanged (the predictable components are still in the single-digit percentage level under low signal-to-noise ratio). Fewer samples will only make overfitting easier, and will not make the signal stronger. The most common mistake: when there are too few samples, the verification discipline is relaxed (using random segmentation to "save" the sample size instead), and leaks are used to make up for the samples. Recommended practice: m7.1.
</details>

## 7.2 Feature Engineering and Importance Interpretation

### learning objectives

- Master the three hard requirements for ML features: stability, no look-ahead, and intertemporal stability
- Ability to interpret the differences and biases between gain importance and SHAP importance
- Will use PSI to monitor feature distribution drift and provide disposal actions
- Understand the trade-off logic of Project 13 Factor ML Line "Small and Stable"

### text

**Let’s talk about people first.** If you feed the price and trading volume directly to the model, the model may learn the "future function". This chapter first talks about the three hurdles that features must pass: don’t drift randomly in distribution, don’t peek at time points, and don’t fail across periods. Then we’ll talk about how to use two diagnostic tools to see if it drifts, and what exactly the model relies on to make predictions.

**Three hard requirements for feature engineering.** In quantification, features are factors (m2’s factor library directly becomes ML’s feature library), but ML has three additional thresholds for features:

1. **Stationary**: Non-stationary quantities such as original price and original trading volume cannot be directly entered into the model. Cross-sectional transformation must be performed - cross-sectional z-score or cross-sectional rank. Why use cross-section instead of time-series normalization? The cross-section transformation only relies on the information of the current day, naturally without looking ahead, and allows cross-sections on different dates to be compared.
2. **No lookahead**: The feature must be fully countable at the close of day t. Any use of information beyond day t is characterized by look-ahead bias - the lesson of m3 is equally fatal here.
3. **Intertemporal Stability**: The feature distribution cannot drift drastically over time. If the cross-sectional mean is 0 today and 3 next year, the rules learned by the model will be invalid.

**Section normalization formula** (rank version recommended, more robust to fat tails):

```
z_{i,t} = (x_{i,t} - median_t) / (1.4826 * MAD_t) # Section z-score
rank_{i,t} = rank(x_{i,t}) / N_t - 0.5 # Section rank, falls in [-0.5, 0.5]
```

Symbol: `x_{i,t}` is the original eigenvalue of stock i on day t, `median_t` is the median of the full cross-section on that day, `MAD_t` is the**median absolute deviation** of the full cross-section on that day (median absolute deviation: each value minus the median takes the absolute value, and then takes the median of these absolute values), `N_t` is the number of stocks in the cross-section on that day. `1.4826` is a conversion constant: `1.4826 × MAD ≈ 标准差` under normal distribution. Multiply it and the result normalized by MAD is of the same order as the ordinary z-score. Calculation example: if the median of the day is 0, MAD = 1, and a certain stock is `x = 2`, then it is `z = 2/(1.4826×1) ≈ 1.35`; if the rank version ranks the stock at the 80th percentile of the day, then it is `rank = 0.8 − 0.5 = 0.3`. Neither MAD nor the median is dominated by extreme values, so this version is more resistant to fat tails than "mean minus standard deviation".

**Tag definition** Aligned with IC: The tag takes the future K-day return `r_{t,t+K} = close_{t+K} / close_t - 1`, and K is consistent with the period you intend to hold. `close_t` is the closing price on day t, and `close_{t+K}` is the closing price K trading days later; this label is not yet known at the closing time on day t, and is just used to test the prediction on day t. When doing regression, it is recommended to perform cross-sectional rank or winsorize on the labels, otherwise the fat-tailed income will dominate the loss function, and the model will learn to "predict extreme market conditions" rather than "predict ranking".

**Importance interpretation: gain vs SHAP.**LightGBM's own gain importance (accumulation of gains by splits) has two known biases: favoring high-cardinality continuous features and favoring splits close to the root node. SHAP uses game theory to fairly allocate the contribution of each prediction to the features, and can also see the direction (whether a high value of a feature pushes up or pulls down the prediction). Practical caliber:

- In the first screening, look for gain (fast), and after careful reading, look for SHAP (accurate). When the two come to a conclusion, trust SHAP.
- High importance does not equate to causation: the feature may simply be a proxy for other true drivers
- Importance must be reproduced over multiple rolling windows, and the top features of a single window are often noise

**Characteristic intertemporal stability: PSI.** Population Stability Index measures the drift of feature distribution from training period to validation period:

```
PSI = Σ_i (p_train_i - p_oot_i) * ln(p_train_i / p_oot_i)
```

Symbol: `i` is the bin number, `p_train_i` is the sample proportion of the i-th bin in the training period, `p_oot_i` is the proportion of the same bin in the observation period (out-of-time), `Σ_i` sums all bins. Intuitive understanding: the closer the proportions of the two periods are, and both `p_train − p_oot` and `ln(p_train/p_oot)` approach 0, the smaller the PSI is; if the proportion of a certain box drops from 50% to 30%, this box will contribute a significant positive value. Calculation example: the proportion of the two boxes changes from (0.5, 0.5) to (0.7, 0.3), the first box contributes `(0.5−0.7)×ln(0.5/0.7) ≈ 0.067`, the second box contributes `(0.5−0.3)×ln(0.5/0.3) ≈ 0.102`, PSI ≈ 0.17 - falling in the "warning" interval. Bin by quantile and then compare bin by bin. Experience threshold: PSI < 0.1 稳定；0.1~0.25 警惕；> 0.25 This feature is not credible in the real market - the distribution has changed, and the model has learned the laws of the old world.

**Why it matters.** The ML line for the reference project behaves as a 13-factor ML line - using only 13 factors as features. This is not a limitation of computing power, but a choice: in a low signal-to-noise ratio environment, hundreds of weak features will cause the model to treat noise as a rule, and 13 stable features will leave the model no room for cheating. The essence of feature engineering is to "delineate the scope of learning" for the model.

### Project confirmation

> **Reference project verification**
> Referring to the 13-factor ML line of the project, the candidate factors are first precipitated into daily cross-sections of `factor_value` on the research platform, and then 13 inter-temporally stable, non-lookahead factors are selected as feature sets. The number 13 itself is a product of restraint—ask three things before adding an extra feature: Is its PSI stable over 12 years? Does importance replicate on rolling windows? Is the direction consistent with known economic intuition? If you can't pass the three questions, you won't be included in the feature set. After repeatedly looking at the survival rates of candidate play styles on the research line, I am even more convinced: subtracting the feature set is more valuable than adding the model.

### Functional verification

**What to verify**: Look at feature importance and factor definitions to eliminate leakage and collinearity

**Entrance**: Investment Research → Factor Workbench → Factor Dictionary/Candidate Factor; Investment Research → Model Workbench → Model Training

**How ​​to do it**:

1. See the feature importance list in model training.
2. The back factor dictionary confirms the definition, direction, and timing of each feature.
3. For features of unusually high importance, check for leaks and collinearity first, rather than being happy first.

**What to look at**: Feature importance, direction, coverage, definition; importance does not equal causation.

**Boundary**: The page will not determine the leak for you; whether the feature is available on day t depends on the text and PIT caliber.

### References

- [shap/shap](https://github.com/shap/shap) — SHAP official repository, TreeExplainer works with LightGBM out of the box
- "Advances in Financial Machine Learning" - Chapter 8 focuses on feature importance (comparison of MDI/MDA/SHAP)
- [microsoft/LightGBM](https://github.com/microsoft/LightGBM) — Parameter documentation: Values ​​and meanings of `importance_type`
- Item table `factor_value`, `factor_scores_daily` — Experimental field for factor cross-section and scoring

### Self-test

1. Why should feature standardization use cross-sectional transformation instead of time series standardization?
<details><summary>View answer</summary>Cross-sectional transformation only uses the current day's information, naturally without looking ahead; time series standardization uses the mean variance of the entire sample, leaking future information into historical features, and the "historical mean" has no predictive significance in a non-stationary environment. Section transformation also allows sections on different dates to be compared.</details>

2. gain importance What are the two known biases? What did SHAP make up for?
<details><summary>View answer</summary>Prefer high cardinality continuous features and favor splits close to the root node. SHAP fairly allocates the contribution of each prediction to the features and also gives the directionality (positive/negative contribution). When the two fight, SHAP is trusted.</details>

3. What do the three interval thresholds of PSI mean? What to do if the threshold is exceeded?
<details><summary>View answer</summary>PSI<0.1 分布稳定；0.1~0.25 警惕、加强监控；>0.25 The feature distribution has seriously drifted, and the real offer is not credible—eliminate or modify (such as changing the cross-section rank) from the feature set before evaluating again.</details>

4. Why does the ML line of the reference project only select 13 factors as features?
<details><summary>View answer</summary>The more features there are in a low signal-to-noise ratio environment, the easier it is for the model to treat noise as a pattern; 13 factors that are intertemporally stable and have no look-ahead constitute a "small and stable" feature set, which compresses the model's cheating space and makes the interpretation of importance more reliable.</details>

5. **Variation Migration**: Change the feature set from "13 intertemporal stable factors" to "200 factors newly selected after changing the market". How should you check it before going online?
<details><summary>View answer</summary>
Judgment basis: Follow the three questions in 7.2 one by one - is the PSI of each feature stable throughout history? Does significance replicate across multiple rolling windows? Is the direction consistent with known economic intuition? If you can't pass the three questions, you won't enter the feature set; the "small but stable" trade-off logic will not be invalidated by changing markets - the more features there are in a low signal-to-noise ratio environment, the easier it is for the model to treat noise as a rule. The most common mistakes: only looking at the single-window gain importance and letting the feature pass, high cardinality bias mixes pseudo features into the feature set. Recommended training: m7.2.
</details>

## 7.3 Walk-forward and rolling verification

### learning objectives

- Explain clearly the two types of leaks of random K-fold on time series data, and be able to draw a correct time segmentation diagram.
- Master the functions of purge and embargo patches
- Write restrained LightGBM hyperparameters for a small sample size of 2900 points
- Evaluate models with rolling IC series instead of single-point metrics

### text

**Let’s talk about people first.** Randomly splitting the training set and test set is equivalent to letting the model peek into the future in terms of time series data. This chapter talks about rolling verification: only use past training, followed by future testing, and then roll forward; there is also an isolation period between training and testing.

**Why random K-fold is wrong.** Two leakage channels: First, adjacent samples on the trading day are highly similar (price sequence autocorrelation), and random segmentation is equivalent to allowing the training set to "have seen" the twin brothers on the test day; second, label overlap - the label is the future K-day earnings, and the label window of sample t and sample t+1 overlaps by K-1 days. The label of the training sample contains the earnings of the test period, which is equivalent to copying the answer into the training set.

**Walk-forward protocol.** Strictly simulate "you can only use the past to predict the future":

```
Window 1: train [t0, t1) → predict [t1, t1+h)
Window 2: train [t0, t2) → prediction [t2, t2+h) # expanding, or fixed length scrolling
...
Putting together the IC of all prediction windows = the true extrapolation score of the model
```

Symbol: `t0` is the starting point of the sample, `t1` and `t2` are the training deadlines of each round, `h` is the length of each prediction window (such as 21 trading days); `[` means that the day is included, and `)` means it is not included. Expanding means that the training window only increases but not decreases from t0, and rolling means that the fixed-length window slides backward. There is only one iron rule: the prediction window is always after the training window; the following purge/embargo interval must be left between the two windows according to the label span K.

**Purge and embargo.**Two patches with overlapping patch labels:

- **Purge**: Delete samples from the training set where the label window intersects with the test window. If the label spans K days, delete the training samples K-1 days before the starting point of the test window - because the labels of these days use the price in the test window, and keep them to put the answers into the training set in advance.
- **Embargo (Isolation)**: Leave an additional buffer after the test window (López de Prado recommends that the magnitude is approximately equal to the label span) to prevent extreme market conditions during the test period from affecting the next training window through residual autocorrelation. On the date axis, there are two cuts: `train_end = test_start - K` and `next_train_start = test_end + embargo_days`: `train_end` is the last day of this round of training, `test_start` is the first day of the test window, `K` is the label span (K-day income in the future), `test_end` is the last day of the test window, and `embargo_days` is the number of isolation days. Calculation example: K=5, the test window starts on June 1st, and training can only be used until May 27th (inclusive); the test window ends on June 21st, embargo is 5 days, and the next round of training starts on June 27th at the earliest.

**LightGBM super parameter restraint.** On 2900 valid sample points, the default super parameters are too luxurious. Restraint list:

```
num_leaves 15~31 # The default value of 31 is already the upper limit, do not increase it further
max_depth         3~5
min_data_in_leaf >= 50 # Below this number is recording samples
learning_rate     0.01~0.05
feature_fraction 0.6~0.8 # Randomly drop features to suppress the collusion of related features
Early stopping uses the last period of the time series as the verification set (not a random verification set)
```

The names of these parameters must also be readable: `num_leaves` is the maximum number of leaves each tree can grow (the more, the easier it is to remember the sample details); `max_depth` is the upper limit of tree depth; `min_data_in_leaf` is the minimum number of samples required for a leaf to be allowed to continue to split (the larger the more conservative); `learning_rate` is the contribution step size of each tree to the final prediction (the smaller it is, the slower and more stable the learning is); `feature_fraction` It is the proportion of features randomly selected for each split (to reduce the impact of "collusion" of highly correlated features); early stopping uses a period further back in time as the verification set, and stops early when the verification score no longer improves.

**The hyperparameter search itself is a multiple test.** Grid search 20 sets of super parameters and pick the set with the highest rolling IC - you have just done 20 more hypothesis tests (echoing m1's N/20 false positives). Correct approach: Determine the super parameter range in advance (the above table is the answer), verify it once, and do not search.

**Evaluation caliber.** Instead of looking at single point indicators, look at the IC sequence spelled out by the rolling window: mean, ICIR, annual stability, and worst window. A model with a bull market window IC of 0.08 and a bear market window IC -0.02 is not as good as a model with a full IC of 0.03 - the former learns market conditions, not signals.

**Why it matters.** Validation protocols are the only line of defense between quantifying ML and having "nice curves". If the protocol is wrong, all subsequent indicators are refined based on self-deception - the more refined the error, the harder it is to detect.

### Project confirmation

> **Reference project verification**
> The verification method of the reference project research line adheres to the sequential rolling window instead of random segmentation: the training window only looks at the past, the prediction window only looks at the future, label overlapping segments are purged, and the rolling IC sequence passes the gate before the verification is passed. LightGBM only uses restrained hyperparameter combinations on this line - complexity in small samples is the risk itself. Any time you "adjust parameters to make the IC look better", it's worth asking first: Is the signal getting stronger, or is overfitting becoming more refined? This sentence is a code of conduct established after seeing too many beautiful curves.

<figure><svg viewBox="0 0 640 280" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="wfPurge" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--fg2)" stroke-width="1.5"/>
    </pattern>
    <marker id="wfArr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="var(--fg2)"/>
    </marker>
  </defs>
  <line x1="30" y1="46" x2="600" y2="46" stroke="var(--fg2)" stroke-width="1.5" marker-end="url(#wfArr)"/>
  <text x="30" y="36" font-size="12" fill="var(--fg2)">过去</text>
  <text x="600" y="36" font-size="12" fill="var(--fg2)" text-anchor="end">现在</text>
  <rect x="40" y="80" width="180" height="26" rx="8" fill="var(--ok)" fill-opacity="0.15" stroke="var(--ok)" stroke-width="1.5"/>
  <text x="130" y="97" font-size="13" fill="var(--fg)" text-anchor="middle">训练窗 1</text>
  <rect x="220" y="80" width="20" height="26" fill="url(#wfPurge)" stroke="var(--fg2)" stroke-width="1.5" stroke-dasharray="3 3"/>
  <rect x="244" y="80" width="96" height="26" rx="8" fill="var(--accent)" fill-opacity="0.18" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="292" y="74" font-size="12" fill="var(--fg2)" text-anchor="middle">h = 21 日</text>
  <text x="292" y="97" font-size="13" fill="var(--fg)" text-anchor="middle">测试窗</text>
  <rect x="344" y="80" width="26" height="26" fill="none" stroke="var(--fg2)" stroke-width="1.5" stroke-dasharray="3 3"/>
  <text x="230" y="121" font-size="12" fill="var(--fg2)" text-anchor="middle">purge</text>
  <text x="357" y="121" font-size="12" fill="var(--fg2)" text-anchor="middle">embargo</text>
  <rect x="40" y="140" width="260" height="26" rx="8" fill="var(--ok)" fill-opacity="0.15" stroke="var(--ok)" stroke-width="1.5"/>
  <text x="170" y="157" font-size="13" fill="var(--fg)" text-anchor="middle">训练窗 2（expanding）</text>
  <rect x="300" y="140" width="20" height="26" fill="url(#wfPurge)" stroke="var(--fg2)" stroke-width="1.5" stroke-dasharray="3 3"/>
  <rect x="324" y="140" width="96" height="26" rx="8" fill="var(--accent)" fill-opacity="0.18" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="372" y="157" font-size="13" fill="var(--fg)" text-anchor="middle">测试窗</text>
  <rect x="424" y="140" width="26" height="26" fill="none" stroke="var(--fg2)" stroke-width="1.5" stroke-dasharray="3 3"/>
  <rect x="456" y="140" width="80" height="26" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <text x="496" y="157" font-size="12" fill="var(--fg2)" text-anchor="middle">下一训练窗</text>
  <rect x="40" y="181" width="14" height="14" rx="4" fill="var(--ok)" fill-opacity="0.15" stroke="var(--ok)" stroke-width="1.5"/>
  <text x="62" y="192" font-size="12" fill="var(--fg)">训练窗：只用过去，expanding 逐窗扩大</text>
  <rect x="40" y="205" width="14" height="14" rx="4" fill="var(--accent)" fill-opacity="0.18" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="62" y="216" font-size="12" fill="var(--fg)">测试窗：h = 21 日，各窗预测拼成滚动 IC 序列</text>
  <rect x="40" y="229" width="14" height="14" fill="url(#wfPurge)" stroke="var(--fg2)" stroke-width="1.5" stroke-dasharray="3 3"/>
  <text x="62" y="240" font-size="12" fill="var(--fg)">purge：删训练尾段，标签 K=5 → 删 K−1 = 4 日</text>
  <rect x="40" y="253" width="14" height="14" fill="none" stroke="var(--fg2)" stroke-width="1.5" stroke-dasharray="3 3"/>
  <text x="62" y="264" font-size="12" fill="var(--fg)">embargo：测试窗后再空 5 日 ≈ 标签跨度，防残留自相关</text>
</svg><figcaption>图 7.3-1 Walk-forward 滚动验证：训练窗只吃过去、测试窗只看未来；purge 删标签重叠（K−1=4 日），embargo 在测试窗后再空 5 日缓冲</figcaption></figure>

### Functional verification

**What to verify**: Look at the rolling window and the results of each fold to determine whether the model is stable.

**Entrance**: Investment Research → Model Workbench → Model Training/Prediction Tracking/Physical Examination File

**How ​​to do it**:

1. Open model training and look at the rolling window and folds.
2. Go to Forecast Tracking to see the out-of-sample performance of each fold, and note whether any particular fold is particularly poor.
3. Go back to the physical examination file to see the conclusion; a beautiful result of one segmentation does not count.

**What to look at**: window, fold number, performance per fold, out-of-sample stability; stability is more important than single return.

**Boundary**: walk-forward will also overfit if the window/parameters are adjusted repeatedly; record the number of trials.

### References

- "Advances in Financial Machine Learning"—Chapter 7 Source of Purged K-Fold CV and Embargo
- [microsoft/LightGBM](https://github.com/microsoft/LightGBM) — Parameter documentation (`num_leaves` / `min_data_in_leaf` / `feature_fraction`)
- Kelly & Xiu 2023 "Financial Machine Learning" Review - An academic review of timing verification protocols
- Within the project: `src/backend/app/services/rs/playbook/` — The timing verification point of the play gate

### Self-test

1. When the label is earnings for the next 5 days, which training samples will purge specifically delete?
<details><summary>View answer</summary>Delete the samples in the training set where the label window (t to t+5) intersects with the test window, that is, the training samples within K-1=4 days before the starting point of the test window; otherwise, the labels of these samples contain the test period income.</details>

2. What is the difference between embargo and purge? What kind of leaks do you prevent?
<details><summary>View answer</summary>purge deletes training samples whose labels overlap with those of the test period to prevent label overlap and leakage; embargo empties a buffer after the test window to prevent extreme market conditions during the test period from affecting subsequent training windows due to residual autocorrelation.</details>

3. Why is hyperparameter grid search a dangerous practice in quantization?
<details><summary>View answer</summary>Searching N groups of super parameters to select the optimal one is equal to N hypothesis tests. The "optimal" selected has a high probability of being a noise peak (m1: N candidates expected N/20 false positives), and the true extrapolation ability will be compromised; the correct approach is to determine the range of the super parameters in advance and verify it once.</details>

4. Why is the "worst window" a better indicator of model quality than the "best window"?
<details><summary>View answer</summary>The best window may just be market cooperation (the signal happens to be in the same direction as the current market state); the worst window exposes the model's true extrapolation ability and survivability in the headwind period, which determines how bad it can be in the real market at worst.</details>

5. **Variation migration**: Change the label from "Income in the next 5 days" to "Income in the next 20 days". How to change the parameters of purge and embargo?
<details><summary>View answer</summary>
Judgment basis: purge deletes the length of the training tail section from K-1=4 days to K-1=19 days (the training sample label window K-1 days before the starting point of the test window intersects with the test window); the embargo magnitude is approximately equal to the label span, which is changed from 5 days to about 20 days; the two cuts are written as `train_end = test_start - K` and `next_train_start = test_end + embargo_days`, and the parameters follow K. The most common mistakes: only changing the label without changing the purge/embargo, leaving the overlapping segments - the protocol looks strict, but the answer actually leaks into the training set. Recommended training: m7.3.
</details>

## 7.4 ML Engineering Pit

### learning objectives

- Identify the three costs of the "train per request" anti-pattern: latency, CPU, and uncertainty
- Master the standard postures of model caching: pre-training, disk placement, loading, metadata
- Understand why training-serving skew (training/inference feature inconsistency) is hidden
- Learn to provide resources and monitoring guardrails for reasoning services

### text

**Let’s talk about people first.** Retrain the model with every request, and latency, CPU, and reproducibility will explode at the same time. This chapter talks about machine learning engineering pitfalls: models are assets, training is batch tasks, and inference is services; don’t mix the three things together.

**Anti-pattern: Train per request.** The first pitfall of all ML servitization. A query interface retrains the model every time it is requested, and three costs occur at the same time: full delay (training at the level of seconds versus milliseconds for inference), full CPU (repeated training and core burn), and unreproducible results (training is random, and two requests at the same time return different scores).

**Correct posture: The model is the asset and the training is the batch task.**

```
Offline: scheduled job pre-training → model placement (joblib / native format) → write version metadata
Online: load the disk model when the service starts → memory cache → request only predict
Retraining: triggered by the scheduler (data deadline change/regular), grayscale replacement, rollback
```

There is always metadata next to the model file: training data expiration date, feature list and order, super parameters, and code version. No one dares to load a model file that lacks a feature list after half a year - if the feature order is wrong, the inference result will be wrong, and no error will be reported.

**Training-serving skew.** Features are calculated with the research code during training, and features are recalculated with the service code during inference - the two codes have inconsistent understandings of the reweighting caliber, suspension filling, and cross-section normalization window. The model degrades silently when it goes online without any errors. There is only one line of defense: there is only one copy of the feature calculation code, which is shared between training and inference (even if there is an extra layer of service packaging on the inference side, the underlying operators cannot be rewritten).

**Resource guardrail.** The number of threads in the tree model must be explicitly controlled: LightGBM occupies all cores by default. On a shared machine, it is stealing the jobs of neighbors. The inference service should also handle three things: request-level timeout, feature distribution drift alarm (direct reuse of PSI in 7.2), and one-click rollback of the model version.

**Why it matters.** The research part of ML (7.1~7.3) determines whether the model is useful, and the engineering part determines whether it can survive safely. A model that burns through the CPU won't make it to production no matter how accurate it is - it's a platform mine, not an asset.

### Project confirmation

> **Reference project verification**
> The `/pred/gate-status` interface of the reference project has encountered a complete pitfall: LightGBM is trained on-site for each request, and 32 threads are run concurrently. When there is traffic, 4~6 cores are burned, and the neighbor processes on the backend suffer. The repair method is to move the training out of the request path - pre-training is placed on the disk, the service is started and loaded, and the request is only for inference. After the repair, the CPU is reset to zero (commit `5f933a72`). This accident has settled into a hard rule: the model must be cached for pre-training, and training is always an offline job and not a hot path.

### Functional verification

**What to verify**: Look at the model version, training time and failure records to troubleshoot ML engineering pitfalls

**Entrance**: Investment Research → Model Workbench → Model Training; Settings → System Health; Notification Center

**How ​​to do it**:

1. Look at the model version, training time, and product path in model training.
2. Go to the system health and notification center to view training failures, data versions, and resource alarms.
3. Randomly check a failure record to confirm whether it is a data, code or resource problem.

**What to look for**: model version, training time, product, failure reason, data version; algorithm is not the only pitfall.

**Boundary**: Models without version numbers cannot be reproduced; do not use "last run" instead of records.

### References

- [microsoft/LightGBM](https://github.com/microsoft/LightGBM) — `num_threads` and other runtime parameter documentation
- [stefan-jansen/machine-learning-for-trading](https://github.com/stefan-jansen/machine-learning-for-trading) — Chapters related to model persistence and servitization
- Within the project: `src/backend/app/services/pred/` — Model loading and caching points for prediction and AI layers

### Self-test

1. What are the three costs of "on-demand training per request"?
<details><summary>View answer</summary>Latency (the second level of training is much higher than the millisecond level of inference), CPU (repeated training and repeated core burning), non-reproducibility (the randomness of training makes the results of two requests at the same time different).</details>

2. What kind of metadata must be placed next to the model file? What happens if it's missing?
<details><summary>View answer</summary>Training data deadline, feature list and order, super parameters, code/commit version. No one would dare to load a model without a feature list after half a year - if the order of features is wrong, the inference result will be wrong, and no error will be reported.</details>

3. Why is training-serving skew dangerous and hard to find? What is the only line of defense?
<details><summary>View answer</summary>It does not report errors or crash, and the model degrades silently when it goes online. The only symptom is that the income quietly deteriorates. The line of defense is that training and inference share the same feature calculation code, and the underlying operators are not allowed to be rewritten.</details>

4. What is the default behavior of LightGBM's `num_threads` when not set? Why do shared environments have to be set up explicitly?
<details><summary>View answer</summary>By default, all cores of the operating system are occupied; on a shared machine, it will seize the CPU of other processes, so it must be explicitly set to a smaller value (such as 2~4). This is one of the direct lessons from the `/pred/gate-status` core burning accident.</details>

5. **Variation Migration**: Change the inference object from "a drop tree model that is loaded and predicted" to a "lightweight model that calculates a batch of features for each request". Which rules in this chapter are still established and which ones need to be supplemented?
<details><summary>View answer</summary>
Judgment basis: Four things still hold true - training is still an offline job (pre-training disk placement, startup loading, request only predict), the four elements of metadata are complete, training and inference share the same feature calculation code (to prevent training-serving skew), and threads are explicitly current-limited; what needs to be supplemented is that the feature calculation itself has entered the hot path: feature operators must also be hung with request-level timeout and distribution drift alarms (PSI) Direct reuse), otherwise "the model is cached and the features are burned" and the same accident will happen again in a different posture. The most common mistake: only caching the model, forgetting that feature calculation is also in the request path, and the delay and CPU are less than half. Recommended training: m7.4.
</details>

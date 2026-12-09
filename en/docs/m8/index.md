# Module 8 — Research Engineering

> The full research loop, pre-registration and reproducibility, a real retrospective, and the retirement mechanism.

---

LLMS index: [llms.txt](/en/llms.txt)

---

> **English edition.** This is a full English translation of the Chinese chapter. Formulas, code, links and figures are unchanged; the Chinese original remains authoritative.

> **Pre-reading background (zero basis)**: This chapter will use "hypothesis, review, shadow period". If you are not familiar with it yet, first read Sections 06 and 10 of [Starting from Zero](/en/docs/zero/). This chapter first answers a question:**How ​​can an idea truly complete a lifetime?**

The most scarce thing in personal quantification is not the idea, but the process of reliably carrying the idea through a lifetime. The barriers to institutional research are not in a certain model, but in the assembly line of "how to register a hypothesis, how to review the test, how to increase the volume when it goes online, and how to retire if it fails." Four chapters in this module: complete research cycle (8.1), pre-registration and reproducibility (8.2), a real review (8.3), and decommissioning mechanism (8.4). Core position: Transform research from "craft" to "engineering" - any step that cannot be repeated, audited, or withdrawn will eventually turn into a loss on the books.

## 8.1 Complete research cycle

### learning objectives

- Recite the eight stages of the research cycle and their order, and be able to clearly explain the questions answered at each stage
- Explain the risk control significance of shadow period and stepped volume increase
- Understand the decision-making logic of the review discipline "try again and then block"
- Ability to compare reference projects to find the project placement points at each stage

### text

**Let’s talk about people first.** An idea goes from hypothesis to retirement, like an assembly line: hypothesis, data audit, test, review, shadow, volume, monitoring, retirement. This chapter talks about the complete research cycle and how each step contributes to answering "If it were noise, where would I find it?"

**Eight-stage chain**, each stage is answering "If it is actually noise, at which step will I find out":

```
Hypothesis → Data audit → Test → Review → Shadow → Increase → Monitor → Retire
```

1. **Hypothesis**: Have economic logic first before taking action. Why should this signal exist? Who's losing money on the other end? Hypotheses that cannot be answered will be killed directly (pre-registration of 8.2 occurs here).
2. **Data audit**: point-in-time integrity, unit caliber, restoration caliber, as_of gap - all pitfalls of m3 are prevented in this step. If the data is not audited, there will be no need to discuss it later.
3. **Test**: The standard eight-step process of m2 (definition → point calculation → IC sequence → stratified monotonicity → post-cost test → orthogonalization → out-of-sample → shadow period).
4. **Recheck**: Independently rerun the inspection process to confirm that the results are reproducible. The review discipline has been tightened to "retry once and then block" - if you fail the first time, you are allowed to try again, and if you still fail after the retry, you will be blocked and eliminated. Reasons for tightening: Review is sometimes due to occasional jitters on the data side (such as delayed arrival of data on a certain day), and one-size-fits-all will kill by mistake; but infinite retry is equivalent to multiple inspections (m1) in disguise, and "review until the end" will pollute the gate itself. A retry combines fault tolerance and discipline.
5. **Shadow period**: Candidate signals are calculated in parallel in the real time stream, only recorded but not traded, and real out-of-sample evidence is accumulated. No matter how good the backtest is, it is "archaeology", and the shadow period is "internship".
6. **Volume increase**: Increase the real capital exposure in a step-by-step manner. Each level has a preset dwell time and observation indicators.
7. **Monitoring**: Continuous IC, attenuation detection, alarms. Signals have a life cycle, and going online is just the beginning.
8. **Retirement**: Clarify exit conditions and procedures (8.4 Expand decommissioning mechanism).

**Vernacular intuition.** The essence of this chain is to break down the impulse of "wanting to make quick money" into eight levels. Each level gives noise a chance to expose itself: auditing exposes data problems, testing exposes statistical coincidences, reviewing exposures that are not reproducible, shadow exposures out-of-sample failures, and monitoring exposure attenuation. It's hard to get through eight levels of noise - that's exactly what it was designed to do.

**Why it matters.** Research without loops equals infinite free testing, and unlimited free testing will inevitably produce overfitting (N/20 false positives of m1). The loop itself is a fortification of multiple tests - it limits not your intelligence, but your freedom.

### Project confirmation

> **Reference project verification**
> The reference project places this cycle in the rs research line: Assume that the registration and inspection gates are in `src/backend/app/services/rs/playbook/`, the review process has experienced a tightening of discipline - from a looser retry standard to "retry once and then block". The motivation is the risk of self-contamination of the "review until it passes" type: the reason for failure in review is sometimes an incidental problem with the data, which should be given fault tolerance; but once the freedom of retry is released, the gate will be repeatedly tested until it is released, and the statistical significance will return to zero. One retry is the balance between fault tolerance and discipline. This trade-off is worth thinking about in your own process before deciding.

<figure><svg viewBox="0 0 640 380" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="lcArr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="var(--fg2)"/>
    </marker>
    <marker id="lcArrA" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="var(--accent)"/>
    </marker>
  </defs>
  <line x1="356.2" y1="55" x2="389.9" y2="68.9" stroke="var(--fg2)" stroke-width="1.5" marker-end="url(#lcArr)"/>
  <line x1="432.3" y1="98.9" x2="463.8" y2="175" stroke="var(--fg2)" stroke-width="1.5" marker-end="url(#lcArr)"/>
  <line x1="463.8" y1="205" x2="432.3" y2="281.1" stroke="var(--fg2)" stroke-width="1.5" marker-end="url(#lcArr)"/>
  <line x1="389.9" y1="311.1" x2="356.2" y2="325" stroke="var(--fg2)" stroke-width="1.5" marker-end="url(#lcArr)"/>
  <line x1="283.8" y1="325" x2="250.1" y2="311.1" stroke="var(--fg2)" stroke-width="1.5" marker-end="url(#lcArr)"/>
  <line x1="207.7" y1="281.1" x2="176.2" y2="205" stroke="var(--fg2)" stroke-width="1.5" marker-end="url(#lcArr)"/>
  <line x1="176.2" y1="175" x2="207.7" y2="98.9" stroke="var(--fg2)" stroke-width="1.5" marker-end="url(#lcArr)"/>
  <line x1="250.1" y1="68.9" x2="283.8" y2="55" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#lcArrA)"/>
  <text x="238" y="52" font-size="12" fill="var(--accent)" text-anchor="middle">回到假设</text>
  <rect x="274" y="25" width="92" height="30" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="320" y="45" font-size="13" fill="var(--fg)" text-anchor="middle">1 假设</text>
  <rect x="380" y="68.9" width="92" height="30" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="426" y="88.9" font-size="13" fill="var(--fg)" text-anchor="middle">2 数据审计</text>
  <rect x="424" y="175" width="92" height="30" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="470" y="195" font-size="13" fill="var(--fg)" text-anchor="middle">3 检验</text>
  <rect x="380" y="281.1" width="92" height="30" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="426" y="301.1" font-size="13" fill="var(--fg)" text-anchor="middle">4 复核</text>
  <rect x="274" y="325" width="92" height="30" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="320" y="345" font-size="13" fill="var(--fg)" text-anchor="middle">5 影子</text>
  <rect x="168" y="281.1" width="92" height="30" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="214" y="301.1" font-size="13" fill="var(--fg)" text-anchor="middle">6 放量</text>
  <rect x="124" y="175" width="92" height="30" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="170" y="195" font-size="13" fill="var(--fg)" text-anchor="middle">7 监控</text>
  <rect x="168" y="68.9" width="92" height="30" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="214" y="88.9" font-size="13" fill="var(--fg)" text-anchor="middle">8 退役</text>
  <text x="320" y="180" font-size="14" fill="var(--fg)" text-anchor="middle">八道关卡</text>
  <text x="320" y="202" font-size="12" fill="var(--fg2)" text-anchor="middle">噪声很难连闯八关</text>
</svg><figcaption>图 8.1-1 研究循环八阶段闭环：每道关卡都给噪声一次自我暴露的机会；退役后证据归档，回到假设开启下一轮</figcaption></figure>

### Functional verification

**What to verify**: Walk through the complete research cycle along the four views of the research platform

**Entrance**: Investment Research → Research Desk → Today’s Conclusion / Research Ledger / Experiment / Evolution

**How ​​to do it**:

1. Open today's summary and see what the system asks you to see and do today.
2. Go to the research ledger to see the project status and rulings, and then go to the experiment to see the hands-on entrance.
3. Finally, let’s go to evolution to see who really makes money; the four steps are connected to form a research cycle.

**What to look at**: Today’s conclusion, project status, experimental records, and evolutionary results; research is not a one-time backtest.

**Boundary**: The research station is the entrance, not the automatic researcher; each view requires your own judgment.

### References

- "Advances in Financial Machine Learning" (López de Prado, Wiley, 2018) — An engineering perspective on studying process organization and hypothesis management
- Harvey & Liu 2018 "Detecting Repeatable Performance" (Review of Financial Studies) - "Repeatable" statistical judgment framework
- Within the project: `src/backend/app/services/rs/playbook/`, `docs/04-架构决策记录/` (ADR-046 / ADR-049 / ADR-051 / ADR-052)

### Self-test

1. The eight stages of the research cycle are stated in order, and each is accompanied by a sentence "What question does it answer?"
<details><summary>View answer</summary>Hypothesis (why it exists) → Data audit (is the data credible) → Test (is it statistically true) → Review (is it reproducible) → Shadow (is it true out-of-sample) → Increase volume (is it true under real cost) → Monitor (is it still true) → Retirement (when to exit).</details>

2. Which two ends does the review discipline "try again and then block" take into account?
<details><summary>View answer</summary>One end is fault tolerance for occasional jitter on the data side (one size fits all will kill by mistake), and the other end is to prevent infinite retries from polluting the gate itself (multiple tests in disguise); one retry is the balance point.</details>

3. What is the difference between shadow period and backtesting? What does it protect against?
<details><summary>View answer</summary>Backtesting is historical archaeology, and the shadow period is a forward-looking accumulation of out-of-sample evidence in the real time flow; it prevents hidden failures such as changes in market structure that "historical laws have failed but cannot be seen through backtesting."</details>

4. Why is it said that "the research cycle itself is a fortification of multiple tests"?
<details><summary>View answer</summary>Each level of the cycle reduces the researcher's degree of freedom (opportunities for changing data caliber, window, threshold, and infinite review are locked step by step). Only by limiting the degree of freedom can the false positive rate be controlled.</details>

5. **Variation Migration**: Change the review discipline from "retry once and then block" to "allow unlimited retries until passed". How do you judge whether this change should be made?
<details><summary>View answer</summary>
Judgment basis: infinite retry is equivalent to disguised multiple testing (N/20 false positives of m1) - "checking until it is passed" will pollute the gate and return the statistical significance to zero; the legal reason for retrying is the occasional jitter on the data side (such as the delayed arrival of data on a certain day). The solution to this type of problem is to repair the data instead of running the review repeatedly. One retry is the balance point between fault tolerance and discipline. Judgment action: Before letting go of degrees of freedom, ask whether these retries are modifying data or picking results. The most common mistake: Treating "the more you run, the better you'll get" as improving your testing ability. Recommended practice: m8.1.
</details>

## 8.2 Pre-registration and reproducibility

### learning objectives

- Explain two things about pre-registration prevention: HARKing and degree of freedom expansion
- List the four elements of reproducible research
- Understand the daily rhythm of the flywheel of thoughts and the closed loop of observation point self-examination
- Remember a classic breakpoint when studying product persistence: NaN in JSON

### text

**Let’s talk about people first.** Making up a hypothesis after seeing the results is called HARKing; secretly changing parameters midway is called degree of freedom expansion. This chapter talks about pre-registration: write down the assumptions, samples, and criteria before taking action to avoid changing the caliber afterwards.

**Pre-registration**: Before starting the test, write the hypothesis, data window, evaluation criteria, and elimination threshold into immutable documents. It protects against two things:

- **HARKing** (Hypothesis After Results are Known): After seeing the results, you can then make up a hypothesis, packaging the wisdom after the fact into insight beforehand.
- **Degree of freedom expansion**: secretly change the window, change the caliber, and change the threshold during the test. Each fine-tuning is a new test - after N fine-tuning, N/20 false positives (m1) are expected.

After pre-registration, the study concluded that there are only two legal exits: through the gate, or not through the gate. The intermediate state ("try again with another window") does not exist.

**Four elements can be reproduced**: data snapshot (time point and version), code version (commit), random seed, parameter and configuration hash. If one of the four is missing, you will be a stranger three months later - you will be faced with a historical conclusion that cannot be escaped, and you will never be able to distinguish whether it is a real signal or a bug at the time.

**Three-piece project landing set (refer to project status)**:

1. **Daily Frequency of Idea Flywheel**: Automatically mine candidate hypotheses at 20:30 every trading day, and conduct manual review on Saturdays. The research rhythm has changed from "inspiration-driven" to "calendar-driven" - candidate hypotheses are first registered (pre-registration is automatically completed by the system), and then tested, the order is irreversible.
2. **Observation point self-checking mechanism**: AI registers observation point → system job expires at 21:30 → results are dropped (database, log, daily report). The meaning of closed loop is "if you register something to be verified, there will be results when it expires" - pre-registration has changed from a slogan to a mechanism, and any missed verifications can be traced.
3. **The bottom line of product persistence**: When studying the product delivery path, you must assume that the worst case scenario will lead to a drop in line.

**Why it matters.** Pre-register the control freedom, and the control time can be reproduced. The combination of the two can transform research from a "one-time craft" into an "auditable asset" - your gate rejection rate and your historical conclusions can be quoted by your future self.

### Project confirmation

> **Reference project verification**
> The daily frequency of the idea flywheel (mining at 20:30 every trading day + Saturday review) allows the registration of candidate hypotheses to occur before any manual testing, and the pre-registration is guaranteed by system behavior rather than consciously. But the chain was also broken once: research_cycle had JSON broken updates. The reason was that NaN was mixed into the JSON serialization path - Python's `json.dumps` does not reject NaN by default, and the dropped products have been silently stopped since then. Repair `5cd3b7db`: Add `_json_safe` to recursively clean the disinfection function, and cover the failed row to ensure that the worst case scenario is recorded in one row. Lesson: The first enemy of reproducibility is not method error, but "one day the product fails and no one notices it"; the observation point self-checking mechanism (AI registration → system job due execution at 21:30 → result three drops) makes up for the link of "must be inspected when due, missing inspections are visible".

### Functional verification

**What to verify**: Check whether the assumptions, samples, and criteria are registered before taking action

**Entrance**: Investment Research → Research Bench → Research Ledger/Experiment; Investment Research → Strategy Workbench → Online Physical Examination

**How ​​to do it**:

1. Find a topic in the research ledger and see if the hypotheses, samples, criteria, and rejection conditions are complete.
2. Go to the online physical examination and look at the seven-step evidence chain to confirm that it is not an afterthought.
3. If there are missing pre-registered topics, please fill them in before continuing; do not use the results to infer hypotheses.

**What to look for**: Hypothesis, sample, criteria, rejection conditions, seven-step evidence; pre-registration is to prevent subsequent changes in caliber.

**Boundary**: The page will not prevent you from changing parameters afterwards; discipline relies on recording and review, not buttons.

### References

- Harvey & Liu 2018 "Detecting Repeatable Performance" (Review of Financial Studies) — Statistical determination of repeatability
- [clinicaltrials.gov](https://clinicaltrials.gov) — Mature practice of clinical trial pre-registration, isomorphic reference for quantitative research
- Peng 2011 "Reproducible Research in Computational Science" (Science) - a classic discussion of reproducible research
- Within the project: `src/backend/app/services/rs/` — where the idea flywheel, research_cycle and observation point self-check are located

### Self-test

1. What two things should pre-registration prevent? Give a specific behavior in each case.
<details><summary>View answer</summary>HARKing: Make up hypotheses after seeing the results, packaging the wisdom after the fact into insights beforehand; Degree of freedom expansion: changing the window/caliber/threshold midway through the test, each fine-tuning is a new test, and N/20 false positives are expected for N fine-tuning.</details>

2. What are the four reproducible elements? What will happen if it is missing?
<details><summary>View answer</summary>Data snapshot (time point/version), code commit, random seed, parameter and configuration hash. Without any one of them, the historical conclusion cannot be rerun, and it is impossible to distinguish whether it is a real signal or a bug at the time.</details>

3. What are the root causes and repair points of research_cycle JSON outage?
<details><summary>View answer</summary>Root cause: NaN entered the JSON serialization path (`json.dumps` does not reject NaN by default), and the product dropout stopped silently. Fix `5cd3b7db`: `_json_safe` Disinfection + Digging failed row (the worst case scenario is one row).</details>

4. What are the three links of the observation point self-checking mechanism? What does it change pre-registration from?
<details><summary>View answer</summary>AI registration → System job expires at 21:30 → Results are dropped (database, log, daily report). It turns pre-registration from a slogan into a mechanism: if you register something that needs to be verified, there will be results when it expires, and any missed inspections will be traceable.</details>

5. **Variation Migration**: Change the condition of discontinuous inspections from "Products must be available on every trading day" to "Products will naturally not be produced on holidays according to the calendar". How to change the inspection criteria?
<details><summary>View answer</summary>
Judgment basis: The gap criterion must be calculated based on the trading calendar - it is only asserted for trading days that "there must be products on that day". Holidays are due to the calendar and are not counted as breaks. The criterion is written by taking the difference between the product table date sequence and the trading calendar. After excluding non-trading days, the remaining trading days are the break dates. Without calendar awareness, empty market days will be mistakenly reported as faults, or conversely, "normal with gaps" will be used to cover up real updates. The most common mistake: Inspection inspections directly judge continuity based on natural days, and mistakenly report holidays as broken updates. Recommended training: m8.2.
</details>

## 8.3 A real review

### learning objectives

- Ability to distinguish between "engine problems" and "hypothetical source problems" failures
- Remember the correct response chain for 0/262 review: search engine → conclusion → change hypothesis source
- Understand why "lowering the threshold" is the most dangerous option in review
- Master the iron law of the order of "establish outcome first and then adjust the weight" in LHB scoring

### text

**Let’s talk about people first.** All 262 candidates failed to pass the line. Does the problem lie in the engine or in the hypothesis itself? This chapter reviews a real "annihilation" and talks about the order of checking the engine first, then checking the source of the hypothesis, and that the review should produce a list rather than emotions.

**Review framework: When all candidates are rejected, ask the engine first and then the source of the hypothesis.** The order cannot be reversed - when there is a bug in the engine, the "annihilation" may only be caused by reverse writing, cost deduction, and data drift (m2 direction pit and m3 data trap are all historical records); only after the engine is confirmed to be fine, it is the turn to judge the source of the hypothesis.

**0/262 review.** The playbook engine crossed the line at 0 out of 262 playbook candidates, with the best overall SHARP of only 0.63. The first step is to diagnose the engine: check the direction metadata, cost caliber, and verification protocol one by one - the conclusion is that the engine is not broken. Then 0 crossing the line shows that the rule family is weak (inseparable from luck): it is not that the threshold is too strict, but that the hypothesis of this family itself does not have a strong enough true signal. The correct response is to change the source of the hypothesis (the fundamentals/market capitalization/dividend fields have entered the search space), not to lower the threshold.

**Why lowering the threshold is the most dangerous.** Lowering the threshold = proactively putting false positives into the mix. m1 calculation: the gate already has a false positive rate of about 5% when t>2, and relaxing to t>1.5 means that half of the input may be noise. The engine rejects you because the engine is blocking the noise for you - remove the baffle and the noise goes directly into the ledger. The correct interpretation of 0 crossing the line is "these assumptions are weak", not "the standard is too high"; the former changes the source of assumptions, and the latter starts the engine.

**The order of LHB scoring is ironclad.** If you want to optimize a scoring system (such as adjusting the five-dimensional weight), the first step is not to adjust the weight, but to establish the evaluation criteria: T+1/T+5 excess outcome column + backfill job (migration 146). Without the outcome column, any right adjustment is blind adjustment - you can't even measure "this right weight is better than the previous version", and the "optimal" adjusted is just overfitting the current market situation. Having a ruler first and then adjusting the hand is an alternative to "feel optimization" through research and engineering.

**Why it matters.** The output of the review is not emotions ("This direction doesn't work"), but the next step in the structure: a list of hypothesis sources (where to find new hypotheses), and an outcome infrastructure list (first set up measurements). Emotional review produces self-blame, and engineering review produces a list.

### Project confirmation

> **Reference project verification**
> 0/262 After crossing the line, my first reaction was to check the engine - the gate, direction, cost, and verification protocol one by one to confirm that the engine was not broken before I dared to conclude that "the rule family is weak (inseparable from luck)"; then I implemented the correct reaction to the end: changing the source of assumptions, the fundamentals/market value/dividend fields have entered the search space, instead of lowering the threshold and putting noise into the combination. What happened in LHB scoring during the same period supports the iron law of sequence: the first step of optimization = first establish T+1/T+5, excess outcome column + backfill job, and then talk about weight adjustment (migration 146) - before there is a ruler, any weight adjustment is a blind adjustment. These two things combined constitute my entire understanding of "reviews should produce lists rather than emotions".

### Functional verification

**What to verify**: Select a transaction to do a complete review and leave a searchable record

**Entrance**: Trading → Simulated Trading → Review; Trading → Daily Trading Briefing → Review; AI Team → AI Attribution Engineer

**How ​​to do it**:

1. Select a closed transaction in the simulated trading review and write it in four paragraphs: plan, execution, result, and reason.
2. Go to the daily trading briefing to see the day's portfolio profit and loss and cash out test.
3. Open the AI ​​Attribution Manager to see the explanation, but you have to write the final conclusion yourself; attribution is not about making excuses for you.

**What to look at**: Single transaction review, portfolio profit and loss, and attribution explanation; the review must be able to point to the next action.

**Boundary**: Reviewing is not about writing feelings; without recording and comparison, you will make the same mistake next time.

### References

- "Advances in Financial Machine Learning" - Chapter on the Value of Failed Experiments and Hypothesis Management
- Within the project: `src/backend/app/services/rs/playbook/` (play engine and gate), `docs/04-架构决策记录/` (ADR-046 / ADR-049 / ADR-051 / ADR-052)

### Self-test

1. 0/262 What is the correct reaction chain for review? Why can't the order be reversed?
<details><summary>View answer</summary>First check the engine (direction, cost, verification protocol one by one), confirm that the engine is not broken, and then conclude that "the rule family is weak (inseparable from luck)", and then change the source of the hypothesis (the fundamentals/market value/dividend fields have entered the search space). If the order is reversed, the hypothesis will be misjudged as weak when the engine has bugs, and a round of hypothesis sources will be wasted.</details>

2. Why is "lowering the threshold" the most dangerous option in review?
<details><summary>View answer</summary>Lowering the threshold = actively releasing false positives: the gate already has a false positive rate of about 5% at t>2, and half of what comes in after relaxation may be noise. The correct interpretation of 0 crossing the line is "these assumptions are weak" rather than "the standard is too high" - the engine rejects you to block the noise for you.</details>

3. What is the order of LHB scoring? What happens if it is violated?
<details><summary>View answer</summary>The first step of optimization = first establish the T+1/T+5 excess outcome column + backfill the job and then discuss the rights adjustment (migration 146). If it is violated, any weight adjustment will be a blind adjustment - it is impossible to measure the advantages and disadvantages between versions, and the "optimal" adjusted will just overfit the current market situation.</details>

4. What does "inseparable from luck" mean in this review?
<details><summary>View answer</summary>0 The direct cause of crossing the line is that this family of rule hypotheses itself lacks a strong enough true signal, but whether it can be discovered earlier and which candidate is closest to crossing the line is still affected by sampling luck - the conclusion (changing the source of the hypothesis) does not rely on luck, but the process interpretation must admit the existence of luck.</details>

5. **Variation migration**: Change the review scenario from "0/262 annihilation" to "a few candidates passing the line but the sample size is very small". Is the order of checking the engine first and then judging the source of the hypothesis still applicable? What's next?
<details><summary>View answer</summary>
Judgment basis: The order still applies - the soundness of the engine is the prerequisite for all conclusions, regardless of how much the line is crossed; but the interpretation of the second step needs to be changed: a few candidates have passed the line and the sample is extremely small. Neither the "hypothesis is weak" nor the "signal found" can be claimed. Small sample readings are treated as suspicious according to the m1 discipline. The correct action is to expand the sample or accumulate evidence over time, rather than lowering the threshold or directly increasing the volume. The most common mistake: Crossing the line in a small sample is regarded as a major discovery, and the shadow period is bypassed and directly entered into the combination. Recommended training: m8.3.
</details>

## 8.4 Retirement mechanism

### learning objectives

- Explain why decommissioning is as important as going online
- List three types of evidence for decommissioning triggers
- Retelling the data decision-making process of bias_revert deactivation
- Master the audit methodology of "calculate performance first and then talk about optimization"

### text

**Let’s talk about people first.** Strategies age, become ineffective, and become zombies: they consume research budgets and distort attribution. This chapter talks about the retirement mechanism: when to retire, how to retire, how to archive and review after retirement.

**Decommissioning is the end of the life cycle.** Combinations that do not retire will accumulate zombie signals: it not only accounts for the research budget, but also distorts attribution - you don’t know which signal is alive when the money you make comes from, and you don’t know whether the money you lose is caused by zombies. There is a threshold for going online, and there must be a process for decommissioning. The two form a complete closed loop.

**Five steps of decommissioning process**: Trigger → Final decision → Archive → Clean up downstream → Review.

**Three types of evidence for triggers**:

1. **Statistical Evidence**: Consistently negative out-of-sample IC, collapsing win rate, falling below the lower bound of the decay curve - the most common, and the best to quantify.
2. **Assumption failure**: Changes in market structure make economic logic no longer tenable (changes in participants, changes in rules).
3. **Substitution appears**: The new signal is strictly superior to the old signal and capacity allows - the old signal giving way is not a failure, it is an iteration.

**The decision-making principle: Data makes the decision, not feeling.** The deactivation of bias_revert is based on the template: n=39, T+10, winning rate 3% - although the sample size is small, the winning rate is so low that there is no room for defense, so the data decides to deactivate it. The retirement decision based on feeling is an emotional transaction (cut if it falls), while the retirement decision based on data is an engineering decision (the indicator is triggered when it crosses the line).

**Audit methodology: Calculate performance first and then talk about optimization.** The nominating officer audit establishes this sequence: before operating on a machine, first use data to quantify its current record (win rate, overage, sample size). If the performance is good, optimization is the icing on the cake; if the performance is poor, optimization is to stop the bleeding - the priorities, investment, and acceptance criteria for the two optimizations are completely different. Skipping the performance audit and optimizing directly, the most common outcome is to renew the life of a mechanism that should have been retired.

**Archiving and anti-zombie.** After decommissioning: Hypotheses, data windows, conclusions, and reasons for deactivation are written into the file; combinations and reports that rely on the signal are cleaned up simultaneously; deactivated signals cannot be quietly reflowed (reflow must go through the complete cycle of 8.1). Another use of files is to prevent "re-reader research" - if you come up with the same idea three months later, the file will tell you that it died once and the cause of death.

### Project confirmation

> **Reference project verification**
> The deactivation of bias_revert is a template for data decisions: n=39, T+10, winning rate 3%. Although the sample size is small, the record is so low that there is no room for defense, so it is deactivated directly without emotional discussion. The nominating officer audit demonstrates another direction: calculate the performance first and then talk about optimization - the mechanism is audited as a "suspect" first rather than a "patient" to rescue. The performance numbers (win rate, excess, sample size) determine whether it is an optimization object or a retirement object. The combination of these two things is my complete understanding of the "retirement mechanism": retirement is not a sign of failure, but a sign of the self-metabolism of the research system - a system that refuses to retire will eventually be dragged into the quagmire by zombie signals.

### Functional verification

**What to verify**: Look at the policy level and status, and understand the retirement/downgrade mechanism

**Entrance**: Investment Research → Strategy Workbench → Strategy Catalog / Online Physical Examination / Strategy Evolution; Investment Research → Research Bench → Research Ledger

**How ​​to do it**:

1. Open the strategy directory to see the strategy level, status and last backtest.
2. Go to the online physical examination to see the evidence chain, and go to the strategy evolution to see the promotion/relegation record.
3. Strategies that fail to meet the standards for a long time should be dealt with according to the original retirement standards, and do not let them continue to consume funds.

**What to look at**: Level, status, last backtest, promotion/relegation record; retirement is not failure, it is stop loss.

**Boundary**: The page will not automatically retire for you; the mechanism gives the signal, and the decision-making is still made by humans.

### References

- "Advances in Financial Machine Learning"—Strategy Life Cycle and Exit Strategy Chapters
- Within the project: `src/backend/app/services/rs/playbook/` (signal and play file location), `docs/04-架构决策记录/` (ADR-046 / ADR-049 / ADR-051 / ADR-052)

### Self-test

1. What are the three types of evidence for decommissioning triggers?
<details><summary>View answer</summary>Statistical evidence (out-of-sample IC is consistently negative, win rate collapses), assumptions fail (market structure changes such that economic logic no longer holds), alternatives emerge (new signals are strictly better than old signals and capacity allows).</details>

2. What is the data basis for bias_revert deactivation? What principles of decision-making are reflected?
<details><summary>View answer</summary>n=39, T+10 win rate 3% - the sample size is small but the win rate is so low that there is no room for defense, so it will be disabled directly. It embodies "the decision is made by data, not by feelings": the indicator is triggered when it crosses the line, regardless of emotions and feelings.</details>

3. How does "calculate results first and then talk about optimization" change the priority and acceptance criteria of optimization?
<details><summary>View answer</summary>The optimization of a good record is the icing on the cake (low priority, can be delayed), the optimization of a poor record is to stop bleeding (high priority, as soon as possible); skip the record audit and directly optimize, the most common outcome is to extend the life of a mechanism that should be retired.</details>

4. What are the two types of harm caused by unretired zombie signals?
<details><summary>View answer</summary>It takes up the research budget (computing power, attention, gate quota), and distorts attribution - you don’t know which living signal the money earned comes from, and whether the money lost is caused by zombies.</details>

5. **Variation Migration**: Change the retirement trigger evidence from "statistical evidence (out-of-sample IC continues to be negative)" to "alternative occurrence (new signal is strictly better than the old signal and capacity allows)". What is the difference between the decision-making method and the file writing method?
<details><summary>View answer</summary>
Judgment basis: The three types of triggers (statistical evidence, hypothesis failure, substitution emergence) follow the same five-step process (trigger → decision → archive → clean up downstream → review). The difference lies in the basis for decision: statistical evidence decision depends on the indicator crossing the line (template for this chapter: n=39, T+10 winning rate 3% This type of number), the decision to replace it depends on comparative evidence (new is better than old and quantitative comparison of capacity allows); the "reason for deactivation" column of the file must indicate the trigger type, and replacement decommissioning will also leave traces on the comparison evidence of old and new signals, and the downstream cleanup of old signals will still be performed. The most common mistake: The replacement retirement is written with the sentence "the new signal is better" without comparative figures. It is impossible to judge three months later whether "strictly superior" is true at that time. Recommended training: m8.4.
</details>

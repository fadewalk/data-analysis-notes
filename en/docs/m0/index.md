# Module 0 — Introduction: Where Alpha Comes From

> Theoretical sources of alpha, the institutional pipeline, what the reference project covers, and how to read the course.

---

LLMS index: [llms.txt](/en/llms.txt)

---

> **English edition.** This is a full English translation of the Chinese chapter. Formulas, code, links and figures are unchanged; the Chinese original remains authoritative.

> **Pre-reading background (zero foundation)**: This chapter will use the words "market, index, alpha". If you are not familiar with it yet, first read Sections 01, 04, and 08 of [Starting from Zero](/en/docs/zero/). This chapter first answers a question:**If the market is very efficient, do individuals still have a chance?**

This module answers three questions: where does Alpha come from in theory (0.1); what does the complete pipeline of institutional players look like and how much of it has been covered by reference projects (0.2); how to read this course and how to practice it (0.3).

> The "reference project/demo project/demonstration project" in the tutorial all refer to the offline cases supporting the course and do not point to any reader's private code library; the project names are uniformly neutral.

## 0.1 Where Alpha Comes from: Efficient Markets, Paradoxes and Three Types of Advantages

### learning objectives

- Explain clearly what each of the three forms of the efficient market hypothesis (EMH) admits and denies.
- Use the Grossman-Stiglitz paradox to explain "the impossibility of a completely efficient market" and understand the theoretical foundation of Alpha
- Distinguish three types of advantages (information/technology/structure) and position the realistic choices of individual quantifiers
- Accept the argument presented throughout the course: Personal Path = Systematic Discipline Replaces Emotions

### text

**Let’s talk about people first.**Imagine you are sitting at the same table playing cards with a group of fund managers: If everyone’s information, models, and execution speed are the same, how can you win in the long term? This chapter first answers "Where do excess returns come from?" and then explains the efficient market hypothesis, three types of advantages and the basis of personal quantification.

The most tricky question is laid out first: if the market is efficient and prices contain all information, active stock selection is in vain - you can't win by throwing darts. The efficient market hypothesis (EMH) is divided into three levels, with increasing degree of tightening:

- Weak form efficient: prices reflect all historical information → technical analysis has no sustained excess returns
- Semi-strong form is valid: prices reflect all public information → fundamental analysis does not
- Strong form is effective: prices reflect all information (including undisclosed information) → even insider trading is unprofitable

The real market's answer to the third gear is vague, and this ambiguity is your opportunity space. Note that the third level denies "continuous excess returns", not "occasionally making money" - there are also lucky nights in the casino.

Grossman and Stiglitz gave a beautiful logical closed loop in 1980:**There is a cost to collect information; if the market is completely efficient and no money can be made from information, no one will be willing to pay to collect it; if no one collects it, the price cannot reflect the information, and the market cannot be efficient.**"Perfectly efficient markets" are logically contradictory - information costs must be compensated by benefits, and this compensation is the theoretical source of Alpha. The market must leave a part of it "incompletely efficient". This is the structural nature of the equilibrium state, not a temporary failure of the market.

So the correct question is not the yes-or-no question of "Is the market efficient?", but: Which segment of the market, what type of information, and what kind of processing method have not been fully priced?**

Where does the advantage come from? Divided into three categories according to academic convention:

| Types of Advantages | Meaning | Personal Availability |
|---|---|---|
| Information advantage | Know what others don’t know | Extremely low, and it is illegal to trade using undisclosed information |
| Technical advantages | Faster, more accurate, and cheaper data/computation/execution | Part: Speed ​​cannot compete with institutions, but "systematicity" can |
| Structural advantages | The nature, constraints, and behavior patterns of funds are different from those of counterparties | High: no capacity constraints, no redemption pressure, and can withstand fluctuations that institutions cannot tolerate |

The personal path to reality is hardly about information:**replacing emotions with systematic discipline, harvesting small structural mispricings.** Human nature is greedy when it rises and fearful when it falls. This has not changed for hundreds of years; writing decisions into rules and letting every idea go through the same set of statistical gates is essentially treating emotional noise as an opponent. Quantification is not about being smarter, it is about being less likely to be stupid.

Pragmatic judgment method: Any strategy must first answer three questions - Whose money is it making? Why do your opponents keep losing to you? Do advantages disappear with scale? If you can’t answer, that’s not a strategy, it’s a belief.

Three common misunderstandings should be eliminated in advance:

- Take "information advantage" as the goal: The gap between public data obtained by individuals and institutions is narrowing, and we must lose to catch up with speed advantages.
- Take "backtesting to make money" as evidence: backtesting that has not passed the statistical gate is just a realization of noise (m1, m3 will expand)
- Understand "quantification" as "automatic order placement": automation is just a pipeline, discipline is the content; pipeline automation + undisciplined research = overfitting in high-speed production

### Project confirmation

> **Reference project verification**
> The reference project has no intention of taking advantage of information from the first day - the public market prices, announcements, and dragon and tiger lists of A shares are all available to. The project focuses on "technology + structure": using a 9-module architecture (`docs/04-架构决策记录/ADR-007-9模块架构.md`, see everyone cheat sheet in `docs/02-规范与标准/CLAUDE-架构速查.md`) to make "idea creation → inspection → discipline execution → review" a fixed pipeline. In subsequent modules, you will repeatedly see the playbook's 262 playbook candidates (24 engine variants + 238 candidates) with 0 crossing the line and the best overall sharpness of 0.63 - this is not an engine failure, but rather discipline at work: the vast majority of ideas that "seem to be profitable" should have been rejected.

<figure>
<svg viewBox="0 0 640 300" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
<text x="320" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="var(--fg)">三类优势与个人可得性</text>
<rect x="30" y="42" width="180" height="168" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
<text x="120" y="68" text-anchor="middle" font-size="14" font-weight="bold" fill="var(--fg)">信息优势</text>
<text x="120" y="92" text-anchor="middle" font-size="12" fill="var(--fg2)">知道别人不知道的</text>
<text x="120" y="110" text-anchor="middle" font-size="12" fill="var(--fg2)">用未公开信息交易违法</text>
<line x1="45" y1="130" x2="195" y2="130" stroke="var(--border)" stroke-width="1.5"/>
<text x="120" y="152" text-anchor="middle" font-size="12" fill="var(--fg2)">个人可得性</text>
<text x="120" y="176" text-anchor="middle" font-size="14" font-weight="bold" fill="var(--fg2)">几乎不可得</text>
<rect x="230" y="42" width="180" height="168" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
<text x="320" y="68" text-anchor="middle" font-size="14" font-weight="bold" fill="var(--fg)">技术优势</text>
<text x="320" y="92" text-anchor="middle" font-size="12" fill="var(--fg2)">更快、更准、更便宜的</text>
<text x="320" y="110" text-anchor="middle" font-size="12" fill="var(--fg2)">数据 / 计算 / 执行</text>
<line x1="245" y1="130" x2="395" y2="130" stroke="var(--border)" stroke-width="1.5"/>
<text x="320" y="152" text-anchor="middle" font-size="12" fill="var(--fg2)">个人可得性</text>
<text x="320" y="176" text-anchor="middle" font-size="14" font-weight="bold" fill="var(--accent)">部分可得</text>
<rect x="430" y="42" width="180" height="168" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
<text x="520" y="68" text-anchor="middle" font-size="14" font-weight="bold" fill="var(--fg)">结构优势</text>
<text x="520" y="92" text-anchor="middle" font-size="12" fill="var(--fg2)">资金性质、约束、行为</text>
<text x="520" y="110" text-anchor="middle" font-size="12" fill="var(--fg2)">模式与对手盘不同</text>
<line x1="445" y1="130" x2="595" y2="130" stroke="var(--border)" stroke-width="1.5"/>
<text x="520" y="152" text-anchor="middle" font-size="12" fill="var(--fg2)">个人可得性</text>
<text x="520" y="176" text-anchor="middle" font-size="14" font-weight="bold" fill="var(--ok)">高</text>
<rect x="30" y="232" width="580" height="44" rx="8" fill="var(--bg2)" stroke="var(--accent)" stroke-width="1.5"/>
<text x="320" y="259" text-anchor="middle" font-size="13" fill="var(--fg)">个人现实路径 = 系统化纪律替代情绪，收割结构性的小错误定价</text>
</svg>
<figcaption>Figure 0.1-1 Three types of advantages (information/technology/structure) and personal availability positioning</figcaption>
</figure>

### Functional verification

**What to verify**: Confirm which type of advantage you are betting on, rather than looking for buying and selling points first

**Entrance**: Home Page (Today’s Conclusion, Index Score) → Market → Market Signals

**How ​​to do it**:

1. Open the homepage and first look at the "Today's Conclusion" and index scores to know what the system is paying attention to today.
2. Turn on market signals, browse the event stream and changes, and determine whether the information is public information, technical signals or structural opportunities.
3. Go back to the main text and write down the advantages you plan to accumulate in the long term: information, technology or structure; if you can't write it down, it means you haven't positioned yourself yet.

**What to look at**: The conclusion on the home page, the event flow of market signals, and your own written advantage positioning; the page will not directly tell you "Where is Alpha".

**Boundary**: The home page and market signals are the entrance to "see results", not the Alpha generator; the real advantage judgment is in the text and your research hypotheses.

### References

- Grossman & Stiglitz, "On the Impossibility of Informationally Efficient Markets", American Economic Review, 1980 — The theoretical core of this section, the foundation of economics for the entire course
- "Inside the Black Box" (Rishi Narang, Wiley) - a vernacular book on quantitative industry panorama, first establish the intuition of "what the machine looks like"

### Self-test

1. Which types of methods do the three EMH tiers deny sustained excess returns?
<details><summary>View answer</summary>
The weak form denies technical analysis; the semi-strong form denies fundamental analysis on this basis; the strong form denies even insider information. Note that what is denied is "continuous excess returns", not "occasional making money".
</details>

2. A one-sentence retelling of the Grossman-Stiglitz paradox.
<details><summary>View answer</summary>
Information has a cost → If it is completely efficient, no one will pay to collect it → If no one collects it, the price cannot reflect the information → The market cannot be completely efficient. Alpha is the equilibrium compensation of information costs.
</details>

3. What are the most viable strengths for individual quantifiers? Why?
<details><summary>View answer</summary>
Structural advantages are the main focus, supplemented by technical advantages at the systemic level: no capacity constraints, no redemption pressure, and disciplined decision-making. Informational advantages are virtually unavailable to individuals, and trading on undisclosed information is illegal.
</details>

4. What exactly does "systematic discipline replace emotion" replace?
<details><summary>View answer</summary>
Replace position and entry/exit decisions driven by greed/fear in on-the-spot judgment: when to buy, how much to buy, when to sell, and what to do if you make a mistake. All are prefixed with testable rules, making errors attributable and correctable.
</details>

5. **Variation Migration**: Change the judgment situation of "whether the market is efficient" to a friend who posted that all 15 short-term transactions in the past three months were profitable, claiming that this proves that the weak form is not valid. How should you judge?
<details><summary>View answer</summary>
Basis for judgment: What EMH denies is "sustained excess returns", not "occasional money making"; this chapter has explained that the record that does not pass the statistical gate is just a realization of noise, and the sample size of 15 transactions is far from enough to distinguish technology from luck. The most common mistake: Treating short-term winning streaks as evidence and forgetting to ask "how big is the sample and what is the control?" Recommended training: m1.3.
</details>

## 0.2 How the organization does it vs. reference projects

### learning objectives

- Draw an organization’s complete value chain from data to operations and maintenance
- Map the 9 modules of the reference project to the corresponding functions of the organization one by one, and know the "organization prototype" of each module
- Can explain the precise meaning of the conclusion "You already have 80% of the organization's pipeline, what is missing is the research methodology layer"
- Make it clear what the 20% to be supplemented in this course refers to and why it determines the quality of the first 80% of the output.

### text

**Let’s talk about people first.** The difference between a person writing a strategy and an institution running a strategy is often not the cleverness, but the assembly line: who gets the data, who does the research, who manages the positions, who is responsible for placing orders and risk control. This chapter first lays out the complete links of the organization, and then compares which modules the reference project already has and which layers are missing.

The value chain of a mature quantitative institution (both public and private equity, and self-operated by securities firms) is highly homogeneous, with roughly six levels:

| Organizational functions | What it does | Typical attribution |
|---|---|---|
| Data Platform (MDM) | Collect, clean, point-by-point, and store market/fundamental/alternative data | Data Engineering |
| Signal research | Factor mining, hypothesis testing, backtesting, model training | Researcher |
| Portfolio Construction | Turning Signals into Target Positions: Weights, Risk Budgets, Constrained Optimization | PM / Portfolio Manager |
| Execution | Turn target positions into transactions: algorithmic order splitting, slippage control | Execute transactions |
| Risk control | Pre-inspection, mid-event circuit breaker, post-event audit, attribution | Risk management |
| Operation and platform | Scheduling, monitoring, disaster recovery, permissions, auditing | Engineering/Operation and maintenance |

Compare reference projects (see `docs/04-架构决策记录/ADR-007-9模块架构.md` for architecture authority):

| Reference Project Module | Organizational Prototype | Current Status |
|---|---|---|
| mds market data | Data platform MDM | Multi-source redundancy, stateful pages and health checks |
| rs research / pred prediction / ins insight | signal research | There are engines and gates, but lack of methodological discipline (this course m1-m3, m7, m8) |
| pms portfolio | Portfolio construction | There are positions and performance, but lack of portfolio science (m4, m5) |
| OMS order / ems execution management | Execution | There is an execution funnel, and the transaction rate is the biggest blocking point (m6, m10) |
| rms risk control | risk management | Three gates have taken shape (m6 details) |
| OCM operation and maintenance control / skill | Operation and maintenance and skill layer | Scheduling, guarding, and auditing have been implemented (m6, m8) |

If you look at it layer by layer, you will find that: you already have the pipeline itself - data can come in, signals can be calculated, orders can be placed, risks can be guarded, and problems can be detected. The biggest difference between the organization and you is not the amount of code, but the**research methodology layer**: where the idea comes from, how to pre-register, how to prevent multiple inspections, how to pass cost inspection, when to increase volume, and when to retire. This 20% determines whether the first 80% of the pipeline outputs science or noise - institutional researchers are bound by methodological discipline (although academic circles also make mistakes, see Harvey-Liu-Zhu's criticism in m1.4), and when individuals do not have this discipline, the more automated the pipeline, the faster it creates overfitting.

One sentence conclusion:**You already have 80% of the pipeline of the institution, what is missing is the research methodology layer** - this is exactly the content of this course m1 to m10.

Verify this conclusion from another angle: Ask yourself, "How were the three strategic ideas generated yesterday tested, rejected, or approved?" If the answer is "If it feels good, go ahead", then the bottleneck lies in the methodology; if the answer is "Each one has passed the same set of gates and has a registered reason for rejection," then your pipeline has begun to produce science. The essential gap between institutions and individuals lies in this question and answer.

### Project confirmation

> **Reference project verification**
> This comparison table is not just a piece of paper: the 9-module caliber of the reference project (ADR-007, business system + DAL + DMS, the business system goes horizontally through ocm.events.bus) itself is drawn according to organizational layers. The detours the project has taken confirm the conclusion: after all layers of the pipeline were operational, the quality of the strategy could not improve for a while. What was missing was never a certain module, but research discipline - no pre-registration, no multiple inspection corrections, and no shadow period. The pipeline throughputted through a batch of candidates that were eventually falsified (the battle of 0/262, see m1.4). After the methodology was supplemented, the "yield rate" of the same set of pipelines really began to increase.

<figure>
<svg viewBox="0 0 640 390" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
<text x="320" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="var(--fg)">机构分层 vs 参考项目架构对照</text>
<text x="150" y="56" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--fg2)">机构价值链</text>
<text x="490" y="56" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--fg2)">参考项目模块</text>
<rect x="40" y="66" width="220" height="32" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
<rect x="380" y="66" width="220" height="32" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
<line x1="260" y1="82" x2="380" y2="82" stroke="var(--accent)" stroke-width="1.5"/>
<text x="150" y="87" text-anchor="middle" font-size="13" fill="var(--fg)">数据平台 MDM</text>
<text x="490" y="87" text-anchor="middle" font-size="13" fill="var(--fg)">mds 行情数据</text>
<rect x="40" y="110" width="220" height="32" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
<rect x="380" y="110" width="220" height="32" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
<line x1="260" y1="126" x2="380" y2="126" stroke="var(--accent)" stroke-width="1.5"/>
<text x="150" y="131" text-anchor="middle" font-size="13" fill="var(--fg)">信号研究</text>
<text x="490" y="131" text-anchor="middle" font-size="13" fill="var(--fg)">rs / pred / ins</text>
<rect x="40" y="154" width="220" height="32" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
<rect x="380" y="154" width="220" height="32" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
<line x1="260" y1="170" x2="380" y2="170" stroke="var(--accent)" stroke-width="1.5"/>
<text x="150" y="175" text-anchor="middle" font-size="13" fill="var(--fg)">组合构建</text>
<text x="490" y="175" text-anchor="middle" font-size="13" fill="var(--fg)">pms 组合</text>
<rect x="40" y="198" width="220" height="32" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
<rect x="380" y="198" width="220" height="32" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
<line x1="260" y1="214" x2="380" y2="214" stroke="var(--accent)" stroke-width="1.5"/>
<text x="150" y="219" text-anchor="middle" font-size="13" fill="var(--fg)">执行</text>
<text x="490" y="219" text-anchor="middle" font-size="13" fill="var(--fg)">oms / ems 执行</text>
<rect x="40" y="242" width="220" height="32" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
<rect x="380" y="242" width="220" height="32" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
<line x1="260" y1="258" x2="380" y2="258" stroke="var(--accent)" stroke-width="1.5"/>
<text x="150" y="263" text-anchor="middle" font-size="13" fill="var(--fg)">风控</text>
<text x="490" y="263" text-anchor="middle" font-size="13" fill="var(--fg)">rms 风控</text>
<rect x="40" y="286" width="220" height="32" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
<rect x="380" y="286" width="220" height="32" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
<line x1="260" y1="302" x2="380" y2="302" stroke="var(--accent)" stroke-width="1.5"/>
<text x="150" y="307" text-anchor="middle" font-size="13" fill="var(--fg)">运维与平台</text>
<text x="490" y="307" text-anchor="middle" font-size="13" fill="var(--fg)">ocm / skill 运维技能层</text>
<rect x="40" y="330" width="560" height="40" rx="8" fill="var(--bg2)" stroke="var(--accent)" stroke-width="1.5"/>
<text x="320" y="355" text-anchor="middle" font-size="13" font-weight="bold" fill="var(--fg)">研究方法论层 = 本课程要补的（本课程 m1 到 m10）</text>
</svg>
<figcaption>Figure 0.2-1 The six layers of the institutional value chain are compared with the reference project modules one by one. The research methodology layers to be supplemented in the course are marked at the bottom.</figcaption>
</figure>

### Functional verification

**What to verify**: Map the 9 modules to the four tabs of system health one by one, and find the layer where "there is a pipeline but no method"

**Entrance**: Settings → System Health → Service Status/Data Source Status/Data Freshness/Ready Before Disk

**How ​​to do it**:

1. Open the system health and check each of the four tabs: is the service alive, where does the data come from, is the data new, and is it ready before opening.
2. According to the 9-module table in the text, mark each module with a status: there is a page, only in the background, or not at all.
3. Write down the modules that are "not at all" and belong to research methodology as the focus of subsequent modules.

**What to look at**: service status, data source status, data freshness, pre-disk readiness; which layer does not have pages is often the area where the methodology needs to be supplemented.

**Boundary**: System health only proves that the pipeline is alive, but does not prove that the research is effective; do not replace "the strategy is effective" with "services are fully green".

### References

- "Inside the Black Box" (Rishi Narang, Wiley) — The first three chapters are an introduction to the organizational layering of alpha generation → risk control → execution
- "Quantitative Trading" (Ernest Chan) - a practical book that replicates the process of an organization from a personal perspective

### Self-test

1. What are the six layers of the institutional value chain? Which module of the reference project corresponds to which layer?
<details><summary>View answer</summary>
Data platform MDM (mds), signal research (rs/pred/ins), portfolio construction (pms), execution (oms/ems), risk control (rms), operation and maintenance and skill layer (ocm/skill).
</details>

2. Why is it said that "the pipeline already exists, but what is missing is the methodology"?
<details><summary>View answer</summary>
The physical link of data → signal → combination → execution → risk control → operation and maintenance has been connected; what determines the quality of output is research discipline: pre-registration, multiple inspection correction, post-cost inspection, shadow period, and retirement mechanism. When there is a lack of discipline, the more automatic the pipeline becomes, the faster it will overfit.
</details>

3. Which of the structural differences between individuals and organizations is most beneficial to you?
<details><summary>View answer</summary>
No capacity constraints: Personal funds are small, and they can implement narrow strategies that institutions give up due to capacity; at the same time, there is no redemption pressure, and they can withstand longer adverse periods, which institutional funds cannot do.
</details>

4. **Variation Migration**: Change the "market-wide calendar-level completeness check" to the individual stock level - a certain stock has only 18 days of market prices in the last 30-day window. How do you judge whether this is a data gap or a normal phenomenon?
<details><summary>View answer</summary>
Judgment basis: The granularity of the market table is (ts_code, trade_date), and no market line on the suspension day is a normal lack; only the coverage days are significantly lower than the total market trading days in the window, and there is no explanation for the suspension, which is a true gap. New listings (listing later than the starting point of the window) can also explain low coverage. The most common mistake: directly compare the number of days of individual stocks with the number of natural days to declare a gap, forgetting the two normal explanations of suspension and new listing. Recommended training: m0.2.
</details>

## 0.3 Learning Maps and Instructions

### learning objectives

- Able to recite the four-stage structure of the entire course and the pre-relationships of each module
- Master the usage of the six paragraphs in each chapter and establish the rhythm of "read the principles → compare the functions → then take the self-test"
- Remember the three main threads that run through the course: statistical discipline, cost awareness, and engineering

### text

**Let’s talk about people first.** It’s not that the content of many courses is bad, but that readers don’t know which chapter to read first and what level of reading is considered satisfactory. This chapter lays out the map of the entire course: what problems each module solves, what are the prerequisites, and what can be done after reading.

The course has 1 functional map + 11 main modules (m0-m10). It is recommended to advance in order:

| Module | Theme | Main frontend |
|---|---|---|
| m00 | Function map (read first) | None |
| m0 | Introduction (this module) | m00 |
| m1 | Statistical foundation | m0 |
| m2 | Factor study | m1 |
| m3 | Backtesting Science | m1, m2 |
| m4 | Performance evaluation | m3 |
| m5 | Portfolios and positions | m4 |
| m6 | Trading system architecture | m0 |
| m7 | Machine learning | m2, m3 |
| m8 | Research engineering | m2, m3, m6 |
| m9 | Microstructure and A-shares | m2, m6 |
| m10 | Mentality expectations and routes | All |

**Four-stage structure**: The catalog page lists the functional map as "before starting", but it does not occupy the four stages; the entire course is advanced in four stages, and each stage delivers a reviewable output. The four outputs are accumulated into the same research file, allowing statistics, research, combination and trading systems to be connected on the same main line of research:

| Stage | Module | Stage output | Qualification evidence |
|---|---|---|---|
| 1. Establish the research foundation | m0–m1 | One-page research hypothesis card | State the hypothesis, sample, control and rejection conditions, and be able to explain the selected statistical indicators |
| 2. Verify the signal | m2–m4 | A signal verification report | Explain the data time point, factor direction, sample division, comparison baseline and cost before and after results |
| 3. Access to the trading system | m5–m6 | A flow chart from signal to transaction and an inspection record | Mark position constraints, risk control gates, key events and an abnormal verification method |
| 4. Expand and complete actual combat | m7–m10 | A special project and a full-link research file | The special project meets the special standards of m10.3, and the research file supports comprehensive defense and variant assessment |

To learn for the first time, please enter from [Before You Start | Function Map](/en/docs/m00/): read the principles first, then click on the map to find the corresponding menu and page, open it and take a look; use small examples in the text where hand calculations are required, and there is no need to connect to a database or run code. When browsing by question, you can jump directly to the target chapter. If you encounter necessary pre-concepts, please refer back to the chapter number marked in the text.

The output of the four stages is practiced on the**throughput line** with the same offline research case: from the research hypothesis card to out-of-sample testing, combined risk control and transaction playback, and finally complete it independently with a piece of unseen data, and use the score sheet to determine which chapter to return to for practice. After reading this module, first do its first section (environmental self-test and sample data), and then hand in an output for each stage of the module - [Enter the actual combat line](/en/docs/lab/). You can also access the card at the top of the table of contents page and the "actual combat line" at the top of each reading page.

Two main lines run in parallel: m1-m5 are the "scientific" lines (statistics, factors, backtesting, performance, combination), m6-m9 are the "engineering" lines (system architecture, ML engineering, research engineering, microstructure), and m10 ends. If you have an engineering background, the science line is an unfamiliar part, so please read it word for word; if you are not familiar with the details of the financial system, m9 will explain many of the "whys" of A shares.

**Formula reading convention (read this one first and will not repeat it later)**

- The subscript indicates the time point: `P_t` is the closing price of period t, `r_{t+K}` is the return of K periods in the future from period t; `^2` is the square, `√` is the square root, `Σ` is the sum, `E[·]` is the expectation, `corr()` is the correlation coefficient, `rank()` is the cross-sectional ranking, `mean()` / `std()` is the mean / standard deviation, `clip(x, a, b)` is sandwiching x between a and b; `≈` is approximately equal to, `∝` is proportional to, `≥` / `≤` is greater than or equal to / less than or equal to.
- Always use decimals for returns: `0.05` is 5%; when volatility and returns are annualized, the default is 244 trading days a year (see m4.2 for the basis).
- Each formula is explained in the same order:**What it counts → What each symbol is → Caliber and units → A hand calculation example**. Formulas are not decorations. When you see a formula, look for these four things first. If any one of them is missing, it means that this section has not been written clearly.

Each chapter has a fixed six-part format (learning objectives → text → project verification → functional verification → reference materials → self-test). The recommended rhythm is:

1. Read the learning objectives first and then enter the text with questions.
2. The formulas in the text should be calculated by hand (this course does not use LaTeX, the formulas should be inline code or independent formula blocks to lower the threshold)
3. Project Verification is the history of a real project and the numbers are given verbatim - they are not stories, they are living textbooks of statistical disciplines
4. Function verification does not require reading the database: press the function map to open the corresponding menu and look at the indicators, status and records on the page; if the page does not exist, mark it truthfully as "no independent entrance" and do not check the database for it.
5. The self-test answers are folded in the details tag. Answer them yourself first and then expand them.

There are three main lines running through it. Please check yourself when reading any module:

- **Statistical Discipline**: Anything that "seems to be valid" must pass the three tests of significance, multiple testing correction, and out-of-sample (m1, m2, m3, m8)
- **Cost awareness**: All benefits must be discussed after deducting costs (m3, m9)
- **Engineering**: the complete life cycle of idea→test→shadow→scaling→decommissioning (m8); pipeline automation is not equal to research automation

Final reminder: All cases in this course come from the real history of a real project, including failures. Failure stories are worth reading more word for word than success stories - half of quantitative learning is learning to recognize when you are making mistakes.


### Theory map: which design decision each theory corresponds to

This table is the theoretical skeleton of the entire course. When reading each chapter, ask three questions first:**What practical question does this theory answer? What are the conditions for its establishment? Which design of the reference project is paying for it?** If you cannot answer the third question, it means that the theory has not been incorporated into the project.

| Theory | Core Issues | Corresponding Chapters | Design Implications for Reference Projects |
|---|---|---|---|
| Efficient markets and alpha | Where does the money come from | 0.1 | Give up information advantage and bet on technology, structure and execution |
| Return distribution and fat tail | How to measure risk | 1.2, 4.4 | Absolute loss circuit breaker, historical VaR, CVaR |
| Hypothesis testing and multiple testing | How to avoid self-deception | 1.3, 1.4 | Pre-registration, t≥3, candidate quota N/20 |
| Factor model | Return attribution and de-beta | 2.1 | Style regression, orthogonalization, alpha threshold |
| Backtesting Science | How not to fake | 3.1–3.5 | Forward-looking inspection, cost, PBO, Deflated Sharpe |
| Performance evaluation | How to evaluate good or bad performance | 4.1–4.4 | Sharp/retracement/attribution/tail four-piece set |
| Combination optimization | How to disperse | 5.1 | Position band, hard upper limit, shrinkage and constraints |
| Kelly and Volatility Targets | How Large a Position | 5.2, 5.3 | Half-Kelly Spirit, Target Volatility, Retracement Gate |
| Microstructure | Transaction costs and capacity | 9.1, 9.2 | Impact model, cost stress test, capacity ceiling |
| ML generalization | Why models are unreliable | 7.1–7.4 | Shallow models, strong regularity, walk-forward |
| Research project | How to iterate for a long time | 8.1–8.4 | Hypothesis card, pre-registration, review, retirement |
| Basic Laws | How to improve IR | 10.2 | IC and BR should be grasped with both hands, and the execution funnel should be supplemented first |

Usage: After each module, go back to this table and replace the "corresponding chapters" with your own experimental conclusions; if you can only recite the original words of the course about the "design meaning" of a certain line and cannot tell the specific pages/configurations/accidents in the project, it means that you have not fully understood this line.

### Project confirmation

> **Reference project verification**
> The learning map of this course is designed according to the actual growth sequence of the reference project: first there is the pipeline (m6 corresponds to the 9 modules), then there is the statistical discipline (m1-m5 corresponds to the process of tightening the playbook gate), and finally the engineering research cycle (m8 corresponds to the idea flywheel, pre-registration and retirement mechanism). If you have a platform that "can run but cannot tell the quality", the course sequence is exactly the path to advance it from "runable" to "scientific output".

### Functional verification

**What to verify**: Find course structure, search and progress records to build your own learning path

**Entrance**: Course homepage, course tree on the left, search box, function map of this page

**How ​​to do it**:

1. Look at the stage divisions from the course homepage, click on any module, and confirm that the course tree on the left is still there.
2. Use the search box to search for a concept (e.g. PBO) and make sure it locates the chapter.
3. Open the function map on this page, select 3 entrances according to your weak links, and write them in the learning log.

**What to look for**: Whether the left tree is resident, whether the search can hit, whether the completion mark is recorded; whether the learning path corresponds to your shortcomings.

**Boundary**: There is no product button in this section; it verifies the course toolchain, not the reference project functionality.

### References

- "Quantitative Trading" (Ernest Chan) - the personal quantitative introductory book closest to the positioning of this course
- Within the project: `docs/04-架构决策记录/ADR-007-9模块架构.md` and `docs/02-规范与标准/CLAUDE-架构速查.md`

### Self-test

1. Which modules in the entire course constitute the main line of "science"? Which ones constitute the main line of "projects"?
<details><summary>View answer</summary>
Scientific line: m1 statistics, m2 factors, m3 backtesting (extended to m4 performance and m5 combination); engineering line: m6 system architecture, m7 ML engineering, m8 research engineering (m9 complements the market system). The key is to realize that you need to learn both lines, and you cannot produce a reliable strategy without one.
</details>

2. Why do the project verifications in each chapter give numbers literally?
<details><summary>View answer</summary>
Numbers are the carrier of statistical disciplines: winning rate, sample size, confidence interval, Sharpe. Just change a number and the conclusion will change. Verbatim retention allows you to review each conclusion yourself using the m1 method rather than listening to the story.
</details>

3. What are the three through-lines?
<details><summary>View answer</summary>
Statistical discipline (significance/multiple testing/out-of-sample), cost awareness (revenue is discussed after deducting costs), and engineering (life cycle of idea → test → shadow → volume → retirement).
</details>

4. Why does functional verification read the page first instead of reading the database first?
<details><summary>View answer</summary>
What the course wants to establish is the mapping of "principle → function → operation": first know which menu the theory falls on and what page to look at, before you can judge whether the system has implemented it. The database is an implementation detail, not a learning portal; for indicators that cannot be seen on the page, the text will explain which background process it falls into, and you do not need to write SQL to verify a concept.
</details>

5. **Variation migration**: Change the situation of "learning from scratch in order" to "receiving an urgent problem and just want to see the position method of m5 directly". How should you arrange it?
<details><summary>View answer</summary>
Judgment basis: You can jump directly to the target chapter by looking up the question, but the prefix of m5 is m4 (and then m3, m1/m2) - when you encounter the necessary prefix concept, look back according to the chapter number marked in the text; for function verification, first open the page to see the results, and if the page does not exist, go back to the text to find its background location. The most common mistake: looking for the database or code as soon as you start, getting stuck on the implementation details, without first understanding the principles. Recommended training: m0.3.
</details>

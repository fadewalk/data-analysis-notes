# Module 6 — Trading System Architecture

> Institutional layers, point-in-time data, scheduling, the execution funnel, and three risk gates.

---

LLMS index: [llms.txt](/en/llms.txt)

---

> **English edition.** This is a full English translation of the Chinese chapter. Formulas, code, links and figures are unchanged; the Chinese original remains authoritative.

> **Background before reading (zero basics)**: This chapter will use "data, orders, and risk control". If you are not familiar with it yet, first read Section 10 of [Starting from Zero](/en/docs/zero/). This chapter first answers a question:**What steps does a signal go through from idea to transaction?**

Strategies are just the tip of the iceberg of a quantitative system. Under the water are data pipelines, scheduling guards, execution links and risk control gates. This module uses organizational layering as the coordinate system, and compares the 9 modules of the reference project one by one, and extracts engineering lessons from real project accidents: time-point data and idempotent keys (6.2), scheduling and guarding (6.3), execution funnel (6.4), and three gates of risk control (6.5). Core position: Every constraint of the architecture should be taught by real failures, not by copying textbooks.

## 6.1 Organizational Stratification vs Reference Project’s 9 Modules

### learning objectives

- Master the classic layering of institutional quantitative platforms: data, research, combination, execution, risk control, operation and maintenance
- Correspond each layer to the 9 modules of the reference project to know what you have and what you are missing.
- Understand the three purposes of layering: single responsibility, fault isolation, and clear contracts between layers
- A layered perspective can be used to diagnose the layer where a real fault occurs.

### text

**Let’s talk about people first.** You write a strategy that can send out signals, and when you open the reference project, you find that there are still things like data synchronization, scheduled tasks, order placement, and risk control. This chapter first arranges these things into six layers in the organization, and then compares them with the nine modules of the reference project to see which layer has pages and which layer is only in the background.

The institutional quantitative platform has roughly six layers from bottom to top: data platform (collection, cleaning, storage, time point management) → signal research (factor mining, backtesting, verification) → portfolio construction → execution management (EMS/OMS) → risk control → operation, maintenance and monitoring. The purpose of layering is three things: single responsibility (each layer only answers one question), faults can be isolated (the data layer is broken without affecting the risk control layer), and the contract between layers is clear (the upper layer data needs to be interfaced, and the database is not directly accessed).

Comparison reference project (referring to the comparison framework of m0):

| Institutional level | Reference project module | One sentence review |
|--------|-----------------|-----------|
| Data platform / MDM | mds market data + DMS migration layer | Multiple sources and priorities are in place, schema is managed by migration |
| Signal research | rs / pred / ins | playbook research cycle has passed batch inspection |
| Combination construction | pms | Combination layer experiment in progress (see m5.3) |
| Execute OMS/EMS | oms | The execution funnel has data to measure (see 6.4) |
| Risk control | rms | Three gates before/during/after the event (see 6.5) |
| Operation and maintenance and skill layer | ocm/skill | Scheduling guardian and operation and maintenance control (see 6.3) |

The conclusion follows the judgment of m0:**You already have 80% of the organization's pipeline, but what is missing is the research methodology layer** - pipeline (data, execution, risk control, operation and maintenance) is an engineering problem, and methodology (how to formulate hypotheses, how not to lie to yourself) is a research problem. The two methods of cultivation are completely different, don't mix them.

Why it matters: A layered perspective is the number one tool for fault location. "Incorrect data", "incorrect signal", "no transaction" and "risk control false positives" point to different layers respectively. Locate the layer first and then locate the code; conversely, the most dangerous smell in the architecture is reaching out across layers - the business code bypasses the DAL and directly writes SQL, and the research code directly changes the production table. Everywhere is burying future accidents.

### Project confirmation

> **Reference project verification**
> The 9-module division of the reference project is based on the caliber specified by ADR-007 (cds no longer has an independent entity, and the business system adds DAL/DMS and extended capability domains). The authoritative document is at `docs/04-架构决策记录/ADR-007-9模块架构.md`, and the quick reference is at `docs/02-规范与标准/CLAUDE-架构速查.md`. The core constraint of the architecture is "Business System → DAL → DMS → DB" - DAL is the Data Access Layer, and DMS is the data migration layer (responsible for schema changes and migrations). This is the implementation of the inter-layer contract: business does not touch the database, schema is not lazy to build, and table structure changes must go through DMS migration. This constraint has prevented not only bad code in actual development, but also short-term convenient and long-term fatal habits such as "researching scripts and changing production tables conveniently".

### Functional verification

**What to verify**: Use the four tabs of System Health to do a physical check on the 9 module

**Entrance**: Settings → System Health → Service Status/Data Source Status/Data Freshness/Ready Before Disk

**How ​​to do it**:

1. Read each of the four tabs and write down the questions answered on each tab.
2. Refer to the 9-module table to indicate which tabs each module is visible on and which tabs are not visible at all.
3. Write the modules that are invisible and belong to research methods as a "to-be-filled" list.

**What to look for**: service status, data source, data freshness, and pre-disk readiness; system health only proves the pipeline, not the research.

**Boundary**: Layering is a fault locating tool, not that the more pages the better; individual players can make the layers thin, but cannot have no layers.

### References

- "Inside the Black Box" (Rishi Narang, 2009) - a classic science popularization of the stratification of institutional quantitative systems, the original reference for six-layer comparison.
- "Trading Systems and Methods" (Perry Kaufman) - Lists the structure and engineering trade-offs of a large number of trading systems from a systems perspective.
- "Building Winning Algorithmic Trading Systems" (Kevin Davey, 2014) - The whole process of system building from the perspective of an individual trader.

### Self-test

1. What are the three purposes of layering?
2. What bad habits does this chain of "Business System → DAL → DMS → DB" restrict?
3. Why do we say that the cultivation methods for pipeline issues and methodological issues are completely different?
4. Which level should be checked first for "Incorrect data" and "No transaction"?

<details><summary>View answer</summary>

1. Single responsibilities, faults can be isolated, and contracts between layers are clear.
2. The business code bypasses the data access layer and directly accesses the database, lazily creating tables at runtime; table structure changes require DMS migration.
3. Pipeline is an engineering problem, which relies on testing, guarding, and code review; methodology is a research problem, which relies on pre-registration, out-of-sample, and falsification disciplines. The failure mode of the former is bugs, and the failure mode of the latter is self-deception.
4. If the data is incorrect, check the data layer first (mds/DMS synchronization and timing); if there is no transaction, check the execution layer first (oms order status and funnel, see 6.4).
</details>

5. **Variation Migration**: Some people say "You are just an individual player, you only have one module, and layering is over-designed" - how do you judge whether you should split the layer?
<details><summary>View answer</summary>
Judgment basis: The three purposes of layering (single responsibilities, fault isolation, and clear contracts between layers) are that the fault function is not a scale function - as long as you encounter positioning problems such as "the data is incorrect or the transaction is not completed", layers should exist; individual players can make the layers thin (hierarchical directories in the same module, interfaces between layers), but there cannot be no layers, otherwise there will be no positioning entrance for a data failure. The most common mistake: using "small scale" to argue that "no points are needed" saves positioning costs as investigation costs. Recommended practice: m6.1.
</details>

## 6.2 Data pipeline and point-in-time data

### learning objectives

- Master the point-in-time (PIT) principle: any historical decision can only use the data available at the time
- Understand the design essentials of idempotent keys: keys must cover all semantic dimensions
- Remember the lesson of "zero audit records ≠ not cleared": Sentinels must be deployed in addition to audits
- Able to design idempotent keys for a table and verify anti-duplication capabilities

### text

**Let’s talk about people first.** The financial report was released on April 30, but the reporting period is March 31 - which date is used in the backtest, the results are completely different. This chapter talks about a principle: only use data that “can really be seen at the time” and no future information.

Point-in-time principle: For any date t, your data set must contain exactly the information that is "knowable at time t" - not too much (the mixture of future information is the look-ahead bias, and the entire backtest is falsely high) but not too much (the lack of it is the coverage pit). The most typical negative side is financial report data: if the financial fields are organized by "reporting period" instead of "announcement date", the backtest will use unpublished numbers before the announcement date. The all-NULL list_date mentioned by m3 is the same family of problems - the as_of time point gap is silent in the pipeline and is only exposed during cross-validation.

The hierarchical placement of the data pipeline: the acquisition layer is responsible for multi-source pull and priority; the verification layer is responsible for explicit inspection of units, calibers, and coverage; the storage layer is managed by DMS migration to uniformly manage the schema, and lazy table creation at runtime is prohibited. The output of each layer is a contract for the upper layer. If the contract is violated, an error must be reported at the verification layer, instead of letting the dirty data flow to the research layer before being discovered.

Idempotent keys: running the same task twice must not cause duplication. The design essential is that the key must cover all semantic dimensions**—event identification, source, and time caliber. If the key contains the minute digit of the release time, then once the time caliber is changed (for example, from "hourly" to "minute level"), the keys of the historical rows must be recalculated simultaneously. Otherwise, the old key rows and the new caliber rows will coexist, and ghost data of "two rows for the same event" will appear in the pipeline. Changing the aperture and changing the bond are the same atomic change.

Why it matters: Errors in the data layer are a multiplier of all upstream errors - contamination at one point in time contaminates all backtests, all factors, all conclusions. The data layer error is the hardest to find, because it does not report an error, it just "looks reasonably wrong". Therefore, this layer has the strictest discipline: explicit verification, idempotent writing, auditing and sentinels.

### Project confirmation

> **Reference project verification**
> Two true lessons. One: The `concept_mapping` table has been cleared four times, and the method used on 11-02 was "trigger suppression" - there were zero records in the audit, but the data was indeed gone. This taught me two things: audit zero records ≠ not cleared, audit logs are only a necessary condition; the countermeasure is to increase the frequency of the sentry to self-heal every 4 hours, and change "discovery → repair" from manual troubleshooting to system behavior. Second: The idempotent key of `intel_item` contains the minute digit of the release time, so item_key must be recalculated synchronously when changing the time caliber. This experience was later solidified into a check item for pipeline changes: caliber change and key recalculation must be atomic changes in one commit, and ghost data will be left after disassembling it.

<figure><svg viewBox="0 0 640 390" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
  <rect x="40" y="36" width="360" height="56" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="56" y="62" font-size="14" font-weight="bold" fill="var(--fg)">① 原始层</text>
  <text x="56" y="82" font-size="12" fill="var(--fg2)">多源采集与优先级</text>
  <line x1="220" y1="92" x2="220" y2="112" stroke="var(--border)" stroke-width="1.5"/>
  <polygon points="220,120 216,112 224,112" fill="var(--border)"/>
  <text x="234" y="110" font-size="12" fill="var(--fg2)">契约</text>
  <rect x="40" y="120" width="360" height="56" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="56" y="146" font-size="14" font-weight="bold" fill="var(--fg)">② 清洗层</text>
  <text x="56" y="166" font-size="12" fill="var(--fg2)">单位 / 口径 / 覆盖率校验</text>
  <line x1="220" y1="176" x2="220" y2="196" stroke="var(--border)" stroke-width="1.5"/>
  <polygon points="220,204 216,196 224,196" fill="var(--border)"/>
  <text x="234" y="194" font-size="12" fill="var(--fg2)">契约</text>
  <rect x="40" y="204" width="360" height="56" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="56" y="230" font-size="14" font-weight="bold" fill="var(--fg)">③ 特征层</text>
  <text x="56" y="250" font-size="12" fill="var(--fg2)">点在时（PIT）计算</text>
  <line x1="220" y1="260" x2="220" y2="280" stroke="var(--border)" stroke-width="1.5"/>
  <polygon points="220,288 216,280 224,280" fill="var(--border)"/>
  <text x="234" y="278" font-size="12" fill="var(--fg2)">契约</text>
  <rect x="40" y="288" width="360" height="56" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="56" y="314" font-size="14" font-weight="bold" fill="var(--fg)">④ 信号层</text>
  <text x="56" y="334" font-size="12" fill="var(--fg2)">因子与信号输出</text>
  <line x1="400" y1="70" x2="440" y2="70" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <line x1="400" y1="152" x2="440" y2="152" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <line x1="400" y1="234" x2="440" y2="234" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <rect x="440" y="44" width="170" height="64" rx="8" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="452" y="68" font-size="12" font-weight="bold" fill="var(--fg)">哨兵自愈（每 4h）</text>
  <text x="452" y="88" font-size="12" fill="var(--fg2)">审计零记录 ≠ 没被清</text>
  <rect x="440" y="126" width="170" height="64" rx="8" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="452" y="150" font-size="12" font-weight="bold" fill="var(--fg)">停牌探针</text>
  <text x="452" y="170" font-size="12" fill="var(--fg2)">空市/停牌日不产脏行</text>
  <rect x="440" y="210" width="170" height="88" rx="8" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="452" y="234" font-size="12" font-weight="bold" fill="var(--fg)">幂等键重算</text>
  <text x="452" y="254" font-size="12" fill="var(--fg2)">键含发布时间分钟位</text>
  <text x="452" y="274" font-size="12" fill="var(--fg2)">口径变更 = 原子变更</text>
  <text x="40" y="372" font-size="12" fill="var(--fg2)">PIT 原则：t 日决策只能用 t 日可知的数据——不多（前视）也不少（覆盖缺口）</text>
</svg><figcaption>图 6.2-1 数据管道分层与质量守卫：原始→清洗→特征→信号逐层契约传递；右侧哨兵自愈（每 4h 水位检查）、停牌探针与幂等键重算（口径变更即原子变更）构成审计之外的兜底</figcaption></figure>

### Functional verification

**What to verify**: PIT versus idempotent risk with data physicals and freshness checks

**Entrance**: Settings → Market Data → Data Checkup; Settings → System Health → Data Freshness

**How ​​to do it**:

1. Open the data inspection and look at missing, duplicate, unit, coverage and abnormal rows.
2. Check the data freshness to see the last update time and the number of consecutive non-updated rounds.
3. Randomly check a piece of financial report/announcement data to confirm that the announcement date is used instead of the reporting period.

**What to look at**: Coverage, abnormal rows, last update time, announcement date/reporting period; PIT is not a switch, it is a habit of taking numbers.

**Boundary**: Zero audit records do not mean that they have not been cleared; idempotent keys and sentinels are still in the text, and the page can only show the status quo.

### References

- [PostgreSQL Official Documentation](https://www.postgresql.org/docs/current/) — Primitives for triggers, constraints, UPSERT, and idempotent writing are all here.
- "Designing Data-Intensive Applications" (Martin Kleppmann, 2017) — a systematic textbook on data pipelines, idempotence and consistency.
- Advances in Financial Machine Learning (López de Prado, 2018) — Chapter 2 discusses financial data structures and PIT.

### Self-test

1. What is the point-in-time principle in one sentence? The most typical consequence of violating it?
2. Why do idempotent keys cover all semantic dimensions? What should you pay attention to when changing the time caliber?
3. What may be the mechanism behind "audit zero records ≠ not cleared"? What are the countermeasures?
4. Why are data layer errors the most difficult to find?

<details><summary>View answer</summary>

1. For any historical time point t, the data set contains exactly the information that is knowable at time t; the consequence of violation is look-ahead bias, and backtesting returns are systematically falsely high.
2. If the key is missing one dimension, rows with different semantics will be folded into the same key or duplicates will be missed; when changing the time caliber, the keys of the historical rows must be recalculated synchronously and submitted as atomic changes, otherwise the old and new caliber rows will coexist as ghost data.
3. It may be trigger suppression, cleaning of bypass audit paths, etc.; the countermeasure is to add sentinel scheduled water level checks and self-healing in addition to auditing, and the two are mutually beneficial.
4. Because it does not throw an exception, it just "seems reasonably wrong", and the contamination spreads along the pipeline to all downstream (backtests, factors, conclusions), the multiplier effect is large.
</details>

5. **Variation Migration**: Change the time caliber contained in the key from "release time minutes" to "hourly snapshot" - how to deal with historical data when changing the caliber?
<details><summary>View answer</summary>
Judgment basis: Changing the caliber and changing the key are the same atomic change - the keys of the historical rows must be recalculated synchronously, otherwise the old key rows and the new caliber rows will coexist, and ghost data of "two rows of the same event" will appear in the pipeline; only the new data will be migrated without recalculating the inventory, and all subsequent anti-replication checks that press `event_key` will not be able to detect true duplication. The most common mistake: Split "caliber change" and "key recalculation" into two submissions, and the intermediate table mixes the old and new calibers. Recommended training: m6.2.
</details>

## 6.3 Scheduling and guarding

### learning objectives

- Master the three-piece set of idempotent scheduling, exponential backoff, and orphan process detection
- Understand the causes of "double scheduling" accidents: the scheduler thinks it is not running, but the process is actually running
- Remember that cron must be whitelisted on weekends/holidays and configured to prevent regression testing
- Ability to perform an idempotence and guardianship check for your scheduled tasks

### text

**Let’s talk about people first.** The scheduled task crashed in the middle of the night. No one knew about it before the market opened the next day, so the strategy just didn’t work. This chapter talks about scheduling and guarding: rerunning the same task will not be repeated, retrying after failure will not rush, someone will know if it breaks, and you can recover by yourself.

The scheduled task is to quantify the heartbeat of the system. The heartbeat system has three basic functions:

**Impotent Scheduling**: The execution of the same (task, date) must be replayable safely - re-run without repeated drop-in and order-issuing. The drop point is the only constraint on (job, biz_date) on the task result table. Before execution, check whether it has been completed on the current day. Idempotence is not an option: scheduler timeout retry, manual make-up, and failure recovery will all trigger repeated execution.

**Exponential Backoff**: Failed retry cannot rush at a constant speed. The standard approach is exponential backoff plus jitter: `delay = min(cap, base × 2^n) × (0.5 + random())`, which not only gives downstream breathing time, but also avoids the avalanche (thundering herd) caused by simultaneous retries of multiple tasks. Symbol: `delay` is the number of seconds to wait before this retry, `base` is the initial wait (such as 1 second), `n` is the number of retries (starting from 0), `cap` is the upper limit of waiting (such as 60 seconds), `random()` is a random number in [0,1), so the jitter coefficient falls between 0.5~1.5. Calculation example: `base=1`, `cap=60`, n=0/1/2/3, the benchmark wait is 1/2/4/8 seconds, and after multiplying by jitter, they fall into 0.5~1.5, 1~3, 2~6, 4~12 seconds respectively - tasks that failed at the same time will not be retried neatly together.

**Orphan process**: The most hidden type of accident is "double scheduling" - after the scheduler restarts, it thinks that the previous worker is dead and pulls up another one, but the old process is actually still alive, and the same task writes the same table concurrently in two ways. Management is a double line of defense: the prevention line uses a single instance lock (file lock or pid file), and the process that cannot get the lock exits directly; the detection line uses a daemon to scan orphans regularly and clean them up. Both are required, because the lock may be left in the way due to abnormal exit, and the detection line is responsible for the bottom line.

**Non-trading day whitelist**: cron has no calendar awareness. If the tasks on weekends/holidays are not intercepted, they will be "resurrected" on empty market days and run as usual - at least generating garbage rows, and at worst triggering downstream chains. The method is to make the transaction calendar judgment a unified front-end of the scheduling entrance, and equip it with an anti-regression test: assert that any task will not be triggered on non-trading days.

Why it matters: The failure mode of the scheduling layer is different from that of the business code - it is not reflected in the return value of a function, but is reflected in "the task ran twice", "the task did not run", "the task ran but no one knew". This type of failure only becomes apparent during post-disk review, and the cost of discovery is extremely high, so it must be prevented at the architecture level rather than learning from accidents.

### Project confirmation

> **Reference project verification**
> Two lines of defense in exchange for two accidents. 2026-10-07/08 I encountered an orphan worker dual-scheduling accident: after the scheduler was restarted, the old worker did not die, and the new worker came up again, and the same task was written to the library concurrently by two channels. The fix is ​​process_guard's dual lines of defense - prevention line (single instance lock, exit directly if the lock cannot be obtained) + detection line (the daemon regularly scans orphans and cleans them up). During the same period, the weekend cron resurrection problem was also fixed: tasks on non-trading days were not blocked, and there were two resurrection accidents. Finally, the holiday whitelist was implemented to add anti-regression testing - turning "people remember" into "test remember". These two lessons have been integrated into `docs/02-规范与标准/CLAUDE-后端并发与启动.md` and `docs/03-功能文档/故障排查.md`, the latter being the first entry point when troubleshooting.

### Functional verification

**What to verify**: Look at the last/next run and failure notification of the scheduled task

**Entrance**: Settings → Scheduled Tasks; Notification Center; Settings → System Health

**How ​​to do it**:

1. Open the scheduled task and view the task list, last run, next run and status.
2. Go to the notification center to see the failure/delay notification and confirm if anyone knows about the failure.
3. Return to the system health to see whether the service is protected and whether the data is fresh; the combination of the three is "scheduling + protection".

**What to look at**: Last/next run, failure records, notifications, data freshness; the fact that the timer is not hanging does not mean that the guardian is effective.

**Boundary**: The page will not display all retry logic; the key is to see whether there is notification and self-healing after failure.

### References

- [APScheduler official document](https://apscheduler.readthedocs.io/en/3.x/) — misfire_grace_time, coalesce and concurrency configuration are the first parameters to prevent double scheduling.
- "The Practice of System and Network Administration" (Limoncelli et al., Addison-Wesley) - A practical collection of operation and maintenance guarding, change management and incident review.
- "Release It!" (Michael Nygard, 2007) — A classic book on stability patterns such as timeouts, retries, and circuit breakers.

### Self-test

1. What are the causes of double dispatch accidents? What are the two lines of defense?
2. Idempotent scheduling usually falls on which constraint of which table?
3. Why do we need to add jitter when retrying?
4. Why does the whitelist need to be equipped with anti-regression testing on non-trading days?

<details><summary>View answer</summary>

1. After the scheduler restarts, it misjudges that the old worker is dead and pulls up a new one. Two ways write the same resource concurrently; the prevention line is a single instance lock, and the detection line is the daemon process scanning and cleaning up orphans.
2. The only constraint on (job, biz_date) on the task result table, check whether it has been completed on the current day before execution.
3. This prevents multiple failed tasks from retrying at the same time, thundering herd; jitter breaks up the retry time.
4. Because the whitelist is a configuration change, if there is no test to maintain it, it will be silently removed in the next refactoring - this project has been revived twice and accidents occurred, and testing turned the lessons into an executable regression line of defense.
</details>

5. **Variable Migration**: To change the task from "daily frequency post-disk task" to "minute-level intra-disk task", how to design the idempotent scheduling key? Should the guard be tighter?
<details><summary>View answer</summary>
Judgment basis: idempotent keys must cover all semantic dimensions - "business date" in minute-level tasks should be refined to the time slice corresponding to the task instance (such as (job, biz_date, slot)), otherwise the same time slice will be treated as a different task when the scheduler retries or manually makes up for it, and the re-run will be dropped again; the guard is also tightened - the intraday concurrency window is shorter, the period of single instance lock and orphan process scanning should be increased accordingly, and the cost of double scheduling accidents in the disk is much higher than after the disk. The most common mistake: using (job, biz_date) without adding a time slice, mistakenly believing that the "once a day" assumption still holds. Recommended training: m6.3.
</details>

## 6.4 Execution system

### learning objectives

- Master the concept of execution funnel: signal → plan → order → transaction, each level has a conversion rate
- Learn to use the funnel to find the biggest blocking points instead of optimizing each level evenly
- Understand the three management methods for the expiration of plan items: plan TTL, follow-up order, and partial transaction
- Ability to conduct a funnel measurement of the execution links of your own system

### text

**Let’s talk about people first.** Once the signal is sent, it does not mean that the order can be filled. This chapter draws execution as a funnel: signal → plan → order → order → deal; whichever level has the most leakage will be repaired first.

The correct way to open the execution system is to draw the link as a funnel: signal generation → enter execution plan → convert to order → place order → close transaction. There is a conversion rate between each level, and the product of each level of the funnel is the end-to-end closing rate. The first principle of optimizing the execution system:**Find the biggest blocking point first, and then take action** - the reciprocal of the conversion rate at each level is the "leakage ratio" of that level. Allocate engineering energy according to the leakage ratio, rather than spreading it evenly according to intuition.

Expired schedule items are often an underestimated blocking point. There is a delay between the signal generation and the actual order placement (manual confirmation, fund check, timing queue). During this time, the market has changed: the signal conditions have failed, the price has crossed a reasonable range, or it has simply been forgotten. If the expired plan just "stays in the queue", it will neither be completed nor cleared, and it will also pollute subsequent statistics. Three governance methods:

- **Plan TTL**: Each plan has an expiration time, and it will be automatically invalidated and the reason will be dropped when it expires - the queue will always only contain plans that are "still valid at this moment";
- **Order chasing**: Unfilled orders will not be hung at the original price and will be automatically chased according to the preset rules (or the order will be canceled and re-quoted), turning "waiting for the transaction" into "chasing the transaction";
- **Partial transaction**: Accept the reality that transactions arrive in shards, and the processing of remaining volume (continue holding plan, downgrade price pursuit, abandonment) must be explicitly modeled, rather than implicit in the naive assumption that "orders only have two statuses: full/full/failed".

Why it matters: All upstream research efforts flow through the execution funnel. When the end-to-end funnel only has a few percentage points, the ten more points of Alpha dug up by the research end will only be a fraction at the account level; conversely, reducing the maximum blocking point from 90% leakage to 50% leakage is equivalent to doubling the end-to-end efficiency of all strategies - this is the optimization with the highest leverage in the entire system.

### Project confirmation

> **Reference project verification**
> I tested the entire funnel on the execution link: the overall transaction rate was 4.6%. The biggest sticking point was not order failure or risk control interception, but 94% of the planned items expired before they became orders. This number directly rewrites the optimization priority: the first lever is not matching details, but planning life cycle management. There are three directions for improvement: planned TTL (the plan has an expiration time, and the expiration date is automatically cleared instead of hanging in the queue), order chasing (unfilled orders are automatically chased for price), and partial transactions (explicit processing of remaining amounts). 94% is also a mirror - it shows that more than 90% of the output of upstream research is missed before entering the transaction process. At this time, it is better to talk about "improving signal quality" than to fix the leaks first.

### Functional verification

**What to verify**: Look at the execution funnel along the plan → commission → transaction, and calculate the transaction rate

**Entrance**: Trading → Simulated Trading → Day Plan/Order/Signal and Transaction; Trading → Transaction Flow

**How ​​to do it**:

1. Open the day's plan and write down the planned buy/sell quantity.
2. Go to the order form to see the status of creation, sending to the broker, transaction, and rejection, and write down the reasons for rejection.
3. Go to the signal and transaction/transaction flow to check the transaction price and quantity, and calculate the transaction rate and missed order rate.

**What to look for**: Number of plans, number of orders, number of transactions, reasons for rejection, transaction spread; low transaction rate is not necessarily a bad thing.

**Boundary**: The funnel is the account of the execution layer, not all the strategies are good or bad; first distinguish between "no signal" and "no deal with signal".

### References

- [vnpy open source framework](https://github.com/vnpy/vnpy) — Order state machine implementation of event-driven trading system, reference code for order chasing and partial transactions.
- "Algorithmic Trading: Winning Strategies and Their Rationale" (Ernest Chan, 2013) - a practical chapter on the connection between backtesting and real execution.
- "Trading and Exchanges" (Larry Harris, 2003) - the authoritative textbook on market microstructure and order execution mechanisms (also the main reference for m9).

### Self-test

1. What are the general levels of an execution funnel? What is the first principle of optimization?
2. Why are expired plan items an underestimated blocking point? What are the three governance methods?
3. Why do partial deals have to be modeled explicitly?
4. When the end-to-end closing rate is 4.6%, why fix the funnel first instead of improving signal quality first?

<details><summary>View answer</summary>

1. Signal → Plan → Order → Transaction (including orders in the middle); the first principle is to allocate optimization energy according to the proportion of leakage at each level, and fix the biggest blocking points first.
2. Because it happens silently: the expired plan does not report an error, it just stays in the queue and pollutes statistics; the three methods are explicit processing of plan TTL, follow-up orders, and partial transactions.
3. Because transactions arrive in slices, the direction of the remaining amount (continue to hold, downgrade to pursue price, give up) will be implicit in the wrong assumption of "all success/nothing" if not explicitly modeled.
4. Because 94% of the plan entries have expired, which means that more than 90% of the research output cannot enter the transaction stage, the first leakage correction is equally effective for all strategies, and the leverage is much higher than that of a single signal.
</details>

5. **Variation Migration**: Replace "the biggest blocking point is plan expiration (94% leakage)" with "the biggest blocking point is at the order failure level" - how to change your optimization list?
<details><summary>View answer</summary>
Judgment basis: The first principle of optimization remains unchanged - allocate energy according to the proportion of leaks at each level, fix the biggest blocking points first, but only the content of the first lever has changed: from planning life cycle management (TTL, follow-up orders, partial transactions) to the order submission link itself (order channel, price band, re-quote logic); the order of funnel measurement first and action last remains unchanged. The most common mistake: Even if the blocking point is changed, the optimization list from the previous round is still used, and the engineering energy is spent on the level with the smallest leakage proportion. Recommended training: m6.4.
</details>

## 6.5 Three gates of wind control system

### learning objectives

- Master the three-gate structure of pre-inspection/circuit break/post-audit
- Understanding the anchoring baseline problem of fuses: restarting cannot reset the memory of risk control
- Understand the value of shadow profit and loss: Calibrating risk control occurs during periods when there is no real money
- Design the minimum implementation of three gates for your own system

### text

**Let’s talk about people first.** Risk control is not a wall, but three gates: preventing bad orders from occurring beforehand, stopping losses during the process when losses are reached, and leaving evidence in post-event audits. This chapter explains what each of the three gates does, and why "being rejected" is better than "being dragged away."

Take the three gates apart and take a look at each one:

**Pre-inspection**: Certainty check before the order is generated and issued - the upper limit of single ticket weight, the upper limit of total position, blacklisted targets, available funds, and the upper and lower limit price bands. The characteristics are pure rules, zero model, and microsecond level. Any single order will not exist. This is a natural extension of the 5.4 position gate.

**Circuit Break**: Continuous monitoring during the position holding period - daily loss circuit breaker (all strategies will stop opening new positions when the day's loss reaches the threshold), number of consecutive losses circuit breaker, and abnormal volatility circuit breaker. The fuse is a stateful machine: its judgment basis (such as "how much has been lost that day") must be maintained across restarts.

**Post-event audit**: Reconciliation and review after closing - transaction returns and position verification, profit and loss attribution, abnormal transaction scanning. Auditing does not prevent anything, but it is the calibration source of the first two gates: whether the thresholds of the gates are set correctly and whether there are too many false positives are only answered by audit data.

The most easily damaged of the three gates is the**anchoring reference** that is blown during the incident. To answer "We have lost X% today" for daily loss circuit breaker, we must have "today's starting net value". If this anchor point is recalculated from the current state every time the process is restarted, then the restart itself will "cure" the losses that have occurred - large losses trigger circuit breakers, restart services, baseline resets, circuit breakers are lifted, and risk control is bypassed by its own restart mechanism. The correct approach is to persist the day's anchor point: no matter how many times it is restarted on the same day, the baseline remains unchanged. To summarize in one sentence:**Risk control status is a state machine in the transaction day dimension, not a variable in the process dimension**.

Why it matters: There are two failure modes of risk control systems - false negatives (failure to melt when it should) and false positives (failure to melt when not supposed). Money is lost due to omissions, and trust is lost due to false positives: Risk controls with many false positives will be turned off by the holder personally, which means there is no risk control. Therefore, the acceptance criteria for risk control projects are not only "can be stopped", but also "the false alarm rate can be measured and converged". Shadow profit and loss is the test bed for false alarm rates.

### Project confirmation

> **Reference project verification**
> The daily loss circuit breaker of RMS had continued to falsely report, and the root cause was found to be very simple: every time it was restarted, the anchor would be reset to `daily_start_nav`, so the memory of "how much has been lost today" was restarted and cleared, and the circuit breaker baseline drifted. The method of repair is to make the anchor point of the day permanent, so that the baseline will remain unchanged no matter how many times you restart it on the same day. This incident turned the above sentence "Risk control status is a state machine in the trading day dimension" into a hard rule in the project. Another implementation in the same period is shadow profit and loss: the signal first uses the shadow ledger to calculate the profit and loss, and then compares it with the real offer before increasing the volume - it allows the calibration of the risk control threshold to occur during a period when there is no real money, and the false alarm rate can be measured during the shadow period, instead of using real offer funds as a test bed.

<figure><svg viewBox="0 0 640 320" width="100%" style="max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg">
  <text x="117" y="52" font-size="12" text-anchor="middle" fill="var(--fg2)">订单发出前</text>
  <text x="332" y="52" font-size="12" text-anchor="middle" fill="var(--fg2)">持仓期间</text>
  <text x="535" y="52" font-size="12" text-anchor="middle" fill="var(--fg2)">收盘后</text>
  <rect x="30" y="64" width="175" height="76" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="44" y="94" font-size="14" font-weight="bold" fill="var(--fg)">① 事前预检查</text>
  <text x="44" y="116" font-size="12" fill="var(--fg2)">纯规则·零模型·微秒级</text>
  <rect x="245" y="64" width="175" height="76" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="259" y="94" font-size="14" font-weight="bold" fill="var(--fg)">② 事中熔断</text>
  <text x="259" y="116" font-size="12" fill="var(--fg2)">持仓期连续监测·有状态</text>
  <rect x="460" y="64" width="150" height="76" rx="8" fill="var(--bg2)" stroke="var(--border)" stroke-width="1.5"/>
  <text x="472" y="94" font-size="14" font-weight="bold" fill="var(--fg)">③ 事后审计</text>
  <text x="472" y="116" font-size="12" fill="var(--fg2)">对账·扫描·阈值标定</text>
  <line x1="205" y1="102" x2="237" y2="102" stroke="var(--border)" stroke-width="2"/>
  <polygon points="245,102 237,98 237,106" fill="var(--border)"/>
  <line x1="420" y1="102" x2="452" y2="102" stroke="var(--border)" stroke-width="2"/>
  <polygon points="460,102 452,98 452,106" fill="var(--border)"/>
  <line x1="117" y1="140" x2="117" y2="164" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <line x1="332" y1="140" x2="332" y2="164" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <line x1="535" y1="140" x2="535" y2="164" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <rect x="30" y="164" width="175" height="56" rx="8" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="44" y="186" font-size="12" font-weight="bold" fill="var(--fg)">仓位闸门前置（引 5.4）</text>
  <text x="44" y="206" font-size="12" fill="var(--fg2)">超限订单根本不生成</text>
  <rect x="240" y="164" width="185" height="76" rx="8" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="259" y="186" font-size="12" font-weight="bold" fill="var(--fg)">熔断重锚事故</text>
  <text x="259" y="206" font-size="12" fill="var(--fg2)">重启重锚 daily_start_nav</text>
  <text x="259" y="226" font-size="12" fill="var(--fg2)">当日锚点必须持久化</text>
  <rect x="460" y="164" width="150" height="76" rx="8" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="472" y="186" font-size="12" font-weight="bold" fill="var(--fg)">影子盈亏</text>
  <text x="472" y="206" font-size="12" fill="var(--fg2)">阈值校准在影子期完成</text>
  <text x="472" y="226" font-size="12" fill="var(--fg2)">不用实盘当测试床</text>
  <path d="M535 240 V286 H22 V110" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="5 4"/>
  <polygon points="30,110 22,106 22,114" fill="var(--border)"/>
  <text x="300" y="304" font-size="12" text-anchor="middle" fill="var(--fg2)">审计反哺前两道闸：标定阈值，误报率可测、可收敛</text>
</svg><figcaption>图 6.5-1 风控三道闸横向流程：事前预检查（订单发出前，纯规则）→ 事中熔断（当日锚点持久化，防重启重锚漂移）→ 事后审计（影子盈亏校准阈值）；审计数据反哺前两道闸</figcaption></figure>

### Functional verification

**What to verify**: Look at what is blocked by the three wind control gates.

**Entrance**: Trading → Risk Control Center → Dashboard/Configuration Log; Simulated Trading → Order; Settings → Configuration Center

**How ​​to do it**:

1. Open the risk control center and look at the records of pre-inspection, circuit breaker during the event, and post-event audit.
2. Go to the order list to see the blocked orders and the reasons.
3. Go back to the configuration center to confirm the rule threshold; risk control without threshold is just a slogan.

**What to look at**: pre-check results, circuit breaker status, interception reasons, audit logs, threshold configuration; all three gates are indispensable.

**Boundary**: Risk control is not about predicting the market, it is about limiting the consequences of mistakes; don’t close the entire gate just because of one wrong block.

### References

- "Inside the Black Box" (Rishi Narang, 2009) - an industrial description of the three gates of organizational risk control.
- "Trading Risk" (Kenneth Grant, 2004) - The practice of risk budgeting and circuit breaker threshold setting at the portfolio level.
- "Release It!" (Michael Nygard, 2007) - The original classic of circuit breaker and stability mode, the fuse gate has the same origin as the "test bed first" operation and maintenance methodology.

### Self-test

1. What are the three gates? What are the characteristics of each?
2. What is the root cause pattern of daily loss circuit breaker false alarms? What is the universal lesson in one sentence?
3. What are the two failure modes of risk control systems? What kind of loss of trust?
4. What is the role of shadow profit and loss in risk control projects?

<details><summary>View answer</summary>

1. Pre-inspection (pure rules, pre-order, microsecond level), circuit breaker during the event (continuous monitoring during position holding, stateful), post-event audit (closing reconciliation review, calibrating thresholds for the first two gates).
2. Each restart re-anchors the starting net value of the day, and restarts to "cure" the losses and benchmark drift that have occurred; general lesson: the risk control state is a state machine in the trading day dimension, not a variable in the process dimension, and the anchor point must be persistent.
3. False negatives (loss of money) and false positives (loss of trust); risk controls with many false positives will be turned off by hand, which means there is no risk control.
4. Test bed for false alarm rate and threshold calibration: The signal first goes through the shadow ledger, and the risk control rules are calibrated during the shadow period before the volume is released. There is no need for real funds to be used as a test bed.
</details>

5. **Variation Migration**: Apply the conclusion of "the day's anchor point must be persistent" to the "counter of the number of consecutive losses fuse" - should it be cleared to zero after restarting?
<details><summary>View answer</summary>
Judgment basis: It should not be cleared - the same iron law: the risk control state is a state machine in the trading day dimension, not a variable in the process dimension; the counter must be persistent like the daily anchor point, and the count will not change no matter how many times it is restarted on the same day, otherwise restarting will also "cure" the continuous loss that has occurred and bypass the circuit breaker. The most common mistake: thinking that only the amount anchor needs to be persisted, placing the transaction counter in the memory, and counting consecutive losses from zero after restarting. Recommended training: m6.5.
</details>

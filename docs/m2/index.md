# 模块 2｜因子研究：从想法到可检验的 Alpha

> 从 CAPM 到因子动物园、IC 与分层检验、标准研究流程，以及一个真实工程事故。

---

LLMS 索引： [llms.txt](/data-analysis-notes/llms.txt)

---

> **读前背景（零基础）**：这一章会用到“收益、基准、β、alpha”。如果还不熟，先读 [零基础起步](/data-analysis-notes/docs/zero/) 的 04、07、08 节。本章先回答一个问题：**为什么同一只股票，有人只赚市场的钱，有人能赚市场之外的钱？**

因子研究是量化研究的核心手艺。本模块给出谱系（2.1）、检验指标（2.2）、标准流程（2.3）与一个真实工程事故（2.4），并把它与参考项目里的 playbook 管道对齐。

## 2.1 因子模型谱系：从 CAPM 到因子动物园

### 学习目标

- 先用自己的话解释 CAPM：它想解决什么问题、β 和 α 各是什么、为什么它不够用
- 画出 CAPM → FF3 → Carhart → FF5 的演化主线，知道每一步新增了什么
- 理解"因子动物园"（316+ 个发表因子）与多重检验的关系（承接 m1.4）
- 建立"α 因子 = 风格因子解释不掉的残差"的定义
- 学会用回归框架判断自己的候选是否只是风格暴露

### 正文

**先讲人话。** 你买的一只股票涨了 20%，这是市场整体在涨，还是它真的比市场多涨了一块？资本资产定价模型（CAPM）就是第一把用来分开这两件事的尺子：它先算“承担市场风险本来该拿多少”，多出来的部分，才可能是本事。

> **先讲背景（CAPM 到底在说什么）：** 如果“市场组合”“风险溢价”“β”这些词还很陌生，先回 [开始之前｜术语与背景](/data-analysis-notes/docs/m00/#术语与背景) 看一页人话版；下面再把 CAPM 放回它诞生的年代。

**CAPM 是 Capital Asset Pricing Model 的缩写，中文叫资本资产定价模型。** 在它出现之前，大家嘴上都说“高风险高收益”，但没人说得清：到底哪种风险该被补偿、补偿多少。CAPM 是 1960 年代 Sharpe、Lintner、Mossin 等人给出的第一个可计算的答案。

它先做了一个思想实验：**假设市场上所有人都拿同一个“市场组合”——也就是所有股票按市值比例凑成的一个大组合——那么某只股票比市场更敏感，它应该多给你多少预期收益？**

CAPM 的答案只有一句话：**你只能为“分散不掉的市场风险”拿到补偿；能靠多买几只股票分散掉的个股风险，市场不付钱。**

这句话拆成公式就是：

`r_i − r_f = α + β·(r_m − r_f) + ε`

- `r_i`：股票 i 的收益；`r_f`：无风险利率；
- `r_m`：市场组合的收益，实践里常用沪深 300、中证 500 这类宽基指数代替；
- `r_m − r_f`：市场风险溢价——承担市场风险，市场额外给你的补偿；
- `β`：股票对市场的敏感度。`β = 1.2` 表示市场每多涨 1%，它预期多涨 1.2%；市场跌 1%，它也预期多跌 1.2%。β 不是“总风险”，只是“跟市场一起动的程度”；
- `α`：市场解释不掉的平均收益。正 α 是“超出市场风险补偿的部分”；负 α 是“承担了市场风险，却连市场补偿都没拿到”；
- `ε`：残差，具体某一天里连 α 都解释不了的随机波动。

严格说，CAPM 描述的是**预期收益**之间的均衡关系，不是每一天的实际收益；实盘里只能用历史收益去回归估计 α 和 β，所以估计值本身带误差。

**一个能手算的例子。** 无风险利率 2%，市场预期收益 10%，某股票 β = 1.2。CAPM 说它应该给你 `2% + 1.2 × (10% − 2%) = 11.6%`。如果它长期实际年化 14%，多出来的 `2.4%` 就是 α 的候选；如果只有 9%，就是负 α。注意“候选”两个字：α 还要看样本长度、t 值、是不是小市值/价值风格在起作用，不能只看这个差额。

**CAPM 的假设。** 所有人信息一样、预期一样；只看预期收益和波动；可以按无风险利率无限借钱；没有税和交易成本；市场组合包含所有资产。这些假设在现实里都不成立，所以 CAPM 不是真理，只是一把基准尺。

**它为什么不够用。** 实证很快发现：小市值股票长期跑赢大市值，低估值股票长期跑赢高估值，CAPM 一个 β 解释不了。这不是说 CAPM 错了，而是说“只用市场一把尺”不够。后面的多因子模型，就是往这把尺旁边再加几把尺。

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
<figcaption>图 2.1-1 策略收益分解：先扣无风险利率，再扣市场 β，再扣风格，剩下的才轮到 α</figcaption>
</figure>

#### 从 CAPM 到多因子：每一步在补什么

因子模型回答一个问题：**同一时间点上，不同股票的收益差异，能被哪些系统性变量解释？** 演化主线不是“模型越复杂越高级”，而是每发现一个 CAPM 解释不了的稳定模式，就补一个因子。

- **CAPM（1960s）**：只有市场因子。它说收益差异只来自对市场波动的敏感度 β。模型是 `r_i − r_f = α + β·(r_m − r_f) + ε`。四个收益必须同频率、同单位。
- **Fama-French 三因子（1992/1993，JFE）**：CAPM 解释不了小市值和价值股，于是加入两个因子。**SMB**（Small Minus Big，小减大）是“买小市值、卖大市值”的组合收益；**HML**（High Minus Low，高减低）是“买高账面市值比、卖低账面市值比”的组合收益。账面市值比 = 净资产 ÷ 市值，高的一般叫价值股，低的一般叫成长股。
- **Carhart 四因子（1997）**：再加入动量 **UMD**（Up Minus Down，赢家减输家），买过去 3–12 个月涨得好的、卖涨得差的。理论基础是 Jegadeesh-Titman 1993 的收益延续现象。
- **Fama-French 五因子（2015）**：在 FF3 上再加盈利 **RMW**（Robust Minus Weak，高盈利减低盈利）与投资 **CMA**（Conservative Minus Aggressive，低投资扩张减高投资扩张）。
- **因子动物园**：Harvey-Liu-Zhu（2016）盘点出 **316 个**发表因子——规模、价值、动量、波动率、流动性、分析师、宏观敏感度……这个数字本身就是多重检验的警钟（m1.4）：学术上“显著”的因子，很多只是从同一个数据里反复试出来的幸存者。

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
<figcaption>图 2.1-2 因子模型演化：CAPM → FF3 → Carhart → FF5；不是模型越复杂越好，而是每把尺都要有实证和经济学解释</figcaption>
</figure>

白话直觉：风格因子是市场的“公共解释变量”，像一张共享说明书。任何策略的收益都可以拆成“风格暴露 × 风格收益 + 残差”，**残差里显著为正的部分，才叫 α**。个人挖因子挖的不是再造一个 SMB，而是找风格解释不掉的残差来源：A 股特有制度（m9）、龙虎榜行为、公告节奏、资金结构等。

回归框架是判定工具：

```
r_strategy − r_f = α + β_1·MKT + β_2·SMB + β_3·HML + β_4·UMD + ε
```

这是一条多元回归：左边是策略超过无风险利率的超额收益；`MKT`、`SMB`、`HML`、`UMD` 分别是市场、规模（小减大）、价值（高账面市值比减低）、动量（赢家减输家）四个风格因子的收益；`β_1…β_4` 是策略对每个风格的暴露，`α` 是四个风格都解释不掉的平均收益，`ε` 是残差。举例：`β_2 = 0.8` 表示策略在小市值风格上暴露很重，小盘跑赢的年份它会被抬着走、小盘跑输的年份它会被拖着走；此时即使 `α` 为正，也要先扣掉这份风格收益再谈"本事"。

判定纪律：**α 的 t≥2（自研候选建议 t≥3，承接 m1.4）且经济上讲得通**，才值得进入标准八步流程（2.3）。t 不够、或 α 全被风格项吃掉，说明你挖到的只是风格换了个马甲。

### 项目印证

> **参考项目印证**
> 参考项目研究线（`src/backend/app/services/rs/playbook/`）的闸门设计天然带正交化思想：候选打法过自身检验之外，还必须回答"你比已有因子体系多解释了什么"。0/262 那场战役（m1.4）的复盘结论之一就是换假设来源——把基本面、市值、股息字段纳入搜索空间，本质上是在扩充"风格解释不掉的残差"的候选来源，而不是在旧字段上换个名字再挖一遍（相关架构决策见 ADR-044、ADR-046）。

### 功能验证

**验证什么**：把一个因子放到因子谱系里，看它解释的是哪一类收益

**入口**：投研 → 因子工作台 → 因子字典 / 因子竞技场；选股 → 因子选股

**怎么做**：

1. 在因子字典里打开一个因子，看它的定义、分类和方向。
2. 到因子竞技场做同台对比，看它和经典因子/其他因子的相关性。
3. 打开因子选股，看当前选股结果里哪些因子在起作用，判断是 α 还是风格暴露。

**看什么**：因子定义、分类、相关性、选股结果的因子暴露；不要只看单因子 IC。

**边界**：因子模型是投影不是因果；页面能告诉你「像什么」，不能告诉你「为什么」。

### 参考资料

- Fama & French, "The Cross-Section of Expected Stock Returns", Journal of Finance, 1992 — 尺寸与账面市值比的横截面证据
- Fama & French, "Common Risk Factors in the Returns on Stocks and Bonds", Journal of Financial Economics, 1993 — 三因子构造原文
- Jegadeesh & Titman, "Returns to Buying Winners and Selling Losers: Implications for Market Efficiency", Journal of Finance, 1993 — 动量效应原始论文
- Harvey, Liu & Zhu, Review of Financial Studies, 2016 — 316 因子与因子动物园
- [microsoft/qlib](https://github.com/microsoft/qlib) — 微软开源的量化研究框架，因子计算与模型流水线可对照学习

### 自测

1. 用自己的话说：CAPM 的 β 和 α 分别是什么？为什么 β 高不等于“策略一定赚得多”？
<details><summary>查看答案</summary>
β 是资产对市场波动的敏感度，只描述“跟市场一起动的程度”，不描述总风险，也不保证收益；α 是扣掉市场风险补偿后剩下的平均超额收益。β 高只意味着市场涨跌时它放大得更厉害，市场跌的时候同样放大亏损；只有 α 显著为正，才说明有超出市场补偿的部分。
</details>

2. CAPM 到 FF5 各新增了什么因子？
<details><summary>查看答案</summary>
CAPM 只有市场因子；FF3 加规模 SMB 与价值 HML；Carhart 加动量 UMD；FF5 加盈利 RMW 与投资 CMA。
</details>

3. "α 因子"的严格定义是什么？
<details><summary>查看答案</summary>
对既有风格因子回归后，截距 α 显著为正（自研候选建议 t≥3）且经济逻辑说得通的残差来源；只被风格暴露解释的收益不是 α。
</details>

4. 因子动物园（316+ 因子）对个人研究者意味着什么？
<details><summary>查看答案</summary>
两个含义：一是大量"已被发现"的因子代表已知的风格暴露，个人候选要先与之正交；二是 316 这个数字本身是多重检验的幸存者规模（m1.4），提醒你自己的门槛要更高。
</details>

5. **变式迁移**：把"α 是否显著"的判断换成——回归显示 α 的 t 值过了线，但 SMB 的 β 很大。你该怎么判断这算不算 α 因子？
<details><summary>查看答案</summary>
判断依据：回归框架 `r_strategy − r_f = α + β_1·MKT + β_2·SMB + … + ε` 下，α 是风格因子解释不掉的残差；β_smb 大说明收益大头来自小市值风格暴露——判定纪律要求"t≥2（自研候选 t≥3）且经济上讲得通"，只有风格暴露的不是 α。最常见失误：只盯 α 的显著性，不检查各 β 的风格构成与经济逻辑。建议回练：m2.1。
</details>

## 2.2 因子分类与检验指标：IC、分层、换手

### 学习目标

- 掌握因子检验的第一指标：IC 及其序列指标 ICIR
- 会做分层回测，用"分位单调性"判断因子质量
- 理解换手率与容量如何吃掉纸面 Alpha
- 会把 IC 序列与 m1.3 的 t 检验串起来

### 正文

**先讲人话。** 你听到“小市值因子”“因子打分和未来涨跌的吻合度只有 0.05”，这些数字到底在说什么？这一章把因子检验拆成三件事：预测准不准、这种准稳不稳定、扣掉交易成本之后还赚不赚。

因子按信息来源分族，常见族谱：价值（估值倒数）、成长（营收/利润增速）、质量（净资产收益率 ROE / 毛利率 / 负债率）、动量（过去收益延续）、反转（短期过度反应）、规模（市值）、波动率（低波异象）、流动性（换手/成交额）、分析师与预期类。个人挖 α 因子时，先确认候选属于哪一族、与该族已有因子的相关性多大。

**IC（信息系数）**，单期检验的第一指标：

```
IC = corr(rank(f_t), r_{t+K})
```

即第 t 期因子值的横截面排名与未来 K 期收益排名的相关系数。`f_t` 是 t 日每只股票的因子值，`r_{t+K}` 是它未来 K 日的收益，`rank()` 是当天横截面内从低到高的排名，`corr()` 是相关系数。用排名（Spearman 秩相关）是为了对异常值稳健——A 股极端收益日频发，原始值相关容易被单点拉偏。IC>0 表示因子值高的股票后续涨得多；IC=0.03 表示"排名相关约 3%"，方向对但很弱，日频里已算可用（经验标尺见下）。单期 IC 噪声大，要看序列：

```
ICIR = mean(IC) / std(IC)
```

`mean(IC)` 是 IC 序列的平均值，`std(IC)` 是 IC 序列的波动；ICIR 衡量"平均预测力是预测力波动的几倍"，越大越稳。连回 m1.3 的 t 检验：**t ≈ ICIR × √N**（N 为 IC 样本期数）。例如 ICIR=0.05、月度 IC 五年 60 期，t≈0.39——不显著；ICIR=0.1、日度 IC 一年 244 期，t≈1.56——仍不够。这条换算让你能直接估计"要攒多少数据才能确认因子"。

**分层回测**是第二支柱：每期按因子值把股票分成 5 或 10 组，分别构建等权组合看收益。好因子的标志是**分位单调**：Q1 > Q2 > … > Q10（或反向），且跨期稳定。只有两端显著、中间乱跳的因子，多半被极端值或小样本驱动，稳健性存疑。

第三支柱是**换手率与容量**。IC 高不等于赚钱：

- 换手率：因子信号变化快 → 组合频繁调仓 → 成本吃掉收益。多空组合的年换手 × 双边成本，要拿去和 IC 带来的毛收益比
- 容量：许多小市值 α 因子随规模增长失效；个人资金小是结构优势（m0），但要清楚自己吃的是"机构吃不下"的那一段

白话直觉：IC 是"预测准不准"，分层是"分组后是不是整齐"，换手是"准的代价多大"。三者全过，才轮到回测科学（m3）。

### 项目印证

> **参考项目印证**
> 参考项目的 `factor_value` 与 `factor_scores_daily` 两张表就是为 IC 与分层检验准备的每日截面落表：因子每日全市场打分入库，下游闸门（rs/playbook）据此对候选定级。0/262 的战绩（m1.4）也提醒你检验指标的层级关系：闸门最终看的是全程夏普这类"成本后口径"，而 IC / ICIR / 分层是更上游的诊断量——上游诊断好、下游口径差，多半是换手或成本在中间作祟，这正是第三支柱存在的意义。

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
<figcaption>图 2.2-1 分层单调性对比：左侧五分位收益单调递增为通过；右侧中段塌陷、两端乱跳为不通过（IC 口径见标注）</figcaption>
</figure>

### 功能验证

**验证什么**：用 IC、分层、换手三个维度判断一个因子值不值得继续

**入口**：投研 → 因子工作台 → 因子验证 / 因子回测

**怎么做**：

1. 在因子验证里看 IC、ICIR、分层单调性和换手。
2. 切到因子回测，看净值、年化、最大回撤和夏普。
3. 把「准不准（IC）」「整不整齐（分层）」「贵不贵（换手）」三件事分开记录，不要用一个 IC 下结论。

**看什么**：IC/ICIR、分层价差、换手、成本后净值；高 IC 但高换手，可能被成本吃光。

**边界**：因子验证和因子回测是两个页签，不要只看其中一个；样本池和调仓周期要记下来。

### 参考资料

- [quantopian/alphalens](https://github.com/quantopian/alphalens) — 因子检验标准工具：IC、分层、换手一站式分析
- 《Quantitative Trading》(Ernest Chan) — 因子 IC 检验的个人实践章节

### 自测

1. IC 的定义？为什么用 rank 而不用原始值？
<details><summary>查看答案</summary>
IC = corr(rank(f_t), r_{t+K})，因子排名与未来 K 期收益排名的相关系数；秩相关对异常值稳健，A 股极端收益日频发，原始值相关易被单点拉偏。
</details>

2. ICIR 与 t 统计量的换算关系？
<details><summary>查看答案</summary>
t ≈ ICIR × √N，N 为 IC 序列期数。先由 IC 序列均值除以标准差得 ICIR，再按样本量放大为 t 值。
</details>

3. 分层回测里"好因子"长什么样？
<details><summary>查看答案</summary>
各分位组合收益随因子分位单调排列（递增或递减），且单调性跨期稳定，而非只有两端显著、中间乱跳。
</details>

4. 为什么 IC 高的因子可能不赚钱？
<details><summary>查看答案</summary>
信号更新太快导致高换手，成本吃掉毛收益；或有效区间集中在小市值等容量受限的角落，机构规模下失效。
</details>

5. **变式迁移**：把实验里 IC 的未来 5 日窗口换成 K=1（次日）或 K=20（约月度），IC、ICIR 与 t 该怎么重新判断因子稳不稳定？
<details><summary>查看答案</summary>
判断依据：`IC = corr(rank(f_t), r_{t+K})` 随持有期 K 变化，换 K 后 IC 序列期数 N 也变——同样的 ICIR 在日度一年约 244 期与月度五年 60 期下，按 `t ≈ ICIR × √N` 算出的 t 差异巨大，必须连同 N 一起比较。最常见失误：换持有期后只比平均 IC 不算 ICIR 与 t，或拿不同 N 下的 t 直接互比。建议回练：m2.2。
</details>

## 2.3 标准八步流程：从一个想法到可上资金

### 学习目标

- 记住八步：定义 → 点在时计算 → IC 序列 → 分层单调 → 成本后检验 → 正交化 → 样本外 → 影子期
- 理解每一步各防什么坑
- 把八步与参考项目里的闸门与影子机制对应起来

### 正文

**先讲人话。** 一个想法从脑子里的灵感到能上资金，中间不能靠“我感觉行”。这一章给你一张八步检查表，每一步都在防一种死法：定义错、时点错、方向错、成本漏、样本外失效。

八步流程是因子研究的标准作业程序，每一步有明确防的目标：

| 步骤 | 做什么 | 防什么 |
|---|---|---|
| 1 定义 | 写下假设、经济逻辑、**因子方向声明**（正向 = 值大收益高？） | 想法模糊、方向事后选 |
| 2 点在时计算 | 只用当时可得的数据算因子值（point-in-time） | 前视偏差（m3 详述） |
| 3 IC 序列 | 算 IC 时间序列，t≥2；自研候选按 m1.4 提到 t≥3 | 单期噪声、多重检验 |
| 4 分层单调 | 分位组合收益单调性检查 | 两端驱动、不稳健 |
| 5 成本后检验 | 扣双边成本、滑点后再看收益 | 纸面 Alpha（m3 详述） |
| 6 正交化 | 对已有风格因子回归，残差显著才算新 α | 风格马甲（2.1） |
| 7 样本外 | 留出从未参与调参的时段复验 | 过拟合 |
| 8 影子期 | 不上真金，先在模拟盘跟踪一段 | 最后的样本外确认 |

几条展开：

**方向声明放第一步**不是形式主义——2.4 会给你看一次真实事故。方向必须作为元数据与因子值一起存，任何下游不得靠猜。

**点在时**是回测可信的前提：算 2024-06-01 的因子值时，只许用 2024-06-01 当天及以前可得的数据。财报数据尤其危险：报表公布日不等于报告期，在公布日之前使用报告期数据就构成前视。

**影子期**是个人最容易跳过、也最不该跳过的一步：策略在模拟盘跑一到三个月，期间不调参。它是真正的样本外——不是"历史里的另一段"，而是"未来"。影子期表现与回测的偏离度，是你策略真实质量的首次实测。

白话直觉：八步是一个漏斗，每一步过滤掉一类错误。想法进来 100 个，走到影子期剩不到 10 个是正常比例——playbook 的 0/262 是执行得更严的版本。

### 项目印证

> **参考项目印证**
> 参考项目研究线的闸门顺序与八步高度对应（架构决策见 ADR-044、ADR-046，实现在 `src/backend/app/services/rs/playbook/`）：候选打法必须携带声明方向与假设描述进入引擎，闸门依次过显著性、分层、成本后收益，过线者进入模拟盘影子跟踪。0/262 的案例里，大多数候选死在前四步——这不是流程太严，而是想法在定义阶段就没想清楚经济逻辑。项目当前的改进方向恰好印证八步的反面价值：扩充第 1 步的假设来源（基本面、市值、股息字段已进搜索空间），而不是放宽第 3-5 步的门槛。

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
<figcaption>图 2.3-1 因子研究八步流程：定义→点在时计算→IC 序列→分层回测→成本后检验→正交化→样本外→影子期，逐层过滤错误</figcaption>
</figure>

### 功能验证

**验证什么**：对照八步流程，看一个候选因子从想法走到转正还缺哪几步

**入口**：投研 → 研究台 → 研究台账 / 实验；投研 → 因子工作台 → 候选因子

**怎么做**：

1. 在研究台账里找一个课题，看看它现在处于哪一步、裁决是什么。
2. 打开候选因子，观察从创建、验证到转正的状态变化。
3. 对照正文八步流程，把缺失的步骤标出来；缺的那一步往往就是最致命的。

**看什么**：课题状态、裁决、候选因子的验证记录；没有「一键八步」按钮。

**边界**：流程是纪律，不是页面向导；页面只记录状态，不能替你决定要不要继续。

### 参考资料

- 《Advances in Financial Machine Learning》(López de Prado) — 研究流程与样本外纪律的工程化表述
- 项目内：`src/backend/app/services/rs/playbook/` 与 ADR-044、ADR-046（研究闸门与流程的架构决策）

### 自测

1. 八步流程依次是什么？
<details><summary>查看答案</summary>
定义（含方向声明）→ 点在时计算 → IC 序列（t≥2，自研 t≥3）→ 分层单调 → 成本后检验 → 正交化 → 样本外 → 影子期。
</details>

2. 点在时原则防什么？举一个财报数据的具体例子。
<details><summary>查看答案</summary>
防前视偏差。例：2024 年报的报告期是 2024-12-31，但公布日在 2025 年——在公布日之前的任何回测时点使用年报数据都是前视。
</details>

3. 影子期与"历史样本外"的区别？
<details><summary>查看答案</summary>
历史样本外仍是已发生的数据，可能已被你在探索中隐性接触过；影子期是面向未来的模拟盘跟踪，且期间不许调参，是对策略的首次真实验证。
</details>

4. 为什么成本后检验排在正交化之前？
<details><summary>查看答案</summary>
若扣完成本收益归零，风格暴露分析已无意义——先确认有净收益值得解释，再解释其来源；顺序反了会把分析浪费在纸面策略上。
</details>

5. **变式迁移**：把"历史切成前后两半"的样本外演练换成——你的因子只在近 5 年的数据上调过参，样本外该怎么设计？
<details><summary>查看答案</summary>
判断依据：第 7 步的本质是留出从未参与调参的时段复验——若调参只用近 5 年数据，更早的时段就是干净样本，可在其上复验；最终确认仍靠第 8 步影子期（面向未来的模拟盘跟踪，期间不调参）。最常见失误：把探索中被隐性接触过的数据当样本外，或跳过影子期直接上资金。建议回练：m2.3。
</details>

## 2.4 方向坑：一行缺失的元数据如何把因子反着用

### 学习目标

- 理解"因子方向"为什么必须是一等公民元数据
- 通过修复 commit `4dd8ab41` 的方向事故建立工程直觉
- 掌握方向声明在存储、传递、展示三处的一致性检查方法

### 正文

**先讲人话。** 同一个“波动率”字段，正着用是“波动高、收益低”，反着用就变成“波动高、收益高”——结论完全相反。这一章讲一个最廉价、也最致命的工程坑：因子的方向没有写清楚。

先看方向的定义：动量因子值高 → 收益高（正向）；波动率因子值高 → 收益低（负向）。同一原始字段（如 20 日波动率）既可以直接用（负向），也可以取负后当正向因子。方向错了，一切都反：负向因子被当正向用，排序取 Top 的地方恰好取到最差的股票，**IC 越显著，亏损越稳定**。

最危险的形态不是"方向记错"（容易发现），而是"方向未声明"（下游只能猜）。内存里传一行 dict，字段里没有 direction 键，下游默认按正向处理——负向候选整体写反。这类 bug 的可怕之处：它不是偶发错误，是**系统性翻转**。回测里表现为"所有负向因子都稳定亏损"，很容易被误诊为"负向因子无效"，进而得出错误的研究结论。

工程对策三条：

1. **方向是一等公民元数据**：与因子名、日期同级显式存储（因子表或候选行里携带 direction 字段），不许从"哪里被调用"推断
2. **入口声明、出口校验**：候选进入引擎时必须显式带方向；引擎算完 IC 后校验符号与声明一致，不一致直接报错，不静默继续
3. **正负号只在一处决定**：取负 / 取倒数的规范化动作只允许发生在因子入库一处，下游只消费统一方向

这本质上是 m6 会展开的"数据管道与幂等"思想在研究域的投影：元数据缺失不是小 bug，是会让整条研究链路产出相反结论的缺陷。

### 项目印证

> **参考项目印证**
> 研究员晋级链路曾出过一次真实方向事故：内存候选行缺"声明方向"字段，负向候选整体写反——方向信息在传递链路中丢失，下游按默认正向处理，IC 与排序全部翻转。修复 commit 是 `4dd8ab41`，此后项目把"方向声明必填 + 符号校验"固化进候选进入引擎的必检项。这次事故的教学价值在于：研究系统的 bug 未必表现为崩溃，也可以表现为"安静地产出相反的结论"——而相反的结论会被下游当真。工程上，元数据完整性检查和数值对错同样重要。

### 功能验证

**验证什么**：检查因子的方向字段，避免把有效因子反着用

**入口**：投研 → 因子工作台 → 因子字典；因子验证

**怎么做**：

1. 打开因子字典，找到 `direction` 等语义字段，确认它是否存在、是否和定义一致。
2. 到因子验证看 IC 符号和分层方向，和字段对照。
3. 如果字段缺失，先补元数据再谈验证；不要靠默认值猜方向。

**看什么**：方向字段、IC 符号、分层方向；字段缺失时页面可能仍然能跑，但结论会反。

**边界**：这是数据治理问题，不是模型问题；一行缺失的元数据足以让因子反着用。

### 参考资料

- 项目内：`src/backend/app/services/rs/playbook/`（候选结构与闸门实现）、ADR-044、ADR-046
- 《Designing Data-Intensive Applications》(Martin Kleppmann, O'Reilly) — 元数据与数据管道正确性的一般方法论

### 自测

1. 为什么"方向未声明"比"方向记错"更危险？
<details><summary>查看答案</summary>
未声明时下游只能取默认（通常正向），造成系统性整体翻转而非偶发错误；表现为"负向因子稳定亏损"的假象，容易被误诊为研究结论而非工程 bug。
</details>

2. 方向元数据的三条工程对策？
<details><summary>查看答案</summary>
与因子值同级显式存储；入口声明、出口校验符号一致；正负号规范化只发生在入库一处，下游只消费统一方向。
</details>

3. 方向事故在回测里的典型症状？
<details><summary>查看答案</summary>
所有负向候选整齐地稳定亏损、IC 显著为负却被当正向使用——IC 越显著亏得越稳，而非随机波动。
</details>

4. 这次事故对"研究系统 bug"的一般启示？
<details><summary>查看答案</summary>
bug 未必崩溃，可能安静地产出相反结论并被下游采信；元数据完整性检查与数值正确性同级重要，方向这类语义字段必须作为一等公民元数据管理。
</details>

5. **变式迁移**：把"方向未声明"换成"持有期 K 未声明"——每个调用方自己默认一个 K，你该怎么判断这类设计的问题性质与对策？
<details><summary>查看答案</summary>
判断依据：与方向事故同构——语义元数据缺失时下游靠默认值撑着，产出的是系统性偏移而非偶发错误，且偏移可能"安静地"被下游当真；对策同三条：与因子值同级显式存储、入口声明出口校验、规范化只在一处决定。最常见失误：把"能跑"当"对"，只查数值正确性不查元数据完整性。建议回练：m2.4。
</details>

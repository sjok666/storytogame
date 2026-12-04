# 流程契约

## 最小工作区

```text
game-adaptations/{project}/
├── PRODUCT_BRIEF.md
├── analysis/SOURCE_BIBLE.md
├── concepts/CONCEPT.md
├── design/GAME_DESIGN.md
├── design/ART_DIRECTION.md
├── build/BUILD_BRIEF.md
├── build/app/
├── qa/verification.json
└── _progress.md
```

按需增加 `_coverage.md`、视觉目标、资产账本和最小证据目录。所有机器状态只取 `NOT_RUN` / `FAIL` /
`PASS`；`NOT_RUN` 表示没有证据，不能满足完成声明。

小说改编上游共享以下内容契约：`sourceManifest` 声明来源与改编范围；逐批覆盖回执（已审来源 ID 必须与输入集合相等）；稳定段落锚点、事件场面索引、知识图谱实体/关系/事件 ID、人物知识边界和章节去向表。提交文本完整覆盖不能自动声明原作全书完整。原文事实、角色证词、角色猜测、分析推断和改编补充必须可区分；逐字对白与事实引文必须通过原文回查。图谱、推理模型与章节引用同一组 ID，不复制成互不一致的人物名册。推理作品在图谱后、玩法化前生成 `DEDUCTION_MODEL.md`，显式分开作者真相与玩家认知，记录竞争假设、预测、反证和揭示条件。章节按事件、玩家目标和目标运行时编排，不从字数或原作章数机械切分；章节序列必须映射到真实运行时状态，不能只留在静态策划文档中。每章可消费内容应包括可解析的场景映射、多个来源锚定的叙事单元及段落级人物/事件/物件/地点图谱 ID；章节入口、出口、已解锁章节的只读回看、当前进度恢复与旧存档迁移也属于运行时契约。回看不得隐式回滚调查状态；未解锁章节不得跳入。详见 `novel-source-ingest`、`novel-scene-extract`、`novel-deduction-model` 与 `game-chapter-design`。

生成前必须通过运行时适配门：作品核心体验与引擎支持的玩家动作、状态和反馈不匹配时，停止可玩包构建，保留分析/设计产物并列出缺失能力；禁止用固定模板填充不适配的作品。`speckled-band` 当前生成器可把同一套已实现的对话、探索、条件组合、关键行动与多结局映射为调查、恐怖生存、奇幻冒险、关系叙事或一般互动故事；题材路由不等于新增战斗、潜行、数值养成等能力，作品确需这些能力时仍必须先扩展运行时。

早期白盒候选、可执行模型、事件日志、回放与 patch 只在项目实际需要时增加。可执行模型必须被当前
候选运行时消费，或作为测试合同逐项对照实际规则；不能把整份 `GAME_DESIGN.md` 再抄成一份无人读取的
JSON/YAML。设计理由仍由 `GAME_DESIGN.md` 拥有，运行状态与动作由实现拥有，实际发生记录由事件日志拥有。

## 阶段 owner 与完成检查

概念、体验/关卡设计、美术方向分别由 `CONCEPT.md`、`GAME_DESIGN.md`、`ART_DIRECTION.md` 的 owner
负责；构建不得静默改写它们。编排器只检查：

| 检查 | 成立条件 |
|---|---|
| `scope` | brief、source bible 和三份设计交接存在；范围、原作事实、目标运行形态、`targetFinish` 与 `experienceProfile` 不冲突 |
| `playable` | `qa/verification.json` 的 `launch`、`render`、`input`、`coreLoop`、`outcome`、`restart` 均有真实运行证据 |

`_progress.md` 只记录来源、模式、当前阶段、未确认假设、回流和这两项结果。详细测试状态留在
`qa/verification.json`，不要复制到多份状态表。

早期工作区缺少 `experienceProfile` 时，`resume` 按现有 `CONCEPT.md` 补记一次并继续；不得据此重做
已批准概念。

## 证据角色

`qa/verification.json` schema v3 只写整体状态、权威命令、一次 complete run、六项游戏效果 checks
和包含 `scope` / `reason` 的 limitations。

构建准备候选与 verify 入口。QA 可诊断、修复后复跑；最终事实源原子记录当前同一次完整运行，
不拼接旧 PASS。不要求真人试玩、逐项人工批准、重复证据对象或第二份 QA 报告。

白盒试玩是设计回流，不是第七道顶层 QA 门。反馈至少记录观察位置、玩家输入、预期与实际差异、受影响
的状态/动作/知识/回响节点和 owner；修订后用可复现的初态与输入路径复查，随机性相关时固定 seed。
已有存档/日志因节点标识、变量语义、动作效果或知识权限变化而失效时，迁移或明确拒绝兼容，不能静默解释成新历史。

预算或工具耗尽只会留下 `NOT_RUN` / `FAIL`、缩小范围或延期，不会生成 PASS。

## resume 与回流

`resume` 读取 `_progress.md` 和实际产物，从最早未成立的完成检查继续。QA 发现按 owner 回流：

- product：回 `PRODUCT_BRIEF.md`；
- design/art：修订批准文档后重建受影响范围；
- build：修实现并复跑同一验证路径。

品类认不出、体验弧不存在、核心前提未上屏不是小缺陷；停止打磨并请求产品裁决。

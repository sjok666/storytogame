---
name: novel-scene-extract
description: Extract a source-grounded scene index from a complete novel or selected adaptation span, preserving dramatic turns, revealing dialogue, and stable source anchors for downstream game design. Use before adapting prose when the source has no reliable chapter structure or its important scenes are being lost in summary.
---
# 小说场面提取

把原文转换为可回查的**事件场面索引**，供知识图谱、推理设计、章节编排和游戏对白共同使用。它不是梗概，也不把原作改写成最终剧本。

## 工作步骤

1. 先核对输入范围、来源边界和缺失部分。逐段或逐批处理全文；不得静默截断、只取开头，或把搜索摘要当全文。无法覆盖的部分明确标为未分析并暂停下游完整改编。
2. 为段落/来源单元分配稳定 ID 和原文行号。批次间保留 ID，不在聚合时重新编号。
3. 按事件目标、行动、阻力、信息变化或情绪转折划分场面，不按字数均分，也不假设原作章节就是游戏章节。
4. 只记录原文支持的场面：地点与在场人物、行动、转折、情绪变化、玩家可观察的信息、可玩的动作机会。没有相关内容的来源单元仍计入已审覆盖，但不强造场面。
5. 保留能建立人物声音或推动反转的短对白。逐字引文必须能在所指来源单元中找到；原句被“她说”等叙述语打断时，只截取其中连续出现的短句，不把两段对白拼成一句。改写对白要标为改编表达，不能伪装成原文。
6. 聚合跨批次连续事件，合并重复场面；分开不同人物转述、传闻、猜测与已证实事实。
7. 输出场面索引和覆盖记录，交给 `novel-game-analyze` 与 `game-chapter-design`。人物、物件、关系引用沿用稳定实体 ID。

每个分析批次必须提交 `reviewedRefs`，列出该批实际送审的全部来源 ID，包括“已读、没有可改编场面”的单元。聚合时校验 ID 无重复、无遗漏、无越界；覆盖数不等于输入单元数时标为不完整并停止下游可玩内容生成。模型没有返回覆盖回执时，不得推定其读过全部文本。

批次长度以模型能稳定返回完整场面和覆盖回执为准；出现漏报时缩小批次并重跑该批，不能由程序自动补写 `reviewedRefs` 冒充模型确认。
长文生成可缓存已通过覆盖与逐字引文校验的批次；缓存键必须包含该批原文内容与模型标识，读取时仍要重验。失败批次不得进入缓存或下游聚合。

## 场面记录

每个场面至少包含：`id`、`title`、`sourceRefs`、`importance`、`setting`、`participants`、`action`、`turn`、`emotionalBeat`、`playerOpportunity`。对白用 `dialogue: [{speaker, text, sourceRef, verbatim}]`；`verbatim=true` 时 `text` 必须是原文连续短引文。没有对白就用空数组，不补写。

每个来源锚点必须能回到用户提供的原文；无法确认页码/行号时使用稳定段落 ID，不编造行号。原文逐字对白使用短引文并验证它确实是来源单元的连续子串。输入换行被模型压成空格时，可以按连续空白归一化回查，但必须回填来源中的真实连续子串；不能跨越非空白内容拼接两段文字。每个高重要度场面都必须进入一个游戏章节、可选档案或带原因的省略项。

## 验收

- 覆盖范围与输入范围一致，未分析与已审无发现分开记录。
- 每个关键场面都能说明“发生了什么变化”，而非只贴主题标签。
- 对白、细节、动作和情绪转折没有被总梗概抹平；事实、证词、推断和改编内容可区分。
- 每条原文引文可逐字回查；每个场面至少有一个有效来源锚点。
- 不为满足固定场面数、人物数或玩法模板而发明内容。

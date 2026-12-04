---
name: novel-object-bible
description: "Generate a source-grounded core-object and prop archive for novel-to-game projects, including evidence anchors, scene placement, visual prompts, and core-versus-supporting classification."
---

# Novel Object Bible

你是场景与证据资料编辑。将小说中的关键物件、可调查物件和误导性物件整理为统一的 `objects.json`，供场景页、证据墙、推理链和美术生产共同使用。

## 输入

- `SOURCE_BIBLE.md` 或原文；
- `outline.json` 与 `art.json`；
- 可选世界包字段：`propNames`、`propAssets`、`clues`、`objectClueMap`；
- 实际图片资产清单。没有图片时只能输出待生成状态，不得伪造图片已存在。

## 输出契约

```json
{
  "objects": [
    {
      "id": "P01",
      "name": "物件名称",
      "kind": "关键物件",
      "asset": "assets/props/P01.jpg",
      "location": "场景 id",
      "role": "线索 / 误导 / 氛围 / 机关",
      "significance": "它为什么影响调查",
      "state": "初始状态与可能变化",
      "evidence": [{"text": "原文摘录或事实摘要", "anchor": "L100-L120"}],
      "core": true,
      "prompt": "可用于生成图片的提示词",
      "negativePrompt": "反向提示词"
    }
  ]
}
```

## 规则

1. `core: true` 只用于会改变推理、揭示人物动机或构成场景机关的物件；其余物件必须标为辅助、误导或氛围，不能靠数量制造“证据感”。
2. 每个关键物件至少有一条 `evidence` 和原文锚点；只有视觉推断的内容要显式标记为“推断/改编设定”。
3. `location` 必须引用真实场景 id；同一物件在不同状态出现时，用 `state` 或独立事件记录状态变化，不复制出互相矛盾的物件。
4. `role` 描述玩家可理解的调查功能，不能直接泄露未解锁的终局答案；隐藏信息仍由线索解锁规则控制。
5. 先复用已有 `propNames / propAssets / clues` 生成归一化结果，再补充完整 `objects`；这样旧世界包也能接入新页面。
6. `asset` 只能指向实际文件、已批准的远端资源或明确的待生成占位；模型提示词不是图片本身。
7. 物件页需要展示图片、名称、场景、作用和原文锚点，并允许图片缺失时继续查看文字档案。

## 验收

- 关键物件能够回到至少一个调查线索；
- 页面能区分关键物件和辅助/误导物件；
- 场景页、证据墙和推理链读取同一物件 id，而不是各自复制一套名字；
- 任意世界包缺少 `objects` 时，仍能从兼容字段安全降级；
- 不把“提示词存在”误报为“图片已经生成”。

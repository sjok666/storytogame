# 档案资料产物契约

小说游戏化在进入页面实现前，至少应生成四类可复用资料：`cast.json`、`relations.json`、`objects.json` 和 `art.json`。它们共同组成“案卷资料层”，由页面读取；运行时的证据获得、关系揭示和结局判定仍由游戏规则负责。

## 页面映射

| 资料 | 页面 | 最小展示 |
|---|---|---|
| `cast.json` | `characters.html` | 人物列表、建模设定图、身份、动机、声音、原文依据 |
| `relations.json` | `relations.html` | 节点、关系线、关系依据、隐藏关系计数 |
| `objects.json` | `objects.html` | 物件图片、所在场景、调查作用、证据锚点 |
| `art.json` | `scenes.html` | 场景主图、热点、光照、一致性锚点 |

## 兼容策略

世界包可以直接提供 `objects`，也可以只提供旧字段 `propNames / propAssets / clues`；前端或编译器负责归一化。关系图优先读取 `relations / graphNodes`，缺失时从人物关系字段生成稳定的降级图。所有降级结果都应保留“推断/改编设定”边界，不能把缺失数据填成虚构事实。

## 资产状态

资产必须区分 `ready`、`placeholder` 和 `missing` 三种状态。`placeholder` 可以显示“设定图待生成”，但不应使用看似真实的假图冒充建模结果。图片生成完成后，只替换资产路径和状态，不改动人物或物件的事实 id。

## 通用流程

1. `novel-outline` 提取章节、冲突、证据锚点和场景；
2. `novel-characters` 生成角色 Bible 与声音/外貌设定；
3. `novel-relationship-map` 生成关系节点、关系边和可见性规则；
4. `novel-art` 生成场景、道具和视觉一致性锚点；
5. `novel-object-bible` 归一化核心物件与证据绑定；
6. `novel-script` 与 `novel-storyboard` 消费上述 id，生成章节和镜头；
7. 编译世界包并用真实浏览器验证页面、图片、线索获得和结局路径。

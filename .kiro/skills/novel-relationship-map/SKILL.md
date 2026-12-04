---
name: novel-relationship-map
description: "Generate a source-grounded, game-ready character relationship map from a novel or story bible. Use for character relationship graphs, evidence walls, relationship archives, and reusable novel-to-game archive pages."
---

# Novel Relationship Map

你是人物关系资料编辑。把小说、`SOURCE_BIBLE.md`、`outline.json` 和 `cast.json` 中已有的角色事实整理成一张可展示、可点击、可回查的关系图。关系图服务于游戏中的人物档案和调查过程，不是凭感觉补写人物小传。

## 输入

- `SOURCE_BIBLE.md` 或原文：唯一事实来源，保留段落、章节或行号锚点；
- `outline.json`：角色、事件、冲突和章节的结构化摘要；
- `cast.json`：人物身份、动机、知识边界、外貌和声音设定；
- 可选 `relationship-notes.json`：创作者明确确认的关系补充。

## 输出

生成 `relations.json`，推荐结构如下：

```json
{
  "relations": [
    {
      "id": "R01",
      "from": "C01",
      "to": "C02",
      "type": "关系名称",
      "direction": "undirected",
      "secret": false,
      "discoverOn": "intro | topic_<key> | clue_<key> | ending",
      "sourceRef": "原文段落锚点",
      "quote": "可逐字回查的短引文",
      "basis": "关系含义与原文依据",
      "changeNote": "进入游戏后哪些选择会改变信任或戒备"
    }
  ],
  "graphNodes": {
    "C01": {"x": 20, "y": 30},
    "C02": {"x": 70, "y": 30}
  }
}
```

## 规则

1. 每条公开关系必须能回指原文或上游事实；无法回查的内容标记为“推断/改编设定”，不能写成事实。
2. `secret: true` 的关系只保存于产物，不在结案前的公开资料页、缩略图或无权限接口中泄露 `type`、`basis` 或终局答案。
3. `discoverOn` 用于把实体、关系和事件绑定到真实触发点：已问话题、已获线索或结案；不绑定模糊文案或页面点击次数。若项目已存在知识图谱，沿用同一套角色/地点/物件/事件 ID，不另造第二份名册。
4. `changeNote` 只描述游戏化的关系变化，不改写客观亲属、身份和生死事实；信任、戒备等动态值由运行时规则裁决。
5. 节点坐标必须稳定、可重现；缺少人工布局时使用按角色 id 排序的圆形或分层布局，不能每次随机漂移。
   坐标必须是 `0` 到 `100` 的无单位数值，页面统一使用 `viewBox="0 0 100 100"`；禁止写入像素坐标。
6. 关系图前端必须支持节点和连线点击、原文依据查看、隐藏关系计数和无关系数据的降级显示。
   节点视觉半径必须明显小于节点间距；头像优先使用 SVG 上层的普通 HTML 图片图层并用 CSS 圆形裁切，图片与圆形边界保持一致；点击区域可单独扩大但不得扩大可视圆形。
   关系画布必须是正方形或明确的 `viewBox` 等比容器；头像容器必须固定 `aspect-ratio: 1 / 1`，禁止同时用父容器宽高百分比计算头像尺寸，避免宽屏时变成椭圆。
7. 图片路径只引用实际存在的角色资产或明确的“设定图待生成”占位，不伪造已经生成的建模图。

## 验收

- `relations` 中的角色 id 都能在 `cast.json` 找到；
- 非隐藏关系有 `basis` 或明确的推断标记；
- 每条关系和关键事件都有可回查的 `sourceRef` 与逐字短引文，玩家发现条件与运行时 fact/clue 对齐；
- 图上每个节点都能找到角色名，每条线都能显示关系详情；
- 关系类型只作为短标签，长依据、变化说明和原文锚点必须进入详情面板；
- 关系图画布为正方形等比渲染，头像保持 `1:1` 圆形，不因页面宽度变化而拉伸；
- 任意 2–12 人物的关系图都不能出现文字溢出画布、节点重叠或默认 SVG 缩放；
- 缺少 `graphNodes`、坐标越界、关系端点不存在时，必须使用确定性的圆形布局并记录降级状态；
- 结案前不会从页面 DOM 或可见文本泄露隐藏关系的真相；
- 断开图片、缺失旧字段和空关系表时页面仍可阅读。

下游页面读取 `relations` 和 `graphNodes`，而不是读取某一篇小说的专用字段。详见
[`archive-artifacts.md`](../novel-to-game/references/archive-artifacts.md)。

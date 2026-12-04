---
name: game-vn-art
description: "视觉小说美术管线：用 qwen-image-3.0（DashScope multimodal 端点）生成角色神态立绘（纯白底+前端抠图）与场景图，按台词情绪映射立绘，含限流纪律与降级链。Use for character portrait generation, 立绘生成、神态图、场景生图、白底抠图。"
---

# 角色神态立绘与场景生图管线

## 端点（DashScope qwen-image-3.0 实测）

| 端点 | 结果 |
|---|---|
| `POST /api/v1/services/aigc/multimodal-generation/generation`（同步） | ✅ 唯一可用；图像在 `output.choices[0].message.content[].image`（URL） |
| `/services/aigc/text2image/image-synthesis`（异步，wan 系列用） | ❌ qwen-image 返回 400 InvalidParameter "url error" |
| `/compatible-mode/v1/images/generations`（OpenAI 兼容） | ❌ 404 |

请求体：`{ model: "qwen-image-3.0", input: { messages: [{ role: "user", content: [{ text: prompt }] }] } }`。

## 立绘生成（可抠图的关键）

- 提示词骨架：`{人物外形描述（取案件 appearancePrompt）}, {神态与姿态}, visual novel character
  illustration, three-quarter view, waist-up, ... solid pure flat white background filling the
  entire canvas, perfectly even #ffffff, absolutely no gradient, no vignette, no ground shadow, no frame, no text`
- **纯白底**是抠图前提；不写白底模型会自作主张加渐变晕影（flood fill 失效）。
- 神态集按剧情需要定义（tense/sad/calm/keen/furious/cheerful/grave…），文件名 `角色id-神态.jpg`。

## 限流纪律（血泪教训）

- 429 `Throttling.RateQuota`：并发 >1 必触发；**串行 + 请求间隔 60s** 稳定。
- 403 `AllocationQuota.FreeTierOnly`：免费额度按窗口期总量计，耗尽后只能等重置或开通付费；
  脚本必须幂等（跳过已存在文件），失败不重试轰炸。
- 生成批量 ≥10 时放后台任务跑，产物提交前目检至少一张。

## 前端抠图（flood fill，零依赖）

- canvas 缩到 ≤640px 处理；从四边向内 flood「近白」（r,g,b 均 >242）连通像素置透明；
  与透明相邻的不透明像素降为半透明做柔边；结果 dataURL 缓存（Map by src）。
- **只吃与边缘连通的白**——人物内部的白色（蕾丝/高光）不受影响，这是不用全局 keying 的原因。
- 抠图后统计清除率：低于画布 8% 说明底不是白（如渐变底）→ 放弃并回退软边蒙版
  （radial-gradient mask 椭圆溶解）或档案头像。

## 回退链与演出

- 立绘缺失/加载失败 → 角色档案头像（`assets/characters/<idx>-bust.jpg`，软边蒙版）→ 隐藏。
  保证画面上永远是对的人物。
- 分离度：说话人 `drop-shadow` 双层暗轮廓 + 提亮，听者压暗降透明；场景底图「模糊延展+完整前景」
  双图层，方图在宽舞台不裁切。
- 动画节制：仅在**说话人切换**时播入场动画；同一人连续说话不重播；待机用缓慢浮动。

## 世界包资源隔离与页面契约

- 每个世界包把生成的场景写入 `CASE.assets.scenes[sceneKey]`，人物头像写入
  `CASE.assets.characters[characterId]`，人物设定板写入 `CASE.assets.sheets[characterId]`；阅读器与档案页优先解析这些映射，不能按文件名猜测并复用另一故事的图片。
- 页面字段 `bg`、`scene`、`sceneRefs.*.image` 可以是逻辑 key、文件名或已带 `assets/` 的路径；渲染器必须只补一次
  `assets/` 前缀，禁止产生 `assets/assets/...`。修改资源生成或渲染代码后，至少验证首个文本页、热点页与选择页都返回 200 图片。
- `choice` 页面也必须使用本页 `scene` 或 `bg`；禁止因缺省值回退到某个案例专有图。没有 `conclusion` 时使用中性选择标题，不能向玩家显示 `undefined`。

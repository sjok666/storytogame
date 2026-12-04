/* generated */
(function (root) {
  "use strict";
  var CASE = {
  "meta": {
    "slug": "canterville",
    "title": "坎特维尔的幽灵",
    "subtitle": "一八八四 · 没有人愿意要的庄园",
    "source": "Oscar Wilde, The Canterville Ghost（Project Gutenberg #14522，公版）",
    "sourceUrl": "https://www.gutenberg.org/files/14522/14522-h/14522-h.htm",
    "license": "Public Domain（作者卒于 1900；中文文本为本平台自行译写）",
    "lineRefBase": "worldpacks/canterville/story.txt",
    "blurb": "美国公使买下了连卖家都不想要的鬼屋。血迹擦了又回、锈链甲半夜作响——而真正被困在墙里的，是一个不敢安息的人。这一次要解开的不是案件，是三百年的悔恨。"
  },
  "intro": {
    "kicker": "坎特维尔庄园 · 一八八四",
    "title": "坎特维尔的幽灵",
    "text": "美国公使奥蒂斯先生买下了谁都不愿意要的坎特维尔庄园：血迹擦了又回，锁链半夜作响，连卖主的公爵夫人都被骷髅手吓出过病。全家人打赌要『科学地解决鬼』——只有十五岁的维吉尼亚隐约觉得，那个东西不是要吓人，是在求人听他说话。",
    "button": "推开庄园大门 →"
  },
  "chapterTitles": {
    "baker": "第一章 · 迁入之夜",
    "explore": "第二章 · 三处旧地",
    "conflicts": "第三章 · 传闻与眼见",
    "deduce": "第四章 · 安息三物",
    "vigil": "第五章 · 死亡花园",
    "ending": "第六章 · 天亮以后"
  },
  "phaseMeta": {
    "baker": {
      "title": "庄园大厅 · 事实陈述",
      "tag": "听讲",
      "intro": "公使先生不迷信，但事实一桩桩摆在这里。点开听，或直接问——这个家对『鬼』的态度会跟着你的选择走。",
      "askPlaceholder": "直接向奥蒂斯先生提问…",
      "askButton": "开口",
      "askerLabel": "你",
      "personaName": "奥蒂斯先生",
      "personaId": "C03",
      "sceneContext": "坎特维尔庄园大厅",
      "replyPrefix": "说说",
      "replySuffix": "——照实讲。",
      "recordedPrefix": "事实已入册 · ",
      "departDone": "去各处亲自看看 →",
      "departIncomplete": "去各处亲自看看 →（没问尽的，路上还能问）"
    },
    "explore": {
      "title": "坎特维尔庄园 · 三处旧地",
      "tag": "同行",
      "arriveText": "你提着灯走进庄园。有些东西在墙里看着你。",
      "arriveTextIncomplete": "你提着灯走进庄园。有些话，路上再说。",
      "followupLabel": "向西蒙爵士问：",
      "foundTemplate": "记下了：{title}",
      "motiveUnlockSuffix": "（你读懂了它的意思）",
      "deduceButton": "把安息的条件拼齐 →",
      "collectFirst": "先在庄园里走一走。"
    },
    "deduce": {
      "title": "安息需要哪三样",
      "tag": "掂量",
      "intro": "预言说：金色之人以祈祷赎罪、枯树开花、孩童献出眼泪——三样齐了，全宅才能归于安宁。",
      "allOk": "✓ 三物齐备。你知道今夜该陪谁去花园。",
      "notOk": "还有缺——回去再听听那个声音，或就这样上花园（后果自负）。",
      "backExplore": "← 再去转转",
      "backBench": "← 回看传闻与眼见",
      "submit": "就这么定了",
      "toVigil": "随维吉尼亚去死亡花园 →",
      "submittedOk": "齐了。",
      "submittedBad": "有几样接不上——再想想。"
    },
    "bench": {
      "title": "传闻与眼见",
      "tag": "迷信还是真相，你自己掂量",
      "backExplore": "← 回庄园",
      "skip": "不评了，直接拼安息三物 →（风险自负）",
      "skipResolved": "理都顺了，拼三物 →",
      "submit": "就按你说的",
      "lockedTemplate": "这个你还没见到——先去三处旧地走走。",
      "unjudged": "没掂过（点击切换）",
      "mineLabel": "你觉得：",
      "noteRecorded": "你的判断记在心里了。",
      "tabPrefix": " "
    },
    "decision": {
      "tag": "关键抉择",
      "recordNote": "这一步会写进这个家的结局里。"
    },
    "vigil": {
      "title": "死亡花园 · 月圆",
      "tagTemplate": "花园 · 第 {beat} / {total} 拍",
      "imgAlt": "死亡花园之夜",
      "lockTemplate": "「{action}」需要你先读懂谶语与那个故事。",
      "strikeBlocked": "现在开口只会显得傲慢——你还没读懂谶语。"
    },
    "ending": {
      "restart": "再守一夜 ↺",
      "kinds": {
        "TRUE": "天亮 · 花园开花",
        "NORMAL": "天亮 · 灯还亮着",
        "BAD": "天亮 · 各自不安"
      },
      "truthHeader": "三百年的故事",
      "recapHeader": "安息三物 · 复盘",
      "recapNote": "每一物由谁完成、如何达成——与你的选择并列。",
      "portraitHeader": "你的平行世界线 · 选择人格画像",
      "hitLegend": "✓ 你促成了 · ○ 你错过了 · 每条挂原文行号可回查。",
      "truthNote": "今晚的关键：",
      "statsPending": "众生相统计载入中…",
      "statsOffline": "统计暂不可用（离线模式）。",
      "statsEmpty": "暂无统计数据。",
      "download": "下载分享卡 ↓"
    }
  },
  "factLabels": {
    "f_stain_returns": "擦不掉的血迹",
    "f_prophecy": "图书馆窗上的谶语",
    "f_sad_tale": "西蒙的三百年",
    "f_virginia_tears": "为罪人落下的眼泪",
    "k_gold_gift": "知识卡：金色的赠礼"
  },
  "worldLines": {
    "originLabel": "原作世界线（王尔德原文，公版）",
    "branchLabel": "你们的平行世界线",
    "recapNote": "每一物由谁完成、如何达成——与你的选择并列。"
  },
  "stringTokens": {
    "you": "你",
    "followupAsked": "西蒙爵士说：",
    "recordedSuffix": "……（话已入耳）"
  },
  "topics": {
    "t_stain": {
      "fact": "f_stain_returns",
      "label": "那块洗不掉的血迹",
      "line": "STY-L190-L200",
      "answer": {
        "reply": "每天早上都在。华盛顿用 Paragon 洗涤剂擦掉了它，第二天它又回来——颜色从鲜红转成锈红。管家说，那是埃莉诺·德·坎特维尔夫人被她丈夫害死的地方，血迹是抹不掉的。",
        "beat": "他说『管家说』的时候，飞快看了一眼图书馆的窗。"
      }
    },
    "t_prophecy": {
      "fact": "f_prophecy",
      "label": "图书馆窗上的谶语",
      "line": "STY-L1383-L1397",
      "answer": {
        "reply": "窗玻璃上刻着老诗句：『当金色少女赢得罪恶唇边的祈祷，当枯杏开花，当孩童献出眼泪——全宅方能归于安宁。』维吉尼亚能整段背下来。",
        "beat": "他复述到『金色少女』时，声音低了下去。"
      }
    }
  },
  "requiredFacts": [],
  "autoFacts": [],
  "locations": {
    "hall": {
      "name": "庄园大厅",
      "desc": "高穹顶的大厅，壁炉烧得很旺。地板上那块颜色不对的印子，怎么擦都在。",
      "exits": [
        "corridor"
      ],
      "arriveText": "大厅。血迹、壁炉，还有全家对『鬼』的打赌。",
      "companion": "C03",
      "hotspotsMeta": {
        "o_stain": {
          "x": 40,
          "y": 62,
          "w": 18,
          "h": 16
        },
        "o_armour": {
          "x": 78,
          "y": 30,
          "w": 14,
          "h": 30
        }
      },
      "hotspots": [
        "o_stain",
        "o_armour"
      ]
    },
    "corridor": {
      "name": "恐怖走廊",
      "desc": "通往寝室的走廊。半夜有锁链声，墙上挂着历代坎特维尔画像。",
      "exits": [
        "hall",
        "garden"
      ],
      "arriveText": "走廊。风从窗缝进来，画像的眼睛跟着灯走。",
      "companion": "C01",
      "hotspotsMeta": {
        "o_chain": {
          "x": 62,
          "y": 30,
          "w": 16,
          "h": 20
        },
        "o_starve": {
          "x": 30,
          "y": 45,
          "w": 16,
          "h": 18
        },
        "o_prophecy": {
          "x": 82,
          "y": 10,
          "w": 14,
          "h": 16
        }
      },
      "hotspots": [
        "o_chain",
        "o_starve",
        "o_prophecy"
      ]
    },
    "garden": {
      "name": "死亡花园",
      "desc": "庄园尽头的小花园，一棵老杏树立在中央，从未开过花。铁环钉在墙里，锁着一段传说。",
      "exits": [
        "corridor"
      ],
      "arriveText": "死亡花园。枯杏树、石壁铁环，预言说这里将决定一切。",
      "companion": "C02",
      "hotspotsMeta": {
        "o_tree": {
          "x": 45,
          "y": 25,
          "w": 16,
          "h": 30
        },
        "o_skeleton": {
          "x": 72,
          "y": 48,
          "w": 16,
          "h": 20
        },
        "o_jewels": {
          "x": 20,
          "y": 55,
          "w": 14,
          "h": 14
        }
      },
      "hotspots": [
        "o_tree",
        "o_skeleton",
        "o_jewels"
      ]
    }
  },
  "initialLocation": "hall",
  "clues": {
    "o_stain": {
      "title": "擦不掉的血迹",
      "core": true,
      "line": "STY-L190-L200",
      "note": "地板上一块颜色不对的印子，每天早上都会回来。",
      "inspect": "颜色从鲜红变成了锈红——它不是新落的，也擦不净。管家说那是三百年前的一桩旧事。"
    },
    "o_armour": {
      "title": "suit of armor 与润滑剂",
      "core": false,
      "line": "STY-L357-L365",
      "note": "盔甲旁边搁着一罐 Rising Sun 润滑剂——家人用它戏弄半夜作响的盔甲。",
      "inspect": "标签上还有字：『对幽灵完全有效』。这一家人真的不信。"
    },
    "o_chain": {
      "title": "半夜作响的锈链甲",
      "core": true,
      "line": "STY-L352-L360",
      "note": "走廊尽头挂着锈链甲，半夜自己作响。",
      "inspect": "链环的响声有节奏——像踱步，不像闹鬼。那声音听着……很疲惫。",
      "unlocksFact": "f_sad_tale"
    },
    "o_starve": {
      "title": "枯瘦的影子",
      "core": true,
      "line": "STY-L700-L720",
      "note": "灯影里那个身影瘦得吓人，动作缓慢而郑重。",
      "inspect": "他不是在吓人——他在做一套延续了三百年的仪式，做给一个不在场的人看。"
    },
    "o_prophecy": {
      "title": "窗上谶语",
      "core": true,
      "line": "STY-L1383-L1397",
      "note": "图书馆窗玻璃上刻着六行老诗。",
      "inspect": "金色之人、罪恶唇边的祈祷、枯杏开花、孩童的眼泪——三样齐了，全宅安宁。"
    },
    "o_tree": {
      "title": "从不开花的枯杏树",
      "core": true,
      "line": "STY-L1395-L1398",
      "note": "花园中央的老杏树，枝干干枯。",
      "inspect": "谶语说『枯杏开花』——树还活着，只是从不肯开。"
    },
    "o_skeleton": {
      "title": "壁中铁环与骷髅",
      "core": true,
      "line": "STY-L1685-L1690",
      "note": "花园石壁上钉着铁环，传说锁着一个人。",
      "inspect": "铁环的高度齐腰——被锁在这里的人，曾日日看着这棵树。"
    },
    "o_jewels": {
      "title": "幽灵赠予的珠宝",
      "core": true,
      "line": "STY-L1785-L1790",
      "note": "一只盛着旧珠宝的匣子，据说出自幽灵之手。",
      "inspect": "珠宝里有一枚红宝石特别显眼——像一句没说出口的道歉。"
    }
  },
  "chainSlots": [
    {
      "key": "prayer",
      "label": "罪恶唇边的祈祷",
      "accept": [
        "o_prophecy",
        "f_prophecy"
      ]
    },
    {
      "key": "tears",
      "label": "孩童的眼泪",
      "accept": [
        "o_tree"
      ]
    },
    {
      "key": "gold",
      "label": "金色的赠礼",
      "accept": [
        "o_jewels"
      ]
    }
  ],
  "rejectReasons": {
    "o_stain": "血迹是『为什么』——不是安息条件里的任何一样。",
    "o_armour": "润滑剂是这个家的玩笑，安息与它无关。",
    "o_chain": "锁链声是表象——它不进三物。",
    "o_starve": "他的枯瘦让人心疼，但三物说的是『要做什么』。",
    "o_skeleton": "骷髅是过去——三物是现在要完成的事。"
  },
  "keyEvidence": [
    "o_prophecy",
    "f_sad_tale"
  ],
  "rejectHint": "三物都指向『完成什么』，不是『看到了什么』。",
  "vigil": {
    "beats": [
      {
        "beat": 1,
        "auto": true,
        "next": [
          "continue"
        ],
        "narr": "月圆。维吉尼亚提着裙摆走进死亡花园，你跟在她身后。老杏树的影子里，那个枯瘦的身影正在等。",
        "choiceMeta": {
          "continue": {
            "label": "跟上去 →"
          }
        },
        "transitions": {
          "continue": {
            "goBeat": 2
          }
        }
      },
      {
        "beat": 2,
        "auto": true,
        "next": [
          "continue"
        ],
        "narr": "西蒙爵士开口了。他说着三百年前的妻子、岳父的锁链、和那句刻在窗上的谶语。维吉尼亚的眼睛湿了。",
        "choiceMeta": {
          "continue": {
            "label": "听他说完 →"
          }
        },
        "transitions": {
          "continue": {
            "goBeat": 3
          }
        }
      },
      {
        "beat": 3,
        "choices": [
          "tears",
          "call_family",
          "flee"
        ],
        "gate": {
          "choice": "tears",
          "requiresKey": true
        },
        "narr": "维吉尼亚转向你：『我懂谶语了。我愿意陪他祈祷——但我需要你知道自己在做什么。』",
        "choiceMeta": {
          "tears": {
            "label": "点头：让维吉尼亚为罪人祈祷（金色少女的祈祷）"
          },
          "call_family": {
            "label": "先把全家叫来见证这个夜晚"
          },
          "flee": {
            "label": "拉住维吉尼亚：别管他了，这太危险"
          }
        },
        "transitions": {
          "tears": {
            "ending": "reconcile"
          },
          "call_family": {
            "ending": "linger"
          },
          "flee": {
            "ending": "abandoned"
          }
        },
        "lockHint": "「祈祷」这一步需要你读懂谶语，也读懂他的三百年。"
      }
    ]
  },
  "endings": {
    "reconcile": {
      "type": "TRUE",
      "title": "花园开花 · 安息",
      "restore": 100,
      "closing": "维吉尼亚跪下来，为一个三百年的罪人祈祷。枯杏树开出了花，一具骷髅在树下安顿，褪去链甲。石壁上多了一行新刻的小字：安息。全宅从此安宁——奥蒂斯家第一次觉得，这栋房子欢迎他们。"
    },
    "linger": {
      "type": "NORMAL",
      "title": "灯下 · 家人不齐",
      "restore": 55,
      "closing": "全家赶到花园时，月亮已经偏西。仪式被打断，西蒙退回墙里。血迹照旧每天回来，链甲照旧半夜作响——但维吉尼亚知道他还在等，而她还会回去。"
    },
    "abandoned": {
      "type": "BAD",
      "title": "门关上了",
      "restore": 20,
      "closing": "你拉着维吉尼亚跑出花园。身后，锁链的声音停了——这次不是安息，是放弃。庄园从此安静得可怕，而维吉尼亚总觉得，有个人还在花园里等一个永远不来的祈祷。"
    }
  },
  "defaultEnding": "abandoned",
  "decisionPoints": [
    {
      "id": "D1_stop_mock",
      "chapter": "explore",
      "when": {
        "phase": "explore"
      },
      "interruption": "decisionPoint",
      "prompt": "双胞胎把枕头码在盔甲旁边，等着半夜『打鬼』。血迹前，全家的笑声里——你站哪边？",
      "options": [
        {
          "id": "stop",
          "label": "制止他们：你们在戏弄一个……存在",
          "dimensions": [
            {
              "dimension": "共情vs嘲弄",
              "side": "共情"
            }
          ],
          "effects": {
            "flags": [
              "stopped_mock"
            ],
            "relationships": [
              {
                "who": "C05",
                "attr": "trust",
                "delta": -1,
                "reason": "扫了他们的兴"
              }
            ]
          },
          "line": "双胞胎耸耸肩走开了。大厅安静下来的那一秒，你听见墙里有叹息。"
        },
        {
          "id": "join",
          "label": "入乡随俗：先按这个家的规矩来",
          "dimensions": [
            {
              "dimension": "共情vs嘲弄",
              "side": "嘲弄"
            }
          ],
          "effects": {
            "flags": [
              "joined_mock"
            ],
            "relationships": [
              {
                "who": "C03",
                "attr": "trust",
                "delta": 1,
                "reason": "全家把你当自己人"
              }
            ]
          },
          "line": "奥蒂斯先生大笑，把润滑剂塞进你手里。笑声背后，血迹比昨天更深了。"
        }
      ],
      "originalStory": "嘲弄桥段为原作事实（L357-L365 润滑剂、枕头脑袭）；『你的选择』为平行分支",
      "branchNote": "平行世界分支"
    },
    {
      "id": "D2_listen",
      "chapter": "explore",
      "when": {
        "afterClue": "o_chain"
      },
      "interruption": "decisionPoint",
      "prompt": "走廊尽头，锁链声停了。有人在低声哭——那声音听起来太累、太老。走近，还是叫人？",
      "options": [
        {
          "id": "listen",
          "label": "自己提灯走近，听他把话说完",
          "dimensions": [
            {
              "dimension": "直面vs回避",
              "side": "直面"
            }
          ],
          "effects": {
            "flags": [
              "listened"
            ],
            "facts": [
              "f_sad_tale"
            ]
          },
          "line": "他讲了他的妻子、岳父的锁链、和三百年没人听完的话。你听完了。"
        },
        {
          "id": "call",
          "label": "回头叫双胞胎来抓鬼——证据要紧",
          "dimensions": [
            {
              "dimension": "直面vs回避",
              "side": "回避"
            }
          ],
          "effects": {
            "flags": [
              "called_twins"
            ]
          },
          "line": "双胞胎冲过来时，走廊里只剩锁链。他们朝黑暗扔了两个枕头。"
        }
      ],
      "originalStory": "幽灵的悲鸣为原作事实（L700-L720 一带）；『你的倾听』为平行分支",
      "branchNote": "平行世界分支"
    }
  ],
  "vigilChoiceMeta": {
    "tears": {
      "dimensions": [
        {
          "dimension": "共情vs嘲弄",
          "side": "共情"
        },
        {
          "dimension": "直面vs回避",
          "side": "直面"
        }
      ]
    },
    "call_family": {
      "dimensions": [
        {
          "dimension": "直面vs回避",
          "side": "直面"
        },
        {
          "dimension": "放手vs执念",
          "side": "执念"
        }
      ]
    },
    "flee": {
      "dimensions": [
        {
          "dimension": "直面vs回避",
          "side": "回避"
        }
      ]
    },
    "continue": {
      "dimensions": []
    }
  },
  "truth": [
    {
      "text": "血迹抹不掉——埃莉诺夫人被丈夫害死在那里，血迹是庄园自己的记忆。",
      "line": "STY-L190-L200",
      "evidenceAny": [
        "o_stain"
      ]
    },
    {
      "text": "窗上谶语写明了安息的条件：金色之人、罪恶唇边的祈祷、枯杏开花、孩童的眼泪。",
      "line": "STY-L1383-L1397",
      "evidenceAny": [
        "o_prophecy",
        "f_prophecy"
      ]
    },
    {
      "text": "西蒙不是要吓人——他三百年没等到一个愿意听完他故事的人。",
      "line": "STY-L700-L720",
      "evidenceAny": [
        "o_chain",
        "f_sad_tale"
      ]
    },
    {
      "text": "维吉尼亚的眼泪与祈祷，让枯杏开花、骷髅安顿——全宅归于安宁。",
      "line": "STY-L1933-L1940",
      "evidenceAny": [
        "o_jewels",
        "o_tree"
      ]
    }
  ],
  "characters": [
    {
      "id": "C01",
      "name": "西蒙爵士（幽灵）",
      "role": "坎特维尔的幽灵",
      "portrait": "枯瘦、郑重、拖着锈链甲——吓人只是他唯一的语言。",
      "appearancePrompt": "Semi-realistic illustration of a gaunt Victorian ghost in rusted chain mail, dignified tired posture, translucent edges, moonlit manor corridor, no gore. Semi-realistic painterly rendering",
      "voicePrompt": "苍老、郑重、疲惫的三百年",
      "sheetPrompt": "Character reference sheet, three views: gaunt Victorian ghost in rusted chain mail, dignified, painterly semi-realistic style",
      "knowledge": {
        "knownFacts": [
          "f_stain_returns",
          "f_prophecy",
          "f_sad_tale"
        ],
        "suspectedFacts": [],
        "unknownFacts": [],
        "secrets": [
          "f_sad_tale"
        ]
      },
      "relationships": {
        "C02": {
          "trust": 3,
          "affection": 0,
          "fear": 0,
          "resentment": 0,
          "suspicion": 0
        }
      }
    },
    {
      "id": "C02",
      "name": "维吉尼亚·奥蒂斯",
      "role": "十五岁的女儿",
      "portrait": "全家唯一隐约觉得『他在求人听』的人。",
      "appearancePrompt": "Semi-realistic illustration of a fifteen-year-old girl in 1884 Victorian dress, gentle determined eyes, holding a small lamp, moonlit garden. Semi-realistic painterly rendering",
      "voicePrompt": "清亮、温柔、坚定",
      "sheetPrompt": "Character reference sheet, three views: fifteen-year-old girl in 1884 Victorian dress, gentle determined, painterly semi-realistic style",
      "knowledge": {
        "knownFacts": [
          "f_prophecy"
        ],
        "suspectedFacts": [
          "f_sad_tale"
        ],
        "unknownFacts": [],
        "secrets": []
      },
      "relationships": {
        "C01": {
          "trust": 3,
          "affection": 2,
          "fear": 1,
          "resentment": 0,
          "suspicion": 0
        }
      }
    },
    {
      "id": "C03",
      "name": "奥蒂斯先生",
      "role": "美国公使，一家之主",
      "portrait": "『现代科学可以解释一切。』家里最不信鬼的人。",
      "appearancePrompt": "Semi-realistic illustration of a brisk American diplomat in 1884 evening dress, confident smile, holding a bottle of lubricator. Semi-realistic painterly rendering",
      "voicePrompt": "洪亮、笃定、务实",
      "sheetPrompt": "Character reference sheet, three views: brisk American diplomat 1884, evening dress, confident, painterly semi-realistic style",
      "knowledge": {
        "knownFacts": [
          "f_stain_returns"
        ],
        "suspectedFacts": [],
        "unknownFacts": [
          "f_prophecy",
          "f_sad_tale"
        ],
        "secrets": []
      },
      "relationships": {
        "C05": {
          "trust": 4,
          "affection": 4,
          "fear": 0,
          "resentment": 0,
          "suspicion": 0
        }
      }
    },
    {
      "id": "C04",
      "name": "奥蒂斯太太",
      "role": "女主人",
      "portrait": "优雅的健康崇拜者，讨厌血迹，怕黑但不说。",
      "appearancePrompt": "Semi-realistic illustration of an elegant American lady in 1884 gown, delicate, slightly nervous, candlelight. Semi-realistic painterly rendering",
      "voicePrompt": "优雅、轻、常常叹气",
      "sheetPrompt": "Character reference sheet, three views: elegant American lady 1884 gown, delicate, painterly semi-realistic style",
      "knowledge": {
        "knownFacts": [
          "f_stain_returns"
        ],
        "suspectedFacts": [
          "f_sad_tale"
        ],
        "unknownFacts": [
          "f_prophecy"
        ],
        "secrets": []
      },
      "relationships": {
        "C03": {
          "trust": 5,
          "affection": 5,
          "fear": 0,
          "resentment": 0,
          "suspicion": 0
        }
      }
    },
    {
      "id": "C05",
      "name": "双胞胎（星条兄弟）",
      "role": "捣蛋的弟弟们",
      "portrait": "把枕头当武器、给幽灵上润滑剂的两个少年。",
      "appearancePrompt": "Semi-realistic illustration of mischievous twin boys in 1884 sailor suits, grinning, pillows in hand. Semi-realistic painterly rendering",
      "voicePrompt": "清亮、雀跃、抢话",
      "sheetPrompt": "Character reference sheet, three views: mischievous twin boys 1884 sailor suits, painterly semi-realistic style",
      "knowledge": {
        "knownFacts": [
          "f_stain_returns"
        ],
        "suspectedFacts": [],
        "unknownFacts": [
          "f_prophecy",
          "f_sad_tale"
        ],
        "secrets": []
      },
      "relationships": {
        "C01": {
          "trust": 0,
          "affection": 0,
          "fear": 0,
          "resentment": 2,
          "suspicion": 0
        }
      }
    }
  ],
  "archetypes": [
    {
      "id": "listener",
      "name": "倾听者",
      "tagline": "你相信每个吓人的故事背后，都有一个没人听完的请求。",
      "affinity": {
        "共情": 3,
        "直面": 2
      },
      "endingAffinity": {
        "reconcile": 4
      }
    },
    {
      "id": "witness",
      "name": "见证人",
      "tagline": "你不急着下结论——你要亲眼看到全部，再叫别人来看。",
      "affinity": {
        "直面": 3,
        "嘲弄": -1
      },
      "endingAffinity": {
        "linger": 2,
        "reconcile": 1
      }
    },
    {
      "id": "prankster",
      "name": "入乡随俗者",
      "tagline": "每家有自己的规矩，你先按规矩来——哪怕规矩是扔枕头。",
      "affinity": {
        "嘲弄": 3,
        "回避": 1
      },
      "endingAffinity": {
        "linger": 1,
        "abandoned": 2
      }
    },
    {
      "id": "guardian",
      "name": "护花人",
      "tagline": "危险的东西不该让孩子靠近——你宁可背上不会哄人的名声。",
      "affinity": {
        "回避": 3,
        "共情": -1
      },
      "endingAffinity": {
        "abandoned": 3
      }
    }
  ],
  "fallbackTexts": {
    "actionRefuse": [
      "庄园的夜替他把话挡了回去——现在还不是时候。",
      "你试着开口，风声盖过了一切。"
    ],
    "dialogue": {
      "C03": [
        "现代科学会解释这一切的。给我那罐润滑剂。",
        "我们不迷信——我们讲究效率。"
      ],
      "C01": [
        "三百年了……你是第一个听我说完的人。",
        "血迹不是我的错。不，也许都是。"
      ],
      "C02": [
        "我总觉得他在等什么人。"
      ],
      "C04": [
        "这栋房子的血迹真让人心神不宁。"
      ],
      "C05": [
        "打鬼行动，今晚开始！"
      ]
    }
  },
  "knowledgeCards": [],
  "art": {
    "sceneKeys": [
      "hall",
      "corridor",
      "garden",
      "vigil"
    ],
    "prompts": {
      "hall": "Grand Victorian manor great hall at night 1884, burning fireplace, a strange dark stain on the wooden floor, suits of armor, warm candlelight, gothic, no people, no text. Semi-realistic environment concept art, painterly rendering",
      "corridor": "A long dark Victorian manor corridor at night, portraits with staring eyes along the walls, rusted chain mail hanging at the far end, moonlight from tall windows, no people, no text. Semi-realistic environment concept art, painterly rendering",
      "garden": "A small walled manor garden at night under a full moon, a bare ancient almond tree in the center, an iron ring chained to the stone wall, fallen leaves, no people, no text. Semi-realistic environment concept art, painterly rendering",
      "vigil": "The same walled garden at midnight, the bare almond tree blooming with pale flowers, moonlight breaking through clouds, an empty suit of chain mail resting against the wall, no people, no text. Semi-realistic environment concept art, painterly rendering"
    }
  },
  "decisionDimensions": [
    "共情",
    "嘲弄",
    "直面",
    "回避",
    "放手",
    "执念"
  ],
  "storyPages": [
    {
      "type": "text",
      "chapter": "第一章 · 迁入之夜",
      "lines": [
        {
          "t": "坎特维尔的庄园在暮色里亮起了灯。这是三百年来，第一次有美国人住进来。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "这房子我买得便宜。公爵夫人几乎是求着我收下的。",
          "sp": "奥蒂斯先生",
          "pid": "C03",
          "mood": "happy"
        },
        {
          "t": "她说这宅子里有鬼。",
          "sp": "奥蒂斯太太",
          "pid": "C04",
          "mood": "calm"
        },
        {
          "t": "那正好。我们美国人有的是钱，也有的是常识。",
          "sp": "奥蒂斯先生",
          "pid": "C03",
          "mood": "happy"
        },
        {
          "t": "（低声）可她说这话的时候，手在抖。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "tense"
        }
      ],
      "bg": "hall.jpg"
    },
    {
      "type": "text",
      "chapter": "第一章 · 迁入之夜",
      "lines": [
        {
          "t": "管家领他们穿过大厅。壁炉烧得很旺，地板上却有一块颜色不对的印子。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "这是埃莉诺·德·坎特维尔的血。她丈夫在西蒙爵士的指使下……",
          "sp": "管家",
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "血迹？华盛顿，去把那瓶 Paragon 洗涤剂拿来。",
          "sp": "奥蒂斯先生",
          "pid": "C03",
          "mood": "calm"
        },
        {
          "t": "我们打赌，明天早上它还会回来！",
          "sp": "双胞胎",
          "pid": "C05",
          "mood": "happy"
        },
        {
          "t": "别拿这个打赌。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "tense"
        }
      ],
      "bg": "hall.jpg"
    },
    {
      "type": "text",
      "chapter": "第一章 · 迁入之夜",
      "lines": [
        {
          "t": "半夜，走廊里响起了锁链声。由远及近，像有什么东西拖着三百年的重量。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "谁在那儿？把门打开。",
          "sp": "奥蒂斯先生",
          "pid": "C03",
          "mood": "angry"
        },
        {
          "t": "门外空无一人。只有墙上一排坎特维尔家族的画像，眼睛都朝着同一个方向。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "那不是要吓人的声音……那像是有人在敲门，敲了很久，没人应。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "sad"
        }
      ],
      "bg": "hall.jpg"
    },
    {
      "type": "choice",
      "chapter": "选择",
      "prompt": "锁链声停在维吉尼亚的房门外。她该怎么做？",
      "options": [
        {
          "t": "开门，问它想要什么。",
          "ok": true
        },
        {
          "t": "叫醒父亲，让他用洗涤剂对付它。",
          "ok": false,
          "bad": "奥蒂斯先生提着油灯冲出去，对着空气喷了半瓶 Paragon。锁链声退回了走廊深处，那一夜再没回来——但维吉尼亚听见，有什么东西在很远的地方叹了口气。"
        },
        {
          "t": "蒙上被子，假装什么都没听见。",
          "ok": false,
          "bad": "声音在门口站了很久，最后慢慢走远了。第二天早上，那块血迹比往常更红。"
        }
      ],
      "bg": "hall.jpg"
    },
    {
      "type": "text",
      "chapter": "第二章 · 三处旧地",
      "lines": [
        {
          "t": "第二天清晨，血迹果然又回来了。鲜红，然后慢慢转成锈红。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "这不合科学。Paragon 是市面上最好的洗涤剂。",
          "sp": "奥蒂斯先生",
          "pid": "C03",
          "mood": "angry"
        },
        {
          "t": "先生，这印子擦不掉的。它已经在这儿三百年了。",
          "sp": "管家",
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "我们数过了，它每天的位置都不一样。",
          "sp": "双胞胎",
          "pid": "C05",
          "mood": "happy"
        },
        {
          "t": "它不是在同一个地方……它是在走。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "tense"
        }
      ],
      "bg": "hall.jpg"
    },
    {
      "type": "text",
      "chapter": "第二章 · 三处旧地",
      "lines": [
        {
          "t": "走廊尽头挂着一幅画像。画上的男人穿着猎装，眼神却像被钉在画框里。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "这是谁？",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "西蒙·德·坎特维尔爵士。他杀了自己的妻子，后来被妻子的两个兄弟饿死在书房里。",
          "sp": "管家",
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "那画像下面为什么没有生卒年？",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "因为没有人愿意替他写。",
          "sp": "管家",
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "hall.jpg"
    },
    {
      "type": "text",
      "chapter": "第二章 · 三处旧地",
      "lines": [
        {
          "t": "图书馆的窗玻璃上刻着几行老诗。维吉尼亚站在窗前，一字一句地念。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "『当金色少女赢得罪恶唇边的祈祷，当枯杏开花，当孩童献出眼泪——全宅方能归于安宁。』",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "你什么时候背下来的？",
          "sp": "奥蒂斯太太",
          "pid": "C04",
          "mood": "calm"
        },
        {
          "t": "我没背。我昨晚做梦，梦里有人在念。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "tense"
        }
      ],
      "bg": "hall.jpg"
    },
    {
      "type": "choice",
      "chapter": "选择",
      "prompt": "维吉尼亚想去花园看看那棵老杏树。父亲却要她留在屋里。",
      "options": [
        {
          "t": "悄悄去花园，带上那本旧诗集。",
          "ok": true
        },
        {
          "t": "听父亲的话，留在图书馆。",
          "ok": false,
          "bad": "她在图书馆坐了一下午，窗上的诗句在夕阳里发亮。傍晚时，走廊里传来一声很轻的、几乎像哭的响动——她错过了它。"
        },
        {
          "t": "叫上双胞胎一起去。",
          "ok": false,
          "bad": "双胞胎在花园里用杏树枝打闹，把铁环上的锈敲掉了一块。那天夜里，锁链声响了整整一夜，比任何一次都响。"
        }
      ],
      "bg": "hall.jpg"
    },
    {
      "type": "text",
      "chapter": "第三章 · 传闻与眼见",
      "lines": [
        {
          "t": "花园尽头，老杏树立在中央。三百年了，它从未开过花。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "铁环钉在墙里……锁链就是从这儿开始的。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "她蹲下身，看见树根旁的泥土里，露出半截生了锈的钥匙。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "这不是给门用的。这是给棺材用的。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "tense"
        }
      ],
      "bg": "corridor.jpg"
    },
    {
      "type": "text",
      "chapter": "第三章 · 传闻与眼见",
      "lines": [
        {
          "t": "那天夜里，锁链声又响了。这一次，它停在了维吉尼亚的门口。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "（门外，声音沙哑）……走开。这里不是给活人住的。",
          "sp": "西蒙爵士",
          "pid": "C01",
          "mood": "angry"
        },
        {
          "t": "那你呢？你是活人吗？",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "（长久沉默）……不是。",
          "sp": "西蒙爵士",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "那你为什么还不走？",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "calm"
        }
      ],
      "bg": "corridor.jpg"
    },
    {
      "type": "text",
      "chapter": "第三章 · 传闻与眼见",
      "lines": [
        {
          "t": "因为没有人替我祈祷。因为那扇窗上的诗，还没有应验。",
          "sp": "西蒙爵士",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "金色少女……是我吗？",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "（低声）我不知道。我只知道，我杀了她。我饿死在这座宅子里，可我的罪没有饿死。",
          "sp": "西蒙爵士",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "所以你不是来吓人的。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "我是来求人的。可三百年了，没有人肯听。",
          "sp": "西蒙爵士",
          "pid": "C01",
          "mood": "sad"
        }
      ],
      "bg": "corridor.jpg"
    },
    {
      "type": "choice",
      "chapter": "选择",
      "prompt": "西蒙爵士的声音在门外发抖。维吉尼亚要说什么？",
      "options": [
        {
          "t": "「我听着。你说吧。」",
          "ok": true
        },
        {
          "t": "「你先别进来，我去叫我父亲。」",
          "ok": false,
          "bad": "门外的锁链哗啦一响，声音退开了。西蒙爵士再没有出现在她门口——那一夜，走廊里的画像全都转过了脸。"
        },
        {
          "t": "「你杀了人，凭什么要人同情你？」",
          "ok": false,
          "bad": "门外安静了很久。然后是一声很长的、像铁锈摩擦的叹息。第二天早上，大厅的血迹漫开了一大片，像谁在地上哭过。"
        }
      ],
      "bg": "corridor.jpg"
    },
    {
      "type": "text",
      "chapter": "第四章 · 安息三物",
      "lines": [
        {
          "t": "西蒙爵士说，要让他安息，需要三样东西。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "第一，替我向埃莉诺祈祷。第二，让枯杏开花。第三，让一个孩子为我流泪。",
          "sp": "西蒙爵士",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "前两样我可以试。第三样……我为什么要为你哭？",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "你不必。这正是它难的地方。",
          "sp": "西蒙爵士",
          "pid": "C01",
          "mood": "sad"
        }
      ],
      "bg": "corridor.jpg"
    },
    {
      "type": "text",
      "chapter": "第四章 · 安息三物",
      "lines": [
        {
          "t": "维吉尼亚翻遍了宅子里的旧信。她找到了埃莉诺留下的最后一页纸。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "「我不恨他。我只希望他能停下来，哪怕一次。」",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "维吉尼亚，你在跟谁说话？",
          "sp": "奥蒂斯太太",
          "pid": "C04",
          "mood": "calm"
        },
        {
          "t": "跟一个……三百年没被人听过的人。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "sad"
        }
      ],
      "bg": "corridor.jpg"
    },
    {
      "type": "text",
      "chapter": "第四章 · 安息三物",
      "lines": [
        {
          "t": "她每天去花园浇水。老杏树纹丝不动，树皮像一张闭紧的嘴。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "姐，你在跟树说话吗？",
          "sp": "双胞胎",
          "pid": "C05",
          "mood": "happy"
        },
        {
          "t": "我在跟树后面的人说话。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "那天夜里，她第一次没有听见锁链声。她反而睡不着了。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        }
      ],
      "bg": "corridor.jpg"
    },
    {
      "type": "text",
      "chapter": "第五章 · 死亡花园",
      "lines": [
        {
          "t": "第七天夜里，西蒙爵士出现在花园里。月光下，他比画像上老得多。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "你不怕我。",
          "sp": "西蒙爵士",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "你连自己的妻子都不敢面对，我为什么要怕你？",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "（笑了一声，像铁链拖过石头）……你说得对。",
          "sp": "西蒙爵士",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "埃莉诺说，她不恨你。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "那更糟。恨还能还。不恨，我拿什么还？",
          "sp": "西蒙爵士",
          "pid": "C01",
          "mood": "sad"
        }
      ],
      "bg": "garden.jpg"
    },
    {
      "type": "text",
      "chapter": "第五章 · 死亡花园",
      "lines": [
        {
          "t": "那你就把该还的还了。告诉我，那扇窗上的诗，最后一句是什么意思？",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "「当孩童献出眼泪」——不是为我哭。是为她哭。",
          "sp": "西蒙爵士",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "为埃莉诺？",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "为那个被写进血迹里、却没有人问过她名字的人。",
          "sp": "西蒙爵士",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "维吉尼亚低下头。她忽然发现，自己一直在为鬼难过，却从没为那个女人难过过。",
          "sp": null,
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "garden.jpg"
    },
    {
      "type": "choice",
      "chapter": "选择",
      "prompt": "老杏树的枝头，在夜风里轻轻动了一下。",
      "options": [
        {
          "t": "为埃莉诺祈祷，念出她的名字。",
          "ok": true
        },
        {
          "t": "先问西蒙爵士，他到底后不后悔。",
          "ok": false,
          "bad": "西蒙爵士沉默了很久，然后说：「后悔是活人的事。」他转身走进墙里，那一夜，杏树没有开。"
        },
        {
          "t": "跑回屋里，叫醒全家人来看。",
          "ok": false,
          "bad": "等她带着人跑回来，花园里只剩下月光。双胞胎说他们看见一个影子翻过了墙——但墙外是悬崖。"
        }
      ],
      "bg": "garden.jpg"
    },
    {
      "type": "text",
      "chapter": "第五章 · 死亡花园",
      "lines": [
        {
          "t": "维吉尼亚跪在树根前，念出了埃莉诺的名字。一遍，又一遍。",
          "sp": null,
          "pid": null,
          "mood": "sad"
        },
        {
          "t": "埃莉诺·德·坎特维尔。你不是血迹。你是个人。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "老杏树的枝头，裂开了一朵花。只有一朵，白得像纸。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "（声音很轻）……三百年了。",
          "sp": "西蒙爵士",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "还差一样。眼泪。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "她说着，眼泪就掉了下来。她自己都不知道为什么。",
          "sp": null,
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "garden.jpg"
    },
    {
      "type": "text",
      "chapter": "第六章 · 天亮以后",
      "lines": [
        {
          "t": "天亮时，花园里的杏树开满了花。大厅地板上那块印子，第一次没有回来。",
          "sp": null,
          "pid": null,
          "mood": "happy"
        },
        {
          "t": "这……这不合科学。",
          "sp": "奥蒂斯先生",
          "pid": "C03",
          "mood": "calm"
        },
        {
          "t": "也许科学管不了所有的事。",
          "sp": "奥蒂斯太太",
          "pid": "C04",
          "mood": "calm"
        },
        {
          "t": "姐，你昨晚去哪儿了？",
          "sp": "双胞胎",
          "pid": "C05",
          "mood": "happy"
        },
        {
          "t": "去送一个人。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "calm"
        }
      ],
      "bg": "garden.jpg"
    },
    {
      "type": "text",
      "chapter": "第六章 · 天亮以后",
      "lines": [
        {
          "t": "走廊尽头，西蒙爵士的画像下面，多了一行小字。是维吉尼亚写的。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "「西蒙·德·坎特维尔，与埃莉诺·德·坎特维尔。愿他们安息。」",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "小姐，您知道吗？这幅画挂了三百年，第一次有人替它写生卒年。",
          "sp": "管家",
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "那就写上吧。他等得够久了。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "sad"
        }
      ],
      "bg": "garden.jpg"
    },
    {
      "type": "text",
      "chapter": "第六章 · 天亮以后",
      "lines": [
        {
          "t": "那年秋天，坎特维尔庄园的杏树结了果。没有人再听见锁链声。",
          "sp": null,
          "pid": null,
          "mood": "happy"
        },
        {
          "t": "有时候夜里，我还是会醒。但我知道，那不是他在敲门。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "那是风。是风穿过走廊，穿过三百年的悔恨，终于变成了一阵普通的风。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "晚安，西蒙爵士。",
          "sp": "维吉尼亚",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "——全宅归于安宁。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        }
      ],
      "bg": "garden.jpg"
    }
  ],
  "sceneRefs": {
    "hall": {
      "title": "庄园大厅",
      "line": 6,
      "quote": "血迹擦了又回，颜色从鲜红转成锈红。",
      "image": "assets/hall.jpg"
    },
    "corridor": {
      "title": "恐怖走廊",
      "line": 12,
      "quote": "墙上一排坎特维尔家族的画像，眼睛都朝着同一个方向。",
      "image": "assets/corridor.jpg"
    },
    "garden": {
      "title": "死亡花园",
      "line": 19,
      "quote": "老杏树立在中央，三百年了，它从未开过花。",
      "image": "assets/garden.jpg"
    }
  },
  "storyDyad": [
    "维吉尼亚",
    "西蒙爵士"
  ],
  "assets": {
    "scenes": {
      "hall": "assets/canterville/hall.jpg",
      "corridor": "assets/canterville/corridor.jpg",
      "garden": "assets/canterville/garden.jpg",
      "vigil": "assets/canterville/vigil.jpg"
    },
    "characters": {
      "C01": "assets/canterville/characters/C01-bust.jpg",
      "C02": "assets/canterville/characters/C02-bust.jpg",
      "C03": "assets/canterville/characters/C03-bust.jpg",
      "C04": "assets/canterville/characters/C04-bust.jpg",
      "C05": "assets/canterville/characters/C05-bust.jpg"
    },
    "sheets": {
      "C01": "assets/canterville/characters/C01-sheet.jpg",
      "C02": "assets/canterville/characters/C02-sheet.jpg",
      "C03": "assets/canterville/characters/C03-sheet.jpg",
      "C04": "assets/canterville/characters/C04-sheet.jpg",
      "C05": "assets/canterville/characters/C05-sheet.jpg"
    }
  }
};
  if (typeof module !== "undefined" && module.exports) module.exports = CASE;
  root.__CASE__ = CASE;
})(typeof globalThis !== "undefined" ? globalThis : this);

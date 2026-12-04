/* generated */
(function (root) {
  "use strict";
  var CASE = {
  "meta": {
    "title": "守灯人",
    "subtitle": "一九九九年 · 南屏镇的最后一盏航标灯",
    "source": "原创故事（本平台验证包，非知乎来源）",
    "sourceUrl": "",
    "license": "原创 · 平台内测用",
    "lineRefBase": "worldpacks/lamplighter/story.txt",
    "blurb": "守了三十年航标灯的父亲，带着拆迁协议回来的女儿，和一个被叫回家劝架的发小。这一夜，灯是灭是亮，由你们三个人一起决定。",
    "slug": "lamplighter"
  },
  "chapterTitles": {
    "baker": "第一章 · 巷口初见",
    "explore": "第二章 · 三处旧地",
    "conflicts": "第三章 · 各执一词",
    "deduce": "第四章 · 和解三物",
    "vigil": "第五章 · 灯下之夜",
    "ending": "第六章 · 天亮以后"
  },
  "phaseMeta": {
    "baker": {
      "title": "巷口老灯 · 等老周收灯",
      "tag": "叙旧",
      "intro": "老周提着工具箱从堤上下来。十年没见，他先看见的是你身后阿禾没跟来。点一个话头，或者直接跟他聊。",
      "askPlaceholder": "直接跟周伯说点什么（他只接自己认的话）…",
      "askButton": "开口",
      "askerLabel": "你",
      "personaName": "老周",
      "personaId": "C01",
      "sceneContext": "南屏镇巷口",
      "replyPrefix": "问问",
      "replySuffix": "吧。",
      "recordedPrefix": "话已入耳 · ",
      "departDone": "陪他把三处旧地走完 →",
      "departIncomplete": "跟他往巷子深处走 →（没聊透的，路上还能再问）"
    },
    "explore": {
      "title": "南屏镇 · 三处旧地",
      "tag": "同行",
      "arriveText": "你们沿着石板路往堤上走。老周的话渐渐多了起来。",
      "arriveTextIncomplete": "你们沿着石板路往堤上走。有些话，路上再说。",
      "followupLabel": "再问老周一句：",
      "foundTemplate": "记下了：{title}",
      "motiveUnlockSuffix": "（你读懂了它的分量）",
      "deduceButton": "把心里的东西拼起来 →",
      "collectFirst": "先到处看看，再想怎么说。"
    },
    "deduce": {
      "title": "和解缺了哪几样",
      "tag": "掂量",
      "intro": "今晚不是查案。你只是想把这三个人凑到一张桌前——缺一样，桌就摆不平。",
      "allOk": "✓ 三样都齐了。你知道今晚该怎么开口。",
      "notOk": "还缺着几样——回去再看看，或者就这么上塔（后果自负）。",
      "backExplore": "← 再去转转",
      "backBench": "← 回看各执一词",
      "submit": "就这么定了",
      "toVigil": "上灯塔 →",
      "submittedOk": "齐了。",
      "submittedBad": "有几样接不上——再想想。"
    },
    "bench": {
      "title": "各执一词",
      "tag": "听你自己掂量",
      "backExplore": "← 回现场",
      "skip": "不评理了，直接拼 →（风险自负）",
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
      "recordNote": "这一步会写进你们三个人的结局里。"
    },
    "vigil": {
      "title": "灯塔 · 灯下之夜",
      "tagTemplate": "灯下 · 第 {beat} / {total} 拍",
      "imgAlt": "灯塔之夜",
      "lockTemplate": "「{action}」这句话，你还没资格说——先读懂那封信和那本值班表。",
      "strikeBlocked": "这话现在说出口只会砸了——你还没读懂那封信。"
    },
    "ending": {
      "restart": "再过一夜 ↺",
      "kinds": {
        "TRUE": "天亮 · 同桌",
        "NORMAL": "天亮 · 各自",
        "BAD": "天亮 · 散场"
      },
      "truthHeader": "这一夜到底解开了什么",
      "recapHeader": "和解三物 · 复盘",
      "recapNote": "每一物需要谁拿出、给谁看——与你的选择并列。",
      "portraitHeader": "你的平行世界线 · 选择人格画像",
      "hitLegend": "✓ 你促成了 · ○ 你错过了 · 每条挂故事行号可回查。",
      "truthNote": "今晚的关键：",
      "statsPending": "众生相统计载入中…",
      "statsOffline": "统计暂不可用（离线模式）。",
      "statsEmpty": "暂无统计数据。",
      "download": "下载分享卡 ↓"
    }
  },
  "factLabels": {
    "f_notice": "拆迁通知（公开）",
    "f_lamp_meaning": "老周的灯：三十年不灭的缘由",
    "f_mother_last": "母亲最后那晚，他在塔上",
    "f_hee_signed": "阿禾已经签了字",
    "k_1999_relocation": "知识卡：1999 年乡镇拆迁补偿惯例",
    "k_letter_found": "发现：母亲的信"
  },
  "worldLines": {
    "originLabel": "原创故事（无原作世界线）",
    "branchLabel": "你们的平行世界线",
    "recapNote": "每一物需要谁拿出、给谁看——与你的选择并列。"
  },
  "stringTokens": {
    "you": "你",
    "followupAsked": "老周说：",
    "recordedSuffix": "……（话已入耳）"
  },
  "topics": {
    "t_lamp": {
      "fact": "f_lamp_meaning",
      "label": "这灯到底还守什么",
      "line": "STY-L12-L20",
      "answer": {
        "reply": "船还得靠它进港。再说，灯亮着，屋里那口人就走得安心——我答应过她，等她『回来看灯』。",
        "beat": "他说『她』的时候没抬头，手里的扳手拧了又拧。"
      }
    },
    "t_mother": {
      "fact": "f_mother_last",
      "label": "她妈最后那晚",
      "line": "STY-L30-L38",
      "answer": {
        "reply": "那晚风大，船进不了港，我不能离塔。等我天亮赶回去……唉。这话十年没人敢在我面前提，你今天是头一个。",
        "beat": "他把烟摁灭了，摁得很久。"
      }
    }
  },
  "requiredFacts": [],
  "autoFacts": [
    "f_notice"
  ],
  "locations": {
    "alley": {
      "name": "巷口老灯",
      "desc": "青石板路尽头，一盏掉漆的航标灯挂在木杆上，灯罩擦得锃亮。墙上是新刷的拆迁公告，红头文件在夜风里掀角。",
      "hotspots": [
        "o_notice",
        "o_photo"
      ],
      "exits": [
        "house"
      ],
      "arriveText": "青石板路走到头就是巷口。老灯、拆迁公告，还有等在灯下的老周。",
      "companion": "C01",
      "hotspotsMeta": {
        "o_notice": {
          "x": 70,
          "y": 55,
          "w": 14,
          "h": 14
        },
        "o_photo": {
          "x": 26,
          "y": 50,
          "w": 12,
          "h": 12
        }
      }
    },
    "house": {
      "name": "守灯人的破屋",
      "desc": "屋子干净得过分。桌上扣着一只搪瓷缸，墙上全家福的玻璃裂了一道，抽屉半开着——里面压着什么东西。",
      "hotspots": [
        "o_letter",
        "o_schedule",
        "o_agreement"
      ],
      "exits": [
        "alley",
        "tower"
      ],
      "arriveText": "守灯人的破屋。桌面扣着搪瓷缸，抽屉半开着。",
      "companion": "C01",
      "hotspotsMeta": {
        "o_letter": {
          "x": 50,
          "y": 62,
          "w": 13,
          "h": 12
        },
        "o_schedule": {
          "x": 30,
          "y": 40,
          "w": 13,
          "h": 12
        },
        "o_agreement": {
          "x": 70,
          "y": 62,
          "w": 13,
          "h": 12
        }
      }
    },
    "tower": {
      "name": "灯塔顶",
      "desc": "铁梯八十级，塔顶的航标灯比巷口那盏大十倍。灯座旁一只木箱，里面整齐码着备用的灯泡——每一只都擦得亮。",
      "hotspots": [
        "o_bulbs",
        "o_switch"
      ],
      "exits": [
        "house"
      ],
      "arriveText": "八十级铁梯之上，航标灯在转。木箱里的备用灯泡擦得锃亮。",
      "companion": "C01",
      "hotspotsMeta": {
        "o_bulbs": {
          "x": 40,
          "y": 60,
          "w": 18,
          "h": 16
        },
        "o_switch": {
          "x": 66,
          "y": 55,
          "w": 14,
          "h": 14
        }
      }
    }
  },
  "initialLocation": "alley",
  "clues": {
    "o_notice": {
      "title": "拆迁公告",
      "core": false,
      "line": "STY-L5-L8",
      "note": "红头文件：航标站地块列入开发，限期年前腾退。全镇都知道的事。"
    },
    "o_photo": {
      "title": "褪色的全家福",
      "core": true,
      "line": "STY-L22-L26",
      "note": "老周、妻子、十岁的阿禾，站在这盏灯下。玻璃裂痕正好从阿禾脸上划过。"
    },
    "o_letter": {
      "title": "没寄出的信",
      "core": true,
      "line": "STY-L44-L52",
      "note": "母亲的字迹，信封写着『等阿禾回来再给她』。信口没封——他常看，看完再原样压回去。",
      "unlocksFact": "k_letter_found"
    },
    "o_schedule": {
      "title": "泛黄的值班表",
      "core": true,
      "line": "STY-L30-L38",
      "note": "母亲走的那晚，值班人一栏签着『周长明』。他把它压在玻璃板下面，一压十年。"
    },
    "o_agreement": {
      "title": "签好的拆迁协议",
      "core": true,
      "line": "STY-L60-L66",
      "note": "阿禾的名字，签名日期是上周。她回镇不是来征意见的——是来告别的。",
      "unlocksFact": "f_hee_signed"
    },
    "o_bulbs": {
      "title": "擦亮的备用灯泡",
      "core": false,
      "line": "STY-L15-L18",
      "note": "一只一只擦得锃亮，码得整整齐齐。灯迟早要拆，他还在备灯。"
    },
    "o_switch": {
      "title": "灯的闸刀开关",
      "core": true,
      "line": "STY-L70-L74",
      "note": "木柄磨得发亮。三十年，这只手没让它灭过一夜。"
    }
  },
  "chainSlots": [
    {
      "key": "truth",
      "label": "瞒了十年的信",
      "accept": [
        "o_letter"
      ]
    },
    {
      "key": "sorry",
      "label": "迟到的道歉",
      "accept": [
        "o_schedule"
      ]
    },
    {
      "key": "lamp",
      "label": "灯的去向",
      "accept": [
        "o_switch",
        "o_bulbs"
      ]
    }
  ],
  "rejectReasons": {
    "o_notice": "拆迁是全镇的背景，接不上和解——它只是把时间逼到了年前。",
    "o_photo": "全家福让人心里发酸，但它不解决『谁先开口』。",
    "o_bulbs": "备灯说明他没打算走——它顶多算『灯的去向』的旁证。",
    "f_notice": "公开的事不缺这一张桌上的位置。"
  },
  "keyEvidence": [
    "o_letter",
    "o_schedule"
  ],
  "rejectHint": "三物各自要『谁拿给谁』——放错了人，桌就翻了。",
  "vigil": {
    "beats": [
      {
        "beat": 1,
        "auto": true,
        "next": [
          "continue"
        ],
        "narr": "十点的汽笛响过，老周提着马灯登塔。你们跟在后面，八十级铁梯，他的脚步没有停顿。",
        "choiceMeta": {
          "continue": {
            "label": "跟上灯塔 →"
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
        "narr": "塔顶风大。老周擦灯、对时、记日志，动作准得像钟摆。阿禾站在门口没进来，手里攥着那份协议的角。",
        "choiceMeta": {
          "continue": {
            "label": "等他把一套做完 →"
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
          "letter",
          "apology",
          "switch_off",
          "leave"
        ],
        "gate": {
          "choice": "letter",
          "requiresKey": true
        },
        "narr": "日志合上。灯在转。这一刻谁先开口，十年就往哪个方向去。",
        "choiceMeta": {
          "letter": {
            "label": "把没寄出的信，放到老周手里（你来念）"
          },
          "apology": {
            "label": "让阿禾把协议摊开，先说对不起"
          },
          "switch_off": {
            "label": "劝老周亲手把灯关一次"
          },
          "leave": {
            "label": "什么都别说，陪他们把灯守到天亮"
          }
        },
        "transitions": {
          "letter": {
            "ending": "reconcile"
          },
          "apology": {
            "ending": "longlight"
          },
          "switch_off": {
            "ending": "longlight"
          },
          "leave": {
            "ending": "goodbye"
          }
        },
        "lockHint": "「信」这一步需要你先读懂那封信和那本值班表。"
      }
    ]
  },
  "endings": {
    "reconcile": {
      "type": "TRUE",
      "title": "灯下 · 一桌人",
      "restore": 100,
      "closing": "你念完那封信，把泛黄的值班表推到老周面前。老周没哭，他只是把灯关了——三十年头一次。他说：灯灭了，该回家吃饭了。三个人下塔的时候，阿禾挽着她爸的胳膊。"
    },
    "longlight": {
      "type": "NORMAL",
      "title": "灯长明 · 人隔桌",
      "restore": 55,
      "closing": "道歉说了，协议也摊了，可那封信还压在抽屉里。老周答应了搬家，条件是灯要留到最后一夜。一家人坐在灯下吃了顿饭，谁也没提十年前。"
    },
    "goodbye": {
      "type": "BAD",
      "title": "灯还亮着 · 人走了",
      "restore": 20,
      "closing": "你什么都没说。天亮后，阿禾把协议复印件留在邮局，自己回了城。老周照常擦灯、备灯泡——有些话再不说，就真的只能守着灯了。"
    }
  },
  "defaultEnding": "goodbye",
  "decisionPoints": [
    {
      "id": "D1_open_cards",
      "chapter": "explore",
      "when": {
        "phase": "explore"
      },
      "interruption": "decisionPoint",
      "prompt": "巷口茶摊。协议就在阿禾包里——你是先把话挑明，还是陪老周把旧事聊透？",
      "options": [
        {
          "id": "direct",
          "label": "直接挑明：阿禾签了字，年前要腾退",
          "dimensions": [
            {
              "dimension": "直面vs回避",
              "side": "直面"
            }
          ],
          "effects": {
            "flags": [
              "cards_open"
            ],
            "relationships": [
              {
                "who": "C01",
                "attr": "trust",
                "delta": -1,
                "reason": "太快了，他还没准备好"
              }
            ]
          },
          "line": "老周半天没说话，最后只说了句：知道了。灯还亮着。"
        },
        {
          "id": "tea_first",
          "label": "先陪他把茶喝完，旧事让他自己开口",
          "dimensions": [
            {
              "dimension": "直面vs回避",
              "side": "回避"
            },
            {
              "dimension": "共情vs效率",
              "side": "共情"
            }
          ],
          "effects": {
            "flags": [
              "tea_first"
            ],
            "relationships": [
              {
                "who": "C01",
                "attr": "trust",
                "delta": 1,
                "reason": "你还在按他的节奏来"
              }
            ]
          },
          "line": "两壶茶下去，老周的话匣子开了一条缝。"
        }
      ],
      "originalStory": "无原作——原创分支（玩家改变）",
      "branchNote": "平行世界分支"
    },
    {
      "id": "D2_letter",
      "chapter": "explore",
      "when": {
        "afterClue": "o_letter"
      },
      "interruption": "decisionPoint",
      "prompt": "抽屉里那封没寄出的信就摊在你手里。信口没封——他常看。你看，还是原样放回去？",
      "options": [
        {
          "id": "read",
          "label": "看。今晚需要知道她在信里说了什么",
          "dimensions": [
            {
              "dimension": "直面vs回避",
              "side": "直面"
            }
          ],
          "effects": {
            "flags": [
              "letter_read"
            ],
            "facts": [
              "k_letter_found"
            ]
          },
          "line": "信不长。母亲写：『别怪你爸，灯灭了船就回不了家——他不是不回来，是回不来。』"
        },
        {
          "id": "back",
          "label": "不看，那是他们一家的东西",
          "dimensions": [
            {
              "dimension": "直面vs回避",
              "side": "回避"
            },
            {
              "dimension": "共情vs效率",
              "side": "共情"
            }
          ],
          "effects": {
            "flags": [
              "letter_unread"
            ]
          },
          "line": "你把信原样压回抽屉。有些话该由他们自己念。"
        }
      ],
      "originalStory": "无原作——原创分支（玩家改变）",
      "branchNote": "平行世界分支"
    }
  ],
  "vigilChoiceMeta": {
    "letter": {
      "dimensions": [
        {
          "dimension": "直面vs回避",
          "side": "直面"
        }
      ]
    },
    "apology": {
      "dimensions": [
        {
          "dimension": "共情vs效率",
          "side": "效率"
        }
      ]
    },
    "switch_off": {
      "dimensions": [
        {
          "dimension": "放手vs执念",
          "side": "放手"
        }
      ]
    },
    "leave": {
      "dimensions": [
        {
          "dimension": "直面vs回避",
          "side": "回避"
        },
        {
          "dimension": "放手vs执念",
          "side": "执念"
        }
      ]
    },
    "continue": {
      "dimensions": []
    }
  },
  "truth": [
    {
      "text": "母亲最后那晚，老周在塔上值班——值班表压在玻璃板下十年。",
      "line": "STY-L30-L38",
      "evidenceAny": [
        "o_schedule",
        "f_mother_last"
      ]
    },
    {
      "text": "母亲留了一封没寄出的信，替老周说了他三十年没说的话。",
      "line": "STY-L44-L52",
      "evidenceAny": [
        "o_letter",
        "k_letter_found"
      ]
    },
    {
      "text": "阿禾签字不是背叛，是想在腾退前替全家做一个了断。",
      "line": "STY-L60-L66",
      "evidenceAny": [
        "o_agreement",
        "f_hee_signed"
      ]
    },
    {
      "text": "灯灭不灭从来不是问题——问题是这一家人还回不回得来。",
      "line": "STY-L70-L74",
      "evidenceAny": [
        "o_switch",
        "o_bulbs"
      ]
    }
  ],
  "characters": [
    {
      "id": "C01",
      "name": "老周（周长明）",
      "role": "守灯人",
      "portrait": "六十岁上下，背挺得直，手上的茧比话多。",
      "appearancePrompt": "Semi-realistic character illustration of a weathered Chinese man of about sixty in a navy work jacket, straight-backed, calloused hands holding a brass lamp wrench, grey stubble, quiet stubborn eyes. Semi-realistic character illustration, painterly rendering with soft blended edges, restrained posture.",
      "voicePrompt": "低哑、慢、句子短",
      "sheetPrompt": "Character reference sheet, three views: weathered Chinese man about sixty, navy work jacket, brass lamp wrench, semi-realistic painterly style",
      "knowledge": {
        "knownFacts": [
          "f_notice",
          "f_lamp_meaning",
          "f_mother_last",
          "k_letter_found"
        ],
        "suspectedFacts": [
          "f_hee_signed"
        ],
        "unknownFacts": [],
        "secrets": [
          "k_letter_found"
        ]
      },
      "relationships": {
        "C02": {
          "trust": 2,
          "affection": 4,
          "fear": 0,
          "resentment": 0,
          "suspicion": 1
        }
      }
    },
    {
      "id": "C02",
      "name": "阿禾",
      "role": "归乡的女儿",
      "portrait": "三十岁，城里的剪裁，眼神比嘴快。",
      "appearancePrompt": "Semi-realistic character illustration of a Chinese woman of about thirty in a city overcoat, tired precise eyes, holding a document envelope, restrained posture. Semi-realistic character illustration, painterly rendering with soft blended edges, restrained posture.",
      "voicePrompt": "清脆、克制、尾音平",
      "sheetPrompt": "Character reference sheet, three views: Chinese woman about thirty, city overcoat, document envelope, semi-realistic painterly style",
      "knowledge": {
        "knownFacts": [
          "f_notice",
          "f_hee_signed"
        ],
        "suspectedFacts": [
          "f_mother_last"
        ],
        "unknownFacts": [
          "k_letter_found",
          "f_lamp_meaning"
        ],
        "secrets": [
          "f_hee_signed"
        ]
      },
      "relationships": {
        "C01": {
          "trust": 1,
          "affection": 3,
          "fear": 0,
          "resentment": 2,
          "suspicion": 1
        }
      }
    }
  ],
  "archetypes": [
    {
      "id": "mediator",
      "name": "摆桌人",
      "tagline": "你不劝谁赢，你只管让三个人坐到同一张桌前。",
      "affinity": {
        "共情": 2,
        "直面": 2
      },
      "endingAffinity": {
        "reconcile": 4
      }
    },
    {
      "id": "keeper",
      "name": "守灯人",
      "tagline": "有些东西不该灭——你愿意陪它亮到最后。",
      "affinity": {
        "执念": 2,
        "回避": 1
      },
      "endingAffinity": {
        "longlight": 3
      }
    },
    {
      "id": "mover",
      "name": "往前走的人",
      "tagline": "翻篇不等于忘记——你推着所有人往前。",
      "affinity": {
        "效率": 3,
        "直面": 1
      },
      "endingAffinity": {
        "longlight": 2
      }
    },
    {
      "id": "bystander",
      "name": "没开口的人",
      "tagline": "你陪着，但你没敢先开口——这一夜从你手边滑过去了。",
      "affinity": {
        "回避": 3
      },
      "endingAffinity": {
        "goodbye": 3
      }
    }
  ],
  "fallbackTexts": {
    "actionRefuse": [
      "老周摆摆手：这事今晚说不通。你把话咽了回去。",
      "风太大，这句话被吹散了——你换了个说法也没说出口。"
    ],
    "dialogue": {
      "C01": [
        "灯亮着，就没什么过不去的。",
        "你阿禾的事……她自己会跟我说。",
        "三十年了，我就会干这个。"
      ],
      "C02": [
        "周伯的脾气，你们镇上人还不清楚吗。",
        "我签了。别问了。",
        "我不是回来吵架的。"
      ]
    }
  },
  "knowledgeCards": [],
  "art": {
    "sceneKeys": [
      "alley",
      "house",
      "tower"
    ],
    "prompts": {
      "alley": "A quiet southern Chinese town alley at night in 1999, an old painted navigation lamp on a wooden pole, demolition notice on the wall, wet stone slabs. . Semi-realistic environment concept art, painterly rendering, no people, no text",
      "house": "A spartan fisherman's cottage interior, enamel mug upside down on a table, cracked family photo on the wall, a half-open drawer. . Semi-realistic environment concept art, painterly rendering, no people, no text",
      "tower": "The top of a small lighthouse at night, a large rotating beacon lamp, neatly polished spare bulbs in a wooden box, iron stairs. . Semi-realistic environment concept art, painterly rendering, no people, no text",
      "vigil": "Lighthouse top at midnight, the beacon sweeping, three silhouettes' absence, wind. . Semi-realistic environment concept art, painterly rendering, no people, no text"
    }
  },
  "minCharacters": 2,
  "decisionDimensions": [
    "直面",
    "回避",
    "共情",
    "效率",
    "放手",
    "执念"
  ],
  "intro": {
    "kicker": "南屏镇 · 一九九九",
    "title": "守灯人",
    "text": "守了三十年航标灯的父亲，带着拆迁协议回来的女儿，和一个被叫回家劝架的发小——你。这一夜，灯是灭是亮，三个人的十年恩怨往哪个方向走，由你们的每一次开口决定。",
    "button": "走向巷口 →"
  },
  "storyPages": [
    {
      "type": "text",
      "chapter": "第一章 · 巷口初见",
      "lines": [
        {
          "t": "青石板路走到尽头，就是那盏灯。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "灯挂在木杆上，漆掉得差不多了，灯罩却擦得锃亮，亮得能照见人影。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "墙上是新刷的拆迁公告，红头文件在夜风里掀着角，哗啦，哗啦。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "你站在巷口，还没想好第一句话该说什么。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        }
      ],
      "bg": "alley.jpg"
    },
    {
      "type": "text",
      "chapter": "第一章 · 巷口初见",
      "lines": [
        {
          "t": "回来了。",
          "sp": "老周",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "他背对着你，手里一块布，一圈一圈地擦灯罩。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "站那儿做什么，风大。",
          "sp": "老周",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "三十年，他就这么擦过来的。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        }
      ],
      "bg": "alley.jpg"
    },
    {
      "type": "text",
      "chapter": "第一章 · 巷口初见",
      "lines": [
        {
          "t": "巷子另一头，阿禾拖着箱子过来。箱子轮子在青石板上磕得响。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "爸。",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "老周的手停了一下，又接着擦。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "我带了东西回来，您得看看。",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "她手里捏着一个牛皮纸袋，边角已经磨毛了。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        }
      ],
      "bg": "alley.jpg"
    },
    {
      "type": "choice",
      "chapter": "选择",
      "prompt": "三个人站在灯下，谁都不开口。你先说——",
      "options": [
        {
          "t": "周叔，这灯擦得真亮。",
          "ok": true,
          "bad": ""
        },
        {
          "t": "阿禾，协议的事明天再说。",
          "ok": false,
          "bad": "老周的手停了。他把布往灯杆上一搭：『明天？明天这灯就没了。』"
        },
        {
          "t": "我就是被叫回来劝架的。",
          "ok": false,
          "bad": "阿禾笑了一声：『劝架？你连站哪边都没想好。』"
        }
      ],
      "bg": "alley.jpg"
    },
    {
      "type": "text",
      "chapter": "第一章 · 巷口初见",
      "lines": [
        {
          "t": "亮不亮的，船看得见就行。",
          "sp": "老周",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "他把布叠成方块，塞进兜里。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "进屋吧。外头冷。",
          "sp": "老周",
          "pid": "C01",
          "mood": "calm"
        }
      ],
      "bg": "alley.jpg"
    },
    {
      "type": "text",
      "chapter": "第二章 · 三处旧地",
      "lines": [
        {
          "t": "屋子干净得过分。地扫过三遍，桌子抹过两遍，连灶台边沿都没有一点油星。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "桌上扣着一只搪瓷缸，缸口朝下，像扣着什么话没说。",
          "sp": null,
          "pid": null,
          "mood": "sad"
        },
        {
          "t": "我妈的缸。",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "嗯。",
          "sp": "老周",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "墙上那张全家福，玻璃裂了一道。从你站的位置看，正好裂在三个人中间。",
          "sp": null,
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "alley.jpg"
    },
    {
      "type": "text",
      "chapter": "第二章 · 三处旧地",
      "lines": [
        {
          "t": "抽屉半开着，里面压着什么东西，露出一角黄。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "那是什么？",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "没什么。",
          "sp": "老周",
          "pid": "C01",
          "mood": "tense"
        },
        {
          "t": "他伸手把抽屉推上，推得很轻，像怕碰碎什么。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        }
      ],
      "bg": "alley.jpg"
    },
    {
      "type": "choice",
      "chapter": "选择",
      "prompt": "抽屉里那角黄纸，你看清了。你要——",
      "options": [
        {
          "t": "装作没看见，把话岔开。",
          "ok": true,
          "bad": ""
        },
        {
          "t": "直接拉开抽屉。",
          "ok": false,
          "bad": "老周的手按在抽屉上，力气大得指节发白。『这是我家。』他说。屋里的空气一下子硬了。"
        },
        {
          "t": "问阿禾知不知道。",
          "ok": false,
          "bad": "阿禾摇头：『我十年没进过这屋。』她看着你，眼神里有点凉。"
        }
      ],
      "bg": "alley.jpg"
    },
    {
      "type": "text",
      "chapter": "第二章 · 三处旧地",
      "lines": [
        {
          "t": "铁梯八十级，一级一级往上，锈味混着海腥味。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "塔顶的航标灯比巷口那盏大十倍，玻璃罩里干干净净，一点灰都没有。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "您天天上来？",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "天天。",
          "sp": "老周",
          "pid": "C01",
          "mood": "calm"
        }
      ],
      "bg": "house.jpg"
    },
    {
      "type": "text",
      "chapter": "第二章 · 三处旧地",
      "lines": [
        {
          "t": "灯座旁一只木箱，掀开，里面整齐码着备用的灯泡。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "每一只都擦得亮，一只挨着一只，像排着队等人点名。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "灯这东西，坏一只就得换一只。不能等。",
          "sp": "老周",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "阿禾伸手碰了碰，又缩回去。",
          "sp": null,
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "house.jpg"
    },
    {
      "type": "text",
      "chapter": "第三章 · 各执一词",
      "lines": [
        {
          "t": "爸，公告贴到巷口了。下个月动工。",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "我知道。",
          "sp": "老周",
          "pid": "C01",
          "mood": "tense"
        },
        {
          "t": "您签了字，能拿两套。一套给您，一套……",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "一套给你。我知道。",
          "sp": "老周",
          "pid": "C01",
          "mood": "tense"
        },
        {
          "t": "他把木箱盖上，扣好搭扣。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        }
      ],
      "bg": "house.jpg"
    },
    {
      "type": "text",
      "chapter": "第三章 · 各执一词",
      "lines": [
        {
          "t": "您守了三十年，够了。",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "angry"
        },
        {
          "t": "船还得靠它进港。",
          "sp": "老周",
          "pid": "C01",
          "mood": "tense"
        },
        {
          "t": "现在有雷达，有定位，谁还看灯？",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "angry"
        },
        {
          "t": "灯亮着，屋里那口人就走得安心。",
          "sp": "老周",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "他说完这句，自己先愣住了。",
          "sp": null,
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "house.jpg"
    },
    {
      "type": "choice",
      "chapter": "选择",
      "prompt": "两个人都不说话了，都看着你。",
      "options": [
        {
          "t": "周叔，您答应过谁？",
          "ok": true,
          "bad": ""
        },
        {
          "t": "阿禾，你妈走的时候你在哪？",
          "ok": false,
          "bad": "阿禾的脸白了。『我在火车上。』她说，『我赶了一夜，没赶上。』她转身下了两级梯子。"
        },
        {
          "t": "这灯拆不拆，你们说了不算。",
          "ok": false,
          "bad": "『那谁说了算？』老周问，『你？』"
        }
      ],
      "bg": "house.jpg"
    },
    {
      "type": "text",
      "chapter": "第三章 · 各执一词",
      "lines": [
        {
          "t": "我答应过她，等她回来看灯。",
          "sp": "老周",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "他说得很慢，像在数铁梯的级数。",
          "sp": null,
          "pid": null,
          "mood": "sad"
        },
        {
          "t": "她走那年，灯是亮的。",
          "sp": "老周",
          "pid": "C01",
          "mood": "sad"
        }
      ],
      "bg": "house.jpg"
    },
    {
      "type": "text",
      "chapter": "第四章 · 和解三物",
      "lines": [
        {
          "t": "回到屋里，老周把搪瓷缸翻过来，倒了半缸热水，推到阿禾面前。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "你妈喝水，只认这只缸。",
          "sp": "老周",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "缸沿上有个小豁口，是磕的，磕了很多年，磨得圆了。",
          "sp": null,
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "house.jpg"
    },
    {
      "type": "text",
      "chapter": "第四章 · 和解三物",
      "lines": [
        {
          "t": "阿禾站到全家福前，看那道裂缝。",
          "sp": null,
          "pid": null,
          "mood": "sad"
        },
        {
          "t": "这玻璃什么时候裂的？",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "你走那天。",
          "sp": "老周",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "她没再问。",
          "sp": null,
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "house.jpg"
    },
    {
      "type": "text",
      "chapter": "第四章 · 和解三物",
      "lines": [
        {
          "t": "老周从木箱里取出一只灯泡，放在桌上。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "这只，是你妈挑的。她说这只亮。",
          "sp": "老周",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "灯泡在灯下转了个身，玻璃上没有一点指纹。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        }
      ],
      "bg": "tower.jpg"
    },
    {
      "type": "choice",
      "chapter": "选择",
      "prompt": "搪瓷缸、全家福、那只灯泡——你得让这一夜有个由头。",
      "options": [
        {
          "t": "把灯泡递回老周手里。",
          "ok": true,
          "bad": ""
        },
        {
          "t": "把搪瓷缸收进箱子。",
          "ok": false,
          "bad": "老周一把按住缸子。『这个不能收。』他说，声音低得吓人。"
        },
        {
          "t": "把全家福从墙上取下来。",
          "ok": false,
          "bad": "阿禾按住你的手：『别动它。』她说，『裂了也是它。』"
        }
      ],
      "bg": "tower.jpg"
    },
    {
      "type": "text",
      "chapter": "第五章 · 灯下之夜",
      "lines": [
        {
          "t": "后半夜起了风。窗纸响，巷口的灯晃。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "老周披上衣服就往外走。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "您去哪儿？",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "风大，得上去看看。",
          "sp": "老周",
          "pid": "C01",
          "mood": "tense"
        }
      ],
      "bg": "tower.jpg"
    },
    {
      "type": "text",
      "chapter": "第五章 · 灯下之夜",
      "lines": [
        {
          "t": "爸。",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "她站在门口，风把她的头发吹到脸上。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "我妈最后那晚，也是这样的风。",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "老周的手停在门框上。",
          "sp": null,
          "pid": null,
          "mood": "tense"
        }
      ],
      "bg": "tower.jpg"
    },
    {
      "type": "choice",
      "chapter": "选择",
      "prompt": "这句话，十年没人敢在他面前提。你要——",
      "options": [
        {
          "t": "让阿禾说下去。",
          "ok": true,
          "bad": ""
        },
        {
          "t": "拦住阿禾。",
          "ok": false,
          "bad": "阿禾甩开你的手：『你凭什么拦我？』她眼睛红了，『这十年，谁替我说过一句话？』"
        },
        {
          "t": "自己替老周解释。",
          "ok": false,
          "bad": "老周回头看你：『你不知道那晚。』他说，『别替我说话。』"
        }
      ],
      "bg": "tower.jpg"
    },
    {
      "type": "text",
      "chapter": "第五章 · 灯下之夜",
      "lines": [
        {
          "t": "那晚风大，船进不了港。您不能离塔。",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "我不能离塔。",
          "sp": "老周",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "等您天亮赶回去……",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "等我天亮赶回去，人已经凉了。",
          "sp": "老周",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "他说完，屋里静得能听见灯丝的嗡声。",
          "sp": null,
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "tower.jpg"
    },
    {
      "type": "text",
      "chapter": "第五章 · 灯下之夜",
      "lines": [
        {
          "t": "这话十年没人敢在我面前提。",
          "sp": "老周",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "你今天是头一个。",
          "sp": "老周",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "他看了阿禾很久，久到风都小了一阵。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "走吧，上去看看灯。",
          "sp": "老周",
          "pid": "C01",
          "mood": "calm"
        }
      ],
      "bg": "tower.jpg"
    },
    {
      "type": "text",
      "chapter": "第六章 · 天亮以后",
      "lines": [
        {
          "t": "八十级铁梯，三个人一级一级往上。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "塔顶的灯亮着，光扫过海面，一圈，又一圈。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "爸，协议我明天带走。",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "嗯。",
          "sp": "老周",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "灯……先留着。",
          "sp": "阿禾",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "嗯。",
          "sp": "老周",
          "pid": "C01",
          "mood": "calm"
        }
      ],
      "bg": "tower.jpg"
    },
    {
      "type": "text",
      "chapter": "第六章 · 天亮以后",
      "lines": [
        {
          "t": "天快亮的时候，风停了。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "巷口那盏灯还挂着，灯罩锃亮。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "墙上的红头文件被风掀了一夜，角卷了起来，字还在。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "这一夜，灯没灭。",
          "sp": null,
          "pid": null,
          "mood": "calm"
        }
      ],
      "bg": "tower.jpg"
    }
  ],
  "sceneRefs": {
    "alley": {
      "title": "巷口老灯",
      "line": "青石板路走到尽头，就是那盏灯。",
      "quote": "墙上是新刷的拆迁公告，红头文件在夜风里掀着角，哗啦，哗啦。",
      "image": "assets/alley.jpg"
    },
    "house": {
      "title": "守灯人的破屋",
      "line": "墙上那张全家福，玻璃裂了一道。",
      "quote": "从你站的位置看，正好裂在三个人中间。",
      "image": "assets/house.jpg"
    },
    "tower": {
      "title": "灯塔顶",
      "line": "塔顶的航标灯比巷口那盏大十倍。",
      "quote": "每一只都擦得亮，一只挨着一只，像排着队等人点名。",
      "image": "assets/tower.jpg"
    }
  },
  "storyDyad": [
    "老周",
    "阿禾"
  ]
};
  if (typeof module !== "undefined" && module.exports) module.exports = CASE;
  root.__CASE__ = CASE;
})(typeof globalThis !== "undefined" ? globalThis : this);

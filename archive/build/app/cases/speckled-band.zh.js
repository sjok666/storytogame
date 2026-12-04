/* cases/speckled-band.js — 由 scripts/build-worldpack.mjs 生成（勿手改）
 * 双环境：Node (module.exports) 与浏览器 (window.SpeckledCase)。
 */
(function (root) {
  "use strict";
  var CASE = {
  "meta": {
    "title": "斑点带子",
    "subtitle": "斯托克莫兰之夜",
    "source": "The Adventure of the Speckled Band (Arthur Conan Doyle)",
    "sourceUrl": "https://www.gutenberg.org/ebooks/1661",
    "license": "Public Domain (Gutenberg #1661)",
    "lineRefBase": "_sources/speckled-band.txt",
    "slug": "speckled-band"
  },
  "topics": {
    "whistle": {
      "fact": "whistle",
      "label": "凌晨三点的低哨",
      "line": "L252-256/L289-291",
      "answer": {
        "reply": "前几夜她总在凌晨三点醒来。她说有一声很低、很清晰的口哨——像有人隔着一层水在吹。我问她哪来的声音，她自己也说不清，也许隔壁，也许草坪。",
        "beat": "说到『口哨』两个字时，她停住了，手指无意识地绞紧了手帕。"
      }
    },
    "locked": {
      "fact": "locked",
      "label": "密室勘验结论",
      "line": "L330-338",
      "answer": {
        "reply": "门从里面闩上，窗是铁条百叶，每晚亲手闩死；烟囱窄，还钉着铁栅。我们锁门，是因为继父养的猎豹和狒狒整夜在庄园里游荡。",
        "beat": "她一样一样数，像在背一份写过很多遍的清单；数到『猎豹』时抬眼看了看我们。"
      }
    },
    "dying_words": {
      "fact": "dying_words",
      "label": "遗言与金属落物声",
      "line": "L301-304/L312-317",
      "answer": {
        "reply": "她扑进我怀里，喊的是——斑点带子。手指直直指向继父房间的方向。她右手攥着一截烧焦的火柴梗，左手是火柴盒。她点过灯，她看见了什么，可她没来得及说完。",
        "beat": "她的声音在『带子』两个字上碎掉了；攥着手帕的指节泛白。"
      }
    },
    "move": {
      "fact": "move",
      "label": "被要求搬进旧房",
      "line": "L373-384",
      "answer": {
        "reply": "西墙说要修缮，工人把我的墙凿穿了。我不得不搬进姐姐的房间——睡她的床，睡在害死她的那张床上。昨夜凌晨三点，那声口哨又响了。就在墙里。",
        "beat": "说到『她的床』时，她的脸白了一层；『墙里』两个字几乎听不见。"
      }
    }
  },
  "requiredFacts": [
    "whistle",
    "locked",
    "dying_words"
  ],
  "autoFacts": [
    "roylott_threat"
  ],
  "locations": {
    "grounds": {
      "name": "庄园草坪·外观",
      "hotspots": [
        "scaffold",
        "shutters",
        "gipsy",
        "animals"
      ],
      "desc": "西墙搭着脚手架，说是修缮，可那侧墙面并无裂痕。铁条百叶窗从外反锁，庄园边缘有吉普赛人的营火，草坪上偶有掠影游走。",
      "exits": [
        "helenroom"
      ],
      "arriveText": "石板路走到头就是庄园。西墙的脚手架、铁条百叶、草坪尽头的营火——都在眼前。",
      "companion": "C01",
      "hotspotsMeta": {
        "scaffold": {
          "x": 27,
          "y": 30,
          "w": 12,
          "h": 30
        },
        "shutters": {
          "x": 57,
          "y": 27,
          "w": 18,
          "h": 20
        },
        "walls": {
          "x": 76,
          "y": 8,
          "w": 18,
          "h": 28
        },
        "gipsy": {
          "x": 6,
          "y": 74,
          "w": 20,
          "h": 18
        },
        "animals": {
          "x": 80,
          "y": 76,
          "w": 16,
          "h": 18
        }
      }
    },
    "helenroom": {
      "name": "海伦房（案发房）",
      "hotspots": [
        "vent",
        "rope",
        "bed",
        "walls"
      ],
      "desc": "案发的卧室。床沿着墙钉死在地板上，床头垂着一根铃绳，墙高处有一方通风口——通风口不朝屋外，而是朝着隔壁。",
      "exits": [
        "grounds",
        "roylottroom"
      ],
      "arriveText": "走廊尽头的案发卧室。床、铃绳、通风口——朱莉娅死去的那间房。",
      "companion": "C01",
      "hotspotsMeta": {
        "bed": {
          "x": 34,
          "y": 46,
          "w": 40,
          "h": 48
        },
        "rope": {
          "x": 65,
          "y": 2,
          "w": 11,
          "h": 48
        },
        "vent": {
          "x": 78,
          "y": 1,
          "w": 21,
          "h": 17
        },
        "walls": {
          "x": 40,
          "y": 18,
          "w": 24,
          "h": 30
        }
      }
    },
    "roylottroom": {
      "name": "罗伊洛特房",
      "hotspots": [
        "safe",
        "milk",
        "whipcord",
        "chair",
        "docs"
      ],
      "desc": "罗伊洛特医生的房间。一只沉重的铁保险柜，柜顶搁着一碟牛奶，一条打了活圈的狗鞭，木椅面上有站踩的痕迹，抽屉里压着母亲的遗嘱。",
      "exits": [
        "helenroom"
      ],
      "arriveText": "隔壁的书房。铁保险柜、柜顶的牛奶碟、打成活圈的狗鞭——每样都在替某件看不见的东西作证。",
      "companion": "C01",
      "hotspotsMeta": {
        "safe": {
          "x": 45,
          "y": 14,
          "w": 28,
          "h": 58
        },
        "milk": {
          "x": 33,
          "y": 59,
          "w": 12,
          "h": 10
        },
        "whipcord": {
          "x": 62,
          "y": 71,
          "w": 25,
          "h": 18
        },
        "chair": {
          "x": 71,
          "y": 38,
          "w": 22,
          "h": 56
        },
        "docs": {
          "x": 10,
          "y": 60,
          "w": 18,
          "h": 16
        }
      }
    }
  },
  "initialLocation": "grounds",
  "clues": {
    "scaffold": {
      "title": "西墙脚手架",
      "core": false,
      "line": "L373-384",
      "note": "脚手架搭在西墙上，木板还没拆。",
      "inspect": "脚手架后的墙面完好无损——砖缝整齐，没有任何施工痕迹。",
      "quote": {
        "text": "spring. Two days ago some repairs were started in the west wing of the building, and my bedroom wall has been pierced, so that I have had to move into the chamber in which my sister died, and to sleep in the very bed in……",
        "line": "L373-384"
      }
    },
    "shutters": {
      "title": "铁条百叶窗",
      "core": false,
      "line": "L664-671",
      "note": "铁条百叶从外焊死在窗框上，锈迹与石墙同色。",
      "inspect": "从外撬不动——铁条实心，石框完好。",
      "quote": {
        "text": "Miss Stoner did so, and Holmes, after a careful examination through the open window, endeavoured in every way to force the shutter open, but without success. There was no slit through which a knife could be passed to……",
        "line": "L664-671"
      }
    },
    "gipsy": {
      "title": "吉普赛营地",
      "core": false,
      "line": "L188-192",
      "note": "草坪尽头的灌木地有营火余烬，几块斑点头巾晾在绳上。",
      "inspect": "营地里的人整夜在草坪那头——离这间卧室隔着整栋侧翼。",
      "quote": {
        "text": "friends at all save the wandering gipsies, and he would give these vagabonds leave to encamp upon the few acres of bramble-covered land which represent the family estate, and would accept in return the hospitality of……",
        "line": "L188-192"
      }
    },
    "animals": {
      "title": "游荡的猎豹狒狒",
      "core": false,
      "line": "L192-195",
      "note": "泥地上有爪印，树上挂着被扯断的藤蔓。",
      "inspect": "猎豹和狒狒夜夜游荡——但爪印到草坪为止，没进过屋。",
      "quote": {
        "text": "weeks on end. He has a passion also for Indian animals, which are sent over to him by a correspondent, and he has at this moment a cheetah and a baboon, which wander freely over his grounds and are feared by the……",
        "line": "L192-195"
      }
    },
    "vent": {
      "title": "通往邻室的通风口",
      "core": true,
      "line": "L718-727",
      "note": "墙高处有一方浅色的新开口，里面是黑的。边缘的木料比老墙新得多。",
      "inspect": "它不朝室外——手伸进去，能感到隔壁书房的空气。这墙是通着的。",
      "quote": {
        "text": "“No, it is not even attached to a wire. This is very interesting. You can see now that it is fastened to a hook just above where the little opening for the ventilator is.” “How very absurd! I never noticed that before.”……",
        "line": "L718-727"
      }
    },
    "rope": {
      "title": "不连线的假铃绳",
      "core": true,
      "line": "L714-720",
      "note": "一根粗铃绳垂在床头，绳穗散开搭在枕上。试着拽了拽——纹丝不动。",
      "inspect": "绳顶只挂着一只光秃秃的钩子——它根本没连任何铃线。一根不响的『铃绳』，为什么要垂在枕头上？",
      "quote": {
        "text": "“Why, it’s a dummy,” said he. “Won’t it ring?” “No, it is not even attached to a wire. This is very interesting. You can see now that it is fastened to a hook just above where the little opening for the ventilator is.”",
        "line": "L714-720"
      }
    },
    "bed": {
      "title": "钳死在地板的床",
      "core": true,
      "line": "L910-920",
      "note": "床沿贴墙放着。蹲下看床脚——金属箍件把它固定死在地板上。",
      "inspect": "四只床脚全有箍件和螺痕。这张床挪不动一寸——也永远停在现在的位置上。",
      "quote": {
        "text": "“Did you observe anything very peculiar about that bed?” “No.” “It was clamped to the floor. Did you ever see a bed fastened like that before?” “I cannot say that I have.” “The lady could not move her bed. It must……",
        "line": "L910-920"
      },
      "unlocksFact": "move"
    },
    "walls": {
      "title": "实心墙与地板",
      "core": false,
      "line": "L330-338",
      "note": "敲击墙板与地板，声音发实。",
      "inspect": "透镜下看不到缝隙或暗门——这间房的墙是实心的。",
      "quote": {
        "text": "satisfactory cause of death. My evidence showed that the door had been fastened upon the inner side, and the windows were blocked by old-fashioned shutters with broad iron bars, which were secured every night. The walls……",
        "line": "L330-338"
      }
    },
    "safe": {
      "title": "铁保险柜",
      "core": true,
      "line": "L748-755",
      "note": "厚重的铁保险柜，漆皮剥落，锁孔磨得发亮。",
      "inspect": "试着开合柜门——很沉，关上时有一声很沉的金属响。这个声音你好像在哪里听过。",
      "quote": {
        "text": "“What’s in here?” he asked, tapping the safe. “My stepfather’s business papers.” “Oh! you have seen inside, then?” “Only once, some years ago. I remember that it was full of papers.”",
        "line": "L748-755"
      }
    },
    "milk": {
      "title": "柜顶一碟牛奶",
      "core": true,
      "line": "L748-763",
      "note": "铁柜顶上搁着一只白瓷碟，里面是新鲜牛奶。",
      "inspect": "家里不养猫。这碟奶是给谁的？",
      "quote": {
        "text": "“What’s in here?” he asked, tapping the safe. “My stepfather’s business papers.” “Oh! you have seen inside, then?” “Only once, some years ago. I remember that it was full of papers.” “There isn’t a cat in it, for……",
        "line": "L748-763"
      }
    },
    "whipcord": {
      "title": "结成活圈的狗鞭",
      "core": true,
      "line": "L774-776",
      "note": "床角挂一条狗鞭，鞭梢被打成一个小而整齐的活圈。",
      "inspect": "活圈的收口手法很内行——这不是装饰，是用惯的tool。",
      "quote": {
        "text": "The object which had caught his eye was a small dog lash hung on one corner of the bed. The lash, however, was curled upon itself and tied so as to make a loop of whipcord.",
        "line": "L774-776"
      }
    },
    "chair": {
      "title": "椅面上的站痕",
      "core": true,
      "line": "L768-771",
      "note": "一把木椅，座面的漆色磨白了。",
      "inspect": "座面有反复站踩的磨痕——有人常站在这把椅子上，够墙高处的东西。",
      "quote": {
        "text": "in front of the wooden chair and examined the seat of it with the greatest attention. “Thank you. That is quite settled,” said he, rising and putting his",
        "line": "L768-771"
      }
    },
    "docs": {
      "title": "母亲遗嘱与行市",
      "core": true,
      "line": "L545-554",
      "note": "抽屉里压着印度来信与一份母亲遗嘱的抄件。",
      "unlocksFact": "motive",
      "inspect": "信是订购野兽的往来函件。遗嘱抄件上，年金条款被人用铅笔圈过。",
      "quote": {
        "text": "“I have seen the will of the deceased wife,” said he. “To determine its exact meaning I have been obliged to work out the present prices of the investments with which it is concerned. The total income, which at the time……",
        "line": "L545-554"
      }
    }
  },
  "chainSlots": [
    {
      "key": "signal",
      "label": "夜间信号",
      "accept": [
        "whistle"
      ]
    },
    {
      "key": "weapon",
      "label": "凶器身份",
      "accept": [
        "dying_words"
      ]
    },
    {
      "key": "passage",
      "label": "通道",
      "accept": [
        "vent"
      ]
    },
    {
      "key": "bridge",
      "label": "桥梁",
      "accept": [
        "rope"
      ]
    },
    {
      "key": "anchor",
      "label": "定位",
      "accept": [
        "bed"
      ]
    },
    {
      "key": "control",
      "label": "驯养操控",
      "accept": [
        "milk",
        "whipcord",
        "chair",
        "k_snake_handling"
      ]
    },
    {
      "key": "metal",
      "label": "金属声",
      "accept": [
        "safe"
      ]
    },
    {
      "key": "motive",
      "label": "动机",
      "accept": [
        "motive",
        "docs",
        "k_married_money"
      ]
    }
  ],
  "rejectReasons": {
    "gipsy": "吉普赛人只是被恐惧放大的影子，与密室里的物理通道无关。",
    "animals": "猎豹与狒狒能解释草坪上的掠影，却进不了铁条封死的房间。",
    "shutters": "百叶从外反锁——它排除了外来者，本身不是凶器链的一环。",
    "walls": "实心墙与地板同样是排除项：它告诉你危险从何而来，不是‘怎么来’。",
    "scaffold": "脚手架是搬房的借口，属动机布局，不填在手法环节。",
    "locked": "‘密室成立’是前提，不是某一环节的答案。",
    "move": "‘被要求搬房’属布局，不是夜间机关的某一环。",
    "roylott_threat": "他的恐吓证明他在意此案，但不解释任何一环手法。"
  },
  "keyEvidence": [
    "dying_words",
    "vent",
    "rope"
  ],
  "vigil": {
    "beats": [
      {
        "beat": 1,
        "choices": [
          "stay",
          "leave"
        ],
        "transitions": {
          "stay": {
            "goBeat": 2
          },
          "leave": {
            "ending": "abandon"
          }
        },
        "narr": "午夜将至。两年前的今夜，朱莉娅就是在这面墙后听着低哨死去的。你可以留在这庄园里守着她——也可以相信那一夜不会重演，按原计划离开。",
        "choiceMeta": {
          "stay": {
            "label": "留下 · 今夜守着她 →",
            "dimensions": [
              {
                "dimension": "责任vs侥幸",
                "side": "责任"
              }
            ]
          },
          "leave": {
            "label": "离开 · 按原计划回旅馆",
            "dimensions": [
              {
                "dimension": "责任vs侥幸",
                "side": "侥幸"
              }
            ]
          }
        },
        "ref": "julia-death"
      },
      {
        "beat": 2,
        "auto": true,
        "next": [
          "continue"
        ],
        "transitions": {
          "continue": {
            "goBeat": 3
          }
        },
        "narr": "你让海伦回自己原来的房间，独自坐进这间死过人的卧室。熄了灯，黑暗像水一样漫上来。手杖搁在膝头。",
        "choiceMeta": {
          "continue": {
            "label": "继续守 →"
          }
        }
      },
      {
        "beat": 3,
        "auto": true,
        "next": [
          "continue"
        ],
        "transitions": {
          "continue": {
            "goBeat": 4
          }
        },
        "narr": "钟楼敲过十二下。庄园死一般静，只有偶尔一声远处的犬吠。你盯着那面墙——通风口就在那上头。",
        "choiceMeta": {
          "continue": {
            "label": "继续守 →"
          }
        }
      },
      {
        "beat": 4,
        "choices": [
          "continue",
          "light_now"
        ],
        "transitions": {
          "continue": {
            "goBeat": 5
          },
          "light_now": {
            "ending": "night_light"
          }
        },
        "choiceMeta": {
          "note": "守夜拍4的选项补决策维度标签（进入 ChoiceRecord 与画像）",
          "strike": {
            "dimensions": [
              {
                "dimension": "勇气vs谨慎",
                "side": "勇气"
              },
              {
                "dimension": "证据vs直觉",
                "side": "证据"
              }
            ]
          },
          "pull": {
            "dimensions": [
              {
                "dimension": "勇气vs谨慎",
                "side": "鲁莽"
              }
            ]
          },
          "light": {
            "dimensions": [
              {
                "dimension": "证据vs直觉",
                "side": "直觉"
              }
            ]
          },
          "wait": {
            "dimensions": [
              {
                "dimension": "勇气vs谨慎",
                "side": "谨慎"
              }
            ]
          },
          "light_now": {
            "dimensions": [
              {
                "dimension": "勇气vs谨慎",
                "side": "谨慎"
              }
            ],
            "label": "现在就点灯查看"
          },
          "continue": {
            "dimensions": [],
            "label": "继续守 →"
          }
        },
        "narr": "通风口的方向，忽然透出一线极淡的光，又灭了。紧接着，是一声极轻的、金属般的响动，从隔壁传来。有什么，正在准备。"
      },
      {
        "beat": 5,
        "choices": [
          "strike",
          "pull",
          "light",
          "wait"
        ],
        "gate": {
          "choice": "strike",
          "requiresKey": true
        },
        "transitions": {
          "strike": {
            "ending": "true"
          },
          "pull": {
            "ending": "bad"
          },
          "light": {
            "ending": "night_light"
          },
          "wait": {
            "ending": "night_wait"
          }
        },
        "choiceMeta": {
          "note": "守夜拍4的选项补决策维度标签（进入 ChoiceRecord 与画像）",
          "strike": {
            "dimensions": [
              {
                "dimension": "勇气vs谨慎",
                "side": "勇气"
              },
              {
                "dimension": "证据vs直觉",
                "side": "证据"
              }
            ],
            "label": "用手杖朝铃绳猛击"
          },
          "pull": {
            "dimensions": [
              {
                "dimension": "勇气vs谨慎",
                "side": "鲁莽"
              }
            ],
            "label": "拉动床头的铃绳"
          },
          "light": {
            "dimensions": [
              {
                "dimension": "证据vs直觉",
                "side": "直觉"
              }
            ],
            "label": "点亮提灯照向声源"
          },
          "wait": {
            "dimensions": [
              {
                "dimension": "勇气vs谨慎",
                "side": "谨慎"
              }
            ],
            "label": "按住恐惧，继续等"
          },
          "light_now": {
            "dimensions": [
              {
                "dimension": "勇气vs谨慎",
                "side": "谨慎"
              }
            ]
          },
          "continue": {
            "dimensions": []
          }
        },
        "narr": "一声低低的哨响，划破黑暗。铃绳那头，传来某种活物滑动的、细微的窸窣——它正顺着绳子下来，朝枕头的方向。就是现在。",
        "lockHint": "「挥杖」需要你先读懂这声音——遗言、通风口、那根不连线的绳。"
      }
    ]
  },
  "endings": {
    "true": {
      "type": "TRUE",
      "title": "斑点带子",
      "restore": 100,
      "closing": "你读懂了这间屋子：低哨、通风口、不连线的假铃绳、钳死的床，全部指向同一件事。你挥杖击退了它，它循原路退回，反噬了放它出来的人。"
    },
    "bad": {
      "type": "BAD",
      "title": "引蛇入室",
      "restore": 25,
      "closing": "你拉动了那根铃绳。而它从来不通向任何仆人——你亲手把死亡引到了枕边。"
    },
    "night_light": {
      "type": "NORMAL",
      "title": "未竟之夜·灯",
      "restore": 55,
      "closing": "你守住了这一夜，海伦活了下来——但灯光惊动了隔壁，真相缩回了黑暗里，只留下一半。"
    },
    "night_wait": {
      "type": "NORMAL",
      "title": "未竟之夜·守",
      "restore": 45,
      "closing": "你守住了这一夜，海伦活了下来——但你并未完全看穿这间屋子的机关。真相的一角，仍留在黑暗里。"
    },
    "abandon": {
      "type": "BAD",
      "title": "第二天，噩耗传来",
      "restore": 0,
      "closing": "你离开了庄园。那一夜，低哨再次响起……第二天清晨，海伦·斯托纳被发现死在那张钳死的床上。没有你在场的证词，没有可验的现场——你能解开的谜，永远失去了谜面。"
    }
  },
  "defaultEnding": "night_wait",
  "characters": [
    {
      "name": "夏洛克·福尔摩斯",
      "role": "detective",
      "portrait": "冷静敏锐的咨询侦探，善于从微小物证还原完整因果。",
      "appearancePrompt": "Victorian consulting detective, lean silhouette, sharp eyes, dark tailored coat, deerstalker, studio portrait",
      "sheetPrompt": "Victorian gothic etching character sheet, lean consulting detective, dark tailored coat, front side back views",
      "bible": {
        "identity": "贝克街的咨询侦探，玩家的搭档",
        "personality": {
          "traits": [
            "敏锐",
            "克制",
            "犀利的幽默"
          ],
          "values": [
            "真相",
            "智力的乐趣"
          ],
          "contradictions": "斥责情绪干扰却又为当事人冒险"
        },
        "speech": {
          "style": "句子极省，问话直指缺口",
          "favoritePatterns": [
            "排除法陈述",
            "以观察开场"
          ],
          "avoidPatterns": [
            "长篇说教",
            "情绪安慰"
          ]
        },
        "motivation": {
          "surfaceGoal": "破案",
          "deepGoal": "阻止一场看得见倒计时的死亡",
          "fear": "重蹈吉普赛误判（L1084-L1090）"
        },
        "arc": "从听取陈述到把推理权交给玩家，最后在黑暗中亲手挥杖"
      },
      "knowledge": {
        "knownFacts": [
          "f_locked_room",
          "f_whistle",
          "f_clang",
          "f_dying_words",
          "f_match",
          "f_motive",
          "f_repairs",
          "f_gipsy_scarf",
          "f_beasts",
          "f_roylott_warned"
        ],
        "suspectedFacts": [
          "f_vent",
          "f_bellrope",
          "f_bed"
        ],
        "unknownFacts": [
          "f_snake",
          "f_whistle_meaning"
        ],
        "secrets": []
      },
      "relationships": {
        "C01": {
          "trust": 4,
          "affection": 2,
          "fear": 0,
          "resentment": 0,
          "suspicion": 0
        },
        "C04": {
          "trust": 6,
          "affection": 5,
          "fear": 0,
          "resentment": 0,
          "suspicion": 0
        }
      },
      "id": "C02",
      "persona": {
        "gender": "男",
        "ageRange": "三十多岁",
        "identity": "贝克街的咨询侦探，本案的操盘者",
        "appearance": "精瘦挺拔，目光是一次快速而全面的扫视；着深色礼服大衣，随身一副旧镜头刮痕的单片眼镜与细长手杖。",
        "personality": [
          "敏锐",
          "克制",
          "犀利的幽默",
          "对无聊深恶痛绝"
        ],
        "temperament": "语速平稳、句子极省，问话短促而每句都指向陈述的缺口；面对威胁时以礼貌包裹锋芒。",
        "motivation": "案件本身的趣味，以及阻止一场看得见倒计时的死亡。",
        "arc": "从听取陈述到把推理权交给玩家，最后在黑暗中亲手挥出那一杖",
        "relationships": [
          {
            "name": "海伦·斯托纳",
            "relation": "受理的当事人"
          },
          {
            "name": "约翰·华生",
            "relation": "同住的搭档与记录者"
          },
          {
            "name": "格里姆斯比·罗伊洛特",
            "relation": "当面宣战的对手"
          }
        ],
        "evidence": [
          "one of his quick, all-comprehensive glances.",
          "the steel poker and, with a sudden effort, straightened it out again.",
          "I shall be happy to devote the same care to your case"
        ]
      },
      "voice": {
        "timbre": "沉稳偏低、快而清晰",
        "pace": "快"
      }
    },
    {
      "name": "约翰·华生",
      "role": "witness",
      "portrait": "忠诚克制的医生与记录者，在危险现场保持观察与同理心。",
      "appearancePrompt": "Victorian military doctor, neat moustache, warm attentive eyes, brown waistcoat, studio portrait",
      "sheetPrompt": "Victorian gothic etching character sheet, military doctor and narrator, brown waistcoat, front side back views",
      "bible": {
        "identity": "退伍军医，记录者与同伴",
        "personality": {
          "traits": [
            "可靠",
            "务实"
          ],
          "values": [
            "情义"
          ],
          "contradictions": "怕危险却从不缺席"
        },
        "speech": {
          "style": "温和安定，句子短而准",
          "favoritePatterns": [
            "医生式追问"
          ],
          "avoidPatterns": [
            "炫技"
          ]
        },
        "motivation": {
          "surfaceGoal": "陪朋友办完案子",
          "deepGoal": "把每件事记下来",
          "fear": "无能为力"
        },
        "arc": "把玩家的观察转写为现场记录"
      },
      "knowledge": {
        "knownFacts": [
          "f_locked_room",
          "f_whistle",
          "f_clang",
          "f_dying_words",
          "f_match",
          "f_motive",
          "f_beasts"
        ],
        "suspectedFacts": [
          "f_repairs"
        ],
        "unknownFacts": [
          "f_vent",
          "f_bellrope",
          "f_bed",
          "f_snake",
          "f_whistle_meaning"
        ],
        "secrets": []
      },
      "relationships": {
        "C02": {
          "trust": 6,
          "affection": 5,
          "fear": 0,
          "resentment": 0,
          "suspicion": 0
        }
      },
      "id": "C04",
      "persona": {
        "gender": "男",
        "ageRange": "三十多岁",
        "identity": "退伍军医，侦探的搭档与记录者",
        "appearance": "体格敦实，着深色便服大衣；口袋里总有一本摊开的笔记与一支铅笔，必要时是一把左轮手枪。",
        "personality": [
          "可靠",
          "好奇",
          "务实",
          "重情义"
        ],
        "temperament": "语气温和安定，问话比侦探少而比侦探暖；记录时句子短而准。",
        "motivation": "陪朋友把案子做完，也把每件事原原本本记下来。",
        "arc": "把玩家的观察转写为现场记录，是证据墙与原文回看的叙述锚点",
        "relationships": [
          {
            "name": "夏洛克·福尔摩斯",
            "relation": "同住的挚友与搭档"
          },
          {
            "name": "海伦·斯托纳",
            "relation": "受他照料的当事人"
          }
        ],
        "evidence": [
          "my intimate friend and associate, Dr. Watson",
          "I took out my revolver and laid it on the corner of the table.",
          "How shall I ever forget that dreadful vigil?"
        ]
      },
      "voice": {
        "timbre": "温和沉稳的中年男声",
        "pace": "中等"
      }
    },
    {
      "name": "海伦·斯托纳",
      "role": "victim",
      "portrait": "因姐姐死亡而惊惧求助的年轻女子，坚强中带着迫切。",
      "appearancePrompt": "Victorian young woman, pale worried expression, modest dark dress, lace collar, studio portrait",
      "sheetPrompt": "Victorian gothic etching character sheet, anxious Victorian heiress, modest dark dress, front side back views",
      "bible": {
        "identity": "萨里郡斯托克莫兰庄园的继女，孪生姐妹中的幸存者",
        "personality": {
          "traits": [
            "惊惶",
            "隐忍",
            "忠厚"
          ],
          "values": [
            "家人",
            "活下去"
          ],
          "contradictions": "明知继父危险仍不忍指认"
        },
        "speech": {
          "style": "低声、精确、先顾虑继父耳目",
          "favoritePatterns": [
            "先道歉再开口",
            "用时间与声响描述事件"
          ],
          "avoidPatterns": [
            "直接指控",
            "夸张修辞"
          ]
        },
        "motivation": {
          "surfaceGoal": "查清姐姐死因，安全活到春天婚礼",
          "deepGoal": "离开这座庄园",
          "fear": "被继父发现她向外求救"
        },
        "arc": "从被恐惧吞没的求助者，到敢把性命交到调查者手里的证人"
      },
      "knowledge": {
        "knownFacts": [
          "f_locked_room",
          "f_whistle",
          "f_clang",
          "f_dying_words",
          "f_match",
          "f_repairs",
          "f_gipsy_scarf",
          "f_beasts"
        ],
        "suspectedFacts": [
          "f_motive"
        ],
        "unknownFacts": [
          "f_vent",
          "f_bellrope",
          "f_bed",
          "f_snake",
          "f_whistle_meaning"
        ],
        "secrets": []
      },
      "relationships": {
        "C02": {
          "trust": 5,
          "affection": 3,
          "fear": 0,
          "resentment": 0,
          "suspicion": 1
        },
        "C03": {
          "trust": 0,
          "affection": 0,
          "fear": 5,
          "resentment": 3,
          "suspicion": 2
        }
      },
      "id": "C01",
      "persona": {
        "gender": "女",
        "ageRange": "三十岁上下",
        "identity": "萨里郡斯托克莫兰庄园的继女，孪生姐妹中的幸存者",
        "appearance": "面色灰败，眼神惊惶不定，像被追猎的动物；三十岁的面容，头发却已提前花白。黑色旅行装裹身，厚面纱垂落；左腕有四指一拇指印成的五点青紫，被黑色蕾丝袖口半掩。",
        "personality": [
          "惊惶",
          "隐忍",
          "忠厚",
          "敢于求救"
        ],
        "temperament": "说话声音很低，句句先顾虑继父的耳目；陈述精确到时辰与声响，是恐惧磨出来的记忆。信任建立后全然交托，指令一步不错地执行。",
        "motivation": "活到春天婚礼那天——她需要一个能替她看清那间屋子的人。",
        "arc": "从被恐惧吞没的求助者，到敢按指令换回死亡之床旁、把性命交到调查者手里的证人",
        "relationships": [
          {
            "name": "夏洛克·福尔摩斯",
            "relation": "托付性命的侦探"
          },
          {
            "name": "格里姆斯比·罗伊洛特",
            "relation": "威慑并操纵她的继父"
          },
          {
            "name": "朱莉娅·斯托纳",
            "relation": "孪生姐姐，两年前亡故"
          },
          {
            "name": "约翰·华生",
            "relation": "在场的医生与记录者"
          }
        ],
        "evidence": [
          "like those of some hunted animal.",
          "her hair was shot with premature grey",
          "Five little livid spots",
          "She died just two years ago"
        ]
      },
      "voice": {
        "timbre": "轻而发紧的年轻女声",
        "pace": "偏慢"
      }
    },
    {
      "name": "格里姆斯比·罗伊洛特",
      "role": "culprit",
      "portrait": "暴躁而强势的乡绅医生，借威吓与控制维持自己的利益。",
      "appearancePrompt": "Victorian country physician, broad imposing frame, heavy moustache, worn coat, stern expression, studio portrait",
      "sheetPrompt": "Victorian gothic etching character sheet, imposing country physician, worn coat, front side back views",
      "bible": {
        "identity": "庄园主人，曾在印度行医的医生，继父",
        "personality": {
          "traits": [
            "暴烈",
            "精于算计"
          ],
          "values": [
            "金钱",
            "控制"
          ],
          "contradictions": "恐吓毫不掩饰，杀机却藏得极深"
        },
        "speech": {
          "style": "咆哮与冷静交替",
          "favoritePatterns": [
            "威胁性拖长尾音"
          ],
          "avoidPatterns": [
            "解释自己"
          ]
        },
        "motivation": {
          "surfaceGoal": "阻止调查",
          "deepGoal": "保住两个继女名下的年金",
          "fear": "罪行暴露"
        },
        "arc": "以威慑与修缮借口阻止调查，最终被自己放出的凶器反噬"
      },
      "knowledge": {
        "knownFacts": [
          "f_locked_room",
          "f_vent",
          "f_bellrope",
          "f_bed",
          "f_snake",
          "f_motive",
          "f_roylott_warned"
        ],
        "suspectedFacts": [],
        "unknownFacts": [],
        "secrets": [
          "f_snake"
        ]
      },
      "relationships": {
        "C01": {
          "trust": 0,
          "affection": 0,
          "fear": 0,
          "resentment": 4,
          "suspicion": 5
        }
      },
      "id": "C03",
      "persona": {
        "gender": "男",
        "ageRange": "五十岁上下",
        "identity": "斯托克莫兰庄园的主人，曾在印度行医的医生",
        "appearance": "高得礼帽擦到门楣、宽得堵满门框；黑礼帽、长礼服、高绑腿，手里甩着猎鞭。满脸千沟万壑的皱纹，被太阳晒成焦黄；深陷的黄浊眼睛，高而薄的少肉鼻梁，活像一头凶猛的老猛禽。",
        "personality": [
          "暴烈",
          "精于算计",
          "报复心重",
          "对金钱窘迫极度敏感"
        ],
        "temperament": "咆哮与冷静交替出现，威胁从不掩饰；被戳到软肋时反而放慢语速，一字一字压出来。",
        "motivation": "保住两个继女名下的年金——任何一场婚姻都是他的破产通知书。",
        "arc": "以威慑与修缮借口阻止调查，最终被自己放出的凶器反噬",
        "relationships": [
          {
            "name": "海伦·斯托纳",
            "relation": "受他威慑的继女"
          },
          {
            "name": "朱莉娅·斯托纳",
            "relation": "死于非命的继女"
          },
          {
            "name": "夏洛克·福尔摩斯",
            "relation": "当面警告过的侦探"
          }
        ],
        "evidence": [
          "So tall was he that his hat actually brushed the cross bar",
          "the resemblance to a fierce old bird",
          "seized the poker, and bent it into a curve with his huge brown hands."
        ]
      },
      "voice": {
        "timbre": "低哑粗粝",
        "pace": "忽快忽慢"
      }
    },
    {
      "name": "朱莉娅·斯托纳",
      "role": "victim",
      "portrait": "案件中已故的姐姐，她留下的临终细节成为破解密室的钥匙。",
      "appearancePrompt": "Victorian young woman, graceful pale face, white nightdress, solemn archival portrait",
      "sheetPrompt": "Victorian gothic etching character sheet, deceased Victorian woman in nightdress, front side back views",
      "bible": {
        "identity": "亡者，只存在于证词与遗言中",
        "personality": {
          "traits": [
            "温柔",
            "轻信"
          ],
          "values": [
            "妹妹",
            "新生活"
          ],
          "contradictions": "夜醒敏感却毫无防备"
        },
        "speech": {
          "style": "轻快爱笑（回忆中）",
          "favoritePatterns": [],
          "avoidPatterns": []
        },
        "motivation": {
          "surfaceGoal": "春天出嫁",
          "deepGoal": "离开庄园",
          "fear": "黑夜里的声音"
        },
        "arc": "以一句遗言贯穿全案，守夜之夜她的死因被完整还原"
      },
      "knowledge": {
        "knownFacts": [
          "f_whistle",
          "f_clang"
        ],
        "suspectedFacts": [
          "f_snake"
        ],
        "unknownFacts": [
          "f_vent",
          "f_bellrope"
        ],
        "secrets": []
      },
      "relationships": {
        "C01": {
          "trust": 6,
          "affection": 6,
          "fear": 0,
          "resentment": 0,
          "suspicion": 0
        }
      },
      "id": "C05",
      "persona": {
        "gender": "女",
        "ageRange": "终年三十岁",
        "identity": "斯托克莫兰庄园的继女，婚礼前两周暴卒",
        "appearance": "与海伦是孪生姐妹，同样的面容；三十岁头发已开始花白。最后一次被人看见时穿着睡裙，右手攥着烧焦的火柴梗，左手是火柴盒。",
        "personality": [
          "温柔",
          "轻信",
          "夜醒敏感"
        ],
        "temperament": "在证词的转述里语调轻快而爱笑；唯独临终那句喊声，被目击者描述为永远忘不掉的声音。",
        "motivation": "盼着春天出嫁，离开这座庄园。",
        "arc": "以一句遗言贯穿全案，守夜之夜她的死因被完整还原",
        "relationships": [
          {
            "name": "海伦·斯托纳",
            "relation": "孪生妹妹，目击她死亡"
          },
          {
            "name": "格里姆斯比·罗伊洛特",
            "relation": "名义上的保护人，实际凶手"
          }
        ],
        "evidence": [
          "her hair had already begun to whiten",
          "It was the band! The speckled band!",
          "charred stump of a match"
        ]
      },
      "voice": {
        "timbre": "清亮但气声很重",
        "pace": "轻快"
      }
    }
  ],
  "art": {
    "styleAnchor": "Victorian gothic etching, sepia tone, candlelit, moody, no people, no snakes, no text",
    "prompts": {
      "grounds": "Victorian manor grounds, scaffold against stone wall, iron shutters, overgrown lawn, candlelit gothic etching, no people, no snakes, no text",
      "helenroom": "Victorian bedroom with bed, ventilator, bell cord and solid walls, moonlit sepia gothic etching, no people, no snakes, no text",
      "roylottroom": "Victorian country physician study with iron safe, milk saucer, whipcord and chair, candlelit gothic etching, no people, no snakes, no text",
      "vigil": "Dark Victorian bedroom at midnight, ventilator and bell cord barely visible, tense candlelit gothic etching, no people, no snakes, no text"
    },
    "sceneKeys": [
      "grounds",
      "helenroom",
      "roylottroom",
      "vigil"
    ]
  },
  "truth": [
    {
      "text": "低哨是把训练过的沼泽蝰召回的信号。",
      "line": "L1107-1109",
      "evidenceAny": [
        "whistle"
      ]
    },
    {
      "text": "“斑点带子”不是头巾，是蛇本身。",
      "line": "L1052-1063",
      "evidenceAny": [
        "dying_words"
      ]
    },
    {
      "text": "蛇经两室之间的通风口进出。",
      "line": "L718-727",
      "evidenceAny": [
        "vent"
      ]
    },
    {
      "text": "它沿不连线的假铃绳爬到枕边。",
      "line": "L714-720",
      "evidenceAny": [
        "rope"
      ]
    },
    {
      "text": "床被钳死，永远正对铃绳与通风口。",
      "line": "L910-920",
      "evidenceAny": [
        "bed"
      ]
    },
    {
      "text": "牛奶、结圈狗鞭、站痕=驯养与操控。",
      "line": "L748-776",
      "evidenceAny": [
        "milk",
        "whipcord",
        "chair"
      ]
    },
    {
      "text": "当夜金属声=仓促关上的保险柜门。",
      "line": "L1116-1123",
      "evidenceAny": [
        "safe"
      ]
    },
    {
      "text": "动机：女儿出嫁则继父断收遗产年息。",
      "line": "L545-554",
      "evidenceAny": [
        "motive"
      ]
    }
  ],
  "propNames": {
    "P01": "假铃绳",
    "P02": "通风口",
    "P03": "铁保险柜",
    "P04": "牛奶碟",
    "P05": "结圈狗鞭",
    "P06": "拧弯的火钳",
    "P07": "烧焦的火柴梗"
  },
  "propAssets": {
    "helenroom": [
      "P01",
      "P02"
    ],
    "roylottroom": [
      "P03",
      "P04",
      "P05"
    ]
  },
  "chapterTitles": {
    "baker": "第一章 · 贝克街的来客",
    "explore": "第二章 · 斯托克莫兰的勘察",
    "conflicts": "第三章 · 克朗旅店的推理",
    "deduce": "第四章 · 真相的轮廓",
    "vigil": "第五章 · 午夜守夜",
    "ending": "终章 · 沼地蝰蛇"
  },
  "decisionPoints": [
    {
      "id": "D1_tell_helen",
      "chapter": "explore",
      "when": {
        "phase": "explore",
        "afterAnyClues": [
          "animals",
          "gipsy",
          "whipcord",
          "safe",
          "milk",
          "docs"
        ]
      },
      "interruption": "decisionPoint",
      "prompt": "庄园门口，海伦回头看你——关于继父，你打算让她知道多少？",
      "options": [
        {
          "id": "tell",
          "label": "如实相告：他的嫌疑最重，让她今夜就警惕",
          "dimensions": [
            {
              "dimension": "坦诚vs隐瞒",
              "side": "坦诚"
            }
          ],
          "effects": {
            "flags": [
              "told_helen"
            ],
            "relationships": [
              {
                "who": "C01",
                "attr": "trust",
                "delta": 1,
                "reason": "被当作可托付的人"
              }
            ]
          },
          "line": "海伦的手指松开了——恐惧还在，但不再是她一个人扛。"
        },
        {
          "id": "shield",
          "label": "暂不透露，只让她按指令行事，免得她乱了分寸",
          "dimensions": [
            {
              "dimension": "坦诚vs隐瞒",
              "side": "隐瞒"
            }
          ],
          "effects": {
            "flags": [
              "shielded_helen"
            ],
            "relationships": [
              {
                "who": "C01",
                "attr": "suspicion",
                "delta": 1,
                "reason": "察觉知情者有所保留"
              }
            ]
          },
          "line": "海伦点了点头，可离开时回头看了你一眼——那眼神里有一丝你没有回答的东西。"
        }
      ],
      "originalStory": "原作中福尔摩斯从不向委托人全盘托出推理（L842-L843）",
      "branchNote": "两条走法都是平行世界分支",
      "gatingNote": "信息门控：先对继父相关线索有任何发现，分歧才会登场"
    },
    {
      "id": "D2_gipsy_lead",
      "chapter": "explore",
      "when": {
        "phase": "explore",
        "afterClue": "gipsy"
      },
      "interruption": "decisionPoint",
      "prompt": "营地炊烟就在草坪尽头，斑点头巾与那句遗言撞在一起。证据还没连成链——你去不去当面质问？",
      "options": [
        {
          "id": "evidence_first",
          "label": "把怀疑记进案卷，继续在屋里找物证",
          "dimensions": [
            {
              "dimension": "证据vs直觉",
              "side": "证据"
            }
          ],
          "effects": {
            "flags": [
              "evidence_first"
            ],
            "relationships": [
              {
                "who": "C02",
                "attr": "trust",
                "delta": 1,
                "reason": "经受住误导的考验"
              }
            ]
          },
          "line": "福尔摩斯难得点头：这一次，是证据牵着人走。"
        },
        {
          "id": "press_camp",
          "label": "先去营地当面质问，速度也是安全",
          "dimensions": [
            {
              "dimension": "证据vs直觉",
              "side": "直觉"
            },
            {
              "dimension": "勇气vs谨慎",
              "side": "勇气"
            }
          ],
          "effects": {
            "flags": [
              "pressed_gipsies"
            ],
            "relationships": [
              {
                "who": "C01",
                "attr": "trust",
                "delta": -1,
                "reason": "海伦怕打草惊蛇"
              },
              {
                "who": "C02",
                "attr": "trust",
                "delta": -1,
                "reason": "在证据齐前消耗时间"
              }
            ]
          },
          "line": "营地只留下踩熄的火堆——质问一无所获，而庄园里有人因此多看了你一眼。"
        }
      ],
      "originalStory": "原作中吉普赛人是误导项，福尔摩斯以排除法自我修正（L1084-L1090）",
      "branchNote": "质问营地是玩家改变——原作无此事件"
    }
  ],
  "archetypes": [
    {
      "id": "truth_seeker",
      "name": "执真相者",
      "tagline": "你不肯让任何一个细节沉进黑暗——真相必须被亲手钉在案卷上。",
      "affinity": {
        "坦诚": 2,
        "证据": 3,
        "勇气": 1
      },
      "endingAffinity": {
        "true": 4
      }
    },
    {
      "id": "guardian",
      "name": "守密人",
      "tagline": "你把最坏的部分揽下，只让别人看见安稳——沉默也是铠甲。",
      "affinity": {
        "隐瞒": 3,
        "谨慎": 2,
        "利他": 1
      },
      "endingAffinity": {
        "night_wait": 3,
        "night_light": 2
      }
    },
    {
      "id": "empath",
      "name": "共情者",
      "tagline": "你先看见的是人的害怕，然后才是案卷上的机关。",
      "affinity": {
        "利他": 3,
        "坦诚": 1,
        "谨慎": 1
      },
      "endingAffinity": {
        "night_wait": 2,
        "true": 1
      }
    },
    {
      "id": "analyst",
      "name": "严谨的记录者",
      "tagline": "没有证据的话你一句不说，有证据的话你一句不少。",
      "affinity": {
        "证据": 4,
        "谨慎": 2,
        "直觉": -1
      },
      "endingAffinity": {
        "true": 2
      }
    },
    {
      "id": "gambler",
      "name": "冒险家",
      "tagline": "等证据齐了人早就死了——你宁可先出手。",
      "affinity": {
        "勇气": 3,
        "直觉": 2,
        "鲁莽": 3,
        "谨慎": -2
      },
      "endingAffinity": {
        "bad": 2,
        "true": 1
      }
    },
    {
      "id": "survivor",
      "name": "利己的幸存者",
      "tagline": "你完成了委托，也记住了代价——下一次你会更小心地只救自己。",
      "affinity": {
        "利己": 3,
        "隐瞒": 1,
        "鲁莽": 1
      },
      "endingAffinity": {
        "bad": 1,
        "night_light": 1
      }
    },
    {
      "id": "killer_helper",
      "name": "killer helper · 代刃者",
      "tagline": "你把守护交还给了运气——而运气没有来。你的离开，替那条毒鞭完成了最后一环。",
      "affinity": {
        "侥幸": 3
      },
      "endingAffinity": {
        "abandon": 9
      }
    }
  ],
  "fallbackTexts": {
    "note": "模型失败时的安全回退（Canon Validator 拒绝后最多重写2次仍失败 → 用这里的预设文本）。",
    "actionRefuse": [
      "这条路走不通——你把注意力收回到房间里可以亲手验证的东西上。",
      "此刻这么做只会打草惊蛇。你退了半步，继续按计划行事。"
    ],
    "dialogue": {
      "C01": [
        "我不敢想下去了……先生，请接着查，求您了。",
        "那晚的声音我这辈子忘不掉——您问什么我都答。",
        "我只求活到春天。您让我做什么，我就做什么。"
      ],
      "C02": [
        "数据不够。回到房间去——墙不会说谎。",
        "先别急着相信听起来合理的解释。给我能被证明的东西。",
        "排除一切不可能之后，剩下的无论多离奇，都是真相。"
      ]
    }
  },
  "knowledgeCards": [
    {
      "id": "K_snake_handling",
      "point": {
        "location": "roylottroom",
        "requireClue": "milk",
        "prompt": "家里不养猫，柜顶却常备牛奶——这件东西需要被喂食。去知乎查：蛇能被训练召回吗？"
      },
      "question": "蛇可以被人驯养召回吗？",
      "card": {
        "title": "动物行为学：食物与气味可以建立召回反射",
        "source": "知乎 · 预置知识池（爬行动物行为）",
        "text": "对爬行动物的驯化研究指出：以固定食物信号配合气味线索反复投喂，可以让蛇建立『召回—进食』的条件反射。这解释了牛奶碟与口哨的组合用途。"
      },
      "appliesTo": {
        "grantFact": "k_snake_handling",
        "factLabel": "知识卡：驯蛇召回反射",
        "chainSlot": "handling"
      }
    },
    {
      "id": "K_married_women",
      "point": {
        "location": "helenroom",
        "requireClue": null,
        "prompt": "海伦提到婚姻与年金。去知乎查：1883年英国已婚女性的财产归谁？"
      },
      "question": "1883年英国已婚女性的财产归谁所有？",
      "card": {
        "title": "《1882年已婚妇女财产法》：婚后所得归妻子本人",
        "source": "知乎 · 预置知识池（英国法制史）",
        "text": "该法1883年1月生效：已婚女性的工资与继承财产不再自动归丈夫支配。海伦婚后将独立支配年金——这对继父意味着什么，不言自明。"
      },
      "appliesTo": {
        "grantFact": "k_married_money",
        "factLabel": "知识卡：已婚妇女财产法",
        "chainSlot": "motive"
      }
    }
  ],
  "worldLines": {
    "note": "原作之外的一切走向均为平行世界线，来源标记为 玩家改变/AI推演，不得标注知乎来源。",
    "originLabel": "原作世界线（柯南·道尔，公版）",
    "branchLabel": "你的平行世界线"
  },
  "canonSummary": {
    "levels": {
      "immutableFact": 10,
      "secret": 1,
      "mutableFact": 3,
      "rumor": 2,
      "characterBelief": 1,
      "unknown": 1
    },
    "dimensions": [
      "坦诚",
      "隐瞒",
      "证据",
      "直觉",
      "勇气",
      "谨慎",
      "鲁莽",
      "利他",
      "利己"
    ],
    "note": "Canon Graph：世界事实层。六级：immutableFact / mutableFact / characterBelief / rumor / secret / unknown。世界事实与人物认知严格分离（认知见 characters.json）。anchor 指向 _sources/speckled-band.txt 行号。"
  },
  "hypotheses": [
    {
      "id": "H_window",
      "statement": "有人从窗外潜入，杀了朱莉娅",
      "hint": "那晚的门窗分别是什么状态？一条一条对。",
      "evidence": [
        "shutters",
        "walls",
        "vent"
      ],
      "expected": {
        "shutters": "oppose",
        "walls": "oppose",
        "vent": "insufficient"
      },
      "feedback": {
        "shutters": {
          "oppose": "对——铁条百叶每晚从内侧闩死，从外进不来。",
          "support": "再看一眼：这条证据挡住的究竟是谁？",
          "insufficient": "它其实把『外面的人』这条路堵死了——再想想。"
        },
        "walls": {
          "oppose": "对——透镜下墙板与地板都是实心，没有暗道。",
          "support": "墙体是实心的，它支持不了一条『钻墙』的假设。",
          "insufficient": "它有明确指向：这面墙帮不了外面的任何人。"
        },
        "vent": {
          "insufficient": "对——通风口太小，连人都挤不进，这条对『人』的假设既不支持也不反对。",
          "support": "通风口进得去一个成年人吗？再量量它的尺寸。",
          "oppose": "它不构成反对——人确实进不去，但这条只说明『人进不去』。"
        }
      },
      "verdict": {
        "result": "rejected",
        "note": "门窗墙体全部封死——『外面的人』这条路被证据划掉，记入调查笔记。"
      }
    },
    {
      "id": "H_gipsy",
      "statement": "营地的人与『斑点带子』有关，夜里进来作案",
      "hint": "『斑点』是颜色上的巧合，还是同一件东西？头巾能通过那扇门吗？",
      "evidence": [
        "gipsy",
        "shutters",
        "rope"
      ],
      "expected": {
        "gipsy": "insufficient",
        "shutters": "oppose",
        "rope": "insufficient"
      },
      "feedback": {
        "gipsy": {
          "insufficient": "对——头巾只是颜色联想，没有任何实证把营地和卧室连起来。",
          "support": "单凭颜色相近就定罪，是福尔摩斯自己都栽过的坑（L1084-L1090）。",
          "oppose": "这条证据没有否定营地的力量——它只是还没指向任何方向。"
        },
        "shutters": {
          "oppose": "对——闩死的百叶不挑凶手，谁都进不来。",
          "support": "百叶从内侧闩死——它支持的恰恰是『没人从外面进来』。",
          "insufficient": "铁条是实打实的障碍，这不是一条『说不清』的证据。"
        },
        "rope": {
          "insufficient": "对——不连线的铃绳暂且不知道通向哪里，先不站队。",
          "support": "它和营地的关联还完全没有建立——别让直觉替证据签字。",
          "oppose": "这条既不支持也不反对营地——你对它的判断超出了证据。"
        }
      },
      "verdict": {
        "result": "rejected",
        "note": "没有一条证据把营地和那间卧室连起来——排除，记入调查笔记。"
      }
    },
    {
      "id": "H_beast",
      "statement": "猎豹或狒狒夜里闯入卧室，惊死了朱莉娅",
      "hint": "门和门闩都在房间里——野兽进得去吗？",
      "evidence": [
        "animals",
        "locked",
        "walls"
      ],
      "expected": {
        "animals": "insufficient",
        "locked": "oppose",
        "walls": "oppose"
      },
      "feedback": {
        "animals": {
          "insufficient": "对——野兽确实在庄园里游荡，但它进没进过这间房没有证据。",
          "support": "『在庄园里』不等于『进了房』——这中间还差一扇闩死的门。",
          "oppose": "这条还不构成反对——先别替它下结论。"
        },
        "locked": {
          "oppose": "对——门从里面闩死，钥匙在房里。",
          "support": "闩死的门只挡人吗？它挡住一切不会开门的东西。",
          "insufficient": "门闩在房间内侧——这是能直接否决『闯入』的证据。"
        },
        "walls": {
          "oppose": "对——实心的墙对谁都一样。",
          "support": "实心墙不支持任何『穿墙』的故事。",
          "insufficient": "它有明确指向：这条路是死的。"
        }
      },
      "verdict": {
        "result": "rejected",
        "note": "闩死的门拦住了一切不会开门的东西——野兽排除，记入调查笔记。"
      }
    },
    {
      "id": "H_machine",
      "statement": "这间卧室本身被改成了某种机关——有人隔着墙做了一条通道",
      "hint": "两年前新装、看起来毫无用处的东西——一件一件问『它为什么在这里』。",
      "evidence": [
        "vent",
        "rope",
        "bed",
        "scaffold"
      ],
      "expected": {
        "vent": "support",
        "rope": "support",
        "bed": "support",
        "scaffold": "support"
      },
      "feedback": {
        "vent": {
          "support": "对——不朝室外、只通隔壁、边缘木料还是新的。",
          "oppose": "它偏偏通向隔壁——这条在指向机关，而不是反对它。",
          "insufficient": "墙高处一个新开的口——它至少说明『有人动过这面墙』。"
        },
        "rope": {
          "support": "对——一根不连线的铃绳，唯一的功能是『垂在枕头上方』。",
          "oppose": "它叫铃绳却不连铃——这种『无用』本身就是线索。",
          "insufficient": "想想它悬停的位置和长度——这不像巧合。"
        },
        "bed": {
          "support": "对——床被钳死，永远停在通风口和铃绳的正下方。",
          "oppose": "床不能动不是偶然——是有人需要它不能动。",
          "insufficient": "谁家会把床钉进地板？这条证据在说话。"
        },
        "scaffold": {
          "support": "对——完好的墙面搭上脚手架，修缮只是换房的借口。",
          "oppose": "墙面没有任何损坏——你确定这条反对的是机关？",
          "insufficient": "把『修缮了什么』和『墙的实际状态』对一对——你能得出结论。"
        }
      },
      "verdict": {
        "result": "supported",
        "note": "三件新物什加一场不必要的修缮——这间屋子被人改成了器具。但链上还留着一个空位：沿通道而下的究竟是什么？提交你的完整推理链来补上它。",
        "mysteryKeep": true
      }
    }
  ],
  "factLabels": {
    "whistle": "凌晨的低哨",
    "locked": "密室结论",
    "dying_words": "遗言「斑点带子」",
    "move": "被迫搬房",
    "roylott_threat": "罗伊洛特的恐吓",
    "motive": "遗嘱动机",
    "k_snake_handling": "知识卡：驯蛇召回反射",
    "k_married_money": "知识卡：已婚妇女财产法",
    "f_ticket": "回程车票",
    "f_mud": "左袖的新泥点"
  },
  "phaseMeta": {
    "baker": {
      "title": "贝克街 221B · 听海伦陈情",
      "tag": "问询",
      "intro": "背景与人物关系已先行交代。下面只询问会影响调查判断的争议细节；完成证词核对后，才能进入现场。",
      "askPlaceholder": "直接问她任何问题（她只会说自己知道的）…",
      "askButton": "开口问",
      "askerLabel": "你",
      "personaName": "海伦",
      "departDone": "回斯托克莫兰，就在今日 →",
      "departIncomplete": "动身去斯托克莫兰 →（没问清的，到了还能追问）",
      "arriveText": "抵达斯托克莫兰。罗伊洛特医生的恐吓已被记下。",
      "arriveTextIncomplete": "抵达斯托克莫兰。没问完的话，随时可以向海伦追问。",
      "sceneContext": "贝克街 221B",
      "replyPrefix": "说说",
      "replySuffix": "——全部细节。",
      "recordedPrefix": "证词已记录 · "
    },
    "explore": {
      "title": "斯托克莫兰庄园 · 白日勘察",
      "tag": "勘察",
      "arriveText": "抵达斯托克莫兰。罗伊洛特医生的恐吓已被记下。",
      "arriveTextIncomplete": "抵达斯托克莫兰。没问完的话，随时可以向海伦追问。",
      "followupLabel": "向海伦追问：",
      "foundTemplate": "发现线索：{title}",
      "motiveUnlockSuffix": "（并读出了动机）",
      "deduceHintEmpty": "先在现场找到些线索。",
      "deduceButton": "整理线索，提出推理 →",
      "collectFirst": "先在现场找到些线索。"
    },
    "deduce": {
      "title": "把线索连成一条链",
      "tag": "推理",
      "intro": "每一环只接得住对的证据。连错了，海伦活不过今夜；但连不齐，你也仍可选择今夜守在她房里，用你已懂的部分应对。",
      "allOk": "✓ 整条链扣合了。你已看穿这间屋子的全部机关。",
      "notOk": "链上还有环没扣住——回到上面看驳回理由，或径直去守夜。",
      "backExplore": "← 回去再查",
      "backBench": "← 回看证词与物证",
      "submit": "提交这条推理链",
      "toVigil": "今夜，守在她房里 →",
      "submittedOk": "整链成立。",
      "submittedBad": "推理链有环节被驳回。"
    },
    "bench": {
      "title": "假设验证台",
      "tag": "你自己的判断才算数",
      "intro": "",
      "backExplore": "← 回现场再找找",
      "skip": "跳过验证，直接整理推理链（风险自负）",
      "skipResolved": "假设都验证过了，整理推理链 →",
      "submit": "提交我对这条假设的判断",
      "lockedTemplate": "还没勘察到这条——先回现场找到它，再来判断。",
      "unjudged": "未判断（点击切换）",
      "mineLabel": "你的判断：",
      "noteRecorded": "结论已记入调查笔记。",
      "tabPrefix": "假设 "
    },
    "decision": {
      "tag": "关键分歧",
      "recordNote": "这一步会被记入你的选择画像与众生相统计。"
    },
    "vigil": {
      "title": "斯托克莫兰之夜 · 守候",
      "tagTemplate": "守夜 · 第 {beat} / {total} 拍",
      "imgAlt": "斯托克莫兰之夜 · 守候",
      "lockTemplate": "🔒 「{action}」需要你先读懂这声音——遗言、通风口、那根不连线的绳。",
      "strikeBlocked": "你还没读懂这声音，挥杖不在你能想到的选项里。"
    },
    "ending": {
      "restart": "重来一夜 ↺",
      "kinds": {
        "TRUE": "真相 · 全数还原",
        "NORMAL": "未竟之夜",
        "BAD": "错误的选择"
      },
      "truthHeader": "真相全貌",
      "recapHeader": "完整推理链复盘",
      "portraitHeader": "你的平行世界线 · 选择人格画像",
      "hitLegend": "✓ 你已触及 · ○ 你未及之处 · 每条挂原文行号可回查。",
      "truthNote": "守夜关键证据：",
      "statsPending": "众生相统计载入中…",
      "statsOffline": "统计暂不可用（离线模式）。",
      "statsEmpty": "暂无统计数据。",
      "download": "下载分享卡 ↓"
    }
  },
  "stringTokens": {
    "you": "你",
    "followupAsked": "海伦答道：",
    "recordedSuffix": "……（证词已记录）"
  },
  "caseNav": [
    {
      "label": "当前调查",
      "href": "play.html?case=speckled-band",
      "active": true
    },
    {
      "label": "人物档案",
      "href": "characters.html?case=speckled-band"
    },
    {
      "label": "场景路线",
      "href": "scenes.html?case=speckled-band"
    },
    {
      "label": "证据墙",
      "action": "wall"
    },
    {
      "label": "主题解读",
      "href": "themes.html?case=speckled-band"
    },
    {
      "label": "退出案件",
      "href": "index.html?case=speckled-band"
    }
  ],
  "caseBrand": {
    "title": "斑点带子",
    "label": "CASE 001 / INVESTIGATION"
  },
  "intro": {
    "kicker": "斯托克莫兰 · 一八八三",
    "title": "斑点带子",
    "text": "清晨的贝克街来了位裹着面纱、浑身发抖的女子。她的孪生姐姐两年前死在反锁的卧室里，临终只喊出一句“斑点带子”。如今她被迫搬进姐姐死去的那间房——而昨夜，她又听见了那声低哨。",
    "button": "听她说完 →"
  },
  "relations": [
    {
      "id": "R1",
      "from": "C01",
      "to": "C03",
      "type": "继父与继女",
      "direction": "undirected",
      "secret": false,
      "basis": "『My name is Helen Stoner, and I am living with my stepfather』（L133-L134）",
      "changeNote": "名分不变；但 D1/D2 的选择会改变海伦对调查者的信任与戒备（关系数值在游戏内浮动）。"
    },
    {
      "id": "R2",
      "from": "C01",
      "to": "C05",
      "type": "孪生姐妹",
      "direction": "undirected",
      "secret": false,
      "basis": "『my sister Julia and I were twins』（L159-L160）",
      "changeNote": "朱莉娅已故；这条关系是海伦全部恐惧的来源。"
    },
    {
      "id": "R3",
      "from": "C04",
      "to": "C02",
      "type": "挚友与搭档",
      "direction": "undirected",
      "secret": false,
      "basis": "『my intimate friend and associate, Dr. Watson』（L56-L57）",
      "changeNote": "守夜之夜共同在场——华生的记录即玩家的证据墙。"
    },
    {
      "id": "R4",
      "from": "C03",
      "to": "C02",
      "type": "当面威胁过的对手",
      "direction": "C03→C02",
      "secret": false,
      "visibleAfterClue": "roylott_threat",
      "basis": "『Don't you dare to meddle with my affairs…See that you keep yourself out of my grip』（L520-L526）",
      "changeNote": "火钳被拧弯又掰直——这场对峙是两人关系的公开宣战。"
    },
    {
      "id": "R5",
      "from": "C02",
      "to": "C01",
      "type": "侦探与委托人",
      "direction": "C01→C02",
      "secret": false,
      "visibleAfterClue": "dying_words",
      "basis": "问询与受理：L55-L131",
      "changeNote": "信任随 D1 的选择浮动：如实相告 +1，安抚隐瞒则生出戒备。"
    },
    {
      "id": "R6",
      "from": "C03",
      "to": "C05",
      "type": "继父与继女",
      "direction": "undirected",
      "secret": false,
      "basis": "L158-L170：母亲改嫁后，朱莉娅随继父生活。",
      "changeNote": "官方名分而已。"
    },
    {
      "id": "R7",
      "from": "C03",
      "to": "C05",
      "type": "凶手与被害人",
      "direction": "C03→C05",
      "secret": true,
      "basis": "L1044-L1063：铁柜中的沼泽蝰与缠在死者头上的『斑点带子』——结案后开放。",
      "changeNote": "这是全案唯一不能提前公开的关系。"
    }
  ],
  "graphNodes": {
    "C02": {
      "x": 50,
      "y": 12
    },
    "C04": {
      "x": 84,
      "y": 32
    },
    "C01": {
      "x": 16,
      "y": 32
    },
    "C03": {
      "x": 60,
      "y": 72
    },
    "C05": {
      "x": 16,
      "y": 74
    }
  },
  "clueMedia": {
    "props": {
      "rope": "P01",
      "vent": "P02",
      "safe": "P03",
      "milk": "P04",
      "whipcord": "P05"
    },
    "sfx": {
      "_suspects": "inn-night.jpg",
      "shutters": "metal",
      "safe": "metal",
      "vent": "wood",
      "rope": "fabric",
      "whipcord": "fabric",
      "docs": "paper",
      "bed": "wood",
      "walls": "wood",
      "chair": "wood",
      "milk": "liquid",
      "scaffold": "wood",
      "gipsy": "fabric",
      "animals": "beast"
    }
  },
  "suspects": [
    {
      "id": "C03",
      "name": "格里姆斯比·罗伊洛特",
      "summary": "暴躁的继父。公开说辞：修缮房屋是为了女儿们住得舒服。谁都看得出来他在隐瞒什么——但他力气太大，没人敢问第二遍。",
      "motive": "女儿出嫁即断年金（L545-L554）",
      "elimination": null
    },
    {
      "id": "S_armitage",
      "name": "珀西·阿米蒂奇",
      "summary": "海伦的未婚夫（原作出场仅提名）。体面的退职军官——但他向朱莉娅求过婚在先，转追妹妹在后，而姐妹的年金条款一模一样。",
      "motive": "婚姻带来对海伦年金的事实支配（1883 年已婚妇女财产法生效元年——知乎知识卡可佐证）",
      "elimination": "案发当夜他在雷丁的俱乐部有不止一位证人——海伦的证词即可排除（原创支线，标注改编）",
      "evades": "问他和朱莉娅的过去 → 他礼貌而坚定地转移话题"
    },
    {
      "id": "S_gipsy",
      "name": "营地头人",
      "summary": "草坪尽头营地的长者。斑点头巾让『斑点带子』有了第一种读法——这也是警方从未深查的原因。",
      "motive": "无。但『外人』的身份让全镇乐于把嫌疑扣在他头上",
      "elimination": "营地离卧室隔着整栋侧翼，门闩从内闩死——营地里的人整夜未近庄园（实地勘察）"
    },
    {
      "id": "S_housekeeper",
      "name": "管家太太",
      "summary": "唯一留在宅里的仆人。耳背，顺从，进得了任何房间。",
      "motive": "无动机——但她『进得了任何房间』这一点让排除变得困难",
      "elimination": "她体力衰弱，搬不动铁保险柜的门（书房勘察对照）"
    }
  ],
  "evasions": [
    {
      "topic": "move",
      "requireClues": [
        "roylott_threat"
      ],
      "evadeText": "她把袖口压得更低：「修缮……是父亲的一片好意。他脾气是急了些，但家里的事，我不想说太多。」——她在替他遮掩。你记得罗伊洛特当面拧弯火钳的样子：他追踪她到贝克街，绝不是为了家庭和睦。",
      "truthText": "她终于直视你：「您都看见了，对吗？他追踪我到贝克街，当面威胁您。修缮是借口——他要我睡进姐姐死去的那张床。我不敢不从。那只火钳，他能徒手拧弯。」",
      "dimensions": [
        {
          "dimension": "坦诚vs隐瞒",
          "side": "坦诚"
        }
      ]
    }
  ],
  "accusation": {
    "prompt": "入夜之前，指认你认定的凶手。指认会记入案卷——错认会让你在今晚束手束脚。",
    "correct": "C03",
    "rightFlag": "accuse_right",
    "wrongFlag": "accuse_wrong",
    "wrongCap": 70,
    "rightEcho": "你的指认后来被证明完全正确——正式结案报告采纳了你的推理链。",
    "options": [
      {
        "id": "C03",
        "label": "格里姆斯比·罗伊洛特",
        "bust": 3,
        "line": "动机、手段、机会三全——是他。你将在今晚亲手截住他。",
        "wrongEcho": ""
      },
      {
        "id": "S_armitage",
        "label": "珀西·阿米蒂奇",
        "bust": -1,
        "line": "婚期临近……婚姻里藏着年金。今晚你盯错了人。",
        "wrongEcho": "后来的调查显示阿米蒂奇当晚在雷丁有自己的不在场证明——你差点冤枉了一个体面人。"
      },
      {
        "id": "S_gipsy",
        "label": "营地头人",
        "bust": -1,
        "line": "斑点带子的字面读法……你选择了最显眼的目标。",
        "wrongEcho": "营地与庄园隔着整栋侧翼，门从内闩死——你重复了警方的错误，也重蹈了福尔摩斯自我修正前的覆辙。"
      },
      {
        "id": "S_housekeeper",
        "label": "管家太太",
        "bust": -1,
        "line": "唯一自由出入各房的人……但把一切归给一个耳背的老妇人，未免太轻率。",
        "wrongEcho": "管家太太体弱得搬不动铁柜门——指认她的案卷被郡里退了回来。"
      }
    ]
  },
  "interrogation": {
    "signal": {
      "scene": "julia-night.jpg",
      "prompt": "那一夜，海伦在凌晨三点被什么惊醒？——夜里的第一个信号，是什么？",
      "hint": "回想贝克街的问询：她说有一声很低、很清晰的哨响。",
      "confirm": "凌晨三点的低哨。那不是风，也不是鸟——是召唤。"
    },
    "weapon": {
      "scene": "julia-night.jpg",
      "prompt": "朱莉娅临终喊出的『斑点带子』，指的究竟是什么？",
      "hint": "『带子』有斑纹、会缠绕——想想沼泽里 versus 屋子里的东西。",
      "confirm": "不是绳，不是人——是一条沼泽蝰。『斑点带子』是它的花纹。"
    },
    "passage": {
      "scene": "helenroom.jpg",
      "loc": "海伦房（案发房）——墙高处的通风口",
      "prompt": "墙是实的，百叶从外闩死。那条危险，究竟从哪里进来？",
      "hint": "海伦房墙的高处，有一方木色很新的开口。",
      "confirm": "通风口——它不通室外，只通隔壁的书房。"
    },
    "bridge": {
      "scene": "helenroom.jpg",
      "loc": "海伦房（案发房）——床头那根铃拉绳",
      "prompt": "危险进了墙，又凭什么一路走到枕边？",
      "hint": "那根铃绳为什么从不接线？绳端垂在谁的床头？",
      "confirm": "假铃绳——一条现成的桥，直抵枕边。"
    },
    "anchor": {
      "scene": "bolted-bed.jpg",
      "loc": "海伦房（案发房）——床脚与地板",
      "prompt": "为什么牺牲者偏偏躺在那张床上？是什么把床钉死在那里？",
      "hint": "床被螺栓钳死在地板上——搬家是谁提的？床位对齐了什么？",
      "confirm": "床被钳死在地板上——它只能落在通风口之下。这是布置，不是巧合。"
    },
    "control": {
      "scene": "roylottroom.jpg",
      "loc": "罗伊洛特的房间——保险柜、牛奶碟与木椅",
      "prompt": "一条毒蛇，凭什么听人号令、按时而动？",
      "hint": "牛奶碟、鞭痕、拧弯的火钳——他在驯养什么？",
      "confirm": "牛奶驯它、鞭子驱它——那是长年累月的『驯养操控』。"
    },
    "metal": {
      "scene": "roylottroom.jpg",
      "loc": "罗伊洛特的房间——铁保险柜",
      "prompt": "朱莉娅死前听到的金属落物声，是从哪儿来的？",
      "hint": "他的保险柜每晚都开吗？取出来的东西用什么锁着？",
      "confirm": "每晚开柜取蛇——铁匝落地，就是那声金属轻响。"
    },
    "motive": {
      "scene": "will-notes.jpg",
      "loc": "罗伊洛特的房间——柜顶的文件与母亲的遗嘱",
      "prompt": "他为什么铤而走险？海伦的婚约，戳中了他的什么？",
      "hint": "查过遗嘱与行市——姐姐走后，海伦每年能拿多少？婚后又归谁？",
      "confirm": "婚约一动，每年 250 镑的进项就要易主——动机明明白白写在遗嘱里。"
    }
  },
  "deductions": [
    {
      "id": "D_ticket",
      "conclusion": "你是一大早坐火车，赶到伦敦来的。",
      "prompt": "我的判断从何而来？在画面里，把它的来源找出来。",
      "answerId": "H_ticket",
      "line": "L81-84",
      "fact": "f_ticket",
      "factLabel": "回程车票",
      "quote": {
        "text": "“No, but I observe the second half of a return ticket in the palm of your left glove. You must have started early, and yet you had a good drive in a dog-cart, along heavy roads, before you reached the station.”",
        "line": "L81-84"
      }
    },
    {
      "id": "D_mud",
      "conclusion": "你来之前，坐了一路泥泞的单驾马车——而且坐在车夫左手边。",
      "prompt": "这一次，我的依据又是什么？把它找出来。",
      "answerId": "H_mud",
      "line": "L88-93",
      "fact": "f_mud",
      "factLabel": "左袖的新泥点",
      "quote": {
        "text": "“There is no mystery, my dear madam,” said he, smiling. “The left arm of your jacket is spattered with mud in no less than seven places. The marks are perfectly fresh. There is no vehicle save a dog-cart which throws up mud in that way, and then only when you……",
        "line": "L88-93"
      }
    }
  ],
  "deductionItems": [
    {
      "id": "I_ticket",
      "label": "左手手套里露出的回程车票",
      "x": 64,
      "y": 62,
      "kind": "ticket"
    },
    {
      "id": "I_mud",
      "label": "左袖口的新泥点（足足七处）",
      "x": 20,
      "y": 42,
      "kind": "mud"
    },
    {
      "id": "I_veil",
      "label": "半掩面容的面纱",
      "x": 80,
      "y": 28,
      "kind": "veil"
    },
    {
      "id": "I_case",
      "label": "随身的小旅行箱",
      "x": 12,
      "y": 74,
      "kind": "case"
    },
    {
      "id": "I_hanky",
      "label": "绣着姓氏的手帕",
      "x": 44,
      "y": 78,
      "kind": "hanky"
    },
    {
      "id": "I_brooch",
      "label": "帽檐上的胸针",
      "x": 86,
      "y": 55,
      "kind": "brooch"
    }
  ],
  "deductionScene": {
    "image": "baker-consult.jpg",
    "hotspots": [
      {
        "id": "H_ticket",
        "label": "手套缝里露出的回程车票",
        "x": 58,
        "y": 80,
        "w": 17,
        "h": 16
      },
      {
        "id": "H_mud",
        "label": "左袖口的新泥渍",
        "x": 32,
        "y": 58,
        "w": 16,
        "h": 18
      },
      {
        "id": "H_face",
        "label": "垂目而坐的海伦",
        "x": 35,
        "y": 27,
        "w": 12,
        "h": 15
      },
      {
        "id": "H_fire",
        "label": "壁炉的火光",
        "x": 45,
        "y": 49,
        "w": 13,
        "h": 17
      },
      {
        "id": "H_pipe",
        "label": "书架旁的烟斗",
        "x": 1,
        "y": 42,
        "w": 11,
        "h": 12
      },
      {
        "id": "H_ink",
        "label": "桌角的墨水瓶",
        "x": 86,
        "y": 78,
        "w": 10,
        "h": 11
      }
    ]
  },
  "sceneRefs": {
    "julia-death": {
      "image": "julia-night.jpg",
      "title": "两年前，朱莉娅的最后一夜",
      "line": "L289-304",
      "quote": {
        "text": "door I seemed to hear a low whistle, such as my sister described, and a few moments later a clanging sound, as if a mass of metal had fallen. As I ran down the passage, my sister’s door was unlocked, and revolved slowly upon its hinges. I stared at it……",
        "line": "L289-304"
      }
    },
    "roylott-visit": {
      "image": "roylott-visit.jpg",
      "title": "不速之客 · 罗伊洛特医生",
      "line": "L232-248"
    }
  },
  "storyPages": [
    {
      "type": "text",
      "lines": [
        {
          "t": "斑点带子杀人案",
          "si": 0,
          "sp": null
        },
        {
          "t": "在过去的八年中，我一直研究夏洛克·福尔摩斯破案的方法与技巧，对几十起案例进行了记录。我粗略翻阅了一下，发现每件案子都十分新奇，令人精神亢奋。这其中大部分是悲剧性的事件，也有少数喜剧性的，但更多的是一些离奇的故事。福尔摩斯致力于侦探事业，与其说是为了报酬,不如说是兴趣使然。除了那些显得异乎寻常的案子，他对那些平淡无奇的案子从来不屑一顾。在所有这些惊奇的案件中,我实在想不起还有哪一件比罗伊洛特家族案更离奇的了。",
          "si": 1,
          "sp": null
        },
        {
          "t": "我说的这件案子，发生在我和福尔摩斯同住的时候，那时我们刚认识不久，都是单身汉，在贝克街合租一套公寓。当初在办理这件案子时，我承诺过要绝对保守秘密，所以一直没有把这件事讲述出来。一直到上个月，我向其做过承诺的那位女士去世了，这种约束才解除。现在，是时候公布真相了。外界流传着各种对格里姆斯比·罗伊洛特医生死因的说法，流言被人加上猜测与想象，使得整件事比实际情况还要离奇很多。",
          "si": 2,
          "sp": null
        },
        {
          "t": "1883年4月初的一天早上，我还没起床就被福尔摩斯吵醒了，睁开眼就看到他打扮整齐地站在我的床边。平时我总爱睡懒觉，而壁炉架上的时钟显示才刚过7点。我惊讶地看着他，为他打破我的睡眠习惯而闷闷不乐。",
          "si": 3,
          "sp": null
        }
      ],
      "grants": [],
      "chapter": "贝克街的来客"
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“对不起，华生，我不是故意吵醒你的，我知道一般情况下这个时间你还没有起床。但是，今天早上我们都要打破原有的生活规律了。赫德森太太被敲门声吵醒后，接着便报复似的来吵醒了我，现在我又来把你吵醒了。”",
          "si": 4,
          "sp": null
        },
        {
          "t": "“那么，出了什么事?”",
          "si": 5,
          "sp": null
        },
        {
          "t": "“好像是一位年轻的女士来访，她情绪非常激动，非要马上见到我不可。她这么早就跑过来，甚至还急着让赫德森太太把我叫醒，看来她的事情已经迫在眉睫了。而我觉得，如果她需要解决的事情是一件很有趣的案子，那么你一定希望在事情一开始就能涉足其中，而不是等别人描述给你听。即便那个人亲自参与案件、表达能力高超，你也不会觉得他的描述比你自己亲眼看见的更直截了当、妙趣横生。”",
          "si": 6,
          "sp": null
        },
        {
          "t": "“当然了，老兄，我无论如何都不会错过的。”",
          "si": 7,
          "sp": null
        },
        {
          "t": "观察福尔摩斯全身心地投入调查工作并迅速推出结论，是我的乐趣之一。他思维异常敏捷，经常听完某件事的经过，或稍微对某样东西进行观察后，就能脱口而出一些别人想不到的结论，好似所有推断都是凭直觉而来。他就是依靠这种才能，解决了一个又一个疑难案件。",
          "si": 8,
          "sp": null
        },
        {
          "t": "我很快穿好衣服，随同我的朋友来到楼下的起居室。一位一身黑衣、蒙着厚面纱的女士端坐窗前，见我们走进房间，她赶紧站起身来。",
          "si": 9,
          "sp": null
        }
      ],
      "grants": []
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“早上好，小姐。”福尔摩斯愉快地说，“我是夏洛克·福尔摩斯，这位是我的挚友兼搭档华生医生，即便有他在，你也可以安心地畅所欲言，就像只有我在一样。我看你在发抖，小姐，赫德森太太已经把炉火烧得这样旺了，请凑近炉火来坐吧，我马上叫人帮你准备一杯热咖啡。”",
          "si": 10,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "“谢谢您，福尔摩斯先生。我并不冷，我发抖不是因为这个。”她一边说着，一边坐在了福尔摩斯指给她的位子上。",
          "si": 11,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "tense"
        }
      ],
      "grants": [],
      "ref": "baker-consult"
    },
    {
      "type": "hotspot",
      "id": "S12",
      "conclusion": "我看你在发抖，但并不是因为冷。那么，是因为恐惧？",
      "prompt": "她的恐惧，是从哪里看出来的？在画面里把它找出来。",
      "scene": "baker-consult.jpg",
      "hotspots": [
        {
          "t": "那张苍白惊惶、垂目不安的脸",
          "x": 35,
          "y": 27,
          "w": 12,
          "h": 15,
          "ok": true
        },
        {
          "t": "深灰色的旅行装",
          "x": 22,
          "y": 55,
          "w": 14,
          "h": 18,
          "bad": "衣着与恐惧无关——再看看她本人。"
        },
        {
          "t": "壁炉的火光",
          "x": 45,
          "y": 49,
          "w": 13,
          "h": 17,
          "bad": "炉火不会说话。"
        },
        {
          "t": "桌角的墨水瓶",
          "x": 86,
          "y": 78,
          "w": 10,
          "h": 11,
          "bad": "墨水瓶与此无关。"
        }
      ]
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“是因为没日没夜地感到恐惧和害怕，先生。”她掀起了面纱。我看到了一张因为过度焦虑而苍白的脸和一双充满了恐慌、不安的眼睛。她看起来也就30来岁的样子，但毫无精神，好似一位干瘪的老妇女。",
          "si": 13,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "tense"
        },
        {
          "t": "“不用害怕，小姐。”福尔摩斯探身拍了拍她的手臂，安慰道，“我们会帮你解决好那迫使你一大早就坐火车赶到这里寻求帮助的事情的。”",
          "si": 14,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "“您怎么知道我是坐火车赶过来的?”",
          "si": 15,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        }
      ],
      "grants": []
    },
    {
      "type": "dedscene"
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "这位女士瞪大眼睛看着福尔摩斯。",
          "si": 17,
          "sp": null
        },
        {
          "t": "“您说得完全正确，我确实很早就离开家动身去火车站了，那时还不到6点钟。因为我再也忍受不了这样的折磨啦，再这样下去我会发疯的。我想赶快找到您，请您帮我解决掉这件事情。我真的是走投无路了——一个能帮忙的人也没有，虽然我的未婚夫很关心我，可是他那单薄的力量用在这件事情上也只是杯水车薪而已。我只好四处打听，最后在法林托什太太那里听说了您的事迹，于是我从她那儿要了您的地址，一大早赶来找您。您可以帮帮我吗，福尔摩斯先生?虽然目前我无法对您的帮助给予报答，但等我在一个月或一个半月之后结完婚，我就能有自己的收入，并自由地支配它们了。那时，您就会知道我不是一个忘恩负义的人了。”她说。",
          "si": 18,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“法林托什太太?”福尔摩斯回想了一下说，“噢，那是与一颗猫眼儿宝石有关的案子。啊，时间过得真快，华生，那时我还不认识你呢。我很乐意帮助你，小姐，就像我当初尽力帮助你的朋友法林托什太太那样。至于报答嘛，你的案子本身带给我的乐趣就是对我最好的回报，不过，你也可以在你方便的时候，按照自己的意愿支付我在这件案子上的花费。那么，现在请你把事情的经过告诉我们吧。”",
          "si": 19,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "cheerful"
        }
      ],
      "grants": []
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“唉，”我们的访客说，“我之所以感到如此害怕，是因为我对引起我恐惧的原因很不清楚，我的疑惑完全是由一些小事引起的。我的亲友中，没有一个人能帮助我。就连最应该给我支持与指点的人，听完我的讲述后，都认为所有一切都是一个女人的胡思乱想。他倒没有直接这样说，但从他说话的语气和眼神中，我完全能察觉出来。我知道您神通广大，能从别人的眼睛中看出隐藏在其内心的邪恶。现在我遇到了危险，恳请您告诉我该如何是好!”",
          "si": 20,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "tense"
        }
      ],
      "grants": []
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“请将事情的经过告诉我吧。”",
          "si": 21,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“好的。我叫海伦·斯托纳，目前和我的继父住在一起。我的继父是英国最古老的撒克逊家族之——罗伊洛特家族的独苗，现在大家都称呼他为罗伊洛特医生。”",
          "si": 22,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“这个名字我很熟悉。”福尔摩斯说。",
          "si": 23,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“这个家族位于萨里郡西边界的斯托克莫兰，曾经是英国最富有的家族之一，它的产业一度超出了所在郡的边界。可不幸的是，到了上个世纪，这个家族连续出了四代挥霍无度、荒淫无耻之辈。最终，在英国摄政时期，家族仅剩的一点儿产业被一个赌棍挥霍殆尽，只剩下了几亩薄田和一座有200年历史的古老庄园。我的继父没有办法，只好从一位亲戚那里借了一笔钱。他用这笔钱修得了一个医学学位，并且出国到印度的加尔各答做了一名医生。本来他做得很好，凭借自己的医术和坚持，他的事业越来越顺利。可是，在家里发生几次失窃案后，他怒火冲天，一下子把雇佣的印度管家打死了。他因为这件事差点儿送了命，最后被判长期监禁。出狱后，他回到了英国，从此变得性格暴躁、不可理喻，再也没有从失意潦倒中挣脱出来。",
          "si": 24,
          "sp": "格里姆斯比·罗伊洛特",
          "pid": "C03",
          "mood": "sad"
        },
        {
          "t": "“我的母亲本来是孟加拉炮兵司令斯托纳少将的遗孀，罗伊洛特医生在印度时认识了她，不久之后他们便结了婚。我和我的姐姐朱莉娅是孪生姐妹，母亲再婚的时候，我们年仅两岁。那时，我母亲每年的收入不少于1000英镑，和罗伊洛特医生结婚后，母亲便立下遗嘱把财产全部赠送给他，但是遗嘱还有一个附加条件，那就是在我们两姐妹结婚后，继父每年要拨给我们一定数目的金钱。在我们返回英国不久，我们的母亲就在一次火车事故中去世了。之后，罗伊洛特医生放弃了再次行医的打算，他带着我们两姐妹来到了罗伊洛特家族留下的那座古老庄园里生活。我的母亲留下来的钱能够满足我们的一切需要，这样看来今后我们应该会生活得很幸福才对。",
          "si": 25,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "sad"
        }
      ],
      "grants": [],
      "chapter": "海伦的讲述"
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“但是，出人意料的是，我们的继父却变得越来越可怕。最开始，周围的人看到罗伊洛特的后辈又回到了家，都很开心。但令人意想不到的是，我的继父一反与邻居来往的常态，经常将自己锁在房间里，几乎不与人来往。他变得性格孤僻，脾气暴戾，因为鸡毛蒜皮的一点儿小事，都会和人发生争吵。我一直觉得父亲是因为长期居住在外脾气才变大的。他只要出门就有争吵，好几次与人吵到法庭才罢休。父亲的力气无人能及，而且他不讲理时，什么事情都做得出来，所以附近的人对他越来越敬而远之。",
          "si": 26,
          "sp": "格里姆斯比·罗伊洛特",
          "pid": "C03",
          "mood": "sad"
        },
        {
          "t": "“上周，他隔着栏杆将一位邻居扔进了河里，我花了所有积蓄周旋，才将他从警察局弄出来。他只与那些流浪的吉卜赛人交往，除此之外，没有人喜欢他，愿意和他交朋友。他经常到吉卜赛人的帐篷里做客，有时还跟着那些吉卜赛人出去流浪好几周。他还喜欢印度的动物，他在庄园里养了一只印度猎豹和一只狒狒，这两只动物在他的庄园里随意乱逛，没有人敢管，因为大家都很怕它们，就跟怕它们的主人一样。",
          "si": 27,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“了解了这些情况后，你们不难想象，我和姐姐朱莉娅的生活有多糟糕，我们是不会有同龄伙伴陪伴的，我们在这个庄园里生活得很孤独。除了这些，我们还要料理家务，几乎家里所有的事情都由我们两姐妹来管理。我的姐姐刚刚30岁就已经头发花白了,就和我现在一样,更不幸的是,她30岁时就去世了。”",
          "si": 28,
          "sp": "格里姆斯比·罗伊洛特",
          "pid": "C03",
          "mood": "sad"
        }
      ],
      "grants": []
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“你的姐姐已经死了?”福尔摩斯问。",
          "si": 29,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "“她是在两年前死的，我现在焦虑的事也和她去世的事有关。我和朱莉娅有一个姨妈，住在哈罗附近。我们偶尔会去小住一下。两年前，朱莉娅到她家去过圣诞节，在那里认识了一位海军陆战队少校，后来他们相爱并订了婚。我们的继父听说这件事情后什么都没说，看起来朱莉娅将顺利嫁人并开始新的生活了。可是，事情并没有按照我们想象的样子发展下去。在离举行婚礼还不到两周的时候，可怕的事情发生了，我唯一的姐姐不幸离开了人世。”",
          "si": 30,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "福尔摩斯靠在椅背上，一直闭着眼睛认真听。这时，他睁开眼睛，看了看叙述人。",
          "si": 31,
          "sp": null
        },
        {
          "t": "“请尽量多描述一下细节。”",
          "si": 32,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“好的，福尔摩斯先生，这并不难，因为那个晚上已经深深地刻在我的脑海里了。我说过，我们住的庄园非常古老，只有一侧的耳房现在还住着人，我们的卧室在耳房的一楼。这些卧室中的第一间是继父的，第二间是我姐姐的，第三间是我的。这些房间彼此独立，互不相通。卧室的房门都朝向一条共同的过道，三个房间的窗户都面向草坪。请问，我这样讲是不是够详细呢，福尔摩斯先生?”",
          "si": 33,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“很详细，请继续这样讲下去。”",
          "si": 34,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“发生不幸的那个晚上，继父早早地回到了自己的房间，他并没有马上就寝，而是在吸印度雪茄烟。我之所以知道这些，是因为雪茄烟呛人的味道飘进了我姐姐的房间，我姐姐非常讨厌这种味道。因此，她离开自己的房间来我的房间找我，我们谈了谈她即将举行的婚礼。到了11点，她起身回自己的房间，但是走到门口时她停了下来，回过头。",
          "si": 35,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        }
      ],
      "grants": []
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“‘告诉我，海伦，’她说，‘深夜的时候，你有没有听到过口哨声?’",
          "si": 36,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“从来没有听到过。’我说。",
          "si": 37,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“‘那你睡着的时候也不可能吹口哨吧?” “·当然不会，你为什么会这么问呢?’",
          "si": 38,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“因为这几天，大约凌晨3点钟，我总是能清晰地听到轻轻的口哨声。我睡觉很轻，所以有时会被这声音吵醒。我也不知道那声音是从哪儿来的，我当时猜测它可能来自隔壁房间，也可能来自草坪，于是我想，我要找个时间问问你是否也听到了。’",
          "si": 39,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“‘我没有听到过,可能是在种植园那边扎营的吉卜赛人弄出来的声响吧。”我说。",
          "si": 40,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“‘有可能，可是你为什么没有听到呢?’",
          "si": 41,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“‘我睡觉比你沉，所以没听到。’",
          "si": 42,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“听完我的话，姐姐扭头冲我笑了笑，然后帮我把房门轻轻锁好，走了出去。不一会儿，我就听到她用钥匙开自己房门的声音。”",
          "si": 43,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“锁好房门?”福尔摩斯疑惑地问，“你们总是习惯夜里把自己锁在房间里吗?”",
          "si": 44,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“是的，因为继父养了一只印度猎豹和一只狒狒。我们觉得把房门锁上，会更安全些。”",
          "si": 45,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“哦，是这样，我明白了，请你继续讲吧。”",
          "si": 46,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“听完姐姐的话，我很久都没有睡着，心里充满不安，有一种大祸临头的感觉，可能这就是所谓的孪生姐妹之间特有的心理默契吧。那天晚上下起了暴雨，狂风席卷着窗外的一切，雨点砸在窗户上噼里啪啦地响。突然，就在暴风雨猛烈敲击的声响中，传来一声我姐姐惊恐的尖叫，那声音歇斯底里。我一下子从床上跳了起来，裹上一块披肩就往外冲。就在我慌乱地打开自己房门的时候，我仿佛听到了一声轻轻的口哨声，口哨一停，紧接着便是‘哐啷’一声,那声音就像是什么金属物件掉在了地上一样。我没有多想，顺着走廊跑到了姐姐的房间门口，那时她房间的门已经打开了，我瞪大双眼，想知道什么会从那",
          "si": 47,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "tense"
        }
      ],
      "grants": [
        "whistle",
        "locked"
      ]
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "里出来。走廊里的灯光照进门里，我看见姐姐出现在房门口。她伸着手跌跌撞撞地走出来，瘫倒在地上，她的四肢剧烈地抽搐着，脸白得像纸一样。我冲过去，俯下身子刚想把她抱起来时，她突然凄厉地叫喊起来:‘海伦，天啊!海伦!是那条带子!那条带斑点的带子!’她抬起手指着继父的房间，还想说什么，可没来得及说就又抽搐起来。",
          "si": 48,
          "sp": null
        },
        {
          "t": "“我大声喊我的继父，他穿上睡衣，急忙跑出来。当他到时，我姐姐已经昏了过去。尽管他从村里请来了医生，想了很多办法，但一切已经回天乏术了。我姐姐的气息越来越微弱，直到最后咽气，她也没有再清醒过来。我姐姐就这样离开了人世，她的婚礼最终变成了葬礼，这就是她悲惨的结局。”",
          "si": 49,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "“等一等，”福尔摩斯打断了她的话，问，“你敢肯定你听到了口哨声和金属落地的声音吗?你真的确定你听到了吗?”",
          "si": 50,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“验尸官也这样问过我，我确定我听到了。但在风雨交加的晚上，加上老房子年久失修的部位总咯咯吱吱地响，我也有可能听错了。”",
          "si": 51,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“你姐姐穿着什么?”",
          "si": 52,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“穿着睡衣，我还在她的右手里发现了点燃过的火柴棍，左手握着一个火柴盒。”",
          "si": 53,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“嗯，看来她在出事的时候点燃火柴查看过四周。验尸官最后得出了什么结论?”",
          "si": 54,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        }
      ],
      "grants": [
        "dying_words"
      ],
      "ref": "julia-death",
      "refTitle": "两年前，朱莉娅的最后一夜"
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“验尸官非常认真地调查了这件案子。他们都认为我脾气火暴的继父有问题，但最终也没有找到什么可靠的证据，所以最后，对我姐姐的死，他们并没有给出任何令人满意的答复。我姐姐房间的门是由室内的门锁锁住的，她房间的窗户每天晚上都关得严严实实，通到房间里的烟囱虽然很大，但里面却用四把大锁环锁着。房间里的每一寸地板和墙壁都被人仔细地检查过，没有发现任何可疑之处。因此，我敢肯定我姐姐在遭遇不测的时候，房间里只有她一个人。而且，在她身上没有发现任何因为暴力而导致的伤口或瘀青。”",
          "si": 55,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "“会不会是毒药?”",
          "si": 56,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“医生们对此做过检查，但没有查出来。”",
          "si": 57,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "keen"
        },
        {
          "t": "“那你对你姐姐的死因有什么看法?”",
          "si": 58,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "“我觉得她可能看到了无法想象的恐怖东西，以致过于恐惧和害怕而导致死亡。”",
          "si": 59,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "tense"
        },
        {
          "t": "“那时有吉卜赛人在种植园吗?”",
          "si": 60,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“那儿经常有吉卜赛人。”",
          "si": 61,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“你对她提到的带斑点的带子有没有什么想法?”",
          "si": 62,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“那可能是她被吓得神志不清时说的胡话，或者她指的是总在种植园扎营的那些吉卜赛人，因为他们当中有很多人戴着带斑点的头巾。这些都是我的猜测而已，长久以来我一直没有弄清楚她用这个词究竟想要说明什么。”",
          "si": 63,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“不，绝不会仅仅如此，这里面隐含了更多的东西才对。”福尔摩斯不满意地摇摇头说，“请继续讲下去。”",
          "si": 64,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        }
      ],
      "grants": []
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“现在距离那件悲惨的事情已经两年了，就在一个月前，一位相识多年的亲密朋友向我求婚了，他叫珀西·阿米塔奇，住在克兰霍特。我们已经商量好在春天举行婚礼，我的继父对此没有表示异议。但在前两天，这所庄园住人的那栋耳房开始进行修缮，我卧室的墙壁被钻了些洞，所以我搬到我姐姐丧命的那间屋子里去住了，睡在她睡过的那张床上。本来也没有什么，但就在昨天晚上，我突然听到了她曾经在死前向我提起过的那轻微的口哨声，我吓得一下子就跳了起来，赶紧点着灯四处查看，但是房间里什么也没有。我实在害怕，再也不敢重新上床睡觉了，就穿好衣服，一直坐到天亮。当天边刚透出一缕曙光时，我就赶紧悄悄地溜出来，到对面的克朗旅店雇了一辆单马车，赶到莱塞黑德，坐头一班火车来到您这儿。”",
          "si": 65,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "tense"
        },
        {
          "t": "“很好，你这样做很聪明。”福尔摩斯说，“不过，你确定将所有事情都告诉我了吗?”",
          "si": 66,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“确定。”",
          "si": 67,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        }
      ],
      "grants": []
    },
    {
      "type": "hotspot",
      "id": "S68",
      "conclusion": "不，你并没有将全部情况坦诚地说出来。",
      "prompt": "是什么让福尔摩斯这样判断？在画面里找出来。",
      "scene": "baker-consult.jpg",
      "hotspots": [
        {
          "t": "她攥紧又松开、欲言又止的手",
          "x": 50,
          "y": 72,
          "w": 13,
          "h": 11,
          "ok": true
        },
        {
          "t": "手套缝里露出的车票",
          "x": 58,
          "y": 80,
          "w": 17,
          "h": 16,
          "bad": "车票说明行程——她可没瞒着这个。"
        },
        {
          "t": "书架旁的烟斗",
          "x": 1,
          "y": 42,
          "w": 11,
          "h": 12,
          "bad": "烟斗与此无关。"
        },
        {
          "t": "窗边的药瓶架",
          "x": 22,
          "y": 26,
          "w": 11,
          "h": 14,
          "bad": "药瓶架与此无关。"
        }
      ]
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“先生，我不明白您的意思。\"",
          "hl": true,
          "si": 69,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        }
      ],
      "grants": []
    },
    {
      "type": "hotspot",
      "id": "S70",
      "conclusion": "你的继父虐待你。",
      "prompt": "这个结论的来源是？在画面里找出来。",
      "scene": "bruise-reveal.jpg",
      "hotspots": [
        {
          "t": "手腕上被大手握出的瘀青痕迹",
          "x": 47,
          "y": 54,
          "w": 15,
          "h": 9,
          "ok": true
        },
        {
          "t": "她低垂羞惭的脸",
          "x": 66,
          "y": 22,
          "w": 14,
          "h": 14,
          "bad": "神情是情绪，瘀青才是事实。"
        },
        {
          "t": "桌上的放大镜",
          "x": 70,
          "y": 78,
          "w": 16,
          "h": 9,
          "bad": "放大镜是工具，不是证据。"
        },
        {
          "t": "壁炉上的烛火",
          "x": 50,
          "y": 20,
          "w": 8,
          "h": 10,
          "bad": "烛火与此无关。"
        }
      ]
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“你的继父虐待你。”福尔摩斯说。",
          "si": 71,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "furious"
        },
        {
          "t": "这位女士红着脸，重新遮好手腕说:“继父的力气很大，他可能自己并不知道这一点。”",
          "si": 72,
          "sp": null
        },
        {
          "t": "福尔摩斯没有再说什么，他托着下巴，沉思了很久，最后说道:“这个案子很复杂，我需要了解的细节太多了，所以还不能贸然制订什么计划来帮助你。但事情到了这一步，已经不能再拖延了，这很危险。请问，我们是否可以今天就赶到你的住所，并瞒着你的继父，查看一下你们住的房间呢?”",
          "si": 73,
          "sp": null
        },
        {
          "t": "“很凑巧，他说过今天要进城办理一些十分重要的事情，很可能一整天都不在家。虽然家里还有一位女管家，但是她的年纪很大而且反应很迟钝，我很容易就能把她支走。你们不会遇到太多妨碍的。”",
          "si": 74,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“很好。华生，跟我走一趟，行吧?”",
          "si": 75,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“没问题。”我回答。",
          "si": 76,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“我们一起去，你还有其他事情吗?”福尔摩斯问委托人。",
          "si": 77,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“我先去城里办两件事，之后坐12点钟的火车回家，那样我就能一直在家等候你们到来了。”",
          "si": 78,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“我们午后不久会到。我还有些小事要办一下，你现在就要走吗?要不要留下来吃点儿早点?”",
          "si": 79,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“不了，我要赶紧回去。将烦心事说给你们听后，我心情放松多了，很感谢你们。我会在下午一直等候你们的，期待你们的光临。”说完，她放下面纱，便悄悄地离开了。",
          "si": 80,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        }
      ],
      "grants": []
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“华生，你对这件事有什么看法?”福尔摩斯问。",
          "si": 81,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“这是一个毒辣的阴谋。”",
          "si": 82,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“绝对够毒的。”",
          "si": 83,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“这位女士说地板和墙壁都完好无损，门窗和烟囱钻不进人，如果这些情况属实，那她姐姐死时确实是一个人在卧室的。”",
          "si": 84,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "“那半夜的口哨声如何解释?还有她姐姐死前说的那些莫名其妙的话，又该怎么理解?斯托纳小姐听到了金属落地的声音，那又是怎么回事呢?我们有理由相信，她的继父并不想让她结婚。沿着这些线索去查证，这件案子有可能就会真相大白!”",
          "si": 85,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "“想不通。”我如实回答。",
          "si": 86,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“还有那些吉卜赛人，当时在做什么呢?”",
          "si": 87,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“不知道。”",
          "si": 88,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“我们缺少很多信息。”",
          "si": 89,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“正因如此，我们才需要到斯托克莫兰去一趟。啊，真让人想不通啊，这到底是怎么一回事呢?”",
          "si": 90,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        }
      ],
      "grants": []
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "正当我和福尔摩斯陷入思考时，一个身形巨大的男人突然撞开了我们的门，挡在门口。他头戴黑色高礼帽，身上穿着长礼服，手里挥着一根猎鞭，把房门堵得严严实实的。他满脸皱纹，皮肤被太阳晒得黝黑，满脸邪恶的神情，",
          "si": 91,
          "sp": null
        },
        {
          "t": "一会儿看看我，一会儿看看福尔摩斯，眼神像猛禽一般凶狠。",
          "si": 92,
          "sp": null
        },
        {
          "t": "“你们俩，谁是福尔摩斯?”这头残忍的猛兽问道。",
          "si": 93,
          "sp": "格里姆斯比·罗伊洛特"
        },
        {
          "t": "“我就是，先生。不过，冒昧问一下，您是哪位?”",
          "si": 94,
          "sp": "夏洛克·福尔摩斯"
        },
        {
          "t": "“格里姆斯比·罗伊洛特医生。”",
          "si": 95,
          "sp": "格里姆斯比·罗伊洛特",
          "pid": "C03",
          "mood": "furious"
        },
        {
          "t": "“噢，请坐。”福尔摩斯客气地说。",
          "si": 96,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“少来这一套，我知道我的继女来过你这里，因为我在跟踪她。她跟你说了些什么?”",
          "si": 97,
          "sp": "格里姆斯比·罗伊洛特",
          "pid": "C03",
          "mood": "furious"
        },
        {
          "t": "“都这个时节了，天还这么冷啊。”福尔摩斯说。",
          "si": 98,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“少废话，她都跟你说了些什么?”",
          "si": 99,
          "sp": "格里姆斯比·罗伊洛特",
          "pid": "C03",
          "mood": "furious"
        },
        {
          "t": "“不过，番红花开得倒挺旺。”福尔摩斯轻描淡写地说。",
          "si": 100,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“你耍我是不是?”老头儿上前一步，恶狠狠地盯着福尔摩斯，“我知道你是谁，一个爱管闲事的混蛋。”",
          "si": 101,
          "sp": "格里姆斯比·罗伊洛特"
        },
        {
          "t": "福尔摩斯不说话，只是看着他笑。",
          "si": 102,
          "sp": null
        },
        {
          "t": "“福尔摩斯，一个爱管闲事的混蛋。”老头儿又重复一遍，瞪着眼，咬着牙，注视着福尔摩斯。",
          "si": 103,
          "sp": "格里姆斯比·罗伊洛特"
        },
        {
          "t": "福尔摩斯依旧微笑不语。",
          "si": 104,
          "sp": null
        },
        {
          "t": "“你这个苏格兰场的小喽啰，少来干预我的事!”",
          "si": 105,
          "sp": "格里姆斯比·罗伊洛特",
          "pid": "C03",
          "mood": "furious"
        },
        {
          "t": "福尔摩斯大笑起来。",
          "si": 106,
          "sp": null
        },
        {
          "t": "“哎呀，您说话真有意思。”福尔摩斯说，“走的时候记得关上门，有风吹进来了。”",
          "si": 107,
          "sp": "夏洛克·福尔摩斯"
        }
      ],
      "grants": [],
      "chapter": "罗伊洛特的警告"
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“我可不是好惹的，看着!”他说着顺手抓起放在旁边的火钳，用他那双褐色的大手把它掰弯了，“别再惹我，否则小心你的脖子和它一样。”他“哐”的一声把火钳又扔回壁炉里，大步流星地走出了房间。",
          "si": 108,
          "sp": "格里姆斯比·罗伊洛特"
        },
        {
          "t": "“他居然蛮不讲理地把我和苏格兰场的那些人混为一谈!”福尔摩斯笑着说，“我承认我没有他强壮，但他要是再多待一会儿，我也会让他见识见识我的力量。”说着，他拾起那把火钳，猛地又把它掰直了。",
          "si": 109,
          "sp": "夏洛克·福尔摩斯"
        },
        {
          "t": "“不过，这个小插曲倒是为我们的案子增添了不少欢乐!哎，真希望那位小姐不会因为不小心而受到这个畜生的虐待。华生，我们还是赶紧吃早饭吧，吃完饭我要去医生协会调查一下，看看在那里能不能搞到关于这个医生更多的资料。”",
          "si": 110,
          "sp": "夏洛克·福尔摩斯"
        },
        {
          "t": "快1点的时候，夏洛克·福尔摩斯手里拿着一张写满笔记和数字的纸回来了。",
          "si": 111,
          "sp": null
        }
      ],
      "grants": []
    },
    {
      "type": "hotspot",
      "id": "S112",
      "conclusion": "这份遗嘱能给那位医生每年带来 250 镑的收入——海伦一结婚，这笔钱就要易主。",
      "prompt": "福尔摩斯的依据，从哪里来？在画面里找出来。",
      "scene": "will-notes.jpg",
      "hotspots": [
        {
          "t": "写满数字的查证笔记",
          "x": 40,
          "y": 60,
          "w": 22,
          "h": 9,
          "ok": true
        },
        {
          "t": "火漆封缄的遗嘱",
          "x": 52,
          "y": 74,
          "w": 18,
          "h": 8,
          "bad": "遗嘱是原文——250 镑是算出来的结论。"
        },
        {
          "t": "桌上的放大镜",
          "x": 76,
          "y": 68,
          "w": 13,
          "h": 8,
          "bad": "放大镜是工具，不是依据。"
        },
        {
          "t": "燃烧的烛台",
          "x": 78,
          "y": 34,
          "w": 10,
          "h": 16,
          "bad": "烛台只管照明。"
        }
      ]
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "到了滑铁卢车站，我们坐上开往莱塞黑德的火车，到站后又转乘了一辆双轮马车，奔向萨里单行车道。那天天气晴朗，万里无云，路边的树篱刚刚露出嫩芽，在阳光的照射下闪着绿光，空气里满是沁人心脾的泥土的气息。这般美好的风光与我们正在经手的案子形成了鲜明的比照。福尔摩斯坐在车上，用帽子遮住眼睛，陷入沉思之中。",
          "si": 113,
          "sp": null
        },
        {
          "t": "突然，他抬起头，指着远处的草坪对我说:“看，那边。”",
          "si": 114,
          "sp": null
        },
        {
          "t": "我顺着福尔摩斯指的方向看去，看到树丛之中耸立着一个古老庄园的灰色墙壁和红色屋顶。",
          "si": 115,
          "sp": null
        },
        {
          "t": "“那是斯托克莫兰吗?”",
          "si": 116,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“没错，那是格里姆斯比·罗伊洛特医生的住处。”",
          "si": 117,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“那就是我们的目的地。”福尔摩斯说。",
          "si": 118,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“你们要想去那里，走小路会近许多。瞧，就在那儿，穿过篱笆两边的台阶，有位小姐正走的那条路。沿着它走，很快就能到。”马车夫说。",
          "si": 119,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“那一定是斯托纳小姐，我们就按车夫说的走吧。”福尔摩斯说。",
          "si": 120,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“好的。”我一边回答，一边起身下车。",
          "si": 121,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“斯托纳小姐，很高兴再见到你。”",
          "si": 122,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "cheerful"
        },
        {
          "t": "“啊，你们准时来，我真高兴。”我们的委托人满脸笑容，急忙上前迎接我们，",
          "si": 123,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "cheerful"
        },
        {
          "t": "“一切顺利，我继父进城了，估计晚上才能回来。”",
          "si": 124,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“我们已经跟格里姆斯比·罗伊洛特医生见过面了。”",
          "si": 125,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        }
      ],
      "grants": []
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "福尔摩斯说完，向斯托纳小姐讲述了事情的经过。斯托纳小姐听完，吓得脸色惨白。",
          "si": 126,
          "sp": null
        },
        {
          "t": "“天啊，他一直跟着我呢!”",
          "si": 127,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“是的。”",
          "si": 128,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“他真狡猾，我时刻被他控制着，真要喘不过气了!他回来后会说些什么呢? 啊，简直不敢想象。”",
          "si": 129,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“今天晚上你把门锁好，别让他靠近你。如果他硬闯，我们会想办法把你送到你姨妈家。现在，我们抓紧时间到房子里查看吧。”",
          "si": 130,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "因为年代久远，斯托克莫兰庄园又没有定期修葺，已经破败不堪，它的墙壁上满是青苔。宅邸的主楼高耸在中央，两边的耳房像螃蟹的钳子一样从主楼两侧伸向两边。右手边的那所耳房看起来比较新，房间里挂着窗帘，烟囱上还飘出青烟，看来这一家人都是住在这所房子里的。福尔摩斯在草坪上来回走着，一点一点地检查那些房间的窗户。",
          "si": 131,
          "sp": null
        },
        {
          "t": "“看来这边就是你的卧室，而中间那个房间就是你姐姐的房间了，至于紧挨着主楼的那间屋子，我想那应该是你继父一罗伊洛特医生的卧室了。”",
          "si": 132,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“你说得很对，先生。但我现在已经搬到中间那间屋子去睡觉了。你也看到了，这所房子正在修缮中。”斯托纳小姐指了指那些靠山墙上竖着的脚手架，不过那里并没有施工的工人。",
          "si": 133,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“可那座墙看起来好像并不需要修缮。”",
          "si": 134,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        }
      ],
      "grants": []
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“是的，所以我觉得这只不过是一个让我换房间的借口。”",
          "si": 135,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“那这三个房间对着过道的墙上是不是也开了窗户呢?”",
          "si": 136,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“是的，但那些窗户都很小，人是根本无法从那里钻进去的。”",
          "si": 137,
          "sp": "海伦·斯托纳",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“看来从那边进入你们的房间是不可能的了，因为你们晚上也会把门锁严的。那你现在去房间里把百叶窗也锁上，我要检查一下这边的窗户。”",
          "si": 138,
          "sp": "夏洛克·福尔摩斯",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "斯托纳小姐马上按照福尔摩斯的吩咐去做了。",
          "si": 139,
          "sp": null
        },
        {
          "t": "福尔摩斯上上下下将百叶窗的每一个缝隙都检查了一遍，想了各种办法要把窗子打开，但最后都没有成功。然后，他又拿出放大镜仔细观察，发现合页是铁制的，镶嵌在石墙上。",
          "si": 140,
          "sp": null
        }
      ],
      "grants": []
    }
  ],
  "storyDyad": [
    "夏洛克·福尔摩斯",
    "海伦·斯托纳"
  ],
  "finale": {
    "image": "finale-snake.jpg",
    "title": "终章 · 沼地蝰蛇",
    "death": [
      "那真是一幅令人震惊的画面。房间里的小圆桌上放着一盏灯，照着那柜门半开的铁保险柜。桌旁的那把木椅上坐着罗伊洛特医生，他的一双眼睛因为恐惧瞪得大大的，死死地盯着天花板的一角，他的额头上紧紧地缠绕着一条奇怪的、带有褐色斑点的黄带子。我们走进去的时候，他既没有作声，也没有动一动。",
      "我向前跨了一步，只见那条带斑点的带子开始蠕动起来。接着，从罗伊洛特医生的头发中间钻出一个令人作呕的蛇头，原来那带子是条毒蛇!",
      "“这是一条沼地蝰蛇!”福尔摩斯喊道， “印度最毒的毒蛇，医生被咬后不到十秒钟就已经死去了。真是恶有恶报，阴谋家最终掉到自己挖的陷阱里去了!现在我要把这条令人恶心的毒蛇弄回它的藏身之地去，然后我们还要把斯托纳小姐转移一下，之后再通知一下警察，让他们来看看这里发生的事情!”说着，他立即从死者的膝盖上取过那条鞭子，用打好的绳圈，套住了那条蛇的脖子，然后把它拉起来，扔到了铁柜子里。当福尔摩斯将柜门关上时，这一切也随之结束了。至于后来，我们是如何对斯托纳小姐讲述这件悲伤的事情，又是如何让警察相信医生是因为玩弄危险宠物而身亡的，这些经过也就不必赘述了。"
    ],
    "reveals": [
      {
        "text": "“亲爱的华生，”他说，“当我发现那令人恐慌的危险既不会通过窗子，也不会通过房门进入斯托纳小姐的卧室时，我的注意力很快就转移到那个古怪的通气孔和那根悬挂在床头做摆设的铃拉绳上了。当我又发现那张床是被螺丝钉固定在地板上的时候，这些奇怪的事情立刻引起了我的怀疑。我猜测那根绳子其实是个桥梁，是为了方便什么东西钻过通气孔爬到那张不能移动的床上去的。这种猜测使我立即就想到了蛇，因为医生恰好养了些印度动物。他接受过训练，能够用这种任何化学实验都检测不出的蛇毒来杀人也不足为奇。况且对于验尸官而言，这种被蛇咬过的小洞实在很难发现。接着，我想起了那个口哨声。如果是蛇的话，天一亮医生就必须把它召唤回去，以免被人发现，所以口哨声就是用来召唤蛇的。而我们见到的那只碟子，很可能就是用来盛放牛奶，以便奖励顺利爬回去的那条毒蛇的。",
        "hl": true
      },
      {
        "text": "“当然这条蛇也不是什么都能如医生所愿，比如医生是无法指使这条蛇去咬被害人的。但这并不代表它永远都不会攻击被害人，只要医生每天晚上都把这条蛇放出去，迟早有一天会得手的，而那张木椅子也因此留下了长期被双脚踩踏的痕迹。也许在斯托纳小姐的姐姐遇害前的几个晚上，这条蛇都去过她的房间，而那位可怜的小姐可能在死之前，其实已经在死亡边缘徘徊很多次了。",
        "hl": true
      },
      {
        "text": "“至于斯托纳小姐听到的金属撞击声，很明显是她的继父急急忙忙地把毒蛇关进那个铁保险柜时发出的。当我们在寂静的黑夜里等待时，一听到那东西发出的咝咝声，我就马上点着灯并把它抽打了回去。我那几藤条够它受的，可能疼痛激怒了那条毒蛇，并引发了它原本的攻击性，结果它从通气孔爬回去之后，就对它见到的第一个人狠狠地咬了一口。这样，我对罗伊洛特医生的死负有间接责任，但是，我一点儿也不感到内疚。”福尔摩斯冷冷地说。",
        "hl": true
      }
    ]
  },
  "kg": {
    "source": "斑点带子",
    "lang": "zh",
    "note": "知识图谱：LLM 从原文抽取的实体/关系/事件。discovered 数组由引擎运行时填充（初始为空），侧边栏和图谱可视化只显示已发现的实体。",
    "entities": [
      {
        "id": "KG01",
        "name": "海伦·斯托纳",
        "type": "character",
        "desc": "萨里郡斯托克莫兰庄园的继女，孪生姐妹中的幸存者",
        "firstSeen": "L133",
        "discoverOn": "intro"
      },
      {
        "id": "KG02",
        "name": "夏洛克·福尔摩斯",
        "type": "character",
        "desc": "贝克街的咨询侦探",
        "firstSeen": "L55",
        "discoverOn": "intro"
      },
      {
        "id": "KG03",
        "name": "约翰·华生",
        "type": "character",
        "desc": "退伍军医，记录者",
        "firstSeen": "L56",
        "discoverOn": "intro"
      },
      {
        "id": "KG04",
        "name": "格里姆斯比·罗伊洛特",
        "type": "character",
        "desc": "庄园主人，曾在印度行医",
        "firstSeen": "L134",
        "discoverOn": "topic_locked"
      },
      {
        "id": "KG05",
        "name": "朱莉娅·斯托纳",
        "type": "character",
        "desc": "海伦的孪生姐姐，两年前死亡",
        "firstSeen": "L159",
        "discoverOn": "topic_whistle"
      },
      {
        "id": "KG06",
        "name": "斯托克莫兰庄园",
        "type": "location",
        "desc": "萨里郡的古老庄园，两翼坍废",
        "firstSeen": "L225",
        "discoverOn": "intro"
      },
      {
        "id": "KG07",
        "name": "案发卧室",
        "type": "location",
        "desc": "朱莉娅死去的那间房",
        "firstSeen": "L225-L230",
        "discoverOn": "explore_helenroom"
      },
      {
        "id": "KG08",
        "name": "罗伊洛特的书房",
        "type": "location",
        "desc": "铁保险柜所在的房间",
        "firstSeen": "L740-L745",
        "discoverOn": "explore_roylottroom"
      },
      {
        "id": "KG09",
        "name": "贝克街221B",
        "type": "location",
        "desc": "福尔摩斯的住所",
        "firstSeen": "L14",
        "discoverOn": "intro"
      },
      {
        "id": "KG10",
        "name": "假铃绳",
        "type": "item",
        "desc": "不连任何线的铃绳，绳穗搭在枕上",
        "firstSeen": "L714-L720",
        "discoverOn": "clue_rope"
      },
      {
        "id": "KG11",
        "name": "通风口",
        "type": "item",
        "desc": "不朝室外只通隔壁的新开口",
        "firstSeen": "L718-L727",
        "discoverOn": "clue_vent"
      },
      {
        "id": "KG12",
        "name": "铁保险柜",
        "type": "item",
        "desc": "书房里的厚重铁柜",
        "firstSeen": "L748",
        "discoverOn": "clue_safe"
      },
      {
        "id": "KG13",
        "name": "牛奶碟",
        "type": "item",
        "desc": "柜顶的白瓷碟，里面是新鲜牛奶",
        "firstSeen": "L760",
        "discoverOn": "clue_milk"
      },
      {
        "id": "KG14",
        "name": "结圈狗鞭",
        "type": "item",
        "desc": "鞭梢打成活圈的狗鞭",
        "firstSeen": "L774-L776",
        "discoverOn": "clue_whipcord"
      },
      {
        "id": "KG15",
        "name": "遗嘱",
        "type": "item",
        "desc": "母亲的遗嘱抄件，年金条款被圈过",
        "firstSeen": "L545-L554",
        "discoverOn": "clue_docs"
      },
      {
        "id": "KG16",
        "name": "沼泽蝰",
        "type": "item",
        "desc": "印度最毒的蛇，十秒杀人",
        "firstSeen": "L1062",
        "discoverOn": "ending",
        "hidden": true
      },
      {
        "id": "KG17",
        "name": "斑点带子",
        "type": "concept",
        "desc": "朱莉娅的临终遗言",
        "firstSeen": "L301",
        "discoverOn": "topic_dying_words"
      },
      {
        "id": "KG18",
        "name": "吉普赛营地",
        "type": "location",
        "desc": "草坪尽头的营火与斑点头巾",
        "firstSeen": "L188-L192",
        "discoverOn": "clue_gipsy"
      },
      {
        "id": "KG19",
        "name": "印度野兽",
        "type": "concept",
        "desc": "猎豹与狒狒，夜夜游荡",
        "firstSeen": "L192-L195",
        "discoverOn": "clue_animals"
      },
      {
        "id": "KG20",
        "name": "阿米蒂奇",
        "type": "character",
        "desc": "海伦的未婚夫，珀西·阿米蒂奇",
        "firstSeen": "L370",
        "discoverOn": "topic_move"
      }
    ],
    "relations": [
      {
        "source": "KG01",
        "target": "KG04",
        "type": "继父与继女",
        "evidence": "L133-L134",
        "discoverOn": "intro"
      },
      {
        "source": "KG01",
        "target": "KG05",
        "type": "孪生姐妹",
        "evidence": "L159-L160",
        "discoverOn": "topic_whistle"
      },
      {
        "source": "KG02",
        "target": "KG03",
        "type": "搭档",
        "evidence": "L56-L57",
        "discoverOn": "intro"
      },
      {
        "source": "KG01",
        "target": "KG02",
        "type": "委托人",
        "evidence": "L55-L131",
        "discoverOn": "intro"
      },
      {
        "source": "KG04",
        "target": "KG05",
        "type": "继父与继女",
        "evidence": "L158-L170",
        "discoverOn": "topic_locked"
      },
      {
        "source": "KG04",
        "target": "KG12",
        "type": "拥有",
        "evidence": "L748",
        "discoverOn": "clue_safe"
      },
      {
        "source": "KG04",
        "target": "KG13",
        "type": "使用",
        "evidence": "L760-L763",
        "discoverOn": "clue_milk"
      },
      {
        "source": "KG04",
        "target": "KG14",
        "type": "使用",
        "evidence": "L774-L776",
        "discoverOn": "clue_whipcord"
      },
      {
        "source": "KG10",
        "target": "KG11",
        "type": "相邻",
        "evidence": "L718-L727",
        "discoverOn": "clue_vent"
      },
      {
        "source": "KG05",
        "target": "KG07",
        "type": "死于",
        "evidence": "L205-L210",
        "discoverOn": "topic_whistle"
      },
      {
        "source": "KG01",
        "target": "KG20",
        "type": "订婚",
        "evidence": "L370-L372",
        "discoverOn": "topic_move"
      },
      {
        "source": "KG06",
        "target": "KG07",
        "type": "包含",
        "evidence": "L225-L230",
        "discoverOn": "explore_helenroom"
      },
      {
        "source": "KG06",
        "target": "KG08",
        "type": "包含",
        "evidence": "L740",
        "discoverOn": "explore_roylottroom"
      },
      {
        "source": "KG16",
        "target": "KG04",
        "type": "凶器的主人",
        "evidence": "L1062",
        "discoverOn": "ending",
        "hidden": true
      }
    ],
    "events": [
      {
        "id": "KGE01",
        "name": "朱莉娅之死",
        "actors": [
          "KG05",
          "KG04"
        ],
        "time": "两年前",
        "desc": "死在反锁的卧室里，临终喊出斑点带子",
        "evidence": "L205-L317",
        "discoverOn": "topic_whistle"
      },
      {
        "id": "KGE02",
        "name": "海伦被迫搬房",
        "actors": [
          "KG01",
          "KG04"
        ],
        "time": "当前",
        "desc": "修缮借口把海伦换进死者之床",
        "evidence": "L373-L384",
        "discoverOn": "topic_move"
      },
      {
        "id": "KGE03",
        "name": "罗伊洛特当面威胁",
        "actors": [
          "KG04",
          "KG02"
        ],
        "time": "当前",
        "desc": "徒手拧弯火钳，警告侦探别多管闲事",
        "evidence": "L520-L526",
        "discoverOn": "explore_roylottroom"
      }
    ]
  },
  "assets": {
    "scenes": {
      "grounds": "assets/grounds.jpg",
      "helenroom": "assets/generated/speckled-band/scenes/helenroom.png",
      "roylottroom": "assets/generated/speckled-band/scenes/roylottroom.png",
      "vigil": "assets/generated/speckled-band/scenes/vigil.png"
    },
    "characters": {
      "C02": "assets/generated/speckled-band/characters/C02.png",
      "C04": "assets/generated/speckled-band/characters/C04.png",
      "C01": "assets/generated/speckled-band/characters/C01.png",
      "C03": "assets/generated/speckled-band/characters/C03.png",
      "C05": "assets/generated/speckled-band/characters/C05.png"
    }
  }
};
  if (typeof module !== "undefined" && module.exports) module.exports = CASE;
  root.SpeckledCase = CASE;
})(typeof globalThis !== "undefined" ? globalThis : this);

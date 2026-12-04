/* 由英文案件 JSON 同步生成，保留浏览器和 Node 的原版接口。 */
(function (root) {
  const data = {
  "meta": {
    "slug": "canterville",
    "title": "The Canterville Ghost",
    "subtitle": "1884 · A manor nobody wanted",
    "source": "Oscar Wilde, The Canterville Ghost (Project Gutenberg #14522, public domain)",
    "sourceUrl": "https://www.gutenberg.org/files/14522/14522-h/14522-h.htm",
    "license": "Public domain; Chinese adaptation written for this platform",
    "lineRefBase": "worldpacks/canterville/story.txt",
    "blurb": "An American minister buys a haunted house. Bloodstains return and chains rattle at midnight. Behind the walls waits someone unable to rest. Unravel three centuries of remorse."
  },
  "intro": {
    "kicker": "Canterville Chase · 1884",
    "title": "The Canterville Ghost",
    "text": "Mr. Otis buys the manor nobody wants. The bloodstain returns; chains sound at midnight. His family plans a scientific cure for the ghost. Only fifteen-year-old Virginia suspects he wants someone to listen.",
    "button": "Open the manor doors →"
  },
  "chapterTitles": {
    "baker": "Chapter I · Moving in",
    "explore": "Chapter II · Three old places",
    "conflicts": "Chapter III · Rumour and observation",
    "deduce": "Chapter IV · Three gifts of peace",
    "vigil": "Chapter V · The Garden of Death",
    "ending": "Chapter VI · After dawn"
  },
  "phaseMeta": {
    "baker": {
      "title": "The great hall · an account of the facts",
      "tag": "Listen",
      "intro": "The minister rejects superstition, but the facts remain. Listen or ask directly. Your choices shape this family’s attitude to its ghost.",
      "askPlaceholder": "Ask Mr. Otis directly…",
      "askButton": "Speak",
      "askerLabel": "You",
      "personaName": "Mr. Otis",
      "personaId": "C03",
      "sceneContext": "The great hall of Canterville Chase",
      "replyPrefix": "Tell us",
      "replySuffix": "—tell it plainly.",
      "recordedPrefix": "Account recorded · ",
      "departDone": "See the house for yourself →",
      "departIncomplete": "Explore the house → (ask more along the way)"
    },
    "explore": {
      "title": "Canterville Chase · three old places",
      "tag": "Companions",
      "arriveText": "You carry a lamp into the manor. Something watches from the walls.",
      "arriveTextIncomplete": "You carry a lamp inside. There will be time to talk along the way.",
      "followupLabel": "Ask Sir Simon:",
      "foundTemplate": "Recorded: {title}",
      "motiveUnlockSuffix": "(you understood its meaning)",
      "deduceButton": "Assemble the conditions for peace →",
      "collectFirst": "Explore the manor first."
    },
    "deduce": {
      "title": "Three gifts for a restless soul",
      "tag": "Consider",
      "intro": "The prophecy calls for prayer from golden lips, blossom on a barren tree, and a child’s tears. Only then can the house find peace.",
      "allOk": "✓ All three are ready. You know whom to accompany tonight.",
      "notOk": "Something is missing. Listen again, or enter the garden at your own risk.",
      "backExplore": "← Explore further",
      "backBench": "← Review rumour and observation",
      "submit": "Make your choice",
      "toVigil": "Follow Virginia to the Garden of Death →",
      "submittedOk": "All three are ready.",
      "submittedBad": "Some pieces do not fit. Think again."
    },
    "bench": {
      "title": "Rumour and observation",
      "tag": "Superstition or truth? Judge for yourself.",
      "backExplore": "← Return to the manor",
      "skip": "Skip judgment and assemble the three gifts → (at your own risk)",
      "skipResolved": "Everything considered. Assemble the gifts →",
      "submit": "Submit your judgment",
      "lockedTemplate": "You have not seen this yet. Explore the three old places first.",
      "unjudged": "Unconsidered (click to change)",
      "mineLabel": "Your view:",
      "noteRecorded": "Your judgment is recorded.",
      "tabPrefix": " "
    },
    "decision": {
      "tag": "A crucial choice",
      "recordNote": "This choice will shape the family’s ending."
    },
    "vigil": {
      "title": "The Garden of Death · full moon",
      "tagTemplate": "Garden · beat {beat} of {total}",
      "imgAlt": "Night in the Garden of Death",
      "lockTemplate": "“{action}” requires understanding the prophecy and his story.",
      "strikeBlocked": "Speaking now would be presumptuous. You have not understood the prophecy."
    },
    "ending": {
      "restart": "Keep another night’s watch ↺",
      "kinds": {
        "TRUE": "Dawn · the garden blossoms",
        "NORMAL": "Dawn · a lamp still burns",
        "BAD": "Dawn · no peace"
      },
      "truthHeader": "A story three centuries old",
      "recapHeader": "The three gifts · review",
      "recapNote": "Who fulfilled each condition, and how, beside your choices.",
      "portraitHeader": "Your alternate storyline · choice profile",
      "hitLegend": "✓ You made it happen · ○ You missed it · Source line references accompany each entry.",
      "truthNote": "Tonight’s essentials:",
      "statsPending": "Loading choice statistics…",
      "statsOffline": "Statistics unavailable offline.",
      "statsEmpty": "No statistics yet.",
      "download": "Download a sharing card ↓"
    }
  },
  "factLabels": {
    "f_stain_returns": "The returning bloodstain",
    "f_prophecy": "The prophecy on the library window",
    "f_sad_tale": "Simon’s three centuries",
    "f_virginia_tears": "Tears for a sinner",
    "k_gold_gift": "Reading card: the golden gift"
  },
  "worldLines": {
    "originLabel": "Original storyline · Oscar Wilde, public domain",
    "branchLabel": "Your alternate storyline",
    "recapNote": "Who fulfilled each condition, and how, beside your choices."
  },
  "stringTokens": {
    "you": "You",
    "followupAsked": "Sir Simon says:",
    "recordedSuffix": "… (his words are heard)"
  },
  "topics": {
    "t_stain": {
      "fact": "f_stain_returns",
      "label": "The indelible bloodstain",
      "line": "STY-L190-L200",
      "answer": {
        "reply": "Washington removes it with Paragon detergent; it returns each morning, red turning to rust. The housekeeper says Lady Eleanore was murdered there by her husband.",
        "beat": "At “the housekeeper says,” he glances towards the library window."
      }
    },
    "t_prophecy": {
      "fact": "f_prophecy",
      "label": "The prophecy on the library window",
      "line": "STY-L1383-L1397",
      "answer": {
        "reply": "An old verse on the glass promises peace when golden lips offer prayer, the barren almond blossoms, and a child gives tears. Virginia knows every word.",
        "beat": "His voice falls at “golden girl.”"
      }
    }
  },
  "requiredFacts": [],
  "autoFacts": [],
  "locations": {
    "hall": {
      "name": "The great hall",
      "desc": "A high ceiling, a roaring fire, and a stain on the floor that no scrubbing removes.",
      "exits": [
        "corridor"
      ],
      "arriveText": "The hall: bloodstain, hearth, and a family wagering against ghosts.",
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
      "name": "The haunted corridor",
      "desc": "Chains sound at midnight along the bedroom passage, beneath portraits of the Cantervilles.",
      "exits": [
        "hall",
        "garden"
      ],
      "arriveText": "A draught slips through the corridor. Painted eyes follow the lamp.",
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
      "name": "The Garden of Death",
      "desc": "An old almond tree stands in a small garden. It never flowers. Iron rings in the wall hold an old story.",
      "exits": [
        "corridor"
      ],
      "arriveText": "The barren tree and iron rings. The prophecy points here.",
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
      "title": "The returning bloodstain",
      "core": true,
      "line": "STY-L190-L200",
      "note": "A discoloured mark returns to the floor every morning.",
      "inspect": "Red fades to rust. It is old blood, and will not wash away. The housekeeper recalls a tragedy three centuries ago."
    },
    "o_armour": {
      "title": "Armour and lubricant",
      "core": false,
      "line": "STY-L357-L365",
      "note": "A tin of Rising Sun Lubricator stands by the armour, the family’s remedy for midnight noise.",
      "inspect": "The label promises effectiveness even on ghosts. This family means its scepticism."
    },
    "o_chain": {
      "title": "Rusty chains at midnight",
      "core": true,
      "line": "STY-L352-L360",
      "note": "Rusty armour hangs at the corridor’s end. At midnight its chains stir.",
      "inspect": "The rhythm resembles pacing. The sound is weary rather than threatening.",
      "unlocksFact": "f_sad_tale"
    },
    "o_starve": {
      "title": "A gaunt shadow",
      "core": true,
      "line": "STY-L700-L720",
      "note": "A frighteningly thin figure moves slowly and ceremoniously in the lamplight.",
      "inspect": "He repeats a three-hundred-year ritual for someone who is no longer here."
    },
    "o_prophecy": {
      "title": "The window prophecy",
      "core": true,
      "line": "STY-L1383-L1397",
      "note": "Six lines of old verse are etched into the library glass.",
      "inspect": "Golden lips, a sinner’s prayer, almond blossom, a child’s tears: then the house may rest."
    },
    "o_tree": {
      "title": "The barren almond tree",
      "core": true,
      "line": "STY-L1395-L1398",
      "note": "An old tree stands dry-branched in the garden.",
      "inspect": "The prophecy promises blossom. The tree lives, yet never flowers."
    },
    "o_skeleton": {
      "title": "Iron rings and a skeleton",
      "core": true,
      "line": "STY-L1685-L1690",
      "note": "Rings fixed in the garden wall once held a prisoner.",
      "inspect": "The waist-high rings face the tree. Whoever was chained here watched it every day."
    },
    "o_jewels": {
      "title": "Jewels from the ghost",
      "core": true,
      "line": "STY-L1785-L1790",
      "note": "A casket of old jewels, said to be his gift.",
      "inspect": "A ruby glows among them like an apology never spoken."
    }
  },
  "chainSlots": [
    {
      "key": "prayer",
      "label": "A prayer for a sinner",
      "accept": [
        "o_prophecy",
        "f_prophecy"
      ]
    },
    {
      "key": "tears",
      "label": "A child’s tears",
      "accept": [
        "o_tree"
      ]
    },
    {
      "key": "gold",
      "label": "The golden gift",
      "accept": [
        "o_jewels"
      ]
    }
  ],
  "rejectReasons": {
    "o_stain": "The bloodstain explains why. It is not a condition for peace.",
    "o_armour": "The lubricant is a family joke, no part of the ritual.",
    "o_chain": "The chains are a symptom, not one of the three gifts.",
    "o_starve": "His frailty moves you, but the conditions concern what must be done.",
    "o_skeleton": "The skeleton belongs to the past. The gifts must be given now."
  },
  "keyEvidence": [
    "o_prophecy",
    "f_sad_tale"
  ],
  "rejectHint": "The conditions describe deeds, rather than observations.",
  "vigil": {
    "beats": [
      {
        "beat": 1,
        "auto": true,
        "next": [
          "continue"
        ],
        "narr": "Under a full moon, Virginia enters the Garden of Death. You follow. The gaunt figure waits beneath the almond tree.",
        "choiceMeta": {
          "continue": {
            "label": "Follow →"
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
        "narr": "Sir Simon speaks of his wife, the chains, and the verse on the window. Virginia’s eyes fill with tears.",
        "choiceMeta": {
          "continue": {
            "label": "Hear him out →"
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
        "narr": "Virginia turns. “I understand the prophecy. I will pray with him—but you must understand what we are doing.”",
        "choiceMeta": {
          "tears": {
            "label": "Nod. Let Virginia pray for the sinner."
          },
          "call_family": {
            "label": "Fetch the family to witness the night."
          },
          "flee": {
            "label": "Stop Virginia. It is too dangerous."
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
        "lockHint": "Prayer requires understanding both the prophecy and his three centuries."
      }
    ]
  },
  "endings": {
    "reconcile": {
      "type": "TRUE",
      "title": "Blossom · peace",
      "restore": 100,
      "closing": "Virginia kneels in prayer. The almond tree blossoms; a skeleton rests beneath it, freed of chains. Peace settles on the house. For the first time, the Otises feel welcome here."
    },
    "linger": {
      "type": "NORMAL",
      "title": "Lamplight · an interrupted gathering",
      "restore": 55,
      "closing": "By the time the family reaches the garden, the moon has shifted. Simon retreats into the wall. The stain and chains remain, but Virginia knows he is waiting. She will return."
    },
    "abandoned": {
      "type": "BAD",
      "title": "The door closes",
      "restore": 20,
      "closing": "You lead Virginia away. The chains fall silent in surrender, rather than peace. She feels someone still waits in the garden for a prayer that will never come."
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
      "prompt": "The twins stack pillows by the armour, ready to hunt a ghost. Whose side do you take?",
      "options": [
        {
          "id": "stop",
          "label": "Stop them. You are mocking a being who can suffer.",
          "dimensions": [
            {
              "dimension": "Empathy vs mockery",
              "side": "Empathy"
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
                "reason": "Spoils their fun"
              }
            ]
          },
          "line": "The twins shrug and leave. In the sudden quiet, a sigh sounds within the wall."
        },
        {
          "id": "join",
          "label": "Join the family’s game for now.",
          "dimensions": [
            {
              "dimension": "Empathy vs mockery",
              "side": "Mockery"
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
                "reason": "Accepted as one of the family"
              }
            ]
          },
          "line": "Mr. Otis laughs and hands you the lubricant. Behind the laughter, the stain seems darker."
        }
      ],
      "originalStory": "The mockery draws on the original’s lubricant and pillow episodes (L357-L365); your choice is an alternate branch.",
      "branchNote": "Alternate branch"
    },
    {
      "id": "D2_listen",
      "chapter": "explore",
      "when": {
        "afterClue": "o_chain"
      },
      "interruption": "decisionPoint",
      "prompt": "The chains stop. Someone is crying, impossibly old and tired. Approach alone, or fetch help?",
      "options": [
        {
          "id": "listen",
          "label": "Take the lamp closer and listen to the end.",
          "dimensions": [
            {
              "dimension": "Confrontation vs avoidance",
              "side": "Confrontation"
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
          "line": "He tells you about his wife, his chains, and words unheard for three hundred years. You listen."
        },
        {
          "id": "call",
          "label": "Fetch the twins to catch the ghost. Evidence comes first.",
          "dimensions": [
            {
              "dimension": "Confrontation vs avoidance",
              "side": "Avoidance"
            }
          ],
          "effects": {
            "flags": [
              "called_twins"
            ]
          },
          "line": "The twins find only chains. They hurl two pillows into the dark."
        }
      ],
      "originalStory": "The ghost’s lament draws on the original (around L700-L720); your act of listening is an alternate branch.",
      "branchNote": "Alternate branch"
    }
  ],
  "vigilChoiceMeta": {
    "tears": {
      "dimensions": [
        {
          "dimension": "Empathy vs mockery",
          "side": "Empathy"
        },
        {
          "dimension": "Confrontation vs avoidance",
          "side": "Confrontation"
        }
      ]
    },
    "call_family": {
      "dimensions": [
        {
          "dimension": "Confrontation vs avoidance",
          "side": "Confrontation"
        },
        {
          "dimension": "Release vs attachment",
          "side": "Attachment"
        }
      ]
    },
    "flee": {
      "dimensions": [
        {
          "dimension": "Confrontation vs avoidance",
          "side": "Avoidance"
        }
      ]
    },
    "continue": {
      "dimensions": []
    }
  },
  "truth": [
    {
      "text": "The bloodstain recalls Eleanore’s murder. The manor remembers.",
      "line": "STY-L190-L200",
      "evidenceAny": [
        "o_stain"
      ]
    },
    {
      "text": "The window verse gives the conditions for peace: golden lips, prayer, almond blossom, and a child’s tears.",
      "line": "STY-L1383-L1397",
      "evidenceAny": [
        "o_prophecy",
        "f_prophecy"
      ]
    },
    {
      "text": "Simon has waited three hundred years for someone to hear him out.",
      "line": "STY-L700-L720",
      "evidenceAny": [
        "o_chain",
        "f_sad_tale"
      ]
    },
    {
      "text": "Virginia’s prayer and tears bring blossom and rest. The house finds peace.",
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
      "name": "Sir Simon · the ghost",
      "role": "The Canterville Ghost",
      "portrait": "Gaunt and solemn, dragging rusty chains. Fright is the only language left to him.",
      "appearancePrompt": "Semi-realistic illustration of a gaunt Victorian ghost in rusted chain mail, dignified tired posture, translucent edges, moonlit manor corridor, no gore. Semi-realistic painterly rendering",
      "voicePrompt": "Ancient, solemn, and three centuries weary",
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
      "name": "Virginia Otis",
      "role": "The fifteen-year-old daughter",
      "portrait": "The only family member who senses he is asking to be heard.",
      "appearancePrompt": "Semi-realistic illustration of a fifteen-year-old girl in 1884 Victorian dress, gentle determined eyes, holding a small lamp, moonlit garden. Semi-realistic painterly rendering",
      "voicePrompt": "Clear, gentle, and resolute",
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
      "name": "Mr. Otis",
      "role": "American minister and head of the family",
      "portrait": "“Modern science can explain everything.” The family’s firmest sceptic.",
      "appearancePrompt": "Semi-realistic illustration of a brisk American diplomat in 1884 evening dress, confident smile, holding a bottle of lubricator. Semi-realistic painterly rendering",
      "voicePrompt": "Loud, confident, practical",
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
      "name": "Mrs. Otis",
      "role": "Mistress of the house",
      "portrait": "Elegant and devoted to health; dislikes stains and quietly fears the dark.",
      "appearancePrompt": "Semi-realistic illustration of an elegant American lady in 1884 gown, delicate, slightly nervous, candlelight. Semi-realistic painterly rendering",
      "voicePrompt": "Light, elegant, given to sighs",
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
      "name": "The twins · Stars and Stripes",
      "role": "Mischievous younger brothers",
      "portrait": "Two boys armed with pillows and ghost lubricant.",
      "appearancePrompt": "Semi-realistic illustration of mischievous twin boys in 1884 sailor suits, grinning, pillows in hand. Semi-realistic painterly rendering",
      "voicePrompt": "Bright, excited, talking over each other",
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
      "name": "The listener",
      "tagline": "Behind every frightening story, you hear a request nobody has heard to the end.",
      "affinity": {
        "Empathy": 3,
        "Confrontation": 2
      },
      "endingAffinity": {
        "reconcile": 4
      }
    },
    {
      "id": "witness",
      "name": "The witness",
      "tagline": "You want to see everything before drawing conclusions or calling others to witness.",
      "affinity": {
        "Confrontation": 3,
        "Mockery": -1
      },
      "endingAffinity": {
        "linger": 2,
        "reconcile": 1
      }
    },
    {
      "id": "prankster",
      "name": "The accommodating guest",
      "tagline": "Every household has its customs. You follow them—even when they involve pillows.",
      "affinity": {
        "Mockery": 3,
        "Avoidance": 1
      },
      "endingAffinity": {
        "linger": 1,
        "abandoned": 2
      }
    },
    {
      "id": "guardian",
      "name": "The protector",
      "tagline": "Children should be kept from danger, even at the cost of their approval.",
      "affinity": {
        "Avoidance": 3,
        "Empathy": -1
      },
      "endingAffinity": {
        "abandoned": 3
      }
    }
  ],
  "fallbackTexts": {
    "actionRefuse": [
      "The manor’s night swallows his words. The time is not yet right.",
      "You try to speak. The wind drowns you out."
    ],
    "dialogue": {
      "C03": [
        "Science will explain this. Pass the lubricant.",
        "We believe in efficiency, not superstition."
      ],
      "C01": [
        "Three hundred years… You are the first to hear me out.",
        "The stain is not my fault. No—perhaps all of it is."
      ],
      "C02": [
        "I always feel he is waiting for someone."
      ],
      "C04": [
        "That bloodstain is deeply unsettling."
      ],
      "C05": [
        "Ghost hunt tonight!"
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
    "Empathy",
    "Mockery",
    "Confrontation",
    "Avoidance",
    "Release",
    "Attachment"
  ],
  "storyPages": [
    {
      "type": "text",
      "chapter": "Chapter I · Moving in",
      "lines": [
        {
          "t": "Lights appear at Canterville Chase in the dusk. For the first time in three centuries, Americans are moving in.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "I got this house cheaply. The Duchess almost begged me to take it.",
          "sp": "Mr. Otis",
          "pid": "C03",
          "mood": "happy"
        },
        {
          "t": "She said it was haunted.",
          "sp": "Mrs. Otis",
          "pid": "C04",
          "mood": "calm"
        },
        {
          "t": "Excellent. We Americans have money and common sense.",
          "sp": "Mr. Otis",
          "pid": "C03",
          "mood": "happy"
        },
        {
          "t": "(Quietly) But her hands were shaking when she said it.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "tense"
        }
      ],
      "bg": "hall.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter I · Moving in",
      "lines": [
        {
          "t": "The housekeeper leads them through the hall. A fire roars; an odd stain marks the floor.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "This is Lady Eleanore de Canterville’s blood. Her husband, Sir Simon…",
          "sp": "Housekeeper",
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "Blood? Washington, fetch the Paragon detergent.",
          "sp": "Mr. Otis",
          "pid": "C03",
          "mood": "calm"
        },
        {
          "t": "We bet it will be back tomorrow!",
          "sp": "The twins",
          "pid": "C05",
          "mood": "happy"
        },
        {
          "t": "Do not make a wager of it.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "tense"
        }
      ],
      "bg": "hall.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter I · Moving in",
      "lines": [
        {
          "t": "At midnight chains approach along the passage, dragging the weight of three hundred years.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "Who is there? Open the door.",
          "sp": "Mr. Otis",
          "pid": "C03",
          "mood": "angry"
        },
        {
          "t": "Nobody stands outside. The painted Cantervilles all stare in one direction.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "That sounds like someone knocking for a very long time, with no answer.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "sad"
        }
      ],
      "bg": "hall.jpg"
    },
    {
      "type": "choice",
      "chapter": "Choice",
      "prompt": "The chains stop outside Virginia’s door. What should she do?",
      "options": [
        {
          "t": "Open the door and ask what it wants.",
          "ok": true
        },
        {
          "t": "Wake Father. Let him try the detergent.",
          "ok": false,
          "bad": "Mr. Otis rushes out with a lamp and sprays Paragon into the air. The chains retreat. Far away, Virginia hears a sigh."
        },
        {
          "t": "Hide under the covers and pretend not to hear.",
          "ok": false,
          "bad": "The sound waits outside, then slowly leaves. The next morning the stain is redder."
        }
      ],
      "bg": "hall.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter II · Three old places",
      "lines": [
        {
          "t": "At dawn the stain returns, bright red fading to rust.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "Impossible. Paragon is the finest detergent available.",
          "sp": "Mr. Otis",
          "pid": "C03",
          "mood": "angry"
        },
        {
          "t": "Sir, this stain has been here three hundred years.",
          "sp": "Housekeeper",
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "We counted. It changes position every day.",
          "sp": "The twins",
          "pid": "C05",
          "mood": "happy"
        },
        {
          "t": "It is moving…",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "tense"
        }
      ],
      "bg": "hall.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter II · Three old places",
      "lines": [
        {
          "t": "A portrait hangs at the corridor’s end. The man wears hunting clothes; his eyes seem trapped in the frame.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "Who is he?",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "Sir Simon de Canterville. He murdered his wife; her brothers later starved him in a locked room.",
          "sp": "Housekeeper",
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "Why are there no dates beneath the portrait?",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "Nobody wanted to write them.",
          "sp": "Housekeeper",
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "hall.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter II · Three old places",
      "lines": [
        {
          "t": "Virginia stands by the library window, reading the old verse word by word.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "When golden lips offer a sinner’s prayer, the barren almond blossoms, and a child gives tears, the house shall find peace.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "When did you learn that by heart?",
          "sp": "Mrs. Otis",
          "pid": "C04",
          "mood": "calm"
        },
        {
          "t": "I did not. Someone recited it in my dream last night.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "tense"
        }
      ],
      "bg": "hall.jpg"
    },
    {
      "type": "choice",
      "chapter": "Choice",
      "prompt": "Virginia wants to see the almond tree. Her father asks her to stay inside.",
      "options": [
        {
          "t": "Slip into the garden with the old book of verse.",
          "ok": true
        },
        {
          "t": "Obey Father and remain in the library.",
          "ok": false,
          "bad": "She spends the afternoon beneath the glowing verse. At dusk a faint, almost weeping sound passes down the corridor. She misses it."
        },
        {
          "t": "Bring the twins along.",
          "ok": false,
          "bad": "The twins fence with branches and knock rust from an iron ring. That night the chains never stop."
        }
      ],
      "bg": "hall.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter III · Rumour and observation",
      "lines": [
        {
          "t": "The almond tree stands at the garden’s centre. Three centuries without a flower.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "Iron rings in the wall… This is where the chains began.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "She kneels and finds half a rusty key beside the roots.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "This key was for a coffin, not a door.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "tense"
        }
      ],
      "bg": "corridor.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter III · Rumour and observation",
      "lines": [
        {
          "t": "That night the chains stop at Virginia’s door again.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "(Hoarsely, outside) Go away. This house is no place for the living.",
          "sp": "Sir Simon",
          "pid": "C01",
          "mood": "angry"
        },
        {
          "t": "And you? Are you living?",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "(A long silence) No.",
          "sp": "Sir Simon",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "Then why do you stay?",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "calm"
        }
      ],
      "bg": "corridor.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter III · Rumour and observation",
      "lines": [
        {
          "t": "Nobody has prayed for me. The verse remains unfulfilled.",
          "sp": "Sir Simon",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "The golden girl… Is that me?",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "(Softly) I do not know. I killed her. I starved here, but my guilt did not.",
          "sp": "Sir Simon",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "So you did not come to frighten us.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "I came to ask. For three hundred years nobody has listened.",
          "sp": "Sir Simon",
          "pid": "C01",
          "mood": "sad"
        }
      ],
      "bg": "corridor.jpg"
    },
    {
      "type": "choice",
      "chapter": "Choice",
      "prompt": "Sir Simon’s voice trembles beyond the door. What should Virginia say?",
      "options": [
        {
          "t": "“I am listening. Tell me.”",
          "ok": true
        },
        {
          "t": "“Stay there. I will fetch my father.”",
          "ok": false,
          "bad": "The chains clash and withdraw. Simon never returns to her door. That night every portrait turns its face away."
        },
        {
          "t": "“You killed someone. Why should anyone pity you?”",
          "ok": false,
          "bad": "A long silence, then a sigh like rusted iron. At dawn the stain spreads as though someone had wept upon the floor."
        }
      ],
      "bg": "corridor.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter IV · Three gifts of peace",
      "lines": [
        {
          "t": "Sir Simon says he needs three things before he can rest.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "Pray to Eleanore for me. Bring blossom to the tree. Let a child shed tears for me.",
          "sp": "Sir Simon",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "I can try the first two. Why should I weep for you?",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "You need not. That is what makes it difficult.",
          "sp": "Sir Simon",
          "pid": "C01",
          "mood": "sad"
        }
      ],
      "bg": "corridor.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter IV · Three gifts of peace",
      "lines": [
        {
          "t": "Virginia searches the old letters and finds Eleanore’s final page.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "“I do not hate him. I only wish he would stop, just once.”",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "Virginia, whom are you speaking to?",
          "sp": "Mrs. Otis",
          "pid": "C04",
          "mood": "calm"
        },
        {
          "t": "Someone unheard for three hundred years.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "sad"
        }
      ],
      "bg": "corridor.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter IV · Three gifts of peace",
      "lines": [
        {
          "t": "She waters the tree daily. Its bark stays closed as a sealed mouth.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "Are you talking to a tree, sister?",
          "sp": "The twins",
          "pid": "C05",
          "mood": "happy"
        },
        {
          "t": "To the person behind it.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "For the first time she hears no chains that night. Now she cannot sleep.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        }
      ],
      "bg": "corridor.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter V · The Garden of Death",
      "lines": [
        {
          "t": "On the seventh night Simon appears in the moonlit garden, older than his portrait.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "You are not afraid of me.",
          "sp": "Sir Simon",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "You cannot even face your wife. Why should I fear you?",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "(A laugh like chains on stone) You are right.",
          "sp": "Sir Simon",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "Eleanore said she did not hate you.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "That is worse. Hate can be repaid. How can I repay this?",
          "sp": "Sir Simon",
          "pid": "C01",
          "mood": "sad"
        }
      ],
      "bg": "garden.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter V · The Garden of Death",
      "lines": [
        {
          "t": "Then give what you owe. What does the verse’s last line mean?",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "The child’s tears are for her, not for me.",
          "sp": "Sir Simon",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "For Eleanore?",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "For the woman reduced to a bloodstain, whose name nobody asked.",
          "sp": "Sir Simon",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "Virginia lowers her head. She has pitied the ghost without grieving for the woman.",
          "sp": null,
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "garden.jpg"
    },
    {
      "type": "choice",
      "chapter": "Choice",
      "prompt": "An almond branch stirs in the night wind.",
      "options": [
        {
          "t": "Pray for Eleanore. Speak her name.",
          "ok": true
        },
        {
          "t": "Ask Simon first whether he truly regrets it.",
          "ok": false,
          "bad": "“Regret belongs to the living,” he says at last. He steps into the wall. The tree remains bare."
        },
        {
          "t": "Wake the family and bring them to see.",
          "ok": false,
          "bad": "When they return, only moonlight remains. The twins claim a shadow crossed the wall. Beyond it lies a cliff."
        }
      ],
      "bg": "garden.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter V · The Garden of Death",
      "lines": [
        {
          "t": "Virginia kneels by the roots, repeating Eleanore’s name.",
          "sp": null,
          "pid": null,
          "mood": "sad"
        },
        {
          "t": "Eleanore de Canterville. You are a person, not a stain.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "One white blossom opens, pale as paper.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "(Very softly) Three hundred years…",
          "sp": "Sir Simon",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "One thing remains. Tears.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "As she speaks, tears fall. She cannot say why.",
          "sp": null,
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "garden.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter VI · After dawn",
      "lines": [
        {
          "t": "At dawn the almond tree is covered in blossom. The stain does not return.",
          "sp": null,
          "pid": null,
          "mood": "happy"
        },
        {
          "t": "This… this defies science.",
          "sp": "Mr. Otis",
          "pid": "C03",
          "mood": "calm"
        },
        {
          "t": "Perhaps science cannot settle everything.",
          "sp": "Mrs. Otis",
          "pid": "C04",
          "mood": "calm"
        },
        {
          "t": "Where did you go last night, sister?",
          "sp": "The twins",
          "pid": "C05",
          "mood": "happy"
        },
        {
          "t": "To see someone off.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "calm"
        }
      ],
      "bg": "garden.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter VI · After dawn",
      "lines": [
        {
          "t": "Virginia adds a line beneath Simon’s portrait.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "“Simon de Canterville and Eleanore de Canterville. May they rest in peace.”",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "Miss, for three hundred years nobody has written dates beneath that portrait.",
          "sp": "Housekeeper",
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "Then write them. He has waited long enough.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "sad"
        }
      ],
      "bg": "garden.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter VI · After dawn",
      "lines": [
        {
          "t": "That autumn the almond tree bears fruit. The chains are never heard again.",
          "sp": null,
          "pid": null,
          "mood": "happy"
        },
        {
          "t": "Sometimes I still wake at night. But I know he is not knocking.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "It is wind. After three centuries of remorse, only ordinary wind passes through the corridor.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "Good night, Sir Simon.",
          "sp": "Virginia",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "And the house found peace.",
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
      "title": "The great hall",
      "line": 6,
      "quote": "The stain returns, bright red fading to rust.",
      "image": "assets/hall.jpg"
    },
    "corridor": {
      "title": "The haunted corridor",
      "line": 12,
      "quote": "The painted Cantervilles all gaze in one direction.",
      "image": "assets/corridor.jpg"
    },
    "garden": {
      "title": "The Garden of Death",
      "line": 19,
      "quote": "The old almond tree has not flowered in three hundred years.",
      "image": "assets/garden.jpg"
    }
  },
  "storyDyad": [
    "Virginia",
    "Sir Simon"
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
  root.__CASE__ = data;
  root.SpeckledCase = data;
  if (typeof module !== "undefined" && module.exports) module.exports = data;
})(globalThis);

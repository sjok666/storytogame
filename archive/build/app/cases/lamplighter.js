/* 由英文案件 JSON 同步生成，保留浏览器和 Node 的原版接口。 */
(function (root) {
  const data = {
  "meta": {
    "title": "The Lamplighter",
    "subtitle": "1999 · The Last Beacon in Nanping",
    "source": "Original story by the NovelToGame team",
    "sourceUrl": "",
    "license": "Original work",
    "lineRefBase": "worldpacks/lamplighter/story.txt",
    "blurb": "A father has tended the harbor light for thirty years. His daughter comes home with a demolition agreement, and a childhood friend is called in to mediate. Tonight, the three of you decide whether the light stays on.",
    "slug": "lamplighter"
  },
  "chapterTitles": {
    "baker": "Chapter One · The Lamp at the End of the Lane",
    "explore": "Chapter II · Three old places",
    "conflicts": "Chapter Three · Two Sides of the Story",
    "deduce": "Chapter Four · Three Things for Reconciliation",
    "vigil": "Chapter Five · A Night Beneath the Light",
    "ending": "Chapter VI · After dawn"
  },
  "phaseMeta": {
    "baker": {
      "title": "The old harbor lamp · Waiting for Uncle Zhou",
      "tag": "Catching up",
      "intro": "Uncle Zhou comes down from the seawall with his toolbox. You haven't seen him in ten years. The first thing he notices is that A-He isn't with you. Pick a subject or ask him yourself.",
      "askPlaceholder": "Ask Uncle Zhou a question…",
      "askButton": "Speak",
      "askerLabel": "You",
      "personaName": "Uncle Zhou",
      "personaId": "C01",
      "sceneContext": "The lane in Nanping",
      "replyPrefix": "Ask about",
      "replySuffix": ".",
      "recordedPrefix": "Heard and recorded · ",
      "departDone": "Walk through the three old places with him →",
      "departIncomplete": "Follow him down the lane → You can ask more on the way."
    },
    "explore": {
      "title": "Nanping · Three old places",
      "tag": "Companions",
      "arriveText": "You follow the stone path up to the seawall. Uncle Zhou gradually starts to open up.",
      "arriveTextIncomplete": "You follow the stone path up to the seawall. Some things can wait until you're walking.",
      "followupLabel": "Ask Uncle Zhou another question:",
      "foundTemplate": "Recorded: {title}",
      "motiveUnlockSuffix": "You understand what it means.",
      "deduceButton": "Put the pieces together →",
      "collectFirst": "Look around before deciding what to say."
    },
    "deduce": {
      "title": "What would it take to make peace?",
      "tag": "Consider",
      "intro": "Tonight you aren't solving a crime. You're trying to bring three people to one table. Leave one thing out and the table won't stand.",
      "allOk": "All three pieces fit. You know how to begin tonight.",
      "notOk": "Something is still missing. Look again, or go up to the tower and take your chances.",
      "backExplore": "← Explore further",
      "backBench": "← Review both sides",
      "submit": "Make your choice",
      "toVigil": "Climb the lighthouse →",
      "submittedOk": "All three are ready.",
      "submittedBad": "Some pieces do not fit. Think again."
    },
    "bench": {
      "title": "Two sides of the story",
      "tag": "Weigh the accounts",
      "backExplore": "← Back to the scene",
      "skip": "Skip the review and try your arrangement →",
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
      "recordNote": "This choice will be part of how the night ends."
    },
    "vigil": {
      "title": "The lighthouse · A night beneath the light",
      "tagTemplate": "Beneath the beacon · {beat} of {total}",
      "imgAlt": "The lighthouse at night",
      "lockTemplate": "You aren't ready to say “{action}.” Read the letter and the duty roster first.",
      "strikeBlocked": "Those words would do more harm than good. You haven't understood the letter."
    },
    "ending": {
      "restart": "Spend the night again ↺",
      "kinds": {
        "TRUE": "Dawn · One Table",
        "NORMAL": "Dawn · Apart",
        "BAD": "Dawn · Parting"
      },
      "truthHeader": "What came to light tonight",
      "recapHeader": "Three things for reconciliation",
      "recapNote": "Who needed to bring each piece, and who needed to see it? Compare that with your choices.",
      "portraitHeader": "Your alternate storyline · choice profile",
      "hitLegend": "✓ You helped bring this about · ○ You missed it · Use the story references to review.",
      "truthNote": "Tonight’s essentials:",
      "statsPending": "Loading choice statistics…",
      "statsOffline": "Statistics unavailable offline.",
      "statsEmpty": "No statistics yet.",
      "download": "Download a sharing card ↓"
    }
  },
  "factLabels": {
    "f_notice": "Demolition notice",
    "f_lamp_meaning": "Why Uncle Zhou kept the light burning for thirty years",
    "f_mother_last": "He was on duty in the tower the night her mother died",
    "f_hee_signed": "A-He has already signed",
    "k_1999_relocation": "Background: relocation compensation in 1999",
    "k_letter_found": "Discovery: her mother's letter"
  },
  "worldLines": {
    "originLabel": "Original story",
    "branchLabel": "Your alternate storyline",
    "recapNote": "Who needed to bring each piece, and who needed to see it? Compare that with your choices."
  },
  "stringTokens": {
    "you": "You",
    "followupAsked": "Uncle Zhou says:",
    "recordedSuffix": "… (his words are heard)"
  },
  "topics": {
    "t_lamp": {
      "fact": "f_lamp_meaning",
      "label": "Why keep the light burning?",
      "line": "STY-L12-L20",
      "answer": {
        "reply": "The boats still need it to come into port. And as long as it's burning, she can rest easy. I promised I'd keep it lit for when she came back to see it.",
        "beat": "He doesn't look up when he says “she.” He turns the wrench over and over in his hand."
      }
    },
    "t_mother": {
      "fact": "f_mother_last",
      "label": "Her mother's last night",
      "line": "STY-L30-L38",
      "answer": {
        "reply": "The wind was fierce that night. The boats couldn't come in. I couldn't leave the tower. By the time I got home at dawn… Nobody's dared bring it up in ten years. You're the first.",
        "beat": "He presses his cigarette into the ashtray long after it goes out."
      }
    }
  },
  "requiredFacts": [],
  "autoFacts": [
    "f_notice"
  ],
  "locations": {
    "alley": {
      "name": "The Old Lamp at the End of the Lane",
      "desc": "A chipped harbor light hangs from a post at the end of the flagstones. Its glass has been polished bright. A new demolition notice flaps against the wall, its official red heading catching the light.",
      "hotspots": [
        "o_notice",
        "o_photo"
      ],
      "exits": [
        "house"
      ],
      "arriveText": "The flagstones end at the old lamp and the demolition notice. Uncle Zhou is waiting under the light.",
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
      "name": "The Keeper's Cottage",
      "desc": "The room is almost too clean. An enamel mug sits upside down on the table. A crack runs across the family photograph. Something is wedged inside a half-open drawer.",
      "hotspots": [
        "o_letter",
        "o_schedule",
        "o_agreement"
      ],
      "exits": [
        "alley",
        "tower"
      ],
      "arriveText": "In the keeper's cottage, an enamel mug sits upside down on the table and a drawer stands ajar.",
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
      "name": "The Top of the Lighthouse",
      "desc": "Eighty iron steps lead to a beacon ten times bigger than the lamp in the lane. A wooden box beside the base is filled with spare bulbs, each one polished.",
      "hotspots": [
        "o_bulbs",
        "o_switch"
      ],
      "exits": [
        "house"
      ],
      "arriveText": "Eighty iron steps up, the beacon turns. The spare bulbs in their wooden box gleam.",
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
      "title": "Demolition Notice",
      "core": false,
      "line": "STY-L5-L8",
      "note": "The official notice says the light station has been marked for redevelopment. It has to be vacated before the New Year. Everyone in town knows."
    },
    "o_photo": {
      "title": "A Faded Family Photograph",
      "core": true,
      "line": "STY-L22-L26",
      "note": "Uncle Zhou, his wife, and ten-year-old A-He stand under this very lamp. The crack in the glass runs straight across A-He's face."
    },
    "o_letter": {
      "title": "An Unsent Letter",
      "core": true,
      "line": "STY-L44-L52",
      "note": "The envelope, in her mother's handwriting, reads “Give this to A-He when she comes home.” It was left unsealed. He often reads it and puts it back exactly where it was.",
      "unlocksFact": "k_letter_found"
    },
    "o_schedule": {
      "title": "A Yellowed Duty Roster",
      "core": true,
      "line": "STY-L30-L38",
      "note": "Zhou Changming signed in on the night A-He's mother died. He has kept the roster under a sheet of glass for ten years."
    },
    "o_agreement": {
      "title": "The Signed Demolition Agreement",
      "core": true,
      "line": "STY-L60-L66",
      "note": "A-He's name and a date from last week. She hasn't come home to ask what anyone thinks. She's come to say goodbye.",
      "unlocksFact": "f_hee_signed"
    },
    "o_bulbs": {
      "title": "Polished Spare Bulbs",
      "core": false,
      "line": "STY-L15-L18",
      "note": "Each one gleams, lined up in its place. The light is coming down sooner or later, and still he keeps spares."
    },
    "o_switch": {
      "title": "The Beacon Switch",
      "core": true,
      "line": "STY-L70-L74",
      "note": "The wooden handle is worn smooth. For thirty years, his hand has never let the light go dark for a night."
    }
  },
  "chainSlots": [
    {
      "key": "truth",
      "label": "The letter kept secret for ten years",
      "accept": [
        "o_letter"
      ]
    },
    {
      "key": "sorry",
      "label": "The apology that came too late",
      "accept": [
        "o_schedule"
      ]
    },
    {
      "key": "lamp",
      "label": "What happens to the light",
      "accept": [
        "o_switch",
        "o_bulbs"
      ]
    }
  ],
  "rejectReasons": {
    "o_notice": "Demolition sets the deadline. It doesn't tell you how to bring anyone back to the table.",
    "o_photo": "The photograph hurts to look at, but it doesn't tell you who should speak first.",
    "o_bulbs": "The spares show that he hadn't planned to leave. They're only indirect evidence of what should happen to the light.",
    "f_notice": "Everyone knows about the notice. It doesn't need a place at this table."
  },
  "keyEvidence": [
    "o_letter",
    "o_schedule"
  ],
  "rejectHint": "Each object needs to pass from one person to another. Think about who needs to see it.",
  "vigil": {
    "beats": [
      {
        "beat": 1,
        "auto": true,
        "next": [
          "continue"
        ],
        "narr": "The ten o'clock whistle has sounded. Uncle Zhou takes up a lantern and climbs the eighty iron steps without pausing. You follow.",
        "choiceMeta": {
          "continue": {
            "label": "Follow him up the tower →"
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
        "narr": "The wind is fierce at the top. Uncle Zhou polishes the light, checks the time, and writes in the log with the precision of a pendulum. A-He waits at the door, holding a corner of the agreement.",
        "choiceMeta": {
          "continue": {
            "label": "Wait until he finishes →"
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
        "narr": "He closes the log. The lamp turns. Whoever speaks first will set the course for ten years of silence.",
        "choiceMeta": {
          "letter": {
            "label": "Hand Uncle Zhou the unsent letter and read it aloud"
          },
          "apology": {
            "label": "Ask A-He to lay out the agreement and apologize first"
          },
          "switch_off": {
            "label": "Ask Uncle Zhou to switch off the light himself, just once"
          },
          "leave": {
            "label": "Say nothing and keep watch with them until dawn"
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
        "lockHint": "To bring out the letter, you need to understand it and the duty roster first."
      }
    ]
  },
  "endings": {
    "reconcile": {
      "type": "TRUE",
      "title": "One Table Beneath the Light",
      "restore": 100,
      "closing": "You finish reading and slide the faded duty roster in front of Uncle Zhou. He doesn't cry. He switches off the light for the first time in thirty years. “Light's out. Time to go home and eat.” On the way down, A-He takes his arm."
    },
    "longlight": {
      "type": "NORMAL",
      "title": "The Light Stays On, the Family Stays Apart",
      "restore": 55,
      "closing": "The apology is spoken and the agreement is on the table, but the letter stays in the drawer. Uncle Zhou agrees to move, provided the light burns until the last night. The family eats under it together. Nobody mentions what happened ten years ago."
    },
    "goodbye": {
      "type": "BAD",
      "title": "The Light Stays On After She Leaves",
      "restore": 20,
      "closing": "You say nothing. At dawn, A-He leaves a copy of the agreement at the post office and returns to the city. Uncle Zhou polishes the beacon and sets aside his spare bulbs. After so much silence, the light is all he knows how to keep."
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
      "prompt": "At the tea stall, the signed agreement is in A-He's bag. Do you bring it up, or give Uncle Zhou time to talk about the old days?",
      "options": [
        {
          "id": "direct",
          "label": "Tell him outright that A-He signed and the station must be vacated before the New Year",
          "dimensions": [
            {
              "dimension": "Confrontation vs avoidance",
              "side": "Confrontation"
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
                "reason": "Too soon. He wasn't ready."
              }
            ]
          },
          "line": "Uncle Zhou is silent a long while. “I know,” he says at last. The light stays on."
        },
        {
          "id": "tea_first",
          "label": "Finish the tea with him and let him bring up the past in his own time",
          "dimensions": [
            {
              "dimension": "Confrontation vs avoidance",
              "side": "Avoidance"
            },
            {
              "dimension": "Empathy vs. efficiency",
              "side": "Empathy"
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
                "reason": "You let him set the pace."
              }
            ]
          },
          "line": "Two pots of tea later, Uncle Zhou starts to open up."
        }
      ],
      "originalStory": "An original branch shaped by the player",
      "branchNote": "Alternate branch"
    },
    {
      "id": "D2_letter",
      "chapter": "explore",
      "when": {
        "afterClue": "o_letter"
      },
      "interruption": "decisionPoint",
      "prompt": "You're holding the unsent letter from the drawer. The envelope is unsealed. He's read it often. Do you read it or put it back?",
      "options": [
        {
          "id": "read",
          "label": "Read it. Tonight you need to know what she wrote.",
          "dimensions": [
            {
              "dimension": "Confrontation vs avoidance",
              "side": "Confrontation"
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
          "line": "The letter is short. “Don't blame your father. Boats can't come home if the light goes out. He wanted to come home. He couldn't.”"
        },
        {
          "id": "back",
          "label": "Put it back. It belongs to their family.",
          "dimensions": [
            {
              "dimension": "Confrontation vs avoidance",
              "side": "Avoidance"
            },
            {
              "dimension": "Empathy vs. efficiency",
              "side": "Empathy"
            }
          ],
          "effects": {
            "flags": [
              "letter_unread"
            ]
          },
          "line": "You put it back where it was. Some words are theirs to read."
        }
      ],
      "originalStory": "An original branch shaped by the player",
      "branchNote": "Alternate branch"
    }
  ],
  "vigilChoiceMeta": {
    "letter": {
      "dimensions": [
        {
          "dimension": "Confrontation vs avoidance",
          "side": "Confrontation"
        }
      ]
    },
    "apology": {
      "dimensions": [
        {
          "dimension": "Empathy vs. efficiency",
          "side": "Efficiency"
        }
      ]
    },
    "switch_off": {
      "dimensions": [
        {
          "dimension": "Release vs attachment",
          "side": "Release"
        }
      ]
    },
    "leave": {
      "dimensions": [
        {
          "dimension": "Confrontation vs avoidance",
          "side": "Avoidance"
        },
        {
          "dimension": "Release vs attachment",
          "side": "Attachment"
        }
      ]
    },
    "continue": {
      "dimensions": []
    }
  },
  "truth": [
    {
      "text": "Uncle Zhou was on duty in the tower on her mother's last night. He kept the roster under glass for ten years.",
      "line": "STY-L30-L38",
      "evidenceAny": [
        "o_schedule",
        "f_mother_last"
      ]
    },
    {
      "text": "Her mother left an unsent letter that said what Uncle Zhou hadn't said for thirty years.",
      "line": "STY-L44-L52",
      "evidenceAny": [
        "o_letter",
        "k_letter_found"
      ]
    },
    {
      "text": "A-He signed to give the family some closure before the demolition.",
      "line": "STY-L60-L66",
      "evidenceAny": [
        "o_agreement",
        "f_hee_signed"
      ]
    },
    {
      "text": "The question was always whether this family could come home to one another.",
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
      "name": "Uncle Zhou (Zhou Changming)",
      "role": "The Lamplighter",
      "portrait": "About sixty, with a straight back and hands that say more through their calluses than he does in words.",
      "appearancePrompt": "Semi-realistic character illustration of a weathered Chinese man of about sixty in a navy work jacket, straight-backed, calloused hands holding a brass lamp wrench, grey stubble, quiet stubborn eyes. Semi-realistic character illustration, painterly rendering with soft blended edges, restrained posture.",
      "voicePrompt": "Low and raspy, with slow, short sentences",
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
      "name": "A-He",
      "role": "The daughter who came home",
      "portrait": "Thirty, dressed for the city, with eyes that speak before she does.",
      "appearancePrompt": "Semi-realistic character illustration of a Chinese woman of about thirty in a city overcoat, tired precise eyes, holding a document envelope, restrained posture. Semi-realistic character illustration, painterly rendering with soft blended edges, restrained posture.",
      "voicePrompt": "Clear and measured, with an even cadence",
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
      "name": "The Peacemaker",
      "tagline": "You aren't here to decide who wins. You just want the three of you at one table.",
      "affinity": {
        "Empathy": 2,
        "Confrontation": 2
      },
      "endingAffinity": {
        "reconcile": 4
      }
    },
    {
      "id": "keeper",
      "name": "The Lamplighter",
      "tagline": "Some things should stay lit. You're willing to keep watch to the end.",
      "affinity": {
        "Attachment": 2,
        "Avoidance": 1
      },
      "endingAffinity": {
        "longlight": 3
      }
    },
    {
      "id": "mover",
      "name": "The One Who Moves Forward",
      "tagline": "Moving on can leave room for memory. You help everyone take the next step.",
      "affinity": {
        "Efficiency": 3,
        "Confrontation": 1
      },
      "endingAffinity": {
        "longlight": 2
      }
    },
    {
      "id": "bystander",
      "name": "The Silent Companion",
      "tagline": "You stayed with them, but you couldn't find the words. The night slipped away.",
      "affinity": {
        "Avoidance": 3
      },
      "endingAffinity": {
        "goodbye": 3
      }
    }
  ],
  "fallbackTexts": {
    "actionRefuse": [
      "Uncle Zhou waves you off. “We won't settle that tonight.” You swallow your words.",
      "The wind is too strong. Your words scatter before you can say them, even when you try again."
    ],
    "dialogue": {
      "C01": [
        "As long as the light is on, we'll get through.",
        "About A-He… she'll tell me herself.",
        "Thirty years. It's all I know how to do."
      ],
      "C02": [
        "Everyone in Nanping knows what Uncle Zhou is like.",
        "I signed. Please stop asking.",
        "I didn't come home for a fight."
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
    "Confrontation",
    "Avoidance",
    "Empathy",
    "Efficiency",
    "Release",
    "Attachment"
  ],
  "intro": {
    "kicker": "Nanping · 1999",
    "title": "The Lamplighter",
    "text": "A father has kept a harbor beacon for thirty years. His daughter comes home with a demolition agreement. And you, her oldest friend, have been asked to come back and make peace. Tonight, every word you speak will shape what becomes of this family and its light.",
    "button": "Walk down the lane →"
  },
  "storyPages": [
    {
      "type": "text",
      "chapter": "Chapter One · The Lamp at the End of the Lane",
      "lines": [
        {
          "t": "At the end of the flagstones, there it is.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "Most of the paint has flaked off the post. The glass is so clean you could see yourself in it.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "The red-headed demolition notice is newly pasted to the wall. In the night wind its corners flap and flap.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "You stand at the end of the lane, still trying to think what to say first.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        }
      ],
      "bg": "alley.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter One · The Lamp at the End of the Lane",
      "lines": [
        {
          "t": "You're back.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "He has his back to you. He wipes the lamp glass in slow circles.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "Don't stand out there. It's windy.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "He's been polishing it that way for thirty years.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        }
      ],
      "bg": "alley.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter One · The Lamp at the End of the Lane",
      "lines": [
        {
          "t": "A-He comes up the other end of the lane, dragging a suitcase that rattles over the flagstones.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "Dad.",
          "sp": "A-He",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "Uncle Zhou's hand stops for a moment. Then he goes on polishing.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "I brought something home. You should look at it.",
          "sp": "A-He",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "She's holding a brown envelope with frayed corners.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        }
      ],
      "bg": "alley.jpg"
    },
    {
      "type": "choice",
      "chapter": "Choice",
      "prompt": "The three of you stand beneath the lamp. Nobody speaks. You go first.",
      "options": [
        {
          "t": "Uncle Zhou, you've got that lamp shining.",
          "ok": true,
          "bad": ""
        },
        {
          "t": "A-He, the agreement can wait until tomorrow.",
          "ok": false,
          "bad": "Uncle Zhou's hand stops. He drapes his cloth over the post. “Tomorrow? There won't be a light tomorrow.”"
        },
        {
          "t": "They called me back to stop you fighting.",
          "ok": false,
          "bad": "A-He laughs once. “To make peace? You haven't even decided whose side you're on.”"
        }
      ],
      "bg": "alley.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter One · The Lamp at the End of the Lane",
      "lines": [
        {
          "t": "As long as the boats can see it.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "He folds the cloth into a square and puts it in his pocket.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "Come inside. It's cold.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "calm"
        }
      ],
      "bg": "alley.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter II · Three old places",
      "lines": [
        {
          "t": "The room is almost too clean. The floor's been swept three times, the table wiped twice, and there isn't a speck of grease by the stove.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "An enamel mug sits upside down on the table, as though keeping a secret.",
          "sp": null,
          "pid": null,
          "mood": "sad"
        },
        {
          "t": "Mum's mug.",
          "sp": "A-He",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "Mm.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "There's a crack in the glass of the family photograph. From where you're standing, it divides all three of them.",
          "sp": null,
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "alley.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter II · Three old places",
      "lines": [
        {
          "t": "The drawer is ajar. A yellow corner pokes out from under something inside.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "What's that?",
          "sp": "A-He",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "Nothing.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "tense"
        },
        {
          "t": "He closes the drawer gently, as though he might break something.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        }
      ],
      "bg": "alley.jpg"
    },
    {
      "type": "choice",
      "chapter": "Choice",
      "prompt": "You've seen the yellow corner in the drawer. What do you do?",
      "options": [
        {
          "t": "Pretend you didn't see it and change the subject.",
          "ok": true,
          "bad": ""
        },
        {
          "t": "Pull the drawer open.",
          "ok": false,
          "bad": "Uncle Zhou holds the drawer shut so hard his knuckles turn white. “This is my home.” The air in the room hardens."
        },
        {
          "t": "Ask A-He if she knows what it is.",
          "ok": false,
          "bad": "A-He shakes her head. “I haven't been inside this house in ten years.” There's a chill in the way she looks at you."
        }
      ],
      "bg": "alley.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter II · Three old places",
      "lines": [
        {
          "t": "Eighty iron steps. The smell of rust mingles with the sea as you climb.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "The harbor light is ten times bigger than the one in the lane. There isn't a speck of dust inside the glass.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "You come up here every day?",
          "sp": "A-He",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "Every day.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "calm"
        }
      ],
      "bg": "house.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter II · Three old places",
      "lines": [
        {
          "t": "There's a wooden box by the beacon's base. Inside, the spare bulbs are lined up neatly.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "Every one is polished, set beside the next as though waiting for roll call.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "When a bulb goes, you change it. You can't wait.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "A-He reaches out to touch one, then pulls her hand back.",
          "sp": null,
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "house.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter Three · Two Sides of the Story",
      "lines": [
        {
          "t": "Dad, the notice is up in the lane. Work starts next month.",
          "sp": "A-He",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "I know.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "tense"
        },
        {
          "t": "If you sign, they'll give you two flats. One for you, and one…",
          "sp": "A-He",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "One for you. I know.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "tense"
        },
        {
          "t": "He closes the wooden box and fastens the latch.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        }
      ],
      "bg": "house.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter Three · Two Sides of the Story",
      "lines": [
        {
          "t": "You've done this for thirty years. It's enough.",
          "sp": "A-He",
          "pid": "C02",
          "mood": "angry"
        },
        {
          "t": "The boats still need the light to come in.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "tense"
        },
        {
          "t": "They have radar and navigation systems. Who looks for a light now?",
          "sp": "A-He",
          "pid": "C02",
          "mood": "angry"
        },
        {
          "t": "As long as the light is on, she can rest easy.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "As soon as he says it, he looks startled.",
          "sp": null,
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "house.jpg"
    },
    {
      "type": "choice",
      "chapter": "Choice",
      "prompt": "They both fall silent and look at you.",
      "options": [
        {
          "t": "Uncle Zhou, who did you make that promise to?",
          "ok": true,
          "bad": ""
        },
        {
          "t": "A-He, where were you on your mother's last night?",
          "ok": false,
          "bad": "A-He goes pale. “On the train,” she says. “I traveled all night. I didn't make it.” She takes two steps down the ladder."
        },
        {
          "t": "It isn't up to either of you whether they tear it down.",
          "ok": false,
          "bad": "“Then who decides?” Uncle Zhou asks. “You?”"
        }
      ],
      "bg": "house.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter Three · Two Sides of the Story",
      "lines": [
        {
          "t": "I promised her I'd wait until she came back to see the light.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "He speaks slowly, as though counting the steps.",
          "sp": null,
          "pid": null,
          "mood": "sad"
        },
        {
          "t": "The light was on the year she died.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "sad"
        }
      ],
      "bg": "house.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter Four · Three Things for Reconciliation",
      "lines": [
        {
          "t": "Back at the cottage, Uncle Zhou turns over the enamel mug, half-fills it with hot water, and pushes it toward A-He.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "Your mother never drank from another mug.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "There's a chip in the rim, worn smooth over the years.",
          "sp": null,
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "house.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter Four · Three Things for Reconciliation",
      "lines": [
        {
          "t": "A-He stands in front of the family photograph, looking at the crack.",
          "sp": null,
          "pid": null,
          "mood": "sad"
        },
        {
          "t": "When did the glass crack?",
          "sp": "A-He",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "The day you left.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "She asks nothing else.",
          "sp": null,
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "house.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter Four · Three Things for Reconciliation",
      "lines": [
        {
          "t": "Uncle Zhou takes a bulb out of the box and sets it on the table.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "Your mother picked this one. She said it shone brighter.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "The bulb rolls over under the light. There isn't a fingerprint on it.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        }
      ],
      "bg": "tower.jpg"
    },
    {
      "type": "choice",
      "chapter": "Choice",
      "prompt": "The enamel mug, the family photo, the bulb. You need a way to begin.",
      "options": [
        {
          "t": "Hand the bulb back to Uncle Zhou.",
          "ok": true,
          "bad": ""
        },
        {
          "t": "Pack the enamel mug in the suitcase.",
          "ok": false,
          "bad": "Uncle Zhou puts a hand over the mug. “That stays here.” His voice goes frighteningly low."
        },
        {
          "t": "Take the family photograph down.",
          "ok": false,
          "bad": "A-He puts her hand over yours. “Leave it,” she says. “The crack doesn't change what it is.”"
        }
      ],
      "bg": "tower.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter Five · A Night Beneath the Light",
      "lines": [
        {
          "t": "The wind gets up in the small hours. The windowpaper rattles and the lamp in the lane sways.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "Uncle Zhou throws on his coat and heads out.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "Where are you going?",
          "sp": "A-He",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "Wind's getting up. I need to check the light.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "tense"
        }
      ],
      "bg": "tower.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter Five · A Night Beneath the Light",
      "lines": [
        {
          "t": "Dad.",
          "sp": "A-He",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "She stands in the doorway, her hair blowing across her face.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        },
        {
          "t": "The wind was like this the night Mum died.",
          "sp": "A-He",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "Uncle Zhou's hand stops on the doorframe.",
          "sp": null,
          "pid": null,
          "mood": "tense"
        }
      ],
      "bg": "tower.jpg"
    },
    {
      "type": "choice",
      "chapter": "Choice",
      "prompt": "Nobody's dared say that in front of him for ten years. What do you do?",
      "options": [
        {
          "t": "Let A-He finish.",
          "ok": true,
          "bad": ""
        },
        {
          "t": "Stop A-He.",
          "ok": false,
          "bad": "A-He shakes off your hand. “What right do you have to stop me?” Her eyes are red. “Who spoke up for me in those ten years?”"
        },
        {
          "t": "Explain on Uncle Zhou's behalf.",
          "ok": false,
          "bad": "Uncle Zhou turns to you. “You don't know what happened that night. Don't speak for me.”"
        }
      ],
      "bg": "tower.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter Five · A Night Beneath the Light",
      "lines": [
        {
          "t": "The wind was fierce and the boats couldn't get in. You couldn't leave the tower.",
          "sp": "A-He",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "I couldn't leave.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "And by the time you got home at dawn…",
          "sp": "A-He",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "By the time I got home, she was cold.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "When he finishes, the house is so quiet you can hear the filament hum.",
          "sp": null,
          "pid": null,
          "mood": "sad"
        }
      ],
      "bg": "tower.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter Five · A Night Beneath the Light",
      "lines": [
        {
          "t": "No one's dared mention that to me in ten years.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "You're the first.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "He looks at A-He so long that the wind dies down a little.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "Come on. Let's go look at the light.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "calm"
        }
      ],
      "bg": "tower.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter VI · After dawn",
      "lines": [
        {
          "t": "All three of you climb eighty iron steps, one at a time.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "The beacon is still burning. Its light sweeps over the sea, round and round.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "Dad, I'll take the agreement with me tomorrow.",
          "sp": "A-He",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "Mm.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "The light… can stay for now.",
          "sp": "A-He",
          "pid": "C02",
          "mood": "calm"
        },
        {
          "t": "Mm.",
          "sp": "Uncle Zhou",
          "pid": "C01",
          "mood": "calm"
        }
      ],
      "bg": "tower.jpg"
    },
    {
      "type": "text",
      "chapter": "Chapter VI · After dawn",
      "lines": [
        {
          "t": "Just before dawn, the wind stops.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "The lamp still hangs in the lane, its glass bright and clean.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "The wind has curled the corners of the notice overnight. Its words are still there.",
          "sp": null,
          "pid": null,
          "mood": "calm"
        },
        {
          "t": "That night, the light stayed on.",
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
      "title": "The Old Lamp at the End of the Lane",
      "line": "At the end of the flagstones, there it is.",
      "quote": "The red-headed demolition notice is newly pasted to the wall. In the night wind its corners flap and flap.",
      "image": "assets/alley.jpg"
    },
    "house": {
      "title": "The Keeper's Cottage",
      "line": "There's a crack in the glass of the family photograph.",
      "quote": "From where you're standing, it divides the three of them.",
      "image": "assets/house.jpg"
    },
    "tower": {
      "title": "The Top of the Lighthouse",
      "line": "The harbor light at the top is ten times bigger than the one in the lane.",
      "quote": "Every one is polished, set beside the next as though waiting for roll call.",
      "image": "assets/tower.jpg"
    }
  },
  "storyDyad": [
    "Uncle Zhou",
    "A-He"
  ]
};
  root.__CASE__ = data;
  root.SpeckledCase = data;
  if (typeof module !== "undefined" && module.exports) module.exports = data;
})(globalThis);

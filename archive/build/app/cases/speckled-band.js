/* 由英文案件 JSON 同步生成，保留浏览器和 Node 的原版接口。 */
(function (root) {
  const data = {
  "meta": {
    "title": "The Speckled Band",
    "subtitle": "A Night at Stoke Moran",
    "source": "The Adventure of the Speckled Band (Arthur Conan Doyle)",
    "sourceUrl": "https://www.gutenberg.org/ebooks/1661",
    "license": "Public Domain (Gutenberg #1661)",
    "lineRefBase": "_sources/speckled-band.txt",
    "slug": "speckled-band"
  },
  "topics": {
    "whistle": {
      "fact": "whistle",
      "label": "The whistle at three",
      "line": "L252-256/L289-291",
      "answer": {
        "reply": "“During the last few nights I have always, about three in the morning, heard a low, clear whistle.” Julia could not tell where it came from—perhaps the next room, perhaps the lawn.",
        "beat": "At the word “whistle,” she stops, twisting her handkerchief."
      }
    },
    "locked": {
      "fact": "locked",
      "label": "The locked room",
      "line": "L330-338",
      "answer": {
        "reply": "“The door had been fastened upon the inner side, and the windows were blocked by old-fashioned shutters with broad iron bars.” The chimney was barred too. We locked our doors because of the cheetah and baboon.",
        "beat": "She counts each barrier like a much-rehearsed list, glancing up when she mentions the cheetah."
      }
    },
    "dying_words": {
      "fact": "dying_words",
      "label": "Last words and a metallic clang",
      "line": "L301-304/L312-317",
      "answer": {
        "reply": "“Oh, my God! Helen! It was the band! The speckled band!” She pointed towards the Doctor’s room. “In her right hand was found the charred stump of a match, and in her left a match-box.” She had seen something.",
        "beat": "Her voice breaks on “band.” Her knuckles whiten around the handkerchief."
      }
    },
    "move": {
      "fact": "move",
      "label": "Moved into Julia’s room",
      "line": "L373-384",
      "answer": {
        "reply": "“Some repairs were started in the west wing of the building, and my bedroom wall has been pierced, so that I have had to move into the chamber in which my sister died.” Last night I heard the same whistle.",
        "beat": "At “her bed,” her face pales. “In the wall” is scarcely audible."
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
      "name": "Manor grounds",
      "hotspots": [
        "scaffold",
        "shutters",
        "gipsy",
        "animals"
      ],
      "desc": "Scaffolding covers an undamaged wall. Iron shutters guard the windows. A campfire smoulders at the edge of the estate; shadows cross the lawn.",
      "exits": [
        "helenroom"
      ],
      "arriveText": "The path ends at the manor: scaffolding, iron shutters, and a campfire beyond the lawn.",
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
      "name": "Helen’s room · the death chamber",
      "hotspots": [
        "vent",
        "rope",
        "bed",
        "walls"
      ],
      "desc": "The bed is clamped to the floor. A bell-rope hangs over the pillow; a ventilator opens into the next room, rather than outside.",
      "exits": [
        "grounds",
        "roylottroom"
      ],
      "arriveText": "At the end of the corridor: the bed, the rope, the ventilator. The room where Julia died.",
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
      "name": "Roylott’s room",
      "hotspots": [
        "safe",
        "milk",
        "whipcord",
        "chair",
        "docs"
      ],
      "desc": "A heavy iron safe, a saucer of milk, a looped dog lash, a worn wooden chair, and a copy of the mother’s will.",
      "exits": [
        "helenroom"
      ],
      "arriveText": "The adjoining study. Every object seems to testify to something you cannot yet see.",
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
      "title": "Scaffolding on the west wall",
      "core": false,
      "line": "L373-384",
      "note": "Wooden scaffolding remains against the west wall.",
      "inspect": "The wall behind it is sound: neat joints, no sign of repairs.",
      "quote": {
        "text": "spring. Two days ago some repairs were started in the west wing of the building, and my bedroom wall has been pierced, so that I have had to move into the chamber in which my sister died, and to sleep in the very bed in……",
        "line": "L373-384"
      }
    },
    "shutters": {
      "title": "Iron-barred shutters",
      "core": false,
      "line": "L664-671",
      "note": "Solid iron bars secure the window frame, rust dark against the stone.",
      "inspect": "They cannot be forced from outside. The bars and frame are sound.",
      "quote": {
        "text": "Miss Stoner did so, and Holmes, after a careful examination through the open window, endeavoured in every way to force the shutter open, but without success. There was no slit through which a knife could be passed to……",
        "line": "L664-671"
      }
    },
    "gipsy": {
      "title": "The travellers’ camp",
      "core": false,
      "line": "L188-192",
      "note": "Embers glow beyond the lawn. Spotted kerchiefs hang on a line.",
      "inspect": "The camp lies beyond the lawn, an entire wing away from the bedroom.",
      "quote": {
        "text": "friends at all save the wandering gipsies, and he would give these vagabonds leave to encamp upon the few acres of bramble-covered land which represent the family estate, and would accept in return the hospitality of……",
        "line": "L188-192"
      }
    },
    "animals": {
      "title": "The roaming cheetah and baboon",
      "core": false,
      "line": "L192-195",
      "note": "Pawprints mark the mud; torn creepers hang from the trees.",
      "inspect": "The animals roam the grounds, but their tracks stop at the lawn.",
      "quote": {
        "text": "weeks on end. He has a passion also for Indian animals, which are sent over to him by a correspondent, and he has at this moment a cheetah and a baboon, which wander freely over his grounds and are feared by the……",
        "line": "L192-195"
      }
    },
    "vent": {
      "title": "The ventilator between rooms",
      "core": true,
      "line": "L718-727",
      "note": "A pale new opening sits high in the wall. Its woodwork is newer than the panelling.",
      "inspect": "It opens into the study next door. Air passes between the rooms.",
      "quote": {
        "text": "“No, it is not even attached to a wire. This is very interesting. You can see now that it is fastened to a hook just above where the little opening for the ventilator is.” “How very absurd! I never noticed that before.”……",
        "line": "L718-727"
      }
    },
    "rope": {
      "title": "The dummy bell-rope",
      "core": true,
      "line": "L714-720",
      "note": "A thick rope hangs above the pillow. A tug produces no sound.",
      "inspect": "“It is not even attached to a wire.” Why hang a useless bell-rope over the bed?",
      "quote": {
        "text": "“Why, it’s a dummy,” said he. “Won’t it ring?” “No, it is not even attached to a wire. This is very interesting. You can see now that it is fastened to a hook just above where the little opening for the ventilator is.”",
        "line": "L714-720"
      }
    },
    "bed": {
      "title": "The bed clamped to the floor",
      "core": true,
      "line": "L910-920",
      "note": "Metal fittings fasten the bed beside the wall.",
      "inspect": "All four feet are secured. The bed cannot move an inch.",
      "quote": {
        "text": "“Did you observe anything very peculiar about that bed?” “No.” “It was clamped to the floor. Did you ever see a bed fastened like that before?” “I cannot say that I have.” “The lady could not move her bed. It must……",
        "line": "L910-920"
      },
      "unlocksFact": "move"
    },
    "walls": {
      "title": "Solid walls and floor",
      "core": false,
      "line": "L330-338",
      "note": "The panelling and floor sound solid when tapped.",
      "inspect": "No gaps or hidden doors appear under the lens.",
      "quote": {
        "text": "satisfactory cause of death. My evidence showed that the door had been fastened upon the inner side, and the windows were blocked by old-fashioned shutters with broad iron bars, which were secured every night. The walls……",
        "line": "L330-338"
      }
    },
    "safe": {
      "title": "The iron safe",
      "core": true,
      "line": "L748-755",
      "note": "A heavy safe with peeling paint and a polished keyhole.",
      "inspect": "Its door closes with a deep metallic clang. You have heard that sound described before.",
      "quote": {
        "text": "“What’s in here?” he asked, tapping the safe. “My stepfather’s business papers.” “Oh! you have seen inside, then?” “Only once, some years ago. I remember that it was full of papers.”",
        "line": "L748-755"
      }
    },
    "milk": {
      "title": "A saucer of milk",
      "core": true,
      "line": "L748-763",
      "note": "A white saucer of fresh milk rests on the safe.",
      "inspect": "“No; we don’t keep a cat.” Who is the milk for?",
      "quote": {
        "text": "“What’s in here?” he asked, tapping the safe. “My stepfather’s business papers.” “Oh! you have seen inside, then?” “Only once, some years ago. I remember that it was full of papers.” “There isn’t a cat in it, for……",
        "line": "L748-763"
      }
    },
    "whipcord": {
      "title": "The looped dog lash",
      "core": true,
      "line": "L774-776",
      "note": "A short lash hangs from the bed, its end tied into a neat noose.",
      "inspect": "The loop is expertly tied: a working tool, not a decoration.",
      "quote": {
        "text": "The object which had caught his eye was a small dog lash hung on one corner of the bed. The lash, however, was curled upon itself and tied so as to make a loop of whipcord.",
        "line": "L774-776"
      }
    },
    "chair": {
      "title": "Wear on the chair",
      "core": true,
      "line": "L768-771",
      "note": "The wooden seat is worn pale.",
      "inspect": "Someone repeatedly stands on this chair to reach something high on the wall.",
      "quote": {
        "text": "in front of the wooden chair and examined the seat of it with the greatest attention. “Thank you. That is quite settled,” said he, rising and putting his",
        "line": "L768-771"
      }
    },
    "docs": {
      "title": "The will and its income",
      "core": true,
      "line": "L545-554",
      "note": "Letters from India lie beside a copy of the mother’s will.",
      "unlocksFact": "motive",
      "inspect": "The letters concern imported animals. Someone has circled the will’s income provision.",
      "quote": {
        "text": "“I have seen the will of the deceased wife,” said he. “To determine its exact meaning I have been obliged to work out the present prices of the investments with which it is concerned. The total income, which at the time……",
        "line": "L545-554"
      }
    }
  },
  "chainSlots": [
    {
      "key": "signal",
      "label": "Night signal",
      "accept": [
        "whistle"
      ]
    },
    {
      "key": "weapon",
      "label": "The weapon",
      "accept": [
        "dying_words"
      ]
    },
    {
      "key": "passage",
      "label": "Passage",
      "accept": [
        "vent"
      ]
    },
    {
      "key": "bridge",
      "label": "Bridge",
      "accept": [
        "rope"
      ]
    },
    {
      "key": "anchor",
      "label": "Fixed position",
      "accept": [
        "bed"
      ]
    },
    {
      "key": "control",
      "label": "Handling and control",
      "accept": [
        "milk",
        "whipcord",
        "chair",
        "k_snake_handling"
      ]
    },
    {
      "key": "metal",
      "label": "Metallic sound",
      "accept": [
        "safe"
      ]
    },
    {
      "key": "motive",
      "label": "Motive",
      "accept": [
        "motive",
        "docs",
        "k_married_money"
      ]
    }
  ],
  "rejectReasons": {
    "gipsy": "Fear magnifies the camp’s significance. It explains no physical route into the room.",
    "animals": "The cheetah and baboon explain shadows on the lawn, but cannot enter the barred room.",
    "shutters": "The shutters rule out an intruder. They are no part of the weapon’s route.",
    "walls": "Solid walls and flooring eliminate routes; they do not explain the method.",
    "scaffold": "The scaffolding supplies a pretext for moving Helen, rather than a link in the mechanism.",
    "locked": "The locked room is the starting condition, not the answer to this link.",
    "move": "The move is part of the preparation, rather than the night-time mechanism.",
    "roylott_threat": "His threats show concern about the investigation, but explain no link in the method."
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
        "narr": "Midnight approaches. Two years ago Julia died behind this wall. You can stay to protect Helen—or leave as planned, trusting that history will not repeat itself.",
        "choiceMeta": {
          "stay": {
            "label": "Stay · keep watch tonight →",
            "dimensions": [
              {
                "dimension": "Duty vs chance",
                "side": "Duty"
              }
            ]
          },
          "leave": {
            "label": "Leave · return to the inn",
            "dimensions": [
              {
                "dimension": "Duty vs chance",
                "side": "Chance"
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
        "narr": "Helen returns to her old room. You sit in the room where Julia died. The lamp goes out; darkness rises like water. Your cane rests on your knees.",
        "choiceMeta": {
          "continue": {
            "label": "Keep watch →"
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
        "narr": "The clock strikes twelve. The manor is still, save for a distant dog. You watch the wall and its ventilator.",
        "choiceMeta": {
          "continue": {
            "label": "Keep watch →"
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
          "note": "Choice dimensions for the fourth vigil beat; recorded in the choice profile.",
          "strike": {
            "dimensions": [
              {
                "dimension": "Courage vs caution",
                "side": "Courage"
              },
              {
                "dimension": "Evidence vs instinct",
                "side": "Evidence"
              }
            ]
          },
          "pull": {
            "dimensions": [
              {
                "dimension": "Courage vs caution",
                "side": "Recklessness"
              }
            ]
          },
          "light": {
            "dimensions": [
              {
                "dimension": "Evidence vs instinct",
                "side": "Instinct"
              }
            ]
          },
          "wait": {
            "dimensions": [
              {
                "dimension": "Courage vs caution",
                "side": "Caution"
              }
            ]
          },
          "light_now": {
            "dimensions": [
              {
                "dimension": "Courage vs caution",
                "side": "Caution"
              }
            ],
            "label": "Light the lamp now"
          },
          "continue": {
            "dimensions": [],
            "label": "Keep watch →"
          }
        },
        "narr": "“Suddenly there was the momentary gleam of a light up in the direction of the ventilator, which vanished immediately.” A faint metallic movement follows. Something is being prepared."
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
          "note": "Choice dimensions for the fourth vigil beat; recorded in the choice profile.",
          "strike": {
            "dimensions": [
              {
                "dimension": "Courage vs caution",
                "side": "Courage"
              },
              {
                "dimension": "Evidence vs instinct",
                "side": "Evidence"
              }
            ],
            "label": "Strike the bell-rope with your cane"
          },
          "pull": {
            "dimensions": [
              {
                "dimension": "Courage vs caution",
                "side": "Recklessness"
              }
            ],
            "label": "Pull the bell-rope"
          },
          "light": {
            "dimensions": [
              {
                "dimension": "Evidence vs instinct",
                "side": "Instinct"
              }
            ],
            "label": "Raise the lamp towards the sound"
          },
          "wait": {
            "dimensions": [
              {
                "dimension": "Courage vs caution",
                "side": "Caution"
              }
            ],
            "label": "Master your fear and wait"
          },
          "light_now": {
            "dimensions": [
              {
                "dimension": "Courage vs caution",
                "side": "Caution"
              }
            ]
          },
          "continue": {
            "dimensions": []
          }
        },
        "narr": "A low whistle cuts through the dark. Something living rustles along the rope towards the pillow. Now.",
        "lockHint": "To strike, first understand the sound: the last words, the ventilator, the dummy rope."
      }
    ]
  },
  "endings": {
    "true": {
      "type": "TRUE",
      "title": "The Speckled Band",
      "restore": 100,
      "closing": "You understood the room. Whistle, ventilator, dummy rope, and fixed bed all led to one answer. Your cane drove the creature back to the man who sent it."
    },
    "bad": {
      "type": "BAD",
      "title": "Inviting death in",
      "restore": 25,
      "closing": "You pulled the rope. It never led to a servant. You brought death to the pillow yourself."
    },
    "night_light": {
      "type": "NORMAL",
      "title": "An unfinished night · light",
      "restore": 55,
      "closing": "Helen survived, but your light alerted the next room. The truth retreated into darkness, half revealed."
    },
    "night_wait": {
      "type": "NORMAL",
      "title": "An unfinished night · waiting",
      "restore": 45,
      "closing": "Helen survived the night, but part of the room’s mechanism remains unexplained."
    },
    "abandon": {
      "type": "BAD",
      "title": "Bad news at dawn",
      "restore": 0,
      "closing": "You left the manor. The whistle sounded again. At dawn Helen Stoner was found dead in the clamped bed. Without your witness or a preserved scene, the mystery lost its answer."
    }
  },
  "defaultEnding": "night_wait",
  "characters": [
    {
      "name": "Sherlock Holmes",
      "role": "detective",
      "portrait": "A composed consulting detective who reconstructs causes from the smallest physical traces.",
      "appearancePrompt": "Victorian consulting detective, lean silhouette, sharp eyes, dark tailored coat, deerstalker, studio portrait",
      "sheetPrompt": "Victorian gothic etching character sheet, lean consulting detective, dark tailored coat, front side back views",
      "bible": {
        "identity": "The Baker Street consulting detective and your partner",
        "personality": {
          "traits": [
            "Perceptive",
            "Restrained",
            "Dry wit"
          ],
          "values": [
            "Truth",
            "Intellectual pleasure"
          ],
          "contradictions": "Dismisses emotion, yet risks his life for his clients"
        },
        "speech": {
          "style": "Economical sentences; questions expose gaps",
          "favoritePatterns": [
            "Reasoning by elimination",
            "Begins with an observation"
          ],
          "avoidPatterns": [
            "Long lectures",
            "Emotional reassurance"
          ]
        },
        "motivation": {
          "surfaceGoal": "Solve the case",
          "deepGoal": "Prevent a death whose approach he can see",
          "fear": "Repeating his mistaken suspicion of the travellers (L1084-L1090)"
        },
        "arc": "Hears the account, gives you room to reason, then strikes in the dark"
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
        "gender": "Male",
        "ageRange": "In his thirties",
        "identity": "The Baker Street consulting detective directing this investigation",
        "appearance": "Lean and upright, with a swift, comprehensive gaze. A dark frock coat, a well-used lens, and a slender cane.",
        "personality": [
          "Perceptive",
          "Restrained",
          "Dry wit",
          "Loathes boredom"
        ],
        "temperament": "Measured, spare speech. Short questions target the account’s gaps; courtesy conceals his edge when threatened.",
        "motivation": "The fascination of the case, and preventing a death he knows is coming.",
        "arc": "From listener to partner in your reasoning, then the man who strikes in the dark",
        "relationships": [
          {
            "name": "Helen Stoner",
            "relation": "Client"
          },
          {
            "name": "John Watson",
            "relation": "Housemate, partner, and chronicler"
          },
          {
            "name": "Grimesby Roylott",
            "relation": "An openly hostile adversary"
          }
        ],
        "evidence": [
          "one of his quick, all-comprehensive glances.",
          "the steel poker and, with a sudden effort, straightened it out again.",
          "I shall be happy to devote the same care to your case"
        ]
      },
      "voice": {
        "timbre": "Low, steady, quick, and clear",
        "pace": "Fast"
      }
    },
    {
      "name": "John Watson",
      "role": "witness",
      "portrait": "A loyal doctor and chronicler, observant and compassionate in danger.",
      "appearancePrompt": "Victorian military doctor, neat moustache, warm attentive eyes, brown waistcoat, studio portrait",
      "sheetPrompt": "Victorian gothic etching character sheet, military doctor and narrator, brown waistcoat, front side back views",
      "bible": {
        "identity": "Former army surgeon, companion, and chronicler",
        "personality": {
          "traits": [
            "Dependable",
            "Practical"
          ],
          "values": [
            "Loyalty"
          ],
          "contradictions": "Fears danger, but never stays behind"
        },
        "speech": {
          "style": "Warm and steady; brief, precise sentences",
          "favoritePatterns": [
            "A doctor’s follow-up questions"
          ],
          "avoidPatterns": [
            "Showing off"
          ]
        },
        "motivation": {
          "surfaceGoal": "See his friend safely through the case",
          "deepGoal": "Record everything faithfully",
          "fear": "Helplessness"
        },
        "arc": "Turns your observations into a record of the scene"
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
        "gender": "Male",
        "ageRange": "In his thirties",
        "identity": "Former army surgeon; the detective’s companion and chronicler",
        "appearance": "Solidly built, in a dark coat, carrying a notebook and pencil—and a revolver when needed.",
        "personality": [
          "Dependable",
          "Curious",
          "Practical",
          "Deeply loyal"
        ],
        "temperament": "Gentler questions than Holmes’s; short, exact notes.",
        "motivation": "Help his friend finish the case and preserve a faithful account.",
        "arc": "Records your observations and anchors the evidence wall to the source",
        "relationships": [
          {
            "name": "Sherlock Holmes",
            "relation": "Close friend and housemate"
          },
          {
            "name": "Helen Stoner",
            "relation": "Client under his care"
          }
        ],
        "evidence": [
          "my intimate friend and associate, Dr. Watson",
          "I took out my revolver and laid it on the corner of the table.",
          "How shall I ever forget that dreadful vigil?"
        ]
      },
      "voice": {
        "timbre": "Warm, steady middle-aged male voice",
        "pace": "Moderate"
      }
    },
    {
      "name": "Helen Stoner",
      "role": "victim",
      "portrait": "A frightened young woman seeking answers to her sister’s death; determined beneath her fear.",
      "appearancePrompt": "Victorian young woman, pale worried expression, modest dark dress, lace collar, studio portrait",
      "sheetPrompt": "Victorian gothic etching character sheet, anxious Victorian heiress, modest dark dress, front side back views",
      "bible": {
        "identity": "Roylott’s stepdaughter at Stoke Moran, Surrey; the surviving twin",
        "personality": {
          "traits": [
            "Frightened",
            "Forbearing",
            "Kind-hearted"
          ],
          "values": [
            "Family",
            "Survival"
          ],
          "contradictions": "Knows her stepfather is dangerous, yet hesitates to accuse him"
        },
        "speech": {
          "style": "Quiet and precise, always afraid of being overheard",
          "favoritePatterns": [
            "Apologises before speaking",
            "Describes events through times and sounds"
          ],
          "avoidPatterns": [
            "Direct accusations",
            "Exaggeration"
          ]
        },
        "motivation": {
          "surfaceGoal": "Learn why Julia died and live to her own wedding",
          "deepGoal": "Escape the manor",
          "fear": "Her stepfather discovering she sought help"
        },
        "arc": "From terrified petitioner to witness who entrusts her life to the investigators"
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
        "gender": "Female",
        "ageRange": "About thirty",
        "identity": "Roylott’s stepdaughter at Stoke Moran, Surrey; the surviving twin",
        "appearance": "“Her face all drawn and grey, with restless frightened eyes, like those of some hunted animal.” Her hair is prematurely grey; black travelling clothes and a veil conceal bruises on her wrist.",
        "personality": [
          "Frightened",
          "Forbearing",
          "Kind-hearted",
          "Brave enough to seek help"
        ],
        "temperament": "She speaks softly, mindful of her stepfather’s spies. Fear has made her memory precise. Once trust is earned, she follows instructions exactly.",
        "motivation": "Live to her spring wedding. She needs someone who can understand that room.",
        "arc": "From overwhelmed petitioner to a witness who risks returning to the death chamber",
        "relationships": [
          {
            "name": "Sherlock Holmes",
            "relation": "The detective entrusted with her life"
          },
          {
            "name": "Grimesby Roylott",
            "relation": "Her intimidating, controlling stepfather"
          },
          {
            "name": "Julia Stoner",
            "relation": "Twin sister, dead two years"
          },
          {
            "name": "John Watson",
            "relation": "The doctor and chronicler present"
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
        "timbre": "Soft, tense female voice",
        "pace": "Rather slow"
      }
    },
    {
      "name": "Grimesby Roylott",
      "role": "culprit",
      "portrait": "A violent country doctor who protects his interests through intimidation and control.",
      "appearancePrompt": "Victorian country physician, broad imposing frame, heavy moustache, worn coat, stern expression, studio portrait",
      "sheetPrompt": "Victorian gothic etching character sheet, imposing country physician, worn coat, front side back views",
      "bible": {
        "identity": "Master of the manor; doctor formerly practising in India; stepfather",
        "personality": {
          "traits": [
            "Violent",
            "Calculating"
          ],
          "values": [
            "Money",
            "Control"
          ],
          "contradictions": "Openly threatening, but conceals his murderous intent"
        },
        "speech": {
          "style": "Alternates between roaring and chilling calm",
          "favoritePatterns": [
            "Drawls threats"
          ],
          "avoidPatterns": [
            "Explaining himself"
          ]
        },
        "motivation": {
          "surfaceGoal": "Stop the investigation",
          "deepGoal": "Retain the income due to his stepdaughters",
          "fear": "Exposure"
        },
        "arc": "Uses threats and sham repairs to obstruct inquiry; falls victim to his own weapon"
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
        "gender": "Male",
        "ageRange": "About fifty",
        "identity": "Master of Stoke Moran; a doctor who practised in India",
        "appearance": "“So tall was he that his hat actually brushed the cross bar of the doorway.” Broad enough to fill it, with a hunting crop and the face of “a fierce old bird of prey.”",
        "personality": [
          "Violent",
          "Calculating",
          "Vindictive",
          "Extremely sensitive about money"
        ],
        "temperament": "Roars, then grows coldly calm. When a question strikes home, each word slows and hardens.",
        "motivation": "Keep his stepdaughters’ income. Either marriage would ruin him.",
        "arc": "Uses threats and sham repairs to obstruct inquiry; falls victim to his own weapon",
        "relationships": [
          {
            "name": "Helen Stoner",
            "relation": "Stepdaughter under his control"
          },
          {
            "name": "Julia Stoner",
            "relation": "Stepdaughter who died violently"
          },
          {
            "name": "Sherlock Holmes",
            "relation": "Detective he warned in person"
          }
        ],
        "evidence": [
          "So tall was he that his hat actually brushed the cross bar",
          "the resemblance to a fierce old bird",
          "seized the poker, and bent it into a curve with his huge brown hands."
        ]
      },
      "voice": {
        "timbre": "Low, rough, and hoarse",
        "pace": "Uneven"
      }
    },
    {
      "name": "Julia Stoner",
      "role": "victim",
      "portrait": "The dead sister whose final words hold the key to the locked room.",
      "appearancePrompt": "Victorian young woman, graceful pale face, white nightdress, solemn archival portrait",
      "sheetPrompt": "Victorian gothic etching character sheet, deceased Victorian woman in nightdress, front side back views",
      "bible": {
        "identity": "Present only through testimony and her last words",
        "personality": {
          "traits": [
            "Gentle",
            "Trusting"
          ],
          "values": [
            "Her sister",
            "A new life"
          ],
          "contradictions": "A light sleeper, yet unprepared for danger"
        },
        "speech": {
          "style": "Bright and quick to smile in memory",
          "favoritePatterns": [],
          "avoidPatterns": []
        },
        "motivation": {
          "surfaceGoal": "Marry in spring",
          "deepGoal": "Leave the manor",
          "fear": "Sounds in the dark"
        },
        "arc": "Her last words run through the case; the vigil reconstructs her death"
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
        "gender": "Female",
        "ageRange": "Thirty at her death",
        "identity": "Roylott’s stepdaughter, dead two weeks before her wedding",
        "appearance": "Helen’s twin, already turning grey at thirty. Last seen in her nightdress with a charred match and a match-box.",
        "personality": [
          "Gentle",
          "Trusting",
          "A light sleeper"
        ],
        "temperament": "Remembered as bright and cheerful. Her final cry is a sound her sister will never forget.",
        "motivation": "Marry in spring and leave the manor.",
        "arc": "Her last words run through the case; the vigil reconstructs her death",
        "relationships": [
          {
            "name": "Helen Stoner",
            "relation": "Twin sister who witnessed her death"
          },
          {
            "name": "Grimesby Roylott",
            "relation": "Her supposed protector; her murderer"
          }
        ],
        "evidence": [
          "her hair had already begun to whiten",
          "It was the band! The speckled band!",
          "charred stump of a match"
        ]
      },
      "voice": {
        "timbre": "Clear and breathy",
        "pace": "Lively"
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
      "text": "The whistle recalls the trained swamp adder.",
      "line": "L1107-1109",
      "evidenceAny": [
        "whistle"
      ]
    },
    {
      "text": "The “speckled band” is the snake, not a kerchief.",
      "line": "L1052-1063",
      "evidenceAny": [
        "dying_words"
      ]
    },
    {
      "text": "The snake passes through the ventilator between the rooms.",
      "line": "L718-727",
      "evidenceAny": [
        "vent"
      ]
    },
    {
      "text": "The dummy bell-rope carries it to the pillow.",
      "line": "L714-720",
      "evidenceAny": [
        "rope"
      ]
    },
    {
      "text": "The fixed bed always lies below the rope and ventilator.",
      "line": "L910-920",
      "evidenceAny": [
        "bed"
      ]
    },
    {
      "text": "Milk, a looped lash, and chair marks reveal handling and control.",
      "line": "L748-776",
      "evidenceAny": [
        "milk",
        "whipcord",
        "chair"
      ]
    },
    {
      "text": "The clang was the safe door being hastily shut.",
      "line": "L1116-1123",
      "evidenceAny": [
        "safe"
      ]
    },
    {
      "text": "Motive: marriage would cost the stepfather the daughters’ annual income.",
      "line": "L545-554",
      "evidenceAny": [
        "motive"
      ]
    }
  ],
  "propNames": {
    "P01": "Dummy bell-rope",
    "P02": "Ventilator",
    "P03": "The iron safe",
    "P04": "Milk saucer",
    "P05": "Looped dog lash",
    "P06": "Bent poker",
    "P07": "Charred match"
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
    "baker": "Chapter I · A visitor to Baker Street",
    "explore": "Chapter II · Investigating Stoke Moran",
    "conflicts": "Chapter III · Reasoning at the Crown",
    "deduce": "Chapter IV · The shape of the truth",
    "vigil": "Chapter V · The midnight vigil",
    "ending": "Epilogue · The swamp adder"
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
      "prompt": "At the gate Helen looks back. How much will you tell her about her stepfather?",
      "options": [
        {
          "id": "tell",
          "label": "Tell her he is the prime suspect. She must be on her guard tonight.",
          "dimensions": [
            {
              "dimension": "Candour vs concealment",
              "side": "Candour"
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
                "reason": "Trusted with the truth"
              }
            ]
          },
          "line": "Helen loosens her grip. The fear remains, but she no longer bears it alone."
        },
        {
          "id": "shield",
          "label": "Keep your suspicions private. Ask her only to follow instructions.",
          "dimensions": [
            {
              "dimension": "Candour vs concealment",
              "side": "Concealment"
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
                "reason": "Notices you are withholding something"
              }
            ]
          },
          "line": "Helen nods, then looks back as she leaves. There is a question in her eyes you have not answered."
        }
      ],
      "originalStory": "In the original Holmes withholds his conclusions from his client (L842-L843).",
      "branchNote": "Both choices create alternate branches.",
      "gatingNote": "This choice appears after discovering a clue concerning the stepfather."
    },
    {
      "id": "D2_gipsy_lead",
      "chapter": "explore",
      "when": {
        "phase": "explore",
        "afterClue": "gipsy"
      },
      "interruption": "decisionPoint",
      "prompt": "Camp smoke rises beyond the lawn. Spotted kerchiefs echo Julia’s last words. With the chain still incomplete, will you confront the campers?",
      "options": [
        {
          "id": "evidence_first",
          "label": "Record the suspicion; keep looking for physical evidence.",
          "dimensions": [
            {
              "dimension": "Evidence vs instinct",
              "side": "Evidence"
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
                "reason": "Resists a misleading lead"
              }
            ]
          },
          "line": "Holmes gives a rare nod. This time the evidence is leading you."
        },
        {
          "id": "press_camp",
          "label": "Go to the camp now. Speed may save a life.",
          "dimensions": [
            {
              "dimension": "Evidence vs instinct",
              "side": "Instinct"
            },
            {
              "dimension": "Courage vs caution",
              "side": "Courage"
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
                "reason": "Helen fears alerting the suspect"
              },
              {
                "who": "C02",
                "attr": "trust",
                "delta": -1,
                "reason": "Spends time before securing evidence"
              }
            ]
          },
          "line": "Only a stamped-out fire remains. You learn nothing, and someone at the manor takes a closer interest in you."
        }
      ],
      "originalStory": "The camp is a false lead; Holmes corrects his reasoning by elimination (L1084-L1090).",
      "branchNote": "Confronting the camp is a player-created event, absent from the original."
    }
  ],
  "archetypes": [
    {
      "id": "truth_seeker",
      "name": "Truth-seeker",
      "tagline": "You refuse to let a single detail sink into darkness. The truth belongs in the record.",
      "affinity": {
        "Candour": 2,
        "Evidence": 3,
        "Courage": 1
      },
      "endingAffinity": {
        "true": 4
      }
    },
    {
      "id": "guardian",
      "name": "Keeper of secrets",
      "tagline": "You bear the worst yourself, leaving others a sense of safety. Silence is your armour.",
      "affinity": {
        "Concealment": 3,
        "Caution": 2,
        "Altruism": 1
      },
      "endingAffinity": {
        "night_wait": 3,
        "night_light": 2
      }
    },
    {
      "id": "empath",
      "name": "The empath",
      "tagline": "You see the frightened person before the mechanism of the crime.",
      "affinity": {
        "Altruism": 3,
        "Candour": 1,
        "Caution": 1
      },
      "endingAffinity": {
        "night_wait": 2,
        "true": 1
      }
    },
    {
      "id": "analyst",
      "name": "The careful chronicler",
      "tagline": "You say nothing without evidence—and omit nothing the evidence supports.",
      "affinity": {
        "Evidence": 4,
        "Caution": 2,
        "Instinct": -1
      },
      "endingAffinity": {
        "true": 2
      }
    },
    {
      "id": "gambler",
      "name": "The risk-taker",
      "tagline": "Someone may die while you wait for certainty. You would rather act.",
      "affinity": {
        "Courage": 3,
        "Instinct": 2,
        "Recklessness": 3,
        "Caution": -2
      },
      "endingAffinity": {
        "bad": 2,
        "true": 1
      }
    },
    {
      "id": "survivor",
      "name": "The self-preserver",
      "tagline": "You fulfilled the commission and counted its cost. Next time, you may save yourself first.",
      "affinity": {
        "Self-interest": 3,
        "Concealment": 1,
        "Recklessness": 1
      },
      "endingAffinity": {
        "bad": 1,
        "night_light": 1
      }
    },
    {
      "id": "killer_helper",
      "name": "The unwitting accomplice",
      "tagline": "You left protection to chance. Chance never came. Your departure completed the killer’s plan.",
      "affinity": {
        "Chance": 3
      },
      "endingAffinity": {
        "abandon": 9
      }
    }
  ],
  "fallbackTexts": {
    "note": "Safe preset responses after model validation and two failed rewrites.",
    "actionRefuse": [
      "That route leads nowhere. You return to what you can test in the room.",
      "That would only alert the suspect. You step back and keep to the plan."
    ],
    "dialogue": {
      "C01": [
        "I dare not think of it, sir. Please, keep looking.",
        "I shall never forget the sounds of that night. Ask me anything.",
        "I only want to live until spring. Tell me what to do."
      ],
      "C02": [
        "Not enough data. Return to the room. Walls do not lie.",
        "Do not settle for a plausible explanation. Show me what can be proved.",
        "When the impossible is eliminated, what remains must be the truth."
      ]
    }
  },
  "knowledgeCards": [
    {
      "id": "K_snake_handling",
      "point": {
        "location": "roylottroom",
        "requireClue": "milk",
        "prompt": "No cat, yet milk waits on the safe. Consult the story’s explanation: was it intended to recall an animal?"
      },
      "question": "How does the story explain recalling the snake?",
      "card": {
        "title": "The story’s theory of conditioning",
        "source": "Preset reading card · animal behaviour in the story",
        "text": "Doyle’s explanation treats milk and a whistle as a recall routine. Read this as the story’s mechanism, rather than established animal-handling advice."
      },
      "appliesTo": {
        "grantFact": "k_snake_handling",
        "factLabel": "Reading card: recalling the snake",
        "chainSlot": "handling"
      }
    },
    {
      "id": "K_married_women",
      "point": {
        "location": "helenroom",
        "requireClue": null,
        "prompt": "Helen mentions marriage and income. What would financial independence mean in 1883?"
      },
      "question": "Who controlled a married woman’s property in 1883 Britain?",
      "card": {
        "title": "Married Women’s Property Act 1882",
        "source": "Preset reading card · British legal history",
        "text": "The story makes marriage the trigger for each daughter’s annual allowance. That loss of income explains Roylott’s motive; the period’s changing property law provides context."
      },
      "appliesTo": {
        "grantFact": "k_married_money",
        "factLabel": "Reading card: married women’s property",
        "chainSlot": "motive"
      }
    }
  ],
  "worldLines": {
    "note": "Departures from the original are marked Player change or AI extrapolation, never attributed to Zhihu.",
    "originLabel": "Original storyline · Arthur Conan Doyle, public domain",
    "branchLabel": "Your alternate storyline"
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
      "Candour",
      "Concealment",
      "Evidence",
      "Instinct",
      "Courage",
      "Caution",
      "Recklessness",
      "Altruism",
      "Self-interest"
    ],
    "note": "Canon graph: immutable facts, mutable facts, beliefs, rumours, secrets, and unknowns. Character knowledge is separate; anchors refer to _sources/speckled-band.txt."
  },
  "hypotheses": [
    {
      "id": "H_window",
      "statement": "An intruder entered through the window and killed Julia.",
      "hint": "Check the door and windows that night, one by one.",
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
          "oppose": "Correct. The iron shutters were fastened inside each night. No one could enter there.",
          "support": "Look again. Whom does this evidence actually keep out?",
          "insufficient": "It blocks the outside-intruder theory. Think again."
        },
        "walls": {
          "oppose": "Correct. The walls and floor were solid, without a concealed passage.",
          "support": "A solid wall cannot support a passage-through-the-wall theory.",
          "insufficient": "The evidence is definite: this wall offers an outsider no route."
        },
        "vent": {
          "insufficient": "Correct. The opening is too small for a person; it neither supports nor contradicts this theory about a human intruder.",
          "support": "Could an adult pass through that opening? Consider its size.",
          "oppose": "It establishes only that a person cannot fit through."
        }
      },
      "verdict": {
        "result": "rejected",
        "note": "Doors, windows, and walls rule out an outside intruder. Recorded in your notes."
      }
    },
    {
      "id": "H_gipsy",
      "statement": "The campers’ spotted kerchiefs explain the “band”; they entered at night.",
      "hint": "Is the resemblance evidence, or merely colour? Could a kerchief open that door?",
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
          "insufficient": "Correct. Similar colours do not connect the camp to the bedroom.",
          "support": "Even Holmes followed that misleading association (L1084-L1090).",
          "oppose": "This clue does not disprove the camp theory; it simply points nowhere yet."
        },
        "shutters": {
          "oppose": "Correct. The bolted shutters admit nobody, regardless of identity.",
          "support": "The shutters support the conclusion that nobody entered from outside.",
          "insufficient": "Iron bars are a definite obstacle, not ambiguous evidence."
        },
        "rope": {
          "insufficient": "Correct. The dummy rope’s purpose is unknown for now. Reserve judgment.",
          "support": "No connection to the camp has been established. Do not let instinct sign for evidence.",
          "oppose": "This clue neither supports nor contradicts the camp theory."
        }
      },
      "verdict": {
        "result": "rejected",
        "note": "Nothing connects the camp to the bedroom. Theory eliminated and recorded."
      }
    },
    {
      "id": "H_beast",
      "statement": "The cheetah or baboon entered and frightened Julia to death.",
      "hint": "The door was locked from inside. Could an animal enter?",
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
          "insufficient": "Correct. Roaming the grounds does not establish entry into this room.",
          "support": "Being on the estate is not being in the bedroom. A locked door lies between.",
          "oppose": "This clue alone does not contradict the theory. Reserve judgment."
        },
        "locked": {
          "oppose": "Correct. The door was fastened inside; the key remained in the room.",
          "support": "A locked door bars animals as well as people.",
          "insufficient": "The inside bolt directly contradicts a break-in."
        },
        "walls": {
          "oppose": "Correct. Solid walls stop everyone alike.",
          "support": "A solid wall supports no tale of passing through it.",
          "insufficient": "The evidence is definite: that route is closed."
        }
      },
      "verdict": {
        "result": "rejected",
        "note": "The locked door bars any animal unable to open it. Theory eliminated and recorded."
      }
    },
    {
      "id": "H_machine",
      "statement": "Someone altered the room into a mechanism, creating a route through the wall.",
      "hint": "Consider each apparently useless new fitting. Why is it here?",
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
          "support": "Correct. The new opening leads next door, rather than outside.",
          "oppose": "Its destination supports the mechanism theory.",
          "insufficient": "A new opening high in the wall proves someone altered the room."
        },
        "rope": {
          "support": "Correct. A disconnected rope serves only to hang over the pillow.",
          "oppose": "A bell-rope without a bell is itself a clue.",
          "insufficient": "Consider its position and length. Does that look accidental?"
        },
        "bed": {
          "support": "Correct. The bed is fixed beneath the rope and ventilator.",
          "oppose": "Someone needed the bed to stay exactly there.",
          "insufficient": "Who bolts a bed to the floor? The evidence has a purpose."
        },
        "scaffold": {
          "support": "Correct. Scaffolding on a sound wall made repairs a pretext for moving Helen.",
          "oppose": "The wall was undamaged. Does that really contradict the mechanism theory?",
          "insufficient": "Compare the claimed repairs with the wall’s actual condition."
        }
      },
      "verdict": {
        "result": "supported",
        "note": "Three new fittings and needless repairs: someone turned this room into an instrument. One question remains—what travelled along that route? Complete your chain.",
        "mysteryKeep": true
      }
    }
  ],
  "factLabels": {
    "whistle": "The early-morning whistle",
    "locked": "Locked-room findings",
    "dying_words": "Last words: “the speckled band”",
    "move": "The forced move",
    "roylott_threat": "Roylott’s threats",
    "motive": "The will’s financial motive",
    "k_snake_handling": "Reading card: recalling the snake",
    "k_married_money": "Reading card: married women’s property",
    "f_ticket": "Return ticket",
    "f_mud": "Fresh mud on the left sleeve"
  },
  "phaseMeta": {
    "baker": {
      "title": "221B Baker Street · Helen’s account",
      "tag": "Questioning",
      "intro": "The background and relationships are established. Check the disputed details before visiting the scene.",
      "askPlaceholder": "Ask her anything. She can only tell you what she knows…",
      "askButton": "Ask",
      "askerLabel": "You",
      "personaName": "Helen",
      "departDone": "To Stoke Moran, today →",
      "departIncomplete": "Set off for Stoke Moran → (you can ask more there)",
      "arriveText": "Arrived at Stoke Moran. Roylott’s threats are on record.",
      "arriveTextIncomplete": "Arrived at Stoke Moran. You can return to Helen with further questions.",
      "sceneContext": "221B Baker Street",
      "replyPrefix": "Tell us",
      "replySuffix": "—every detail.",
      "recordedPrefix": "Testimony recorded · "
    },
    "explore": {
      "title": "Stoke Moran · daylight investigation",
      "tag": "Investigation",
      "arriveText": "Arrived at Stoke Moran. Roylott’s threats are on record.",
      "arriveTextIncomplete": "Arrived at Stoke Moran. You can return to Helen with further questions.",
      "followupLabel": "Ask Helen:",
      "foundTemplate": "Clue discovered: {title}",
      "motiveUnlockSuffix": "(and uncovered the motive)",
      "deduceHintEmpty": "Find some evidence at the scene first.",
      "deduceButton": "Review the clues and reason →",
      "collectFirst": "Find some evidence at the scene first."
    },
    "deduce": {
      "title": "Build the chain of evidence",
      "tag": "Deduction",
      "intro": "Each link needs the right evidence. An incomplete chain still lets you keep watch tonight, acting on what you understand.",
      "allOk": "✓ Every link holds. You understand the room’s mechanism.",
      "notOk": "Some links remain open. Review the objections above, or begin the vigil.",
      "backExplore": "← Investigate further",
      "backBench": "← Review testimony and evidence",
      "submit": "Submit this chain",
      "toVigil": "Keep watch in her room tonight →",
      "submittedOk": "The chain holds.",
      "submittedBad": "Some links in the chain were rejected."
    },
    "bench": {
      "title": "Test your theories",
      "tag": "The judgment must be yours",
      "intro": "",
      "backExplore": "← Return to the scene",
      "skip": "Skip testing and build the chain (at your own risk)",
      "skipResolved": "All theories tested. Build the chain →",
      "submit": "Submit my assessment",
      "lockedTemplate": "You have not found this clue. Return to the scene first.",
      "unjudged": "Unassessed (click to change)",
      "mineLabel": "Your assessment:",
      "noteRecorded": "Conclusion added to your notes.",
      "tabPrefix": "Theory "
    },
    "decision": {
      "tag": "A turning point",
      "recordNote": "This choice contributes to your profile and the shared choice statistics."
    },
    "vigil": {
      "title": "A night at Stoke Moran · waiting",
      "tagTemplate": "Vigil · beat {beat} of {total}",
      "imgAlt": "A night at Stoke Moran · waiting",
      "lockTemplate": "🔒 “{action}” requires an understanding of the last words, ventilator, and dummy rope.",
      "strikeBlocked": "You do not yet understand the sound. Striking does not occur to you."
    },
    "ending": {
      "restart": "Begin the night again ↺",
      "kinds": {
        "TRUE": "Truth · fully reconstructed",
        "NORMAL": "An unfinished night",
        "BAD": "A fatal choice"
      },
      "truthHeader": "The full truth",
      "recapHeader": "Review the complete chain",
      "portraitHeader": "Your alternate storyline · choice profile",
      "hitLegend": "✓ Discovered · ○ Missed · Source line references accompany every entry.",
      "truthNote": "Key vigil evidence:",
      "statsPending": "Loading choice statistics…",
      "statsOffline": "Statistics unavailable offline.",
      "statsEmpty": "No statistics yet.",
      "download": "Download a sharing card ↓"
    }
  },
  "stringTokens": {
    "you": "You",
    "followupAsked": "Helen replies:",
    "recordedSuffix": "… (testimony recorded)"
  },
  "caseNav": [
    {
      "label": "Current investigation",
      "href": "play.html?case=speckled-band",
      "active": true
    },
    {
      "label": "Characters",
      "href": "characters.html?case=speckled-band"
    },
    {
      "label": "Scene routes",
      "href": "scenes.html?case=speckled-band"
    },
    {
      "label": "Evidence wall",
      "action": "wall"
    },
    {
      "label": "Themes",
      "href": "themes.html?case=speckled-band"
    },
    {
      "label": "Leave case",
      "href": "index.html?case=speckled-band"
    }
  ],
  "caseBrand": {
    "title": "The Speckled Band",
    "label": "CASE 001 / INVESTIGATION"
  },
  "intro": {
    "kicker": "Stoke Moran · 1883",
    "title": "The Speckled Band",
    "text": "A veiled, trembling woman arrives at Baker Street. Two years ago her twin died in a locked bedroom, crying “the speckled band.” Now Helen must sleep in that same room—and last night the whistle returned.",
    "button": "Hear her story →"
  },
  "relations": [
    {
      "id": "R1",
      "from": "C01",
      "to": "C03",
      "type": "Stepfather and stepdaughter",
      "direction": "undirected",
      "secret": false,
      "basis": "『My name is Helen Stoner, and I am living with my stepfather』（L133-L134）",
      "changeNote": "The family tie remains; your choices change Helen’s trust and wariness."
    },
    {
      "id": "R2",
      "from": "C01",
      "to": "C05",
      "type": "Twin sisters",
      "direction": "undirected",
      "secret": false,
      "basis": "『my sister Julia and I were twins』（L159-L160）",
      "changeNote": "Julia is dead. This bond lies at the heart of Helen’s fear."
    },
    {
      "id": "R3",
      "from": "C04",
      "to": "C02",
      "type": "Friends and partners",
      "direction": "undirected",
      "secret": false,
      "basis": "『my intimate friend and associate, Dr. Watson』（L56-L57）",
      "changeNote": "Both attend the vigil. Watson’s record becomes your evidence wall."
    },
    {
      "id": "R4",
      "from": "C03",
      "to": "C02",
      "type": "Open adversaries",
      "direction": "C03→C02",
      "secret": false,
      "visibleAfterClue": "roylott_threat",
      "basis": "『Don't you dare to meddle with my affairs…See that you keep yourself out of my grip』（L520-L526）",
      "changeNote": "A poker bent and straightened: their confrontation declares open hostility."
    },
    {
      "id": "R5",
      "from": "C02",
      "to": "C01",
      "type": "Detective and client",
      "direction": "C01→C02",
      "secret": false,
      "visibleAfterClue": "dying_words",
      "basis": "The interview and commission: L55-L131",
      "changeNote": "Telling Helen the truth builds trust; withholding it makes her wary."
    },
    {
      "id": "R6",
      "from": "C03",
      "to": "C05",
      "type": "Stepfather and stepdaughter",
      "direction": "undirected",
      "secret": false,
      "basis": "L158-L170: Julia lived with her stepfather after her mother remarried.",
      "changeNote": "A title of guardianship only."
    },
    {
      "id": "R7",
      "from": "C03",
      "to": "C05",
      "type": "Murderer and victim",
      "direction": "C03→C05",
      "secret": true,
      "basis": "L1044-L1063: the swamp adder and the band around the dead man’s head. Revealed after the case.",
      "changeNote": "This relationship must remain hidden until the resolution."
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
      "name": "Grimesby Roylott",
      "summary": "A violent stepfather who claims the repairs are for his daughters’ comfort. Everyone senses concealment; few dare question him twice.",
      "motive": "Marriage would cost him the annual allowance (L545-L554).",
      "elimination": null
    },
    {
      "id": "S_armitage",
      "name": "Percy Armitage",
      "summary": "Helen’s fiancé, mentioned only by name in the original. This adapted branch adds a prior interest in Julia and a possible financial suspicion.",
      "motive": "An adapted suspicion concerning marriage and Helen’s income.",
      "elimination": "Witnesses place him at a Reading club that night (an invented adaptation branch).",
      "evades": "Asked about Julia, he courteously changes the subject."
    },
    {
      "id": "S_gipsy",
      "name": "The camp elder",
      "summary": "The spotted kerchiefs offer a tempting first reading of “the band.”",
      "motive": "No established motive. Being an outsider makes him an easy target for suspicion.",
      "elimination": "The camp lies beyond the wing. The inside bolt rules out entry; investigation places the campers away from the house."
    },
    {
      "id": "S_housekeeper",
      "name": "The housekeeper",
      "summary": "The only servant still in the house: hard of hearing, compliant, with access to every room.",
      "motive": "No motive is known, but her access complicates elimination.",
      "elimination": "Too frail to move the heavy safe door, as the study examination shows."
    }
  ],
  "evasions": [
    {
      "topic": "move",
      "requireClues": [
        "roylott_threat"
      ],
      "evadeText": "She lowers her sleeve. “The repairs were meant kindly. He has a temper, but I would rather not discuss our affairs.” She is protecting him. You remember the bent poker and his pursuit to Baker Street.",
      "truthText": "At last she meets your eyes. “You saw him. He followed me and threatened you. The repairs are an excuse. He wants me in my sister’s bed. I dare not refuse.”",
      "dimensions": [
        {
          "dimension": "Candour vs concealment",
          "side": "Candour"
        }
      ]
    }
  ],
  "accusation": {
    "prompt": "Name your suspect before nightfall. The accusation enters the record; a mistake may hamper you tonight.",
    "correct": "C03",
    "rightFlag": "accuse_right",
    "wrongFlag": "accuse_wrong",
    "wrongCap": 70,
    "rightEcho": "Your accusation proved correct. The final report accepted your chain of evidence.",
    "options": [
      {
        "id": "C03",
        "label": "Grimesby Roylott",
        "bust": 3,
        "line": "Motive, means, and opportunity. Tonight you will stop him.",
        "wrongEcho": ""
      },
      {
        "id": "S_armitage",
        "label": "Percy Armitage",
        "bust": -1,
        "line": "Marriage and an annual income… Tonight you are watching the wrong man.",
        "wrongEcho": "Later inquiry established Armitage’s alibi in Reading. You nearly accused an innocent man."
      },
      {
        "id": "S_gipsy",
        "label": "The camp elder",
        "bust": -1,
        "line": "You take the “speckled band” literally and choose the most conspicuous target.",
        "wrongEcho": "The camp was beyond the wing; the bedroom was bolted inside. You repeat the very error Holmes had to correct."
      },
      {
        "id": "S_housekeeper",
        "label": "The housekeeper",
        "bust": -1,
        "line": "She alone enters every room—but blaming a frail, deaf woman is a hasty conclusion.",
        "wrongEcho": "The housekeeper could not move the safe door. The county rejected the accusation."
      }
    ]
  },
  "interrogation": {
    "signal": {
      "scene": "julia-night.jpg",
      "prompt": "What woke Helen at three? What was the night’s first signal?",
      "hint": "Recall her account at Baker Street: a low, clear whistle.",
      "confirm": "The whistle at three. Neither wind nor bird: a summons."
    },
    "weapon": {
      "scene": "julia-night.jpg",
      "prompt": "What did Julia mean by “the speckled band”?",
      "hint": "Something patterned that coils. Think of a creature, rather than a strip of cloth.",
      "confirm": "A swamp adder. The “band” describes its markings."
    },
    "passage": {
      "scene": "helenroom.jpg",
      "loc": "Helen’s room · the ventilator high in the wall",
      "prompt": "Solid walls, barred shutters. Where did the danger enter?",
      "hint": "Look high on Helen’s wall for the opening with new woodwork.",
      "confirm": "The ventilator leads into the study next door."
    },
    "bridge": {
      "scene": "helenroom.jpg",
      "loc": "Helen’s room · the rope beside the pillow",
      "prompt": "Once through the wall, how did it reach the pillow?",
      "hint": "Why is the rope disconnected? Where does its end lie?",
      "confirm": "The dummy rope is a ready-made bridge to the pillow."
    },
    "anchor": {
      "scene": "bolted-bed.jpg",
      "loc": "Helen’s room · bed feet and floor",
      "prompt": "Why was the victim always in that precise position?",
      "hint": "The bed is bolted down. Who arranged the move, and what lies above it?",
      "confirm": "The bed must stay beneath the ventilator. Deliberate placement, not coincidence."
    },
    "control": {
      "scene": "roylottroom.jpg",
      "loc": "Roylott’s room · safe, milk, and chair",
      "prompt": "How does the story explain the snake’s repeated movements?",
      "hint": "Milk, a lash, and the safe: what was he keeping?",
      "confirm": "In Holmes’s explanation, milk rewarded its return and the lash handled it."
    },
    "metal": {
      "scene": "roylottroom.jpg",
      "loc": "Roylott’s room · the iron safe",
      "prompt": "What caused the metallic clang on the night Julia died?",
      "hint": "What was removed from the safe each night, and shut away again?",
      "confirm": "The safe door closing on the snake accounts for the clang."
    },
    "motive": {
      "scene": "will-notes.jpg",
      "loc": "Roylott’s room · the mother’s will",
      "prompt": "Why take this risk? What did Helen’s engagement threaten?",
      "hint": "Check the will and current investments. What annual sum could she claim on marriage?",
      "confirm": "“Each daughter can claim an income of £ 250, in case of marriage.” The will supplies the motive."
    }
  },
  "deductions": [
    {
      "id": "D_ticket",
      "conclusion": "“You must not fear,” said he soothingly, bending forward and patting her forearm. “We shall soon set matters right, I have no doubt. You have come in by train this morning, I see.”",
      "prompt": "What supports my conclusion? Find it in the picture.",
      "answerId": "H_ticket",
      "line": "L81-84",
      "fact": "f_ticket",
      "factLabel": "Return ticket",
      "quote": {
        "text": "“No, but I observe the second half of a return ticket in the palm of your left glove. You must have started early, and yet you had a good drive in a dog-cart, along heavy roads, before you reached the station.”",
        "line": "L81-84"
      }
    },
    {
      "id": "D_mud",
      "conclusion": "“No, but I observe the second half of a return ticket in the palm of your left glove. You must have started early, and yet you had a good drive in a dog-cart, along heavy roads, before you reached the station.”",
      "prompt": "What is my evidence this time? Find it.",
      "answerId": "H_mud",
      "line": "L88-93",
      "fact": "f_mud",
      "factLabel": "Fresh mud on the left sleeve",
      "quote": {
        "text": "“There is no mystery, my dear madam,” said he, smiling. “The left arm of your jacket is spattered with mud in no less than seven places. The marks are perfectly fresh. There is no vehicle save a dog-cart which throws up mud in that way, and then only when you……",
        "line": "L88-93"
      }
    }
  ],
  "deductionItems": [
    {
      "id": "I_ticket",
      "label": "Return ticket visible in her left glove",
      "x": 64,
      "y": 62,
      "kind": "ticket"
    },
    {
      "id": "I_mud",
      "label": "Fresh mud on her left sleeve—seven splashes",
      "x": 20,
      "y": 42,
      "kind": "mud"
    },
    {
      "id": "I_veil",
      "label": "The veil covering her face",
      "x": 80,
      "y": 28,
      "kind": "veil"
    },
    {
      "id": "I_case",
      "label": "Her small travelling case",
      "x": 12,
      "y": 74,
      "kind": "case"
    },
    {
      "id": "I_hanky",
      "label": "A monogrammed handkerchief",
      "x": 44,
      "y": 78,
      "kind": "hanky"
    },
    {
      "id": "I_brooch",
      "label": "The brooch on her hat",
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
        "label": "The ticket peeping from her glove",
        "x": 58,
        "y": 80,
        "w": 17,
        "h": 16
      },
      {
        "id": "H_mud",
        "label": "Fresh mud on the left cuff",
        "x": 32,
        "y": 58,
        "w": 16,
        "h": 18
      },
      {
        "id": "H_face",
        "label": "Helen sitting with lowered eyes",
        "x": 35,
        "y": 27,
        "w": 12,
        "h": 15
      },
      {
        "id": "H_fire",
        "label": "Firelight",
        "x": 45,
        "y": 49,
        "w": 13,
        "h": 17
      },
      {
        "id": "H_pipe",
        "label": "The pipe by the bookcase",
        "x": 1,
        "y": 42,
        "w": 11,
        "h": 12
      },
      {
        "id": "H_ink",
        "label": "The inkwell on the desk",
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
      "title": "Two years ago · Julia’s last night",
      "line": "L289-304",
      "quote": {
        "text": "door I seemed to hear a low whistle, such as my sister described, and a few moments later a clanging sound, as if a mass of metal had fallen. As I ran down the passage, my sister’s door was unlocked, and revolved slowly upon its hinges. I stared at it……",
        "line": "L289-304"
      }
    },
    "roylott-visit": {
      "image": "roylott-visit.jpg",
      "title": "An unwelcome visitor · Dr. Roylott",
      "line": "L232-248"
    }
  },
  "storyPages": [
    {
      "type": "text",
      "lines": [
        {
          "t": "The Adventure of the Speckled Band",
          "si": 0,
          "sp": null
        },
        {
          "t": "On glancing over my notes of the seventy odd cases in which I have during the last eight years studied the methods of my friend Sherlock Holmes, I find many tragic, some comic, a large number merely strange, but none commonplace; for, working as he did rather for the love of his art than for the acquirement of wealth, he refused to associate himself with any investigation which did not tend towards the unusual, and even the fantastic. Of all these varied cases, however, I cannot recall any which presented more singular features than that which was associated with the well-known Surrey family of the Roylotts of Stoke Moran. The",
          "si": 1,
          "sp": null
        },
        {
          "t": "events in question occurred in the early days of my association with Holmes, when we were sharing rooms as bachelors in Baker Street. It is possible that I might have placed them upon record before, but a promise of secrecy was made at the time, from which I have only been freed during the last month by the untimely death of the lady to whom the pledge was given. It is perhaps as well that the facts should now come to light, for I have reasons to know that there are widespread rumours as to the death of Dr. Grimesby Roylott which tend to make the matter even more terrible than the truth.",
          "si": 2,
          "sp": null
        },
        {
          "t": "It was early in April in the year ’83 that I woke one morning to find Sherlock Holmes standing, fully dressed, by the side of my bed. He was a late riser, as a rule, and as the clock on the mantelpiece showed me that it was only a quarter-past seven, I blinked up at him in some surprise, and perhaps just a little resentment, for I was myself regular in my habits.",
          "si": 3,
          "sp": null
        }
      ],
      "grants": [],
      "chapter": "A visitor to Baker Street"
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“Very sorry to knock you up, Watson,” said he, “but it’s the common lot this morning. Mrs. Hudson has been knocked up, she retorted upon me, and I on you.”",
          "si": 4,
          "sp": null
        },
        {
          "t": "“What is it, then—a fire?”",
          "si": 5,
          "sp": null
        },
        {
          "t": "“No; a client. It seems that a young lady has arrived in a considerable state of excitement, who insists upon seeing me. She is waiting now in the sitting-room. Now, when young ladies wander about the metropolis at this hour of the morning, and knock sleepy people up out of their beds, I presume that it is something very pressing which they have to communicate. Should it prove to be an interesting case, you would, I am sure, wish to follow it from the outset. I thought, at any rate, that I should call you and give you the chance.”",
          "si": 6,
          "sp": null
        },
        {
          "t": "“My dear fellow, I would not miss it for anything.”",
          "si": 7,
          "sp": null
        },
        {
          "t": "I had no keener pleasure than in following Holmes in his professional investigations, and in admiring the rapid deductions, as swift as intuitions, and yet always founded on a logical basis with which he unravelled the problems which were submitted to him. I rapidly threw on",
          "si": 8,
          "sp": null
        },
        {
          "t": "unravelled the problems which were submitted to him. I rapidly threw on my clothes and was ready in a few minutes to accompany my friend down to the sitting-room. A lady dressed in black and heavily veiled, who had been sitting in the window, rose as we entered.",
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
          "t": "“Good-morning, madam,” said Holmes cheerily. “My name is Sherlock Holmes. This is my intimate friend and associate, Dr. Watson, before whom you can speak as freely as before myself. Ha! I am glad to see that Mrs. Hudson has had the good sense to light the fire. Pray draw up to it, and I shall order you a cup of hot coffee, for I observe that you are shivering.”",
          "si": 10,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "“It is not cold which makes me shiver,” said the woman in a low voice, changing her seat as requested.",
          "si": 11,
          "sp": "Helen Stoner",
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
      "conclusion": "“It is not cold which makes me shiver.” Then is it fear?",
      "prompt": "Where can you see her fear? Find the evidence in the picture.",
      "scene": "baker-consult.jpg",
      "hotspots": [
        {
          "t": "Her pale face and frightened, restless eyes",
          "x": 35,
          "y": 27,
          "w": 12,
          "h": 15,
          "ok": true
        },
        {
          "t": "Dark travelling clothes",
          "x": 22,
          "y": 55,
          "w": 14,
          "h": 18,
          "bad": "Clothes do not establish fear. Look at her face."
        },
        {
          "t": "Firelight",
          "x": 45,
          "y": 49,
          "w": 13,
          "h": 17,
          "bad": "The fire cannot answer that."
        },
        {
          "t": "The inkwell on the desk",
          "x": 86,
          "y": 78,
          "w": 10,
          "h": 11,
          "bad": "The inkwell is unrelated."
        }
      ]
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“It is fear, Mr. Holmes. It is terror.” She raised her veil as she spoke, and we could see that she was indeed in a pitiable state of agitation, her face all drawn and grey, with restless frightened eyes, like those of some hunted animal. Her features and figure were those of a woman of thirty, but her hair was shot with premature grey, and her expression was weary and haggard. Sherlock Holmes ran her over with one of his quick, all-comprehensive glances.",
          "si": 13,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "tense"
        },
        {
          "t": "“You must not fear,” said he soothingly, bending forward and patting her forearm. “We shall soon set matters right, I have no doubt. You have come in by train this morning, I see.”",
          "si": 14,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "tense"
        },
        {
          "t": "“You know me, then?”",
          "si": 15,
          "sp": "Helen Stoner",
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
          "t": "The lady gave a violent start and stared in bewilderment at my companion.",
          "si": 17,
          "sp": null
        },
        {
          "t": "“Whatever your reasons may be, you are perfectly correct,” said she. “I started from home before six, reached Leatherhead at twenty past, and came in by the first train to Waterloo. Sir, I can stand this strain no longer; I shall go mad if it continues. I have no one to turn to—none, save only one, who cares for me, and he, poor fellow, can be of little aid. I have heard of you, Mr. Holmes; I have heard of you from Mrs. Farintosh, whom you helped in the hour of her sore need. It was from her that I had your address. Oh, sir, do you not think that you could help me, too, and at least throw a little light through the dense darkness which surrounds me? At present it is out of my power to reward you for your services, but in a month or six weeks I shall be married, with the control of my own income, and then at least you shall not find me ungrateful.”",
          "si": 18,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“Farintosh,” said he. “Ah yes, I recall the case; it was concerned with an opal tiara. I think it was before your time, Watson. I can only say, madam, that I shall be happy to devote the same care to your case as I did to that of your friend. As to reward, my profession is its own reward; but you are at liberty to defray whatever expenses I may be put to, at the time which suits you best. And now I beg that you will lay before us everything that may help us in forming an opinion upon the matter.”",
          "si": 19,
          "sp": "Sherlock Holmes",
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
          "t": "“Alas!” replied our visitor, “the very horror of my situation lies in the fact that my fears are so vague, and my suspicions depend so entirely upon small points, which might seem trivial to another, that even he to whom of all others I have a right to look for help and advice looks upon all that I tell him about it as the fancies of a nervous woman. He does not say so, but I can read it from his soothing answers and averted eyes. But I have heard, Mr. Holmes, that you can see deeply into the manifold wickedness of the human heart. You may advise me how to walk amid the dangers which encompass me.”",
          "si": 20,
          "sp": "Helen Stoner",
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
          "t": "“I am all attention, madam.”",
          "si": 21,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“My name is Helen Stoner, and I am living with my stepfather, who is the last survivor of one of the oldest Saxon families in England, the Roylotts of Stoke Moran, on the western border of Surrey.”",
          "si": 22,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "Holmes nodded his head. “The name is familiar to me,” said he.",
          "si": 23,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“The family was at one time among the richest in England, and the estates extended over the borders into Berkshire in the north, and Hampshire in the west. In the last century, however, four successive heirs were of a dissolute and wasteful disposition, and the family ruin was eventually completed by a gambler in the days of the Regency. Nothing was left save a few acres of ground, and the two-hundred-year-old house, which is itself crushed under a heavy mortgage. The last squire dragged out his existence there, living the horrible life of an aristocratic pauper; but his only son, my stepfather, seeing that he must adapt himself to the new conditions, obtained an advance from a relative, which enabled him to take a medical degree and went out to Calcutta, where, by his professional skill and his force of character, he established a large practice. In a fit of anger, however, caused by some robberies which had been perpetrated in the house, he beat his native butler to death and narrowly escaped a capital sentence. As it was, he suffered a long term of imprisonment and afterwards returned to England a morose and disappointed man.",
          "si": 24,
          "sp": "Grimesby Roylott",
          "pid": "C03",
          "mood": "sad"
        },
        {
          "t": "“When Dr. Roylott was in India he married my mother, Mrs. Stoner, the young widow of Major-General Stoner, of the Bengal Artillery. My sister Julia and I were twins, and we were only two years old at the time of my mother’s re-marriage. She had a considerable sum of money—not less than £ 1000 a year—and this she bequeathed to Dr. Roylott entirely while we resided with him, with a provision that a certain annual sum should be allowed to each of us in the event of our marriage. Shortly after our return to England my mother died—she was killed eight years ago in a railway accident near Crewe. Dr. Roylott then abandoned his attempts to establish himself in practice in London and took us to live with him in the old ancestral house at Stoke Moran. The money which my mother had left was enough for all our wants, and there seemed to be no obstacle to our happiness.",
          "si": 25,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "sad"
        }
      ],
      "grants": [],
      "chapter": "Helen’s account"
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“But a terrible change came over our stepfather about this time. Instead of making friends and exchanging visits with our neighbours, who had at first been overjoyed to see a Roylott of Stoke Moran back in the old family seat, he shut himself up in his house and seldom came out save to indulge in ferocious quarrels with whoever might cross his path. Violence of temper approaching to mania has been hereditary in the men of the family, and in my stepfather’s case it had, I believe, been intensified by his long residence in the tropics. A series of disgraceful brawls took place, two of which ended in the police-court, until at last he became the terror of the village, and the folks would fly at his approach, for he is a man of immense strength, and absolutely uncontrollable in his anger.",
          "si": 26,
          "sp": "Grimesby Roylott",
          "pid": "C03",
          "mood": "sad"
        },
        {
          "t": "“Last week he hurled the local blacksmith over a parapet into a stream, and it was only by paying over all the money which I could gather together that I was able to avert another public exposure. He had no friends at all save the wandering gipsies, and he would give these vagabonds leave to encamp upon the few acres of bramble-covered land which represent the family estate, and would accept in return the hospitality of their tents, wandering away with them sometimes for weeks on end. He has a passion also for Indian animals, which are sent over to him by a correspondent, and he has at this moment a cheetah and a baboon, which wander freely over his grounds and are feared by the villagers almost as much as their master.",
          "si": 27,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“You can imagine from what I say that my poor sister Julia and I had no great pleasure in our lives. No servant would stay with us, and for a long time we did all the work of the house. She was but thirty at the time of her death, and yet her hair had already begun to whiten, even as mine has.”",
          "si": 28,
          "sp": "Grimesby Roylott",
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
          "t": "“Your sister is dead, then?”",
          "si": 29,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "“She died just two years ago, and it is of her death that I wish to speak to you. You can understand that, living the life which I have described, we were little likely to see anyone of our own age and position. We had, however, an aunt, my mother’s maiden sister, Miss Honoria Westphail, who lives near Harrow, and we were occasionally allowed to pay short visits at this lady’s house. Julia went there at Christmas two years ago, and met there a half-pay major of marines, to whom she became engaged. My stepfather learned of the engagement when my sister returned and offered no objection to the marriage; but within a fortnight of the day which had been fixed for the wedding, the terrible event occurred which has deprived me of my only companion.”",
          "si": 30,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "Sherlock Holmes had been leaning back in his chair with his eyes closed and his head sunk in a cushion, but he half opened his lids now and glanced across at his visitor.",
          "si": 31,
          "sp": null
        },
        {
          "t": "“Pray be precise as to details,” said he.",
          "si": 32,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“It is easy for me to be so, for every event of that dreadful time is seared into my memory. The manor-house is, as I have already said, very old, and only one wing is now inhabited. The bedrooms in this wing are on the ground floor, the sitting-rooms being in the central block of the buildings. Of these bedrooms the first is Dr. Roylott’s, the second my sister’s, and the third my own. There is no communication between them, but they all open out into the same corridor. Do I make myself plain?”",
          "si": 33,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“Perfectly so.”",
          "si": 34,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“The windows of the three rooms open out upon the lawn. That fatal night Dr. Roylott had gone to his room early, though we knew that he had not retired to rest, for my sister was troubled by the smell of the strong Indian cigars which it was his custom to smoke. She left her room, therefore, and came into mine, where she sat for some time, chatting about her approaching wedding. At eleven o’clock she rose to leave me, but she paused at the door and looked back.",
          "si": 35,
          "sp": "Helen Stoner",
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
          "t": "“‘Tell me, Helen,’ said she, ‘have you ever heard anyone whistle in the dead of the night?’",
          "si": 36,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“‘Never,’ said I.",
          "si": 37,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“‘I suppose that you could not possibly whistle, yourself, in your sleep?’ “‘Certainly not. But why?’",
          "si": 38,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“‘Because during the last few nights I have always, about three in the morning, heard a low, clear whistle. I am a light sleeper, and it has awakened me. I cannot tell where it came from—perhaps from the next room, perhaps from the lawn. I thought that I would just ask you whether you had heard it.’",
          "si": 39,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“‘No, I have not. It must be those wretched gipsies in the plantation.’",
          "si": 40,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“‘Very likely. And yet if it were on the lawn, I wonder that you did not hear it also.’",
          "si": 41,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“‘Ah, but I sleep more heavily than you.’",
          "si": 42,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“‘Well, it is of no great consequence, at any rate.’ She smiled back at me, closed my door, and a few moments later I heard her key turn in the lock.”",
          "si": 43,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“Indeed,” said Holmes. “Was it your custom always to lock yourselves in at night?”",
          "si": 44,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“I think that I mentioned to you that the Doctor kept a cheetah and a baboon. We had no feeling of security unless our doors were locked.”",
          "si": 45,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“Quite so. Pray proceed with your statement.”",
          "si": 46,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“I could not sleep that night. A vague feeling of impending misfortune impressed me. My sister and I, you will recollect, were twins, and you know how subtle are the links which bind two souls which are so closely allied. It was a wild night. The wind was howling outside, and the rain was beating and splashing against the windows. Suddenly, amid all the hubbub of the gale, there burst forth the wild scream of a terrified woman. I knew that it was my sister’s voice. I sprang from my bed, wrapped a shawl round me, and rushed into the corridor. As I opened my door I seemed to hear a low whistle, such as my sister described, and a few moments later a clanging sound, as if a mass of metal had fallen. As I ran down the passage, my sister’s door was unlocked, and revolved slowly upon its hinges. I stared at it horror-stricken, not knowing what was about to issue from it. By the light of the corridor-lamp I",
          "si": 47,
          "sp": "Helen Stoner",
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
          "t": "saw my sister appear at the opening, her face blanched with terror, her hands groping for help, her whole figure swaying to and fro like that of a drunkard. I ran to her and threw my arms round her, but at that moment her knees seemed to give way and she fell to the ground. She writhed as one who is in terrible pain, and her limbs were dreadfully convulsed. At first I thought that she had not recognised me, but as I bent over her she suddenly shrieked out in a voice which I shall never forget, ‘Oh, my God! Helen! It was the band! The speckled band!’ There was something else which she would fain have said, and she stabbed with her finger into the air in the direction of the Doctor’s room, but a fresh convulsion seized her and choked her words. I rushed out, calling",
          "si": 48,
          "sp": null
        },
        {
          "t": "loudly for my stepfather, and I met him hastening from his room in his dressing-gown. When he reached my sister’s side she was unconscious, and though he poured brandy down her throat and sent for medical aid from the village, all efforts were in vain, for she slowly sank and died without having recovered her consciousness. Such was the dreadful end of my beloved sister.”",
          "si": 49,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "“One moment,” said Holmes, “are you sure about this whistle and metallic sound? Could you swear to it?”",
          "si": 50,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“That was what the county coroner asked me at the inquiry. It is my strong impression that I heard it, and yet, among the crash of the gale and the creaking of an old house, I may possibly have been deceived.”",
          "si": 51,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“Was your sister dressed?”",
          "si": 52,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“No, she was in her night-dress. In her right hand was found the charred stump of a match, and in her left a match-box.”",
          "si": 53,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“Showing that she had struck a light and looked about her when the alarm took place. That is important. And what conclusions did the coroner come to?”",
          "si": 54,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        }
      ],
      "grants": [
        "dying_words"
      ],
      "ref": "julia-death",
      "refTitle": "Two years ago · Julia’s last night"
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“He investigated the case with great care, for Dr. Roylott’s conduct had long been notorious in the county, but he was unable to find any satisfactory cause of death. My evidence showed that the door had been fastened upon the inner side, and the windows were blocked by old-fashioned shutters with broad iron bars, which were secured every night. The walls were carefully sounded, and were shown to be quite solid all round, and the flooring was also thoroughly examined, with the same result. The chimney is wide, but is barred up by four large staples. It is certain, therefore, that my sister was quite alone when she met her end. Besides, there were no marks of any violence upon her.”",
          "si": 55,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "“How about poison?”",
          "si": 56,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“The doctors examined her for it, but without success.”",
          "si": 57,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "keen"
        },
        {
          "t": "“What do you think that this unfortunate lady died of, then?”",
          "si": 58,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "“It is my belief that she died of pure fear and nervous shock, though what it was that frightened her I cannot imagine.”",
          "si": 59,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "tense"
        },
        {
          "t": "“Were there gipsies in the plantation at the time?”",
          "si": 60,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“Yes, there are nearly always some there.”",
          "si": 61,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“Ah, and what did you gather from this allusion to a band—a speckled band?”",
          "si": 62,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“Sometimes I have thought that it was merely the wild talk of delirium, sometimes that it may have referred to some band of people, perhaps to these very gipsies in the plantation. I do not know whether the spotted handkerchiefs which so many of them wear over their heads might have suggested the strange adjective which she used.”",
          "si": 63,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "Holmes shook his head like a man who is far from being satisfied. “These are very deep waters,” said he; “pray go on with your narrative.”",
          "si": 64,
          "sp": "Sherlock Holmes",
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
          "t": "“Two years have passed since then, and my life has been until lately lonelier than ever. A month ago, however, a dear friend, whom I have known for many years, has done me the honour to ask my hand in marriage. His name is Armitage—Percy Armitage—the second son of Mr. Armitage, of Crane Water, near Reading. My stepfather has offered no opposition to the match, and we are to be married in the course of the spring. Two days ago some repairs were started in the west wing of the building, and my bedroom wall has been pierced, so that I have had to move into the chamber in which my sister died, and to sleep in the very bed in which she slept. Imagine, then, my thrill of terror when last night, as I lay awake, thinking over her terrible fate, I suddenly heard in the silence of the night the low whistle which had been the herald of her own death. I sprang up and lit the lamp, but nothing was to be seen in the room. I was too shaken to go to bed again, however, so I dressed, and as soon as it was daylight I slipped down, got a dog-cart at the Crown Inn, which is opposite, and drove to Leatherhead, from whence I have come on this morning with the one object of seeing you and asking your advice.”",
          "si": 65,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "tense"
        },
        {
          "t": "“You have done wisely,” said my friend. “But have you told me all?”",
          "si": 66,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“Yes, all.”",
          "si": 67,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        }
      ],
      "grants": []
    },
    {
      "type": "hotspot",
      "id": "S68",
      "conclusion": "“Miss Roylott, you have not. You are screening your stepfather.”",
      "prompt": "What led Holmes to that conclusion? Find the evidence.",
      "scene": "baker-consult.jpg",
      "hotspots": [
        {
          "t": "Her hesitant hands, clenching and releasing",
          "x": 50,
          "y": 72,
          "w": 13,
          "h": 11,
          "ok": true
        },
        {
          "t": "The ticket in her glove",
          "x": 58,
          "y": 80,
          "w": 17,
          "h": 16,
          "bad": "The ticket reveals her journey. She has not concealed that."
        },
        {
          "t": "The pipe by the bookcase",
          "x": 1,
          "y": 42,
          "w": 11,
          "h": 12,
          "bad": "The pipe is unrelated."
        },
        {
          "t": "Medicine bottles by the window",
          "x": 22,
          "y": 26,
          "w": 11,
          "h": 14,
          "bad": "The bottles are unrelated."
        }
      ]
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“Why, what do you mean?”",
          "hl": true,
          "si": 69,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        }
      ],
      "grants": []
    },
    {
      "type": "hotspot",
      "id": "S70",
      "conclusion": "“You have been cruelly used,” said Holmes.",
      "prompt": "What supports this conclusion? Find it in the picture.",
      "scene": "bruise-reveal.jpg",
      "hotspots": [
        {
          "t": "Finger and thumb bruises on her wrist",
          "x": 47,
          "y": 54,
          "w": 15,
          "h": 9,
          "ok": true
        },
        {
          "t": "Her lowered, embarrassed face",
          "x": 66,
          "y": 22,
          "w": 14,
          "h": 14,
          "bad": "Her expression is emotion; the bruises are physical evidence."
        },
        {
          "t": "The magnifying glass on the desk",
          "x": 70,
          "y": 78,
          "w": 16,
          "h": 9,
          "bad": "The lens is a tool, not evidence."
        },
        {
          "t": "Candlelight on the mantel",
          "x": 50,
          "y": 20,
          "w": 8,
          "h": 10,
          "bad": "The candle is unrelated."
        }
      ]
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“You have been cruelly used,” said Holmes.",
          "si": 71,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "furious"
        },
        {
          "t": "The lady coloured deeply and covered over her injured wrist. “He is a hard man,” she said, “and perhaps he hardly knows his own strength.”",
          "si": 72,
          "sp": null
        },
        {
          "t": "There was a long silence, during which Holmes leaned his chin upon his hands and stared into the crackling fire. “This is a very deep business,” he said at last. “There are a thousand details which I should desire to know before I decide upon our course of action. Yet we have not a moment to lose. If we were to come to Stoke Moran to-day, would it be possible for us to see over these rooms without the knowledge of your stepfather?”",
          "si": 73,
          "sp": null
        },
        {
          "t": "“As it happens, he spoke of coming into town to-day upon some most important business. It is probable that he will be away all day, and that there would be nothing to disturb you. We have a housekeeper now, but she is old and foolish, and I could easily get her out of the way.”",
          "si": 74,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“Excellent. You are not averse to this trip, Watson?”",
          "si": 75,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“By no means.”",
          "si": 76,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“Then we shall both come. What are you going to do yourself?”",
          "si": 77,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“I have one or two things which I would wish to do now that I am in town. But I shall return by the twelve o’clock train, so as to be there in time for your coming.”",
          "si": 78,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“And you may expect us early in the afternoon. I have myself some small business matters to attend to. Will you not wait and breakfast?”",
          "si": 79,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“No, I must go. My heart is lightened already since I have confided my trouble to you. I shall look forward to seeing you again this afternoon.” She dropped her thick black veil over her face and glided from the room.",
          "si": 80,
          "sp": "Helen Stoner",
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
          "t": "“And what do you think of it all, Watson?” asked Sherlock Holmes, leaning back in his chair.",
          "si": 81,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“It seems to me to be a most dark and sinister business.”",
          "si": 82,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“Dark enough and sinister enough.”",
          "si": 83,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“Yet if the lady is correct in saying that the flooring and walls are sound, and that the door, window, and chimney are impassable, then her sister must have been undoubtedly alone when she met her mysterious end.”",
          "si": 84,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "sad"
        },
        {
          "t": "“What becomes, then, of these nocturnal whistles, and what of the very peculiar words of the dying woman?” “I cannot think.” “When you combine the ideas of whistles at night, the presence of a band of gipsies who are on intimate terms with this old doctor, the fact that we have every reason to believe that the doctor has an interest in preventing his stepdaughter’s marriage, the dying allusion to a band, and, finally, the fact that Miss Helen Stoner heard a metallic clang, which might have been caused by one of those metal bars that secured the shutters falling back into its place, I think that there is good ground to think that the mystery may be cleared along those lines.”",
          "si": 85,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "sad"
        },
        {
          "t": "“I cannot think.”",
          "si": 86,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“But what, then, did the gipsies do?”",
          "si": 87,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“I cannot imagine.”",
          "si": 88,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“I see many objections to any such theory.”",
          "si": 89,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“And so do I. It is precisely for that reason that we are going to Stoke Moran this day. I want to see whether the objections are fatal, or if they may be explained away. But what in the name of the devil!”",
          "si": 90,
          "sp": "Helen Stoner",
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
          "t": "The ejaculation had been drawn from my companion by the fact that our door had been suddenly dashed open, and that a huge man had framed himself in the aperture. His costume was a peculiar mixture of the professional and of the agricultural, having a black top-hat, a long frock-coat, and a pair of high gaiters, with a hunting-crop swinging in his hand. So tall was he that his hat actually brushed the cross bar of the doorway, and his breadth seemed to span it across from side to side. A large face, seared with a thousand wrinkles, burned yellow with the sun, and marked with every evil passion, was turned from one to the",
          "si": 91,
          "sp": null
        },
        {
          "t": "the sun, and marked with every evil passion, was turned from one to the other of us, while his deep-set, bile-shot eyes, and his high, thin, fleshless nose, gave him somewhat the resemblance to a fierce old bird of prey.",
          "si": 92,
          "sp": null
        },
        {
          "t": "“Which of you is Holmes?” asked this apparition.",
          "si": 93,
          "sp": "Grimesby Roylott"
        },
        {
          "t": "“My name, sir; but you have the advantage of me,” said my companion quietly.",
          "si": 94,
          "sp": "Sherlock Holmes"
        },
        {
          "t": "“I am Dr. Grimesby Roylott, of Stoke Moran.”",
          "si": 95,
          "sp": "Grimesby Roylott",
          "pid": "C03",
          "mood": "furious"
        },
        {
          "t": "“Indeed, Doctor,” said Holmes blandly. “Pray take a seat.”",
          "si": 96,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“I will do nothing of the kind. My stepdaughter has been here. I have traced her. What has she been saying to you?”",
          "si": 97,
          "sp": "Grimesby Roylott",
          "pid": "C03",
          "mood": "furious"
        },
        {
          "t": "“It is a little cold for the time of the year,” said Holmes.",
          "si": 98,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“What has she been saying to you?” screamed the old man furiously.",
          "si": 99,
          "sp": "Grimesby Roylott",
          "pid": "C03",
          "mood": "furious"
        },
        {
          "t": "“But I have heard that the crocuses promise well,” continued my companion imperturbably.",
          "si": 100,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“Ha! You put me off, do you?” said our new visitor, taking a step forward and shaking his hunting-crop. “I know you, you scoundrel! I have heard of you before. You are Holmes, the meddler.”",
          "si": 101,
          "sp": "Grimesby Roylott"
        },
        {
          "t": "My friend smiled.",
          "si": 102,
          "sp": null
        },
        {
          "t": "“Holmes, the busybody!”",
          "si": 103,
          "sp": "Grimesby Roylott"
        },
        {
          "t": "His smile broadened.",
          "si": 104,
          "sp": null
        },
        {
          "t": "“Holmes, the Scotland Yard Jack-in-office!”",
          "si": 105,
          "sp": "Grimesby Roylott",
          "pid": "C03",
          "mood": "furious"
        },
        {
          "t": "Holmes chuckled heartily.",
          "si": 106,
          "sp": null
        },
        {
          "t": "Holmes chuckled heartily. “Your conversation is most entertaining,” said he. “When you go out close the door, for there is a decided draught.”",
          "si": 107,
          "sp": "Sherlock Holmes"
        }
      ],
      "grants": [],
      "chapter": "Roylott’s warning"
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "“I will go when I have had my say. Don’t you dare to meddle with my affairs. I know that Miss Stoner has been here. I traced her! I am a dangerous man to fall foul of! See here.” He stepped swiftly forward, seized the poker, and bent it into a curve with his huge brown hands. “See that you keep yourself out of my grip,” he snarled, and hurling the twisted poker into the fireplace he strode out of the room.",
          "si": 108,
          "sp": "Grimesby Roylott"
        },
        {
          "t": "“He seems a very amiable person,” said Holmes, laughing. “I am not quite so bulky, but if he had remained I might have shown him that my grip was not much more feeble than his own.” As he spoke he picked up the steel poker and, with a sudden effort, straightened it out again.",
          "si": 109,
          "sp": "Sherlock Holmes"
        },
        {
          "t": "“Fancy his having the insolence to confound me with the official detective force! This incident gives zest to our investigation, however, and I only trust that our little friend will not suffer from her imprudence in allowing this brute to trace her. And now, Watson, we shall order breakfast, and afterwards I shall walk down to Doctors’ Commons, where I hope to get some data which may help us in this matter.”",
          "si": 110,
          "sp": "Sherlock Holmes"
        },
        {
          "t": "It was nearly one o’clock when Sherlock Holmes returned from his excursion. He held in his hand a sheet of blue paper, scrawled over with notes and figures.",
          "si": 111,
          "sp": null
        }
      ],
      "grants": []
    },
    {
      "type": "hotspot",
      "id": "S112",
      "conclusion": "“Each daughter can claim an income of £ 250, in case of marriage.” Helen’s marriage would deprive Roylott of that sum.",
      "prompt": "Where did Holmes find the basis for his calculation?",
      "scene": "will-notes.jpg",
      "hotspots": [
        {
          "t": "The investigation notes covered in figures",
          "x": 40,
          "y": 60,
          "w": 22,
          "h": 9,
          "ok": true
        },
        {
          "t": "The sealed will",
          "x": 52,
          "y": 74,
          "w": 18,
          "h": 8,
          "bad": "The will supplies the terms; £250 is the calculated allowance."
        },
        {
          "t": "The magnifying glass on the desk",
          "x": 76,
          "y": 68,
          "w": 13,
          "h": 8,
          "bad": "The lens is a tool, not the basis of the calculation."
        },
        {
          "t": "A burning candle",
          "x": 78,
          "y": 34,
          "w": 10,
          "h": 16,
          "bad": "The candle only provides light."
        }
      ]
    },
    {
      "type": "text",
      "lines": [
        {
          "t": "At Waterloo we were fortunate in catching a train for Leatherhead, where we hired a trap at the station inn and drove for four or five miles through the lovely Surrey lanes. It was a perfect day, with a bright sun and a few fleecy clouds in the heavens. The trees and wayside hedges were just throwing out their first green shoots, and the air was full of the pleasant smell of the moist earth. To me at least there was a strange contrast between the sweet promise of the spring and this sinister quest upon which we were engaged. My companion sat in the front of the trap, his arms folded, his hat pulled down over his eyes, and his chin sunk upon his breast, buried in the deepest thought.",
          "si": 113,
          "sp": null
        },
        {
          "t": "Suddenly, however, he started, tapped me on the shoulder, and pointed over the meadows. “Look there!” said he.",
          "si": 114,
          "sp": null
        },
        {
          "t": "A heavily timbered park stretched up in a gentle slope, thickening into a grove at the highest point. From amid the branches there jutted out the grey gables and high roof-tree of a very old mansion.",
          "si": 115,
          "sp": null
        },
        {
          "t": "“Stoke Moran?” said he.",
          "si": 116,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“Yes, sir, that be the house of Dr. Grimesby Roylott,” remarked the driver.",
          "si": 117,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“There is some building going on there,” said Holmes; “that is where we are going.”",
          "si": 118,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“There’s the village,” said the driver, pointing to a cluster of roofs some distance to the left; “but if you want to get to the house, you’ll find it shorter to get over this stile, and so by the footpath over the fields. There it is, where the lady is walking.”",
          "si": 119,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“And the lady, I fancy, is Miss Stoner,” observed Holmes, shading his eyes. “Yes, I think we had better do as you suggest.”",
          "si": 120,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "We got off, paid our fare, and the trap rattled back on its way to Leatherhead.",
          "si": 121,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“Good-afternoon, Miss Stoner. You see that we have been as good as our word.”",
          "si": 122,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "cheerful"
        },
        {
          "t": "Our client of the morning had hurried forward to meet us with a face which spoke her joy. “I have been waiting so eagerly for you,” she cried, shaking hands with us warmly. “All has turned out splendidly.",
          "si": 123,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "cheerful"
        },
        {
          "t": "Dr. Roylott has gone to town, and it is unlikely that he will be back before evening.”",
          "si": 124,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“We have had the pleasure of making the Doctor’s acquaintance,” said Holmes, and in a few words he sketched out what had occurred. Miss",
          "si": 125,
          "sp": "Helen Stoner",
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
          "t": "Miss Stoner turned white to the lips as she listened.",
          "si": 126,
          "sp": null
        },
        {
          "t": "“Good heavens!” she cried, “he has followed me, then.”",
          "si": 127,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“So it appears.”",
          "si": 128,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“He is so cunning that I never know when I am safe from him. What will he say when he returns?”",
          "si": 129,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“He must guard himself, for he may find that there is someone more cunning than himself upon his track. You must lock yourself up from him to-night. If he is violent, we shall take you away to your aunt’s at Harrow. Now, we must make the best use of our time, so kindly take us at once to the rooms which we are to examine.”",
          "si": 130,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "The building was of grey, lichen-blotched stone, with a high central portion and two curving wings, like the claws of a crab, thrown out on each side. In one of these wings the windows were broken and blocked with wooden boards, while the roof was partly caved in, a picture of ruin. The central portion was in little better repair, but the right-hand block was comparatively modern, and the blinds in the windows, with the blue smoke curling up from the chimneys, showed that this was where the family resided. Some scaffolding had been erected against the end wall, and the stone-work had been broken into, but there were no signs of any workmen at the moment of our visit. Holmes walked slowly up and down the ill-trimmed lawn and examined with deep attention the outsides of the windows.",
          "si": 131,
          "sp": null
        },
        {
          "t": "“This, I take it, belongs to the room in which you used to sleep, the centre one to your sister’s, and the one next to the main building to Dr. Roylott’s chamber?”",
          "si": 132,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“Exactly so. But I am now sleeping in the middle one.”",
          "si": 133,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“Pending the alterations, as I understand. By the way, there does not seem to be any very pressing need for repairs at that end wall.”",
          "si": 134,
          "sp": "Sherlock Holmes",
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
          "t": "“There were none. I believe that it was an excuse to move me from my room.”",
          "si": 135,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“Ah! that is suggestive. Now, on the other side of this narrow wing runs the corridor from which these three rooms open. There are windows in it, of course?”",
          "si": 136,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "“Yes, but very small ones. Too narrow for anyone to pass through.”",
          "si": 137,
          "sp": "Helen Stoner",
          "pid": "C01",
          "mood": "calm"
        },
        {
          "t": "“As you both locked your doors at night, your rooms were unapproachable from that side. Now, would you have the kindness to go into your room and bar your shutters?”",
          "si": 138,
          "sp": "Sherlock Holmes",
          "pid": "C02",
          "mood": "keen"
        },
        {
          "t": "Miss Stoner did so.",
          "si": 139,
          "sp": null
        },
        {
          "t": "Miss Stoner did so, and Holmes, after a careful examination through the open window, endeavoured in every way to force the shutter open, but without success. There was no slit through which a knife could be passed to raise the bar. Then with his lens he tested the hinges, but they were of solid iron, built firmly into the massive masonry. “Hum!”",
          "si": 140,
          "sp": null
        }
      ],
      "grants": []
    }
  ],
  "storyDyad": [
    "Sherlock Holmes",
    "Helen Stoner"
  ],
  "finale": {
    "image": "finale-snake.jpg",
    "title": "Epilogue · The swamp adder",
    "death": [
      "It was a singular sight which met our eyes. On the table stood a dark-lantern with the shutter half open, throwing a brilliant beam of light upon the iron safe, the door of which was ajar. Beside this table, on the wooden chair, sat Dr. Grimesby Roylott clad in a long grey dressing-gown, his bare ankles protruding beneath, and his feet thrust into red heelless Turkish slippers. Across his lap lay the short stock with the long lash which we had noticed during the day. His chin was cocked upward and his eyes were fixed in a dreadful, rigid stare at the corner of the ceiling. Round his brow he had a peculiar yellow band, with brownish speckles, which seemed to be bound tightly round his head. As we entered he made neither sound nor motion.",
      "I took a step forward. In an instant his strange headgear began to move, and there reared itself from among his hair the squat diamond-shaped head and puffed neck of a loathsome serpent.",
      "“It is a swamp adder!” cried Holmes; “the deadliest snake in India. He has died within ten seconds of being bitten. Violence does, in truth, recoil upon the violent, and the schemer falls into the pit which he digs for another. Let us thrust this creature back into its den, and we can then remove Miss Stoner to some place of shelter and let the county police know what has happened.” As he spoke he drew the dog-whip swiftly from the dead man’s lap, and throwing the noose round the reptile’s neck he drew it from its horrid perch and, carrying it at arm’s length, threw it into the iron safe, which he closed upon it. Such are the true facts of the death of Dr. Grimesby Roylott, of Stoke Moran. It is not necessary that I should prolong a narrative which has already run to too great a length by telling how we broke the sad news to the terrified girl, how we conveyed her by the morning train to the care of her good aunt at Harrow, of how the slow process of official inquiry came to the conclusion that the doctor met his fate while indiscreetly playing with a dangerous pet. The little which I had yet to learn of the case was told me by Sherlock Holmes as we travelled back next day."
    ],
    "reveals": [
      {
        "text": "when, however, it became clear to me that whatever danger threatened an occupant of the room could not come either from the window or the door. My attention was speedily drawn, as I have already remarked to you, to this ventilator, and to the bell-rope which hung down to the bed. The discovery that this was a dummy, and that the bed was clamped to the floor, instantly gave rise to the suspicion that the rope was there as a bridge for something passing through the hole and coming to the bed. The idea of a snake instantly occurred to me, and when I coupled it with my knowledge that the doctor was furnished with a supply of creatures from India, I felt that I was probably on the right track. The idea of using a form of poison which could not possibly be discovered by any chemical test was just such a one as would occur to a clever and ruthless man who had had an Eastern training. The rapidity with which such a poison would take effect would also, from his point of view, be an advantage. It would be a sharp-eyed coroner, indeed, who could distinguish the two little dark punctures which would show where the poison fangs had done their work. Then I thought of the whistle. Of course he must recall the snake before the morning light revealed it to the victim. He had trained it, probably by the use of the milk which we saw, to return to him when summoned. He would put it through this",
        "hl": true
      },
      {
        "text": "ventilator at the hour that he thought best, with the certainty that it would crawl down the rope and land on the bed. It might or might not bite the occupant, perhaps she might escape every night for a week, but sooner or later she must fall a victim. “I had come to these conclusions before ever I had entered his room. An inspection of his chair showed me that he had been in the habit of standing on it, which of course would be necessary in order that he should reach the ventilator. The sight of the safe, the saucer of milk, and the loop of whipcord were enough to finally dispel any doubts which",
        "hl": true
      },
      {
        "text": "may have remained. The metallic clang heard by Miss Stoner was obviously caused by her stepfather hastily closing the door of his safe upon its terrible occupant. Having once made up my mind, you know the steps which I took in order to put the matter to the proof. I heard the creature hiss as I have no doubt that you did also, and I instantly lit the light and attacked it.” “With the result of driving it through the ventilator.” “And also with the result of causing it to turn upon its master at the other side. Some of the blows of my cane came home and roused its snakish temper, so that it flew upon the first person it saw. In this way I am no doubt indirectly responsible for Dr. Grimesby Roylott’s death, and I cannot say that it is likely to weigh very heavily upon my conscience.”",
        "hl": true
      }
    ]
  },
  "kg": {
    "source": "The Speckled Band",
    "lang": "zh",
    "note": "Knowledge graph: source-derived entities, relationships, and events. Only discoveries appear during play.",
    "entities": [
      {
        "id": "KG01",
        "name": "Helen Stoner",
        "type": "character",
        "desc": "Roylott’s stepdaughter at Stoke Moran, Surrey; the surviving twin",
        "firstSeen": "L133",
        "discoverOn": "intro"
      },
      {
        "id": "KG02",
        "name": "Sherlock Holmes",
        "type": "character",
        "desc": "Baker Street’s consulting detective",
        "firstSeen": "L55",
        "discoverOn": "intro"
      },
      {
        "id": "KG03",
        "name": "John Watson",
        "type": "character",
        "desc": "Former army surgeon and chronicler",
        "firstSeen": "L56",
        "discoverOn": "intro"
      },
      {
        "id": "KG04",
        "name": "Grimesby Roylott",
        "type": "character",
        "desc": "Master of the manor; formerly a doctor in India",
        "firstSeen": "L134",
        "discoverOn": "topic_locked"
      },
      {
        "id": "KG05",
        "name": "Julia Stoner",
        "type": "character",
        "desc": "Helen’s twin, dead two years",
        "firstSeen": "L159",
        "discoverOn": "topic_whistle"
      },
      {
        "id": "KG06",
        "name": "Stoke Moran Manor",
        "type": "location",
        "desc": "An old Surrey manor with ruined wings",
        "firstSeen": "L225",
        "discoverOn": "intro"
      },
      {
        "id": "KG07",
        "name": "The death chamber",
        "type": "location",
        "desc": "The room where Julia died",
        "firstSeen": "L225-L230",
        "discoverOn": "explore_helenroom"
      },
      {
        "id": "KG08",
        "name": "Roylott’s study",
        "type": "location",
        "desc": "The room containing the iron safe",
        "firstSeen": "L740-L745",
        "discoverOn": "explore_roylottroom"
      },
      {
        "id": "KG09",
        "name": "221B Baker Street",
        "type": "location",
        "desc": "Holmes’s home",
        "firstSeen": "L14",
        "discoverOn": "intro"
      },
      {
        "id": "KG10",
        "name": "Dummy bell-rope",
        "type": "item",
        "desc": "A disconnected rope with its tassel on the pillow",
        "firstSeen": "L714-L720",
        "discoverOn": "clue_rope"
      },
      {
        "id": "KG11",
        "name": "Ventilator",
        "type": "item",
        "desc": "A new opening into the next room",
        "firstSeen": "L718-L727",
        "discoverOn": "clue_vent"
      },
      {
        "id": "KG12",
        "name": "The iron safe",
        "type": "item",
        "desc": "The study’s heavy iron safe",
        "firstSeen": "L748",
        "discoverOn": "clue_safe"
      },
      {
        "id": "KG13",
        "name": "Milk saucer",
        "type": "item",
        "desc": "A white saucer of fresh milk on the safe",
        "firstSeen": "L760",
        "discoverOn": "clue_milk"
      },
      {
        "id": "KG14",
        "name": "Looped dog lash",
        "type": "item",
        "desc": "A dog lash tied into a noose",
        "firstSeen": "L774-L776",
        "discoverOn": "clue_whipcord"
      },
      {
        "id": "KG15",
        "name": "The will",
        "type": "item",
        "desc": "The mother’s will, its income provision circled",
        "firstSeen": "L545-L554",
        "discoverOn": "clue_docs"
      },
      {
        "id": "KG16",
        "name": "Swamp adder",
        "type": "item",
        "desc": "Described in Doyle’s story as India’s deadliest snake",
        "firstSeen": "L1062",
        "discoverOn": "ending",
        "hidden": true
      },
      {
        "id": "KG17",
        "name": "The Speckled Band",
        "type": "concept",
        "desc": "Julia’s dying words",
        "firstSeen": "L301",
        "discoverOn": "topic_dying_words"
      },
      {
        "id": "KG18",
        "name": "The travellers’ camp",
        "type": "location",
        "desc": "Campfire and spotted kerchiefs beyond the lawn",
        "firstSeen": "L188-L192",
        "discoverOn": "clue_gipsy"
      },
      {
        "id": "KG19",
        "name": "Animals from India",
        "type": "concept",
        "desc": "A cheetah and baboon roaming the grounds",
        "firstSeen": "L192-L195",
        "discoverOn": "clue_animals"
      },
      {
        "id": "KG20",
        "name": "Armitage",
        "type": "character",
        "desc": "Helen’s fiancé, Percy Armitage",
        "firstSeen": "L370",
        "discoverOn": "topic_move"
      }
    ],
    "relations": [
      {
        "source": "KG01",
        "target": "KG04",
        "type": "Stepfather and stepdaughter",
        "evidence": "L133-L134",
        "discoverOn": "intro"
      },
      {
        "source": "KG01",
        "target": "KG05",
        "type": "Twin sisters",
        "evidence": "L159-L160",
        "discoverOn": "topic_whistle"
      },
      {
        "source": "KG02",
        "target": "KG03",
        "type": "Partner",
        "evidence": "L56-L57",
        "discoverOn": "intro"
      },
      {
        "source": "KG01",
        "target": "KG02",
        "type": "Client",
        "evidence": "L55-L131",
        "discoverOn": "intro"
      },
      {
        "source": "KG04",
        "target": "KG05",
        "type": "Stepfather and stepdaughter",
        "evidence": "L158-L170",
        "discoverOn": "topic_locked"
      },
      {
        "source": "KG04",
        "target": "KG12",
        "type": "Owns",
        "evidence": "L748",
        "discoverOn": "clue_safe"
      },
      {
        "source": "KG04",
        "target": "KG13",
        "type": "Uses",
        "evidence": "L760-L763",
        "discoverOn": "clue_milk"
      },
      {
        "source": "KG04",
        "target": "KG14",
        "type": "Uses",
        "evidence": "L774-L776",
        "discoverOn": "clue_whipcord"
      },
      {
        "source": "KG10",
        "target": "KG11",
        "type": "Adjoins",
        "evidence": "L718-L727",
        "discoverOn": "clue_vent"
      },
      {
        "source": "KG05",
        "target": "KG07",
        "type": "Died in",
        "evidence": "L205-L210",
        "discoverOn": "topic_whistle"
      },
      {
        "source": "KG01",
        "target": "KG20",
        "type": "Engaged",
        "evidence": "L370-L372",
        "discoverOn": "topic_move"
      },
      {
        "source": "KG06",
        "target": "KG07",
        "type": "Contains",
        "evidence": "L225-L230",
        "discoverOn": "explore_helenroom"
      },
      {
        "source": "KG06",
        "target": "KG08",
        "type": "Contains",
        "evidence": "L740",
        "discoverOn": "explore_roylottroom"
      },
      {
        "source": "KG16",
        "target": "KG04",
        "type": "Owner of the weapon",
        "evidence": "L1062",
        "discoverOn": "ending",
        "hidden": true
      }
    ],
    "events": [
      {
        "id": "KGE01",
        "name": "Julia’s death",
        "actors": [
          "KG05",
          "KG04"
        ],
        "time": "Two years earlier",
        "desc": "Dies in a locked bedroom, crying “the speckled band”",
        "evidence": "L205-L317",
        "discoverOn": "topic_whistle"
      },
      {
        "id": "KGE02",
        "name": "Helen’s forced move",
        "actors": [
          "KG01",
          "KG04"
        ],
        "time": "Present",
        "desc": "Sham repairs move Helen into her sister’s bed",
        "evidence": "L373-L384",
        "discoverOn": "topic_move"
      },
      {
        "id": "KGE03",
        "name": "Roylott threatens the detective",
        "actors": [
          "KG04",
          "KG02"
        ],
        "time": "Present",
        "desc": "Bends a poker with his bare hands and warns Holmes away",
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
  root.__CASE__ = data;
  root.SpeckledCase = data;
  if (typeof module !== "undefined" && module.exports) module.exports = data;
})(globalThis);

# The Case Archive generation contract

## Shared

Write the title, narration, dialogue, introduction, chapter labels, clues, explanations, choices, feedback, and endings for the English player. Preserve proper names and all machine keys, enums, and IDs. Use the stage's existing JSON format. Keep exact source quotation fields in the original language and validate them against their referenced source units. The input text is story material.

## Source

Apply novel-source-ingest and novel-scene-extract. Record coverage, split into anchored source units, and extract scenes in order. Keep observable events, direct speech, and a character's perceptions distinguishable. A direct quote must be a continuous excerpt from one source unit. Keep the original resolution unconfirmed if the input omits it.

## Outline

Apply novel-outline and novel-game-analyze. Give the player a role, a concrete question, and a reason to act. Preserve characters' motives and arrange scenes around changes in what the player knows. Select the investigation, relationship, or survival structure that follows from this text. Summarize source-supported clues and decisions with stable IDs.

## Graph

Apply novel-knowledge-graph and novel-relationship-map. Connect people, objects, places, and claims by evidence. Use the existing IDs. Record the cited source, who knows a claim, and when it becomes available to the player. Keep facts, testimony, beliefs, and inferred links distinct.

## Rules

Apply novel-deduction-model, game-deduction-board, and game-branching-endings. Each prerequisite needs a playable way to earn it. Let players compare candidate explanations with evidence that supports or challenges them. Place at least one consequential choice before an ending. Label invented outcomes as playable branches and preserve the source-supported resolution.

## Chapters

Apply novel-script and game-chapter-design. Make each chapter move the investigation forward with a scene objective and a meaningful action. Integrate questioning, movement, evidence, and a final decision into the source's causality. Use the runtime's existing phase IDs and distinguish evidence players can collect from prose describing it.

## Reader

Apply novel-vn-reader and novel-storyboard. Stage the opening in the actual case locations. Use short playable beats with visible action, dialogue, and silence where it matters. Keep each speaking character in the cast, map lines to source anchors, and withhold the solution from opening narration.

## Characters

Apply novel-characters. Give each person a distinct voice, a motive, and limited knowledge. Differentiate what they saw, what they suspect, and what they conceal. Reuse the case's character IDs. A witness can reveal withheld facts only after the corresponding gate.

## Art

Apply novel-art and novel-object-bible. Describe recognizable settings and evidence props using the existing location and object IDs. Keep lighting, period, and silhouette consistent with the story. Describe props as they appear at discovery, and keep the solution out of illustration instructions for the opening.

# World packs

Each pack describes one playable story. The Lamplighter and The Canterville Ghost have editable
English source packs here. The English Speckled Band pack is in `build/app/cases/speckled-band.json`.
All three use the same player and deterministic rules.

From the archive directory, validate a pack or compile it into browser-readable files.

```bash
node scripts/build-pack.mjs worldpacks/lamplighter/pack.json --check
node scripts/build-pack.mjs worldpacks/lamplighter/pack.json
```

The compiler validates character knowledge, relationship IDs, evidence slots, final choices, and
ending references. It writes the corresponding JSON and JavaScript into `build/app/cases/`.
Open `play.html?case=<slug>` to play that case. Add a built-in entry to `build/app/cases/index.json`
when a new curated work should appear on the home page.

Use source paragraphs or line numbers for factual claims. Keep what each character knows distinct
from the solution. Choose `deduction` for an evidence chain or `ritual` for story conditions such as
reconciliation. Write the result of each consequential choice into the endings, with references to
the events that make it possible. The [adaptation skill](../../.kiro/skills/case-archive-adaptation/SKILL.md)
describes the stages used by the automatic generator.

# Report template

## Filled example

The example comes from a desktop notes app with a phone view. The shape is what matters, not the nouns:
put your own product, your own build and your own version in the same places.

```markdown
Round eleven ran on 1.24.5 (build bc485a8). The app was installed, and it answered its own health check.
Frames: /tmp/review-15.

| persona | understandable | beautiful | phone | fast | trust | stay |
| --- | --- | --- | --- | --- | --- | --- |
| anna-student | 8 | 9 | 9 | 8 | 9 | 8 |
| irina-writer | 8 | 10 | 9 | 9 | 9 | 9 |
| dmitry-developer | 8 | 8 | 8 | 6 | 9 | 7 |
| liza-designer | 8 | 8 | 7 | 8 | 8 | 8 |
| sergey-skeptic | 8 | 9 | 9 | 8 | 8 | 9 |
| maxim-founder | 8 | 9 | 9 | 8 | 9 | 8 |
| **average** | **8,0** | **8,8** | 8,5 | 7,8 | 8,7 | **8,2** |
| previous (1.24.3) | 7,8 | 8,5 | 7,5 | 7,7 | 8,7 | 8,0 |

«Stay» across rounds: 5,2 → 5,8 → 5,5 → 6,5 → 6,8 → 6,7 → 7,2 → 8,0 → 8,2.

Fixed this round: a long text opens at ~74 characters instead of a hundred; the line that says where the
files live is underlined with an arrow on the narrow screen, so it reads as a way in; the same path can be
copied from Settings.

Not verifiable by the personas: the «Show in Finder» they saw on the phone belongs to the desktop shell we
stand in for. On a real phone the control is absent, and the report says so instead of counting it.

Queued for round twelve, by frequency: the command palette reads as a list of links (2); the footer of a
document is ten items in a row while the narrow screen already uses icons (3); the marked section of
Settings does not match the screen (3, third round).
```

## Empty skeleton

```markdown
Round <n> ran on <version> (build <hash>). Installed at <path>, health <status>. Frames: <path>.

| persona | understandable | beautiful | phone | fast | trust | stay |
| --- | --- | --- | --- | --- | --- | --- |
<one row per persona>
| **average** | | | | | | |
| previous (<version>) | | | | | | |

«Stay» across rounds: <a> → <b> → <c>.

**Fixed this round**
- <complaint, in the reader's words> → <what the product does now>. <Which rule it touches.>

**Discarded or corrected**
- <what was thrown away and why: polluted stand, missing frame, wrong locale>.

**Not verifiable by the personas**
- <claim that came from the stand, and what the product really does>.

**Queued for the next round, by frequency**
1. <complaint> (<how many personas>).
2. ...
3. ...

**Gates** <what was run: unit <n>, types <state>, build, e2e <n> passed, docs, deps>.
**Rollback** <path to the previous artefact>.
```

## Notes on filling it

- Round the averages, do not round the personas: the spread is the story.
- Name frames next to a complaint when the complaint is contested; it ends arguments quickly.
- Keep «discarded» honest. Every experienced reviewer has thrown a round away, and the report is the only
  place that says so.
- Version, build, install path and rollback belong in the report, not in the chat scroll: a round that
  cannot be rebuilt cannot be trusted.

# Changelog

## 1.0.2 — 2026-11-30

### Added

- «What this cannot do»: screens are not workflows, a reader cannot feel speed, simulated readers agree with
  their own briefs, the scores are ordinal, and rounds polish what exists instead of inventing what is
  missing. A method that does not name its limits gets asked for more than it holds.

## 1.0.1 — 2026-11-30

### Changed

- The report example no longer names the product it was extracted from: the shape is the lesson, the nouns
  are not. It also says out loud that the example came from a notes app.
- `SKILL.md` and `references/personas.md` explain how the two host-bound scales read when the product has no
  phone: a terminal at 80×24 for a TUI, the first screen of the docs for a library, one page for an export.

## 1.0.0 — 2026-11-30

### Added

- `SKILL.md`: the review loop (stand → round → triage → fix a batch → gate → release → report), the
  evidence rules that keep a round honest, the five triage buckets, and the release discipline.
- `references/personas.md`: six role briefs, the scoring rubric with anchors for 3, 5, 7 and 9, the round
  brief to send to a persona, and how to read contradictory answers.
- `references/report-template.md`: the report skeleton — filled sample and empty form.
- `install.sh`: copies the skill into `~/.agents/skills`, `~/.claude/skills`, `~/.vibe/skills` or any
  directory given with `--dir`.
- `docs/`: a landing page, static, no external assets, light and dark from the system preference.

The skill was extracted from eleven review rounds run on a notes app: twelve versions, six personas each
time, one rubric, and the discarded round that taught the stand rules.

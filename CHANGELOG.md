# Changelog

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

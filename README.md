# Product Review Rounds

A skill for agents that turns simulated-user reviews into shipped fixes.

Most design reviews end in a document: six opinions, a slide, nothing changed. This skill is the loop
that ends in a release — personas judge the same screens twice, the numbers move, and each round fixes
the complaints most people made.

```
stand → round → triage → fix a batch → gate → release → report → round again
```

## What it is

A `SKILL.md` in the [Agent Skills](https://docs.claude.com/en/docs/claude-code/skills) format, with two
reference files:

| File | What is in it |
| --- | --- |
| `SKILL.md` | the loop, the evidence rules, the triage table, the release and report discipline |
| `references/personas.md` | six role briefs, the scoring rubric with anchors, the round brief |
| `references/report-template.md` | the report skeleton, filled and empty |

The skill is product-agnostic: web app, desktop app, mobile app, a CLI with a TUI. The roles, the rubric
and the report are the same everywhere; only the stand changes.

## Install

The skill is a directory. Put it where your agent looks for skills.

```bash
git clone https://github.com/aa-blinov/product-review-rounds.git
cd product-review-rounds
./install.sh              # ~/.agents/skills  (Vibe, and anything that reads Agent Skills)
./install.sh --claude     # ~/.claude/skills  (Claude Code)
./install.sh --vibe       # ~/.vibe/skills    (Vibe, project-first discovery)
./install.sh --dir ~/skills   # anywhere else
```

Or by hand — the files are plain Markdown:

```bash
cp -R . ~/.agents/skills/product-review-rounds
```

## The six scales

Every round scores the same six things, 0–10, so a round ten is comparable with a round one:

| Scale | What it asks |
| --- | --- |
| understandable | could I start without guessing |
| beautiful | would I screenshot it |
| phone | does it work at 390px |
| fast | did I wait and lose the thread |
| trust | would I keep my work here |
| stay | would I miss it if it were gone |

`stay` is the headline: it is the only scale that mixes everything a person actually weighs.

## The evidence rules

The rules that keep a round honest, in short:

- screenshots of every screen a complaint could be about, on a stand with believable data;
- one locale, one theme, one set of window sizes, every round;
- stub the platform, never the data;
- six independent readers, the same rubric, no code changes;
- a verdict with no evidence is a mood;
- triage by frequency, then by evidence — and call a stand artifact a stand artifact;
- two to four fixes per round, each traceable to a complaint;
- report the gates that ran, the build that was installed, and the rounds you threw away.

The full text is in [`SKILL.md`](SKILL.md).

## What it cannot do

A persona reads screens, not workflows; it cannot feel speed, and six briefs are six points of view rather
than a sample of users. The scores are ordinal: compare rounds of one series, never two products. The skill
says all of this in its own section, so the first report does not promise more than the method holds.

## Repository layout

```
SKILL.md                       the skill
references/personas.md         roles, rubric, round brief
references/report-template.md  the report skeleton
docs/                          the landing page (GitHub Pages)
install.sh                     copies the skill into an agent's skills directory
scripts/validate.mjs           checks the skill before it ships (CI runs it)
```

The landing page is https://aa-blinov.github.io/product-review-rounds/

## Licence

MIT. Use it in any product, any agent, commercial or not.

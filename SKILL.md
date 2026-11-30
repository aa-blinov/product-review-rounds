---
name: product-review-rounds
description: |
  Run repeated simulated-user review rounds that turn opinions into shipped fixes: stand up an honest
  stand, get six independent persona verdicts on one scoring rubric, triage by frequency, fix a small
  batch, gate it, release it, and report score deltas against the previous round. Load when the user asks
  for «another round», persona or simulated-user feedback, a UX review of a running product, a
  before/after quality report, or wants to keep improving a product in iterations instead of one big audit.
license: MIT
metadata:
  version: "1.0.2"
  display-name: Product Review Rounds
  short-description: Persona review loops that end in shipped fixes
---

# Product Review Rounds

A review that ends in a document changes nothing. A review round ends in a release: personas judge the
same screens twice, the numbers move, and each round fixes the complaints most people made.

Use this skill for any product with a screen a person can open — web app, desktop app, mobile app, CLI
with a TUI. The roles, the rubric and the report are the same everywhere; only the stand changes.

## The loop

```
0. Stand  →  1. Round  →  2. Triage  →  3. Fix a batch  →  4. Gate  →  5. Release  →  6. Report  →  1.
```

One loop is one round. A round without a release is a survey; a release without a round is a guess.

### 0. Stand — the evidence must be the product

The personas can only judge what is in front of them, so the stand decides the round.

- **Real data shape, realistic content.** Notes, orders, tickets — a dozen believable items written in
  the product's own language. Empty stands get judged as broken; seeded junk gets judged as junk.
- **Screenshot every screen a complaint could be about, including deep sections.** A fix nobody can see
  is scored as missing. If a section is behind a scroll or a tab, shoot it as its own frame.
- **One locale, one theme, one window size set** — the ones a new person gets by default. Phone frames
  at a real phone width (390px), desktop at 1440px, plus a tablet width if the layout has one.
- **Stub only the platform, never the data.** When the product is a desktop app and the harness is a
  browser, stand in for the shell's doors (reveal a file, print, menus) so shell-only UI appears. Do not
  stub stores, records or permissions: the round would then judge your stubs.
- **Shoot on a clean stand, in its own run.** Test runs pollute a stand: hundreds of generated records,
  half-finished states, a theme the last test set. If the screenshot job shares a backend with the test
  suite, run it alone.
- **Keep the frames.** `round-01/`, `round-02/`… so a later round can be compared and a claim checked.

### When the product has no phone

The rubric keeps its six names, because the history is only worth something if the question never moves.
The two host-bound scales are then read as the narrowest place the product is used:

| Product | `phone` means | `beautiful` means |
| --- | --- | --- |
| CLI or TUI | a terminal at 80×24, and at 120×40 | the output reads like a tool a person trusts |
| Library or API | the docs' first screen and the text of an error | the code needed to get started |
| Export or print | one A4 or Letter page | the page holds up next to the app |

If a scale truly does not apply — a headless service has no phone — score it anyway and say in the verdict
what you scored instead. Dropping a scale breaks the comparison for every later round.

### 1. Round — six readers, one rubric, no code

Spawn the personas as independent agents, one per role, each reading the frames itself. Reuse the same
agents across rounds so they remember their last verdict and can say what changed; their memory is the
cheapest form of a longitudinal study.

- **Same rubric every round.** Six scales, 0–10: *understandable, beautiful, phone, fast, trust, stay*.
  (What each means, and the six role briefs, are in `references/personas.md`.) Numbers are only
  comparable if the question never moves.
- **Demand evidence per claim**: a frame name, a control, a screen. A verdict with no evidence is a mood.
- **Forbid work.** The persona reads and scores. It does not edit code, run tests or open the product:
  it judges what the person would see.
- **Ask for three complaints, not ten.** Ranked by the persona's own pain, each one sentence. Six readers
  × three complaints is already more than a round can fix.
- **Ask what improved and what got worse** against their previous round. Regressions are the expensive
  part and personas notice them only when asked.
- **Tell them the product's stand is not the product.** Seeded records, temp paths, English names in a
  Russian stand: say it in the brief and again when a verdict is clearly about the stand.

### 2. Triage — frequency, then evidence

Sort every complaint into exactly one bucket:

| Bucket | Test | Action |
| --- | --- | --- |
| Real defect | Names a control or a screen; reproduced in the frames | Fix now if ≥3 personas or a repeat between rounds |
| Evidence failure | «I can't see it», «it isn't there» | Re-shoot or re-explain; never argue the build |
| Stand artifact | Seeded content, temp path, harness stub | Say so in the report; do not code around it |
| Taste | One persona's ideal, conflicting with another's | Record; do not act in this round |
| Product rule | Would break a written rule of the product | Do not act without the owner's decision |

Two failure modes cost rounds:

- **Fixing everything.** Twenty small changes land as a new product nobody reviewed. Two to four items
  per round, each traceable to a complaint and to a rule it does not break.
- **Arguing with the reader.** If three people could not find a line, the line is invisible; the answer
  is placement or affordance, not an explanation in the report.

### 3. Fix a batch

Pick the highest-frequency items that a single round can carry. For each: the complaint, the decision,
and the rule it touches. When a fix contradicts a written rule, either the fix waits for the owner or the
rule is amended in the same change — never silently.

### 4. Gate — one command per promise

Every change runs the product's real gates before the round report, not after: unit, type/lint, build,
integration, end-to-end, docs freshness, dependency check. Re-shoot the frames on the gated build. A
round is reported on a build whose gates are green, and the report says what was actually run.

### 5. Release

Version bump, changelog written as *what was wrong → what it is now*, and the artefact, built and
installed. Publishing, deploying and installing touch shared systems: ask before each, do not carry one
approval to the next target.

### 6. Report

One screen, numbers first, in the product's language:

```
| persona | understandable | beautiful | phone | fast | trust | stay |
| ...     | ...            | ...       | ...   | ...  | ...   | ...  |
| average | 8,0            | 8,8       | 8,5   | 7,8  | 8,7   | 8,2  |
| previous| 7,8            | 8,5       | 7,5   | 7,7  | 8,7   | 8,0  |
```

Plus: the history line of the headline metric (5,2 → 5,8 → … → 8,2), what was fixed and why, what the
personas could not verify and why, and the three complaints already queued for the next round. If a set
of frames was thrown away, say so and why — an honest discard is worth more than a tidy table.

`references/report-template.md` is the full skeleton.

## Rules that keep rounds honest

- **Scores belong to the product, not to the round.** Same frames, same rubric, same locale and theme.
  Changing any of them mid-series resets the history.
- **The reviewer is not the judge of its own work.** A fix is verified by the next round, not by the
  reasoning behind it.
- **Regressions get their own line** in the report, even when the average rises.
- **Ask the readers, not your taste, what a new person needs.** Five of six saying «I would not have
  tapped it» outranks one saying «it looks clean».
- **Never report a round you cannot rebuild**: frames, build hash and installed version all in the report.
- **Stop at the small batch.** A product that moves a little every round is reviewed every round; a
  product that moves a lot between rounds is reviewed once and abandoned.

## What this cannot do

Say this out loud in the first report, so nobody reads more into the numbers than they hold:

- **A persona reads screens, not workflows.** Six frames catch wording, weight and placement; they miss the
  third step of a task, the state after an error, the thing that takes four clicks. Pair rounds with a real
  task test when the product has flows that matter.
- **A persona cannot feel speed.** «Fast» is a judgement about waiting that shows in a frame only as a
  spinner. Measure timings separately and paste them into the report.
- **Simulated readers agree with their own briefs.** Six briefs give six points of view, not a sample of
  users: frequency across them orders priorities, it does not measure demand.
- **The scores are ordinal.** 8 against 8,2 is noise; 6,7 → 8,0 over three rounds is a signal. Compare
  rounds of the same series, never two products.
- **It cannot find what no brief asks about.** A missing feature nobody expected stays missing until a
  person asks for it. Rounds polish what exists; they do not invent the product.

## Support files

- `references/personas.md` — the six role briefs, the rubric with anchors, and the round brief to send.
- `references/report-template.md` — the report skeleton, filled and empty.

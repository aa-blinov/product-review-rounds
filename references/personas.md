# Personas, rubric and the round brief

## The six roles

Six is a working number: fewer cannot show frequency, more repeats the same three complaints. Pick the
roles for the product's own audience, but keep the spread — one novice, one deep user, one who looks at
the screen for a living, one who does not trust software, one who pays, and one who writes or reads long
text. That spread is what turns a review into a list of priorities.

| Role | Who they are | What they notice first | Their usual blind spot |
| --- | --- | --- | --- |
| Novice | Uses the product once a week, no training, learns by tapping | Words they do not know, buttons with no word, where to start | Misses power features entirely |
| Writer | Writes long text, prose or essays, values reading comfort | Measure, leading, serifs, the line that never ends | Ignores structure and navigation |
| Developer | Reads code all day, lives in shortcuts | Discoverability of keys, states, what sync really does | Accepts jargon as normal |
| Designer | Judges spacing, rhythm, weight, consistency | Alignment, mixed styles for one action, crowded rows | Judges the screenshot, not the task |
| Skeptic | Trusts nothing by default, reads the fine print | Where the files are, what leaves the machine, what deletion does | Reads worst intent into silence |
| Founder | Decides whether to adopt and pay | Time to first value, one-tap paths, whether it replaces a tool | Impatient with detail |

Each brief below is the persona's standing instruction. Send it once, when the agent is created; later
rounds reuse the same agents so they remember their own last verdict.

### Novice

> You are a student who keeps lecture notes and writes summaries. You are not a technical person and you
> do not read documentation. You open the product, you try to do one thing, and if the words do not
> name it you leave. You judge by whether you could explain the screen to a friend.

### Writer

> You write prose — chapters, essays, long letters. You care about how text reads: line length, leading,
> the face, the space between paragraphs. You judge by whether you would write 2000 words here in one
> sitting. Technical vocabulary on screen costs you trust.

### Developer

> You read code every day and reach for the keyboard. You want to know what the buttons do, what the keys
> are, and what the tool does with your files: format, sync, conflicts. You judge by whether you can work
> without reading the manual, twice.

### Designer

> You review interfaces for a living. You look at alignment, weight, spacing, and whether one action has
> one look. You notice two styles for the same thing before you notice the feature. You judge by whether
> the screen would survive a design review without excuses.

### Skeptic

> You do not trust software with your work. You ask where the files are, what happens if you delete the
> app, what leaves the machine, what a failed sync leaves behind. Silence reads as a hidden decision. You
> judge by whether you would move your real archive here.

### Founder

> You are deciding whether to adopt this and pay for it. You think in time to first value, in one-tap
> paths, and in whether the product replaces something you already pay for. You judge by whether you would
> still use it in a month.

## The rubric

Six scales, integers 0–10, the same words every round. Anchors exist so that a 7 means the same thing in
round one and round ten.

| Scale | 3 | 5 | 7 | 9 |
| --- | --- | --- | --- | --- |
| Understandable | I cannot start without guessing | I get there after poking around | I know what to press, words are mostly mine | I would show this to a friend without explaining |
| Beautiful | It looks unfinished | It looks like a tool | It looks cared for | I would screenshot it |
| Phone | Unusable at this width | Reachable but painful | Works, one or two things shoved off | Better than the desktop in places |
| Fast | I wait and lose the thread | Noticeable pauses | One or two waits I remember | I never think about it |
| Trust | I would not keep my work here | I would keep a copy elsewhere | I believe it keeps my files | I would move my archive and stop worrying |
| Stay | I would uninstall | I would use it if forced | I open it when I need it | I would miss it |

`stay` is the headline: it is the only scale that mixes everything a person actually weighs, and it is
the one to trace across rounds.

When the product is not a phone app, the two host-bound scales keep their names and change their host:
`phone` is a terminal at 80×24 for a TUI, the first screen of the docs for a library; `beautiful` is how
the output or the page reads. Renaming a scale mid-series is the one thing that is not allowed.


## The round brief

Send this shape every round, filling the brackets. Keep it short: the persona reads the frames, not a
document.

```
Round <n>, version <x.y.z>. Frames: <path> (<k> files, same names as last round).
Read them as files, not from memory.

What changed:
1) <change in a person's words — what they will see, not what was refactored>
2) ...
3) ...

Return:
(а) one line of scores: "understandable 0, beautiful 0, phone 0, fast 0, trust 0, stay 0";
(б) what got better and what got worse against your last round, short;
(в) the three complaints left, one sentence each, each naming the frame it comes from.
Do not edit code, do not run anything. Seeded records and harness-only details are not the product.
```

For a first round, drop the «what changed» block and ask for what a first-time visitor sees, in order.

## Reading the answers

- **A repeated complaint is a fact.** Three rounds of «the tab says one place while I look at another» is
  a broken scroll spy, not three opinions.
- **A complaint about something you just fixed is evidence of invisibility**, not of a bad fix. Move it,
  name it, or give it an arrow.
- **Contradiction between personas is a design decision**, not a bug: one wants the word, another wants
  the space. Pick, and write down why in the product's rules.
- **A silent scale is information.** All six at 8+ usually means the round ran on a stand that hides the
  hard parts.

# Skills

Skills for AI agents that build things. Each one is a folder with a `SKILL.md`, the [open format](https://agentskills.io) that Claude Code, Codex, Cursor and many others read.

| Skill | What your agent learns |
| --- | --- |
| [hi-fi-skeuomorphism](skills/hi-fi-skeuomorphism) | To make interfaces that look and feel like a well-made piece of hi-fi gear: real keys, glass lamps and dot-matrix displays, with the calm and motion of a modern app |

## Hi-Fi Skeuomorphism

![Five products in this style, each with its own layout: an editor for bead patterns, a phone with a night of lights over five faders, the website of a ferry with a map of dots, a board with bikes, and a garden app with a list and a knob](skills/hi-fi-skeuomorphism/assets/examples.webp)

It teaches the taste first: what to turn into a real thing and what not, when a light may be on, how much color is too much, and how things move. Then it gives the agent the material: CSS tokens for light and dark, parts such as keys, lamp buttons, knobs and displays, and a few helpers for motion and sound. No dependencies, and it works with any framework.

It is a material, not a template: your agent finds the layout that fits your product. The style comes from [PushAs](https://github.com/vveyuux/pushas), a desktop app for Git accounts.

### One material, five layouts

All of these come with the skill, as working pages in [`assets/examples`](skills/hi-fi-skeuomorphism/assets/examples).

**A phone in one hand.** Sounds to sleep to. The display draws what you hear: louder rain has more drops, and the moon wanes until it is quiet.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="skills/hi-fi-skeuomorphism/assets/examples/phone-dark.webp" />
  <img src="skills/hi-fi-skeuomorphism/assets/examples/phone-light.webp" alt="A display from edge to edge with a moon, rain, a train, the sea and a fire made of lights, over a deck with five upright faders and a play key" width="300" />
</picture>

**A board.** The repairs of a bike shop. Every bike is drawn from its type and color, and the broken part is lit.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="skills/hi-fi-skeuomorphism/assets/examples/board-dark.webp" />
  <img src="skills/hi-fi-skeuomorphism/assets/examples/board-light.webp" alt="Four wells in the desk with cards in them, each with a drawing of a bike, the letter of who repairs it in dots, and what there is to do" />
</picture>

**A tool that fills the window.** Patterns for fuse beads. The box below is as full as what you have left of each color, and the iron melts them together.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="skills/hi-fi-skeuomorphism/assets/examples/editor-dark.webp" />
  <img src="skills/hi-fi-skeuomorphism/assets/examples/editor-light.webp" alt="A toucan of 2128 beads on a board of pegs, a count and a chart on the right, and a sorting box with thirteen colors below" />
</picture>

**A website.** An island ferry. The sea is a display with the boats where they are right now, and there are as many tickets in the pile as people who come.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="skills/hi-fi-skeuomorphism/assets/examples/page-dark.webp" />
  <img src="skills/hi-fi-skeuomorphism/assets/examples/page-light.webp" alt="A large title, a map of dots with two boats between a town and an island, four keys with departure times, and a pile of paper tickets" />
</picture>

**A list and one thing in it.** Water for a garden, with a knob for how much.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="skills/hi-fi-skeuomorphism/assets/examples/list-dark.webp" />
  <img src="skills/hi-fi-skeuomorphism/assets/examples/list-light.webp" alt="A list of zones in a well, lamp buttons as filters, a big knob in a ring of lights, and a chart of beads" />
</picture>

Try it:

> Build a settings page for my podcast app. I want it to feel like real hi-fi gear.

> Make this dashboard tactile. It looks like every other admin template.

> A one-page site for our climbing gym, with the free spots right now. Something you want to press.

> Review this page with the hi-fi-skeuomorphism skill.

## Install

**Claude Code**

```
/plugin install hi-fi-skeuomorphism --marketplace vveyuux/skills
```

**Codex, Cursor and others**, with the [skills](https://github.com/vercel-labs/skills) tool:

```
npx skills add vveyuux/skills --skill hi-fi-skeuomorphism
```

**By hand:** copy the folder `skills/hi-fi-skeuomorphism` to where your agent looks for skills. For Claude Code that is `~/.claude/skills/`, or `.claude/skills/` in one project.

## How this repo works

```
.claude-plugin/marketplace.json   the list that Claude Code installs from
skills/
  hi-fi-skeuomorphism/
    SKILL.md                      what the agent reads first
    references/                   details, read when they are needed
    assets/                       files the agent uses in its work
    scripts/                      what it runs
    evals/                        test cases
```

Every skill stands by itself, so people install only what they want. To add one:

1. Make `skills/<name>/SKILL.md`. The `name` in it is the name of the folder.
2. Add it to `plugins` in `.claude-plugin/marketplace.json`, with `"source": "./skills/<name>"`. It needs no `plugin.json`.
3. Add a line to the table above.
4. Check it: `claude plugin validate .`

## License

[MIT](LICENSE). Use the skills, their styles and their examples in anything you make.

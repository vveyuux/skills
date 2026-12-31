# Skills

Skills for AI agents that build things. Each one is a folder with a `SKILL.md`, the [open format](https://agentskills.io) that Claude Code, Codex, Cursor and many others read.

| Skill | What your agent learns |
| --- | --- |
| [hi-fi-skeuomorphism](skills/hi-fi-skeuomorphism) | To make interfaces that look and feel like a well-made piece of hi-fi gear: real keys, glass lamps and dot-matrix displays, with the calm and motion of a modern app |

## Hi-Fi Skeuomorphism

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="skills/hi-fi-skeuomorphism/assets/example-dark.webp" />
  <img src="skills/hi-fi-skeuomorphism/assets/example-light.webp" alt="A garden watering app in this style: a list of zones in a well, lamp buttons as filters, a big knob in a ring of lights, and a chart of beads" />
</picture>

It teaches the taste first: what to turn into a real thing and what not, when a light may be on, how much color is too much, and how things move. Then it gives the agent the material: CSS tokens for light and dark, parts such as keys, lamp buttons, knobs and displays, and a few helpers for motion and sound. No dependencies, and it works with any framework.

The style comes from [PushAs](https://github.com/vveyuux/pushas), a desktop app for Git accounts.

Try it:

> Build a settings page for my podcast app. I want it to feel like real hi-fi gear.

> Make this dashboard tactile. It looks like every other admin template.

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

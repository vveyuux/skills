# Skills

Design skills for AI agents. Each one is a look with a character of its own, taken from a real app: what it is made of, how it moves, and the taste to know when it is right.

They are not templates. Your agent gets the material and the rules, and finds the layout that fits your product. They work with any framework, and with Claude Code, Codex, Cursor and every other agent that reads the [open format](https://agentskills.io).

| Skill | The look | Comes from |
| --- | --- | --- |
| [Hi-Fi Skeuomorphism](skills/hi-fi-skeuomorphism) | A well-made piece of hi-fi gear: real keys, glass lamps and displays made of dots | [PushAs](https://github.com/vveyuux/pushas), a desktop app for Git accounts |

## The looks

### [Hi-Fi Skeuomorphism](skills/hi-fi-skeuomorphism)

![Five products in this style, each with its own layout: an editor for bead patterns, a phone with a night of lights over five faders, the website of a ferry with a map of dots, a board with bikes, and a garden app with a list and a knob](skills/hi-fi-skeuomorphism/assets/examples.webp)

You want to press things, and you see from across the room what is on. [See all five examples](skills/hi-fi-skeuomorphism#one-material-five-layouts)

## Install

Take the name of a skill from the table, as its folder is called.

**Claude Code**

```
/plugin install hi-fi-skeuomorphism --marketplace vveyuux/skills
```

**Codex, Cursor and others**, with the [skills](https://github.com/vercel-labs/skills) tool:

```
npx skills add vveyuux/skills --skill hi-fi-skeuomorphism
```

**By hand:** copy the folder from `skills/` to where your agent looks for skills. For Claude Code that is `~/.claude/skills/`, or `.claude/skills/` in one project.

## Use it

Say what you want to build and how it should feel. The agent takes the skill that fits:

> Build a settings page for my podcast app. I want it to feel like real hi-fi gear.

To be sure that it takes the one you mean, name it. In Claude Code, type `/` and the first letters of its name, and choose it from the list:

```
/hi-fi-skeuomorphism:hi-fi-skeuomorphism a settings page for my podcast app
```

The name is there twice because the first is the plugin and the second the skill in it. With a folder you copied by hand it is only `/hi-fi-skeuomorphism`. In other agents, write the name in your message.

## How this repo works

```
.claude-plugin/marketplace.json   the list that Claude Code installs from
skills/
  <name>/
    SKILL.md                      what the agent reads first
    README.md                     what people read
    references/                   details, read when they are needed
    assets/                       files the agent uses in its work, and examples
    scripts/                      what it runs
    evals/                        test cases
```

Every skill stands by itself, so people install only what they want. To add one:

1. Make `skills/<name>/SKILL.md`. The `name` in it is the name of the folder.
2. Add it to `plugins` in `.claude-plugin/marketplace.json`, with `"source": "./skills/<name>"`. It needs no `plugin.json`.
3. Give it a `README.md`, a line in the table above, and a picture under "The looks".
4. Check it: `claude plugin validate .`

## License

[MIT](LICENSE). Use the skills, their styles and their examples in anything you make.

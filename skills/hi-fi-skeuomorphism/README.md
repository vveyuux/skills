# Hi-Fi Skeuomorphism

![Five products in this style, each with its own layout: an editor for bead patterns, a phone with a night of lights over five faders, the website of a ferry with a map of dots, a board with bikes, and a garden app with a list and a knob](assets/examples.webp)

A skill for interfaces that look and feel like a well-made piece of hi-fi gear: real keys that go in when you press them, glass lamps that say what is on, and displays made of dots, with the calm and motion of a modern app. In light and dark.

It teaches the taste first: what to turn into a real thing and what not, when a light may be on, how much color is too much, and how things move. Then it gives the agent the material: CSS tokens, parts such as keys, lamp buttons, knobs and displays, and a few helpers for motion and sound. No dependencies, and it works with any framework.

It is a material, not a template: your agent finds the layout that fits your product. The style comes from [PushAs](https://github.com/vveyuux/pushas), a desktop app for Git accounts.

## Install

```
/plugin install hi-fi-skeuomorphism --marketplace vveyuux/skills
```

That is for Claude Code. For Codex, Cursor and others: `npx skills add vveyuux/skills --skill hi-fi-skeuomorphism`

## Use it

Say what you want to build and how it should feel, and the agent takes the skill by itself. To be sure that it does, type `/hi-fi` in Claude Code and choose it from the list, or write its name in your message.

> Build a settings page for my podcast app. I want it to feel like real hi-fi gear.

> Make this dashboard tactile. It looks like every other admin template.

> A one-page site for our climbing gym, with the free spots right now. Something you want to press.

> Review this page with the hi-fi-skeuomorphism skill.

## One material, five layouts

All of these come with the skill, as working pages in [`assets/examples`](assets/examples).

**A phone in one hand.** Sounds to sleep to. The display draws what you hear: louder rain has more drops, and the moon wanes until it is quiet.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/examples/phone-dark.webp" />
  <img src="assets/examples/phone-light.webp" alt="A display from edge to edge with a moon, rain, a train, the sea and a fire made of lights, over a deck with five upright faders and a play key" width="300" />
</picture>

**A board.** The repairs of a bike shop. Every bike is drawn from its type and color, and the broken part is lit.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/examples/board-dark.webp" />
  <img src="assets/examples/board-light.webp" alt="Four wells in the desk with cards in them, each with a drawing of a bike, the letter of who repairs it in dots, and what there is to do" />
</picture>

**A tool that fills the window.** Patterns for fuse beads. The box below is as full as what you have left of each color, and the iron melts them together.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/examples/editor-dark.webp" />
  <img src="assets/examples/editor-light.webp" alt="A toucan of 2128 beads on a board of pegs, a count and a chart on the right, and a sorting box with thirteen colors below" />
</picture>

**A website.** An island ferry. The sea is a display with the boats where they are right now, and there are as many tickets in the pile as people who come.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/examples/page-dark.webp" />
  <img src="assets/examples/page-light.webp" alt="A large title, a map of dots with two boats between a town and an island, four keys with departure times, and a pile of paper tickets" />
</picture>

**A list and one thing in it.** Water for a garden, with a knob for how much.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/examples/list-dark.webp" />
  <img src="assets/examples/list-light.webp" alt="A list of zones in a well, lamp buttons as filters, a big knob in a ring of lights, and a chart of beads" />
</picture>

## License

[MIT](LICENSE). Use the style and the examples in anything you make.

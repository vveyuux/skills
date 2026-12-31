---
name: hi-fi-skeuomorphism
description: 'Design and build interfaces that look and feel like a well-made piece of hi-fi gear: real keys that go in when pressed, glass lamp buttons, dot-matrix displays, knobs, wells and beads on a quiet gray body, with the calm motion of a modern app, in light and dark. Use it whenever someone wants a UI that is skeuomorphic, tactile, physical, satisfying to press, hardware-like, or inspired by audio gear, synths, Braun, Teenage Engineering or LED displays, and when an app looks flat or generic and should feel like a real object. Also use it to add screens or components to a product that already has this style, or to review one. For app UI on web and desktop in any stack (HTML/CSS, React, Vue, Svelte, Tailwind). Comes with CSS tokens, components, motion helpers and an example page.'
metadata:
  author: vveyuux
  version: "0.1.0"
---

# Hi-Fi Skeuomorphism

Picture a good amplifier: a quiet gray body, a few keys that go in with a click, one heavy knob, small lamps that say what is on, a display made of dots. Now give it today's typography, spacing and motion. That is this style. People should want to press things, and know from across the room what is on.

Look at the example before you design anything, as it shows more than words can: `assets/example-dark.webp` and `assets/example-light.webp`. It is a garden watering app. Take its materials and its restraint, not its layout: your product has its own.

## Five rules

1. **Everything is a thing, and the thing explains what it does.** A key has an edge and goes in when you press it. A filter is a lamp button that burns while it is on. A level is a knob with a ring of lights. If you can't say what a control would be on a real device, you have not designed it yet.
2. **Light is state.** Lit is on, chosen or active. Dark is off. Nothing glows for decoration, because one false light makes all the others meaningless. And a color alone is never the state: the lamp burns, the key stays down, the cap moves.
3. **Dots are the signature.** Titles, counts, one big number, the first letter of an item and charts are made of dots, as on an LED display. Everything people read is in a normal, friendly sans.
4. **The body is quiet.** Surfaces are gray, almost all of the screen. Color belongs to the user's things (a project, a zone, a tag) and to lamps. This is what makes a small green light feel bright.
5. **Things have weight.** They go in at once and settle softly. They glide to a new place, lean when carried, and stay where they land. Nothing blinks, jumps or pops out from nowhere.

The light always comes from above: a bright line on every upper edge, the shadow below, wells dark at their top. One thing lit from another side breaks the whole picture.

## What it is not

Asked for "hi-fi", it is easy to make a costume of old gear. That is kitsch, and it is the most common way to miss this style. Leave out:

- screws, vents, brushed steel panels, wood, leather, tape reels, VU needles that show nothing
- made-up labels such as `MODEL HF-2000`, `CH 01`, serial numbers, tiny uppercase captions with wide letter spacing
- a monospace or "digital" font for text, green on black, scanlines, flicker, neon
- orange glow on everything, and lamps that are on just to look nice

It also isn't:

- **neumorphism**: there everything is one soft color and you can't tell what is a button. Here each key has a dark line around it and clear contrast.
- **glassmorphism**: glass is only over a lamp or a display, never a blurred panel.
- **flat cards with a big soft shadow**: a card in a card in a card says nothing. Here a surface is out, in or level, and that means something.

A good test: take away the lamps and dots. What is left should still be a calm, well-spaced modern app.

## Choose the thing

Go through what the screen has to do, and pick for each what it would be on a device. The markup and states of each are in `references/components.md`.

| The user wants to | It is | Notes |
| --- | --- | --- |
| do the next step | inked key `.hf-button.hf-main` | The strongest thing on the page. One in an area |
| do something else | key `.hf-key`, pill `.hf-button` | Icon: square key. Word: pill |
| do something in each row | flat key `.hf-plain` | Becomes a key when pointed at, so a list stays calm |
| switch between views | keys in a dock, the current one stays down | Its icon is lit |
| choose one of 2 to 5 | segments `.hf-segments` | An inked mark in a well |
| choose one of many | `.hf-choice`, or rows in a well | The chosen row comes out of the well |
| turn on or off | toggle `.hf-toggle` | In rows `.small`, where only the lamp in the cap burns |
| filter, tag, several modes at once | lamp button `.hf-tag` | Colored glass, dark until it is on |
| set one value that matters | knob `.hf-knob` | One on a screen. It needs steps, not hundreds of values |
| set an ordinary value | fader `.hf-fader`, or a field | |
| type | well `.hf-field` | You type into something, so it lies in. A select is a key: it stands out |
| know a number at a glance | display `.hf-screen` with dots | Short: a count, a time, a temperature |
| know how far or how full | row of lights `.hf-meter` | |
| see amounts over time | beads `.hf-beads` | One bead is one thing, or a round amount you name |
| tell items apart | the first letter in dots, in the color of the item | |
| know what state a thing is in | a lamp and a word: `.hf-lamp` | Ready, heating, off. The word changes, not only the color |
| know that something is wrong | `.hf-notice` with an orange lamp and words | Only for this. The thing itself may turn orange too |

**One object of your own.** A product in this style has one thing that people remember, taken from what the product is about. A tool for accounts has folders with papers in them. A podcast app may draw speech as a strip of dots that gets shorter the faster you play it, a budget has a row of glass jars, a tea timer a stand that lowers the bag into the cup. It has to do something real: open to show what is in it, move with the value, change with the state. Make it from the same materials as everything else, with `references/objects.md`. One in a view. If nothing fits, a good knob or a chart of beads is enough, and better than a decoration.

## Put it together

**Depth.** From the back: desk → panel → well (deeper) or key (out) → what floats. Keys lie on a panel, in a well or in a dock. Put wells in panels, and rows in wells. Never a key on a key, a well in a well or a panel on a panel. Charts and the big number lie on the desk without a card around them, which gives the page air.

**Dose.** Count on every screen:

- one inked key in an area, and one big number or knob in a view
- one title in dots in an area, 9 signs at most. Longer names, sentences and other scripts are normal text
- two or three displays, all small. They are dark in the light theme too, so each one is loud there
- colors come from data. With no data to color, the screen is gray with one color of lamp
- lights that are on: few. If a normal state makes ten things glow, pick the quieter part

**Space.** 8px between keys, 10 between lamps, 20 inside a panel, 22 to 24 between blocks. Rows are 56 to 60px high with no lines between them. Radius: panel 22, well 14, key 11, small key 8, pills and round keys 999. A corner close inside another corner is smaller by the gap between them: 20 − 8 = 12.

**Type.** A humanist sans at 14px: Anuphan (Latin and Thai) or IBM Plex Sans. Names 15px, secondary text 13px in `--hf-quiet`, window titles 19 to 24px. Weights 400, 500 and 600, with nothing bolder. Sentence case everywhere outside the dots. Numbers that change are `tabular-nums`.

**Words.** Short and plain, as a person would say it: "1 valve is stuck", "Water now", "Not connected yet". Say what is, then what to do. No jargon, no slogans, no "Oops!".

## Color

Choose two things per product: `--hf-tint`, the color of the lamps, and `--hf-amount`, how much of it goes into the gray, from 0% to 8%. Take the tint from the product. Amber is the default since amplifiers have it, but it isn't the style: blue, green or red lamps on the same body work just as well.

Orange means "look at this" and nothing else. If the tint is orange too, a notice also needs its own shape and words, which `.hf-notice` has.

Colors for the user's things are made in OKLCH with one lightness, so none of them shouts: `oklch(0.62 0.17 <hue>)`, and `0.78` for yellow, which turns to mud when darker. For more, and what changes between light and dark, see `references/color.md`.

## Motion

- **Press:** down at once, back in 140ms. A lamp is on in 90ms and goes out in 300ms, as a bulb does.
- **A chosen thing comes up where it is.** The mark grows in its new place while the old one fades. It never slides across the others.
- **Pointing changes color, never place.** No lift, no growing, no buttons that appear and push the text. What you can do is always visible, or it is a drag, a right click or a window.
- **Everything has a way in between, and it is short:** rows glide 300ms, windows come in 220ms and leave in 200ms the same way.
- A flash, a jump, a scroll bar that shows for a moment, a well that changes its size: each is a bug, also when it lasts one frame.

Read `references/motion.md` before you build lists that change, drag and drop, windows or messages, and for sound. Read `references/performance.md` when there are more than about 30 of one part on a screen, or when something stutters: these looks cost more to draw than flat ones.

## How to work

1. **Look first.** Open the two example pictures. In an existing project, look at its tokens, components and font, and keep its framework and conventions.
2. **List what the screen does,** then name the thing for each, the one inked key, the tint, and your one object. Write this down in a few lines before any code. If the user's request leaves the content open, choose real content from their world, never lorem ipsum or invented metrics.
3. **Bring the materials.** Copy `assets/hifi.css` into the project, and `assets/hifi.js` if you need dots, the knob, gliding rows, windows or messages. Copy them with a command, and don't retype them. `assets/sound.js` is optional. If the result has to be one file, build it with separate files and run `python3 scripts/one-file.py src/index.html index.html` at the end. The font comes from Google Fonts by a link, and `system-ui` steps in without a network. Only embed it when the user needs the page offline.
4. **Build the layout with your own CSS, and the look with the tokens.** Need a part that isn't there? Mix it from the tokens: a surface, `--hf-sheen`, and one shadow (`--hf-key`, `--hf-pressed`, `--hf-well-shadow`, `--hf-plate`). New shadows by hand are how the light starts to come from two sides.
5. **State goes in ARIA** (`aria-pressed`, `aria-checked`, `aria-current`, `aria-valuenow`), and the CSS reads it from there. Then the lamp and the screen reader can't disagree.
6. **Look at it.** Take pictures in light and dark, wide and narrow, and compare them with the examples. Then go through the list below.

**In your stack.** Tokens are plain CSS variables. Tailwind: `bg-(--hf-tile) shadow-(--hf-key)`, or map them in `@theme`. shadcn and others: keep their behavior and accessibility, and put these looks on top. React, Vue, Svelte: make components of the markup in `references/components.md`. `spell()` in `hifi.js` gives path strings that go right into JSX or a template. Native apps: the colors and shadows carry over as they are: an upper light line, a dark rim, a short shadow and a soft one.

## Before you are done

- [ ] In light and in dark. One of the two always shows what the other hides
- [ ] At 400px wide, nothing is cut off and nothing scrolls sideways
- [ ] You can tell in a second what is on, what is chosen and what to press next
- [ ] Nothing glows that isn't on. Nothing is orange that isn't a problem, or the tint
- [ ] The light comes from above on every single part
- [ ] Words are in the middle of their key: lower case, capitals and digits. Look at 1x too, where half a pixel shows
- [ ] Press, hold, drag and Tab through everything. A press answers at once, focus is visible
- [ ] Look at the frames in between when things open, close, change place and change size
- [ ] With reduced motion, things change without a way in between
- [ ] None of the kitsch from "What it is not"

When you review a UI, use the same list and say what to change, the most visible things first.

# Parts

The markup, the states and the usual mistakes for each part of `assets/hifi.css`. The page needs `class="hf"` on `body`, and `hf-holes` for the small holes in the desk. Read the section you need.

- [Keys](#keys): button, icon key, main, flat, split, dock
- [Choosing](#choosing): segments, toggle, lamp button, check, choice, rows
- [Setting a value](#setting-a-value): knob, fader, field
- [Showing](#showing): display, dots, lamp, notice, meter, beads
- [Over everything](#over-everything): window, message, bubble
- [Icons](#icons)

## Keys

```html
<button class="hf-button">Cancel</button>
<button class="hf-button hf-main">Water now</button>
<button class="hf-button hf-danger">Delete zone</button>
<button class="hf-key" aria-label="Refresh" title="Refresh"><svg …/></button>
<button class="hf-key hf-plain" aria-label="Edit Tomatoes" title="Edit"><svg …/></button>
```

- `hf-main` is inked: black in light, white in dark. It is the one thing to do next, so a second one in the same area takes the meaning from both. It isn't the tint: colored main buttons fight with the lamps.
- `hf-danger` is only for the last step that takes something away for good. The button that leads there is a normal key.
- An icon key without a word needs `aria-label` and `title`.
- While it works, a key stays down with `aria-busy="true"` and its icon is lit. It keeps its width. No spinner takes its place.
- `hf-plain` has the size of a key all the time, also while it lies flat, so nothing moves when it becomes one.
- A key with nothing to do right now stays in its place, `disabled`. If it isn't about this row at all, keep its room with `visibility: hidden`, so the columns stay in line.

**How many are waiting** goes on a small display in the key:

```html
<button class="hf-key hf-main" aria-label="Send 2 drafts"><svg …/><span class="hf-screen"><!-- dots(2, { size: 12, unlit: true }) --></span></button>
```

**Split key**, what it does and how it does that:

```html
<span class="hf-duo">
  <button class="hf-key" aria-label="Refresh"><svg …/></button>
  <button class="hf-key" aria-label="How to refresh" aria-expanded="false" aria-haspopup="menu"><svg …/></button>
</span>
```

**Dock**, a bar of keys that belong together. It can hold the places of an app at the bottom center, or tools beside the work. It is one way around of several, see `layouts.md`:

```html
<nav class="hf-dock" aria-label="Views">
  <button class="hf-key" aria-current="page" aria-label="Zones"><svg …/></button>
  <button class="hf-key" aria-label="Calendar"><svg …/></button>
  <button class="hf-key" style="padding: 0 14px 0 11px"><svg …/>Add a zone</button>
</nav>
```

Upright: `style="flex-direction: column"`. Three to seven keys. The current one stays down with a lit icon. What creates something has a word beside its icon.

## Choosing

**Segments**, one of 2 to 5. Real radio buttons, so arrow keys work by themselves:

```html
<div class="hf-segments" role="radiogroup" aria-label="Range">
  <label><input type="radio" name="range" checked /><span>30 days</span></label>
  <label><input type="radio" name="range" /><span>Year</span></label>
</div>
```

**Toggle**, on or off, and it works at once without a Save:

```html
<button class="hf-toggle" role="switch" aria-checked="true" aria-label="Water by itself"></button>
```

In a settings window the name is on the left with one line of explanation under it, and the toggle on the right. In the rows of a list use `hf-toggle small`: its well stays gray and only the lamp in the cap burns. On a touch screen that one is 34px high, so let a press anywhere in the row work too.

**Lamp button**, for filters, tags and modes. Several can be on:

```html
<button class="hf-tag" aria-pressed="false" style="--hf-color: oklch(0.62 0.17 155)"><span>beds</span><small>3</small></button>
```

This is the strongest part of the style, so give it work that fits: things the user turns on to see something. Not for a status they can't change (use a lamp and a word), and not for the main menu. Without `--hf-color` the glass is clear, which is right for "all" or "none". The frame is dark in the light theme too.

**Keys to choose from**, when each choice has an icon or a letter: `<label class="hf-key"><input type="radio" name="tea" />Green</label>`. The chosen one stays down, its icon is lit, and a small lamp burns at its lower edge. The word stays in ink.

**Check**, a lamp to tick: `<input type="checkbox" class="hf-check" />`, or a radio.

**Choice**, one of many: `<select class="hf-choice">`, or a button with that class that opens your own list. It is a key, as you press it.

**Rows in a well**

```html
<ul class="hf-well hf-scroll">
  <li class="row"> dot letter · name over quiet text · small chart · flat keys · toggle </li>
</ul>
```

- 56 to 60px high, no lines between rows, no stripes. The columns do the work: the same thing is at the same x in every row.
- The chosen row comes out of the well: `--hf-tile`, `--hf-sheen` and `--hf-key` on a `::before`, which fades in and grows from `scale(0.97)`. See `.row` in `assets/examples/list.html`.
- The well keeps its size when rows go. Let it fill its place (`flex: 1`) instead of fitting its content.
- An empty well says what would be here and has the key that makes the first one.

## Setting a value

**Knob**, for the one value a view is about:

```html
<div class="hf-knob" id="water">
  <div class="hf-dial" role="slider" tabindex="0" aria-label="Liters each time" aria-valuemin="0" aria-valuemax="12" aria-valuenow="6"></div>
</div>
<div class="hf-screen" id="liters"></div>
```

```js
import { dots, knob } from './hifi.js'
const show = (value) => liters.replaceChildren(dots(value, { size: 24, unlit: true }))
const set = knob(document.getElementById('water'), show, { step: 1, says: (value) => `${value} liters` })
```

- 5 to 15 steps are best. With more, such as 140 to 280 degrees by 5, the ring keeps 15 lights and you put a − and a + key beside the display for the last bit. For hundreds of values use a fader and a field.
- `--hf-size` sets its size, from 70px to 240px. `--hf-color` its light.
- Put what it is worth beside it, on a display or in words. A knob without a number is a guess.
- Dragging and the arrow keys work, and the wheel once the knob has the focus.

**Fader**: `<input type="range" class="hf-fader" style="--hf-at: 40%" oninput="…">`. Keep `--hf-at` the same as its value.

- With 0 in the middle, light only the part between 0 and the cap: `--hf-from` is the lower of the two ends and `--hf-at` the higher one.
- The middle of the cap stops 9px before each end. Give a scale of numbers below it `padding-inline: 9px`, or it is off at both ends.
- `hf-fader tall` stands upright, as on a mixing desk: for a few levels that people compare. `--hf-size` is its height. Give it `aria-orientation="vertical"`.

**Field**: `<input class="hf-field">`. The name is above it, not only a placeholder inside it. A search field in a header is a pill (`border-radius: 999px`). Something wrong is said in words below it in `--hf-alert-text`, and the field keeps its place.

## Showing

**Display**, with dots:

```js
screen.replaceChildren(dots('08', { size: 24, unlit: true })) // on a display you see the dots that are off, too
title.replaceChildren(dots('Zones', { size: 20 })) // a title on a panel has only the lit ones
total.replaceChildren(dots('318', { size: 84, shine: true })) // one big number, as beads
```

- Sizes: 14 to 15px in a small display, 20px for a title, 24px beside a knob, 34 to 42px for the letter of a row, 70 to 100px for the big number.
- Counts have two digits (`06`), or as many as they can get, so the display keeps its width.
- Signs that aren't in the table come out as normal text. That is right for Thai or Japanese: no dots is better than broken dots.
- A new value is on at once. Dots don't slide or roll.

**Lamp**: `<i class="hf-lamp" style="--hf-color: …"></i> beds`, always with a word. `off` when it is off.

**Notice**, when something needs a look: `<button class="hf-notice"><i class="hf-lamp"></i>1 valve is stuck</button>`. Pressing it goes to the problem. When all is well there is no notice, and no green one that says so.

**Meter**: a row of lights with `role="meter"` or `role="progressbar"`. 8 to 24 of them. For work that takes unknown time, let a few lights run through the row, slowly.

**Beads**: a chart of amounts over time.

```html
<div class="hf-beads" role="img" aria-label="Water in the last 30 days: 318 liters" style="--hf-rows: 7">
  <div title="Jun 2: 3 waterings"><i style="--hf-color: …"></i><i style="--hf-color: …"></i></div>
  …
</div>
```

- One bead is one thing, or a round amount that is written somewhere ("1 bead = 10 liters"). Set the rows so that the highest day nearly fills them.
- Colors are the user's groups, in the same order in every column, with a legend of lamps and numbers below.
- `small` in a row: 8 to 14 columns and 3 to 4 rows.
- For exact values, trends of hundreds of points or comparing lines, draw a normal chart on a `.hf-screen`: thin lit lines on dark glass. Beads are for "how much, roughly, and when".
- Set `--hf-color` on a bead, on a column, or on the whole chart.
- Above some 400 beads draw them on a canvas: `const it = pen(canvas)`, then `it.drawImage(stamp(color), x, y, 15, 15)`. `stamp(color, true)` is a light with its glow, for displays.

## Over everything

**Window**:

```html
<dialog class="hf-dialog" aria-labelledby="title">…</dialog>
```

`show(dialog)` opens it, and Escape or a press beside it closes it. `leave(dialog)` closes it the way it came. Title on top at 19 to 24px, keys at the bottom right with the inked one last. Settings that work at once need only "Done".

When people can make many of something (tags, zones, accounts), give them one good window for all of it: make, rename, color, put in order by dragging, delete with a way back. A tiny form that unfolds in a list isn't enough.

**Message**: `toast('Added')`, `toast('No water', { kind: 'bad' })`, `toast('Deleted Ferns', { act: { label: 'Undo', run } })`. There is one plate. The next message changes the words on it, and it grows or shrinks to fit. The ring of dots counts down. It comes up at the bottom right. If your main key is there, move `.hf-toasts`, also to the left: the plate stands still at the side it is on. Whatever can't be asked for again gets an Undo here instead of an "Are you sure?" before.

**Bubble**: `.hf-bubble`, inked, for the numbers of a point in a chart.

## Icons

Lines, not filled shapes: 16 or 20px, `stroke-width` 1.5 to 1.6, round caps and joins, `currentColor`. Lucide, Phosphor (light) or Tabler work with the stroke set to 1.6. No emoji. An icon may move a little inside its key when pointed at (a refresh arrow turns 60°), as that is inside the key and shows what it does.

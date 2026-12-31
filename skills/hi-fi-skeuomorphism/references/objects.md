# An object of your own

One thing in the product that people remember. It is made of the same materials as the keys around it, and it does real work.

## Find it

1. Write down what the product is about, as things and not as features. A budget: money in jars. Travel: a ticket, a luggage tag. Reading: a card in a drawer. Medicine: a box with a lid for each day. Accounts: folders. Music: a record.
2. Take the one that already behaves like the function. A folder has things in it, opens, and has a name on its tab. That is what an account with projects does, so nobody needs to have it explained.
3. Say what each part of it shows. The paper on top: the newest project. The wax seal: work is signed. The ring of lights: it is connected. A part that shows nothing goes.
4. Say what you can do with it: press, open, drag, turn. If you can't touch it, it has to move with a value that people set or wait for, as a tank that fills. If it does neither, it is a picture. Leave it out.

5. Count what it shows. One value makes a gauge, and thirty make something to look at. A card with an icon and two lines has too little in it. Draw what is different in each of them: the type, the color, the size, the part that is broken.

Keep it about the user's world, not about old electronics. The body of the app is the hi-fi. The object is what you put on it.

## Build it

All of it is CSS and small SVG, drawn from the front, never from an angle. Work in layers from the back:

| Layer | Made with |
| --- | --- |
| What it lies on | nothing, or a well when it belongs in a place |
| Body | color, `--hf-sheen`, `--hf-key`, or `--hf-plate` when it is big |
| Colored part | the item's color mixed with black for depth: `linear-gradient(150deg, color-mix(in oklab, var(--hf-color) 84%, #000), color-mix(in oklab, var(--hf-color) 58%, #000))`, with white text on it |
| Upper edge | `inset 0 1px 0 rgb(255 255 255 / 0.32)` |
| Clear plastic or glass | the card color at 80 to 90%, a light line along its edge, and a short dark blur where it lies on what is behind |
| Metal that turns | `--hf-metal` on a circle. The light stays where it is while the hand turns, so rotate only the mark, never the metal |
| Light | `--hf-led` and one glow in its own color |

Three details make things look real, and they are easy to forget: an edge that catches the light, a shadow where one part lies on another, and a small tilt (1 to 2°) of loose things such as papers. Machines are straight, paper isn't. Text on a tilted paper gets ragged on a 1x screen, so tilt only a `::before` with the color and keep the words straight.

**From data.** Two ways, and both are in the examples:

- **SVG from a few points,** when each one is different and there are up to some fifty. `board.html` has a function that draws a bike from its hubs, seat and head. A round tube is one path three times: a darker edge, the color, and a thin line of light moved up by 1px. Safari has no `filter` inside of an svg, so a glow is the same path a few times more, wider and at 5%.
- **A canvas with `pen()` and `stamp()`,** from some hundred parts: `phone.html` and `page.html` for lights, `editor.html` for beads with a hole. Fill a grid in memory first, and then stamp it, so what comes later covers what was there. 15 to 24 pictures a second are enough for a display, and none when nobody sees it. It needs `role="img"` and an `aria-label` that says what is on it.

## Two examples

**A folder** with papers that rise when it is open. For a tab on the front, cut it with `clip-path: path(…)` and draw the same path as a light stroke over it, as a `box-shadow` doesn't follow the cut. `path()` doesn't grow with the width, so for something that does, draw the shape in an svg and put `filter: drop-shadow(…)` on the svg itself, or cut it with a `mask` as the ticket in `page.html`:

```html
<article class="folder" aria-expanded="true" style="--hf-color: oklch(0.62 0.17 264)">
  <span class="back"></span>
  <span class="paper two"></span>
  <span class="paper">billing-api</span>
  <div class="front">…</div>
</article>
```

```css
.folder { position: relative; isolation: isolate; padding-top: 38px }
.back { position: absolute; inset: 20px 0 0; border-radius: 16px; background: color-mix(in oklab, var(--hf-color) 62%, var(--hf-card)) var(--hf-sheen); box-shadow: var(--hf-key) }
.paper { position: absolute; inset: 6px 15px auto; height: 112px; padding: 9px 10px; border-radius: 11px; color: #fff; font-weight: 600;
  background: linear-gradient(150deg, color-mix(in oklab, var(--hf-color) 84%, #000), color-mix(in oklab, var(--hf-color) 58%, #000));
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.32); transition: transform 280ms var(--hf-ease) }
.paper.two { transform: translateY(5px) rotate(-1.5deg); filter: brightness(0.8) }
.front { position: relative; border-radius: 0 16px 16px 16px; background: color-mix(in srgb, color-mix(in oklab, var(--hf-color) 9%, var(--hf-card)) 86%, transparent);
  box-shadow: inset 0 1px 0 var(--hf-hi), 0 0 5px rgb(0 0 0 / 0.3) } /* it lies on the papers, so it darkens them all around */
[aria-expanded='true'] > .paper { transform: translateY(-9px) rotate(1deg) }
[aria-expanded='true'] > .paper.two { transform: translate(-8px, -5px) rotate(-3deg) }
```

**A jar that fills**, for a savings goal. The level is the value, the lamp comes on when it is full:

```css
.jar { position: relative; width: 84px; height: 112px; border-radius: 14px 14px 22px 22px; background: var(--hf-well); box-shadow: var(--hf-well-shadow); overflow: hidden }
.jar::before { /* what is in it */ content: ''; position: absolute; inset: 0; background: linear-gradient(rgb(255 255 255 / 0.35) 2px, transparent 2px), var(--hf-color);
  transform: translateY(calc(100% - var(--full) * 1%)); transition: transform 460ms var(--hf-ease) }
.jar::after { /* the glass in front of it */ content: ''; position: absolute; inset: 0; border-radius: inherit;
  background: linear-gradient(90deg, rgb(255 255 255 / 0.28) 8%, transparent 9% 14%, rgb(255 255 255 / 0.12) 15% 19%, transparent 20%); box-shadow: inset 0 0 0 1px var(--hf-rim) }
```

Look at it beside a plain `.hf-key` at the end. Same light, same edge, same darkness of the shadow? Then it belongs.

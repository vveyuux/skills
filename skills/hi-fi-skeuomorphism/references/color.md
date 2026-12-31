# Color and light

## Tint and amount

- `--hf-tint` is the color of the lamps: the lit icon, a toggle that is on, dots on a display, the focus ring.
- `--hf-amount` is how much of it goes into the surfaces. 0% is neutral gray. At 8% a blue tint makes a blue-gray body, which is the most this style takes.
- Set another tint for one area on an element with class `hf-look`: `<section class="hf-look" style="--hf-tint: #2f7bff">`. Without the class, everything that is mixed from the tint keeps the color of the page, as those mixes are worked out where they are declared.

Tints that work, with their amount: amber `#f0803f` 0%, blue `#2f7bff` 8%, green `#1fa565` 8%, violet `#9a5cff` 8%, pink `#ff5c9d` 8%, gray `#8a8a92` 0%.

For icons and large text use `--hf-lamp`, not the tint itself: in light it is the tint at a fixed darkness, also for yellow or lime, and in dark it is a bit lighter. In light it has 3.3 to 4 : 1 on a well, which is enough for icons, dots and large text, not for a word in a key or a sentence. Those stay in `--hf-ink`.

The desk has a pool of the tint in one corner, `--hf-glow`. In light it is 11%, as more of a blue or a pink looks like a stain on white. Raise it only for a warm tint.

## The colors of the user's things

Make them in OKLCH with one lightness and one chroma, and change only the hue. Then no project looks more important than another:

```js
const color = (hue, light = 0.62) => `oklch(${light} 0.17 ${hue})`
// blue 264, green 155, pink 350, violet 300, cyan 215, lime 125. Yellow 92 needs 0.78, or it turns brown
```

- No orange among them (hue 40 to 65): beside an item it says that something is wrong with it. Where orange can't be mistaken, as in a tag, it is fine.
- If people may pick a shade, give them steps of lightness of 0.045 around it, not a free color picker.
- In the light theme these colors have 2.2 to 2.8 : 1 on a well. That is fine for a dot letter beside the name it belongs to. Where the color is all there is, use a lightness of 0.54 in light, or add a word.
- Text on a paper or a folder in such a color: white, on the color mixed with 16 to 40% black.
- Six or seven are plenty. After that, they repeat, and names tell things apart.

A big face in a strong color, such as an oven that has a problem, gets `--hf-coat` over its color. `--hf-gloss` is for the inked key and washes a color out in the dark theme.

Colors that say something come from here: orange for "look at this" (`--hf-alert`), green only for the seal of a message that went well. Added and removed, up and down: a sign (+, −, an arrow) first, the color second.

## Light and dark are two materials

They aren't the same design inverted. In the light theme the body is white lacquer: edges are drawn by shadows, and keys are lighter than the panel. In the dark one it is black anodized metal: edges are drawn by the light line on top, and shadows hardly show.

| | Light | Dark |
| --- | --- | --- |
| Inked key | black with a soft shine | white, bright at its top |
| Upper light line | almost white, hard to see | 12% white, does most of the work |
| Shadow | blue-gray, soft, visible | black, mostly close to the key |
| Displays and frames of lamps | dark, the strongest thing around, so few and small | melt into the body |
| Glow | small, on white it looks like a stain | carries far |
| Desk | a pool of white light behind charts, so beads stand out | a faint warm glow of the tint in one corner |

**Paper** is the one thing that keeps its color. White paper in the dark theme is a light gray such as `#d9d9de` with dark text, so set `color-scheme: light` on it, or everything on it turns white. Colored paper is the same in both: dark enough for white text.

Design both at the same time. When something works only in dark, the edge is missing. When it works only in light, it leaned on a shadow.

Shadows are never pure gray in light: `rgb(34 34 56 / …)`. Pure black on light gray looks dirty.

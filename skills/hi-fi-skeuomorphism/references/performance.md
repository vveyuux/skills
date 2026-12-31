# What these looks cost

Edges, gradients and shadows are slow to draw. On one key nobody notices. On a list of 40 rows with four parts each, the first frame and every scroll do. These come from measuring a real desktop app, mostly in WebKit.

- **A shadow costs, also without blur.** Tags with six layers of `box-shadow`, 30 of them in a list, took 53ms for the first frame. With one layer and the rest done with a border, an outline and gradients it was 40ms. So: where there can be dozens of one part, one shadow at most. `.hf-tag` is built like that.
- **An `outline` is cheaper than a `border`** on a box with several gradients and round corners, as with a border each gradient is cut to the curve by itself.
- **A light that is off is still drawn.** `opacity: 0` alone doesn't help. Add `visibility: hidden`, and turn it back on without a delay.
- **Dots are one path,** not one circle each. Thirty-five circles for every row made a long list slow. `spell()` gives one path for all dots that are on.
- **Beads on a canvas** from about 400. Draw one bead for each color once, and stamp it: `stamp()` in `hifi.js`. What stands still goes on a second canvas once, and each frame begins with that picture: a sea of 4000 lights took 18ms a frame in Chrome when all of them were stamped again.
- **Move with `transform` and `opacity` only.** A mask, a blur, or a width that changes in every frame stutters. When a plate has to grow, animate only the plate and move what lies on it.
- **A scroll bar takes room when it comes,** and everything beside it gets narrower while you look or drag. `scrollbar-gutter: stable` draws wells badly in Safari and Firefox. Hide the bar where the cut rows show that there is more, or let the well be long enough.
- **`will-change` is not a cure.** It helped only parts that change by themselves among many others. On windows it made them open later. Measure before and after, or leave it out.
- **`backdrop-filter`** at most once or twice on a screen, and never in a list.
- **Changing the tint paints everything again,** as every shadow and surface is mixed from it. Do it in one step, or in a few (`steps(12)`), not in 60 frames a second.
- **`showModal()` on a heavy page** makes WebKit draw the whole page behind it again before the window comes. If a window opens late in Safari, try `popover="manual"` with `inert` set on the rest once nothing moves.
- **Long lists:** `content-visibility: auto` on the rows, with their height in `contain-intrinsic-size`.

To find out: record opening, scrolling and switching with the performance tools, on a 1x screen and with the CPU slowed down 4 times. Something should be visible or audible within 100ms of a press.

# Motion and sound

Motion here says what a thing weighs and where it went. Smoothness counts as much as function: a flash, a stutter or a missing way in between is a bug.

## Times

| What | In | Out | Curve |
| --- | --- | --- | --- |
| Press a key | at once | 140ms | `--hf-ease` |
| A lamp | 90ms | 300ms | ease |
| The mark of a choice | 220ms, grows from 0.7 | 120ms, fades | `--hf-ease` |
| The cap of a toggle | 260ms | the same | `--hf-ease`, no bounce |
| The hand of a knob | 110ms a step | the same | `--hf-ease` |
| Make room, or give it back | 220ms | the same | ease-in-out |
| Rows to a new place | 300ms | | `--hf-glide` |
| A new row | 260ms, 90ms later, rises 12px | at once, and the others close the gap | `--hf-ease` |
| A window | 220ms, from 0.96 | 200ms | `--hf-ease` |
| A message | 340ms, from the edge | 200ms | `--hf-ease` |

A small overshoot is fine for something light that appears (a lamp, a seal). Never for a switch, a window or a list: it feels like it is loose.

## Rules, and why

**What is chosen comes up in place.** A pill that slides to the new tab passes over the ones in between, takes longer the further you go, and draws the eye to the way instead of the goal. So each option has its own mark, and only one is lit.

**Nothing moves when you point at it.** Pointing is not deciding. A card that lifts, a cross that comes up in a tag and pushes its name: the page twitches while the hand only passes by. Change a color or a light instead. A flat key may get its edge, since its room was there all the time.

**Things keep their place.** A button that is busy keeps its width. A number that changes keeps its columns. A list with one row fewer keeps its well. If something must appear, its room is there before it, or the room opens first in 220ms and the thing comes up in it.

**Out the way it came.** What came from the corner goes back to the corner. What grew from a button shrinks into it. Set `transform-origin` to where it came from.

**It can turn around.** A press during an animation starts from where things are right now: CSS transitions do that by themselves, and with the Web Animations API measure with `getBoundingClientRect()` first, as `flip()` does. Never lock the page until something is over.

**One plate for messages.** Three messages in a row are one plate that changes its words and its size, not a pile.

**A new theme comes in as one picture.** `theme('dark')` in `hifi.js` changes all of it in one frame. Without it, every part fades at its own speed for 300ms.

## Dragging

Wherever there is an order, people can drag to change it.

- It starts after 5px, so a press stays a press. The thing goes into the hand: scale 1.06, a deeper shadow, and it leans up to 14° into the way it moves, following 0.42 of the distance in every frame.
- Its place stays open as an empty socket as big as itself. The others glide aside while it moves.
- It comes down in 100 to 210ms, depending on how far, on exactly the pixel where it stays.
- Escape puts it back. Alt with an arrow key does the same as dragging. An Undo comes with the message after it.
- With `transform` on one copy over the page, never by changing `left` and `top` of the real one.

## Frames to look at

The first and last frame are always right. Look at the others: in Chrome use the Animations panel at 10%, or in a test take pictures at 0, 40, 80, 120 and 200ms.

- The first frame of a window: is there an empty or white one?
- Does a scroll bar come and go while something changes its height? Measure after the change, or use `overflow: hidden` on the way.
- A list on its first load: do rows with pictures or dots come later than the others?
- A busy computer loses the first frames. Start the animation when the thing is drawn: pause it, wait for two `requestAnimationFrame`, then play it.
- `content-visibility`, a changed `key` in React or a `{#if}` that makes a new element: did the way out or in get lost?

## Reduced motion

Things change without a way in between. A lamp still goes on, and a window is there at once or fades. What runs without end, such as a ring that says it is busy, may go on slowly (4s a turn).

## Sound

Optional, and off until somebody turns it on, with a volume in the settings. Only a sound that people asked for, such as the bell of a timer, is on from the start. `assets/sound.js` has the keys of an amplifier: `play.press()`, `play.tap()`, `play.tick(step)`, `play.flip(on)`, `play.slide()`. Set `sound.volume` (0 to 10).

- A sound belongs to what the hand did, in the same frame. Nothing makes a sound by itself, except when something long is done or went wrong.
- What you hear most is the quietest.
- Two presses never sound exactly the same: each one is a few percent off, as with a real key.
- Up is on and higher, down is off and lower.

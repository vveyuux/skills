# Layouts

This style is a material, not a floor plan. Wood can be a chair or a boat, and these keys, wells and lamps can be a phone screen, a website or a cockpit of forty faders. So the layout comes from what people do on the page, and the material comes after.

## Find yours

1. **What do people look at most?** A photo, a text, the next departure, twenty repairs. It gets the most room and the best place. Everything else is smaller and lies around it.
2. **What do they touch most, and with what?** A thumb wants it at the bottom of a phone. A mouse wants it beside the thing it changes. Hands with flour on them want it big.
3. **How long do they stay?** A glance: one thing, very large. A minute: one column, from top to bottom. All day: fill the window, keep everything in reach, and let nothing move by itself.
4. **Draw it in gray boxes first,** with no style at all. If it works like that, it will work in this material. If it doesn't, no lamp will save it.

Then place the depth. Ask of each box: does something lie in it (well), does it hold tools that belong together (panel), or is it just there (the desk, no box at all)? Most boxes in a sketch turn out to need no surface.

**Don't copy an example because it is there.** A panel with a list on the left, a knob on the right, beads and a big number below and a dock at the bottom is one layout, for one kind of app. If your sketch looks like that and your product isn't a list of things with one value each, begin again at 1.

## What the material does in each kind

| Kind | On the desk | Panel | Wells | What gets the dots or the light |
| --- | --- | --- | --- | --- |
| **List and detail** (`examples/list.html`) | what happened over time | one, around list and detail | the list | the count, the letter of each item |
| **Phone, one hand** (`examples/phone.html`) | nothing. The upper half is one display from edge to edge | one deck at the lower end, over the edge of the display | none | the display, which draws the values you set below |
| **Board** (`examples/board.html`) | the header, and the wells directly | none | one for each step | a count for each step, the first letter of who does it, and on each card what is wrong. The cards are the objects, so each looks different from the next |
| **Tool that fills the window** (`examples/editor.html`) | the work itself, in the middle, as large as it can be | one narrow one with the values, and what you work with in a box along the lower edge | none | a count and a chart of the work. Keys stay gray, so the work has the only color |
| **Website to read and scroll** (`examples/page.html`) | nearly everything: large words, plain links | none | none | one wide display that says something true right now, one number in beads, and one object you can change |
| **Settings, a form** | the title | one for each group, below each other | the fields | nothing, or one display that shows what the values do |
| **One task, one device** (a timer, a remote) | the object | one with its keys | none | the value |
| **Dashboard** | the one number that matters, large | one or two, with things of different sizes | none. Charts of beads lie on the desk, line charts are displays | only what is on or wrong. Never a grid of equal cards, each with a number and an arrow |
| **Calendar, timetable** | the days as columns, no box around each | none, or one for the chosen day | today | now: one thin lit line |
| **Messages** | the words of others, as plain text. Your own on a raised strip at the right | one, for the list of who wrote | the field to write in | who waits, and for how long. What you hand over to somebody is a ticket, not a line of text |
| **Table with many columns** | the filters | one around the table | none: the rows lie flat on the panel | a lamp in the state column. Lines between rows are fine here |
| **Long text** | the text, at 17 to 18px and 65 signs wide | none | code, and what you can type in | almost nothing. One key at the end |

Nothing here is a rule about where things go. It says what each surface is good for once you know.

## The way around

A dock at the bottom is right for an app with three to seven places that you change all the time. It is not a part of the style. Others are just as good:

- **Along the top:** plain links and one key, for a website. Segments, for two to five views of the same thing.
- **At the side:** a rail of icon keys, for tools. A column of words, for more than seven places. The current one is a key that stays down, and the others lie flat.
- **Nowhere:** one screen, one job. Most small apps need no way around.

## What stays the same in all of them

- The light from above, the same edge on every key, the same darkness in every well.
- A quiet body, and lit is on.
- One inked key in a place, and one object that people remember.
- Large words when the page is for reading: 36 to 60px for the title of a website, in the same sans at 500. Dots are for short signs and numbers, and a website can do with one display.
- Space. On a website the blocks are 80 to 120px apart, in a tool 10 to 16.
- On a phone: what you touch is 44px (`hifi.css` does that for its parts, so check the sizes you set yourself), reaches the lower edge, and respects `env(safe-area-inset-bottom)`.

## From wide to narrow

Don't shrink it: put it in another order. The thing people look at comes first, then what they touch, then the rest. Columns of a board go below each other, a rail lies down as a row, a side panel goes under the work. Panels lose their padding before text loses its size. A chart of beads keeps the size of its beads and shows fewer days. If it has to scale, use `round(…, 1px)` for the pitch, or the beads get oval.

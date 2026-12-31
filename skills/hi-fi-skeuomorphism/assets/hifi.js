// What the parts in hifi.css need to move. Plain DOM and no dependencies: use it as it is, or take what you need into your framework.

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)'
const GLIDE = 'cubic-bezier(0.5, 0, 0.15, 1)'
let count = 0 // for ids

/* ---------- Letters of dots ---------- */

// 5x7. Each number is one row, and its five bits are the dots from left to right.
const glyphs = {
  A: [14, 17, 17, 31, 17, 17, 17], B: [30, 17, 17, 30, 17, 17, 30], C: [14, 17, 16, 16, 16, 17, 14],
  D: [30, 17, 17, 17, 17, 17, 30], E: [31, 16, 16, 30, 16, 16, 31], F: [31, 16, 16, 30, 16, 16, 16],
  G: [14, 17, 16, 23, 17, 17, 15], H: [17, 17, 17, 31, 17, 17, 17], I: [14, 4, 4, 4, 4, 4, 14],
  J: [7, 2, 2, 2, 2, 18, 12], K: [17, 18, 20, 24, 20, 18, 17], L: [16, 16, 16, 16, 16, 16, 31],
  M: [17, 27, 21, 21, 17, 17, 17], N: [17, 17, 25, 21, 19, 17, 17], O: [14, 17, 17, 17, 17, 17, 14],
  P: [30, 17, 17, 30, 16, 16, 16], Q: [14, 17, 17, 17, 21, 18, 13], R: [30, 17, 17, 30, 20, 18, 17],
  S: [15, 16, 16, 14, 1, 1, 30], T: [31, 4, 4, 4, 4, 4, 4], U: [17, 17, 17, 17, 17, 17, 14],
  V: [17, 17, 17, 17, 17, 10, 4], W: [17, 17, 17, 21, 21, 21, 10], X: [17, 17, 10, 4, 10, 17, 17],
  Y: [17, 17, 17, 10, 4, 4, 4], Z: [31, 1, 2, 4, 8, 16, 31],
  0: [14, 17, 19, 21, 25, 17, 14], 1: [4, 12, 4, 4, 4, 4, 14], 2: [14, 17, 1, 2, 4, 8, 31],
  3: [31, 2, 4, 2, 1, 17, 14], 4: [2, 6, 10, 18, 31, 2, 2], 5: [31, 16, 30, 1, 1, 17, 14],
  6: [6, 8, 16, 30, 17, 17, 14], 7: [31, 1, 2, 4, 8, 8, 8], 8: [14, 17, 17, 14, 17, 17, 14],
  9: [14, 17, 17, 15, 1, 2, 12], '.': [0, 0, 0, 0, 0, 0, 4], ',': [0, 0, 0, 0, 4, 4, 8], ':': [0, 0, 4, 0, 4, 0, 0],
  '/': [0, 1, 2, 4, 8, 16, 0], '-': [0, 0, 0, 14, 0, 0, 0], '+': [0, 4, 4, 31, 4, 4, 0], '%': [24, 25, 2, 4, 8, 19, 3],
  '!': [4, 4, 4, 4, 4, 0, 4], '?': [14, 17, 1, 2, 4, 0, 4], '&': [12, 18, 20, 8, 21, 18, 13], "'": [4, 4, 8, 0, 0, 0, 0],
  '#': [10, 10, 31, 10, 31, 10, 10], '°': [12, 18, 18, 12, 0, 0, 0], '×': [0, 17, 10, 4, 10, 17, 0], $: [4, 15, 20, 14, 5, 30, 4], '€': [7, 8, 30, 8, 30, 8, 7], '£': [6, 9, 8, 28, 8, 8, 31], ' ': [0, 0, 0, 0, 0, 0, 0],
}

/**
 * A word as two path strings, the dots that are on and those that are off, on a grid with 10 units between dots.
 * Nothing when a sign is missing (accents, Thai, Japanese…): show such a word in the normal font.
 */
export function spell(text) {
  const signs = [...String(text).toUpperCase()]
  if (!signs.length || !signs.every((sign) => sign in glyphs)) return
  let on = ''
  let off = ''
  signs.forEach((sign, n) => {
    for (let i = 0; i < 35; i++) {
      const [row, column] = [Math.floor(i / 5), i % 5]
      const dot = `M${5 + (n * 6 + column) * 10} ${5 + row * 10}h.01`
      if ((glyphs[sign][row] >> (4 - column)) & 1) on += dot
      else off += dot
    }
  })
  return { on, off, width: signs.length * 60 - 10, height: 70 }
}

/**
 * An svg of a word in dots, or a text node with the word where the dots can't write it. `unlit` also shows the dots that are off, as a display does.
 * `shine` makes beads of them, for one big number. One path for all dots: a circle for each makes a long list slow.
 */
export function dots(text, { size = 21, unlit = false, shine = false, label = String(text) } = {}) {
  const word = spell(text)
  if (!word) return document.createTextNode(text)
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  const set = { class: size < 18 ? 'hf-dots tight' : 'hf-dots', viewBox: `0 0 ${word.width} ${word.height}`, height: size, width: (size * word.width) / word.height, role: 'img', 'aria-label': label }
  for (const [name, value] of Object.entries(set)) svg.setAttribute(name, value)
  for (const kind of unlit ? ['off', 'on'] : ['on']) {
    const path = document.createElementNS(svg.namespaceURI, 'path')
    path.setAttribute('class', kind)
    path.setAttribute('d', word[kind])
    svg.append(path)
  }
  if (shine) {
    // One bead, which the grid repeats under every dot.
    const id = `hf-bead-${++count}`
    const made = new DOMParser().parseFromString(
      `<svg xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="${id}-light" cx=".36" cy=".26" r=".42"><stop stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="${id}-dark" x2="0" y2="1"><stop offset=".45" stop-opacity="0"/><stop offset="1" stop-opacity=".26"/></linearGradient><pattern id="${id}" width="10" height="10" patternUnits="userSpaceOnUse"><path style="stroke:none;fill:currentColor" d="M0 0h10v10H0z"/><path style="stroke:none;fill:url(#${id}-dark)" d="M0 0h10v10H0z"/><path style="stroke:none;fill:url(#${id}-light)" d="M0 0h10v10H0z"/></pattern></defs></svg>`,
      'image/svg+xml',
    )
    svg.prepend(document.importNode(made.documentElement.firstElementChild, true))
    svg.querySelector('.on').style.stroke = `url(#${id})`
  }
  return svg
}

/* ---------- Beads and lights on a canvas ---------- */

/** Makes a canvas as sharp as the screen, and gives its pen in CSS pixels. Call it again when its size changes. */
export function pen(canvas) {
  const sharp = devicePixelRatio || 1
  canvas.width = Math.round(canvas.clientWidth * sharp)
  canvas.height = Math.round(canvas.clientHeight * sharp)
  const it = canvas.getContext('2d')
  it.scale(sharp, sharp)
  return it
}

const stamps = new Map()
/**
 * One bead, or one light with its glow, drawn once for each color and then stamped: `pen.drawImage(stamp('#3d6df2'), x, y, 15, 15)`.
 * Thousands of them are fine. A `light` is as big as half of its picture, as the glow needs the room around it.
 */
export function stamp(color, light = false) {
  const key = `${light} ${color}`
  if (stamps.has(key)) return stamps.get(key)
  const size = 64
  const canvas = Object.assign(document.createElement('canvas'), { width: size, height: size })
  const it = canvas.getContext('2d')
  const disc = (fill, r) => {
    it.fillStyle = fill
    it.beginPath()
    it.arc(size / 2, size / 2, r, 0, 7)
    it.fill()
  }
  const fade = (gradient, ...stops) => (stops.forEach(([at, paint]) => gradient.addColorStop(at, paint)), gradient)
  if (light) {
    it.globalAlpha = 0.34
    disc(color, 32)
    it.globalCompositeOperation = 'destination-in'
    it.globalAlpha = 1
    disc(fade(it.createRadialGradient(32, 32, 12, 32, 32, 32), [0, '#000'], [1, 'rgb(0 0 0 / 0)']), 32)
    it.globalCompositeOperation = 'source-over'
    disc(color, 16)
    disc(fade(it.createRadialGradient(32, 32, 0, 32, 32, 16), [0, 'rgb(255 255 255 / 0.4)'], [1, 'rgb(255 255 255 / 0)']), 16)
  } else {
    disc(color, 32)
    disc(fade(it.createLinearGradient(0, 27, 0, 64), [0, 'rgb(0 0 0 / 0)'], [1, 'rgb(0 0 0 / 0.3)']), 32)
    disc(fade(it.createRadialGradient(26, 15, 0, 26, 15, 28), [0, 'rgb(255 255 255 / 0.66)'], [1, 'rgb(255 255 255 / 0)']), 32)
  }
  stamps.set(key, canvas)
  return canvas
}

/* ---------- Knob ---------- */

/**
 * Brings a .hf-knob to life: drag around it, use the arrows, or the wheel once it has the focus, so it never takes a scroll of the page.
 * Its values come from the aria attributes of the dial. `onchange(value)` runs for every step, and `says(value)` is what a screen reader says.
 * Returns a function that sets the value from outside. `knob(root, set, { step: 5, says: (it) => `${it} degrees` })`
 */
export function knob(root, onchange = () => {}, { step = 1, says } = {}) {
  const SWEEP = 270 // degrees, with the gap at the bottom
  const dial = root.querySelector('[role="slider"]')
  const [min, max] = [Number(dial.ariaValueMin), Number(dial.ariaValueMax)]
  const turn = (value) => ((value - min) / (max - min) - 0.5) * SWEEP
  const steps = Math.round((max - min) / step)
  const gaps = steps > 15 ? 14 : steps // more lights than that are only noise
  const at = (i) => min + ((max - min) * i) / gaps
  const ticks = Array.from({ length: gaps + 1 }, (_, i) => {
    const tick = document.createElement('i')
    tick.className = 'hf-tick'
    tick.style.setProperty('--hf-at', `${turn(at(i))}deg`)
    root.prepend(tick)
    return tick
  })
  let now

  // One value turns the hand and lights the ring, so they can't drift apart.
  function show(value) {
    now = Math.min(max, Math.max(min, min + Math.round((value - min) / step) * step))
    dial.ariaValueNow = String(now)
    if (says) dial.ariaValueText = says(now)
    dial.style.setProperty('--hf-turn', `${turn(now)}deg`)
    ticks.forEach((tick, i) => tick.classList.toggle('on', !!now && at(i) <= now)) // nothing burns at 0
  }
  function set(value) {
    const was = now
    show(value)
    if (now !== was) onchange(now)
  }
  show(Number(dial.ariaValueNow))

  dial.addEventListener('pointerdown', (e) => {
    if (e.button) return
    dial.setPointerCapture(e.pointerId)
  })
  dial.addEventListener('pointermove', (e) => {
    if (!dial.hasPointerCapture(e.pointerId)) return
    const box = dial.getBoundingClientRect()
    const degrees = (Math.atan2(e.clientX - box.left - box.width / 2, box.top + box.height / 2 - e.clientY) * 180) / Math.PI
    if (Math.abs(degrees) < 155) set(min + (degrees / SWEEP + 0.5) * (max - min)) // the gap belongs to neither end
  })
  let rolled = 0
  dial.addEventListener(
    'wheel',
    (e) => {
      if (document.activeElement !== dial) return
      e.preventDefault()
      rolled += e.deltaY
      if (Math.abs(rolled) < 30) return
      set(now - Math.sign(rolled) * step)
      rolled = 0
    },
    { passive: false },
  )
  dial.addEventListener('keydown', (e) => {
    const next = { ArrowUp: now + step, ArrowRight: now + step, ArrowDown: now - step, ArrowLeft: now - step, PageUp: now + 3 * step, PageDown: now - 3 * step, Home: min, End: max }[e.key]
    if (next === undefined) return
    e.preventDefault()
    set(next)
  })
  return show
}

/* ---------- Lists ---------- */

/**
 * Changes a list and lets the rows that stay glide to their new place, from wherever they are right now. New ones rise.
 * `flip(list, () => list.append(row))`. With more lists, a row can go from one to another: `flip([one, two], change)`.
 */
export function flip(lists, change) {
  const rows = () => [lists].flat().flatMap((list) => [...list.children])
  const was = new Map(rows().map((row) => [row, row.getBoundingClientRect()]))
  change()
  if (still()) return
  for (const row of rows()) for (const motion of row.getAnimations()) if (motion.id === 'flip') motion.cancel()
  for (const row of rows()) {
    const [from, to] = [was.get(row), row.getBoundingClientRect()]
    if (!from) row.animate([{ opacity: 0, transform: 'translateY(12px)' }, {}], { id: 'flip', duration: 260, delay: 90, easing: EASE, fill: 'backwards' })
    else if (from.left !== to.left || from.top !== to.top) row.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` }, {}], { id: 'flip', duration: 300, easing: GLIDE })
  }
}

/* ---------- Theme ---------- */

/** 'light', 'dark', or '' for that of the system. All of it changes in one frame, not each part at its own speed. */
export function theme(name) {
  const root = document.documentElement
  root.dataset.still = ''
  root.dataset.theme = name
  requestAnimationFrame(() => requestAnimationFrame(() => delete root.dataset.still))
}

/* ---------- Windows ---------- */

/** Closes a .hf-dialog the way it came. */
export async function leave(dialog) {
  dialog.dataset.leaving = ''
  await Promise.allSettled(dialog.getAnimations().map((motion) => motion.finished))
  delete dialog.dataset.leaving
  dialog.close()
}

/** Opens one, and lets Escape and a press beside it close it the same way. */
export function show(dialog) {
  dialog.oncancel = (e) => (e.preventDefault(), leave(dialog))
  dialog.onpointerdown = (e) => e.target === dialog && !inside(dialog, e) && leave(dialog)
  dialog.showModal()
}

const inside = (node, { clientX: x, clientY: y }) => {
  const box = node.getBoundingClientRect()
  return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom
}

/* ---------- Messages ---------- */

const MARKS = { good: 'M3.5 8.5l3 3 6-7', bad: 'M8 3v6M8 12.600v.01' }
let up // the message that is there
let timer

/**
 * One plate at a time. A message that comes while another is up changes the words on the same plate, which grows or shrinks to fit.
 * `toast('Saved')`, `toast('No water', { kind: 'bad' })`. For an undo: `{ act: { label: 'Undo', run } }`.
 */
export function toast(text, { kind = 'good', act, lasts = act ? 8000 : 4000 } = {}) {
  let place = document.querySelector('.hf-toasts')
  if (!place) {
    place = document.createElement('div')
    place.className = 'hf-toasts'
    place.role = 'status'
    document.body.append(place)
  }
  const old = up?.isConnected && !up.dataset.leaving ? up : undefined
  const from = old?.getBoundingClientRect()
  const next = document.createElement('div')
  next.className = 'hf-toast'
  next.innerHTML = `<i class="plate"></i><span class="hf-seal ${kind === 'bad' ? 'bad' : ''}" aria-hidden="true">
    <svg class="ring" viewBox="0 0 52 52"><mask id="hf-left-${++count}"><circle class="left" cx="26" cy="26" r="23.5" pathLength="48" style="animation-duration:${Number(lasts)}ms"/></mask><circle class="dots" cx="26" cy="26" r="23.5" pathLength="48" mask="url(#hf-left-${count})"/></svg>
    <svg viewBox="0 0 16 16" width="15" height="15"><path d="${MARKS[kind] ?? MARKS.good}"/></svg></span><span class="text"></span>`
  next.querySelector('.text').textContent = text
  if (act) {
    const button = document.createElement('button')
    button.className = 'hf-button'
    button.textContent = act.label
    button.onclick = () => (act.run(), away(next))
    next.append(button)
  }
  if (old) old.replaceWith(next)
  else place.append(next)
  up = next
  clearTimeout(timer)
  timer = setTimeout(away, lasts, next)

  if (still()) return
  if (!from) return void next.animate([{ opacity: 0, transform: 'translateY(22px) scale(0.95)' }, { opacity: 1, offset: 0.5 }, {}], { duration: 340, easing: EASE })
  const to = next.getBoundingClientRect()
  // It stands still at its corner, wherever .hf-toasts is. Only the other edges move.
  next.querySelector('.plate').animate({ inset: [`${from.top - to.top}px ${to.right - from.right}px ${to.bottom - from.bottom}px ${from.left - to.left}px`, '0px'] }, { duration: 300, easing: GLIDE })
  next.querySelector('.hf-seal').animate({ transform: [`translateX(${from.left - to.left}px)`, 'none'] }, { duration: 300, easing: GLIDE })
  for (const part of next.querySelectorAll('.text, .hf-button')) part.animate({ opacity: [0, 1] }, { duration: 200, delay: 70, easing: 'ease-out', fill: 'backwards' })
}

async function away(node) {
  if (!node.isConnected || node.dataset.leaving) return
  node.dataset.leaving = 'true'
  await node.animate([{}, { opacity: 0, transform: 'translateY(22px) scale(0.95)' }], { duration: still() ? 0 : 200, easing: 'ease-in', fill: 'forwards' }).finished
  node.remove()
}

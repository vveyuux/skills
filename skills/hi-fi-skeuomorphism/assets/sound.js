// The keys of an amplifier, made on the spot: there are no files to load. Off until `volume` is more than 0, so let people turn it on.
// Each sound is what a real key does: a short burst of noise where two things meet, and a low tone for the weight behind it.

let audio
let noise
export const sound = { volume: 0 } // 0 to 10. 5 is right for most

/** Swells for a moment and dies away. Lengths are in seconds. */
function ring(source, last, after, length, loud, rise) {
  const start = audio.currentTime + after
  const gain = new GainNode(audio, { gain: 0 })
  gain.gain.setValueAtTime(0, start)
  gain.gain.linearRampToValueAtTime(loud * (sound.volume / 5) ** 2, start + rise)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + rise + length)
  last.connect(gain).connect(audio.destination)
  source.start(start)
  source.stop(start + rise + length)
}

/** No two presses of a real thing sound the same. */
const sway = (most) => 1 + (Math.random() * 2 - 1) * most

/** Browsers only allow sound after a press, so all of these are called from one. */
function ready() {
  if (!sound.volume) return false
  audio ??= new AudioContext()
  if (audio.state === 'suspended') audio.resume()
  if (!noise) {
    noise = audio.createBuffer(1, audio.sampleRate / 2, audio.sampleRate)
    noise.getChannelData(0).forEach((_, i, all) => (all[i] = Math.random() * 2 - 1))
  }
  return true
}

/** One thing hits or brushes another. A higher `focus` rings more. */
function hit(pitch, focus, length, loud, after = 0, to = pitch, rise = 0.001) {
  const start = audio.currentTime + after
  const by = sway(0.04)
  const source = new AudioBufferSourceNode(audio, { buffer: noise, loop: true, loopStart: Math.random() * 0.2 })
  const filter = new BiquadFilterNode(audio, { type: 'bandpass', Q: focus })
  filter.frequency.setValueAtTime(pitch * by, start)
  filter.frequency.exponentialRampToValueAtTime(to * by, start + rise + length)
  ring(source, source.connect(filter), after, length, loud, rise)
}

/** The weight: a low tone that falls. */
function thud(pitch, to, length, loud, after = 0) {
  const start = audio.currentTime + after
  const by = sway(0.012)
  const tone = new OscillatorNode(audio)
  tone.frequency.setValueAtTime(pitch * by, start)
  tone.frequency.exponentialRampToValueAtTime(to * by, start + length)
  ring(tone, tone, after, length, loud, 0.0015)
}

const sounds = {
  /** A key goes in. The quietest, as it is heard the most. */
  press: () => (thud(175, 85, 0.07, 0.105), hit(1100, 0.7, 0.02, 0.075)),
  /** It comes back. */
  tap: () => (thud(250, 190, 0.03, 0.055), hit(2100, 1, 0.013, 0.08)),
  /** One tooth of a knob, higher as it goes up. */
  tick: (step = 0) => (hit(2000 + step * 80, 6, 0.013, 0.72), hit(4400, 1.5, 0.005, 0.22)),
  /** A switch: two hits, going up when it is on and down when it is off. */
  flip(on) {
    if (on) thud(190, 95, 0.06, 0.17), hit(1300, 0.8, 0.018, 0.15), thud(330, 250, 0.045, 0.12, 0.055), hit(2500, 1.4, 0.016, 0.15, 0.055)
    else thud(300, 220, 0.035, 0.09), hit(2300, 1.4, 0.014, 0.12), thud(150, 75, 0.08, 0.2, 0.055), hit(900, 0.8, 0.02, 0.14, 0.055)
  },
  /** Something slides along and falls into place. */
  slide: () => (hit(900, 0.7, 0.11, 0.05, 0, 1500, 0.05), thud(205, 115, 0.05, 0.16, 0.12), hit(1700, 1, 0.014, 0.12, 0.12)),
}

export const play = Object.fromEntries(Object.entries(sounds).map(([name, make]) => [name, (...how) => void (ready() && make(...how))]))

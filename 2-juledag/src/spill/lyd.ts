// Små lydeffekter laget direkte i nettleseren (Web Audio). Ingen lydfiler, ingen nett.
let ctx: AudioContext | null = null
let paa = true
export const settLyd = (v: boolean) => { paa = v }

function k(): AudioContext | null {
  if (!paa) return null
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch { return null }
}

function tone(f: number, start: number, lengde: number, styrke = 0.12, type: OscillatorType = 'triangle', til?: number) {
  const c = k()
  if (!c) return
  const t = c.currentTime + start
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(f, t)
  if (til) o.frequency.exponentialRampToValueAtTime(til, t + lengde)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(styrke, t + 0.012)
  g.gain.exponentialRampToValueAtTime(0.0001, t + lengde)
  o.connect(g).connect(c.destination)
  o.start(t)
  o.stop(t + lengde + 0.05)
}
const bjelle = (f: number, s: number, v = 0.1) => { tone(f, s, 1.1, v, 'sine'); tone(f * 2.76, s, 0.5, v * 0.35, 'sine') }

export const lyd = {
  start: () => [523, 659, 784, 1047, 1319].forEach((f, i) => bjelle(f, i * 0.1)),
  aapne: () => { tone(220, 0, 0.35, 0.1, 'sine', 660); bjelle(880, 0.22, 0.07) },
  fasit: () => [392, 523, 659, 784].forEach((f, i) => tone(f, i * 0.07, 0.5, 0.09)),
  riktig: () => { bjelle(784, 0); bjelle(1175, 0.11) },
  feil: () => { tone(196, 0, 0.28, 0.11, 'sawtooth', 165); tone(147, 0.2, 0.42, 0.11, 'sawtooth', 110) },
  dobbel: () => { for (let i = 0; i < 8; i++) tone(i % 2 ? 988 : 740, i * 0.09, 0.14, 0.09, 'square'); bjelle(1480, 0.75, 0.12) },
  leder: () => [659, 880, 1319].forEach((f, i) => bjelle(f, 0.25 + i * 0.09, 0.07)),
  tikk: (siste: boolean) => tone(siste ? 1175 : 740, 0, 0.09, siste ? 0.14 : 0.06, 'square'),
  tidenUte: () => { tone(294, 0, 0.5, 0.14, 'sawtooth'); tone(220, 0.35, 0.9, 0.14, 'sawtooth') },
  vinner: () => [523, 523, 523, 698, 880, 784, 698, 880, 1047].forEach((f, i) => {
    const s = [0, 0.14, 0.28, 0.42, 0.62, 0.82, 0.96, 1.1, 1.3][i]
    tone(f, s, i === 8 ? 1.4 : 0.32, 0.12, 'triangle'); tone(f / 2, s, i === 8 ? 1.4 : 0.32, 0.06, 'sawtooth')
  }),
}

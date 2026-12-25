import { SPORSMAL } from '../data/sporsmal'

export type Skjerm = 'start' | 'oppsett' | 'brett' | 'sporsmal' | 'finale' | 'vinner'
export type Fase = 'dobbel' | 'sporsmal' | 'fasit' | 'poeng'
export type FinaleFase = 'innsats' | 'sporsmal' | 'fasit'

/** Én poengregistrering. Nyeste linje per (luke, deltaker) gjelder, så samme luke kan aldri telle dobbelt. */
export interface Registrering { luke: string; deltaker: number; poeng: number }
export interface Aktiv { id: string; fase: Fase; deltaker: number | null; innsats: number; hint: boolean; /** Hvor mange som har meldt pass */ pass: number }

export interface Tilstand {
  versjon: 1
  skjerm: Skjerm
  modus: 'individuell' | 'lag'
  spillere: string[]
  antallLag: 2 | 3
  lagnavn: string[]
  /** Hvilket lag spiller nr. i er på */
  lagFor: number[]
  brukte: string[]
  /** Hvem som velger neste luke (går på omgang) */
  tur: number
  aktiv: Aktiv | null
  /** Forrige luke, så verten kan rette poeng i etterkant */
  siste: Aktiv | null
  logg: Registrering[]
  finale: { fase: FinaleFase; innsats: number[] }
  kaosNr: number
  kaosBrukt: number[]
  lydPaa: boolean
}

export const NOKKEL = 'jule-jeopardy-egne-spillere'

export const MAKS_SPILLERE = 8

export const nyTilstand = (): Tilstand => ({
  versjon: 1, skjerm: 'start', modus: 'individuell',
  spillere: [],
  antallLag: 2, lagnavn: ['Lag Rudolf', 'Lag Pepperkake', 'Lag Snømann'], lagFor: [],
  brukte: [], tur: 0, aktiv: null, siste: null, logg: [], finale: { fase: 'innsats', innsats: [] },
  kaosNr: 0, kaosBrukt: [], lydPaa: true,
})

export function lastTilstand(): Tilstand {
  try {
    const raa = localStorage.getItem(NOKKEL)
    if (raa) {
      const t = JSON.parse(raa) as Tilstand
      const gyldig = t.versjon === 1 && Array.isArray(t.logg) && Array.isArray(t.brukte) && Array.isArray(t.spillere) && t.lagFor?.length === t.spillere.length
      const aktivFinnes = !t.aktiv || SPORSMAL.some((s) => s.id === t.aktiv!.id)
      if (gyldig && aktivFinnes) return { ...nyTilstand(), ...t }
    }
  } catch { /* ødelagt eller utilgjengelig lagring: start friskt */ }
  return nyTilstand()
}

export function lagreTilstand(t: Tilstand) {
  try { localStorage.setItem(NOKKEL, JSON.stringify(t)) } catch { /* spillet virker også uten lagring */ }
}

export const deltakere = (t: Tilstand) =>
  t.modus === 'individuell' ? t.spillere : t.lagnavn.slice(0, t.antallLag)

export const medlemmer = (t: Tilstand, lag: number) => t.spillere.filter((_, i) => t.lagFor[i] === lag)

/** Hva hver deltaker har fått på en bestemt luke (undefined = ikke registrert) */
export function paaLuke(t: Tilstand, luke: string): Record<number, number> {
  const r: Record<number, number> = {}
  for (const l of t.logg) if (l.luke === luke) r[l.deltaker] = l.poeng
  return r
}

export function poengsummer(t: Tilstand, utenLuke?: string): number[] {
  const gjeldende = new Map<string, Registrering>()
  for (const l of t.logg) gjeldende.set(`${l.luke}|${l.deltaker}`, l)
  const sum = deltakere(t).map(() => 0)
  for (const l of gjeldende.values()) if (l.luke !== utenLuke && l.deltaker < sum.length) sum[l.deltaker] += l.poeng
  return sum
}

/** Alle kan satse, også de som ligger på null eller minus */
export const maksInnsats = (poeng: number) => Math.max(poeng, 500)
export const startet = (t: Tilstand) => t.brukte.length > 0 || t.logg.length > 0 || t.aktiv !== null || t.skjerm === 'finale' || t.skjerm === 'vinner'
/** Hvem som skal svare nå. null = alle har meldt pass */
export const svarer = (t: Tilstand, a: Aktiv): number | null => {
  const n = deltakere(t).length
  if (a.deltaker !== null) return a.deltaker
  return a.pass >= n ? null : (t.tur + a.pass) % n
}
export const alleBrukt = (t: Tilstand) => SPORSMAL.every((s) => t.brukte.includes(s.id))

export type Handling =
  | { type: 'gaaTil'; skjerm: Skjerm }
  | { type: 'oppsett'; endring: Partial<Pick<Tilstand, 'modus' | 'spillere' | 'antallLag' | 'lagnavn' | 'lagFor'>> }
  | { type: 'aapne'; id: string }
  | { type: 'satsDobbel'; deltaker: number; innsats: number }
  | { type: 'fase'; fase: Fase }
  | { type: 'hint' }
  | { type: 'pass'; antall: number }
  | { type: 'registrer'; luke: string; deltaker: number; poeng: number }
  | { type: 'angre' }
  | { type: 'tilBrettet' }
  | { type: 'rettForrige' }
  | { type: 'startFinale' }
  | { type: 'finaleInnsats'; deltaker: number; innsats: number }
  | { type: 'finaleFase'; fase: FinaleFase }
  | { type: 'kaos'; valgt: number; tom: boolean }
  | { type: 'lyd' }
  | { type: 'nyttSpill' }

export function reduser(t: Tilstand, h: Handling): Tilstand {
  switch (h.type) {
    case 'gaaTil': return { ...t, skjerm: h.skjerm }
    case 'oppsett': return startet(t) ? t : { ...t, ...h.endring }
    case 'aapne': {
      const s = SPORSMAL.find((x) => x.id === h.id)
      if (!s || t.brukte.includes(h.id) || t.aktiv) return t
      return { ...t, skjerm: 'sporsmal', aktiv: { id: h.id, fase: s.dobbel ? 'dobbel' : 'sporsmal', deltaker: null, innsats: s.poeng, hint: false, pass: 0 } }
    }
    case 'satsDobbel':
      if (t.aktiv?.fase !== 'dobbel') return t
      return { ...t, aktiv: { ...t.aktiv, fase: 'sporsmal', deltaker: h.deltaker, innsats: h.innsats } }
    case 'fase': return t.aktiv ? { ...t, aktiv: { ...t.aktiv, fase: h.fase } } : t
    case 'hint': return t.aktiv ? { ...t, aktiv: { ...t.aktiv, hint: true } } : t
    case 'pass': return t.aktiv?.fase === 'sporsmal' ? { ...t, aktiv: { ...t.aktiv, pass: Math.max(0, Math.min(deltakere(t).length, h.antall)) } } : t
    case 'registrer': {
      const naa = paaLuke(t, h.luke)[h.deltaker] ?? 0
      if (naa === h.poeng) return t
      return { ...t, logg: [...t.logg, { luke: h.luke, deltaker: h.deltaker, poeng: h.poeng }] }
    }
    case 'angre': return { ...t, logg: t.logg.slice(0, -1) }
    case 'tilBrettet':
      if (!t.aktiv) return { ...t, skjerm: 'brett' }
      return { ...t, skjerm: 'brett', aktiv: null, tur: t.brukte.includes(t.aktiv.id) ? t.tur : (t.tur + 1) % deltakere(t).length, brukte: t.brukte.includes(t.aktiv.id) ? t.brukte : [...t.brukte, t.aktiv.id], siste: t.aktiv }
    case 'rettForrige': {
      const siste = t.siste
      return siste && !t.aktiv ? { ...t, skjerm: 'sporsmal', aktiv: { ...siste, fase: 'poeng' } } : t
    }
    case 'startFinale': {
      const sum = poengsummer(t, 'finale')
      return { ...t, skjerm: 'finale', aktiv: null, finale: { fase: 'innsats', innsats: sum.map(() => 0) } }
    }
    case 'finaleInnsats': {
      if (t.finale.fase !== 'innsats') return t
      const maks = maksInnsats(poengsummer(t, 'finale')[h.deltaker])
      const v = Math.min(maks, Math.max(0, Math.round(h.innsats) || 0))
      return { ...t, finale: { ...t.finale, innsats: t.finale.innsats.map((x, i) => (i === h.deltaker ? v : x)) } }
    }
    case 'finaleFase': return { ...t, finale: { ...t.finale, fase: h.fase } }
    case 'kaos': return { ...t, kaosNr: t.kaosNr + 1, kaosBrukt: h.tom ? [h.valgt] : [...t.kaosBrukt, h.valgt] }
    case 'lyd': return { ...t, lydPaa: !t.lydPaa }
    case 'nyttSpill': {
      const n = nyTilstand()
      return { ...n, modus: t.modus, spillere: t.spillere, antallLag: t.antallLag, lagnavn: t.lagnavn, lagFor: t.lagFor, lydPaa: t.lydPaa }
    }
  }
}

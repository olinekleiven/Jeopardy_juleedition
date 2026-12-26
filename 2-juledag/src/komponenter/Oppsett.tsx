import { useRef, useState, type Dispatch } from 'react'
import { ArrowLeft, Play, Plus, User, Users, X } from 'lucide-react'
import { lyd } from '../spill/lyd'
import { maksSpillere, type Handling, type Tilstand } from '../spill/tilstand'

export default function Oppsett({ t, send }: { t: Tilstand; send: Dispatch<Handling> }) {
  const endre = (endring: Extract<Handling, { type: 'oppsett' }>['endring']) => send({ type: 'oppsett', endring })
  const lag = Array.from({ length: t.antallLag }, (_, i) => i)
  const tomtLag = t.modus === 'lag' && lag.some((l) => !t.lagFor.includes(l))
  const settAntall = (n: 2 | 3) => endre({ antallLag: n, lagFor: t.lagFor.map((_, i) => i % n) })
  const [nytt, setNytt] = useState('')
  const felt = useRef<HTMLInputElement>(null)
  const renset = t.spillere.map((s) => s.trim())
  const maks = maksSpillere(t.modus)
  const fullt = t.spillere.length >= maks
  const finnes = (n: string, unntatt = -1) => renset.some((s, i) => i !== unntatt && s.toLowerCase() === n.trim().toLowerCase())
  const kanLeggeTil = nytt.trim() !== '' && !fullt && !finnes(nytt)

  const leggTil = () => {
    if (!kanLeggeTil) return
    endre({ spillere: [...t.spillere, nytt.trim()], lagFor: [...t.lagFor, t.spillere.length % t.antallLag] })
    setNytt('')
    lyd.riktig()
    felt.current?.focus()
  }
  const fjern = (i: number) => {
    endre({ spillere: t.spillere.filter((_, j) => j !== i), lagFor: t.lagFor.filter((_, j) => j !== i) })
    felt.current?.focus()
  }

  const beskjed =
    nytt.trim() && finnes(nytt) ? `${nytt.trim()} er allerede med. Bruk et annet navn.`
    : renset.some((n) => !n) ? 'En spiller mangler navn.'
    : renset.some((n, i) => finnes(n, i)) ? 'To spillere har samme navn.'
    : t.spillere.length > maks ? `Alle mot alle har plass til ${maks}. Velg lagspill, eller fjern noen.`
    : t.spillere.length < 2 ? 'Legg til minst to spillere for å starte.'
    : tomtLag ? 'Alle lag må ha minst én spiller.'
    : ''
  const kanStarte = t.spillere.length >= 2 && t.spillere.length <= maks && !tomtLag && renset.every((n, i) => n && !finnes(n, i))
  const start = () => {
    // Et navn som er skrevet, men ikke lagt til, skal ikke forsvinne i stillhet
    const med = kanLeggeTil ? [...renset, nytt.trim()] : renset
    endre({ spillere: med, lagFor: med.map((_, i) => t.lagFor[i] ?? i % t.antallLag), lagnavn: t.lagnavn.map((s, i) => s.trim() || `Lag ${i + 1}`) })
    lyd.start()
    send({ type: 'gaaTil', skjerm: 'brett' })
  }

  return (
    <div className={`oppsett ${t.modus === 'lag' ? 'lagmodus' : ''}`}>
      <h2 className="overskrift">Hvem spiller?</h2>
      <div className="modus" role="group" aria-label="Spillermodus">
        <button className={t.modus === 'individuell' ? 'valgt' : ''} aria-pressed={t.modus === 'individuell'} onClick={() => endre({ modus: 'individuell' })}><User /> Alle mot alle</button>
        <button className={t.modus === 'lag' ? 'valgt' : ''} aria-pressed={t.modus === 'lag'} onClick={() => endre({ modus: 'lag' })}><Users /> Lagspill</button>
      </div>

      {t.modus === 'lag' && (
        <div className="lagvalg">
          <div className="modus liten-modus" role="group" aria-label="Antall lag">
            <button className={t.antallLag === 2 ? 'valgt' : ''} aria-pressed={t.antallLag === 2} onClick={() => settAntall(2)}>To lag</button>
            <button className={t.antallLag === 3 ? 'valgt' : ''} aria-pressed={t.antallLag === 3} onClick={() => settAntall(3)}>Tre lag</button>
          </div>
          <div className="lagnavn">
            {lag.map((l) => (
              <label key={l} className={`lagfarge-${l}`}>
                <span>Lag {l + 1}</span>
                <input value={t.lagnavn[l]} maxLength={16} onChange={(e) => endre({ lagnavn: t.lagnavn.map((n, i) => (i === l ? e.target.value : n)) })} />
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Ikke <form>: skjemaer er sperret i forhåndsvisninger, og da skjer det ingenting */}
      <div className="ny-spiller">
        <input ref={felt} autoFocus value={nytt} maxLength={12} disabled={fullt} aria-label="Navn på ny spiller"
          placeholder={fullt ? `Fullt, maks ${maks} spillere` : 'Skriv et navn'} onChange={(e) => setNytt(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); leggTil() } }} />
        <button type="button" className="mellom gull" disabled={!kanLeggeTil} onClick={leggTil}><Plus /> Legg til</button>
      </div>

      <div className={`spillerliste ${t.spillere.length > 8 ? 'tett' : ''}`}>
        {t.spillere.map((navn, i) => (
          <div key={i} className="spillerkort">
            <button className="fjern" onClick={() => fjern(i)} aria-label={`Fjern ${navn || `spiller ${i + 1}`}`} title="Fjern"><X /></button>
            <input aria-label={`Navn på spiller ${i + 1}`} value={navn} maxLength={12} onChange={(e) => endre({ spillere: t.spillere.map((n, j) => (j === i ? e.target.value : n)) })} />
            {t.modus === 'lag' && (
              <div className="lagprikker" role="group" aria-label={`Lag for ${navn}`}>
                {lag.map((l) => (
                  <button key={l} className={`lagfarge-${l} ${t.lagFor[i] === l ? 'valgt' : ''}`} aria-pressed={t.lagFor[i] === l} aria-label={`${navn} på lag ${l + 1}`}
                    onClick={() => endre({ lagFor: t.lagFor.map((x, j) => (j === i ? l : x)) })}>{l + 1}</button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <p className="notis" role="status">{beskjed || `${t.spillere.length} spillere er med. De velger luke i denne rekkefølgen. Klikk på et navn for å endre det. Listen låses når første luke er åpnet.`}</p>

      <div className="rad">
        <button className="mellom" onClick={() => send({ type: 'gaaTil', skjerm: 'start' })}><ArrowLeft /> Tilbake</button>
        <button className="stor" disabled={!kanStarte} onClick={start}><Play /> Til brettet</button>
      </div>
    </div>
  )
}

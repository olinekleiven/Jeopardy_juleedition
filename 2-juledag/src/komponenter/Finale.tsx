import { useEffect, useState, type Dispatch } from 'react'
import { Check, Eye, Minus, Plus, Trophy, X } from 'lucide-react'
import { FINALE } from '../data/sporsmal'
import { lyd } from '../spill/lyd'
import { deltakere, maksInnsats, paaLuke, poengsummer, type Handling, type Tilstand } from '../spill/tilstand'

export default function Finale({ t, send }: { t: Tilstand; send: Dispatch<Handling> }) {
  const navn = deltakere(t)
  const { fase, innsats } = t.finale
  const base = poengsummer(t, 'finale')
  const satt = paaLuke(t, 'finale')

  if (fase === 'innsats') return (
    <section className="finale">
      <p className="dobbel-kat">Finalen handler om</p>
      <h2 className="dobbel-tittel">{FINALE.kategori}</h2>
      <p className="dobbel-tekst">Alle satser før spørsmålet vises. Riktig svar gir innsatsen, feil svar trekker den fra.</p>
      <div className={`delkort-rad antall-${navn.length}`}>
        {navn.map((n, i) => {
          const maks = maksInnsats(base[i])
          const sett = (v: number) => send({ type: 'finaleInnsats', deltaker: i, innsats: v })
          return (
            <div key={i} className="delkort satskort">
              <strong>{n}</strong>
              <div className="innsats liten-innsats">
                <button className="rund" aria-label={`Mindre innsats for ${n}`} disabled={innsats[i] <= 0} onClick={() => sett(innsats[i] - 100)}><Minus /></button>
                <output>{innsats[i]}</output>
                <button className="rund" aria-label={`Større innsats for ${n}`} disabled={innsats[i] >= maks} onClick={() => sett(innsats[i] + 100)}><Plus /></button>
              </div>
              <button className="alt" onClick={() => sett(maks)}>Alt: {maks}</button>
            </div>
          )
        })}
      </div>
      <button className="stor" onClick={() => { lyd.aapne(); send({ type: 'finaleFase', fase: 'sporsmal' }) }}>Vis finalespørsmålet</button>
    </section>
  )

  if (fase === 'sporsmal') return (
    <section className="finale">
      <p className="dobbel-kat">{FINALE.kategori}</p>
      <h2 className="finale-sporsmal">{FINALE.sporsmal}</h2>
      <Nedtelling sekunder={FINALE.sekunder} />
      <p className="notis">Skriv svaret på en lapp, så ingen kan tjuvlytte.</p>
      <VisFasit onVis={() => { lyd.fasit(); send({ type: 'finaleFase', fase: 'fasit' }) }} />
    </section>
  )

  const trykk = (i: number, p: number) => {
    const valgt = satt[i] !== undefined && satt[i] !== 0 && Math.sign(satt[i]) === Math.sign(p)
    if (valgt) lyd.tikk(false); else if (p > 0) lyd.riktig(); else lyd.feil()
    send({ type: 'registrer', luke: 'finale', deltaker: i, poeng: valgt ? 0 : p })
  }
  return (
    <section className="finale">
      <div className="fasit" role="status">
        <span className="fasit-merke">Fasit</span>
        <strong className="lang">{FINALE.fasit}</strong>
        <p>{FINALE.forklaring}</p>
      </div>
      <div className={`delkort-rad antall-${navn.length}`}>
        {navn.map((n, i) => (
          <div key={i} className={`delkort ${satt[i] > 0 ? 'pluss' : satt[i] < 0 ? 'minus' : ''}`}>
            <strong>{n}</strong>
            {innsats[i] === 0 ? <p className="notis">Satset ingenting</p> : (
              <>
                <button className="riktig" aria-pressed={satt[i] > 0} aria-label={`${n}: riktig, pluss ${innsats[i]}`} onClick={() => trykk(i, innsats[i])}><Check /> +{innsats[i]}</button>
                <button className="galt" aria-pressed={satt[i] < 0} aria-label={`${n}: feil, minus ${innsats[i]}`} onClick={() => trykk(i, -innsats[i])}><X /> −{innsats[i]}</button>
              </>
            )}
          </div>
        ))}
      </div>
      <button className="stor" onClick={() => send({ type: 'gaaTil', skjerm: 'vinner' })}><Trophy /> Kår vinneren</button>
    </section>
  )
}

function VisFasit({ onVis }: { onVis(): void }) {
  const [klar, setKlar] = useState(false)
  useEffect(() => { const id = setTimeout(() => setKlar(true), 1200); return () => clearTimeout(id) }, [])
  return <button className="stor" disabled={!klar} onClick={onVis}><Eye /> Vis fasit</button>
}

export function Nedtelling({ sekunder }: { sekunder: number }) {
  const [igjen, setIgjen] = useState(sekunder)
  useEffect(() => {
    const slutt = Date.now() + sekunder * 1000
    let sist = sekunder
    const id = setInterval(() => {
      const n = Math.max(0, Math.ceil((slutt - Date.now()) / 1000))
      if (n === sist) return
      sist = n
      setIgjen(n)
      if (n === 0) { lyd.tidenUte(); clearInterval(id) } else lyd.tikk(n <= 5)
    }, 100)
    return () => clearInterval(id)
  }, [sekunder])
  return (
    <div className={`klokke ${igjen <= 10 ? 'haster' : ''}`} role="timer" style={{ '--p': igjen / sekunder } as React.CSSProperties}>
      <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" /><circle cx="50" cy="50" r="45" pathLength="1" /></svg>
      <strong key={igjen}>{igjen || 'Ute!'}</strong>
    </div>
  )
}

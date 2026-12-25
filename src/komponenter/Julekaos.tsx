import { useState, type Dispatch } from 'react'
import { Dices, Timer } from 'lucide-react'
import { JULEKAOS } from '../data/julekaos'
import { lyd } from '../spill/lyd'
import { deltakere, paaLuke, type Handling, type Tilstand } from '../spill/tilstand'
import { Ramme } from './Dialoger'
import { Nedtelling } from './Finale'

const trekk = (brukt: number[]) => {
  const ledige = JULEKAOS.map((_, i) => i).filter((i) => !brukt.includes(i))
  const fra = ledige.length ? ledige : JULEKAOS.map((_, i) => i)
  return { valgt: fra[Math.floor(Math.random() * fra.length)], tom: ledige.length === 0 }
}

export default function Julekaos({ t, send, onLukk }: { t: Tilstand; send: Dispatch<Handling>; onLukk(): void }) {
  const [trukket, setTrukket] = useState(() => trekk(t.kaosBrukt))
  const [nr, setNr] = useState(t.kaosNr)
  const [klokke, setKlokke] = useState(false)
  const k = JULEKAOS[trukket.valgt]
  const luke = `kaos-${nr}`
  const satt = paaLuke(t, luke)
  const ferdig = () => send({ type: 'kaos', ...trukket })
  const neste = () => {
    ferdig()
    const brukt = trukket.tom ? [trukket.valgt] : [...t.kaosBrukt, trukket.valgt]
    setTrukket(trekk(brukt)); setNr(nr + 1); setKlokke(false); lyd.aapne()
  }
  return (
    <Ramme tittel="Julekaos" onLukk={() => { ferdig(); onLukk() }} klasse="kaos">
      <div key={nr} className="kaos-kort"><h3>{k.tittel}</h3><p>{k.tekst}</p></div>
      {k.sekunder && (klokke ? <Nedtelling key={nr} sekunder={k.sekunder} /> : <button className="mellom" onClick={() => setKlokke(true)}><Timer /> Start klokka: {k.sekunder} sek</button>)}
      <p className="notis">Klarte noen det? Gi 100 bonuspoeng:</p>
      <div className="velg-rad">
        {deltakere(t).map((n, i) => (
          <button key={i} className={`velg ${satt[i] > 0 ? 'valgt' : ''}`} aria-pressed={satt[i] > 0}
            onClick={() => { if (satt[i] > 0) lyd.tikk(false); else lyd.riktig(); send({ type: 'registrer', luke, deltaker: i, poeng: satt[i] > 0 ? 0 : 100 }) }}>{n}</button>
        ))}
      </div>
      <div className="rad"><button className="mellom" onClick={neste}><Dices /> Ny utfordring</button><button className="mellom gull" onClick={() => { ferdig(); onLukk() }}>Tilbake til brettet</button></div>
    </Ramme>
  )
}

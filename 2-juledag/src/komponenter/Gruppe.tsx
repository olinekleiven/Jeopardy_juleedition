import { useEffect, useRef, useState, type Dispatch } from 'react'
import { Clapperboard, Music, RefreshCw, SkipForward, Timer, Trophy, Vote } from 'lucide-react'
import { GRUPPECHALLENGER, GRUPPEPOENG } from '../data/gruppechallenge'
import { lyd } from '../spill/lyd'
import { deltakere, paaLuke, type Handling, type Tilstand } from '../spill/tilstand'
import { Nedtelling } from './Finale'
import Kategori from './Kategori'

export default function Gruppe({ t, send }: { t: Tilstand; send: Dispatch<Handling> }) {
  const c = GRUPPECHALLENGER[t.gruppeNr % GRUPPECHALLENGER.length]
  const navn = deltakere(t)
  const luke = `gruppe-${t.brukte.length}`
  const satt = paaLuke(t, luke)
  const harVinner = Object.values(satt).some((p) => p > 0)
  const [klokke, setKlokke] = useState(0)
  const [sett, setSett] = useState(false)
  const [pek, setPek] = useState(-1)
  const spilt = useRef(false)
  useEffect(() => { if (!spilt.current) { spilt.current = true; lyd.dobbel() } }, [])
  useEffect(() => { setKlokke(0); setSett(false) }, [t.gruppeNr])
  // 3 – 2 – 1 – PEK!
  useEffect(() => {
    if (pek <= 0) return
    const id = setTimeout(() => { setPek(pek - 1); if (pek === 1) lyd.start(); else lyd.tikk(true) }, 900)
    return () => clearTimeout(id)
  }, [pek])
  const aapne = (url: string) => window.open(url, '_blank', 'noopener')
  const ferdig = () => send({ type: 'gruppeFerdig' })

  if (c.lek === 'kategori') return <Kategori key={t.gruppeNr} t={t} send={send} luke={luke} tittel={c.tittel} />

  if (t.gruppeFase === 'stem') return (
    <section className="finale gruppe">
      <p className="dobbel-kat">{c.tittel}</p>
      <h2 className="finale-sporsmal">{c.stem}</h2>
      {pek !== 0 && !harVinner ? (
        <div className="pek">
          {pek < 0
            ? <button className="stor" onClick={() => { setPek(3); lyd.tikk(true) }}><Vote /> Klar, ferdig, pek!</button>
            : <strong key={pek}>{pek}</strong>}
          <p className="dobbel-tekst">Alle peker på vinneren samtidig. Du kan ikke peke på deg selv.</p>
        </div>
      ) : <p className="dobbel-tekst"><b className="pek-naa">PEK!</b> Flest fingre får {GRUPPEPOENG} poeng. Ved likt kan flere vinne.</p>}
      <div className="velg-rad">
        {navn.map((n, i) => {
          const pa = satt[i] > 0
          return <button key={i} className={`velg ${pa ? 'valgt' : ''}`} aria-pressed={pa}
            onClick={() => { if (pa) lyd.tikk(false); else lyd.riktig(); send({ type: 'registrer', luke, deltaker: i, poeng: pa ? 0 : GRUPPEPOENG }) }}>{n}<small>+{GRUPPEPOENG}</small></button>
        })}
      </div>
      <div className="rad">
        <button className="mellom" onClick={() => send({ type: 'gruppeFase', fase: 'vis' })}>Tilbake til challengen</button>
        <button className="stor" disabled={!harVinner} onClick={ferdig}><Trophy /> Videre til brettet</button>
      </div>
    </section>
  )

  return (
    <section className={`dobbel gruppe ${klokke ? 'med-klokke' : ''}`}>
      <p className="dobbel-kat">Gruppechallenge · alle er med · {GRUPPEPOENG} poeng</p>
      <h2 className="dobbel-tittel">{c.tittel}</h2>
      <p className="gruppe-tekst">{c.tekst}</p>
      {c.scene && (
        <div className="rad">
          <button className="mellom gull" onClick={() => { setSett(true); aapne(c.scene!) }}><Clapperboard /> 1. Se scenen</button>
          {c.musikk && <button className="mellom gull" disabled={!sett} onClick={() => aapne(c.musikk!)}><Music /> 2. Spill soundtracket</button>}
        </div>
      )}
      {c.scene && klokke === 0 && <p className="notis">Åpnes på YouTube i ny fane. Gå tilbake til denne fanen etterpå, og trykk F for fullskjerm.</p>}
      {klokke > 0 && <Nedtelling key={klokke} sekunder={c.sekunder!} />}
      <div className="rad">
        <button className="mellom" onClick={() => { lyd.aapne(); send({ type: 'gruppeBytt' }) }}><RefreshCw /> Bytt challenge</button>
        <button className="mellom" onClick={ferdig}><SkipForward /> Hopp over</button>
        {c.sekunder && <button className="mellom" onClick={() => setKlokke((k) => k + 1)}><Timer /> {klokke ? c.perPerson ? 'Neste person' : 'Start klokka på nytt' : `Start klokka: ${c.sekunder} sek${c.perPerson ? ' per person' : ''}`}</button>}
        <button className="stor" onClick={() => { setPek(-1); send({ type: 'gruppeFase', fase: 'stem' }) }}><Vote /> Stem på vinneren</button>
      </div>
    </section>
  )
}

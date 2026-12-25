import { useEffect, useRef, useState, type Dispatch } from 'react'
import { ArrowLeft, Check, Eye, Lightbulb, ListChecks, Minus, Plus, SkipForward, Undo2, X } from 'lucide-react'
import { KATEGORIER, SPORSMAL } from '../data/sporsmal'
import { lyd } from '../spill/lyd'
import { deltakere, maksInnsats, paaLuke, poengsummer, svarer, type Aktiv, type Handling, type Tilstand } from '../spill/tilstand'
import Bilde from './Bilde'
import Lydspiller from './Lydspiller'

export default function Sporsmalsvisning({ t, aktiv, send }: { t: Tilstand; aktiv: Aktiv; send: Dispatch<Handling> }) {
  const s = SPORSMAL.find((x) => x.id === aktiv.id)!
  const k = KATEGORIER.find((x) => x.id === s.kategori)!
  const [klar, setKlar] = useState(false)
  // Et dobbeltklikk på en luke skal ikke kunne avsløre fasiten
  useEffect(() => {
    setKlar(false)
    const id = setTimeout(() => setKlar(true), 700)
    return () => clearTimeout(id)
  }, [aktiv.fase])

  if (aktiv.fase === 'dobbel') return <Dobbel t={t} kategori={k.navn} verdi={s.poeng} klar={klar} send={send} />

  const vist = aktiv.fase === 'fasit' || aktiv.fase === 'poeng'
  const verdi = aktiv.innsats
  const tilBrettet = () => send({ type: 'tilBrettet' })
  const naa = svarer(t, aktiv)
  const neste = naa === null ? null : svarer(t, { ...aktiv, pass: aktiv.pass + 1 })
  const harRegistrert = Object.values(paaLuke(t, s.id)).some((p) => p !== 0)

  return (
    <section className={`sporsmal fase-${aktiv.fase} ${s.bilde ? 'med-bilde' : ''}`}>
      <div className="sp-topp">
        <span className="sp-kat">{k.navn}</span>
        <span className="sp-poeng">{verdi}</span>
        {s.dobbel && aktiv.deltaker !== null && <span className="sp-dobbel">Dobbel: {deltakere(t)[aktiv.deltaker]} satser {verdi}</span>}
      </div>

      {aktiv.fase === 'poeng' ? (
        <Poengdeling t={t} aktiv={aktiv} send={send} fasit={s.fasit} />
      ) : (
        <div className="sp-kropp">
          {s.bilde && <Bilde fil={s.bilde} reserve={s.bildeReserve} />}
          <div className="sp-tekst">
            <h2 className={s.sporsmal.length > 170 ? 'lang' : ''}>{s.sporsmal}</h2>
            {s.tavle && <pre className={`tavle ${!vist && s.tavle.includes('\n') ? 'flere' : ''}`}>{vist ? s.tavle.replace(/\n/g, ' → ') : s.tavle}</pre>}
            {!vist && s.lyd && <Lydspiller fil={s.lyd} reserve={s.lydReserve} />}
            {!vist && s.stemning && <div className="stemning"><p className="stemning-topp">Slik høres den ut</p><ul>{s.stemning.map((x) => <li key={x}>{x}</li>)}</ul></div>}
            {!vist && aktiv.hint && s.hint && <p className="hint"><Lightbulb /> {s.hint}</p>}
            {vist && (
              <div className="fasit" role="status">
                <span className="fasit-merke">Fasit</span>
                <strong className={s.fasit.length > 22 ? 'lang' : ''}>{s.fasit}</strong>
                <p>{s.forklaring}</p>
                {s.lyd && <Lydspiller fil={s.lyd} reserve={s.lydReserve} />}
                {s.bildeKreditering && <small>{s.bildeKreditering}</small>}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="sp-knapper">
        {aktiv.fase === 'sporsmal' && (
          <>
            {aktiv.deltaker === null && naa !== null && (
              <button className="mellom neste" disabled={!klar} onClick={() => { lyd.tikk(false); send({ type: 'pass', antall: aktiv.pass + 1 }) }}>
                <SkipForward /> {neste === null ? 'Ingen klarte det' : `Kan ikke. Neste: ${deltakere(t)[neste]}`}
              </button>
            )}
            {aktiv.pass > 0 && naa === null && <button className="mellom" onClick={() => send({ type: 'pass', antall: aktiv.pass - 1 })}><Undo2 /> Gå tilbake</button>}
            {s.hint && !aktiv.hint && <button className="mellom" disabled={!klar} onClick={() => send({ type: 'hint' })}><Lightbulb /> Vis hint</button>}
            <button className="stor" disabled={!klar} onClick={() => { lyd.fasit(); send({ type: 'fase', fase: 'fasit' }) }}><Eye /> Vis fasit</button>
          </>
        )}
        {aktiv.fase === 'fasit' && (
          <>
            <button className="mellom" disabled={!klar} onClick={tilBrettet}><SkipForward /> Ingen poeng, til brettet</button>
            <button className="stor" disabled={!klar} onClick={() => send({ type: 'fase', fase: 'poeng' })}><ListChecks /> Del ut poeng</button>
          </>
        )}
        {aktiv.fase === 'poeng' && (
          <>
            <button className="mellom" onClick={() => send({ type: 'fase', fase: 'fasit' })}><Eye /> Se fasit igjen</button>
            <button className="stor" disabled={!klar} onClick={tilBrettet}><ArrowLeft /> Tilbake til brettet{!harRegistrert && <small>uten poeng</small>}</button>
          </>
        )}
      </div>
    </section>
  )
}

function Poengdeling({ t, aktiv, send, fasit }: { t: Tilstand; aktiv: Aktiv; send: Dispatch<Handling>; fasit: string }) {
  const navn = deltakere(t)
  const satt = paaLuke(t, aktiv.id)
  const v = aktiv.innsats
  const vis = aktiv.deltaker === null ? navn.map((_, i) => i) : [aktiv.deltaker]
  const trykk = (d: number, p: number) => {
    const ny = satt[d] === p ? 0 : p
    if (ny > 0) lyd.riktig(); else if (ny < 0) lyd.feil(); else lyd.tikk(false)
    send({ type: 'registrer', luke: aktiv.id, deltaker: d, poeng: ny })
  }
  return (
    <div className="deling">
      <p className="deling-fasit">Fasit: <strong>{fasit}</strong></p>
      <h2>{aktiv.deltaker === null ? 'Hvem svarte hva?' : `Klarte ${navn[aktiv.deltaker]} det?`}</h2>
      <div className={`delkort-rad antall-${vis.length}`}>
        {vis.map((d) => (
          <div key={d} className={`delkort ${satt[d] > 0 ? 'pluss' : satt[d] < 0 ? 'minus' : ''}`}>
            <strong>{navn[d]}</strong>
            <button className="riktig" aria-pressed={satt[d] > 0} aria-label={`${navn[d]}: riktig, pluss ${v}`} onClick={() => trykk(d, v)}><Check /> +{v}</button>
            <button className="galt" aria-pressed={satt[d] < 0} aria-label={`${navn[d]}: feil, minus ${v}`} onClick={() => trykk(d, -v)}><X /> −{v}</button>
          </div>
        ))}
      </div>
      <p className="notis">Flere kan få poeng. Trykk på samme knapp en gang til for å fjerne den.</p>
    </div>
  )
}

function Dobbel({ t, kategori, verdi, klar, send }: { t: Tilstand; kategori: string; verdi: number; klar: boolean; send: Dispatch<Handling> }) {
  const navn = deltakere(t)
  const summer = poengsummer(t)
  const [hvem, setHvem] = useState<number | null>(t.tur)
  const [innsats, setInnsats] = useState(verdi)
  const spilt = useRef(false)
  useEffect(() => { if (!spilt.current) { spilt.current = true; lyd.dobbel() } }, [])
  const maks = hvem === null ? 500 : maksInnsats(summer[hvem])
  const velg = (d: number) => { setHvem(d); setInnsats((i) => Math.min(i, maksInnsats(summer[d]))) }
  return (
    <section className="dobbel">
      <p className="dobbel-kat">{kategori} for {verdi}</p>
      <h2 className="dobbel-tittel">Dobbel Jeopardy</h2>
      <p className="dobbel-tekst">{t.modus === 'lag' ? 'Laget' : 'Den'} som valgte luken, svarer alene. Sats før spørsmålet vises.</p>
      <div className="velg-rad">
        {navn.map((n, i) => <button key={i} className={`velg ${hvem === i ? 'valgt' : ''}`} aria-pressed={hvem === i} disabled={!klar} onClick={() => velg(i)}>{n}<small>{summer[i]}</small></button>)}
      </div>
      <div className="innsats">
        <button className="rund" aria-label="Mindre innsats" disabled={hvem === null || innsats <= 100} onClick={() => setInnsats((v) => Math.max(100, v - 100))}><Minus /></button>
        <output>{innsats}</output>
        <button className="rund" aria-label="Større innsats" disabled={hvem === null || innsats >= maks} onClick={() => setInnsats((v) => Math.min(maks, v + 100))}><Plus /></button>
        <button className="mellom" disabled={hvem === null} onClick={() => setInnsats(maks)}>Alt: {maks}</button>
      </div>
      <button className="stor" disabled={hvem === null} onClick={() => { lyd.aapne(); send({ type: 'satsDobbel', deltaker: hvem!, innsats }) }}>Vis spørsmålet</button>
    </section>
  )
}

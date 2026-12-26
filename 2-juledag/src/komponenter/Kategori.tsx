import { useEffect, useRef, useState, type Dispatch } from 'react'
import { ArrowRight, Dices, Lightbulb, Play, RefreshCw, SkipForward, Skull, Trophy, Undo2 } from 'lucide-react'
import { GRUPPEPOENG, KATEGORIFORSLAG, SVARTID } from '../data/gruppechallenge'
import { lyd } from '../spill/lyd'
import { deltakere, paaLuke, type Handling, type Tilstand } from '../spill/tilstand'
import { Nedtelling } from './Finale'

const tilfeldig = (n: number, unntatt = -1) => {
  if (n < 2) return 0
  let i = Math.floor(Math.random() * n)
  while (i === unntatt) i = Math.floor(Math.random() * n)
  return i
}

/** Kategorileken: et tilfeldig navn velger kategori, så går det på rundgang til noen ikke klarer å svare. */
export default function Kategori({ t, send, luke, tittel }: { t: Tilstand; send: Dispatch<Handling>; luke: string; tittel: string }) {
  const folk = t.spillere
  const [velger, setVelger] = useState<number | null>(null)
  const [snurrer, setSnurrer] = useState(false)
  const [forslag, setForslag] = useState<number | null>(null)
  const [naa, setNaa] = useState<number | null>(null)
  const [svar, setSvar] = useState(0)
  const [taper, setTaper] = useState<string | null>(null)
  const id = useRef(0)
  useEffect(() => () => clearTimeout(id.current), [])

  const satt = paaLuke(t, luke)
  const tapt = Object.keys(satt).map(Number).find((i) => satt[i] < 0)
  const lag = (i: number) => (t.modus === 'lag' ? t.lagFor[i] : i)

  const trekk = () => {
    setSnurrer(true); setForslag(null)
    let igjen = 16
    const steg = () => {
      setVelger((v) => tilfeldig(folk.length, v ?? -1))
      lyd.tikk(igjen === 0)
      if (igjen-- > 0) id.current = window.setTimeout(steg, 50 + (16 - igjen) * 11)
      else { setSnurrer(false); lyd.riktig() }
    }
    steg()
  }
  const neste = () => { lyd.tikk(false); setSvar(svar + 1); setNaa((naa! + 1) % folk.length) }
  const tap = () => { lyd.feil(); setTaper(folk[naa!]); send({ type: 'registrer', luke, deltaker: lag(naa!), poeng: -GRUPPEPOENG }) }
  const ferdig = () => send({ type: 'gruppeFerdig' })

  let innhold
  if (tapt !== undefined) innhold = (
    <>
      <h2 className="dobbel-tittel">{taper ?? deltakere(t)[tapt]} tapte!</h2>
      <p className="gruppe-tekst">{svar > 0 ? `${svar} gode svar før det sprakk. ` : ''}{t.modus === 'lag' ? deltakere(t)[tapt] : 'Taperen'} mister {GRUPPEPOENG} poeng. Sånn er livet.</p>
      <div className="rad">
        <button className="mellom" onClick={() => send({ type: 'registrer', luke, deltaker: tapt, poeng: 0 })}><Undo2 /> Angre</button>
        <button className="stor" onClick={ferdig}><Trophy /> Videre til brettet</button>
      </div>
    </>
  )
  else if (naa !== null) innhold = (
    <>
      <p className="dobbel-tekst">{forslag !== null ? <>Kategori: <b>{KATEGORIFORSLAG[forslag]}</b></> : `Kategorien til ${folk[velger!]}`} · {svar} svar så langt</p>
      <h2 className="dobbel-tittel" key={svar}>{folk[naa]}</h2>
      <Nedtelling key={`k${svar}`} sekunder={SVARTID} />
      <div className="rad">
        <button className="mellom fare" onClick={tap}><Skull /> {folk[naa]} tapte</button>
        <button className="stor" onClick={neste}>Godkjent. Neste: {folk[(naa + 1) % folk.length]} <ArrowRight /></button>
      </div>
    </>
  )
  else innhold = (
    <>
      <h2 className="dobbel-tittel">{velger === null ? tittel : folk[velger]}</h2>
      {velger === null
        ? <p className="gruppe-tekst">Spillet trekker et navn, og den personen velger en kategori. Så sier alle én ting hver innenfor kategorien, på rundgang. Gjentar du noe, tar feil eller bruker over {SVARTID} sekunder, taper du {GRUPPEPOENG} poeng.</p>
        : <p className="gruppe-tekst">{snurrer ? 'Trekker …' : forslag !== null ? <>Forslag: <b>{KATEGORIFORSLAG[forslag]}</b></> : 'velger kategori! Si den høyt, og start runden.'}</p>}
      <div className="rad">
        {velger === null && <button className="mellom" onClick={() => { lyd.aapne(); send({ type: 'gruppeBytt' }) }}><RefreshCw /> Bytt challenge</button>}
        <button className="mellom" disabled={snurrer} onClick={ferdig}><SkipForward /> Hopp over</button>
        {velger !== null && <button className="mellom" disabled={snurrer} onClick={() => setForslag(tilfeldig(KATEGORIFORSLAG.length, forslag ?? -1))}><Lightbulb /> Foreslå kategori</button>}
        {velger !== null && <button className="mellom" disabled={snurrer} onClick={trekk}><Dices /> Trekk på nytt</button>}
        {velger === null
          ? <button className="stor" onClick={trekk}><Dices /> Trekk et navn</button>
          : <button className="stor" disabled={snurrer} onClick={() => { lyd.start(); setNaa(velger) }}><Play /> Start runden</button>}
      </div>
    </>
  )
  return (
    <section className={`dobbel gruppe ${snurrer ? 'snurrer' : ''}`}>
      <p className="dobbel-kat">Gruppechallenge · alle er med · taperen mister {GRUPPEPOENG}</p>
      {innhold}
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Crown } from 'lucide-react'
import { deltakere, medlemmer, svarer, type Tilstand } from '../spill/tilstand'
import { lyd } from '../spill/lyd'

/** Teller visuelt fra gammel til ny poengsum */
export function Teller({ verdi }: { verdi: number }) {
  const [vis, setVis] = useState(verdi)
  const naa = useRef(verdi)
  useEffect(() => {
    const fra = naa.current
    if (fra === verdi) return
    const start = performance.now()
    let id = 0
    const steg = (n: number) => {
      const p = Math.min(1, (n - start) / 600)
      naa.current = p === 1 ? verdi : Math.round(fra + (verdi - fra) * (1 - (1 - p) ** 3))
      setVis(naa.current)
      if (p < 1) id = requestAnimationFrame(steg)
    }
    id = requestAnimationFrame(steg)
    return () => cancelAnimationFrame(id)
  }, [verdi])
  return <>{String(vis).replace('-', '−')}</>
}

export default function Poengtavle({ t, summer }: { t: Tilstand; summer: number[] }) {
  const navn = deltakere(t)
  const paaTur = t.skjerm === 'brett' ? t.tur : t.aktiv?.fase === 'sporsmal' ? svarer(t, t.aktiv) : null
  const topp = Math.max(...summer)
  const ledere = summer.map((s) => s === topp && topp > 0)
  const nokkel = ledere.join()
  const forrige = useRef(nokkel)
  const [ny, setNy] = useState(-1)
  useEffect(() => {
    if (forrige.current === nokkel) return
    const for_ = forrige.current.split(',')
    forrige.current = nokkel
    const i = ledere.findIndex((l, j) => l && for_[j] !== 'true')
    if (i < 0) return
    setNy(i)
    lyd.leder()
    const id = setTimeout(() => setNy(-1), 1400)
    return () => clearTimeout(id)
  }, [nokkel])
  return (
    <footer className={`poengtavle antall-${navn.length}`} aria-label="Poengtavle">
      {navn.map((n, i) => (
        <div key={i} className={`poengkort ${ledere[i] ? 'leder' : ''} ${paaTur === i ? 'paa-tur' : ''} ${ny === i ? 'ny-leder' : ''}`} data-spiller={i} data-poeng={summer[i]}>
          <span className="pk-navn">{ledere[i] && <Crown aria-label="Leder" />}{n}</span>
          {t.modus === 'lag' && <span className="pk-lag">{medlemmer(t, i).join(', ')}</span>}
          <span className={`pk-poeng ${summer[i] < 0 ? 'negativ' : ''}`}><Teller verdi={summer[i]} /></span>
        </div>
      ))}
    </footer>
  )
}

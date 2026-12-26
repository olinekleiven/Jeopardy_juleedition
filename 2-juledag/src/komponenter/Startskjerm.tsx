import { Maximize, Play, RotateCcw, ScrollText } from 'lucide-react'
import { SPORSMAL } from '../data/sporsmal'
import type { Tilstand } from '../spill/tilstand'

interface P { paabegynt: boolean; lagret: Tilstand; onStart(): void; onFortsett(): void; onNytt(): void; onRegler(): void; onFull(): void }

export default function Startskjerm({ paabegynt, lagret, onStart, onFortsett, onNytt, onRegler, onFull }: P) {
  return (
    <div className="start">
      <p className="start-over">Velkommen til</p>
      <h1 className="start-tittel"><span>2. juledag</span> Jeopardy</h1>
      <p className="start-under"><i />Festutgaven<i /></p>
      <div className="start-knapper">
        {paabegynt ? (
          <>
            <button className="stor" onClick={onFortsett}><Play /> Fortsett spillet</button>
            <p className="start-lagret">{lagret.brukte.length} av {SPORSMAL.length} luker er spilt</p>
          </>
        ) : (
          <button className="stor" onClick={onStart}><Play /> Start spillet</button>
        )}
        <div className="rad">
          <button className="mellom" onClick={onRegler}><ScrollText /> Spilleregler</button>
          <button className="mellom" onClick={onFull}><Maximize /> Fullskjerm</button>
          {paabegynt && <button className="mellom" onClick={onNytt}><RotateCcw /> Start på nytt</button>}
        </div>
      </div>
    </div>
  )
}

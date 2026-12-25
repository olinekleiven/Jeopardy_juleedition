import { Maximize, Play, RotateCcw, ScrollText } from 'lucide-react'
import type { Tilstand } from '../spill/tilstand'

interface P { paabegynt: boolean; lagret: Tilstand; onStart(): void; onFortsett(): void; onNytt(): void; onRegler(): void; onFull(): void }

export default function Startskjerm({ paabegynt, lagret, onStart, onFortsett, onNytt, onRegler, onFull }: P) {
  return (
    <div className="start">
      <p className="start-over">God jul og velkommen til</p>
      <h1 className="start-tittel"><span>Den store</span> Jule-Jeopardyen</h1>
      <p className="start-under"><i />Juleedition<i /></p>
      <div className="start-knapper">
        {paabegynt ? (
          <>
            <button className="stor" onClick={onFortsett}><Play /> Fortsett spillet</button>
            <p className="start-lagret">{lagret.brukte.length} av 25 luker er spilt</p>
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

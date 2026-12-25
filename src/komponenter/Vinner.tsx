import { useEffect, useRef, type Dispatch } from 'react'
import { ArrowLeft, RotateCcw } from 'lucide-react'
import { lyd } from '../spill/lyd'
import { deltakere, medlemmer, poengsummer, type Handling, type Tilstand } from '../spill/tilstand'
import { Teller } from './Poengtavle'

function Konfetti() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!, g = c.getContext('2d')
    if (!g || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    c.width = innerWidth; c.height = innerHeight
    const farger = ['#f2c14e', '#ffe7a3', '#d8475a', '#3fae7a', '#f4f1e8']
    const b = Array.from({ length: 190 }, (_, i) => ({
      x: i % 2 ? c.width : 0, y: c.height * 0.75, vx: (i % 2 ? -1 : 1) * (0.25 + Math.random() * 0.85) * c.width * 0.62, vy: -(0.55 + Math.random() * 0.75) * c.height * 1.15,
      r: Math.random() * 6, vr: (Math.random() - 0.5) * 12, s: (5 + Math.random() * 8) * (c.height / 900), f: farger[i % 5], start: Math.floor(i / 48) * 0.55,
    }))
    let id = 0; const t0 = performance.now(); let forrige = t0
    const tegn = (n: number) => {
      const dt = Math.min(0.05, (n - forrige) / 1000), alder = (n - t0) / 1000; forrige = n
      g.clearRect(0, 0, c.width, c.height)
      for (const p of b) {
        if (alder < p.start) continue
        p.vy += c.height * 0.85 * dt; p.vx *= 1 - 0.9 * dt
        if (p.vy > c.height * 0.24) p.vy = c.height * 0.24
        p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.scale(1, Math.cos(p.r * 1.7)); g.fillStyle = p.f; g.fillRect(-p.s / 2, -p.s / 3, p.s, p.s / 1.5); g.restore()
      }
      if (alder < 11) id = requestAnimationFrame(tegn); else g.clearRect(0, 0, c.width, c.height)
    }
    id = requestAnimationFrame(tegn)
    return () => cancelAnimationFrame(id)
  }, [])
  return <canvas ref={ref} className="konfetti" aria-hidden />
}

export default function Vinner({ t, send, onNytt }: { t: Tilstand; send: Dispatch<Handling>; onNytt(): void }) {
  const navn = deltakere(t)
  const sum = poengsummer(t)
  const rekke = navn.map((n, i) => ({ n, i, p: sum[i] })).sort((a, b) => b.p - a.p)
  const vinnere = rekke.filter((r) => r.p === rekke[0].p)
  const spilt = useRef(false)
  useEffect(() => { if (!spilt.current) { spilt.current = true; lyd.vinner() } }, [])
  return (
    <section className="vinner">
      <Konfetti />
      <p className="start-over">{vinnere.length > 1 ? 'Delt seier' : t.modus === 'lag' ? 'Vinnerlaget' : 'Julemesteren 2026'}</p>
      <h2 className={`vinner-navn ${vinnere.length > 1 ? 'delt' : ''}`}>{vinnere.map((v) => v.n).join(' og ')}</h2>
      {t.modus === 'lag' && <p className="dobbel-tekst">{vinnere.map((v) => medlemmer(t, v.i).join(', ')).join(' og ')}</p>}
      <p className="vinner-poeng"><Teller verdi={rekke[0].p} /> poeng</p>
      <p className="dobbel-tekst">Evig ære til neste jul, og førsterett på siste marsipangris.</p>
      <ol className={`resultat ${rekke.length > 5 ? 'mange' : ''}`}>
        {rekke.map((r) => <li key={r.i} className={r.p === rekke[0].p ? 'forst' : ''}><span>{1 + rekke.filter((x) => x.p > r.p).length}</span><strong>{r.n}</strong><em>{String(r.p).replace('-', '−')}</em></li>)}
      </ol>
      <div className="rad">
        <button className="mellom" onClick={() => send({ type: 'gaaTil', skjerm: 'finale' })}><ArrowLeft /> Tilbake til finalen</button>
        <button className="mellom" onClick={onNytt}><RotateCcw /> Start på nytt</button>
      </div>
    </section>
  )
}

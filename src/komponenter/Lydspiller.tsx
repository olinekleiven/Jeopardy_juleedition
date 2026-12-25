import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { lydUrl } from '../spill/media'

/** Spiller et ekte lydklipp. Finnes det ikke, vises en tekstbeskrivelse – vi later aldri som om det kommer lyd. */
export default function Lydspiller({ fil, reserve }: { fil: string; reserve?: string }) {
  const url = lydUrl(fil)
  const ref = useRef<HTMLAudioElement>(null)
  const [spiller, setSpiller] = useState(false)
  const [andel, setAndel] = useState(0)
  const [feil, setFeil] = useState(!url)
  useEffect(() => { const a = ref.current; return () => a?.pause() }, [])

  if (feil) return <div className="stemning"><p className="stemning-topp">Lyden kan ikke spilles av. Slik høres den ut:</p><p>{reserve}</p></div>

  const veksle = () => {
    const a = ref.current!
    if (a.paused) a.play().catch((e: Error) => { if (e.name !== 'AbortError') setFeil(true) })
    else a.pause()
  }
  return (
    <div className="lydspiller">
      <audio ref={ref} src={url} preload="auto" onPlay={() => setSpiller(true)} onPause={() => setSpiller(false)}
        onEnded={() => { setSpiller(false); setAndel(0) }} onError={() => setFeil(true)}
        onTimeUpdate={(e) => setAndel(e.currentTarget.currentTime / (e.currentTarget.duration || 1))} />
      <button className="spill-av" onClick={veksle} aria-label={spiller ? 'Pause lydklippet' : 'Spill lydklippet'}>{spiller ? <Pause /> : <Play />}</button>
      <div className="lyd-hoyre">
        <div className={`stolper ${spiller ? 'gaar' : ''}`} aria-hidden>{Array.from({ length: 32 }, (_, i) => <i key={i} className={i / 32 < andel ? 'spilt' : ''} style={{ '--h': 0.25 + Math.abs(Math.sin(i * 1.7) * 0.75), '--d': `${(i % 9) * -0.13}s` } as React.CSSProperties} />)}</div>
        <span>{spiller ? 'Spiller …' : andel > 0 ? 'Pause' : 'Trykk for å høre melodien'}</span>
      </div>
    </div>
  )
}

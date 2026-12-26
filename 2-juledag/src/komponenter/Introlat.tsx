import { useEffect, useRef } from 'react'
import { lydUrl } from '../spill/media'

/** Introlåten går i sløyfe på startsiden og oppsettet, og tones ut når brettet åpnes. */
export default function Introlat({ aktiv, onSpiller }: { aktiv: boolean; onSpiller(v: boolean): void }) {
  const ref = useRef<HTMLAudioElement>(null)
  useEffect(() => {
    const a = ref.current
    if (!a) return
    if (aktiv) {
      a.volume = 0.6
      const spill = () => { a.play().then(rydd, () => { /* nettleseren krever et klikk først */ }) }
      const rydd = () => { removeEventListener('pointerdown', spill); removeEventListener('keydown', spill) }
      addEventListener('pointerdown', spill)
      addEventListener('keydown', spill)
      spill()
      return rydd
    }
    if (a.paused) return
    const id = setInterval(() => {
      if (a.volume > 0.05) a.volume -= 0.04
      else { a.pause(); a.currentTime = 0; clearInterval(id) }
    }, 60)
    return () => clearInterval(id)
  }, [aktiv])
  const url = lydUrl('intro.mp3')
  return url ? <audio ref={ref} data-intro src={url} loop preload="auto" onPlay={() => onSpiller(true)} onPause={() => onSpiller(false)} /> : null
}

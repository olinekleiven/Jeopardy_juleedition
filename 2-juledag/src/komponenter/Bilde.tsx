import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { bildeUrl } from '../spill/media'

export default function Bilde({ fil, reserve }: { fil: string; reserve?: string }) {
  const url = bildeUrl(fil)
  const [feil, setFeil] = useState(!url)
  if (feil) return <div className="bilde reserve"><ImageOff /><p>Bildet kan ikke vises. Her er en beskrivelse:</p><strong>{reserve}</strong></div>
  // Alt-teksten røper med vilje ikke stedet
  return <div className="bilde"><img src={url} alt="Bilde av stedet dere skal gjette" draggable={false} onError={() => setFeil(true)} /></div>
}

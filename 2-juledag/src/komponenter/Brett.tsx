import type { Dispatch } from 'react'
import { Trophy } from 'lucide-react'
import { KATEGORIER, SPORSMAL, VERDIER } from '../data/sporsmal'
import { lyd } from '../spill/lyd'
import type { Handling, Tilstand } from '../spill/tilstand'

export default function Brett({ t, send, ferdig, onFinale }: { t: Tilstand; send: Dispatch<Handling>; ferdig: boolean; onFinale(): void }) {
  return (
    <div className="brett-side">
      <div className="brett" data-ferdig={ferdig}>
        {KATEGORIER.map((k, i) => (
          <div key={k.id} className="kategori" style={{ '--i': i } as React.CSSProperties}><strong>{k.kort}</strong><small>{k.under}</small></div>
        ))}
        {VERDIER.map((v, r) => KATEGORIER.map((k, i) => {
          const id = SPORSMAL.find((s) => s.kategori === k.id && s.poeng === v)!.id
          const brukt = t.brukte.includes(id)
          return (
            <button key={id} className={`luke ${brukt ? 'brukt' : ''}`} style={{ '--i': i + r } as React.CSSProperties} disabled={brukt}
              aria-label={`${k.kort}, ${v} poeng${brukt ? ', brukt' : ''}`}
              onClick={() => { lyd.aapne(); send({ type: 'aapne', id }) }}>
              <span>{v}</span>
            </button>
          )
        }))}
      </div>
      {ferdig && (
        <div className="finale-klar">
          <p>Alle lukene er åpnet</p>
          <button className="stor" onClick={onFinale}><Trophy /> Final Jeopardy</button>
        </div>
      )}
    </div>
  )
}

import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

export function Ramme({ tittel, onLukk, children, klasse = '' }: { tittel: string; onLukk(): void; children: ReactNode; klasse?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { ref.current?.focus() }, [])
  return (
    <div className="slor" onMouseDown={(e) => e.target === e.currentTarget && onLukk()}>
      <div ref={ref} tabIndex={-1} className={`dialog ${klasse}`} role="dialog" aria-modal="true" aria-label={tittel}>
        <button className="lukk" onClick={onLukk} aria-label="Lukk"><X /></button>
        <h2>{tittel}</h2>
        {children}
      </div>
    </div>
  )
}

export function Bekreft({ tittel, tekst, ja, nei, onJa, onNei }: { tittel: string; tekst: string; ja: string; nei: string; onJa(): void; onNei(): void }) {
  return (
    <Ramme tittel={tittel} onLukk={onNei} klasse="bekreft">
      <p>{tekst}</p>
      <div className="rad"><button className="mellom" onClick={onNei}>{nei}</button><button className="mellom fare" onClick={onJa}>{ja}</button></div>
    </Ramme>
  )
}

export function Regler({ onLukk }: { onLukk(): void }) {
  return (
    <Ramme tittel="Slik spiller dere" onLukk={onLukk} klasse="regler">
      <ol>
        <li><strong>Velg luke på omgang.</strong> Skjermen viser hvem sin tur det er. Turen går videre etter hver luke, uansett hvem som svarte riktig.</li>
        <li><strong>Den som valgte, svarer først.</strong> Ingen roping: de andre holder svaret for seg selv til det er deres tur.</li>
        <li><strong>Kan du ikke, går spørsmålet til neste.</strong> Det samme gjelder hvis du svarer feil. Slik går det rundt til noen klarer det, eller alle har prøvd.</li>
        <li><strong>Vis fasit og del ut poeng.</strong> Den første som svarer riktig, får poengene. Feil og pass koster ingenting, men dere kan avtale minuspoeng.</li>
      </ol>
      <dl>
        <div><dt>Dobbel Jeopardy</dt><dd>To luker er skjulte doble. Den som valgte luken, satser poeng og svarer alene. Spørsmålet går ikke videre.</dd></div>
        <div><dt>Festkaos</dt><dd>En tilfeldig utfordring når stemningen trenger et dytt. Klarer noen den, kan de få 100 poeng.</dd></div>
        <div><dt>Gruppechallenge</dt><dd>Etter hver femte luke. Som regel stemmer dere fram den beste, som får 500 poeng. I kategorileken mister taperen 500.</dd></div>
        <div><dt>Final Jeopardy</dt><dd>Alle satser på ett siste spørsmål. Også den som ligger sist, kan satse opptil 500.</dd></div>
      </dl>
    </Ramme>
  )
}

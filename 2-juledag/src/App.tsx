import { useCallback, useEffect, useReducer, useState } from 'react'
import { Flag, House, Maximize, Menu, Minimize, RotateCcw, ScrollText, Sparkles, Undo2, Volume2, VolumeX, PencilLine } from 'lucide-react'
import { alleBrukt, deltakere, svarer, lagreTilstand, lastTilstand, poengsummer, reduser, startet } from './spill/tilstand'
import { SPORSMAL } from './data/sporsmal'
import { lyd, settLyd } from './spill/lyd'
import Bakgrunn from './komponenter/Bakgrunn'
import Startskjerm from './komponenter/Startskjerm'
import Oppsett from './komponenter/Oppsett'
import Introlat from './komponenter/Introlat'
import Brett from './komponenter/Brett'
import Sporsmalsvisning from './komponenter/Sporsmalsvisning'
import Poengtavle from './komponenter/Poengtavle'
import Gruppe from './komponenter/Gruppe'
import Finale from './komponenter/Finale'
import Vinner from './komponenter/Vinner'
import Julekaos from './komponenter/Julekaos'
import { Bekreft, Regler } from './komponenter/Dialoger'

type Dialog = null | 'regler' | 'nytt' | 'finale' | 'kaos'

export default function App() {
  const [t, send] = useReducer(reduser, undefined, lastTilstand)
  const [dialog, setDialog] = useState<Dialog>(null)
  const [meny, setMeny] = useState(false)
  const [musikk, setMusikk] = useState(false)
  const [full, setFull] = useState(false)
  settLyd(t.lydPaa)

  useEffect(() => lagreTilstand(t), [t])

  const fullskjerm = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch { /* nettleseren tillater det ikke her */ }
  }, [])

  useEffect(() => {
    const endret = () => setFull(!!document.fullscreenElement)
    const tast = (e: KeyboardEvent) => {
      const skriver = e.target instanceof HTMLInputElement
      if (!skriver && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === 'f') void fullskjerm()
      if (e.key === 'Escape') { setMeny(false); setDialog((d) => (d === 'kaos' ? d : null)) }
    }
    document.addEventListener('fullscreenchange', endret)
    window.addEventListener('keydown', tast)
    return () => { document.removeEventListener('fullscreenchange', endret); window.removeEventListener('keydown', tast) }
  }, [fullskjerm])

  const iSpill = t.skjerm === 'brett' || t.skjerm === 'sporsmal' || t.skjerm === 'gruppe' || t.skjerm === 'finale' || t.skjerm === 'vinner'
  const ferdig = alleBrukt(t)
  const startFinale = () => { lyd.dobbel(); send({ type: 'startFinale' }) }
  const angre = () => { lyd.tikk(false); send({ type: 'angre' }) }

  return (
    <div className={`app skjerm-${t.skjerm}`}>
      <Bakgrunn tent={iSpill ? t.brukte.length : SPORSMAL.length} blink={t.skjerm === 'start' || t.skjerm === 'vinner'} />

      <Introlat aktiv={!iSpill && t.lydPaa} onSpiller={setMusikk} />
      {!iSpill && (
        <button className="liten musikk-knapp" onClick={() => { if (musikk || !t.lydPaa) send({ type: 'lyd' }) }}>
          {musikk ? <><Volume2 /> Skru av musikken</> : <><VolumeX /> Spill introlåten</>}
        </button>
      )}

      {iSpill && (
        <header className="topp">
          <div className="topp-navn">Jeopardy <span>2. juledag</span></div>
          {t.skjerm === 'brett' && !ferdig && <p className="tur" role="status">Velger luke: <strong key={t.tur}>{deltakere(t)[t.tur]}</strong></p>}
          {t.skjerm === 'sporsmal' && t.aktiv?.fase === 'sporsmal' && (() => {
            const s = svarer(t, t.aktiv)
            return <p className="tur" role="status">{s === null ? <strong>Alle har prøvd</strong> : <>Svarer nå: <strong key={s}>{deltakere(t)[s]}</strong></>}</p>
          })()}
          <div className="topp-knapper">
            {t.skjerm !== 'vinner' && (
              <button className="liten" onClick={angre} disabled={t.logg.length === 0} title="Angre siste poengregistrering">
                <Undo2 /> Angre poeng
              </button>
            )}
            {t.skjerm === 'brett' && t.siste && (
              <button className="liten" onClick={() => send({ type: 'rettForrige' })} title="Rett poengene på forrige luke">
                <PencilLine /> Rett forrige
              </button>
            )}
            {t.skjerm === 'brett' && (
              <button className="liten kaos-knapp" onClick={() => setDialog('kaos')}><Sparkles /> Festkaos</button>
            )}
            <button className="liten ikon" onClick={() => send({ type: 'lyd' })} aria-label={t.lydPaa ? 'Slå av lydeffekter' : 'Slå på lydeffekter'} title={t.lydPaa ? 'Slå av lydeffekter' : 'Slå på lydeffekter'}>
              {t.lydPaa ? <Volume2 /> : <VolumeX />}
            </button>
            <button className="liten ikon" onClick={fullskjerm} aria-label="Fullskjerm" title="Fullskjerm (F)">{full ? <Minimize /> : <Maximize />}</button>
            <div className="meny-holder">
              <button className="liten ikon" onClick={() => setMeny((m) => !m)} aria-label="Meny" aria-expanded={meny} title="Meny"><Menu /></button>
              {meny && (
                <>
                  <div className="meny-lukk" onClick={() => setMeny(false)} />
                  <div className="meny" onClick={() => setMeny(false)}>
                    <button onClick={() => setDialog('regler')}><ScrollText /> Spilleregler</button>
                    <button onClick={() => send({ type: 'gaaTil', skjerm: 'start' })}><House /> Til startskjermen</button>
                    {t.skjerm === 'brett' && !ferdig && <button onClick={() => setDialog('finale')}><Flag /> Hopp til finalen</button>}
                    <button className="fare" onClick={() => setDialog('nytt')}><RotateCcw /> Start på nytt</button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>
      )}

      <main key={t.skjerm} className="scene">
        {t.skjerm === 'start' && (
          <Startskjerm
            paabegynt={startet(t)}
            lagret={t}
            onStart={() => { lyd.start(); send({ type: 'gaaTil', skjerm: 'oppsett' }) }}
            onFortsett={() => {
              lyd.start()
              send({ type: 'gaaTil', skjerm: t.aktiv ? 'sporsmal' : t.gruppeFase ? 'gruppe' : t.finale.innsats.length ? 'finale' : 'brett' })
            }}
            onNytt={() => setDialog('nytt')}
            onRegler={() => setDialog('regler')}
            onFull={fullskjerm}
          />
        )}
        {t.skjerm === 'oppsett' && <Oppsett t={t} send={send} />}
        {t.skjerm === 'brett' && <Brett t={t} send={send} ferdig={ferdig} onFinale={startFinale} />}
        {t.skjerm === 'sporsmal' && t.aktiv && <Sporsmalsvisning key={t.aktiv.id} t={t} aktiv={t.aktiv} send={send} />}
        {t.skjerm === 'gruppe' && <Gruppe t={t} send={send} />}
        {t.skjerm === 'finale' && <Finale t={t} send={send} />}
        {t.skjerm === 'vinner' && <Vinner t={t} send={send} onNytt={() => setDialog('nytt')} />}
      </main>

      {iSpill && t.skjerm !== 'vinner' && <Poengtavle t={t} summer={poengsummer(t)} />}

      {dialog === 'regler' && <Regler onLukk={() => setDialog(null)} />}
      {dialog === 'kaos' && <Julekaos t={t} send={send} onLukk={() => setDialog(null)} />}
      {dialog === 'nytt' && (
        <Bekreft
          tittel="Starte på nytt?"
          tekst="Alle poeng og brukte luker slettes. Navn og lag beholdes. Dette kan ikke angres."
          ja="Ja, slett og start på nytt" nei="Nei, behold spillet"
          onNei={() => setDialog(null)}
          onJa={() => { setDialog(null); send({ type: 'nyttSpill' }) }}
        />
      )}
      {dialog === 'finale' && (
        <Bekreft
          tittel="Hoppe rett til finalen?"
          tekst={`Det er ${SPORSMAL.length - t.brukte.length} luker igjen på brettet. De blir ikke spilt.`}
          ja="Ja, til finalen" nei="Nei, spill videre"
          onNei={() => setDialog(null)}
          onJa={() => { setDialog(null); startFinale() }}
        />
      )}
    </div>
  )
}

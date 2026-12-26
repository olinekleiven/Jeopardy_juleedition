import { memo, useEffect, useRef } from 'react'

const FARGER = ['#ffd36b', '#ff5fb0', '#6fe3ff', '#b98cff', '#7ff0a8']

/** Grannåler langs lyslenken */
const BAR = [0, 1].map((r) => Array.from({ length: 420 }, (_, i) => {
  const x = (i + r / 2) / 420, u = (x * 8) % 1, y = 4 + 2 * u * (1 - u) * 58
  const v = Math.sin(i * 12.9 + r * 5) * 0.5
  return `M${(x * 1000).toFixed(1)} ${y.toFixed(1)}l${(3 + v * 4).toFixed(1)} ${((i % 2 ? 1 : -1) * (6 + v * 5)).toFixed(1)}`
}).join(''))

/** Lyslenken har 40 pærer. Én tennes for hver luke som er spilt. */
function Lyslenke({ tent, blink }: { tent: number; blink: boolean }) {
  return (
    <div className={`lyslenke ${blink ? 'blink' : ''}`} aria-hidden>
      <svg viewBox="0 0 1000 50" preserveAspectRatio="none">
        <path className="bar2" d={BAR[0]} /><path className="bar" d={BAR[1]} />
        <path d={'M0 4 ' + [1, 2, 3, 4, 5, 6, 7, 8].map((i) => `Q ${(i - 0.5) * 125} 62 ${i * 125} 4`).join(' ')} />
      </svg>
      {Array.from({ length: 40 }, (_, i) => {
        const x = (i % 5 + 0.5) / 5
        const y = 4 + 2 * x * (1 - x) * 58
        return (
          <i key={i} className={i < tent ? 'tent' : ''}
            style={{ left: `${(Math.floor(i / 5) + x) * 100 / 8}%`, top: `${y * 2}%`, '--f': FARGER[i % 5], '--d': `${(i % 7) * 0.23}s` } as React.CSSProperties} />
        )
      })}
    </div>
  )
}

const Sno = memo(function Sno() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!
    const g = c.getContext('2d')
    if (!g || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let b = 0, h = 0, id = 0, forrige = 0
    const str = () => { b = c.width = innerWidth; h = c.height = innerHeight }
    str()
    addEventListener('resize', str)
    const fnugg = Array.from({ length: 0 }, () => ({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 2.2, v: 0.018 + Math.random() * 0.035, s: Math.random() * 6 }))
    const tegn = (n: number) => {
      id = requestAnimationFrame(tegn)
      if (n - forrige < 30) return
      const dt = Math.min(0.1, (n - forrige) / 1000)
      forrige = n
      g.clearRect(0, 0, b, h)
      g.fillStyle = '#fff'
      for (const f of fnugg) {
        f.y += f.v * dt * (0.6 + f.r / 2)
        if (f.y > 1.02) { f.y = -0.02; f.x = Math.random() }
        g.globalAlpha = 0.16 + f.r * 0.15
        g.beginPath()
        g.arc((f.x + Math.sin(n / 2600 + f.s) * 0.008) * b, f.y * h, f.r * (h / 900), 0, 7)
        g.fill()
      }
    }
    id = requestAnimationFrame(tegn)
    return () => { cancelAnimationFrame(id); removeEventListener('resize', str) }
  }, [])
  return <canvas ref={ref} className="sno" aria-hidden />
})

type Tre = [x: number, y: number, h: number]
const LAG = [0, 1, 2, 3]

/** Grantre med snø på greinene. pyntet gir kuler, lys og stjerne. */
function Gran({ t: [x, y, h], pyntet = false, farge = '#0f4a2b' }: { t: Tre; pyntet?: boolean; farge?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${h / 100})`}>
      <rect x="-4" y="-10" width="8" height="11" fill="#4a2413" />
      {LAG.map((i) => {
        const b = 38 - i * 8, bunn = -8 - i * 21, topp = bunn - 34
        return (
          <g key={i}>
            <path fill={farge} d={`M0 ${topp}L${b} ${bunn}Q${b / 2} ${bunn + 6} 0 ${bunn}T${-b} ${bunn}Z`} />
            <path fill="#fff" opacity=".9" d={`M0 ${topp}L${b * 0.42} ${topp + 14}Q${b * 0.2} ${topp + 11} ${b * 0.08} ${topp + 17}T${-b * 0.42} ${topp + 14}Z`} />
            {pyntet && [-0.62, -0.18, 0.28, 0.7].map((k, n) => <circle key={k} cx={k * b} cy={bunn - 3 - (n % 2) * 6} r="2.3" fill={['#ffd36b', '#e8364f', '#fff3cc', '#f2c14e'][(n + i) % 4]} />)}
          </g>
        )
      })}
      {pyntet && <path fill="#ffd97a" stroke="#fff3cc" strokeWidth=".6" d="M0-117l3 7.500 8 .5-6.200 5 2 7.800L0-100.500l-6.800 4.300 2-7.800-6.200-5 8-.5z" />}
    </g>
  )
}

function Hus({ x, y, b, farge }: { x: number; y: number; b: number; farge: string }) {
  const h = b * 0.62
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={b * 0.68} y={-h - b * 0.42} width={b * 0.12} height={b * 0.3} fill="#5c0714" />
      <rect y={-h} width={b} height={h} fill={farge} />
      <path fill="#fff" d={`M${-b * 0.09} ${-h + 3}L${b / 2} ${-h - b * 0.42}L${b * 1.09} ${-h + 3}Q${b * 0.8} ${-h + 9} ${b / 2} ${-h + 3}T${-b * 0.09} ${-h + 3}Z`} />
      {[0.14, 0.62].map((k) => <rect key={k} x={b * k} y={-h * 0.72} width={b * 0.24} height={h * 0.36} fill="#ffd36b" stroke="#fff3dc" strokeWidth="2" />)}
    </g>
  )
}

/** Startsiden: snødekt juletun med festlys og diskokule. */
const Juletun = memo(function Juletun() {
  const skog: Tre[] = [[330, 640, 90], [395, 655, 120], [470, 662, 95], [1120, 660, 100], [1190, 652, 125], [1262, 640, 92], [545, 672, 80], [1050, 672, 80]]
  return (
    <svg className="fjord" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <defs>
        <linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a0838" /><stop offset=".55" stopColor="#5b1c8f" /><stop offset="1" stopColor="#e0479e" /></linearGradient>
        <linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8fcff" /><stop offset="1" stopColor="#c9a4ea" /></linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#h)" />
      {Array.from({ length: 50 }, (_, i) => <circle key={`s${i}`} cx={(i * 397) % 1600} cy={(i * 131) % 400} r={0.8 + (i % 3) * 0.6} fill="#fff" opacity={0.25 + (i % 4) * 0.15} />)}
      {[[-62, '#ff5fb0'], [-28, '#6fe3ff'], [14, '#ffd36b'], [48, '#7ff0a8']].map(([v, f]) => <path key={v} className="straale" fill={f as string} opacity=".13" d="M1290 215L1210 1250H1370Z" transform={`rotate(${v} 1290 215)`} />)}
      <path stroke="#d9c8ee" strokeWidth="3" d="M1290 0V150" />
      <clipPath id="kule"><circle cx="1290" cy="215" r="72" /></clipPath>
      <g clipPath="url(#kule)">
        <rect x="1210" y="135" width="160" height="160" fill="#8a7aa8" />
        {Array.from({ length: 100 }, (_, i) => <rect key={i} x={1212 + (i % 10) * 16} y={137 + Math.floor(i / 10) * 16} width="14" height="14" fill={['#f7f0ff', '#cdb8e8', '#ff9fd0', '#a98fd0', '#9fe9ff', '#e9dcfa', '#8f74b8'][(i * 5 + Math.floor(i / 10) * 3) % 7]} />)}
      </g>
      <path fill="#4a1a7d" d="M0 690V560Q210 470 420 570T820 580 1210 560 1600 545V690Z" />
      <path fill="#36115f" d="M0 720V625Q260 560 520 640T1040 640 1600 610V720Z" />
      {skog.map((t) => <Gran key={t[0]} t={t} farge="#0c3f24" />)}
      <path fill="#8d5cc4" d="M0 900V700Q300 620 640 690T1180 685 1600 680V900Z" />
      <Hus x={330} y={735} b={92} farge="#b3122a" /><Hus x={450} y={752} b={74} farge="#f4e3c8" /><Hus x={1085} y={750} b={78} farge="#f4e3c8" /><Hus x={1190} y={738} b={96} farge="#b3122a" />
      <path fill="url(#s)" d="M0 900V790Q260 735 560 800T1100 805 1600 780V900Z" />
      <Gran t={[135, 835, 330]} pyntet /><Gran t={[1465, 835, 330]} pyntet />
      <path fill="#fff" d="M0 900V832Q160 795 330 850T760 872 1270 850 1600 826V900Z" />
    </svg>
  )
})

export default function Bakgrunn({ tent, blink }: { tent: number; blink: boolean }) {
  return (
    <>
      <div className="bakgrunn"><Juletun /><div className="strikk" /><Sno /></div>
      <Lyslenke tent={tent} blink={blink} />
    </>
  )
}

import { TrendingUp } from 'lucide-react'

const RATING_HISTORY = [1912, 1948, 1931, 1986, 2010, 1998, 2041, 2067, 2052, 2096, 2121, 2148]
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const SUMMARY = [
  { label: 'Games played', value: '1,284' },
  { label: 'Win rate', value: '58.4%' },
  { label: 'Puzzle rating', value: '2,310' },
  { label: 'Best win', value: '2,391' },
]

const RESULTS = { wins: 750, draws: 186, losses: 348 }

const RECENT_GAMES = [
  { opponent: 'Kasparova_88', rating: 2203, result: 'Win', opening: 'Sicilian Najdorf', moves: 41 },
  { opponent: 'deep_rook', rating: 2156, result: 'Draw', opening: "Queen's Gambit Declined", moves: 63 },
  { opponent: 'TalReborn', rating: 2089, result: 'Win', opening: 'Ruy Lopez', moves: 28 },
  { opponent: 'endgame_ella', rating: 2241, result: 'Loss', opening: 'Caro-Kann', moves: 55 },
]

function RatingChart() {
  const width = 600
  const height = 180
  const min = Math.min(...RATING_HISTORY) - 30
  const max = Math.max(...RATING_HISTORY) + 30
  const points = RATING_HISTORY.map((v, i) => {
    const x = (i / (RATING_HISTORY.length - 1)) * width
    const y = height - ((v - min) / (max - min)) * height
    return [x, y] as const
  })
  const line = points.map(([x, y]) => `${x},${y}`).join(' ')
  const area = `0,${height} ${line} ${width},${height}`
  const [lastX, lastY] = points[points.length - 1]

  return (
    <figure className="flex flex-col gap-3">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="h-44 w-full overflow-visible"
        role="img"
        aria-label={`Rating over the past year, rising from ${RATING_HISTORY[0]} to ${RATING_HISTORY[RATING_HISTORY.length - 1]}`}
      >
        <defs>
          <linearGradient id="rating-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.25" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((t) => (
          <line
            key={t}
            x1="0"
            x2={width}
            y1={height * t}
            y2={height * t}
            stroke="var(--border)"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <polygon points={area} fill="url(#rating-fill)" />
        <polyline
          points={line}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <circle cx={lastX} cy={lastY} r="4" fill="var(--foreground)" stroke="var(--primary)" strokeWidth="2" />
      </svg>
      <figcaption className="flex justify-between text-xs text-muted-foreground">
        {MONTHS.map((m, i) => (
          <span key={m} className={i % 2 === 1 ? 'hidden sm:inline' : undefined}>
            {m}
          </span>
        ))}
      </figcaption>
    </figure>
  )
}

function ResultsBar() {
  const total = RESULTS.wins + RESULTS.draws + RESULTS.losses
  const segments = [
    { label: 'Wins', value: RESULTS.wins, className: 'bg-primary' },
    { label: 'Draws', value: RESULTS.draws, className: 'bg-foreground/70' },
    { label: 'Losses', value: RESULTS.losses, className: 'bg-muted-foreground/30' },
  ]

  return (
    <div className="flex flex-col gap-4">
      <div className="flex h-2.5 w-full gap-1 overflow-hidden rounded-full" aria-hidden="true">
        {segments.map((s) => (
          <div key={s.label} className={s.className} style={{ width: `${(s.value / total) * 100}%` }} />
        ))}
      </div>
      <dl className="grid grid-cols-3 gap-4">
        {segments.map((s) => (
          <div key={s.label} className="flex flex-col gap-1">
            <dt className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className={`size-2 rounded-full ${s.className}`} aria-hidden="true" />
              {s.label}
            </dt>
            <dd className="text-lg font-semibold tabular-nums text-foreground">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

const RESULT_STYLES: Record<string, string> = {
  Win: 'bg-primary text-primary-foreground',
  Draw: 'bg-foreground/10 text-foreground',
  Loss: 'border border-border text-muted-foreground',
}

export function StatsSection() {
  return (
    <section id="stats" className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-20 md:px-8 md:py-24">
        <div className="flex max-w-xl flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Player Statistics</p>
          <h2 className="font-serif text-4xl font-bold leading-tight text-balance text-foreground md:text-5xl">
            Every game, measured.
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Track your rating, results, and openings in a single view. See exactly where you&apos;re improving.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="flex flex-col gap-8 rounded-xl border border-border bg-card p-6 md:p-8 lg:col-span-3">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-sm text-muted-foreground">Rapid rating</span>
                <span className="font-serif text-6xl font-bold leading-none tabular-nums text-foreground">2148</span>
              </div>
              <span className="flex items-center gap-1.5 rounded-md bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary">
                <TrendingUp className="size-4" aria-hidden="true" />
                +236 this year
              </span>
            </div>
            <RatingChart />
          </div>

          <div className="flex flex-col gap-6 lg:col-span-2">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border">
              {SUMMARY.map((s) => (
                <div key={s.label} className="flex flex-col gap-2 bg-card p-5">
                  <dt className="text-xs uppercase tracking-widest text-muted-foreground">{s.label}</dt>
                  <dd className="text-2xl font-semibold tabular-nums text-foreground">{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-1 flex-col justify-center gap-4 rounded-xl border border-border bg-card p-5">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Results</span>
              <ResultsBar />
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-border">
          <div className="flex items-center justify-between border-b border-border bg-card px-5 py-4">
            <h3 className="font-semibold text-foreground">Recent games</h3>
            <a href="#" className="text-sm font-medium text-primary hover:text-foreground">
              View all
            </a>
          </div>
          <ul className="divide-y divide-border">
            {RECENT_GAMES.map((game) => (
              <li
                key={game.opponent}
                className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-5 py-4 md:grid-cols-[1.2fr_1.5fr_auto_auto]"
              >
                <div className="flex flex-col">
                  <span className="font-medium text-foreground">{game.opponent}</span>
                  <span className="text-xs text-muted-foreground">{game.rating}</span>
                </div>
                <span
                  className={`row-span-2 w-16 justify-self-end rounded-md py-1 text-center text-xs font-semibold md:order-last md:row-span-1 ${RESULT_STYLES[game.result]}`}
                >
                  {game.result}
                </span>
                <span className="text-sm text-muted-foreground">{game.opening}</span>
                <span className="hidden text-sm tabular-nums text-muted-foreground md:block">{game.moves} moves</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

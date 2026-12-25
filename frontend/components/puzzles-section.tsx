import { ArrowRight, Flame } from 'lucide-react'
import { MiniBoard } from '@/components/mini-board'

const PUZZLES = [
  {
    title: 'Back Rank',
    theme: 'Mate in 1',
    rating: 1180,
    solved: '312k',
    fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1',
  },
  {
    title: 'Smothered',
    theme: 'Knight finish',
    rating: 1640,
    solved: '148k',
    fen: '6rk/6pp/8/6N1/8/8/6PP/6K1',
  },
  {
    title: 'The Scholar',
    theme: 'Opening trap',
    rating: 920,
    solved: '486k',
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR',
  },
]

export function PuzzlesSection() {
  return (
    <section id="puzzles" className="border-t border-border bg-card/30">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-20 md:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-xl flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Chess Puzzles</p>
            <h2 className="font-serif text-4xl font-bold leading-tight text-balance text-foreground md:text-5xl">
              Sharpen your vision, one move at a time.
            </h2>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              Hand-picked tactics adapt to your rating. Solve daily, build a streak, and train the patterns that win
              games.
            </p>
          </div>
          <a
            href="#"
            className="flex items-center gap-2 self-start text-sm font-semibold text-primary transition-colors hover:text-foreground md:self-auto"
          >
            Start Puzzle Rush
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PUZZLES.map((puzzle, i) => (
            <li key={puzzle.title}>
              <article className="group flex h-full flex-col gap-5 rounded-xl border border-border bg-background p-5 transition-colors hover:border-primary/40">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {i === 0 ? 'Daily puzzle' : puzzle.theme}
                  </span>
                  <span className="rounded-sm border border-primary/30 px-2 py-0.5 font-mono text-xs text-primary">
                    {puzzle.rating}
                  </span>
                </div>
                <MiniBoard fen={puzzle.fen} label={`${puzzle.title} puzzle position, white to move`} />
                <div className="flex items-end justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-serif text-2xl font-bold text-foreground">{puzzle.title}</h3>
                    <p className="text-sm text-muted-foreground">White to move · {puzzle.solved} solved</p>
                  </div>
                  <a
                    href="#"
                    className="shrink-0 rounded-md border border-foreground/20 px-4 py-2 text-sm font-semibold text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                  >
                    Solve
                    <span className="sr-only"> {puzzle.title}</span>
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-start gap-4 rounded-xl border border-border bg-background p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex size-11 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Flame className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-foreground">You&apos;re on a 14-day streak</p>
              <p className="text-sm text-muted-foreground">Solve today&apos;s puzzle to keep it alive.</p>
            </div>
          </div>
          <a
            href="#"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Continue training
          </a>
        </div>
      </div>
    </section>
  )
}

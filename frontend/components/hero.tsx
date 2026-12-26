import Link from 'next/link'
import { Cpu, Swords } from 'lucide-react'
import { ChessBoard } from '@/components/chess-board'

export function Hero() {
  return (
    <section id="play" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-[1fr_minmax(0,34rem)] lg:gap-16 lg:py-24">
        <div className="flex flex-col items-start gap-8">
          <p className="rise flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            <span className="h-px w-8 bg-primary" aria-hidden="true" />
            The modern chess club
          </p>

          <h1
            className="rise font-serif text-6xl font-bold leading-[0.9] tracking-tight text-balance text-foreground sm:text-7xl xl:text-8xl"
            style={{ animationDelay: '80ms' }}
          >
            MASTER
            <br />
            THE <span className="text-primary">GAME</span>
          </h1>

          <p
            className="rise max-w-md text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl"
            style={{ animationDelay: '160ms' }}
          >
            Think strategically. Play fearlessly.
          </p>

          <div
            className="rise flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            style={{ animationDelay: '240ms' }}
          >
            <Link
              href="/play"
              className="group flex items-center justify-center gap-3 rounded-md bg-primary px-7 py-4 text-base font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20"
            >
              <Swords className="size-5" aria-hidden="true" />
              Play Online
            </Link>

            <Link
              href="/play?opponent=ai"
              className="flex items-center justify-center gap-3 rounded-md border border-foreground/25 px-7 py-4 text-base font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-foreground"
            >
              <Cpu className="size-5" aria-hidden="true" />
              Play vs Computer
            </Link>
          </div>

          <p className="rise flex items-center gap-2 text-sm text-muted-foreground" style={{ animationDelay: '320ms' }}>
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            <span>
              <span className="font-semibold text-foreground">42,180</span> players online now
            </span>
          </p>
        </div>

        <div className="rise mx-auto w-full max-w-xl lg:max-w-none" style={{ animationDelay: '200ms' }}>
          <ChessBoard />
        </div>
      </div>
    </section>
  )
}
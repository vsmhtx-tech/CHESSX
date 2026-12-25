'use client'

import Link from 'next/link'
import { ChessBoard } from '@/components/chess-board'

export default function PlayPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-10">
      <div className="mx-auto max-w-6xl">

        <header className="mb-8 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-wider">
            CHESS<span className="text-primary">X</span>
          </Link>

          <Link
            href="/"
            className="rounded-md border border-border px-4 py-2 text-sm hover:bg-card"
          >
            Back to Home
          </Link>
        </header>

        <section className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight">
            Play Chess
          </h1>
          <p className="mt-2 text-muted-foreground">
            Every move matters. Master the game.
          </p>
        </section>

        <div className="mx-auto max-w-2xl">
          <ChessBoard />
        </div>

      </div>
    </main>
  )
}
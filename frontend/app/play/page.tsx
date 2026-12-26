'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChessBoard } from '@/components/chess-board'

type Opponent = 'human' | 'ai'
type Difficulty = 'easy' | 'medium' | 'hard'
type PlayerColor = 'w' | 'b'

export default function PlayPage() {
  const [opponent, setOpponent] = useState<Opponent>('human')
  const [difficulty, setDifficulty] = useState<Difficulty>('medium')
  const [playerColor, setPlayerColor] = useState<PlayerColor>('w')
  const [gameKey, setGameKey] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)

  function startGame() {
    setGameKey((key) => key + 1)
    setGameStarted(true)
  }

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

        {!gameStarted ? (
          <section className="mx-auto max-w-2xl rounded-xl border border-border bg-card p-5">

            <h2 className="mb-4 text-lg font-semibold">
              Game Settings
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Opponent
                </label>

                <select
                  value={opponent}
                  onChange={(e) =>
                    setOpponent(e.target.value as Opponent)
                  }
                  className="w-full rounded-md border border-border bg-background p-3"
                >
                  <option value="human">Human vs Human</option>
                  <option value="ai">Play vs AI</option>
                </select>
              </div>

              {opponent === 'ai' && (
                <>
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      AI Difficulty
                    </label>

                    <select
                      value={difficulty}
                      onChange={(e) =>
                        setDifficulty(e.target.value as Difficulty)
                      }
                      className="w-full rounded-md border border-border bg-background p-3"
                    >
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Play As
                    </label>

                    <select
                      value={playerColor}
                      onChange={(e) =>
                        setPlayerColor(e.target.value as PlayerColor)
                      }
                      className="w-full rounded-md border border-border bg-background p-3"
                    >
                      <option value="w">White</option>
                      <option value="b">Black</option>
                    </select>
                  </div>
                </>
              )}

            </div>

            <button
              type="button"
              onClick={startGame}
              className="mt-5 w-full rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground hover:opacity-90"
            >
              Start New Game
            </button>

          </section>
        ) : (
          <>
            <div className="mx-auto mb-4 flex max-w-2xl justify-end">
              <button
                type="button"
                onClick={() => setGameStarted(false)}
                className="rounded-md border border-border px-4 py-2 text-sm hover:bg-card"
              >
                Game Settings
              </button>
            </div>

            <div className="mx-auto max-w-2xl">
              <ChessBoard
                key={gameKey}
                opponent={opponent}
                difficulty={difficulty}
                playerColor={playerColor}
              />
            </div>
          </>
        )}

      </div>
    </main>
  )
}
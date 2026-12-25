'use client'

import { useMemo, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import {
  type Board,
  type Color,
  FILES,
  GLYPHS,
  PIECE_NAMES,
  START_FEN,
  applyMove,
  colorOf,
  notation,
  parseFen,
  pseudoLegalMoves,
  squareName,
} from '@/lib/chess'
import { cn } from '@/lib/utils'

type Coord = [number, number]

function PlayerBar({
  name,
  rating,
  clock,
  active,
  side,
}: {
  name: string
  rating: number
  clock: string
  active: boolean
  side: Color
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={cn(
            'flex size-9 items-center justify-center rounded-md border text-xl leading-none',
            side === 'w' ? 'piece-white border-border bg-card' : 'piece-black border-primary/40 bg-background',
          )}
        >
          {GLYPHS.k}
        </span>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-foreground">{name}</span>
          <span className="text-xs text-muted-foreground">{rating}</span>
        </div>
      </div>
      <span
        className={cn(
          'rounded-md px-3 py-1.5 font-mono text-sm tabular-nums transition-colors',
          active ? 'bg-foreground text-background' : 'bg-card text-muted-foreground',
        )}
      >
        {clock}
      </span>
    </div>
  )
}

export function ChessBoard() {
  const [board, setBoard] = useState<Board>(() => parseFen(START_FEN))
  const [turn, setTurn] = useState<Color>('w')
  const [selected, setSelected] = useState<Coord | null>(null)
  const [lastMove, setLastMove] = useState<[Coord, Coord] | null>(null)
  const [history, setHistory] = useState<string[]>([])

  const targets = useMemo(
    () => (selected ? pseudoLegalMoves(board, selected[0], selected[1]) : []),
    [board, selected],
  )

  const isTarget = (r: number, c: number) => targets.some(([tr, tc]) => tr === r && tc === c)

  function handleSquare(r: number, c: number) {
    const piece = board[r][c]

    if (selected && isTarget(r, c)) {
      setHistory((h) => [...h, notation(board, selected, [r, c])])
      setBoard(applyMove(board, selected, [r, c]))
      setLastMove([selected, [r, c]])
      setTurn((t) => (t === 'w' ? 'b' : 'w'))
      setSelected(null)
      return
    }

    if (piece && colorOf(piece) === turn) {
      setSelected(selected && selected[0] === r && selected[1] === c ? null : [r, c])
    } else {
      setSelected(null)
    }
  }

  function reset() {
    setBoard(parseFen(START_FEN))
    setTurn('w')
    setSelected(null)
    setLastMove(null)
    setHistory([])
  }

  const movePairs: [string, string | undefined][] = []
  for (let i = 0; i < history.length; i += 2) movePairs.push([history[i], history[i + 1]])
  const recentPairs = movePairs.slice(-4)
  const firstRecentIndex = movePairs.length - recentPairs.length

  return (
    <div className="flex w-full flex-col gap-4 rounded-2xl border border-border bg-card/60 p-4 shadow-2xl shadow-black/60 sm:p-5">
      <PlayerBar name="Magnus_Vale" rating={2412} clock="09:42" active={turn === 'b'} side="b" />

      <div className="rounded-lg border border-primary/30 p-1.5">
        <div
          role="grid"
          aria-label="Interactive chessboard"
          className="@container grid aspect-square w-full grid-cols-8 grid-rows-8 overflow-hidden rounded-md"
        >
          {board.map((row, r) =>
            row.map((piece, c) => {
              const light = (r + c) % 2 === 0
              const isSelected = selected?.[0] === r && selected?.[1] === c
              const isLast =
                lastMove &&
                ((lastMove[0][0] === r && lastMove[0][1] === c) || (lastMove[1][0] === r && lastMove[1][1] === c))
              const target = isTarget(r, c)
              const label = piece
                ? `${squareName(r, c)}, ${colorOf(piece) === 'w' ? 'white' : 'black'} ${PIECE_NAMES[piece.toLowerCase()]}`
                : squareName(r, c)

              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  role="gridcell"
                  aria-label={label}
                  aria-pressed={isSelected}
                  onClick={() => handleSquare(r, c)}
                  className={cn(
                    'relative flex items-center justify-center outline-none transition-colors focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary',
                    light ? 'bg-board-light' : 'bg-board-dark',
                    isLast && 'after:absolute after:inset-0 after:bg-primary/20',
                    isSelected && 'after:absolute after:inset-0 after:bg-primary/40',
                    piece && colorOf(piece) === turn ? 'cursor-pointer' : target ? 'cursor-pointer' : 'cursor-default',
                  )}
                >
                  {c === 0 && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute left-[4%] top-[3%] text-[2.4cqw] font-semibold',
                        light ? 'text-primary/70' : 'text-muted-foreground/60',
                      )}
                    >
                      {8 - r}
                    </span>
                  )}
                  {r === 7 && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute bottom-[3%] right-[6%] text-[2.4cqw] font-semibold',
                        light ? 'text-primary/70' : 'text-muted-foreground/60',
                      )}
                    >
                      {FILES[c]}
                    </span>
                  )}
                  {piece && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        'relative z-10 select-none text-[9.5cqw] leading-none transition-transform duration-200',
                        colorOf(piece) === 'w' ? 'piece-white' : 'piece-black',
                        isSelected && '-translate-y-0.5 scale-110',
                      )}
                    >
                      {GLYPHS[piece.toLowerCase()]}
                    </span>
                  )}
                  {target && !piece && (
                    <span aria-hidden="true" className="relative z-10 size-[28%] rounded-full bg-primary/70" />
                  )}
                  {target && piece && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-[6%] z-10 rounded-full border-[0.6cqw] border-primary/80"
                    />
                  )}
                </button>
              )
            }),
          )}
        </div>
      </div>

      <PlayerBar name="You" rating={2148} clock="10:00" active={turn === 'w'} side="w" />

      <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
        <div className="flex min-w-0 flex-1 items-center gap-3 overflow-hidden">
          <span className="shrink-0 text-xs font-semibold uppercase tracking-widest text-primary" aria-live="polite">
            {turn === 'w' ? 'White to move' : 'Black to move'}
          </span>
          <ol className="flex min-w-0 gap-3 truncate font-mono text-xs text-muted-foreground">
            {recentPairs.length === 0 ? (
              <li>Click a piece to begin</li>
            ) : (
              recentPairs.map(([w, b], i) => (
                <li key={firstRecentIndex + i} className="shrink-0">
                  <span className="text-muted-foreground/60">{firstRecentIndex + i + 1}.</span>{' '}
                  <span className="text-foreground">{w}</span> {b && <span className="text-foreground">{b}</span>}
                </li>
              ))
            )}
          </ol>
        </div>
        <button
          type="button"
          onClick={reset}
          className="flex shrink-0 items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>
    </div>
  )
}

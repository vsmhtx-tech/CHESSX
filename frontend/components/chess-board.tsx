'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Chess, type Square } from 'chess.js'
import { RotateCcw, Undo2 } from 'lucide-react'
import { FILES, GLYPHS, PIECE_NAMES } from '@/lib/chess'
import { cn } from '@/lib/utils'
import { playSound } from '@/lib/sounds'

const INITIAL_TIME = 600

type PromotionPiece = 'q' | 'r' | 'b' | 'n'

export type ChessBoardProps = {
  opponent?: 'human' | 'ai'
  difficulty?: 'easy' | 'medium' | 'hard'
  playerColor?: 'w' | 'b'
}

type PendingPromotion = {
  from: Square
  to: Square
  color: 'w' | 'b'
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  return `${String(minutes).padStart(2, '0')}:${String(
    remainingSeconds
  ).padStart(2, '0')}`
}

export function ChessBoard({
  opponent = 'human',
  difficulty = 'medium',
  playerColor = 'w',
}: ChessBoardProps = {}) {
  const [game, setGame] = useState(() => new Chess())
  const [selected, setSelected] = useState<Square | null>(null)
  const [lastMove, setLastMove] = useState<[Square, Square] | null>(null)
  const [pendingPromotion, setPendingPromotion] =
    useState<PendingPromotion | null>(null)

  const [whiteTime, setWhiteTime] = useState(INITIAL_TIME)
  const [blackTime, setBlackTime] = useState(INITIAL_TIME)

  const gameOverSoundPlayed = useRef(false)

  const turn = game.turn()
  const board = game.board()

  const clockExpired = whiteTime === 0 || blackTime === 0
  const gameOver = game.isGameOver() || clockExpired

  useEffect(() => {
    if (gameOver) return

    const timer = window.setInterval(() => {
      if (turn === 'w') {
        setWhiteTime((time) => Math.max(0, time - 1))
      } else {
        setBlackTime((time) => Math.max(0, time - 1))
      }
    }, 1000)

    return () => window.clearInterval(timer)
  }, [turn, gameOver])

  useEffect(() => {
    if (gameOver && !gameOverSoundPlayed.current) {
      gameOverSoundPlayed.current = true
      playSound('gameover')
    }
  }, [gameOver])

  const legalMoves = useMemo(() => {
    if (!selected || gameOver || pendingPromotion) return []

    return game.moves({
      square: selected,
      verbose: true,
    })
  }, [game, selected, gameOver, pendingPromotion])

  const targets = legalMoves.map((move) => move.to)

  function squareName(r: number, c: number): Square {
    return `${FILES[c]}${8 - r}` as Square
  }

  function playMoveSound(nextGame: Chess, captured: boolean) {
    if (nextGame.isGameOver()) {
      gameOverSoundPlayed.current = true
      playSound('gameover')
    } else if (nextGame.isCheck()) {
      playSound('check')
    } else if (captured) {
      playSound('capture')
    } else {
      playSound('move')
    }
  }

  function commitMove(from: Square, to: Square, promotion?: PromotionPiece) {
    const nextGame = new Chess(game.fen())

    try {
      const playedMove = nextGame.move(
        promotion ? { from, to, promotion } : { from, to },
      )

      setGame(nextGame)
      setLastMove([from, to])
      playMoveSound(nextGame, Boolean(playedMove.captured))
    } catch {
      return
    }

    if (promotion) {
      setPendingPromotion(null)
    }

    setSelected(null)
  }

  function handleSquare(r: number, c: number) {
    if (gameOver || pendingPromotion) return

    const square = squareName(r, c)
    const piece = board[r][c]

    if (selected) {
      const legalMove = legalMoves.find((move) => move.to === square)

      if (legalMove) {
        if (legalMove.promotion) {
          setPendingPromotion({
            from: selected,
            to: square,
            color: turn,
          })

          setSelected(null)
          return
        }

        commitMove(selected, square)
        return
      }
    }

    if (piece && piece.color === turn) {
      setSelected(square)
    } else {
      setSelected(null)
    }
  }

  function choosePromotion(promotion: PromotionPiece) {
    if (!pendingPromotion || gameOver) return

    commitMove(pendingPromotion.from, pendingPromotion.to, promotion)
  }

  function undoOneMove() {
    if (pendingPromotion) {
      setPendingPromotion(null)
      return
    }

    if (game.history().length === 0) return

    const nextGame = new Chess(game.fen())
    nextGame.undo()

    setGame(nextGame)
    gameOverSoundPlayed.current = false

    const previousMoves = nextGame.history({ verbose: true })
    const previous = previousMoves[previousMoves.length - 1]

    setLastMove(previous ? [previous.from, previous.to] : null)
    setSelected(null)
  }

  function undoFullTurn() {
    if (pendingPromotion) {
      setPendingPromotion(null)
      return
    }

    if (game.history().length === 0) return

    const nextGame = new Chess(game.fen())

    nextGame.undo()

    if (nextGame.history().length > 0) {
      nextGame.undo()
    }

    setGame(nextGame)
    gameOverSoundPlayed.current = false

    const previousMoves = nextGame.history({ verbose: true })
    const previous = previousMoves[previousMoves.length - 1]

    setLastMove(previous ? [previous.from, previous.to] : null)
    setSelected(null)
  }

  function reset() {
    setGame(new Chess())
    setSelected(null)
    setLastMove(null)
    setPendingPromotion(null)

    setWhiteTime(INITIAL_TIME)
    setBlackTime(INITIAL_TIME)

    gameOverSoundPlayed.current = false
  }

  const history = game.history()
  const movePairs: [string, string | undefined][] = []

  for (let i = 0; i < history.length; i += 2) {
    movePairs.push([history[i], history[i + 1]])
  }

  const recentPairs = movePairs.slice(-4)
  const firstRecentIndex = movePairs.length - recentPairs.length

  const checkedKingSquare = game.isCheck()
    ? board
        .flatMap((row, r) =>
          row.map((piece, c) =>
            piece?.type === 'k' && piece.color === turn
              ? squareName(r, c)
              : null
          )
        )
        .find(Boolean)
    : null

  const gameStatus = clockExpired
    ? `${whiteTime === 0 ? 'White' : 'Black'} ran out of time!`
    : game.isCheckmate()
      ? `Checkmate! ${turn === 'w' ? 'Black' : 'White'} wins`
      : game.isStalemate()
        ? 'Stalemate! Draw'
        : game.isDraw()
          ? 'Draw!'
          : game.isCheck()
            ? `${turn === 'w' ? 'White' : 'Black'} is in Check!`
            : turn === 'w'
              ? 'White to move'
              : 'Black to move'

  const promotionPieces: PromotionPiece[] = ['q', 'r', 'b', 'n']

  return (
    <div className="relative flex w-full flex-col gap-4 rounded-2xl border border-border bg-card/60 p-4 shadow-2xl shadow-black/60 sm:p-5">
      {/* Black Player */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="piece-black text-xl">{GLYPHS.k}</span>
          <div>
            <p className="text-sm font-semibold">Magnus_Vale</p>
            <p className="text-xs text-muted-foreground">2412</p>
          </div>
        </div>

        <span
          className={cn(
            'rounded-md bg-card px-3 py-1.5 font-mono text-sm',
            turn === 'b' && !gameOver && 'border border-primary text-primary'
          )}
        >
          {formatTime(blackTime)}
        </span>
      </div>

      {/* Chessboard */}
      <div className="rounded-lg border border-primary/30 p-1.5">
        <div
          role="grid"
          aria-label="Interactive chessboard"
          className="@container grid aspect-square w-full grid-cols-8 grid-rows-8 overflow-hidden rounded-md"
        >
          {board.map((row, r) =>
            row.map((piece, c) => {
              const square = squareName(r, c)
              const light = (r + c) % 2 === 0
              const isSelected = selected === square

              const isLast =
                lastMove &&
                (lastMove[0] === square || lastMove[1] === square)

              const target = targets.includes(square)
              const isCheckedKing = checkedKingSquare === square

              const label = piece
                ? `${square}, ${piece.color === 'w' ? 'white' : 'black'} ${PIECE_NAMES[piece.type]}`
                : square

              return (
                <button
                  key={square}
                  type="button"
                  role="gridcell"
                  aria-label={label}
                  onClick={() => handleSquare(r, c)}
                  className={cn(
                    'relative flex items-center justify-center outline-none transition-colors focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary',
                    light ? 'bg-board-light' : 'bg-board-dark',
                    isLast && 'after:absolute after:inset-0 after:bg-primary/20',
                    isSelected && 'after:absolute after:inset-0 after:bg-primary/40',
                    isCheckedKing && 'bg-red-500/60',
                    piece || target ? 'cursor-pointer' : 'cursor-default'
                  )}
                >
                  {c === 0 && (
                    <span
                      className={cn(
                        'absolute left-[4%] top-[3%] text-[2.4cqw] font-semibold',
                        light ? 'text-primary/70' : 'text-muted-foreground/60'
                      )}
                    >
                      {8 - r}
                    </span>
                  )}

                  {r === 7 && (
                    <span
                      className={cn(
                        'absolute bottom-[3%] right-[6%] text-[2.4cqw] font-semibold',
                        light ? 'text-primary/70' : 'text-muted-foreground/60'
                      )}
                    >
                      {FILES[c]}
                    </span>
                  )}

                  {piece && (
                    <span
                      className={cn(
                        'relative z-10 select-none text-[9.5cqw] leading-none',
                        piece.color === 'w' ? 'piece-white' : 'piece-black',
                        isSelected && '-translate-y-0.5 scale-110'
                      )}
                    >
                      {GLYPHS[piece.type]}
                    </span>
                  )}

                  {target && !piece && (
                    <span className="relative z-10 size-[28%] rounded-full bg-primary/70" />
                  )}

                  {target && piece && (
                    <span className="absolute inset-[6%] z-10 rounded-full border-[0.6cqw] border-primary/80" />
                  )}
                </button>
              )
            })
          )}
        </div>
      </div>

      {/* White Player */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="piece-white text-xl">{GLYPHS.k}</span>
          <div>
            <p className="text-sm font-semibold">You</p>
            <p className="text-xs text-muted-foreground">2148</p>
          </div>
        </div>

        <span
          className={cn(
            'rounded-md bg-card px-3 py-1.5 font-mono text-sm',
            turn === 'w' && !gameOver && 'border border-primary text-primary'
          )}
        >
          {formatTime(whiteTime)}
        </span>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-3 border-t border-border pt-4">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              'text-xs font-semibold uppercase tracking-widest',
              gameOver || game.isCheck() ? 'text-red-500' : 'text-primary'
            )}
          >
            {gameStatus}
          </span>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={undoOneMove}
              disabled={history.length === 0 && !pendingPromotion}
              className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs hover:border-primary/50 disabled:opacity-40"
            >
              <Undo2 className="size-3.5" />
              Undo 1
            </button>

            <button
              type="button"
              onClick={undoFullTurn}
              disabled={history.length === 0 && !pendingPromotion}
              className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs hover:border-primary/50 disabled:opacity-40"
            >
              Undo turn
            </button>

            <button
              type="button"
              onClick={reset}
              className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs hover:border-primary/50"
            >
              <RotateCcw className="size-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Move History */}
        <ol className="flex min-w-0 flex-wrap gap-3 font-mono text-xs text-muted-foreground">
          {recentPairs.length === 0 ? (
            <li>White to move</li>
          ) : (
            recentPairs.map(([w, b], i) => (
              <li key={firstRecentIndex + i}>
                {firstRecentIndex + i + 1}.{' '}
                <span className="text-foreground">{w}</span>{' '}
                {b && <span className="text-foreground">{b}</span>}
              </li>
            ))
          )}
        </ol>
      </div>

      {/* Pawn Promotion */}
      {pendingPromotion && (
        <div className="absolute inset-0 z-50 flex items-center justify-center rounded-2xl bg-black/80 p-4">
          <div className="w-full max-w-sm rounded-xl border border-primary/40 bg-card p-5 text-center shadow-2xl">
            <h2 className="text-lg font-bold">Choose Promotion</h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Select the piece for your pawn.
            </p>

            <div className="mt-5 grid grid-cols-4 gap-3">
              {promotionPieces.map((piece) => (
                <button
                  key={piece}
                  type="button"
                  onClick={() => choosePromotion(piece)}
                  className="flex flex-col items-center justify-center gap-2 rounded-lg border border-border bg-background p-3 hover:border-primary hover:bg-primary/10"
                >
                  <span
                    className={cn(
                      'text-4xl',
                      pendingPromotion.color === 'w'
                        ? 'piece-white'
                        : 'piece-black'
                    )}
                  >
                    {GLYPHS[piece]}
                  </span>

                  <span className="text-xs font-semibold">
                    {PIECE_NAMES[piece]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
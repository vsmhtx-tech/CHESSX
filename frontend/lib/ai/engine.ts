import { Chess, type Square } from 'chess.js'

export type Difficulty = 'easy' | 'medium' | 'hard'

export type AIMove = {
  from: Square
  to: Square
  promotion?: 'q' | 'r' | 'b' | 'n'
}

const PIECE_VALUES: Record<string, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
}

const DEPTHS: Record<Difficulty, number> = {
  easy: 1,
  medium: 2,
  hard: 3,
}

function evaluatePosition(game: Chess): number {
  if (game.isCheckmate()) {
    return game.turn() === 'w' ? -100000 : 100000
  }

  if (game.isDraw()) return 0

  let score = 0

  for (const row of game.board()) {
    for (const piece of row) {
      if (!piece) continue

      let value = PIECE_VALUES[piece.type] ?? 0

      if (piece.type === 'p') {
        const advancement =
          piece.color === 'w' ? 6 - (piece.square.charCodeAt(1) - 49)
            : piece.square.charCodeAt(1) - 50

        value += Math.max(0, advancement) * 8
      }

      score += piece.color === 'w' ? value : -value
    }
  }

  return score
}

function minimax(
  game: Chess,
  depth: number,
  alpha: number,
  beta: number
): number {
  if (depth === 0 || game.isGameOver()) {
    return evaluatePosition(game)
  }

  const maximizing = game.turn() === 'w'
  const moves = game.moves({ verbose: true })

  if (maximizing) {
    let bestScore = -Infinity

    for (const move of moves) {
      game.move(move)
      const score = minimax(game, depth - 1, alpha, beta)
      game.undo()

      bestScore = Math.max(bestScore, score)
      alpha = Math.max(alpha, bestScore)

      if (beta <= alpha) break
    }

    return bestScore
  }

  let bestScore = Infinity

  for (const move of moves) {
    game.move(move)
    const score = minimax(game, depth - 1, alpha, beta)
    game.undo()

    bestScore = Math.min(bestScore, score)
    beta = Math.min(beta, bestScore)

    if (beta <= alpha) break
  }

  return bestScore
}

export function getBestMove(
  fen: string,
  difficulty: Difficulty = 'medium'
): AIMove | null {
  let game: Chess

  try {
    game = new Chess(fen)
  } catch {
    return null
  }

  if (game.isGameOver()) return null

  const moves = game.moves({ verbose: true })

  if (moves.length === 0) return null

  const depth = DEPTHS[difficulty]
  const maximizing = game.turn() === 'w'

  let bestScore = maximizing ? -Infinity : Infinity
  let bestMoves: typeof moves = []

  for (const move of moves) {
    game.move(move)

    const score = minimax(game, depth - 1, -Infinity, Infinity)

    game.undo()

    const better = maximizing
      ? score > bestScore
      : score < bestScore

    if (better) {
      bestScore = score
      bestMoves = [move]
    } else if (score === bestScore) {
      bestMoves.push(move)
    }
  }

  if (bestMoves.length === 0) return null

  const selected =
    difficulty === 'easy'
      ? bestMoves[Math.floor(Math.random() * bestMoves.length)]
      : bestMoves[0]

  const promotion =
    selected.promotion === 'q' ||
    selected.promotion === 'r' ||
    selected.promotion === 'b' ||
    selected.promotion === 'n'
      ? selected.promotion
      : undefined

  return {
    from: selected.from,
    to: selected.to,
    ...(promotion ? { promotion } : {}),
  }
}
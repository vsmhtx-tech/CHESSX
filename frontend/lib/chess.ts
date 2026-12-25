export type Piece = 'K' | 'Q' | 'R' | 'B' | 'N' | 'P' | 'k' | 'q' | 'r' | 'b' | 'n' | 'p'
export type Square = Piece | null
export type Board = Square[][]
export type Color = 'w' | 'b'

export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR'

export const GLYPHS: Record<string, string> = {
  k: '\u265A',
  q: '\u265B',
  r: '\u265C',
  b: '\u265D',
  n: '\u265E',
  p: '\u265F\uFE0E',
}

export const PIECE_NAMES: Record<string, string> = {
  k: 'king',
  q: 'queen',
  r: 'rook',
  b: 'bishop',
  n: 'knight',
  p: 'pawn',
}

export const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']

export function parseFen(fen: string): Board {
  return fen
    .split(' ')[0]
    .split('/')
    .map((row) => {
      const squares: Square[] = []
      for (const ch of row) {
        if (/\d/.test(ch)) {
          for (let i = 0; i < Number(ch); i++) squares.push(null)
        } else {
          squares.push(ch as Piece)
        }
      }
      return squares
    })
}

export function colorOf(piece: Piece): Color {
  return piece === piece.toUpperCase() ? 'w' : 'b'
}

export function squareName(row: number, col: number) {
  return `${FILES[col]}${8 - row}`
}

const inside = (r: number, c: number) => r >= 0 && r < 8 && c >= 0 && c < 8

export function pseudoLegalMoves(board: Board, row: number, col: number): [number, number][] {
  const piece = board[row][col]
  if (!piece) return []
  const color = colorOf(piece)
  const type = piece.toLowerCase()
  const moves: [number, number][] = []

  const canLand = (r: number, c: number) => {
    const target = board[r][c]
    return !target || colorOf(target) !== color
  }

  const slide = (dirs: [number, number][]) => {
    for (const [dr, dc] of dirs) {
      let r = row + dr
      let c = col + dc
      while (inside(r, c)) {
        const target = board[r][c]
        if (!target) {
          moves.push([r, c])
        } else {
          if (colorOf(target) !== color) moves.push([r, c])
          break
        }
        r += dr
        c += dc
      }
    }
  }

  const step = (deltas: [number, number][]) => {
    for (const [dr, dc] of deltas) {
      const r = row + dr
      const c = col + dc
      if (inside(r, c) && canLand(r, c)) moves.push([r, c])
    }
  }

  const straight: [number, number][] = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]
  const diagonal: [number, number][] = [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ]

  switch (type) {
    case 'p': {
      const dir = color === 'w' ? -1 : 1
      const startRow = color === 'w' ? 6 : 1
      if (inside(row + dir, col) && !board[row + dir][col]) {
        moves.push([row + dir, col])
        if (row === startRow && !board[row + dir * 2][col]) moves.push([row + dir * 2, col])
      }
      for (const dc of [-1, 1]) {
        const r = row + dir
        const c = col + dc
        const target = inside(r, c) ? board[r][c] : null
        if (target && colorOf(target) !== color) moves.push([r, c])
      }
      break
    }
    case 'n':
      step([
        [2, 1],
        [2, -1],
        [-2, 1],
        [-2, -1],
        [1, 2],
        [1, -2],
        [-1, 2],
        [-1, -2],
      ])
      break
    case 'b':
      slide(diagonal)
      break
    case 'r':
      slide(straight)
      break
    case 'q':
      slide([...straight, ...diagonal])
      break
    case 'k':
      step([...straight, ...diagonal])
      break
  }

  return moves
}

export function applyMove(board: Board, from: [number, number], to: [number, number]): Board {
  const next = board.map((r) => [...r])
  let piece = next[from[0]][from[1]]
  if (piece === 'P' && to[0] === 0) piece = 'Q'
  if (piece === 'p' && to[0] === 7) piece = 'q'
  next[to[0]][to[1]] = piece
  next[from[0]][from[1]] = null
  return next
}

export function notation(board: Board, from: [number, number], to: [number, number]) {
  const piece = board[from[0]][from[1]]
  if (!piece) return ''
  const capture = board[to[0]][to[1]] ? 'x' : ''
  const type = piece.toUpperCase()
  const dest = squareName(to[0], to[1])
  if (type === 'P') return capture ? `${FILES[from[1]]}x${dest}` : dest
  return `${type}${capture}${dest}`
}

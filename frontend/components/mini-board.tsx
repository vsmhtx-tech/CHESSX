import { GLYPHS, colorOf, parseFen } from '@/lib/chess'
import { cn } from '@/lib/utils'

export function MiniBoard({ fen, label }: { fen: string; label: string }) {
  const board = parseFen(fen)

  return (
    <div
      role="img"
      aria-label={label}
      className="@container grid aspect-square w-full grid-cols-8 grid-rows-8 overflow-hidden rounded-md border border-primary/25"
    >
      {board.map((row, r) =>
        row.map((piece, c) => (
          <div
            key={`${r}-${c}`}
            className={cn('flex items-center justify-center', (r + c) % 2 === 0 ? 'bg-board-light' : 'bg-board-dark')}
          >
            {piece && (
              <span
                aria-hidden="true"
                className={cn(
                  'select-none text-[9.5cqw] leading-none',
                  colorOf(piece) === 'w' ? 'piece-white' : 'piece-black',
                )}
              >
                {GLYPHS[piece.toLowerCase()]}
              </span>
            )}
          </div>
        )),
      )}
    </div>
  )
}

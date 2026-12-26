import { getBestMove, type Difficulty } from './engine'

type AIRequest = {
  fen: string
  difficulty: Difficulty
  requestId: number
}

type AIResponse = {
  move: ReturnType<typeof getBestMove>
  requestId: number
  error?: string
}

self.onmessage = (event: MessageEvent<AIRequest>) => {
  const { fen, difficulty, requestId } = event.data

  try {
    const move = getBestMove(fen, difficulty)

    const response: AIResponse = {
      move,
      requestId,
    }

    self.postMessage(response)
  } catch (error) {
    const response: AIResponse = {
      move: null,
      requestId,
      error: error instanceof Error ? error.message : 'AI calculation failed',
    }

    self.postMessage(response)
  }
}

export {}
type SoundType = 'move' | 'capture' | 'check' | 'gameover'

let audioContext: AudioContext | null = null

export function playSound(type: SoundType): void {
  if (typeof window === 'undefined') return

  try {
    if (!audioContext) {
      audioContext = new window.AudioContext()
    }

    if (audioContext.state === 'suspended') {
      void audioContext.resume()
    }

    const sounds: Record<
      SoundType,
      { frequency: number; duration: number }
    > = {
      move: { frequency: 440, duration: 0.08 },
      capture: { frequency: 300, duration: 0.12 },
      check: { frequency: 660, duration: 0.18 },
      gameover: { frequency: 220, duration: 0.35 },
    }

    const sound = sounds[type]
    const oscillator = audioContext.createOscillator()
    const gain = audioContext.createGain()

    oscillator.type = 'sine'
    oscillator.frequency.value = sound.frequency

    gain.gain.setValueAtTime(0.15, audioContext.currentTime)
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + sound.duration
    )

    oscillator.connect(gain)
    gain.connect(audioContext.destination)

    oscillator.start()
    oscillator.stop(audioContext.currentTime + sound.duration)
  } catch (error) {
    console.error('Sound playback error:', error)
  }
}
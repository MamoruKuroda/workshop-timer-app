import pafupafuAudio from '@/assets/audio/Pafupafu.mp3'

export class SoundManager {
  private audioBuffer: AudioBuffer | null = null
  private audioContext: AudioContext | null = null
  
  constructor() {
    if (typeof window !== 'undefined') {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      this.loadAudio()
    }
  }

  private async loadAudio(): Promise<void> {
    try {
      if (!this.audioContext) return
      
      const response = await fetch(pafupafuAudio)
      const arrayBuffer = await response.arrayBuffer()
      this.audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer)
    } catch (error) {
      console.warn('Failed to load audio:', error)
    }
  }

  async playSound(volume: number = 1): Promise<void> {
    try {
      if (!this.audioContext || !this.audioBuffer) return

      // Resume AudioContext if suspended (required for user interaction)
      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume()
      }

      // Create audio source and gain node
      const source = this.audioContext.createBufferSource()
      const gainNode = this.audioContext.createGain()
      
      source.buffer = this.audioBuffer
      gainNode.gain.value = Math.max(0, Math.min(1, volume))
      
      // Connect nodes
      source.connect(gainNode)
      gainNode.connect(this.audioContext.destination)
      
      // Play audio for 7 seconds
      source.start()
      source.stop(this.audioContext.currentTime + 7)
      
    } catch (error) {
      console.warn('Failed to play sound:', error)
    }
  }
}
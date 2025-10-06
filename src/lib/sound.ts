export class SoundManager {
  private audioContext: AudioContext | null = null
  
  constructor() {
    if (typeof window !== 'undefined') {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    }
  }

  private async createTone(frequency: number, duration: number, type: OscillatorType = 'sine'): Promise<AudioBuffer> {
    if (!this.audioContext) throw new Error('AudioContext not available')
    
    const sampleRate = this.audioContext.sampleRate
    const length = sampleRate * duration
    const buffer = this.audioContext.createBuffer(1, length, sampleRate)
    const data = buffer.getChannelData(0)

    for (let i = 0; i < length; i++) {
      const t = i / sampleRate
      let value = 0
      
      switch (type) {
        case 'sine':
          value = Math.sin(2 * Math.PI * frequency * t)
          break
        case 'square':
          value = Math.sin(2 * Math.PI * frequency * t) > 0 ? 1 : -1
          break
        case 'triangle':
          value = (2 / Math.PI) * Math.asin(Math.sin(2 * Math.PI * frequency * t))
          break
        default:
          value = Math.sin(2 * Math.PI * frequency * t)
      }
      
      // Apply envelope - gentler decay for longer sounds
      const envelope = Math.exp(-0.8 * t)
      data[i] = value * envelope
    }

    return buffer
  }

  private async createChime(): Promise<AudioBuffer[]> {
    return Promise.all([
      this.createTone(523.25, 2.0), // C5
      this.createTone(659.25, 2.5), // E5
      this.createTone(783.99, 2.5)  // G5
    ])
  }

  private async createApplause(): Promise<AudioBuffer> {
    if (!this.audioContext) throw new Error('AudioContext not available')
    
    const sampleRate = this.audioContext.sampleRate
    const duration = 7
    const length = sampleRate * duration
    const buffer = this.audioContext.createBuffer(1, length, sampleRate)
    const data = buffer.getChannelData(0)

    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() - 0.5) * Math.exp(-i / (length * 0.3))
    }

    return buffer
  }

  private async createFanfare(): Promise<AudioBuffer[]> {
    return Promise.all([
      this.createTone(261.63, 1.5, 'square'), // C4
      this.createTone(329.63, 1.8, 'square'), // E4
      this.createTone(392.00, 2.0, 'square'), // G4
      this.createTone(523.25, 2.2, 'square')  // C5
    ])
  }

  private async createDing(): Promise<AudioBuffer> {
    return this.createTone(800, 7.0)
  }

  private async playBuffer(buffer: AudioBuffer, volume: number = 1): Promise<void> {
    if (!this.audioContext) return

    const source = this.audioContext.createBufferSource()
    const gainNode = this.audioContext.createGain()
    
    source.buffer = buffer
    gainNode.gain.value = Math.max(0, Math.min(1, volume))
    
    source.connect(gainNode)
    gainNode.connect(this.audioContext.destination)
    
    source.start()
  }

  private async playBufferSequence(buffers: AudioBuffer[], volume: number = 1, delay: number = 0.1): Promise<void> {
    for (let i = 0; i < buffers.length; i++) {
      setTimeout(() => {
        this.playBuffer(buffers[i], volume)
      }, i * delay * 1000)
    }
  }

  async playSound(soundId: string, volume: number = 1): Promise<void> {
    try {
      if (!this.audioContext) return

      // Resume AudioContext if suspended (required for user interaction)
      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume()
      }

      switch (soundId) {
        case 'chime':
          const chimeBuffers = await this.createChime()
          await this.playBufferSequence(chimeBuffers, volume, 1.5)
          break
        
        case 'applause':
          const applauseBuffer = await this.createApplause()
          await this.playBuffer(applauseBuffer, volume)
          break
        
        case 'fanfare':
          const fanfareBuffers = await this.createFanfare()
          await this.playBufferSequence(fanfareBuffers, volume, 1.2)
          break
        
        case 'ding':
          const dingBuffer = await this.createDing()
          await this.playBuffer(dingBuffer, volume)
          break
      }
    } catch (error) {
      console.warn('Failed to play sound:', error)
    }
  }
}
// Subtle procedural Web Audio synthesis — OFF by default, zero network audio files required

class StudioAudioEngine {
  constructor() {
    this.enabled = false
    this.ctx = null
  }

  setEnabled(val) {
    this.enabled = Boolean(val)
    if (this.enabled) {
      this.ensureContext()
      this.playTone(523.25, 0.08, 0.04, 'sine')
    }
  }

  ensureContext() {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  playTone(freq = 320, duration = 0.12, gainPeak = 0.03, type = 'sine') {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = type
    osc.frequency.setValueAtTime(freq, now)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + duration + 0.02)
  }

  playDoorHover() {
    this.playTone(293.66, 0.09, 0.018, 'triangle')
  }

  playDoorOpen() {
    if (!this.enabled) return
    this.playTone(196.0, 0.45, 0.045, 'sine')
    setTimeout(() => this.playTone(293.66, 0.5, 0.032, 'triangle'), 70)
    setTimeout(() => this.playTone(440.0, 0.6, 0.024, 'sine'), 150)
  }

  playDoorReturn() {
    if (!this.enabled) return
    this.playTone(392.0, 0.25, 0.028, 'sine')
    setTimeout(() => this.playTone(261.63, 0.35, 0.028, 'sine'), 75)
  }
}

export const studioAudio = new StudioAudioEngine()

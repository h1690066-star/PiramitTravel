// Generate a quiet wind bed with slow, overlapping tones only after opt-in.
export function bindSound(button) {
  let context,
    gain,
    enabled = false
  function initialise() {
    context = new AudioContext()
    gain = context.createGain()
    gain.gain.value = 0
    gain.connect(context.destination)

    const noise = context.createBuffer(1, context.sampleRate * 6, context.sampleRate)
    const signal = noise.getChannelData(0)
    for (let i = 0; i < signal.length; i++) signal[i] = 2 * Math.random() - 1
    const breeze = context.createBufferSource()
    breeze.buffer = noise
    breeze.loop = true
    const filter = context.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 410
    breeze.connect(filter).connect(gain)
    breeze.start()

    ;[73.42, 110, 146.83, 185, 220, 277.18, 329.63, 440].forEach((frequency, index) => {
      const tone = context.createOscillator()
      const volume = context.createGain()
      const wave = context.createOscillator()
      const depth = context.createGain()
      wave.frequency.value = 0.042 + index * 0.017
      depth.gain.value = volume.gain.value = 0.042 / (1 + index * 0.4)
      wave.connect(depth).connect(volume.gain)
      tone.frequency.value = frequency
      tone.connect(volume).connect(gain)
      wave.start()
      tone.start()
    })
  }
  button.addEventListener('click', async () => {
    if (!context) initialise()
    enabled = !enabled
    button.setAttribute('aria-pressed', enabled)
    if (enabled) await context.resume()
    gain.gain.setTargetAtTime(enabled ? 0.54 : 0, context.currentTime, enabled ? 0.55 : 0.08)
    if (!enabled)
      setTimeout(() => {
        if (!enabled) context.suspend()
      }, 600)
  })
  document.addEventListener('visibilitychange', () => {
    if (enabled) document.hidden ? context.suspend() : context.resume()
  })
}

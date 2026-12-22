const SECONDS = 2.4
const DAMPING = 0.996
const VOLUME = 0.3
const buffers = new Map<number, AudioBuffer>()
let context: AudioContext | undefined

function pluckedString(audio: AudioContext, hz: number): AudioBuffer {
  const { sampleRate } = audio
  const buffer = audio.createBuffer(1, sampleRate * SECONDS, sampleRate)
  const samples = buffer.getChannelData(0)
  const ring = Float32Array.from({ length: Math.round(sampleRate / hz) }, () => Math.random() * 2 - 1)
  for (let index = 0; index < samples.length; index++) {
    const here = index % ring.length
    const fade = 1 - index / samples.length
    samples[index] = ring[here] * fade
    ring[here] = (DAMPING * (ring[here] + ring[(here + 1) % ring.length])) / 2
  }
  return buffer
}

export function playTone(hz: number, delay = 0): void {
  context ??= new AudioContext()
  void context.resume()
  const buffer = buffers.get(hz) ?? pluckedString(context, hz)
  buffers.set(hz, buffer)
  const source = new AudioBufferSourceNode(context, { buffer })
  source.connect(new GainNode(context, { gain: VOLUME })).connect(context.destination)
  source.start(context.currentTime + delay)
}

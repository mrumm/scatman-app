function tone(
  ctx: AudioContext,
  frequency: number,
  start: number,
  duration: number,
  type: OscillatorType,
  peakGain = 0.16
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(peakGain, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export function playScatBurst(ctx: AudioContext) {
  const start = ctx.currentTime + 0.01;
  const notes = [330, 370, 415, 494, 415, 554, 494, 622];

  notes.forEach((note, i) => {
    const t = start + i * 0.06;
    tone(ctx, note, t, 0.11, i % 3 === 0 ? "square" : "triangle", 0.12);
  });
}

export function playYodelRise(ctx: AudioContext) {
  const start = ctx.currentTime + 0.01;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(280, start);
  osc.frequency.exponentialRampToValueAtTime(780, start + 0.24);
  osc.frequency.exponentialRampToValueAtTime(360, start + 0.45);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.2, start + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.52);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + 0.55);
}

export function playWobbleHorn(ctx: AudioContext) {
  const start = ctx.currentTime + 0.01;
  const osc = ctx.createOscillator();
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  const gain = ctx.createGain();

  osc.type = "square";
  osc.frequency.setValueAtTime(180, start);
  osc.frequency.linearRampToValueAtTime(260, start + 0.35);

  lfo.type = "sine";
  lfo.frequency.setValueAtTime(12, start);
  lfoGain.gain.setValueAtTime(25, start);

  lfo.connect(lfoGain);
  lfoGain.connect(osc.frequency);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.18, start + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.42);

  osc.connect(gain);
  gain.connect(ctx.destination);

  lfo.start(start);
  osc.start(start);
  lfo.stop(start + 0.42);
  osc.stop(start + 0.45);
}

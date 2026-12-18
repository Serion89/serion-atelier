// A low kiln hum synthesized in the browser: no audio files, no network.
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let suspendTimer: number | undefined;

function build(): void {
  ctx = new AudioContext();
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 380;
  filter.connect(master);

  for (const [freq, level] of [
    [55, 0.2],
    [82.6, 0.1],
    [110.4, 0.05],
  ]) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.frequency.value = freq;
    g.gain.value = level;
    osc.connect(g).connect(filter);
    osc.start();
  }

  // Brown noise for the fire.
  const buf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    data[i] = last * 3.2;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buf;
  noise.loop = true;
  const ng = ctx.createGain();
  ng.gain.value = 0.45;
  noise.connect(ng).connect(filter);
  noise.start();

  // Slow breathing on the filter.
  const lfo = ctx.createOscillator();
  const depth = ctx.createGain();
  lfo.frequency.value = 0.06;
  depth.gain.value = 160;
  lfo.connect(depth).connect(filter.frequency);
  lfo.start();
}

export async function setAmbient(on: boolean): Promise<void> {
  window.clearTimeout(suspendTimer);
  if (on) {
    if (!ctx) build();
    await ctx!.resume();
    master!.gain.setTargetAtTime(0.3, ctx!.currentTime, 0.8);
  } else if (ctx && master) {
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
    suspendTimer = window.setTimeout(() => ctx?.suspend(), 1500);
  }
}

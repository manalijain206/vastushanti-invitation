/**
 * शांत, सौम्य भारतीय ध्यानस्थ पार्श्वसंगीत इंजिन
 * कस्टम MP3 लिंक असल्यास ती वाजवते, अन्यथा Web Audio API द्वारे मधुर तानपुरा व शांत स्वर वाजवते.
 */
export function createAmbientPlayer(customUrl = '', targetVolume = 0.24) {
  let audioEl = null;
  let ctx = null;
  let masterGain = null;
  let chimeTimer = null;
  let droneOscs = [];
  let isPlaying = false;
  let isMuted = false;

  const PENTATONIC_FREQS = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33]; // राग भूपाली (D, E, F#, A, B, D5)

  function setupCustomAudio() {
    if (audioEl) return;
    audioEl = new Audio(customUrl);
    audioEl.loop = true;
    audioEl.volume = isMuted ? 0 : targetVolume;
  }

  function playSoftChime() {
    if (!ctx || !masterGain || !isPlaying || isMuted) return;
    if (ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const freq = PENTATONIC_FREQS[Math.floor(Math.random() * PENTATONIC_FREQS.length)];

    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harm.type = 'triangle';
    harm.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1150, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.11, now + 0.14);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.14, now);

    osc.connect(filter);
    harm.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(env);
    env.connect(masterGain);

    osc.start(now);
    harm.start(now);
    osc.stop(now + 4.5);
    harm.stop(now + 4.5);
  }

  function setupSynthesizedAudio() {
    if (ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(isMuted ? 0 : targetVolume, ctx.currentTime);
    masterGain.connect(ctx.destination);

    // मऊ लो-पास फिल्टरसह तानपुरा ड्रोन (Sa - Pa - Sa)
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.setValueAtTime(460, ctx.currentTime);
    droneFilter.connect(masterGain);

    const droneSpecs = [
      { freq: 146.83, type: 'sine', gain: 0.22 },
      { freq: 220.0, type: 'sine', gain: 0.12 },
      { freq: 293.66, type: 'triangle', gain: 0.06 }
    ];

    droneOscs = droneSpecs.map((spec, index) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();

      osc.type = spec.type;
      osc.frequency.setValueAtTime(spec.freq, ctx.currentTime);
      g.gain.setValueAtTime(spec.gain, ctx.currentTime);

      // हळुवार श्वासासारखा नाद बदल
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.14 + index * 0.04, ctx.currentTime);
      lfoGain.gain.setValueAtTime(spec.gain * 0.22, ctx.currentTime);

      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);
      osc.connect(g);
      g.connect(droneFilter);

      osc.start();
      lfo.start();
      return { osc, lfo };
    });
  }

  async function start() {
    if (customUrl) {
      setupCustomAudio();
      try {
        await audioEl.play();
        isPlaying = true;
        return true;
      } catch {
        return false;
      }
    }

    setupSynthesizedAudio();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    isPlaying = true;
    masterGain.gain.setTargetAtTime(isMuted ? 0 : targetVolume, ctx.currentTime, 0.45);

    if (!chimeTimer) {
      playSoftChime();
      chimeTimer = setInterval(playSoftChime, 4200);
    }
    return true;
  }

  function pause() {
    isPlaying = false;
    if (customUrl && audioEl) {
      audioEl.pause();
      return;
    }
    if (ctx && masterGain) {
      masterGain.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
    }
    if (chimeTimer) {
      clearInterval(chimeTimer);
      chimeTimer = null;
    }
  }

  function setMuted(muted) {
    isMuted = muted;
    if (customUrl && audioEl) {
      audioEl.volume = muted ? 0 : targetVolume;
      return;
    }
    if (ctx && masterGain && isPlaying) {
      masterGain.gain.setTargetAtTime(muted ? 0 : targetVolume, ctx.currentTime, 0.2);
    }
  }

  function dispose() {
    pause();
    if (audioEl) {
      audioEl.src = '';
      audioEl = null;
    }
    droneOscs.forEach(({ osc, lfo }) => {
      try {
        osc.stop();
        lfo.stop();
      } catch {
        // Ignore already stopped oscillators
      }
    });
    droneOscs = [];
    if (ctx) {
      ctx.close().catch(() => {});
      ctx = null;
    }
  }

  return {
    start,
    pause,
    setMuted,
    dispose
  };
}

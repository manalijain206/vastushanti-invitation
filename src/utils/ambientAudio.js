/**
 * पार्श्वसंगीत इंजिन:
 * १. कस्टम MP3 लिंक (customAudioUrl) असल्यास ती वाजवते.
 * २. अधिकृत YouTube IFrame Player API द्वारे "स्वर्ग हा नवा" (youtubeVideoId) गाणे वाजवते.
 * ३. इंटरनेट/YouTube उपलब्ध नसल्यास सुरक्षित फॉलबॅक म्हणून शांत भारतीय वाद्यसंगीत वाजवते.
 */

let ytScriptPromise = null;

function loadYouTubeIframeAPI() {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'));
  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }
  if (ytScriptPromise) return ytScriptPromise;

  ytScriptPromise = new Promise((resolve, reject) => {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      resolve(window.YT);
    };

    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => reject(new Error('YouTube API failed to load'));
      document.head.appendChild(tag);
    }

    setTimeout(() => {
      if (window.YT && typeof window.YT.Player === 'function') {
        resolve(window.YT);
      } else {
        reject(new Error('YouTube API timeout'));
      }
    }, 8000);
  });

  return ytScriptPromise;
}

export function createAmbientPlayer(
  customUrl = '',
  targetVolume = 0.35,
  youtubeVideoId = ''
) {
  let audioEl = null;
  let ytPlayer = null;
  let ytHostEl = null;
  let ytReady = false;
  let ytFailed = false;
  let pendingPlay = false;

  let ctx = null;
  let masterGain = null;
  let chimeTimer = null;
  let droneOscs = [];
  let isPlaying = false;
  let isMuted = false;

  const PENTATONIC_FREQS = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33];

  function setupCustomAudio() {
    if (audioEl) return;
    audioEl = new Audio(customUrl);
    audioEl.loop = true;
    audioEl.volume = isMuted ? 0 : targetVolume;
  }

  function applyYouTubeVolumeAndMute() {
    if (!ytPlayer || !ytReady) return;
    const volPercent = Math.round(Math.min(Math.max(targetVolume, 0), 1) * 100);
    try {
      ytPlayer.setVolume(volPercent);
      if (isMuted) {
        ytPlayer.mute();
      } else {
        ytPlayer.unMute();
      }
    } catch {
      // Ignore player state errors during teardown
    }
  }

  function initYouTubePlayer() {
    if (!youtubeVideoId || customUrl || ytPlayer || ytFailed) return;

    ytHostEl = document.createElement('div');
    ytHostEl.setAttribute('aria-hidden', 'true');
    ytHostEl.style.position = 'fixed';
    ytHostEl.style.bottom = '0';
    ytHostEl.style.right = '0';
    ytHostEl.style.width = '2px';
    ytHostEl.style.height = '2px';
    ytHostEl.style.opacity = '0.01';
    ytHostEl.style.pointerEvents = 'none';
    ytHostEl.style.overflow = 'hidden';
    ytHostEl.style.zIndex = '-1';

    const innerDiv = document.createElement('div');
    innerDiv.id = `yt-vastu-music-${Math.random().toString(36).slice(2, 9)}`;
    ytHostEl.appendChild(innerDiv);
    document.body.appendChild(ytHostEl);

    loadYouTubeIframeAPI()
      .then((YT) => {
        if (!ytHostEl) return;
        ytPlayer = new YT.Player(innerDiv.id, {
          width: '200',
          height: '200',
          videoId: youtubeVideoId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            loop: 1,
            playlist: youtubeVideoId,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin
          },
          events: {
            onReady: () => {
              ytReady = true;
              applyYouTubeVolumeAndMute();
              if (pendingPlay && isPlaying) {
                pendingPlay = false;
                try {
                  ytPlayer.playVideo();
                } catch {
                  // Fallback handled below if needed
                }
              }
            },
            onStateChange: (event) => {
              if (event.data === YT.PlayerState.ENDED && isPlaying) {
                try {
                  ytPlayer.seekTo(0);
                  ytPlayer.playVideo();
                } catch {
                  // Ignore seek errors
                }
              }
            },
            onError: () => {
              ytFailed = true;
              if (isPlaying) {
                startSynthesizedFallback();
              }
            }
          }
        });
      })
      .catch(() => {
        ytFailed = true;
        if (isPlaying) {
          startSynthesizedFallback();
        }
      });
  }

  // पेज लोड होताच YouTube प्लेयर प्रीलोड करणे (ज्यामुळे स्पर्श करताच गाणे लगेच सुरू होईल)
  if (!customUrl && youtubeVideoId) {
    initYouTubePlayer();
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

  async function startSynthesizedFallback() {
    setupSynthesizedAudio();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    masterGain.gain.setTargetAtTime(isMuted ? 0 : targetVolume, ctx.currentTime, 0.45);
    if (!chimeTimer) {
      playSoftChime();
      chimeTimer = setInterval(playSoftChime, 4200);
    }
    return true;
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

    if (youtubeVideoId && !ytFailed) {
      isPlaying = true;
      initYouTubePlayer();
      if (ytPlayer && ytReady) {
        applyYouTubeVolumeAndMute();
        try {
          ytPlayer.playVideo();
        } catch {
          return startSynthesizedFallback();
        }
      } else {
        pendingPlay = true;
      }
      return true;
    }

    isPlaying = true;
    return startSynthesizedFallback();
  }

  function pause() {
    isPlaying = false;
    pendingPlay = false;

    if (customUrl && audioEl) {
      audioEl.pause();
      return;
    }

    if (ytPlayer && ytReady) {
      try {
        ytPlayer.pauseVideo();
      } catch {
        // Ignore pause error
      }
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
    if (ytPlayer && ytReady) {
      applyYouTubeVolumeAndMute();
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
    if (ytPlayer && typeof ytPlayer.destroy === 'function') {
      try {
        ytPlayer.destroy();
      } catch {
        // Ignore destroy errors
      }
      ytPlayer = null;
    }
    if (ytHostEl && ytHostEl.parentNode) {
      ytHostEl.parentNode.removeChild(ytHostEl);
      ytHostEl = null;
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

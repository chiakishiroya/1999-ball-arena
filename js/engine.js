/* === MODULE: CORE ENGINE (Audio, State, Targeting, Unified Status & Combat) === */

// ---- 1. Persistent Audio Settings, Procedural Web Audio SFX & 8-bit BGM ----
const AUDIO_STORE_KEY = 'arena1999_audio_v1';
const BGM_TRACKS = [
  {
    id: 'classic',
    name: '经典竞技场',
    src: './assets/audio/bgm_classic.m4a'
  },
  {
    id: 'groove',
    name: '复古律动',
    src: './assets/audio/bgm_groove.m4a'
  }
];
const BGM_STINGERS = {
  win: './assets/audio/fanfare_win.m4a',
  lose: './assets/audio/fanfare_lose.m4a'
};

function findBgmTrack(trackId) {
  return BGM_TRACKS.find(t => t.id === trackId) || BGM_TRACKS[0];
}

const AudioPrefs = (() => {
  const defaults = { sfxEnabled: true, sfxVolume: 0.8, bgmEnabled: true, bgmVolume: 0.45, bgmTrackId: BGM_TRACKS[0].id };
  let data = { ...defaults };
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(AUDIO_STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.sfxEnabled === 'boolean') data.sfxEnabled = parsed.sfxEnabled;
        if (typeof parsed.bgmEnabled === 'boolean') data.bgmEnabled = parsed.bgmEnabled;
        if (typeof parsed.sfxVolume === 'number' && !Number.isNaN(parsed.sfxVolume)) {
          data.sfxVolume = Math.max(0, Math.min(1, parsed.sfxVolume));
        }
        if (typeof parsed.bgmVolume === 'number' && !Number.isNaN(parsed.bgmVolume)) {
          data.bgmVolume = Math.max(0, Math.min(1, parsed.bgmVolume));
        }
        if (typeof parsed.bgmTrackId === 'string' && BGM_TRACKS.some(t => t.id === parsed.bgmTrackId)) {
          data.bgmTrackId = parsed.bgmTrackId;
        }
      }
    }
  } catch (_) {}

  function save() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(AUDIO_STORE_KEY, JSON.stringify(data));
      }
    } catch (_) {}
  }

  return { data, save };
})();

const SFX = (() => {
  let ctx = null;
  let masterBus = null;

  function isHidden() {
    return typeof document !== 'undefined' && (document.hidden || document.visibilityState === 'hidden');
  }

  function ensure() {
    if (isHidden() || !AudioPrefs.data.sfxEnabled || AudioPrefs.data.sfxVolume <= 0.001) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      if (typeof ctx.createDynamicsCompressor === 'function') {
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-14, ctx.currentTime);
        comp.knee.setValueAtTime(18, ctx.currentTime);
        comp.ratio.setValueAtTime(6, ctx.currentTime);
        comp.attack.setValueAtTime(0.004, ctx.currentTime);
        comp.release.setValueAtTime(0.14, ctx.currentTime);
        comp.connect(ctx.destination);
        masterBus = comp;
      } else {
        masterBus = ctx.destination;
      }
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function getOutput() {
    const c = ensure();
    return c ? (masterBus || c.destination) : null;
  }

  function tone(freq, freqEnd, dur, type = 'triangle', vol = 0.12, delay = 0) {
    const c = ensure();
    if (!c) return;
    const out = masterBus || c.destination;
    const scaledVol = Math.max(0.0002, vol * AudioPrefs.data.sfxVolume);
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (freqEnd !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(25, freqEnd), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(scaledVol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(out);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  return {
    get enabled() { return AudioPrefs.data.sfxEnabled; },
    get volume() { return AudioPrefs.data.sfxVolume; },
    get muted() { return !AudioPrefs.data.sfxEnabled; },
    getContext: ensure,
    getOutput,
    char(charId, cue, opts) {
      if (typeof SFX._playChar === 'function') {
        return SFX._playChar(charId, cue, opts);
      }
      return false;
    },
    suspendForBackground() {
      if (ctx && ctx.state === 'running') {
        ctx.suspend().catch(() => {});
      }
    },
    resumeFromBackground() {
      if (!isHidden() && ctx && ctx.state === 'suspended' && AudioPrefs.data.sfxEnabled && AudioPrefs.data.sfxVolume > 0.001) {
        ctx.resume().catch(() => {});
      }
    },
    setEnabled(val) {
      AudioPrefs.data.sfxEnabled = !!val;
      AudioPrefs.save();
      return AudioPrefs.data.sfxEnabled;
    },
    setVolume(val) {
      AudioPrefs.data.sfxVolume = Math.max(0, Math.min(1, Number(val) || 0));
      AudioPrefs.save();
      return AudioPrefs.data.sfxVolume;
    },
    toggleMute() {
      AudioPrefs.data.sfxEnabled = !AudioPrefs.data.sfxEnabled;
      AudioPrefs.save();
      return !AudioPrefs.data.sfxEnabled;
    },
    click()   { tone(620, 480, 0.055, 'triangle', 0.08); },
    launch()  { tone(240, 560, 0.18, 'sawtooth', 0.11); tone(480, 880, 0.14, 'triangle', 0.08, 0.04); },
    wallHit() { tone(190, 110, 0.07, 'sine', 0.09); },
    ballHit() { tone(310, 120, 0.11, 'triangle', 0.14); },
    shield()  { tone(520, 780, 0.12, 'sine', 0.10); },
    slash()   { tone(720, 180, 0.14, 'sawtooth', 0.11); },
    swordSlash(isFull) {
      tone(isFull ? 960 : 720, isFull ? 220 : 180, isFull ? 0.22 : 0.15, 'sawtooth', isFull ? 0.15 : 0.11);
      if (isFull) {
        tone(520, 1040, 0.20, 'triangle', 0.12, 0.03);
        tone(180, 65, 0.22, 'sine', 0.14, 0.02);
      }
    },
    explode() { tone(140, 42, 0.24, 'sawtooth', 0.16); },
    laser()   { tone(440, 260, 0.22, 'square', 0.09); },
    heal()    { tone(460, 720, 0.14, 'sine', 0.08); },
    reset()   { tone(520, 960, 0.16, 'triangle', 0.10); },
    win()     { tone(523, 523, 0.14, 'triangle', 0.12, 0); tone(659, 659, 0.14, 'triangle', 0.12, 0.11); tone(784, 1046, 0.28, 'triangle', 0.14, 0.22); },
    lose()    { tone(392, 349, 0.18, 'sawtooth', 0.10, 0); tone(311, 220, 0.30, 'sawtooth', 0.11, 0.16); }
  };
})();

const BGM = (() => {
  let audio = null;
  let stingerAudio = null;
  let stingerActive = false;
  let loadedTrackId = null;
  let unlocked = false;
  let started = false;
  let readyToPlay = false;
  let pausedByBackground = false;
  let lifecycleBound = false;

  function isPageHidden() {
    return typeof document !== 'undefined' && (document.hidden || document.visibilityState === 'hidden');
  }

  function getActiveTrack() {
    return findBgmTrack(AudioPrefs.data.bgmTrackId);
  }

  function ensureAudio() {
    const track = getActiveTrack();
    if (!audio && typeof Audio !== 'undefined' && track && track.src) {
      audio = new Audio(track.src);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = AudioPrefs.data.bgmEnabled ? AudioPrefs.data.bgmVolume : 0;
      loadedTrackId = track.id;
    } else if (audio && track && loadedTrackId !== track.id) {
      try { audio.pause(); } catch (_) {}
      audio.src = track.src;
      audio.loop = true;
      audio.currentTime = 0;
      audio.load();
      loadedTrackId = track.id;
    }
    return audio;
  }

  function stopStingerInternal() {
    stingerActive = false;
    if (stingerAudio) {
      try {
        stingerAudio.onended = null;
        stingerAudio.onerror = null;
        stingerAudio.pause();
        stingerAudio.currentTime = 0;
      } catch (_) {}
    }
  }

  function applyState(tryPlay = false) {
    const a = ensureAudio();
    if (!a) return Promise.resolve(false);
    const active = AudioPrefs.data.bgmEnabled && AudioPrefs.data.bgmVolume > 0.001;
    a.muted = false;
    a.volume = active ? AudioPrefs.data.bgmVolume : 0;
    if (stingerAudio) stingerAudio.volume = active ? AudioPrefs.data.bgmVolume : 0;

    if (isPageHidden()) {
      if (stingerActive && stingerAudio && !stingerAudio.paused) {
        pausedByBackground = true;
        stingerAudio.pause();
      } else if (!a.paused) {
        pausedByBackground = true;
        a.pause();
      }
      return Promise.resolve(false);
    }

    if (stingerActive && stingerAudio) {
      if (!active) {
        stopStingerInternal();
        return Promise.resolve(false);
      } else if (tryPlay && stingerAudio.paused) {
        return stingerAudio.play().then(() => {
          unlocked = true;
          started = true;
          pausedByBackground = false;
          return true;
        }).catch(() => false);
      }
      return Promise.resolve(!stingerAudio.paused);
    }

    if (active) {
      if (tryPlay && a.paused) {
        return a.play().then(() => {
          unlocked = true;
          started = true;
          pausedByBackground = false;
          return true;
        }).catch(() => false);
      }
      return Promise.resolve(!a.paused);
    } else if (!a.paused) {
      pausedByBackground = false;
      a.pause();
    }
    return Promise.resolve(false);
  }

  function pauseForBackground() {
    if (stingerActive && stingerAudio && !stingerAudio.paused) {
      pausedByBackground = true;
      stingerAudio.pause();
    }
    if (audio && !audio.paused) {
      pausedByBackground = true;
      audio.pause();
    }
  }

  function stopCompletely() {
    pausedByBackground = false;
    stopStingerInternal();
    if (audio) {
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch (_) {}
    }
  }

  function resumeFromBackground() {
    if (isPageHidden()) return;
    if (pausedByBackground || unlocked) {
      applyState(true);
    }
  }

  function bindLifecycleListeners() {
    if (lifecycleBound || typeof window === 'undefined' || typeof document === 'undefined') return;
    lifecycleBound = true;

    const handleHide = () => {
      pauseForBackground();
      SFX.suspendForBackground();
    };
    const handleStop = () => {
      stopCompletely();
      SFX.suspendForBackground();
    };
    const handleShow = () => {
      if (!isPageHidden()) {
        resumeFromBackground();
        SFX.resumeFromBackground();
      }
    };

    document.addEventListener('visibilitychange', () => {
      if (isPageHidden()) handleHide();
      else handleShow();
    });
    window.addEventListener('blur', handleHide);
    window.addEventListener('focus', handleShow);
    window.addEventListener('pagehide', handleStop);
    window.addEventListener('pageshow', handleShow);
    window.addEventListener('beforeunload', handleStop);
    window.addEventListener('unload', handleStop);
    document.addEventListener('freeze', handleStop);
    document.addEventListener('resume', handleShow);

    // Prime audio if user taps during loading; auto-start or resume reliably on first valid gesture after loading
    const handleUserGesture = () => {
      if (isPageHidden()) return;
      const active = AudioPrefs.data.bgmEnabled && AudioPrefs.data.bgmVolume > 0.001;
      if (!active) return;

      if (!readyToPlay) {
        if (!unlocked) {
          const a = ensureAudio();
          if (a && a.paused) {
            a.muted = true;
            a.play().then(() => {
              unlocked = true;
              if (!readyToPlay) {
                try { a.pause(); a.currentTime = 0; } catch (_) {}
              } else {
                a.muted = false;
                a.volume = AudioPrefs.data.bgmVolume;
                started = true;
              }
            }).catch(() => {
              a.muted = false;
            });
          }
        }
        return;
      }

      if (pausedByBackground || !started || (audio && audio.paused && !stingerActive)) {
        applyState(true);
      }
    };
    window.addEventListener('pointerdown', handleUserGesture, { capture: true, passive: true });
    window.addEventListener('click', handleUserGesture, { capture: true, passive: true });
    window.addEventListener('touchend', handleUserGesture, { capture: true, passive: true });
    window.addEventListener('keydown', handleUserGesture, { capture: true, passive: true });
  }

  bindLifecycleListeners();

  return {
    get enabled() { return AudioPrefs.data.bgmEnabled; },
    get volume() { return AudioPrefs.data.bgmVolume; },
    get tracks() { return BGM_TRACKS; },
    get trackId() { return getActiveTrack().id; },
    get currentTrack() { return getActiveTrack(); },
    preloadActiveTrack(timeoutMs = 8000) {
      return new Promise(resolve => {
        const a = ensureAudio();
        if (!a || a.readyState >= 3) {
          resolve(true);
          return;
        }
        let done = false;
        const finish = (ok) => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          a.removeEventListener('canplaythrough', onReady);
          a.removeEventListener('canplay', onReady);
          a.removeEventListener('loadeddata', onReady);
          a.removeEventListener('error', onErr);
          resolve(ok);
        };
        const onReady = () => finish(true);
        const onErr = () => finish(false);
        const timer = setTimeout(() => finish(false), timeoutMs);
        a.addEventListener('canplaythrough', onReady, { once: true });
        a.addEventListener('canplay', onReady, { once: true });
        a.addEventListener('loadeddata', onReady, { once: true });
        a.addEventListener('error', onErr, { once: true });
        if (a.readyState === 0 && !unlocked) {
          try { a.load(); } catch (_) { finish(false); }
        }
      });
    },
    setTrack(trackId) {
      const nextTrack = findBgmTrack(trackId);
      const changed = nextTrack.id !== AudioPrefs.data.bgmTrackId || loadedTrackId !== nextTrack.id;
      AudioPrefs.data.bgmTrackId = nextTrack.id;
      AudioPrefs.save();
      stopStingerInternal();
      const a = ensureAudio();
      if (a && changed) {
        try { a.currentTime = 0; } catch (_) {}
      }
      unlocked = true;
      applyState(true);
      return nextTrack;
    },
    playStinger(type) {
      const src = BGM_STINGERS[type];
      if (!src || typeof Audio === 'undefined') return false;
      if (isPageHidden() || !AudioPrefs.data.bgmEnabled || AudioPrefs.data.bgmVolume <= 0.001) return false;

      stopStingerInternal();
      if (audio && !audio.paused) {
        try { audio.pause(); } catch (_) {}
      }

      if (!stingerAudio) {
        stingerAudio = new Audio(src);
        stingerAudio.preload = 'auto';
      } else {
        stingerAudio.src = src;
        stingerAudio.load();
      }
      stingerAudio.loop = false;
      stingerAudio.currentTime = 0;
      stingerAudio.volume = AudioPrefs.data.bgmVolume;
      stingerActive = true;

      const finishStinger = () => {
        if (!stingerActive) return;
        stingerActive = false;
        if (!isPageHidden() && AudioPrefs.data.bgmEnabled && AudioPrefs.data.bgmVolume > 0.001) {
          applyState(true);
        }
      };
      stingerAudio.onended = finishStinger;
      stingerAudio.onerror = finishStinger;

      stingerAudio.play().then(() => {
        unlocked = true;
        pausedByBackground = false;
      }).catch(() => {
        finishStinger();
      });
      return true;
    },
    stopStinger(resumeBgm = true) {
      const wasActive = stingerActive;
      stopStingerInternal();
      if (wasActive && resumeBgm) {
        applyState(true);
      }
    },
    startAfterPreload() {
      readyToPlay = true;
      return applyState(true);
    },
    unlockAndPlay() {
      readyToPlay = true;
      unlocked = true;
      return applyState(true);
    },
    pauseForBackground,
    resumeFromBackground,
    stopCompletely,
    setEnabled(val) {
      AudioPrefs.data.bgmEnabled = !!val;
      AudioPrefs.save();
      if (!AudioPrefs.data.bgmEnabled) pausedByBackground = false;
      applyState(true);
      return AudioPrefs.data.bgmEnabled;
    },
    setVolume(val) {
      AudioPrefs.data.bgmVolume = Math.max(0, Math.min(1, Number(val) || 0));
      AudioPrefs.save();
      applyState(true);
      return AudioPrefs.data.bgmVolume;
    }
  };
})();

// ---- 2. Global Game State ----
let GRID_CELLS = 8;

const state = {
  view: 'home',            // 'home' | 'mode' | 'codex' | 'select' | 'arena'
  gameMode: '1v1_classic', // '1v1_classic' | '1v1_draft' | '2v2_classic' | '2v2_draft'
  phase: 'select',         // 'select' | 'aim' | 'battle' | 'round_over' | 'match_over'
  round: 1,
  maxRounds: 3,
  playerWins: 0,
  aiWins: 0,
  usedCharIds: new Set(),  // Tracks characters already chosen/used across earlier rounds in classic modes
  roundChoices: [],
  selectedPlayerIds: [],
  selectedAiIds: [],
  draftStep: 0,
  draftPendingId: null,
  detailCharId: null,

  arenaSize: 480,
  cellSize: 60,
  aimAngle: 0,
  aiAimAngle: Math.PI,
  aimPoint: null,
  battleTime: 0,
  shakeTime: 0,
  shakeMag: 0,
  roundStats: { playerDmgDealt: 0, aiDmgDealt: 0 },
  training: {
    dummyMaxHp: 10000,
    dummyMovable: false,
    dummySpeed: 2.0,
    dummyColEnabled: false,
    dummyColDmg: 8,
    envEnabled: false,
    envMode: 'damage', // 'damage' | 'heal'
    envRate: 10,
    envTick: 0,
    paused: false,
    dummyPlaced: false,
    dummySpawnX: 0,
    dummySpawnY: 0,
    repositioning: false,
    hoverPoint: null,
    totalDmg: 0,
    totalHeal: 0,
    elapsed: 0
  },

  // Live entities
  balls: [],
  summons: [],
  clones: [],
  turrets: [],
  decoders: [],
  enigmaBolts: [],
  mariannaPickups: [],
  mariannaBeams: [],
  projectiles: [],
  zones: [],
  slashes: [],
  vines: [],
  fissures: [],
  arrows: [],
  fireTrails: [],
  snakes: [],
  wraiths: [],
  lorenzWalls: [],
  voyagerStars: [],
  voyagerLines: [],
  drakeArenas: [],
  marcusGlyphs: [],
  marcusLanterns: [],
  chengSlashes: [],
  clayPickups: [],
  lasers: [],
  thunderClouds: [],
  liangyueSlashes: [],
  swordWaves: [],
  paperThrows: [],
  evelynCandies: [],
  evelynTruthBlasts: [],
  wineJars: [],
  twinPairs: {},
  twinLasers: [],
  twinOrbitalZones: [],
  phantomKnights: [],
  recoletaPages: [],
  blackHoles: [],
  nautikaSkySpears: [],
  igorRockets: [],
  narcissusPools: [],
  narcissusRipples: [],
  sonettoDomains: [],
  sonettoBeams: [],
  swapFlashes: [],
  shockwaves: [],
  particles: [],
  floatTexts: [],
  isoldeZone: null
};

let nextEntityId = 1;
function uid() { return nextEntityId++; }

// ---- 3. Mode Helpers ----
function is2v2Mode()   { return state.gameMode === '2v2_classic' || state.gameMode === '2v2_draft'; }
function isDraftMode() { return state.gameMode === '1v1_draft' || state.gameMode === '2v2_draft'; }
function isTrainingMode() { return state.gameMode === 'training'; }
function getDraftTurnTeam() {
  if (state.gameMode === '1v1_draft') return state.draftStep === 0 ? 'player' : 'ai';
  return (state.draftStep % 2 === 0) ? 'player' : 'ai'; // 蓝1 -> 红1 -> 蓝2 -> 红2
}

// ---- 4. Geometry & Targeting Helpers ----
function dist(x1, y1, x2, y2) { return Math.hypot(x2 - x1, y2 - y1); }

function distPointToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function closestPointOnSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return { x: x1, y: y1, t: 0 };
  let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return { x: x1 + t * dx, y: y1 + t * dy, t };
}

function angleDiff(a, b) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function turnToward(cur, target, maxStep) {
  const d = angleDiff(cur, target);
  if (Math.abs(d) <= maxStep) return target;
  return cur + Math.sign(d) * maxStep;
}

// Glossary: 敌方角色 (characters only, excludes summons & offField)
function getEnemyChars(team) {
  return state.balls.filter(b => b.team !== team && b.hp > 0 && !b.offField);
}

// Glossary: 敌方单位 (characters + summons, excludes offField)
function getEnemyUnits(team) {
  const chars = state.balls.filter(b => b.team !== team && b.hp > 0 && !b.offField);
  const sums = state.summons.filter(s => s.team !== team && s.hp > 0);
  return chars.concat(sums);
}

// Glossary: 己方单位 (characters + summons)
function getAllyUnits(team, excludeId = null) {
  const chars = state.balls.filter(b => b.team === team && b.hp > 0 && !b.offField && b.uid !== excludeId);
  const sums = state.summons.filter(s => s.team === team && s.hp > 0 && s.uid !== excludeId);
  return chars.concat(sums);
}

function getAllActiveUnits() {
  return state.balls.filter(b => b.hp > 0 && !b.offField).concat(state.summons.filter(s => s.hp > 0));
}

function getNearestFrom(x, y, list) {
  let best = null, bestD = Infinity;
  for (const u of list) {
    const d = dist(x, y, u.x, u.y);
    if (d < bestD) { bestD = d; best = u; }
  }
  return best;
}

function getNearestEnemyChar(x, y, team) { return getNearestFrom(x, y, getEnemyChars(team)); }
function getNearestEnemyUnit(x, y, team) { return getNearestFrom(x, y, getEnemyUnits(team)); }
function getRandomArenaPoint() {
  const S = state.arenaSize;
  const pad = state.cellSize * 0.5;
  return {
    x: pad + Math.random() * (S - pad * 2),
    y: pad + Math.random() * (S - pad * 2),
    vx: 0, vy: 0, radius: 0, isVirtualPoint: true
  };
}
function getTargetOrRandomPoint(x, y, team, preferChar = true) {
  const opp = preferChar
    ? (getNearestEnemyChar(x, y, team) || getNearestEnemyUnit(x, y, team))
    : getNearestEnemyUnit(x, y, team);
  return opp || getRandomArenaPoint();
}

// ---- 5. Visual Feedback Helpers ----
function spawnParticles(x, y, color, count = 8) {
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 40 + Math.random() * 135;
    state.particles.push({
      x, y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      r: 2 + Math.random() * 2.6,
      color,
      life: 0.24 + Math.random() * 0.24,
      maxLife: 0.48
    });
  }
}

function spawnShockwave(x, y, maxR, color = '#ebd094', dur = 0.28, lineWidth = 2.5) {
  state.shockwaves.push({ x, y, r: 4, maxR, color, life: dur, maxLife: dur, lineWidth });
}

function addFloatText(x, y, text, color = '#f3ead8') {
  state.floatTexts.push({ x, y, text, color, life: 0.82, maxLife: 0.82 });
}

function triggerShake(duration, mag) {
  state.shakeTime = Math.max(state.shakeTime, duration);
  state.shakeMag = Math.max(state.shakeMag, mag);
}

// ---- 6. Unified Status System ----
function isLowerHpTwin(u) {
  if (!u || u.id !== 'twins' || u.hp <= 0 || !u.twinPartnerUid) return false;
  const partner = state.balls.find(x => x.uid === u.twinPartnerUid && x.hp > 0);
  return !!(partner && u.hp < partner.hp);
}
function isCcImmune(u) { return !!(u.ccImmune || u.ccImmuneTimer > 0 || u.invuln || u.offField); }
function isStunned(u)  { return u.stunTimer > 0; }
function isRooted(u)   { return u.rootTimer > 0 || (u.selfHaltTimer || 0) > 0 || u.stunTimer > 0; }
function isSilenced(u) { return u.silenceTimer > 0 || u.stunTimer > 0; }

function applyRoot(u, dur) {
  if (!u || u.hp <= 0 || isCcImmune(u)) return;
  u.rootTimer = Math.max(u.rootTimer, dur);
}
function applySilence(u, dur, stack = false) {
  if (!u || u.hp <= 0 || isCcImmune(u)) return;
  u.silenceTimer = stack ? (u.silenceTimer + dur) : Math.max(u.silenceTimer, dur);
}
function applyStun(u, dur) {
  if (!u || u.hp <= 0 || isCcImmune(u)) return;
  u.stunTimer = Math.max(u.stunTimer, dur);
  addFloatText(u.x, u.y - u.radius - 6, '眩晕!', '#fbbf24');
}

function applyKnockback(u, angle, distCells, sourceTeam = null) {
  if (!u || u.hp <= 0 || isCcImmune(u)) return;
  if (u.isTrainingDummy && !state.training.dummyMovable) return;
  const kbDur = 0.2;
  const totalPx = distCells * state.cellSize;
  u.kbVx = (Math.cos(angle) * totalPx) / kbDur;
  u.kbVy = (Math.sin(angle) * totalPx) / kbDur;
  u.kbTime = kbDur;
}

function checkSkillWallStop(u, nx, ny) {
  const r = u.radius;
  for (const w of state.lorenzWalls) {
    if (w.phaseTimer > 0) continue;
    if (distPointToSegment(nx, ny, w.x1, w.y1, w.x2, w.y2) < r + 4) return true;
  }
  for (const da of state.drakeArenas) {
    const dOld = dist(u.x, u.y, da.cx, da.cy);
    const dNew = dist(nx, ny, da.cx, da.cy);
    if (dOld <= da.radius && dNew + r >= da.radius) return true;
    if (dOld > da.radius && dNew - r <= da.radius) return true;
  }
  return false;
}

function triggerWallHitEffects(u) {
  // Drake sword arena: enemy unit inside hitting ANY wall takes 3 dmg
  for (const da of state.drakeArenas) {
    if (u.team !== da.team && dist(u.x, u.y, da.cx, da.cy) <= da.radius + u.radius * 0.5) {
      const owner = state.balls.find(b => b.uid === da.ownerUid);
      applyDamage(u, 3, { sourceTeam: da.team, sourceUnit: owner, color: '#f97316', label: '剑域撞墙' });
    }
  }
}

function applyBurn(u, dur, sourceTeam, sourceUnit, instant = false, stack = false) {
  if (!u || u.hp <= 0 || u.offField) return;
  if (instant) {
    applyDamage(u, 1, { sourceTeam, sourceUnit, color: '#fb923c', isDot: true });
  }
  if (u.burnTimer <= 0) u.burnTick = 0.5;
  u.burnTimer = stack ? (u.burnTimer + dur) : Math.max(u.burnTimer, dur);
  u.burnSourceTeam = sourceTeam;
  u.burnSourceUnit = sourceUnit;
}

function applyPoison(u, dur, tickInterval, sourceTeam, sourceUnit) {
  if (!u || u.hp <= 0 || u.offField) return;
  u.poisonTimer = Math.max(u.poisonTimer, dur);
  u.poisonInterval = tickInterval;
  u.poisonSourceTeam = sourceTeam;
  u.poisonSourceUnit = sourceUnit;
}

function resolveStatOwnerBall(unit) {
  if (!unit) return null;
  if (!unit.isSummon && state.balls.includes(unit)) return unit;
  if (unit.ownerUid != null) {
    const owner = state.balls.find(b => b.uid === unit.ownerUid);
    if (owner) return owner;
  }
  return null;
}

function recordBattleDamageStats(target, dmg, sourceUnit, sourceTeam) {
  if (!(dmg > 0)) return;
  if (sourceTeam === 'player') {
    state.roundStats.playerDmgDealt += dmg;
    if (isTrainingMode()) state.training.totalDmg += dmg;
  } else if (sourceTeam === 'ai') state.roundStats.aiDmgDealt += dmg;

  let srcBall = resolveStatOwnerBall(sourceUnit);
  if (!srcBall && sourceTeam) {
    const teamBalls = state.balls.filter(b => b.team === sourceTeam);
    if (teamBalls.length === 1) srcBall = teamBalls[0];
  }
  if (srcBall) srcBall.statDmgDealt = (srcBall.statDmgDealt || 0) + dmg;

  if (target && !target.isSummon && state.balls.includes(target)) {
    target.statDmgTaken = (target.statDmgTaken || 0) + dmg;
  }
}

function applyHeal(u, amount, color = '#4ade80', healerUnit = null) {
  if (!u || u.hp <= 0 || amount <= 0) return 0;
  const actual = Math.min(u.maxHp - u.hp, amount);
  u.hp = Math.min(u.maxHp, u.hp + amount);
  const healerBall = resolveStatOwnerBall(healerUnit) || resolveStatOwnerBall(u);
  if (actual > 0 && healerBall) {
    healerBall.statHealDone = (healerBall.statHealDone || 0) + actual;
  }
  if (isTrainingMode() && healerBall && healerBall.team === 'player') {
    state.training.totalHeal += amount;
  }
  if (actual >= 0.5) {
    addFloatText(u.x + (Math.random() - 0.5) * 10, u.y - u.radius - 4, `+${Math.round(actual)}`, color);
  }
  return actual;
}

// Unified damage pipeline
function gainNautikaBlood(u, amount) {
  if (!u || u.id !== 'nautika' || u.hp <= 0 || amount <= 0) return;
  const cur = u.nautikaBlood || 0;
  const gained = Math.min(amount, Math.max(0, 24 - cur));
  if (gained > 0) {
    u.nautikaBlood = cur + gained;
    u.nautikaBloodSinceSpear = (u.nautikaBloodSinceSpear || 0) + gained;
  }
}

function grantNautikaMaxHp(u, amount) {
  if (!u || u.id !== 'nautika' || u.hp <= 0 || amount <= 0) return;
  const curBonus = u.nautikaBonusMaxHp || 0;
  const add = Math.min(amount, Math.max(0, 60 - curBonus));
  if (add > 0) {
    u.nautikaBonusMaxHp = curBonus + add;
    u.maxHp += add;
  }
}

function isInsideSonettoDomain(pos, team) {
  if (!pos || !state.sonettoDomains || state.sonettoDomains.length === 0) return false;
  for (const dom of state.sonettoDomains) {
    if (dom.team === team && dist(pos.x, pos.y, dom.cx, dom.cy) <= dom.radius) return true;
  }
  return false;
}

// Unified HP-loss (流失体力) pipeline: bypasses shields/DR/interrupts, non-lethal by default (minHp = 1),
// and triggers all HP-loss listeners (Nautika 薪血 for self & allied character HP loss, Semmelweis, Marianna, Bozeti).
function applyHpLoss(target, amount, opts = {}) {
  if (!target || target.hp <= 0 || amount <= 0) return 0;
  const minHp = opts.minHp !== undefined ? opts.minHp : 1;
  const loss = Math.min(amount, Math.max(0, target.hp - minHp));
  if (loss <= 0) return 0;
  return applyDamage(target, loss, { ...opts, isSelfDrain: true });
}

function applyDamage(target, rawAmount, opts = {}) {
  if (!target || target.hp <= 0 || rawAmount <= 0) return 0;
  if (target.offField || target.invuln) return 0;

  const {
    sourceTeam = null,
    sourceUnit = null,
    isCollision = false,
    isSelfDrain = false,
    isSpell = false,
    isDot = false,
    color = '#fca5a5'
  } = opts;

  if (isCollision && target.collisionDmgImmune) return 0;

  if (!isSelfDrain && !isDot) target.hitFlashTimer = 0.12;

  // 0a. Nameless Giant Moth transformation: 15-HP moth form absorbs incoming damage
  if (!isSelfDrain && target.id === 'nameless' && target.namelessForm) {
    if (target.namelessForm.fusing) return 0;
    const dealt = Math.min(target.namelessForm.hp, rawAmount);
    target.namelessForm.hp = Math.max(0, target.namelessForm.hp - rawAmount);
    if (!isDot && dealt > 0) addFloatText(target.x, target.y - target.radius - 6, `-${Math.round(dealt)}`, color);
    if (target.namelessForm.hp <= 0) {
      target.namelessForm.fusing = true;
      target.namelessForm.fuseTimer = 0.2;
      target.vx = 0; target.vy = 0;
    }
    return dealt;
  }

  // 0. Kakania mirror clone summon: indestructible; taking damage costs real Kakania 1 HP
  if (!isSelfDrain && target.isSummon && target.summonType === 'kakania_clone') {
    const owner = state.balls.find(b => b.uid === target.ownerUid);
    if (owner && owner.hp > 0) {
      applyDamage(owner, 1, { isSelfDrain: true, isDot: true });
    }
    return 1;
  }

  // 1. Kakania mirror swap (negate > 1 dmg when swapCharges > 0 and clone summons exist)
  if (!isSelfDrain && target.id === 'kakania' && !target.isSummon && rawAmount > 1 && target.swapCharges > 0) {
    const myClones = state.summons.filter(c => c.summonType === 'kakania_clone' && c.ownerUid === target.uid && c.hp > 0);
    if (myClones.length > 0) {
      let farthest = myClones[0], maxD = -1;
      for (const c of myClones) {
        const d = dist(target.x, target.y, c.x, c.y);
        if (d > maxD) { maxD = d; farthest = c; }
      }
      target.swapCharges -= 1;
      state.swapFlashes.push({ x1: target.x, y1: target.y, x2: farthest.x, y2: farthest.y, life: 0.35, maxLife: 0.35, color: '#14b8a6' });
      const tx = target.x, ty = target.y;
      target.x = farthest.x; target.y = farthest.y;
      farthest.x = tx; farthest.y = ty;
      SFX.char('kakania', 'swap');
      addFloatText(target.x, target.y - target.radius - 6, '镜影换位!', '#2dd4bf');
      return 0;
    }
  }

  let dmg = rawAmount;

  // 2a. Bkornblume mark vulnerability: marked target takes +20% all incoming damage
  if (!isSelfDrain && (target.bkornMarkTimer || 0) > 0) {
    dmg *= 1.20;
  }

  // 2a2. Sonetto domain outgoing damage buff (+25% for allied units inside domain)
  if (!isSelfDrain && sourceUnit) {
    const sTeam = sourceUnit.team || sourceTeam;
    const dmgSrcBall = resolveStatOwnerBall(sourceUnit);
    if (isInsideSonettoDomain(sourceUnit, sTeam) || (dmgSrcBall && isInsideSonettoDomain(dmgSrcBall, dmgSrcBall.team))) {
      dmg *= 1.25;
    }
  }

  // 2b. Marianna Dread Bullet outgoing damage buff (+10% per stack, max 3 stacks)
  if (!isSelfDrain && sourceUnit) {
    const dmgSrc = resolveStatOwnerBall(sourceUnit);
    if (dmgSrc && (dmgSrc.dreadBuffTimer || 0) > 0 && (dmgSrc.dreadBuffStacks || 0) > 0) {
      dmg *= (1 + 0.10 * Math.min(3, dmgSrc.dreadBuffStacks));
    }
  }

  if (!isSelfDrain) {
    // 3. Percentage DR (Druvis 50%, Lower-HP Twin 33%, J Guard 30%, Narcissus Ripple 30%)
    let drPct = 0;
    if (target.druvisActive) drPct = Math.max(drPct, 0.50);
    if (isLowerHpTwin(target)) drPct = Math.max(drPct, 0.33);
    if (target.id === 'charJ' && (target.jBlocking || target.jChargeTimer > 0 || target.jDashing || target.jSlashTimer > 0)) drPct = Math.max(drPct, 0.30);
    if (isInsideSonettoDomain(target, target.team)) drPct = Math.max(drPct, 0.25);
    const hadRipple = (target.rippleTimer || 0) > 0;
    if (hadRipple) drPct = Math.max(drPct, 0.30);
    if (drPct > 0) dmg *= (1 - drPct);
    if (hadRipple && dmg > 0) {
      target.rippleTimer = 0;
      target.rippleTick = 1.0;
    }

    // 4. Flat DR (Drake inside own sword arena: -3, min 1)
    if (target.id === 'drake' && target.inOwnDrakeArena) {
      dmg = Math.max(1, dmg - 3);
    }

    // J triggers counter-dash + 180° greatsword cleave upon taking damage during guard
    if (target.id === 'charJ' && target.jBlocking && dmg > 1) {
      target.jCounterTriggered = true;
    }
    // Marianna: taking > 1 dmg while charging interrupts charge into early bullet shot
    if (target.id === 'marianna' && target.mariannaCharging && dmg > 1) {
      target.mariannaInterrupted = true;
    }
  }

  let remaining = dmg;

  // 4a. Enigma: while hexagonal barrier (up to 30 HP) is active, Enigma absorbs all damage for self & allied characters
  if (!isSelfDrain && remaining > 0 && !target.isSummon && !opts.isEnigmaRedirect) {
    const enigma = state.balls.find(eb =>
      eb.id === 'enigma' && eb.hp > 0 && !eb.offField && eb.team === target.team &&
      (eb.enigmaBarrierHp || 0) > 0
    );
    if (enigma && typeof damageEnigmaBarrier === 'function') {
      if (enigma.uid === target.uid) {
        const absorbed = damageEnigmaBarrier(enigma, remaining);
        remaining = Math.max(0, remaining - absorbed);
      } else {
        // Redirect 100% of ally character's damage to Enigma (barrier first, overflow to Enigma)
        addFloatText(target.x, target.y - target.radius - 6, '壁障代承', '#38bdf8');
        const absorbed = damageEnigmaBarrier(enigma, remaining);
        const overflow = Math.max(0, remaining - absorbed);
        if (overflow > 0) {
          applyDamage(enigma, overflow, { ...opts, isEnigmaRedirect: true });
        }
        return dmg;
      }
    }
  }

  // 4b. Cooper Garland: Light Shield shares 30% of damage taken by Cooper and allied characters
  if (!isSelfDrain && remaining > 0 && !target.isSummon) {
    const cooper = state.balls.find(cb => cb.id === 'cooper' && cb.hp > 0 && !cb.offField && cb.team === target.team && (cb.cooperShieldHp || 0) > 0);
    if (cooper && typeof damageCooperShield === 'function') {
      const shareAmt = remaining * 0.30;
      const absorbed = damageCooperShield(cooper, shareAmt);
      remaining = Math.max(0, remaining - absorbed);
    }
  }

  // 5. Shields absorb first (not bypassed unless self-drain)
  if (!isSelfDrain && remaining > 0) {
    if (target.tempShield > 0) {
      const abs = Math.min(target.tempShield, remaining);
      target.tempShield -= abs;
      remaining -= abs;
    }
    if (remaining > 0 && target.shield > 0) {
      const abs = Math.min(target.shield, remaining);
      target.shield -= abs;
      remaining -= abs;
    }
  }

  // 6. Rubuska lethal revive intercept (body goes off-field during Shadow Domain)
  if (!isSelfDrain && target.id === 'rubuska' && !target.rubuskaShadow && (target.rubuskaRevives || 0) < 1 && target.hp - remaining <= 0) {
    target.hp = 1;
    target.offField = true;
    target.invuln = true;
    target.ccImmune = true;
    target.rootTimer = 0;
    target.selfHaltTimer = 0;
    target.rubuskaShadow = {
      x: target.x,
      y: target.y,
      timer: 5.0,
      maxTimer: 5.0,
      tickTimer: 0.2,
      dmgDealt: 0
    };
    SFX.char('rubuska', 'revive');
    spawnParticles(target.x, target.y, '#9f1239', 18);
    addFloatText(target.x, target.y - target.radius - 8, '蝙蝠复生!', '#fb7185');
    recordBattleDamageStats(target, dmg, sourceUnit, sourceTeam);
    return dmg;
  }

  const actualHpLoss = Math.min(target.hp, remaining);
  target.hp = Math.max(0, target.hp - remaining);

  // Unified 流失体力 & Nautika 薪血: every 6 HP lost by Nautika (any source) OR by an allied character via 流失体力 grants 1 薪血 (cap 24)
  if (actualHpLoss > 0 && !target.isSummon) {
    if (target.id === 'nautika' && target.hp > 0) {
      target.nautikaHpLostAccum = (target.nautikaHpLostAccum || 0) + actualHpLoss;
      while (target.nautikaHpLostAccum >= 6) {
        target.nautikaHpLostAccum -= 6;
        gainNautikaBlood(target, 1);
      }
    } else if (isSelfDrain) {
      for (const ally of state.balls) {
        if (ally.id === 'nautika' && ally.team === target.team && ally.hp > 0 && !ally.offField) {
          ally.nautikaHpLostAccum = (ally.nautikaHpLostAccum || 0) + actualHpLoss;
          while (ally.nautikaHpLostAccum >= 6) {
            ally.nautikaHpLostAccum -= 6;
            gainNautikaBlood(ally, 1);
          }
        }
      }
    }
  }

  // Lucy: first time HP drops to <= 20 (while alive) -> immediately fire all stored bolts & enter overdrive
  if (target.id === 'lucy' && target.hp > 0 && target.hp <= 20 && !target.lucyOverdrive) {
    target.lucyOverdrive = true;
    target.lucyFiring = false;
    target.lucyFireDelay = 0;
    const stored = target.lucyOrbs || 0;
    target.lucyOrbs = 0;
    if (stored > 0) fireLucyBolts(target, stored);
    SFX.char('lucy', 'charge');
    spawnShockwave(target.x, target.y, state.cellSize * 1.25, '#38bdf8', 0.35, 2.6);
    spawnParticles(target.x, target.y, '#7dd3fc', 14);
    addFloatText(target.x, target.y - target.radius - 8, '⚡ 过载直发!', '#7dd3fc');
  }

  // Track cumulative team & per-character stats
  if (!isSelfDrain && dmg > 0) {
    recordBattleDamageStats(target, dmg, sourceUnit, sourceTeam);
  }

  // Post-damage triggers
  if (!isSelfDrain && dmg > 0) {
    // Nautika: +4 max HP whenever dealing or taking damage (max +60)
    if (target.id === 'nautika') {
      grantNautikaMaxHp(target, 4);
    }
    if (sourceUnit && sourceUnit.id === 'nautika' && target.team !== sourceUnit.team) {
      grantNautikaMaxHp(sourceUnit, 4);
    }
    // Beryl: every 20 cumulative damage dealt triggers 在劫难逃 rune
    if (sourceUnit && sourceUnit.id === 'beryl' && sourceUnit.hp > 0 && target.team !== sourceUnit.team) {
      sourceUnit.berylDmgAccum = (sourceUnit.berylDmgAccum || 0) + dmg;
      while (sourceUnit.berylDmgAccum >= 25) {
        sourceUnit.berylDmgAccum -= 25;
        const opp = getTargetOrRandomPoint(sourceUnit.x, sourceUnit.y, sourceUnit.team, true);
        if (opp) {
          const C = state.cellSize;
          const S = state.arenaSize;
          const cellCx = (Math.floor(opp.x / C) + 0.5) * C;
          const cellCy = (Math.floor(opp.y / C) + 0.5) * C;
          const rAng = Math.random() * Math.PI * 2;
          const rDist = Math.sqrt(Math.random()) * 1.0 * C;
          const rx = Math.max(C * 0.5, Math.min(S - C * 0.5, cellCx + Math.cos(rAng) * rDist));
          const ry = Math.max(C * 0.5, Math.min(S - C * 0.5, cellCy + Math.sin(rAng) * rDist));
          state.zones.push({
            uid: uid(), type: 'beryl_rune', ownerUid: sourceUnit.uid, team: sourceUnit.team,
            x: rx, y: ry, radius: 1.25 * C, delay: 0.5, maxDelay: 0.5, dmg: 10, color: '#a78bfa'
          });
          addFloatText(sourceUnit.x, sourceUnit.y - sourceUnit.radius - 8, '在劫难逃!', '#e879f9');
          SFX.char('beryl', 'gem');
        }
      }
    }
    // Hissabeth: interrupt channel when summoning shield is depleted or >= 10 cumulative dmg taken -> enter 8s CD
    if (target.id === 'hissabeth' && target.hissabethChanneling) {
      target.hissabethDmgTaken += dmg;
      if (target.shield <= 0 || target.hissabethDmgTaken >= 9) {
        target.hissabethChanneling = false;
        target.selfHaltTimer = 0;
        target.skillCd = 8.0;
        addFloatText(target.x, target.y - target.radius - 6, '护盾击破·打断!', '#fbbf24');
      }
    }
    // Recoleta: taking > 2 damage while channeling Realism Maze triggers sequential spear volley (0.1s interval)
    if (target.id === 'recoleta' && target.recoletaMazePhase === 'channel' && !isSelfDrain && dmg > 2) {
      target.recoletaMazePhase = 'fire';
      target.recoletaFireTick = 0;
      target.selfHaltTimer = 0;
      addFloatText(target.x, target.y - target.radius - 8, '迷宫齐射!', '#fef08a');
      SFX.char('recoleta', 'charge');
    }
    // Jiuniangzi: taking damage immediately interrupts drinking
    if (target.id === 'jiuniangzi' && target.jiuDrinking && !opts.isSelfDrain && dmg > 3) {
      target.jiuDrinking = false;
      target.selfHaltTimer = 0;
      target.jiuDrinkInterval = 0.7;
      addFloatText(target.x, target.y - target.radius - 6, '饮酒被打断!', '#fbbf24');
    }
    // Cooper Garland: taking damage resets 3s out-of-combat shield repair timer
    if (target.id === 'cooper') {
      target.cooperNoDmgTimer = 0;
      target.cooperRepairTick = 0.8;
    }
    // Peshta: record 75% of damage taken outside skill
    if (target.id === 'peshta' && !target.peshtaActive) {
      target.peshtaRecord += dmg * 0.75;
    }
    // Lucy: on collision damage -> overdrive fires 5 immediately; otherwise +5 orbs & root 0.8s then fire
    if (target.id === 'lucy' && isCollision && target.hp > 0) {
      if (target.lucyOverdrive) {
        fireLucyBolts(target, 5);
        addFloatText(target.x, target.y - target.radius - 6, '⚡ 瞬发×5', '#38bdf8');
      } else if (!target.lucyFiring) {
        target.lucyOrbs += 5;
        target.lucyFiring = true;
        target.lucyFireDelay = 0.8;
        target.selfHaltTimer = Math.max(target.selfHaltTimer || 0, 0.8);
        SFX.char('lucy', 'charge');
        addFloatText(target.x, target.y - target.radius - 6, '+5⚡ 齐射蓄力', '#38bdf8');
      }
    }
    // Aisling: spell damage heals 100% of damage dealt
    if (isSpell && sourceUnit && sourceUnit.id === 'aisling' && sourceUnit.hp > 0) {
      applyHeal(sourceUnit, dmg, '#67e8f9');
    }
  }

  // Marianna: track cumulative unified 流失体力 toward 10-HP sniper trigger
  if (target.id === 'marianna' && isSelfDrain && actualHpLoss > 0) {
    target.mariannaLost = (target.mariannaLost || 0) + actualHpLoss;
  }

  // Semmelweis: track cumulative unified 流失体力 toward 10-HP blood-field burst
  if (target.id === 'semmelweis' && isSelfDrain && actualHpLoss > 0) {
    target.semmelLost = (target.semmelLost || 0) + actualHpLoss;
    if (target.semmelLost >= 10 && (target.semmelWindup || 0) <= 0) {
      target.semmelLost -= 10;
      target.semmelWindup = 0.1;
    }
  }

  // Bozeti: +1 malleable clay per 20 cumulative HP lost (any source including self-drain)
  if (target.id === 'bozeti' && actualHpLoss > 0) {
    target.bozetiLossAccum += actualHpLoss;
    while (target.bozetiLossAccum >= 20) {
      target.bozetiLossAccum -= 20;
      target.bozetiClay += 1;
      addFloatText(target.x, target.y - target.radius - 6, '+1 黏土', '#fbbf24');
    }
  }

  if (!isDot && dmg >= 0.8) {
    addFloatText(target.x + (Math.random() - 0.5) * 12, target.y - target.radius - 2, `-${Math.round(dmg)}`, color);
  } else if (isDot && dmg >= 0.9) {
    addFloatText(target.x + (Math.random() - 0.5) * 14, target.y - target.radius, `-${Math.round(dmg)}`, color);
  }

  return dmg;
}



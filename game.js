/* ============ Guess Up · lógica del juego ============ */
(() => {
  'use strict';

  // ---------- Configuración por dificultad ----------
  const DIFF_CONFIG = {
    facil:   { label: '🟢 FÁCIL',   time: 120, pool: cat => cat.easy },
    normal:  { label: '🟡 NORMAL',  time: 90,  pool: cat => [...cat.easy, ...cat.medium] },
    dificil: { label: '🔴 DIFÍCIL', time: 60,  pool: cat => [...cat.medium, ...cat.hard] }
  };

  // ---------- Estado ----------
  const state = {
    categoryKey: null,
    difficulty: 'normal',
    roundTime: 90,
    timeLeft: 0,
    score: 0,
    deck: [],
    history: [],
    playing: false,
    tiltReady: true,
    timerId: null,
    wakeLock: null
  };

  // ---------- Elementos ----------
  const $ = id => document.getElementById(id);
  const screens = {
    home: $('screen-home'),
    how: $('screen-how'),
    ready: $('screen-ready'),
    game: $('screen-game'),
    results: $('screen-results')
  };
  const els = {
    grid: $('category-grid'),
    readyCat: $('ready-cat'),
    readyMsg: $('ready-msg'),
    countdown: $('countdown'),
    gameBg: $('game-bg'),
    timer: $('game-timer'),
    diffBadge: $('game-diff-badge'),
    score: $('game-score'),
    word: $('game-word'),
    feedback: $('game-feedback'),
    resultsScore: $('results-score'),
    resultsList: $('results-list'),
    resultsTitle: $('results-title')
  };

  function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
  }

  // ---------- Sonidos (WebAudio, sin ficheros) ----------
  let audioCtx = null;
  function beep(freq, dur = 0.15, type = 'sine', vol = 0.25) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (e) { /* sin sonido */ }
  }
  const soundOk   = () => { beep(660, .12, 'sine'); setTimeout(() => beep(880, .18, 'sine'), 110); };
  const soundPass = () => beep(220, .3, 'sawtooth', .15);
  const soundTick = () => beep(1000, .06, 'square', .08);
  const soundEnd  = () => { beep(440, .25); setTimeout(() => beep(330, .25), 230); setTimeout(() => beep(220, .5), 460); };

  function vibrate(pattern) {
    if (navigator.vibrate) navigator.vibrate(pattern);
  }

  // ---------- Selector de dificultad ----------
  function applyDifficulty(diff) {
    state.difficulty = diff;
    // sincronizar botones
    document.querySelectorAll('.diff-btn').forEach(b => b.classList.toggle('active', b.dataset.diff === diff));
    // sugerir tiempo por defecto para la dificultad
    const suggestedTime = DIFF_CONFIG[diff].time;
    state.roundTime = suggestedTime;
    document.querySelectorAll('.time-btn').forEach(b => {
      b.classList.toggle('active', parseInt(b.dataset.time, 10) === suggestedTime);
    });
    buildCategoryGrid();
  }

  document.querySelectorAll('.diff-btn').forEach(btn => {
    btn.addEventListener('click', () => applyDifficulty(btn.dataset.diff));
  });

  // ---------- Selector de tiempo ----------
  document.querySelectorAll('.time-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.roundTime = parseInt(btn.dataset.time, 10);
    });
  });

  $('btn-how').addEventListener('click', () => showScreen('how'));
  $('btn-how-back').addEventListener('click', () => showScreen('home'));
  $('btn-home').addEventListener('click', () => showScreen('home'));
  $('btn-replay').addEventListener('click', () => startRound(state.categoryKey));

  // ---------- Rejilla de categorías ----------
  function getWordPool(key) {
    return DIFF_CONFIG[state.difficulty].pool(CATEGORIES[key]);
  }

  function buildCategoryGrid() {
    els.grid.innerHTML = '';
    Object.entries(CATEGORIES).forEach(([key, cat]) => {
      const count = getWordPool(key).length;
      const btn = document.createElement('button');
      btn.className = 'cat-card';
      btn.style.background = cat.color;
      btn.innerHTML = `<span class="cat-emoji">${cat.emoji}</span>${cat.name}<span class="cat-count">${count} palabras</span>`;
      btn.addEventListener('click', () => startRound(key));
      els.grid.appendChild(btn);
    });
  }

  // ---------- Sensores de movimiento ----------
  let motionGranted = false;

  async function requestMotion() {
    if (motionGranted) return true;
    try {
      if (typeof DeviceMotionEvent !== 'undefined' &&
          typeof DeviceMotionEvent.requestPermission === 'function') {
        const res = await DeviceMotionEvent.requestPermission();
        motionGranted = (res === 'granted');
      } else {
        motionGranted = ('DeviceMotionEvent' in window);
      }
    } catch (e) {
      motionGranted = false;
    }
    return motionGranted;
  }

  const TILT_TRIGGER = 6.5;
  const TILT_RESET   = 3.5;

  function onMotion(e) {
    if (!state.playing) return;
    const g = e.accelerationIncludingGravity;
    if (!g || g.z === null) return;
    const z = g.z;
    if (state.tiltReady) {
      if (z < -TILT_TRIGGER) { state.tiltReady = false; answer(true); }
      else if (z > TILT_TRIGGER) { state.tiltReady = false; answer(false); }
    } else if (Math.abs(z) < TILT_RESET) {
      state.tiltReady = true;
    }
  }
  window.addEventListener('devicemotion', onMotion);

  // ---------- Wake Lock ----------
  async function keepAwake() {
    try {
      if ('wakeLock' in navigator) state.wakeLock = await navigator.wakeLock.request('screen');
    } catch (e) { /* no disponible */ }
  }
  function releaseAwake() {
    if (state.wakeLock) { state.wakeLock.release().catch(() => {}); state.wakeLock = null; }
  }

  // ---------- Ronda ----------
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  async function startRound(key) {
    state.categoryKey = key;
    state.deck = shuffle(getWordPool(key));
    state.history = [];
    state.score = 0;
    state.timeLeft = state.roundTime;
    state.tiltReady = true;

    await requestMotion();
    keepAwake();

    const cat = CATEGORIES[key];
    const diffLabel = DIFF_CONFIG[state.difficulty].label;
    els.readyCat.textContent = `${cat.emoji} ${cat.name} · ${diffLabel}`;
    els.readyMsg.textContent = motionGranted
      ? 'Coloca el móvil en la frente 📱'
      : 'Sin sensor de movimiento: usa las zonas táctiles 👆';
    showScreen('ready');

    let n = 3;
    els.countdown.textContent = n;
    soundTick();
    const cd = setInterval(() => {
      n--;
      if (n > 0) {
        els.countdown.textContent = n;
        soundTick();
      } else {
        clearInterval(cd);
        els.countdown.textContent = '¡YA!';
        beep(880, .25);
        setTimeout(playRound, 350);
      }
    }, 1000);
  }

  function playRound() {
    state.playing = true;
    // badge de dificultad en la pantalla de juego
    const diff = state.difficulty;
    els.diffBadge.textContent = DIFF_CONFIG[diff].label;
    els.diffBadge.className = `game-diff-badge ${diff}`;
    showScreen('game');
    updateHud();
    nextWord();

    state.timerId = setInterval(() => {
      state.timeLeft--;
      updateHud();
      if (state.timeLeft <= 5 && state.timeLeft > 0) soundTick();
      if (state.timeLeft <= 0) endRound();
    }, 1000);
  }

  function updateHud() {
    els.timer.textContent = state.timeLeft;
    els.timer.classList.toggle('low', state.timeLeft <= 10);
    els.score.textContent = `✓ ${state.score}`;
  }

  function nextWord() {
    if (state.deck.length === 0) {
      state.deck = shuffle(getWordPool(state.categoryKey));
    }
    els.word.textContent = state.deck.pop();
  }

  function answer(ok) {
    if (!state.playing) return;
    state.history.push({ word: els.word.textContent, ok });
    if (ok) {
      state.score++;
      soundOk();
      vibrate(80);
      flash('flash-ok', '¡CORRECTO!');
    } else {
      soundPass();
      vibrate([40, 40, 40]);
      flash('flash-pass', 'PASO');
    }
    updateHud();
    nextWord();
  }

  let flashTimeout = null;
  function flash(cls, text) {
    els.gameBg.classList.remove('flash-ok', 'flash-pass');
    els.gameBg.classList.add(cls);
    els.feedback.textContent = text;
    els.feedback.classList.add('show');
    clearTimeout(flashTimeout);
    flashTimeout = setTimeout(() => {
      els.gameBg.classList.remove('flash-ok', 'flash-pass');
      els.feedback.classList.remove('show');
    }, 450);
  }

  $('zone-ok').addEventListener('click', () => answer(true));
  $('zone-pass').addEventListener('click', () => answer(false));

  // ---------- Fin de ronda ----------
  function endRound() {
    state.playing = false;
    clearInterval(state.timerId);
    releaseAwake();
    soundEnd();
    vibrate([120, 60, 120]);

    const thresholds = { facil: [8, 4], normal: [10, 5], dificil: [6, 3] };
    const [hi, lo] = thresholds[state.difficulty];
    els.resultsScore.textContent = state.score;
    els.resultsTitle.textContent = state.score >= hi ? '🏆 ¡Impresionante!'
      : state.score >= lo ? '🎉 ¡Bien jugado!'
      : '⏰ ¡Tiempo!';

    els.resultsList.innerHTML = '';
    state.history.forEach(h => {
      const li = document.createElement('li');
      li.className = h.ok ? 'ok' : 'pass';
      li.innerHTML = `<span>${h.word}</span><span>${h.ok ? '✓' : '✗'}</span>`;
      els.resultsList.appendChild(li);
    });
    if (state.history.length === 0) {
      els.resultsList.innerHTML = '<li class="pass"><span>Sin palabras jugadas</span><span>—</span></li>';
    }
    showScreen('results');
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && state.playing) keepAwake();
  });

  // ---------- Init ----------
  applyDifficulty('normal');
})();

/* ==========================================================================
   FRONTEIRA DE FERRO — Sintetizador de Áudio Web Audio API (js/audio.js)
   Sem arquivos externos. Inicialização segura no primeiro gesto do usuário.
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'fronteira_ferro_muted';
  var ctx = null;
  var masterGain = null;
  var noiseBuffer = null;

  var initialMuted = false;
  try {
    initialMuted = localStorage.getItem(STORAGE_KEY) === '1';
  } catch (e) {
    initialMuted = false;
  }

  function ensureContext() {
    if (audio.muted) return null;
    if (!ctx) {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        ctx = new AudioCtx();
        masterGain = ctx.createGain();
        masterGain.gain.value = 0.45;
        masterGain.connect(ctx.destination);
      } catch (err) {
        return null;
      }
    }
    if (ctx.state === 'suspended') {
      try { ctx.resume(); } catch (err) {}
    }
    return ctx;
  }

  function getNoiseBuffer(c) {
    if (noiseBuffer && noiseBuffer.sampleRate === c.sampleRate) {
      return noiseBuffer;
    }
    var length = c.sampleRate * 1.5;
    var buffer = c.createBuffer(1, length, c.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    noiseBuffer = buffer;
    return buffer;
  }

  function playNoiseBurst(c, duration, filterType, freq, q, gainPeak, delay) {
    var t = c.currentTime + (delay || 0);
    var src = c.createBufferSource();
    src.buffer = getNoiseBuffer(c);

    var filter = c.createBiquadFilter();
    filter.type = filterType || 'bandpass';
    filter.frequency.setValueAtTime(freq || 1000, t);
    filter.Q.setValueAtTime(q || 1.2, t);

    var gain = c.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(gainPeak || 0.25, t + Math.min(0.015, duration * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    src.start(t);
    src.stop(t + duration + 0.02);
  }

  function playTone(c, type, freqStart, freqEnd, duration, gainPeak, delay) {
    var t = c.currentTime + (delay || 0);
    var osc = c.createOscillator();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freqStart, t);
    if (freqEnd && freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + duration);
    }

    var gain = c.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(gainPeak || 0.25, t + Math.min(0.012, duration * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    osc.connect(gain);
    gain.connect(masterGain);

    osc.start(t);
    osc.stop(t + duration + 0.03);
  }

  var audio = {
    muted: initialMuted,

    init: function () {
      ensureContext();
    },

    setMuted: function (flag) {
      this.muted = !!flag;
      try {
        localStorage.setItem(STORAGE_KEY, this.muted ? '1' : '0');
      } catch (e) {}
      if (!this.muted) {
        ensureContext();
      }
      return this.muted;
    },

    toggleMute: function () {
      return this.setMuted(!this.muted);
    },

    /* Batida pesada mecânica de carimbo burocrático */
    playStamp: function (type) {
      var c = ensureContext();
      if (!c) return;
      // Impacto grave (mesa de madeira/metal)
      playTone(c, 'triangle', 145, 36, 0.14, 0.75, 0);
      playTone(c, 'sine', 95, 28, 0.18, 0.65, 0);
      playNoiseBurst(c, 0.08, 'lowpass', 720, 0.8, 0.45, 0);
      // Clique da mola metálica do carimbo
      playNoiseBurst(c, 0.05, 'bandpass', 2400, 2.2, 0.22, 0.06);

      if (type === 'approve') {
        playTone(c, 'triangle', 420, 560, 0.11, 0.14, 0.07);
      } else if (type === 'deny') {
        playTone(c, 'sawtooth', 240, 155, 0.16, 0.16, 0.06);
      } else if (type === 'confiscate') {
        playTone(c, 'square', 170, 92, 0.22, 0.22, 0.05);
        playTone(c, 'sawtooth', 120, 62, 0.26, 0.18, 0.09);
      }
    },

    /* Rangido metálico / motor da cancela subindo ou descendo */
    playGate: function (open) {
      var c = ensureContext();
      if (!c) return;
      var t = c.currentTime;
      var osc = c.createOscillator();
      var lfo = c.createOscillator();
      var lfoGain = c.createGain();
      var filter = c.createBiquadFilter();
      var gain = c.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(open ? 190 : 280, t);
      osc.frequency.linearRampToValueAtTime(open ? 310 : 145, t + 0.48);

      lfo.type = 'sine';
      lfo.frequency.value = 18;
      lfoGain.gain.value = 14;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(750, t);
      filter.Q.value = 3.5;

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.18, t + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.52);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);

      osc.start(t);
      lfo.start(t);
      osc.stop(t + 0.55);
      lfo.stop(t + 0.55);

      // Batida metálica no final do curso
      playTone(c, 'triangle', 120, 48, 0.09, 0.35, 0.44);
    },

    /* Ronco curto de motor chegando ao posto */
    playEngine: function (pitch) {
      var c = ensureContext();
      if (!c) return;
      var raw = Number(pitch) || 1.0;
      var p = raw > 5 ? Math.max(0.45, Math.min(2.2, raw / 95)) : Math.max(0.45, Math.min(2.2, raw));
      var t = c.currentTime;

      var osc = c.createOscillator();
      var osc2 = c.createOscillator();
      var filter = c.createBiquadFilter();
      var gain = c.createGain();

      osc.type = 'sawtooth';
      osc2.type = 'triangle';
      osc.frequency.setValueAtTime(62 * p, t);
      osc.frequency.linearRampToValueAtTime(84 * p, t + 0.22);
      osc.frequency.exponentialRampToValueAtTime(42 * p, t + 0.72);

      osc2.frequency.setValueAtTime(31 * p, t);
      osc2.frequency.linearRampToValueAtTime(42 * p, t + 0.25);
      osc2.frequency.exponentialRampToValueAtTime(26 * p, t + 0.72);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(260 * p, t);
      filter.frequency.linearRampToValueAtTime(140 * p, t + 0.72);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.26, t + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.76);

      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);

      osc.start(t);
      osc2.start(t);
      osc.stop(t + 0.78);
      osc2.stop(t + 0.78);

      // Chiado de freio leve ao parar
      playNoiseBurst(c, 0.16, 'highpass', 2800, 1.5, 0.06, 0.52);
    },

    /* Farfalhar de papel ao trocar documento */
    playPaper: function () {
      var c = ensureContext();
      if (!c) return;
      playNoiseBurst(c, 0.075, 'bandpass', 1850, 1.4, 0.22, 0);
      playNoiseBurst(c, 0.06, 'highpass', 2600, 0.9, 0.12, 0.04);
    },

    /* Clique elétrico de lanterna UV */
    playUV: function () {
      var c = ensureContext();
      if (!c) return;
      playNoiseBurst(c, 0.025, 'highpass', 3200, 2.0, 0.28, 0);
      playTone(c, 'sine', 920, 1680, 0.08, 0.14, 0.015);
      playTone(c, 'triangle', 120, 118, 0.14, 0.07, 0.03);
    },

    /* Zumbido eletrônico de scanner Raio-X */
    playXray: function () {
      var c = ensureContext();
      if (!c) return;
      playTone(c, 'sine', 280, 740, 0.26, 0.16, 0);
      playTone(c, 'sawtooth', 140, 360, 0.24, 0.07, 0.03);
      playTone(c, 'sine', 1120, 880, 0.12, 0.1, 0.22);
    },

    /* Latido sintético do Cão K-9 */
    playDog: function (alert) {
      var c = ensureContext();
      if (!c) return;
      var barks = alert ? [0, 0.19, 0.37] : [0];
      for (var i = 0; i < barks.length; i++) {
        var d = barks[i];
        var base = alert ? 320 + i * 25 : 230;
        playTone(c, 'sawtooth', base, base * 0.45, 0.13, 0.26, d);
        playTone(c, 'triangle', base * 1.4, base * 0.65, 0.1, 0.18, d);
        playNoiseBurst(c, 0.09, 'bandpass', 950, 1.6, 0.22, d);
      }
    },

    /* Estalo metálico / madeira do Pé-de-Cabra */
    playCrowbar: function () {
      var c = ensureContext();
      if (!c) return;
      // Metal batendo
      playTone(c, 'square', 680, 210, 0.07, 0.25, 0);
      playNoiseBurst(c, 0.06, 'bandpass', 1500, 1.8, 0.38, 0);
      // Madeira estalando / arrombando
      playNoiseBurst(c, 0.11, 'bandpass', 620, 1.1, 0.42, 0.08);
      playTone(c, 'sawtooth', 190, 68, 0.14, 0.28, 0.09);
      playNoiseBurst(c, 0.07, 'highpass', 2100, 1.2, 0.22, 0.16);
    },

    /* Sirene de alarme de fronteira */
    playSiren: function () {
      var c = ensureContext();
      if (!c) return;
      var t = c.currentTime;
      for (var cycle = 0; cycle < 2; cycle++) {
        var start = t + cycle * 0.46;
        var osc = c.createOscillator();
        var gain = c.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(460, start);
        osc.frequency.linearRampToValueAtTime(860, start + 0.22);
        osc.frequency.linearRampToValueAtTime(440, start + 0.44);

        var filter = c.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1100;
        filter.Q.value = 1.4;

        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.24, start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);

        osc.start(start);
        osc.stop(start + 0.46);
      }
    },

    /* Tilintar metálico de créditos / suborno */
    playCoin: function () {
      var c = ensureContext();
      if (!c) return;
      playTone(c, 'sine', 1560, 1580, 0.14, 0.18, 0);
      playTone(c, 'sine', 2090, 2110, 0.22, 0.16, 0.07);
      playTone(c, 'triangle', 3120, 3100, 0.12, 0.08, 0.08);
    },

    /* Acorde de aprovação burocrática ou buzzer áspero de multa */
    playResult: function (correct) {
      var c = ensureContext();
      if (!c) return;
      if (correct) {
        playTone(c, 'triangle', 392, 392, 0.16, 0.18, 0);
        playTone(c, 'triangle', 493.88, 493.88, 0.18, 0.18, 0.09);
        playTone(c, 'triangle', 587.33, 587.33, 0.28, 0.22, 0.18);
      } else {
        playTone(c, 'sawtooth', 165, 148, 0.28, 0.24, 0);
        playTone(c, 'square', 124, 108, 0.34, 0.22, 0.14);
      }
    },

    /* Clique mecânico sutil de botão */
    playClick: function () {
      var c = ensureContext();
      if (!c) return;
      playTone(c, 'triangle', 520, 260, 0.03, 0.1, 0);
    }
  };

  // Inicializa contexto automaticamente no primeiro gesto do usuário
  function unlockAudio() {
    if (!audio.muted) {
      ensureContext();
    }
    window.removeEventListener('pointerdown', unlockAudio);
    window.removeEventListener('keydown', unlockAudio);
  }
  window.addEventListener('pointerdown', unlockAudio, { passive: true });
  window.addEventListener('keydown', unlockAudio, { passive: true });

  window.FRONTIER_AUDIO = audio;
})();

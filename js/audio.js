// Sintetizador retrô + Trilha Sonora Procedural Dark Bureaucracy (Web Audio API)
window.RetroAudio = (() => {
  let ctx = null;
  let enabled = true;
  let musicEnabled = true;
  let musicTimer = null;
  let musicStep = 0;
  let combatMode = false;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type = 'square', gainVal = 0.08, delay = 0, freqEnd = null, ignoreSfxFlag = false) {
    if (!enabled && !ignoreSfxFlag) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  function noise(duration, gainVal = 0.05, delay = 0, filterFreq = 1200) {
    if (!enabled) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime + delay;
    const bufferSize = Math.floor(c.sampleRate * duration);
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const src = c.createBufferSource();
    src.buffer = buffer;

    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq, now);

    const gain = c.createGain();
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    src.start(now);
    src.stop(now + duration);
  }

  // --- TRILHA SONORA PROCEDURAL (ESTILO PAPERS, PLEASE) ---
  const BASS_NORMAL = [73.42, 0, 73.42, 82.41, 87.31, 0, 65.41, 0, 73.42, 0, 55.0, 0, 65.41, 0, 69.3, 0];
  const LEAD_NORMAL = [0, 0, 220, 0, 0, 0, 196, 0, 0, 0, 174.61, 0, 164.81, 0, 0, 0];
  const BASS_COMBAT = [98.0, 98.0, 116.54, 98.0, 130.81, 98.0, 110.0, 92.5];

  function playMusicTick() {
    if (!musicEnabled) return;
    const c = ensureContext();
    if (!c || c.state !== 'running') return;

    if (combatMode) {
      const freq = BASS_COMBAT[musicStep % BASS_COMBAT.length];
      tone(freq, 0.12, 'sawtooth', 0.045, 0, freq * 0.92, true);
      if (musicStep % 2 === 0) {
        tone(440, 0.05, 'square', 0.025, 0, null, true);
      }
    } else {
      const b = BASS_NORMAL[musicStep % BASS_NORMAL.length];
      const l = LEAD_NORMAL[musicStep % LEAD_NORMAL.length];
      if (b > 0) tone(b, 0.24, 'triangle', 0.05, 0, null, true);
      if (l > 0) tone(l, 0.18, 'square', 0.018, 0, null, true);
    }
    musicStep++;
  }

  function startMusic() {
    if (musicTimer) clearInterval(musicTimer);
    if (!musicEnabled) return;
    const tempoMs = combatMode ? 170 : 380;
    musicTimer = setInterval(playMusicTick, tempoMs);
  }

  function stopMusic() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  return {
    setRadioStation(idx) {
      try {
        window.__prRadioStation = Number(idx || 0) % 3;
        if (musicEnabled) { stopMusic(); startMusic(); }
      } catch (_) {}
      return window.__prRadioStation || 0;
    },
    playWeatherCue(weather) {
      if (!enabled) return;
      try {
        const c = getCtx();
        if (!c) return;
        const now = c.currentTime;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = weather === 'storm' ? 'sawtooth' : 'sine';
        osc.frequency.setValueAtTime(weather === 'storm' ? 95 : 220, now);
        osc.frequency.exponentialRampToValueAtTime(weather === 'storm' ? 42 : 140, now + 0.45);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.connect(gain); gain.connect(c.destination);
        osc.start(now); osc.stop(now + 0.46);
      } catch (_) {}
    },
    isEnabled: () => enabled,
    isMusicEnabled: () => musicEnabled,
    toggle() {
      enabled = !enabled;
      return enabled;
    },
    toggleMusic() {
      musicEnabled = !musicEnabled;
      if (musicEnabled) startMusic();
      else stopMusic();
      return musicEnabled;
    },
    setCombatMusic(isCombat) {
      if (combatMode === isCombat) return;
      combatMode = isCombat;
      if (musicEnabled) startMusic();
    },
    startMusic,
    stopMusic,
    playBell() {
      tone(880, 0.08, 'triangle', 0.12, 0);
      tone(1320, 0.25, 'sine', 0.09, 0.05);
    },
    playPaperPick() { noise(0.06, 0.06, 0, 1800); },
    playPaperDrop() { noise(0.05, 0.04, 0, 900); },
    playStamp() {
      tone(130, 0.11, 'triangle', 0.22, 0, 42);
      noise(0.07, 0.08, 0.01, 600);
    },
    playShutter() {
      for (let i = 0; i < 4; i++) noise(0.06, 0.06, i * 0.07, 500 + i * 90);
    },
    playClick() { tone(520, 0.03, 'square', 0.04, 0); },
    playSpeechBlip(pitch = 160) {
      tone(pitch + (Math.random() - 0.5) * 35, 0.045, 'square', 0.03, 0);
    },
    playDiscrepancy() {
      tone(290, 0.12, 'sawtooth', 0.1, 0);
      tone(210, 0.22, 'sawtooth', 0.1, 0.13);
    },
    playMatchOk() {
      tone(440, 0.07, 'triangle', 0.07, 0);
      tone(554, 0.09, 'triangle', 0.07, 0.07);
    },
    playCitation() {
      for (let i = 0; i < 6; i++) {
        tone(170 + (i % 2) * 50, 0.045, 'sawtooth', 0.06, i * 0.065);
        noise(0.035, 0.04, i * 0.065, 2200);
      }
    },
    playDayEnd() {
      tone(392, 0.16, 'triangle', 0.1, 0);
      tone(330, 0.16, 'triangle', 0.1, 0.18);
      tone(262, 0.35, 'triangle', 0.11, 0.36);
    },
    playSiren() {
      for (let i = 0; i < 3; i++) {
        tone(620, 0.18, 'sawtooth', 0.09, i * 0.36, 940);
        tone(940, 0.18, 'sawtooth', 0.09, i * 0.36 + 0.18, 620);
      }
    },
    playCash() {
      tone(988, 0.07, 'triangle', 0.1, 0);
      tone(1319, 0.16, 'triangle', 0.11, 0.07);
    },
    playGlassSmash() {
      noise(0.28, 0.18, 0, 2600);
      noise(0.18, 0.14, 0.05, 4200);
      tone(110, 0.18, 'sawtooth', 0.18, 0, 35);
    },
    playXRay() {
      tone(140, 0.45, 'sine', 0.09, 0, 260);
      tone(70, 0.45, 'triangle', 0.07, 0, 90);
      noise(0.25, 0.03, 0.1, 3000);
    },
    playUVSwitch() {
      tone(320, 0.04, 'square', 0.06, 0);
      tone(640, 0.08, 'sine', 0.05, 0.04);
    },
    playSuitcase() {
      tone(220, 0.05, 'square', 0.07, 0);
      tone(310, 0.06, 'square', 0.07, 0.07);
      noise(0.08, 0.05, 0.12, 1100);
    },
    playScale() {
      tone(180, 0.12, 'triangle', 0.09, 0, 140);
      tone(420, 0.08, 'sine', 0.07, 0.14);
    },
    playPolygraph(isLying) {
      if (isLying) {
        tone(740, 0.08, 'sawtooth', 0.09, 0);
        tone(680, 0.08, 'sawtooth', 0.09, 0.1);
        tone(820, 0.16, 'sawtooth', 0.1, 0.2);
      } else {
        tone(440, 0.08, 'sine', 0.07, 0);
        tone(520, 0.12, 'sine', 0.07, 0.1);
      }
    },
    playBuy() {
      tone(523, 0.08, 'square', 0.08, 0);
      tone(659, 0.08, 'square', 0.08, 0.08);
      tone(784, 0.16, 'square', 0.09, 0.16);
    },
    // NOVOS SFX: Gaveta da arma, Tiro de Revólver, Sem Bala (Clique Seco), Alarme de Duelo
    playDrawer() {
      noise(0.14, 0.08, 0, 750);
      tone(160, 0.08, 'triangle', 0.08, 0.06, 95);
    },
    playGunshot() {
      noise(0.24, 0.28, 0, 1400);
      noise(0.14, 0.22, 0.02, 3200);
      tone(150, 0.16, 'sawtooth', 0.24, 0, 28);
    },
    playEmptyClick() {
      tone(950, 0.025, 'square', 0.07, 0);
      tone(600, 0.025, 'square', 0.05, 0.03);
    },
    playDuelAlert() {
      tone(880, 0.1, 'sawtooth', 0.11, 0);
      tone(660, 0.12, 'sawtooth', 0.11, 0.11);
      tone(880, 0.15, 'sawtooth', 0.12, 0.23);
    },
    playPhoneRing() {
      // Toque metálico de telefone antigo de repartição
      for (let i = 0; i < 2; i++) {
        const base = i * 0.34;
        tone(440, 0.22, 'triangle', 0.08, base);
        tone(480, 0.22, 'sine', 0.07, base);
      }
    }
  };
})();

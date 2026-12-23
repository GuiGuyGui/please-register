// Sintetizador Analog Horror / Dark Ambient (Web Audio API — zero arquivos externos)
window.RetroAudio = (() => {
  let ctx = null;
  let enabled = true;
  let musicEnabled = true;
  let musicTimer = null;
  let musicStep = 0;
  let combatMode = false;
  let sanityLevel = 100;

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

  function tone(freq, duration, type = 'sine', gainVal = 0.08, delay = 0, freqEnd = null, ignoreSfxFlag = false) {
    if (!enabled && !ignoreSfxFlag) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), now);
    if (freqEnd !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(Math.max(0.0005, gainVal), now);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  function noise(duration, gainVal = 0.05, delay = 0, filterFreq = 1200, ignoreSfxFlag = false) {
    if (!enabled && !ignoreSfxFlag) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime + delay;
    const bufferSize = Math.max(1, Math.floor(c.sampleRate * duration));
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
    gain.gain.setValueAtTime(Math.max(0.0005, gainVal), now);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    src.start(now);
    src.stop(now + duration);
  }

  // --- TRILHA DARK AMBIENT / ANALOG HORROR (DRONE + TRÍTONOS + BATIMENTO) ---
  const DRONE_NOTES = [46.25, 0, 0, 43.65, 0, 0, 49.0, 0, 46.25, 0, 0, 41.2, 0, 0, 43.65, 0];
  const EERIE_PINGS = [0, 0, 0, 0, 277.18, 0, 0, 0, 0, 0, 261.63, 0, 0, 0, 196.0, 0];
  const COMBAT_PULSE = [55.0, 58.27, 55.0, 61.74, 55.0, 51.91, 55.0, 77.78];

  function playMusicTick() {
    if (!musicEnabled) return;
    const c = ensureContext();
    if (!c || c.state !== 'running') return;

    if (combatMode) {
      const freq = COMBAT_PULSE[musicStep % COMBAT_PULSE.length];
      tone(freq, 0.16, 'sawtooth', 0.055, 0, freq * 0.85, true);
      if (musicStep % 2 === 0) {
        tone(52, 0.11, 'sine', 0.12, 0, 32, true); // batimento forte
        noise(0.05, 0.025, 0, 2400, true);
      }
    } else {
      const d = DRONE_NOTES[musicStep % DRONE_NOTES.length];
      const p = EERIE_PINGS[musicStep % EERIE_PINGS.length];
      if (d > 0) {
        tone(d, 0.95, 'sine', 0.06, 0, d * 0.985, true);
        tone(d * 1.414, 0.8, 'triangle', 0.015, 0, null, true); // trítono sutil
      }
      if (p > 0 && Math.random() < 0.72) {
        const detune = sanityLevel < 45 ? (Math.random() - 0.5) * 14 : 0;
        tone(p + detune, 0.55, 'sine', 0.016, 0, (p + detune) * 0.99, true);
      }
      // Ruído VHS / estática suave ocasional
      if (musicStep % 8 === 0) {
        noise(0.18, sanityLevel < 50 ? 0.018 : 0.008, 0, 900, true);
      }
      // Batimento cardíaco quando sanidade < 45%
      if (sanityLevel < 45 && musicStep % 4 === 0) {
        tone(56, 0.09, 'sine', 0.08, 0, 34, true);
        tone(52, 0.09, 'sine', 0.06, 0.14, 30, true);
      }
    }
    musicStep++;
  }

  function startMusic() {
    if (musicTimer) clearInterval(musicTimer);
    if (!musicEnabled) return;
    const tempoMs = combatMode ? 185 : 520;
    musicTimer = setInterval(playMusicTick, tempoMs);
  }

  function stopMusic() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  return {
    isEnabled: () => enabled,
    isMusicEnabled: () => musicEnabled,
    setSanityLevel(val) {
      sanityLevel = Math.max(0, Math.min(100, Number(val) || 0));
    },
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
      // Campainha metálica fria de interfone de bunker
      tone(660, 0.07, 'sine', 0.09, 0);
      tone(495, 0.28, 'triangle', 0.07, 0.07, 480);
    },
    playPaperPick() { noise(0.06, 0.055, 0, 1600); },
    playPaperDrop() { noise(0.05, 0.04, 0, 820); },
    playStamp() {
      tone(110, 0.13, 'triangle', 0.22, 0, 36);
      noise(0.08, 0.08, 0.01, 520);
    },
    playShutter() {
      for (let i = 0; i < 4; i++) {
        noise(0.07, 0.065, i * 0.08, 420 + i * 70);
        tone(95 - i * 10, 0.06, 'sawtooth', 0.03, i * 0.08, 60);
      }
    },
    playClick() { tone(440, 0.025, 'square', 0.035, 0); },
    playSpeechBlip(pitch = 160) {
      // Se pitch < 115 -> voz anômala / distorcida de entidade!
      if (pitch < 115) {
        const f = Math.max(52, pitch + (Math.random() - 0.5) * 45);
        tone(f, 0.06, 'sawtooth', 0.032, 0, f * 0.82);
        noise(0.03, 0.015, 0, 1800);
      } else {
        tone(pitch + (Math.random() - 0.5) * 30, 0.045, 'triangle', 0.032, 0);
      }
    },
    playDiscrepancy() {
      // Acorde dissonante de descoberta macabra
      tone(220, 0.16, 'sawtooth', 0.09, 0, 208);
      tone(155.56, 0.28, 'sawtooth', 0.09, 0.12, 138);
      noise(0.12, 0.03, 0.08, 1200);
    },
    playMatchOk() {
      tone(392, 0.07, 'sine', 0.06, 0);
      tone(493.88, 0.1, 'sine', 0.06, 0.07);
    },
    playCitation() {
      // Impressora matricial + zumbido de falha de contenção
      for (let i = 0; i < 6; i++) {
        tone(140 + (i % 2) * 35, 0.05, 'sawtooth', 0.065, i * 0.07);
        noise(0.04, 0.045, i * 0.07, 1900);
      }
    },
    playDayEnd() {
      tone(293.66, 0.22, 'triangle', 0.09, 0);
      tone(277.18, 0.22, 'triangle', 0.09, 0.22);
      tone(220.0, 0.5, 'sine', 0.1, 0.44, 196);
    },
    playSiren() {
      // Alarme EAS / Contenção (tom duplo dissonante 853Hz + 960Hz)
      for (let i = 0; i < 3; i++) {
        const base = i * 0.38;
        tone(853, 0.28, 'sawtooth', 0.05, base);
        tone(960, 0.28, 'sawtooth', 0.05, base);
      }
    },
    playCash() {
      tone(784, 0.07, 'triangle', 0.08, 0);
      tone(1046, 0.15, 'triangle', 0.09, 0.07);
    },
    playGlassSmash() {
      noise(0.32, 0.22, 0, 2800);
      noise(0.22, 0.16, 0.05, 4400);
      tone(92, 0.24, 'sawtooth', 0.2, 0, 28);
    },
    playXRay() {
      tone(110, 0.5, 'sine', 0.09, 0, 195);
      tone(58, 0.5, 'triangle', 0.08, 0, 74);
      noise(0.3, 0.035, 0.08, 2800);
    },
    playUVSwitch() {
      tone(260, 0.04, 'square', 0.05, 0);
      tone(520, 0.1, 'sine', 0.045, 0.04);
    },
    playSuitcase() {
      tone(190, 0.06, 'square', 0.065, 0);
      tone(260, 0.07, 'square', 0.065, 0.08);
      noise(0.09, 0.05, 0.13, 950);
    },
    playScale() {
      tone(150, 0.14, 'triangle', 0.085, 0, 120);
      tone(360, 0.09, 'sine', 0.065, 0.15);
    },
    playPolygraph(isLying) {
      if (isLying) {
        tone(620, 0.09, 'sawtooth', 0.085, 0);
        tone(580, 0.09, 'sawtooth', 0.085, 0.1);
        tone(710, 0.18, 'sawtooth', 0.095, 0.2);
      } else {
        tone(380, 0.08, 'sine', 0.065, 0);
        tone(440, 0.12, 'sine', 0.065, 0.1);
      }
    },
    playBuy() {
      tone(440, 0.08, 'triangle', 0.075, 0);
      tone(554, 0.08, 'triangle', 0.075, 0.08);
      tone(659, 0.16, 'triangle', 0.085, 0.16);
    },
    playDrawer() {
      noise(0.15, 0.085, 0, 680);
      tone(135, 0.09, 'triangle', 0.08, 0.06, 82);
    },
    playGunshot() {
      noise(0.26, 0.3, 0, 1300);
      noise(0.16, 0.24, 0.02, 3100);
      tone(130, 0.18, 'sawtooth', 0.25, 0, 26);
    },
    playEmptyClick() {
      tone(880, 0.025, 'square', 0.07, 0);
      tone(540, 0.025, 'square', 0.05, 0.03);
    },
    playDuelAlert() {
      // Jump-scare stinger analógico
      tone(110, 0.35, 'sawtooth', 0.14, 0, 55);
      tone(740, 0.14, 'sawtooth', 0.11, 0, 620);
      tone(987, 0.18, 'sawtooth', 0.11, 0.14, 520);
      noise(0.2, 0.1, 0, 2600);
    },
    playPhoneRing() {
      for (let i = 0; i < 2; i++) {
        const base = i * 0.38;
        tone(425, 0.24, 'triangle', 0.075, base);
        tone(460, 0.24, 'sine', 0.065, base);
      }
    },
    playHeartbeat(pattern = 'normal') {
      if (pattern === 'zero_bpm') {
        // Linha reta contínua de monitor cardíaco (0 BPM!)
        tone(880, 0.85, 'sine', 0.065, 0);
      } else if (pattern === 'dual_beat') {
        // Batimento duplo rápido e dessincronizado (parasita / múltiplos corações)
        for (let i = 0; i < 5; i++) {
          const t = i * 0.17;
          tone(68, 0.07, 'sine', 0.14, t, 34);
          tone(92, 0.06, 'triangle', 0.1, t + 0.06, 46);
        }
      } else {
        // Batimento humano normal (tum-tum ... tum-tum)
        for (let i = 0; i < 2; i++) {
          const t = i * 0.45;
          tone(60, 0.09, 'sine', 0.13, t, 32);
          tone(54, 0.08, 'sine', 0.1, t + 0.13, 28);
        }
      }
    },
    playCameraFlash() {
      noise(0.05, 0.11, 0, 3200);
      tone(1600, 0.18, 'sine', 0.06, 0.02, 2400);
    },
    playUltrasound() {
      tone(3200, 0.35, 'sine', 0.055, 0, 3800);
      tone(3550, 0.32, 'triangle', 0.035, 0.03, 3100);
    },
    playEntityScreech() {
      tone(420, 0.38, 'sawtooth', 0.11, 0, 145);
      tone(880, 0.3, 'sawtooth', 0.08, 0.04, 290);
      noise(0.32, 0.12, 0.02, 2200);
    },
    playSpray() {
      noise(0.28, 0.11, 0, 3600);
      tone(1200, 0.12, 'sine', 0.03, 0.04, 700);
    },
    playBreath() {
      noise(0.45, 0.08, 0, 950);
    },
    playVoiceScan() {
      for (let i = 0; i < 4; i++) {
        tone(320 + i * 110, 0.06, 'triangle', 0.05, i * 0.07);
      }
    },
    playGeiger(high = false) {
      const clicks = high ? 14 : 3;
      for (let i = 0; i < clicks; i++) {
        const delay = high ? i * 0.045 + Math.random() * 0.02 : i * 0.18;
        noise(0.015, high ? 0.14 : 0.06, delay, 3800);
        tone(1800, 0.012, 'square', high ? 0.06 : 0.025, delay);
      }
    },
    playEMF(high = false) {
      if (high) {
        tone(120, 0.45, 'sawtooth', 0.08, 0, 260);
        noise(0.4, 0.09, 0, 1400);
      } else {
        tone(220, 0.16, 'sine', 0.04, 0);
      }
    },
    playMusicBox(distorted = false) {
      const notes = distorted ? [523.25, 493.88, 370.0, 277.18] : [523.25, 659.25, 783.99, 659.25];
      notes.forEach((f, i) => {
        tone(f, 0.24, distorted ? 'sawtooth' : 'sine', 0.06, i * 0.18, distorted ? f * 0.92 : null);
      });
    },
    playWaterSplash() {
      noise(0.22, 0.08, 0, 1100);
      tone(340, 0.09, 'sine', 0.04, 0.04, 520);
    }
  };
})();

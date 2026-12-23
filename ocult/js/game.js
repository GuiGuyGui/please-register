// Engine principal de PLEASE, REGISTER! (Humor Negro, Ferramentas, Suborno, Extorsão e Loja)
(() => {
  const SAVE_KEY = 'please_register_ocult_save_v1';

  const state = {
    day: 1,
    money: 50,
    health: 100,
    sanity: 100,
    ammo: 3,
    power: 100, // Semana 20+: Racionamento de energia
    ink: 12,    // Semana 22+: Tinta do carimbo
    toolsUsedOnCitizen: 0,
    checkedLuggageOnCitizen: false,
    boughtUpgrades: [],
    anomalousItems: [], // artefatos comprados do Mercador Anômalo da Névoa
    playerConditions: [], // condições do próprio operador: spore_infection | void_eyes | paranoia | parasite_mark | bleeding_fatigue
    trinkets: [], // [{ id, x, y }] bugigangas colecionadas na mesa
    boothScars: [], // [{ type: 'bullet'|'blood'|'scorch'|'grime', x, y, rot }] marcas acumuladas ao longo das semanas
    family: [], // membros aleatórios morando no apartamento
    familyCrisesToday: [],
    rebelRep: 0,
    totalBribesAccepted: 0,
    totalKills: 0,
    shelterDeathsToday: 0,
    totalShelterDeaths: 0,
    prevStats: {
      killsYesterday: 0,
      shelterDeathsYesterday: 0,
      bribesYesterday: 0,
      rebelsHelpedYesterday: 0,
      citationsYesterday: 0,
      processedYesterday: 0
    },
    dayConfig: null,
    queue: [],
    currentCitizen: null,
    processedCount: 0,
    correctCount: 0,
    baggageDoneToday: 0,
    currentBeltBag: null,
    bonusToday: 0,
    citationsToday: 0,
    finesToday: 0,
    damageToday: 0,
    killsToday: 0,
    bribesToday: 0,
    rebelsHelpedToday: 0,
    glassCracked: false,

    clockMinutes: 8 * 60,
    clockInterval: null,
    dayEnded: false,
    dayEndingPending: false,

    zCounter: 20,
    inspectMode: false,
    uvMode: false,
    flashlightMode: false,
    gunArmed: false,
    duelActive: false,
    duelTimer: null,
    duelRemainingMs: 0,
    inspectFirst: null,
    detectedDiscrepancy: false,
    manualTab: 'rules',
    typewriterTimer: null,
    distractionTimer: null,
    patienceTimer: null,
    patiencePct: 100,
    darkMagicTimer: null,
    bombTimer: null,
    bombRemainingMs: 0,
    liveRadioWanted: null,
    jammedGadget: null,
    recalibrating: false,
    endDayBaseNet: 0,
    pendingFoodCost: 15,
    pendingHeatCost: 0
  };

  const els = {
    screenTitle: document.getElementById('screen-title'),
    screenNewspaper: document.getElementById('screen-newspaper'),
    screenBriefing: document.getElementById('screen-briefing'),
    screenEndday: document.getElementById('screen-endday'),
    screenEnding: document.getElementById('screen-ending'),
    screenAiConfig: document.getElementById('screen-ai-config'),
    screenHelp: document.getElementById('screen-help'),

    btnTitleAi: document.getElementById('btn-title-ai'),
    btnAiConfig: document.getElementById('btn-ai-config'),
    aiEnabledToggle: document.getElementById('ai-enabled-toggle'),
    aiEndpoint: document.getElementById('ai-endpoint'),
    aiModel: document.getElementById('ai-model'),
    aiTone: document.getElementById('ai-tone'),
    aiApikey: document.getElementById('ai-apikey'),
    aiTestStatus: document.getElementById('ai-test-status'),
    btnAiTest: document.getElementById('btn-ai-test'),
    btnAiSave: document.getElementById('btn-ai-save'),
    btnAiClose: document.getElementById('btn-ai-close'),

    citizenChatForm: document.getElementById('citizen-chat-form'),
    citizenChatInput: document.getElementById('citizen-chat-input'),
    btnChatSend: document.getElementById('btn-chat-send'),

    newsEdition: document.getElementById('news-edition'),
    newsDate: document.getElementById('news-date'),
    newsHeadline: document.getElementById('news-headline'),
    newsSubhead: document.getElementById('news-subhead'),
    newsPoliticsText: document.getElementById('news-politics-text'),
    newsEventBox: document.getElementById('news-event-box'),
    btnNewsContinue: document.getElementById('btn-news-continue'),

    endingBadge: document.getElementById('ending-badge'),
    endingTitle: document.getElementById('ending-title'),
    endingDesc: document.getElementById('ending-desc'),
    endingStats: document.getElementById('ending-stats'),
    btnEndingContinue: document.getElementById('btn-ending-continue'),
    btnEndingRestart: document.getElementById('btn-ending-restart'),

    btnNewGame: document.getElementById('btn-new-game'),
    btnContinueGame: document.getElementById('btn-continue-game'),
    savedDayNum: document.getElementById('saved-day-num'),

    briefingDayTitle: document.getElementById('briefing-day-title'),
    briefingIntro: document.getElementById('briefing-intro'),
    briefingRulesList: document.getElementById('briefing-rules-list'),
    briefingNote: document.getElementById('briefing-note'),
    btnStartDay: document.getElementById('btn-start-day'),

    hudWeek: document.getElementById('hud-week'),
    hudDay: document.getElementById('hud-day'),
    hudDate: document.getElementById('hud-date'),
    hudClock: document.getElementById('hud-clock'),
    hudProcessed: document.getElementById('hud-processed'),
    hudQuotaBadge: document.getElementById('hud-quota-badge'),
    hudQuotaNum: document.getElementById('hud-quota-num'),
    hudBaggageBadge: document.getElementById('hud-baggage-badge'),
    hudBaggageDone: document.getElementById('hud-baggage-done'),
    hudBaggageQuota: document.getElementById('hud-baggage-quota'),
    hudCitations: document.getElementById('hud-citations'),
    hudHealth: document.getElementById('hud-health'),
    hudSanity: document.getElementById('hud-sanity'),
    hudPowerBadge: document.getElementById('hud-power-badge'),
    hudPower: document.getElementById('hud-power'),
    hudInkBadge: document.getElementById('hud-ink-badge'),
    hudInk: document.getElementById('hud-ink'),
    hudMoney: document.getElementById('hud-money'),
    hudEventBadge: document.getElementById('hud-event-badge'),
    hudQueueCount: document.getElementById('hud-queue-count'),
    btnMobileMode: document.getElementById('btn-mobile-mode'),
    mobileViewTabs: document.getElementById('mobile-view-tabs'),
    mobileStatusMirror: document.getElementById('mobile-status-mirror'),
    tabMobileBooth: document.getElementById('tab-mobile-booth'),
    tabMobileDesk: document.getElementById('tab-mobile-desk'),
    btnMobileInspect: document.getElementById('btn-mobile-inspect'),
    btnMobileReturn: document.getElementById('btn-mobile-return'),
    btnGadgetGunQuick: document.getElementById('btn-gadget-gun-quick'),
    btnMusic: document.getElementById('btn-music'),
    btnAudio: document.getElementById('btn-audio'),
    btnHelp: document.getElementById('btn-help'),
    btnCloseHelp: document.getElementById('btn-close-help'),

    queueSilhouettes: document.getElementById('queue-silhouettes'),
    btnCallNext: document.getElementById('btn-call-next'),
    boothWindow: document.getElementById('booth-window'),
    boothWeatherLayer: document.getElementById('booth-weather-layer'),
    boothWeatherBadge: document.getElementById('booth-weather-badge'),
    boothScarsLayer: document.getElementById('booth-scars-layer'),
    boothArmorBadge: document.getElementById('booth-armor-badge'),
    boothLuggageBadge: document.getElementById('booth-luggage-badge'),
    boothDogBadge: document.getElementById('booth-dog-badge'),
    boothPlantBadge: document.getElementById('booth-plant-badge'),
    boothCandleBadge: document.getElementById('booth-candle-badge'),
    boothFlyBadge: document.getElementById('booth-fly-badge'),
    heightRulerOverlay: document.getElementById('height-ruler-overlay'),
    rulerLiveBadge: document.getElementById('ruler-live-badge'),
    patienceTrack: document.getElementById('patience-track'),
    patienceBar: document.getElementById('patience-bar'),
    deskTrinkets: document.getElementById('desk-trinkets'),
    citizenStage: document.getElementById('citizen-stage'),
    citizenCanvas: document.getElementById('citizen-canvas'),
    citizenFlashlightCanvas: document.getElementById('citizen-flashlight-canvas'),
    boothFlashlightOverlay: document.getElementById('booth-flashlight-overlay'),
    xrayOverlay: document.getElementById('xray-overlay'),
    xrayCanvas: document.getElementById('xray-canvas'),
    xrayReadout: document.getElementById('xray-readout'),
    btnCloseXray: document.getElementById('btn-close-xray'),
    glassCrackOverlay: document.getElementById('glass-crack-overlay'),
    duelOverlay: document.getElementById('duel-overlay'),
    duelTimerBar: document.getElementById('duel-timer-bar'),
    muzzleFlash: document.getElementById('muzzle-flash'),
    boothFlashOverlay: document.getElementById('booth-flash-overlay'),
    boothBreathOverlay: document.getElementById('booth-breath-overlay'),
    boothShutter: document.getElementById('booth-shutter'),
    dialogueBox: document.getElementById('dialogue-box'),
    dialogueSpeaker: document.getElementById('dialogue-speaker'),
    polygraphBadge: document.getElementById('polygraph-badge'),
    dialogueText: document.getElementById('dialogue-text'),

    gadgetsBar: document.getElementById('gadgets-bar'),
    btnGadgetFlashlight: document.getElementById('btn-gadget-flashlight'),
    btnGadgetHands: document.getElementById('btn-gadget-hands'),
    btnGadgetPulse: document.getElementById('btn-gadget-pulse'),
    btnGadgetBreath: document.getElementById('btn-gadget-breath'),
    btnGadgetFlash: document.getElementById('btn-gadget-flash'),
    btnGadgetSalt: document.getElementById('btn-gadget-salt'),
    btnGadgetUltrasound: document.getElementById('btn-gadget-ultrasound'),
    btnGadgetVoice: document.getElementById('btn-gadget-voice'),
    btnGadgetRorschach: document.getElementById('btn-gadget-rorschach'),
    btnGadgetMirror: document.getElementById('btn-gadget-mirror'),
    btnGadgetDental: document.getElementById('btn-gadget-dental'),
    btnGadgetEyetrack: document.getElementById('btn-gadget-eyetrack'),
    btnGadgetWater: document.getElementById('btn-gadget-water'),
    btnGadgetBlood: document.getElementById('btn-gadget-blood'),
    btnGadgetLighter: document.getElementById('btn-gadget-lighter'),
    btnGadgetThermal: document.getElementById('btn-gadget-thermal'),
    btnGadgetMusicbox: document.getElementById('btn-gadget-musicbox'),
    btnGadgetTimetest: document.getElementById('btn-gadget-timetest'),
    btnGadgetGeiger: document.getElementById('btn-gadget-geiger'),
    btnGadgetEmf: document.getElementById('btn-gadget-emf'),
    btnGadgetLuggage: document.getElementById('btn-gadget-luggage'),
    btnGadgetBelt: document.getElementById('btn-gadget-belt'),
    btnGadgetXray: document.getElementById('btn-gadget-xray'),
    btnGadgetUv: document.getElementById('btn-gadget-uv'),
    btnGadgetScale: document.getElementById('btn-gadget-scale'),
    btnGadgetFp: document.getElementById('btn-gadget-fp'),
    btnGadgetPhone: document.getElementById('btn-gadget-phone'),
    btnGadgetThermo: document.getElementById('btn-gadget-thermo'),
    btnGadgetCivic: document.getElementById('btn-gadget-civic'),
    btnGadgetCrank: document.getElementById('btn-gadget-crank'),
    btnGadgetGuard: document.getElementById('btn-gadget-guard'),

    btnInspect: document.getElementById('btn-inspect'),
    btnInterrogate: document.getElementById('btn-interrogate'),
    btnAskDoc: document.getElementById('btn-ask-doc'),
    btnReturnDocs: document.getElementById('btn-return-docs'),
    inspectStatus: document.getElementById('inspect-status'),
    citationPrinter: document.getElementById('citation-printer'),

    deskPanel: document.getElementById('desk-panel'),
    corridorSilhouettes: document.getElementById('corridor-silhouettes'),
    corridorCountLabel: document.getElementById('corridor-count-label'),
    radioAlertBanner: document.getElementById('radio-alert-banner'),
    uvLampOverlay: document.getElementById('uv-lamp-overlay'),
    blackoutOverlay: document.getElementById('blackout-overlay'),
    gunDrawer: document.getElementById('gun-drawer'),
    btnToggleDrawer: document.getElementById('btn-toggle-drawer'),
    gunAmmoCount: document.getElementById('gun-ammo-count'),
    btnEquipGun: document.getElementById('btn-equip-gun'),
    deskDocuments: document.getElementById('desk-documents'),
    dropzoneReturn: document.getElementById('dropzone-return'),
    calDayNum: document.getElementById('cal-day-num'),
    calYearNum: document.getElementById('cal-year-num'),
    scaleReadout: document.getElementById('scale-readout'),
    scaleKgValue: document.getElementById('scale-kg-value'),
    inspectLine: document.getElementById('inspect-line'),

    luggagePanel: document.getElementById('luggage-panel'),
    luggagePanelTitle: document.getElementById('luggage-panel-title'),
    luggagePanelSub: document.getElementById('luggage-panel-sub'),
    luggageGrid: document.getElementById('luggage-grid'),
    beltActions: document.getElementById('belt-actions'),
    beltFalseBottomWrap: document.getElementById('belt-false-bottom-wrap'),
    btnBeltFalseBottom: document.getElementById('btn-belt-false-bottom'),
    btnBeltApprove: document.getElementById('btn-belt-approve'),
    btnBeltConfiscate: document.getElementById('btn-belt-confiscate'),
    btnCloseLuggage: document.getElementById('btn-close-luggage'),

    fpPanel: document.getElementById('fp-panel'),
    fpRgCanvas: document.getElementById('fp-rg-canvas'),
    fpLiveCanvas: document.getElementById('fp-live-canvas'),
    fpVerdict: document.getElementById('fp-verdict'),
    btnCloseFp: document.getElementById('btn-close-fp'),

    phonePanel: document.getElementById('phone-panel'),
    phoneTarget: document.getElementById('phone-target'),
    phoneTranscript: document.getElementById('phone-transcript'),
    phoneVerdict: document.getElementById('phone-verdict'),
    btnClosePhone: document.getElementById('btn-close-phone'),

    mirrorPanel: document.getElementById('mirror-panel'),
    mirrorCanvas: document.getElementById('mirror-canvas'),
    mirrorVerdict: document.getElementById('mirror-verdict'),
    btnCloseMirror: document.getElementById('btn-close-mirror'),

    pulsePanel: document.getElementById('pulse-panel'),
    pulseCanvas: document.getElementById('pulse-canvas'),
    pulseVerdict: document.getElementById('pulse-verdict'),
    btnClosePulse: document.getElementById('btn-close-pulse'),

    handsPanel: document.getElementById('hands-panel'),
    handsCanvas: document.getElementById('hands-canvas'),
    handsVerdict: document.getElementById('hands-verdict'),
    btnCloseHands: document.getElementById('btn-close-hands'),

    voicePanel: document.getElementById('voice-panel'),
    voiceCanvas: document.getElementById('voice-canvas'),
    voiceVerdict: document.getElementById('voice-verdict'),
    btnCloseVoice: document.getElementById('btn-close-voice'),

    rorschachPanel: document.getElementById('rorschach-panel'),
    rorschachCanvas: document.getElementById('rorschach-canvas'),
    rorschachVerdict: document.getElementById('rorschach-verdict'),
    btnCloseRorschach: document.getElementById('btn-close-rorschach'),

    advToolPanel: document.getElementById('adv-tool-panel'),
    advToolTitle: document.getElementById('adv-tool-title'),
    advToolCanvas: document.getElementById('adv-tool-canvas'),
    advToolVerdict: document.getElementById('adv-tool-verdict'),
    btnCloseAdvTool: document.getElementById('btn-close-adv-tool'),

    bloodPanel: document.getElementById('blood-panel'),
    bloodCanvas: document.getElementById('blood-canvas'),
    bloodVerdict: document.getElementById('blood-verdict'),
    btnCloseBlood: document.getElementById('btn-close-blood'),

    btnToggleManual: document.getElementById('btn-toggle-manual'),
    btnToggleTrinkets: document.getElementById('btn-toggle-trinkets'),
    trinketsCountBadge: document.getElementById('trinkets-count-badge'),
    trinketsDrawerPanel: document.getElementById('trinkets-drawer-panel'),
    trinketsDrawerList: document.getElementById('trinkets-drawer-list'),
    btnCloseTrinkets: document.getElementById('btn-close-trinkets'),
    btnSelfMirror: document.getElementById('btn-self-mirror'),
    selfCondBadge: document.getElementById('self-cond-badge'),
    selfMirrorPanel: document.getElementById('self-mirror-panel'),
    selfMirrorCanvas: document.getElementById('self-mirror-canvas'),
    selfMirrorSummary: document.getElementById('self-mirror-summary'),
    selfConditionsList: document.getElementById('self-conditions-list'),
    btnCloseSelfMirror: document.getElementById('btn-close-self-mirror'),
    btnTreatSelf: document.getElementById('btn-treat-self'),
    manualBook: document.getElementById('manual-book'),
    manualDayNum: document.getElementById('manual-day-num'),
    btnCloseManual: document.getElementById('btn-close-manual'),
    manualContent: document.getElementById('manual-content'),

    stampTray: document.getElementById('stamp-tray'),
    btnToggleStamps: document.getElementById('btn-toggle-stamps'),
    btnStampApprove: document.getElementById('btn-stamp-approve'),
    btnStampDeny: document.getElementById('btn-stamp-deny'),

    enddayTitle: document.getElementById('endday-title'),
    enddaySubtitle: document.getElementById('endday-subtitle'),
    ledgerPrev: document.getElementById('ledger-prev'),
    ledgerCorrectCount: document.getElementById('ledger-correct-count'),
    ledgerSalary: document.getElementById('ledger-salary'),
    ledgerBonus: document.getElementById('ledger-bonus'),
    ledgerFineCount: document.getElementById('ledger-fine-count'),
    ledgerFines: document.getElementById('ledger-fines'),
    ledgerDamageRow: document.getElementById('ledger-damage-row'),
    ledgerDamage: document.getElementById('ledger-damage'),
    ledgerRent: document.getElementById('ledger-rent'),
    ledgerFood: document.getElementById('ledger-food'),
    chkPayFood: document.getElementById('chk-pay-food'),
    ledgerHeatRow: document.getElementById('ledger-heat-row'),
    ledgerHeat: document.getElementById('ledger-heat'),
    chkPayHeat: document.getElementById('chk-pay-heat'),
    ledgerTotal: document.getElementById('ledger-total'),
    enddayStatusMsg: document.getElementById('endday-status-msg'),
    btnNextDay: document.getElementById('btn-next-day'),
    btnRestartFromEnd: document.getElementById('btn-restart-from-end'),
    familyMembersList: document.getElementById('family-members-list'),
    familyCrisesList: document.getElementById('family-crises-list'),
    shopItemsList: document.getElementById('shop-items-list')
  };

  // --- FERRAMENTAS DESBLOQUEADAS (AUTO + COMPRADAS) ---
  function getUnlockedUpgrades(dayNum = state.day) {
    const set = new Set(state.boughtUpgrades);
    window.GameData.SHOP_CATALOG.forEach(item => {
      if (item.autoDay !== null && dayNum >= item.autoDay) {
        set.add(item.id);
      }
    });
    return set;
  }

  const PLAYER_CONDITION_DEFS = {
    spore_infection: {
      name: '🍄 Infecção por Esporos',
      desc: 'Manchas necróticas se espalhando pelo seu rosto (-4% Saúde por noite até tratar).'
    },
    void_eyes: {
      name: '👁️ Corrupção da Névoa',
      desc: 'Seus olhos no espelho escureceram com icor negro (-5% Sanidade por noite até tratar).'
    },
    paranoia: {
      name: '🧠 Paranoia / Alucinação',
      desc: 'Seu reflexo no espelho sorri ou pisca fora de sincronia com você.'
    },
    parasite_mark: {
      name: '🪱 Suspeita de Parasita',
      desc: 'Veias escuras pulsando no seu pescoço após ataque na escotilha (-5% Saúde por noite).'
    },
    bleeding_fatigue: {
      name: '🩸 Laceração / Exaustão',
      desc: 'Cortes de vidro e fadiga física severa no rosto.'
    }
  };

  function updateSelfMirrorBadge() {
    if (!els.btnSelfMirror) return;
    const count = state.playerConditions.length;
    els.btnSelfMirror.classList.toggle('has-condition', count > 0);
    if (els.selfCondBadge) {
      els.selfCondBadge.classList.toggle('hidden', count === 0);
      els.selfCondBadge.textContent = `(${count})`;
    }
  }

  function addPlayerCondition(condId) {
    if (!PLAYER_CONDITION_DEFS[condId]) return;
    if (state.playerConditions.includes(condId)) return;
    state.playerConditions.push(condId);
    updateSelfMirrorBadge();
    saveProgress();
    const def = PLAYER_CONDITION_DEFS[condId];
    setStatus(`<strong>🪞 CONDIÇÃO CONTRAÍDA (${def.name}):</strong> Olhe seu <strong>🪞 REFLEXO</strong> na mesa!`, 'match-found');
  }

  function renderSelfMirrorPanel() {
    if (!els.selfMirrorCanvas) return;
    window.PortraitRenderer.drawSelfMirror(els.selfMirrorCanvas, state.playerConditions, state.health, state.sanity);
    const count = state.playerConditions.length;
    if (els.selfMirrorSummary) {
      if (count >= 3) {
        els.selfMirrorSummary.innerHTML = '<strong style="color:#ff5959;">"VOCÊ TEM CERTEZA DE QUE AINDA É HUMANO?"</strong>';
      } else if (count > 0) {
        els.selfMirrorSummary.textContent = `Integridade: ${state.health}% · Sanidade: ${state.sanity}% — Sinais anômalos visíveis no seu rosto!`;
      } else {
        els.selfMirrorSummary.textContent = `Integridade: ${state.health}% · Sanidade: ${state.sanity}% — Você ainda parece humano.`;
      }
    }
    if (els.selfConditionsList) {
      if (count === 0) {
        els.selfConditionsList.innerHTML = '<div class="self-cond-ok">✓ Nenhuma doença, parasita ou condição anômala detectada em você.</div>';
      } else {
        els.selfConditionsList.innerHTML = state.playerConditions.map(id => {
          const d = PLAYER_CONDITION_DEFS[id];
          return `<div class="self-cond-item"><strong>${d.name}</strong><br />${d.desc}</div>`;
        }).join('');
      }
    }
    if (els.btnTreatSelf) {
      els.btnTreatSelf.classList.toggle('hidden', count === 0);
      els.btnTreatSelf.disabled = state.money < 35;
    }
  }

  function hasUpgrade(id) {
    return getUnlockedUpgrades().has(id);
  }

  function hasAnomalousItem(id) {
    return Array.isArray(state.anomalousItems) && state.anomalousItems.includes(id);
  }

  function evaluateAnomalousItemAlerts(citizen) {
    if (!citizen || citizen.isVendor || !state.anomalousItems.length) return [];
    const alerts = [];
    if (hasAnomalousItem('living_eye')) {
      const hit = citizen.issueType === 'uncanny_anomaly'
        || citizen.issueType === 'flashlight_anomaly'
        || citizen.issueType === 'hands_anomaly'
        || (citizen.flashlightFinding && citizen.flashlightFinding.illegal)
        || (citizen.handsFinding && citizen.handsFinding.illegal);
      if (hit) alerts.push('👁️ <em>Olho Vivo:</em> dilatou encarando o rosto, mãos ou gola dele!');
    }
    if (hasAnomalousItem('silver_bell')) {
      const folkIds = ['vampire', 'boto', 'kitsune_demon', 'changeling', 'deep_one', 'werewolf_capelobo', 'corpo_seco', 'occult_siren'];
      if (citizen.species && folkIds.includes(citizen.species.id)) {
        window.RetroAudio.playBell();
        alerts.push('🔔 <em>Sino de Prata:</em> tiniu friamente — entidade folclórica detectada!');
      }
    }
    if (hasAnomalousItem('obsidian_shard')) {
      if ((citizen.mirrorFinding && citizen.mirrorFinding.illegal) || citizen.flashNoBlink || (citizen.lighterFinding && citizen.lighterFinding.illegal)) {
        alerts.push('🪞 <em>Espelho Negro:</em> escureceu — falha de reflexo, piscada ou sombra!');
      }
    }
    if (hasAnomalousItem('boiling_vial')) {
      if ((citizen.xrayFinding && citizen.xrayFinding.illegal) || (citizen.bloodTestFinding && citizen.bloodTestFinding.illegal) || (citizen.pulseFinding && citizen.pulseFinding.illegal)) {
        alerts.push('🧪 <em>Sangue Fervente:</em> borbulhou — anomalia interna, sangue ou pulso!');
      }
    }
    if (hasAnomalousItem('whisper_radio')) {
      const mentalIds = ['doppelganger_pod', 'signal_entity', 'time_anachronism', 'alternate', 'shadow_person'];
      if ((citizen.species && mentalIds.includes(citizen.species.id)) || citizen.issueType === 'fake_job' || citizen.issueType === 'time_fail' || citizen.issueType === 'rorschach_fail') {
        alerts.push('📻 <em>Rádio da Zona Morta:</em> sussurra sobre impostor mental/temporal!');
      }
    }
    return alerts;
  }

  function dismissVendor() {
    clearDesk();
    state.currentCitizen = null;
    updateGadgetButtons();
    els.citizenStage.classList.add('leaving');
    setTimeout(() => {
      clearCanvas(els.citizenCanvas);
      hideDialogue();
      if (state.dayEndingPending || state.queue.length === 0) {
        finishDay();
      } else {
        els.btnCallNext.disabled = false;
      }
    }, 380);
  }

  function spawnVendorCatalog() {
    clearDesk();
    window.RetroAudio.playPaperPick();
    const deskW = els.deskPanel.clientWidth || 760;
    const allItems = window.GameData.ANOMALOUS_ITEMS || [];
    const available = allItems.filter(it => !hasAnomalousItem(it.id));
    const stock = available.slice(0, 3);

    const card = document.createElement('div');
    card.className = 'doc-card doc-vendor';
    card.style.left = `${Math.max(120, Math.floor(deskW / 2) - 185)}px`;
    card.style.top = '175px';
    card.style.zIndex = ++state.zCounter + 5;

    const rowsHtml = stock.length > 0
      ? stock.map(it => `
          <div class="vendor-item-row" data-item-id="${it.id}">
            <div>
              <div class="vendor-item-name">${it.icon} ${it.name}</div>
              <div class="vendor-item-desc">${it.desc}</div>
            </div>
            <button type="button" class="pixel-btn small primary btn-vendor-buy" data-item-id="${it.id}" ${state.money < it.cost ? 'disabled' : ''}>
              R$ ${it.cost}
            </button>
          </div>
        `).join('')
      : '<div style="padding:10px;font-size:17px;color:#d6c8e0;">"Você já comprou todos os meus artefatos anômalos, operador! Tome um calmante por conta da casa."</div>';

    card.innerHTML = `
      <div class="doc-header">
        <span>🕯️ MERCADOR ANÔMALO DA NÉVOA</span>
        <span>CRÉDITOS: R$ <span id="vendor-money-span">${state.money}</span></span>
      </div>
      <div class="vendor-body">
        ${rowsHtml}
        <button type="button" class="pixel-btn warn-btn btn-vendor-leave" style="width:100%;margin-top:10px;">
          👋 DISPENSAR MERCADOR E CONTINUAR FILA
        </button>
      </div>
    `;

    els.deskDocuments.appendChild(card);

    card.querySelectorAll('.btn-vendor-buy').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const itemId = btn.dataset.itemId;
        const item = allItems.find(x => x.id === itemId);
        if (!item || state.money < item.cost || hasAnomalousItem(itemId)) return;
        state.money -= item.cost;
        state.anomalousItems.push(itemId);
        window.RetroAudio.playBuy();
        saveProgress();
        updateHUD();
        showDialogue('MERCADOR DA NÉVOA', `Excelente escolha... o ${item.name} vai te avisar quando algo não-humano encostar no vidro.`, 118);
        setStatus(`<strong>🕯️ ARTEFATO ADQUIRIDO:</strong> ${item.icon} <strong>${item.name}</strong> agora está ativo na sua cabine!`, 'no-match');
        spawnVendorCatalog();
      });
    });

    card.querySelector('.btn-vendor-leave').addEventListener('click', (e) => {
      e.stopPropagation();
      window.RetroAudio.playClick();
      if (stock.length === 0) changeSanity(15);
      showDialogue('MERCADOR DA NÉVOA', 'Nos vemos na próxima névoa, vigia. Não olhe para trás...', 112);
      setStatus('O Mercador desapareceu na névoa. Clique em <strong>PRÓXIMO!</strong> para continuar a triagem.');
      dismissVendor();
    });

    makeDraggable(card);
  }

  function hasEvent(eventId) {
    if (!state.dayConfig) return false;
    const list = state.dayConfig.activeEvents || (state.dayConfig.event ? [state.dayConfig.event] : []);
    return list.some(e => e && e.id === eventId);
  }

  function consumePower(cost) {
    if (state.day < 96) return true; // Semana 20+: Racionamento de energia
    if (state.power < cost) {
      window.RetroAudio.playEmptyClick();
      setStatus(`<strong>⚡ SEM ENERGIA (${state.power}%)!</strong> Clique em <strong>⚡ MANIVELA</strong> para recarregar o gerador!`, 'match-found');
      return false;
    }
    state.power = Math.max(0, state.power - cost);
    updateHUD();
    return true;
  }

  function crankGenerator() {
    if (state.day < 96 || state.dayEnded) return;
    window.RetroAudio.playScale();
    state.power = Math.min(100, state.power + 22);
    updateHUD();
    setStatus(`<strong>⚡ GERADOR MANUAL:</strong> Energia recarregada para <strong>${state.power}%</strong>!`, 'no-match');
  }

  function tryRecalibrateGadget(id) {
    if (state.jammedGadget !== id) return false;
    if (state.recalibrating) return true;
    state.recalibrating = true;
    window.RetroAudio.playClick();
    setStatus('<strong>🔧 RECALIBRANDO EQUIPAMENTO...</strong> Aguarde 2,8s (a fila continua perdendo paciência!)', 'match-found');
    updateGadgetButtons();
    setTimeout(() => {
      state.jammedGadget = null;
      state.recalibrating = false;
      window.RetroAudio.playMatchOk();
      setStatus('<strong>✓ EQUIPAMENTO RECALIBRADO!</strong> Pronto para uso.', 'no-match');
      updateGadgetButtons();
    }, 2800);
    return true;
  }

  function updateGadgetButtons() {
    const hasCit = Boolean(state.currentCitizen) && !state.dayEnded;
    const unlocked = getUnlockedUpgrades();

    // Revelação progressiva: só mostra botões que o jogador JÁ desbloqueou/comprou!
    const configure = (btn, id, baseLabel) => {
      if (!btn) return;
      if (unlocked.has(id)) {
        btn.classList.remove('hidden');
        const isJammed = state.jammedGadget === id;
        btn.disabled = !hasCit || (isJammed && state.recalibrating);
        btn.classList.toggle('jammed', isJammed);
        btn.textContent = isJammed ? (state.recalibrating ? '🔧 ...' : '🔧 TRAVADO') : baseLabel;
        btn.title = isJammed ? 'Equipamento superaquecido! Clique para recalibrar (2,8s)' : baseLabel;
      } else {
        btn.classList.add('hidden');
        btn.disabled = true;
        btn.classList.remove('jammed');
      }
    };

    // Lanterna & Mãos: sempre disponíveis desde a Noite 1!
    if (els.btnGadgetFlashlight) {
      els.btnGadgetFlashlight.classList.remove('hidden');
      els.btnGadgetFlashlight.disabled = !hasCit;
      els.btnGadgetFlashlight.classList.toggle('active', state.flashlightMode && hasCit);
    }
    if (els.btnGadgetHands) {
      els.btnGadgetHands.classList.remove('hidden');
      els.btnGadgetHands.disabled = !hasCit;
    }

    configure(els.btnGadgetPulse, 'pulse', '🩺 PULSO');
    configure(els.btnGadgetBreath, 'breath', '💨 BAFO');
    configure(els.btnGadgetFlash, 'flash', '📸 FLASH');
    configure(els.btnGadgetSalt, 'salt', '🧂 SAL');
    configure(els.btnGadgetUltrasound, 'ultrasound', '🔊 SOM');
    configure(els.btnGadgetVoice, 'voice_spec', '🎙️ VOZ');
    configure(els.btnGadgetRorschach, 'rorschach', '🖼️ TESTE');
    configure(els.btnGadgetMirror, 'mirror', '🪞 ESPELHO');
    configure(els.btnGadgetDental, 'dental', '🦷 BOCA');
    configure(els.btnGadgetEyetrack, 'eye_track', '👁️ OLHOS');
    configure(els.btnGadgetWater, 'water_tray', '💧 ÁGUA');
    configure(els.btnGadgetBlood, 'blood_test', '🩸 SANGUE');
    configure(els.btnGadgetLighter, 'lighter', '🔥 SOMBRA');
    configure(els.btnGadgetThermal, 'thermal_cam', '📷 TÉRMICA');
    configure(els.btnGadgetMusicbox, 'music_box', '🎵 MÚSICA');
    configure(els.btnGadgetTimetest, 'time_test', '🕰️ TEMPO');
    configure(els.btnGadgetGeiger, 'geiger', '☢️ GEIGER');
    configure(els.btnGadgetEmf, 'emf', '🧲 EMF');

    // Sensores ambientais passivos da cabine: Cão Radar, Planta Sensível, Vela de Contenção e Caixa de Moscas!
    if (els.boothDogBadge) {
      const hasDog = unlocked.has('guard_dog');
      els.boothDogBadge.classList.toggle('hidden', !hasDog);
      const growling = hasDog && hasCit && Boolean(state.currentCitizen.dogAlerts);
      els.boothDogBadge.classList.toggle('growling', growling);
      els.boothDogBadge.textContent = growling ? '🐕 RADAR ROSNANDO!' : '🐕 RADAR: CALMO';
    }
    if (els.boothPlantBadge) {
      const hasPlant = unlocked.has('living_plant');
      els.boothPlantBadge.classList.toggle('hidden', !hasPlant);
      const wilted = hasPlant && hasCit && Boolean(state.currentCitizen.plantWilts);
      els.boothPlantBadge.classList.toggle('wilted', wilted);
      els.boothPlantBadge.textContent = wilted ? '🥀 PLANTA: MURCHA!' : '🪴 PLANTA: VIVA';
    }
    if (els.boothCandleBadge) {
      const hasCandle = unlocked.has('spirit_candle');
      els.boothCandleBadge.classList.toggle('hidden', !hasCandle);
      const isBlue = hasCandle && hasCit && Boolean(state.currentCitizen.candleBlue);
      els.boothCandleBadge.classList.toggle('blue-flame', isBlue);
      els.boothCandleBadge.textContent = isBlue ? '🔵 CHAMA: AZUL!' : '🕯️ CHAMA: AMARELA';
    }
    if (els.boothFlyBadge) {
      const hasFlies = unlocked.has('fly_jar');
      els.boothFlyBadge.classList.toggle('hidden', !hasFlies);
      const swarming = hasFlies && hasCit && Boolean(state.currentCitizen.fliesSwarm);
      els.boothFlyBadge.classList.toggle('swarming', swarming);
      els.boothFlyBadge.textContent = swarming ? '🦟 MOSCAS: ENXAME!' : '🦟 MOSCAS: CALMAS';
    }

    // Mala: só aparece quando desbloqueada (Sem 3 / Dia 11 ou Loja)
    if (unlocked.has('luggage')) {
      els.btnGadgetLuggage.classList.remove('hidden');
      const citHasBag = hasCit && state.currentCitizen.hasLuggage;
      els.btnGadgetLuggage.disabled = !citHasBag;
      els.btnGadgetLuggage.textContent = hasCit ? (citHasBag ? '💼 MALA' : 'SEM MALA') : '💼 MALA';
      els.btnGadgetLuggage.title = citHasBag ? 'Inspecionar bagagem do cidadão' : 'Este cidadão não trouxe mala';
    } else {
      els.btnGadgetLuggage.classList.add('hidden');
      els.btnGadgetLuggage.disabled = true;
    }
    if (els.boothLuggageBadge) {
      els.boothLuggageBadge.classList.toggle('hidden', !(unlocked.has('luggage') && hasCit && state.currentCitizen.hasLuggage));
    }

    // Esteira de Bagagens (Semana 3+ / Dia 11+ com cota crescente!)
    if (els.btnGadgetBelt) {
      const bQuota = (state.dayConfig && state.dayConfig.baggageQuota) || 0;
      const showBelt = bQuota > 0;
      els.btnGadgetBelt.classList.toggle('hidden', !showBelt);
      els.btnGadgetBelt.disabled = !showBelt || state.dayEnded;
      els.btnGadgetBelt.textContent = `🚚 ${state.baggageDoneToday}/${bQuota}`;
      els.btnGadgetBelt.title = `Esteira de Bagagens: ${state.baggageDoneToday}/${bQuota} malas verificadas hoje`;
    }

    configure(els.btnGadgetXray, 'xray', '☢️ RAIO-X');
    configure(els.btnGadgetUv, 'uv', '🔦 UV [U]');
    configure(els.btnGadgetScale, 'scale', '⚖️ PESAR');
    configure(els.btnGadgetFp, 'fingerprint', '🧬 DIGITAL');
    configure(els.btnGadgetPhone, 'phone', '☎️ LIGAR');
    configure(els.btnGadgetThermo, 'thermometer', '🌡️ FEBRE');

    // Teste Cívico (só aparece a partir do Dia 22 / Semana 5)
    if (els.btnGadgetCivic) {
      const civicUnlocked = state.day >= 22;
      els.btnGadgetCivic.classList.toggle('hidden', !civicUnlocked);
      els.btnGadgetCivic.disabled = !civicUnlocked || !hasCit;
      els.btnGadgetCivic.textContent = '🕵️ CÍVICO';
      const spyAlert = civicUnlocked && hasCit && unlocked.has('spy_radar') && state.currentCitizen.issueType === 'spy_infiltrator';
      els.btnGadgetCivic.classList.toggle('spy-alert', spyAlert);
    }

    // Manivela do Gerador (Semana 20+ / Dia 96+)
    if (els.btnGadgetCrank) {
      const powerMode = state.day >= 96;
      els.btnGadgetCrank.classList.toggle('hidden', !powerMode);
      els.btnGadgetCrank.disabled = !powerMode || state.dayEnded;
      els.btnGadgetCrank.classList.toggle('spy-alert', powerMode && state.power <= 25);
    }

    // Guarda: só aparece a partir do Dia 2 (quando entram extorsionários/contrabando)
    const guardUnlocked = state.day >= 2;
    els.btnGadgetGuard.classList.toggle('hidden', !guardUnlocked);
    const isGuardStrike = hasEvent('guard_strike');
    if (guardUnlocked) {
      if (isGuardStrike) {
        els.btnGadgetGuard.disabled = true;
        els.btnGadgetGuard.textContent = '🪧 GREVE!';
        els.btnGadgetGuard.title = 'A Guarda está em greve hoje — use o Revólver [G]!';
      } else {
        els.btnGadgetGuard.disabled = !hasCit;
        els.btnGadgetGuard.textContent = '🚨 GUARDA';
        els.btnGadgetGuard.title = 'Chamar a Guarda contra Extorsão / Contrabando';
      }
    }

    // Oculta a barra inteira se nenhum equipamento estiver visível ainda (Dia 1 limpo!)
    if (els.gadgetsBar) {
      const anyVisible = Array.from(els.gadgetsBar.querySelectorAll('.gadget-btn'))
        .some(b => !b.classList.contains('hidden'));
      els.gadgetsBar.classList.toggle('hidden', !anyVisible);
    }

    // Régua de Altura na parede (só quando desbloqueada)
    if (els.heightRulerOverlay) {
      els.heightRulerOverlay.classList.toggle('hidden', !unlocked.has('height_ruler'));
    }

    els.boothArmorBadge.classList.toggle('hidden', !unlocked.has('armored_glass'));

    // Gaveta do Revólver
    const hasGun = unlocked.has('gun_drawer');
    els.gunDrawer.classList.toggle('hidden', !hasGun);
    els.gunAmmoCount.textContent = `BALAS: ${state.ammo}`;
    els.btnEquipGun.disabled = !hasGun || !hasCit;
    els.btnEquipGun.textContent = state.gunArmed ? '🔫 GUARDAR ARMA' : '🔫 SACAR ARMA';
    els.btnEquipGun.classList.toggle('armed', state.gunArmed);

    // Botão rápido de Revólver na barra de equipamentos (essencial no Modo Celular durante duelos!)
    if (els.btnGadgetGunQuick) {
      els.btnGadgetGunQuick.classList.toggle('hidden', !(hasGun && mobileMode));
      els.btnGadgetGunQuick.disabled = !hasGun || !hasCit;
      els.btnGadgetGunQuick.textContent = state.gunArmed ? `🔫 ATIRE (${state.ammo})` : `🔫 ARMA (${state.ammo})`;
      els.btnGadgetGunQuick.classList.toggle('spy-alert', state.duelActive);
    }

    if (els.btnMobileReturn) {
      els.btnMobileReturn.disabled = els.btnReturnDocs.disabled;
    }

    // Chat de interrogatório livre
    if (els.citizenChatInput && els.btnChatSend) {
      els.citizenChatInput.disabled = !hasCit;
      els.btnChatSend.disabled = !hasCit;
    }

    // Badge do botão IA no topo
    if (els.btnAiConfig && window.AIEngine) {
      const ready = window.AIEngine.isReady();
      els.btnAiConfig.textContent = ready ? '🤖 IA: ON' : '🤖 IA: OFF';
      els.btnAiConfig.classList.toggle('ai-active', ready);
    }
  }

  // --- PERSISTÊNCIA ---
  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.day === 'number' && typeof parsed.money === 'number') {
        return parsed;
      }
    } catch (_) {}
    return null;
  }

  function saveProgress() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        day: state.day,
        money: state.money,
        health: state.health,
        sanity: state.sanity,
        ammo: state.ammo,
        ink: state.ink,
        boughtUpgrades: state.boughtUpgrades,
        anomalousItems: state.anomalousItems,
        playerConditions: state.playerConditions,
        trinkets: state.trinkets,
        boothScars: state.boothScars,
        family: state.family,
        rebelRep: state.rebelRep,
        totalBribesAccepted: state.totalBribesAccepted,
        totalKills: state.totalKills,
        prevStats: state.prevStats
      }));
    } catch (_) {}
  }

  function clearSave() {
    try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
  }

  // --- UTILITÁRIOS DE UI ---
  function showScreen(screenEl) {
    [els.screenTitle, els.screenNewspaper, els.screenBriefing, els.screenEndday, els.screenEnding, els.screenAiConfig, els.screenHelp].forEach(el => {
      if (el) el.classList.remove('active');
    });
    if (screenEl) screenEl.classList.add('active');
  }

  function updateHUD() {
    const cfg = state.dayConfig || window.GameData.getDayConfig(state.day);
    if (els.hudWeek) els.hudWeek.textContent = cfg.week || 1;
    els.hudDay.textContent = state.day;
    els.hudDate.textContent = window.GameData.formatDate(cfg.date);
    els.calDayNum.textContent = `${String(cfg.date.d).padStart(2, '0')}/${String(cfg.date.m).padStart(2, '0')}`;
    if (els.calYearNum) els.calYearNum.textContent = cfg.date.y;
    els.manualDayNum.textContent = `${state.day} (SEM ${cfg.week || 1})`;

    const hh = String(Math.floor(state.clockMinutes / 60)).padStart(2, '0');
    const mm = String(state.clockMinutes % 60).padStart(2, '0');
    els.hudClock.textContent = `${hh}:${mm}`;

    els.hudProcessed.textContent = state.processedCount;
    if (els.hudQuotaBadge && els.hudQuotaNum) {
      const q = cfg.minQuota || 0;
      els.hudQuotaBadge.classList.toggle('hidden', q <= 0);
      els.hudQuotaNum.textContent = q;
    }
    if (els.hudBaggageBadge && els.hudBaggageDone && els.hudBaggageQuota) {
      const bq = cfg.baggageQuota || 0;
      els.hudBaggageBadge.classList.toggle('hidden', bq <= 0);
      els.hudBaggageDone.textContent = state.baggageDoneToday;
      els.hudBaggageQuota.textContent = bq;
    }
    els.hudCitations.textContent = state.citationsToday;
    els.hudHealth.textContent = Math.max(0, state.health);
    els.hudSanity.textContent = Math.max(0, state.sanity);
    if (els.hudPowerBadge && els.hudPower) {
      els.hudPowerBadge.classList.toggle('hidden', state.day < 96);
      els.hudPower.textContent = state.power;
    }
    if (els.hudInkBadge && els.hudInk) {
      els.hudInkBadge.classList.toggle('hidden', state.day < 106);
      els.hudInk.textContent = state.ink;
    }
    els.hudMoney.textContent = `R$ ${state.money}`;
    if (els.hudQueueCount) els.hudQueueCount.textContent = state.queue.length;
    document.body.classList.toggle('low-sanity', state.sanity <= 50);
    document.body.classList.toggle('critical-sanity', state.sanity <= 25);
    if (window.RetroAudio && window.RetroAudio.setSanityLevel) {
      window.RetroAudio.setSanityLevel(state.sanity);
    }

    const activeEvts = (cfg.activeEvents || (cfg.event && cfg.event.badge ? [cfg.event] : [])).filter(e => e && e.badge);
    if (activeEvts.length > 0) {
      els.hudEventBadge.textContent = activeEvts.map(e => e.badge).join(' + ');
      els.hudEventBadge.classList.remove('hidden');
    } else {
      els.hudEventBadge.classList.add('hidden');
    }
  }

  function changeSanity(delta) {
    state.sanity = Math.max(0, Math.min(100, state.sanity + delta));
    if (state.sanity <= 55 && !state.playerConditions.includes('paranoia')) {
      addPlayerCondition('paranoia');
    }
    updateHUD();
    if (state.sanity <= 0 && !state.dayEnded) {
      triggerEnding('insane');
    }
  }

  function changeHealth(delta) {
    state.health = Math.max(0, Math.min(100, state.health + delta));
    if (state.health <= 60 && !state.playerConditions.includes('bleeding_fatigue')) {
      addPlayerCondition('bleeding_fatigue');
    }
    updateHUD();
    if (state.health <= 0 && !state.dayEnded) {
      triggerEnding('shot_dead');
    }
  }

  function setStatus(html, variant = '') {
    els.inspectStatus.innerHTML = html;
    els.inspectStatus.className = 'inspect-status';
    if (variant) els.inspectStatus.classList.add(variant);
    if (els.mobileStatusMirror) {
      els.mobileStatusMirror.innerHTML = html;
      els.mobileStatusMirror.className = 'mobile-status-mirror' + (mobileMode && mobileActiveTab === 'desk' ? '' : ' hidden');
      if (variant) els.mobileStatusMirror.classList.add(variant);
    }
  }

  function showDialogue(speaker, text, pitch = 170, options = {}) {
    if (state.typewriterTimer) {
      clearInterval(state.typewriterTimer);
      state.typewriterTimer = null;
    }
    els.dialogueBox.classList.remove('hidden');
    els.dialogueBox.classList.toggle('menacing', Boolean(options.menacing));
    els.dialogueSpeaker.textContent = speaker;
    els.dialogueText.textContent = '';

    if (options.polygraph !== undefined) {
      els.polygraphBadge.classList.remove('hidden', 'lie', 'truth');
      if (options.polygraph === 'lie') {
        els.polygraphBadge.classList.add('lie');
        els.polygraphBadge.textContent = '🎙️ MENTIRA 94%';
      } else {
        els.polygraphBadge.classList.add('truth');
        els.polygraphBadge.textContent = '🎙️ VERDADE 88%';
      }
    } else {
      els.polygraphBadge.classList.add('hidden');
    }

    let idx = 0;
    state.typewriterTimer = setInterval(() => {
      if (idx < text.length) {
        els.dialogueText.textContent += text[idx];
        if (idx % 3 === 0 && text[idx] !== ' ') {
          window.RetroAudio.playSpeechBlip(pitch);
        }
        idx++;
      } else {
        clearInterval(state.typewriterTimer);
        state.typewriterTimer = null;
      }
    }, 20);
  }

  function hideDialogue() {
    if (state.typewriterTimer) {
      clearInterval(state.typewriterTimer);
      state.typewriterTimer = null;
    }
    els.dialogueBox.classList.add('hidden');
    els.dialogueBox.classList.remove('menacing');
    els.polygraphBadge.classList.add('hidden');
  }

  function renderQueue() {
    els.queueSilhouettes.innerHTML = '';
    if (els.hudQueueCount) els.hudQueueCount.textContent = state.queue.length;
    for (let i = 0; i < state.queue.length; i++) {
      const div = document.createElement('div');
      div.className = 'queue-person' + (i === 0 ? ' next' : '');
      els.queueSilhouettes.appendChild(div);
    }

    // Renderiza também a Câmera CAM-02 (Corredor Externo na Névoa) com silhuetas normais e comportamentos estranhos!
    if (els.corridorSilhouettes) {
      els.corridorSilhouettes.innerHTML = '';
      if (els.corridorCountLabel) {
        els.corridorCountLabel.textContent = `AGUARDANDO: ${state.queue.length}`;
      }
      const visible = state.queue.slice(0, 14);
      visible.forEach((cit, idx) => {
        if (!cit._corridorBehavior) {
          if (!cit.isValid) {
            if (cit.anomalyType === 'gigantism') cit._corridorBehavior = 'beh-tall';
            else if (cit.flashlightFinding && (cit.flashlightFinding.type === 'tentacles' || cit.flashlightFinding.type === 'mouth_tentacles')) cit._corridorBehavior = 'beh-tentacle';
            else if (Math.random() < 0.72) {
              const weirdPool = ['beh-twitch', 'beh-glow', 'beh-hunch', 'beh-tall', 'beh-tentacle'];
              cit._corridorBehavior = weirdPool[Math.floor(Math.random() * weirdPool.length)];
            } else {
              cit._corridorBehavior = 'beh-idle';
            }
          } else {
            // Humanos normais (com 12% de chance de parecerem tensos/encurvados de frio!)
            const humanPool = Math.random() < 0.12
              ? ['beh-hunch', 'beh-shiver']
              : ['beh-idle', 'beh-shiver', 'beh-look'];
            cit._corridorBehavior = humanPool[Math.floor(Math.random() * humanPool.length)];
          }
        }
        const fig = document.createElement('div');
        fig.className = `corridor-fig ${cit._corridorBehavior}`;
        fig.style.animationDelay = `${(idx * 0.27) % 2.1}s`;
        fig.innerHTML = '<div class="fig-head"></div><div class="fig-body"></div>';
        els.corridorSilhouettes.appendChild(fig);
      });
    }
  }

  function stopDistractionTimer() {
    if (state.distractionTimer) {
      clearTimeout(state.distractionTimer);
      state.distractionTimer = null;
    }
  }

  function stopPatienceTimer() {
    if (state.patienceTimer) {
      clearInterval(state.patienceTimer);
      state.patienceTimer = null;
    }
    if (els.patienceTrack) els.patienceTrack.classList.add('hidden');
  }

  function startPatienceTimer() {
    stopPatienceTimer();
    const cit = state.currentCitizen;
    if (!cit || state.day < 6 || state.dayEnded) return;

    state.patiencePct = 100;
    els.patienceTrack.classList.remove('hidden');
    els.patienceBar.style.width = '100%';
    els.patienceBar.className = 'patience-bar';

    const week = (state.dayConfig && state.dayConfig.week) || 1;
    const weekPenalty = Math.max(0, (week - 2) * 2.5);
    const baseSec = Math.max(12, (cit.isExtortionist ? 30 : 42) - weekPenalty);
    const totalSec = hasUpgrade('muzak') ? baseSec * 1.75 : baseSec;
    const stepPct = 100 / (totalSec * 2);

    state.patienceTimer = setInterval(() => {
      if (!state.currentCitizen || state.currentCitizen !== cit || state.dayEnded || state.duelActive) {
        stopPatienceTimer();
        return;
      }
      state.patiencePct = Math.max(0, state.patiencePct - stepPct);
      els.patienceBar.style.width = `${state.patiencePct}%`;
      els.patienceBar.className = 'patience-bar' + (state.patiencePct < 25 ? ' danger' : (state.patiencePct < 50 ? ' warn' : ''));

      if (state.patiencePct <= 0) {
        stopPatienceTimer();
        window.RetroAudio.playDiscrepancy();
        const sanLoss = 6 + Math.floor(week / 3);
        changeSanity(-sanLoss);
        setStatus(`<strong>⏳ A FILA PERDEU A PACIÊNCIA!</strong> Vaias no corredor (-${sanLoss}% Sanidade)!`, 'match-found');
        if (cit.willShoot && hasUpgrade('gun_drawer')) {
          startDuel();
        }
      }
    }, 500);
  }

  function scheduleNextDistraction() {
    stopDistractionTimer();
    if (!state.currentCitizen || state.dayEnded) return;
    const week = (state.dayConfig && state.dayConfig.week) || 1;
    const baseDelay = Math.max(4500, 9000 - (week - 1) * 350);
    const delay = baseDelay + Math.floor(Math.random() * 4500);
    state.distractionTimer = setTimeout(() => {
      if (!state.currentCitizen || state.dayEnded) return;
      const cit = state.currentCitizen;
      let line;
      if (cit.aiDistraction && !cit._usedAiDistraction) {
        line = cit.aiDistraction;
        cit._usedAiDistraction = true;
      } else {
        const lines = window.GameData.DISTRACTION_LINES;
        line = lines[Math.floor(Math.random() * lines.length)];
      }
      const speaker = cit.isExtortionist ? 'EXTORSIONÁRIO (IMPACIENTE)' : 'CIDADÃO (DISTRAÇÃO)';
      showDialogue(speaker, line, cit.voicePitch, { menacing: cit.isExtortionist });
      scheduleNextDistraction();
    }, delay);
  }

  // --- MANUAL DE NORMAS (ABAS LIBERADAS PROGRESSIVAMENTE) ---
  function renderManualContent() {
    const cfg = state.dayConfig || window.GameData.getDayConfig(state.day);

    // Oculta abas que ainda não existem no dia atual (sem spoilers!)
    document.querySelectorAll('.manual-tab').forEach(btn => {
      const t = btn.dataset.tab;
      const unlockedTab = t === 'rules'
        || t === 'species'
        || (t === 'cities' && state.day >= 6)
        || (t === 'seals' && state.day >= 6)
        || (t === 'wanted' && state.day >= 11);
      btn.classList.toggle('hidden', !unlockedTab);
    });

    if (
      (state.manualTab === 'cities' && state.day < 6) ||
      (state.manualTab === 'seals' && state.day < 4) ||
      (state.manualTab === 'wanted' && state.day < 5)
    ) {
      state.manualTab = 'rules';
    }
    const tab = state.manualTab;

    document.querySelectorAll('.manual-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });

    if (tab === 'species') {
      const list = window.SpeciesCatalog ? window.SpeciesCatalog.getUnlockedSpecies(state.day) : [];
      const cards = list.map(sp => `
        <div class="bestiary-card">
          <div class="bestiary-title">${sp.icon} ${sp.name} <span class="bestiary-tier">NÍVEL ${sp.tier}</span></div>
          <div><strong>Também chamados:</strong> ${sp.aliases.join(', ')}</div>
          <div><strong>Sinais:</strong> ${sp.symptoms}</div>
          <div><strong>Detecção:</strong> <strong>${sp.counterTool}</strong></div>
        </div>
      `).join('');
      els.manualContent.innerHTML = `
        <div class="bestiary-card" style="border-color:#266b38;background:rgba(38,107,56,0.12);">
          <div class="bestiary-title" style="color:#1b592c;">📋 FALSOS POSITIVOS (HUMANOS IMPERFEITOS)</div>
          <div>Nem todo sinal estranho significa monstro! Humanos com <strong>hipotermia</strong>, <strong>prótese metálica</strong>, <strong>vitiligo</strong> ou <strong>catarata</strong> trazem um <strong>LAUDO MÉDICO OFICIAL</strong> na mesa. Confira antes de negar!</div>
        </div>
        ${cards}
      `;
    } else if (tab === 'rules') {
      const rulesHtml = cfg.rules.map(r => `<li>${r}</li>`).join('');
      const taxRuleBlock = state.day >= 3
        ? `<div class="doc-field inspectable" data-inspect-type="manual_rule_tax" data-inspect-label="Norma de Taxa (DAR)" style="margin-top:8px;border:2px solid #59503d;padding:6px;background:#ddd3b8;">
             <strong>PORTARIA FISCAL:</strong> Abertura de Firma e Certidão Oficial exigem <strong>Guia de Taxa (DAR) PAGA</strong> no mesmo nome.
           </div>`
        : '';
      const weekMetaBlock = cfg.week >= 3
        ? `<div class="doc-field inspectable" data-inspect-type="manual_week_rules" data-inspect-label="Normas da Semana ${cfg.week}" style="margin-top:8px;border:2px solid #7d2828;padding:6px;background:#e3d4b8;">
             <strong>CÓDIGOS DA SEMANA ${cfg.week}:</strong><br />
             • Prefixo do Protocolo: <strong>${cfg.protocolPrefix}-</strong><br />
             • Assinatura no Formulário: <strong>OBRIGATÓRIA</strong><br />
             ${cfg.week >= 4 ? `• Vacina Vigente: <strong>${cfg.requiredVaccine}</strong><br />` : ''}
             ${cfg.decrees.length ? `• <strong>${cfg.decrees.length} Decreto(s) ativo(s)</strong> (leia acima!)` : ''}
           </div>`
        : '';
      const banksBlock = cfg.week >= 13
        ? `<div class="doc-field inspectable" data-inspect-type="manual_banks" data-inspect-label="Bancos Oficiais Autorizados" style="margin-top:8px;border:2px solid #2b4a3d;padding:6px;background:#d6e0d4;">
             <strong>🏦 BANCOS OFICIAIS (DAR):</strong><br />
             ${window.GameData.VALID_BANKS.map(b => `• ${b}`).join('<br />')}
           </div>`
        : '';
      const warBlock = cfg.week >= 21 && cfg.warCountries && cfg.warCountries.length
        ? `<div class="doc-field inspectable" data-inspect-type="manual_war" data-inspect-label="Países em Guerra na Semana" style="margin-top:8px;border:2px solid #8c221d;padding:6px;background:#e6cfc8;">
             <strong>🌍 PAÍSES EM GUERRA (PROIBIDOS):</strong><br />
             ${cfg.warCountries.map(c => `⛔ ${c}`).join('<br />')}
           </div>`
        : '';
      els.manualContent.innerHTML = `
        <h4>SEMANA ${cfg.week} — DIA ${state.day}</h4>
        <ul class="manual-list">${rulesHtml}</ul>
        ${taxRuleBlock}
        ${weekMetaBlock}
        ${banksBlock}
        ${warBlock}
      `;
    } else if (tab === 'cities') {
      const allowedList = (cfg.allowedCities && cfg.allowedCities.length) ? cfg.allowedCities : window.GameData.VALID_CITIES;
      const blockedList = cfg.blockedCities || [];
      const allowedHtml = allowedList
        .map(c => `<li>✅ <strong>${c.name}</strong> (${c.uf})${state.day >= 17 ? ` — CEP: <code>${c.cep}</code>` : ''}</li>`)
        .join('');
      const blockedHtml = blockedList
        .map(c => `<li>⛔ <strong>${c.name}</strong> (${c.uf})</li>`)
        .join('');
      els.manualContent.innerHTML = `
        <h4>🛂 TRAVESSIA DE CIDADES — DIA ${state.day}</h4>
        <p style="margin:0 0 6px;font-size:16px;">A lista muda <strong>toda noite</strong>! Setores contaminados ou fora da lista = <strong>ANOMALIA</strong>.</p>
        <div class="inspectable" data-inspect-type="manual_cities" data-inspect-label="Cidades Liberadas Hoje" style="padding:6px;border:2px solid #2b4a3d;background:#d6e0d4;margin-bottom:8px;">
          <strong style="color:#1b4d2b;">✅ LIBERADAS PARA TRAVESSIA HOJE:</strong>
          <ul class="manual-list" style="margin-top:4px;">${allowedHtml}</ul>
        </div>
        ${blockedHtml ? `
        <div class="inspectable" data-inspect-type="manual_cities" data-inspect-label="Cidades Bloqueadas Hoje" style="padding:6px;border:2px solid #8c221d;background:#e6cfc8;">
          <strong style="color:#7d1c17;">⛔ BLOQUEADAS PARA TRAVESSIA HOJE:</strong>
          <ul class="manual-list" style="margin-top:4px;">${blockedHtml}</ul>
        </div>` : ''}
      `;
    } else if (tab === 'seals') {
      els.manualContent.innerHTML = `
        <h4>AUTENTICIDADE DE SELOS &amp; UV</h4>
        <p style="margin:0 0 8px;">Compare o selo no RG e ative a <strong>Luz UV [U]</strong>:</p>
        <div class="manual-seal-grid">
          <div class="manual-seal-card valid inspectable" data-inspect-type="manual_seal" data-inspect-label="Selo Oficial Autêntico">
            <div style="color:#2c5238;font-size:24px;">★</div>
            <strong>OFICIAL</strong><br />
            Verde · ★<br />UV: OFICIAL 1984
          </div>
          <div class="manual-seal-card invalid">
            <div style="color:#7d3c68;font-size:24px;">✦</div>
            <strong>FALSIFICADO</strong><br />
            Roxo · ✦<br />UV: FEITO NO PORÃO
          </div>
        </div>
      `;
    } else if (tab === 'wanted') {
      const list = [...window.GameData.WANTED_LIST];
      if (state.liveRadioWanted && !list.includes(state.liveRadioWanted)) {
        list.unshift(`${state.liveRadioWanted} [URGENTE 12:00]`);
      }
      const wantedHtml = list
        .map(name => `<div class="wanted-entry">⛔ ${name}</div>`)
        .join('');
      els.manualContent.innerHTML = `
        <h4>LISTA DE RESTRITOS</h4>
        <p style="margin:0 0 8px;">Proibidos de registrar (Dia 5+) — pode acionar a Guarda!</p>
        <div class="inspectable" data-inspect-type="manual_wanted" data-inspect-label="Lista de Restritos" style="padding:6px;">
          ${wantedHtml}
        </div>
      `;
    }

    bindInspectables(els.manualContent);
  }

  // --- BUGIGANGAS / RELÍQUIAS DA MESA + GAVETA ---
  function awardTrinket(trinketId, placeOnDesk = true) {
    if (state.trinkets.some(t => t.id === trinketId)) return false;
    const def = window.GameData.DESK_TRINKETS.find(t => t.id === trinketId);
    if (!def) return false;
    const idx = state.trinkets.length;
    const deskW = els.deskPanel.clientWidth || 760;
    const baseX = deskW >= 720 ? 220 : 140;
    const x = Math.min(deskW - 220, baseX + (idx % 3) * 95);
    const y = 136 + Math.floor(idx / 3) * 68;
    state.trinkets.push({ id: trinketId, x: Math.max(120, x), y, onDesk: placeOnDesk });
    saveProgress();
    renderDeskTrinkets();
    renderTrinketsDrawer();
    window.RetroAudio.playMatchOk();
    setStatus(`<strong>🎁 NOVA RELÍQUIA:</strong> ${def.icon} ${def.name} — organize na mesa ou guarde na <strong>🗄️ GAVETA</strong>!`, 'no-match');
    return true;
  }

  function renderTrinketsDrawer() {
    if (els.trinketsCountBadge) els.trinketsCountBadge.textContent = state.trinkets.length;
    if (!els.trinketsDrawerList) return;
    if (state.trinkets.length === 0) {
      els.trinketsDrawerList.innerHTML = '<div style="padding:8px;font-size:16px;color:#9ea89e;">Gaveta vazia. Complete triagens e eventos para colecionar relíquias!</div>';
      return;
    }
    els.trinketsDrawerList.innerHTML = '';
    state.trinkets.forEach(entry => {
      const def = window.GameData.DESK_TRINKETS.find(t => t.id === entry.id);
      if (!def) return;
      const isOnDesk = entry.onDesk !== false;
      const row = document.createElement('div');
      row.className = 'trinket-drawer-row';
      row.innerHTML = `
        <div class="trinket-drawer-info">
          <span class="trinket-drawer-icon">${def.icon}</span>
          <div>
            <div><strong>${def.name}</strong> <span style="font-size:13px;color:#9ea89e;">(${def.size === 'lg' ? 'Grande' : (def.size === 'sm' ? 'Pequeno' : 'Médio')})</span></div>
            <div style="font-size:14px;color:#b8bfb5;">${def.quip}</div>
          </div>
        </div>
        <button type="button" class="pixel-btn small ${isOnDesk ? 'warn-btn' : 'primary'}">
          ${isOnDesk ? 'GUARDAR' : 'NA MESA'}
        </button>
      `;
      row.querySelector('button').addEventListener('click', () => {
        window.RetroAudio.playDrawer();
        entry.onDesk = !isOnDesk;
        if (entry.onDesk && entry.y < 126) entry.y = 142;
        saveProgress();
        renderDeskTrinkets();
        renderTrinketsDrawer();
      });
      els.trinketsDrawerList.appendChild(row);
    });
  }

  function renderDeskTrinkets() {
    if (els.trinketsCountBadge) els.trinketsCountBadge.textContent = state.trinkets.length;
    if (!els.deskTrinkets) return;
    els.deskTrinkets.innerHTML = '';
    state.trinkets.forEach(entry => {
      if (entry.onDesk === false) return;
      const def = window.GameData.DESK_TRINKETS.find(t => t.id === entry.id);
      if (!def) return;
      if (entry.y < 124) entry.y = 136;
      const el = document.createElement('div');
      el.className = `desk-trinket size-${def.size || 'md'} style-${def.style || 'metal'}`;
      el.style.left = `${entry.x}px`;
      el.style.top = `${entry.y}px`;
      el.title = `${def.name}: ${def.quip}`;
      el.innerHTML = `
        <span class="desk-trinket-icon">${def.icon}</span>
        <span class="desk-trinket-name">${def.name}</span>
      `;

      let dragging = false;
      let moved = false;
      let sx = 0, sy = 0, ox = entry.x, oy = entry.y;
      el.addEventListener('pointerdown', (e) => {
        dragging = true;
        moved = false;
        sx = e.clientX;
        sy = e.clientY;
        ox = entry.x;
        oy = entry.y;
        el.setPointerCapture(e.pointerId);
      });
      el.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - sx;
        const dy = e.clientY - sy;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
        const deskRect = els.deskPanel.getBoundingClientRect();
        entry.x = Math.max(110, Math.min(ox + dx, deskRect.width - 80));
        entry.y = Math.max(124, Math.min(oy + dy, deskRect.height - 65));
        el.style.left = `${entry.x}px`;
        el.style.top = `${entry.y}px`;
      });
      el.addEventListener('pointerup', (e) => {
        if (!dragging) return;
        dragging = false;
        try { el.releasePointerCapture(e.pointerId); } catch (_) {}
        if (!moved) {
          window.RetroAudio.playClick();
          setStatus(`<strong>${def.icon} ${def.name}:</strong> ${def.quip}`);
        } else {
          saveProgress();
        }
      });
      els.deskTrinkets.appendChild(el);
    });
  }

  // --- CLIMA DINÂMICO, HORÁRIO & MARCAS ACUMULADAS NO GUICHÊ ---
  const WEATHER_PRESETS = [
    { id: 'clear', label: '☁️ NUBLADO', cls: 'weather-clear' },
    { id: 'rain', label: '🌧️ CHUVA', cls: 'weather-rain' },
    { id: 'storm', label: '⛈️ TEMPESTADE', cls: 'weather-storm' },
    { id: 'snow', label: '❄️ NEVASCA', cls: 'weather-snow' },
    { id: 'smog', label: '🌫️ SMOG TÓXICO', cls: 'weather-smog' },
    { id: 'sunset', label: '🌇 CREPÚSCULO', cls: 'weather-sunset' }
  ];

  function pickDailyWeather(cfg) {
    const d = cfg.day || 1;
    const month = (cfg.date && cfg.date.m) || 12;
    // Meses de inverno (Dez, Jan, Fev) têm alta chance de neve/tempestade; outros rotacionam
    if (month === 12 || month === 1 || month === 2) {
      const winterCycle = ['snow', 'rain', 'snow', 'storm', 'smog', 'clear'];
      const id = winterCycle[(d - 1) % winterCycle.length];
      return WEATHER_PRESETS.find(w => w.id === id) || WEATHER_PRESETS[0];
    }
    const cycle = ['clear', 'rain', 'smog', 'sunset', 'storm', 'rain', 'clear', 'snow'];
    const id = cycle[(d - 1) % cycle.length];
    return WEATHER_PRESETS.find(w => w.id === id) || WEATHER_PRESETS[0];
  }

  function applyDailyWeather(cfg) {
    if (!els.boothWindow || !els.boothWeatherLayer) return;
    const weather = pickDailyWeather(cfg);
    WEATHER_PRESETS.forEach(w => els.boothWindow.classList.remove(w.cls));
    els.boothWindow.classList.add(weather.cls);

    if (els.boothWeatherBadge) {
      els.boothWeatherBadge.textContent = weather.label;
      els.boothWeatherBadge.classList.remove('hidden');
    }

    els.boothWeatherLayer.innerHTML = '';
    if (weather.id === 'rain' || weather.id === 'storm') {
      const dropCount = weather.id === 'storm' ? 28 : 18;
      for (let i = 0; i < dropCount; i++) {
        const drop = document.createElement('span');
        drop.className = 'weather-drop';
        drop.style.left = `${(i * 37) % 105}%`;
        drop.style.animationDuration = `${(weather.id === 'storm' ? 0.55 : 0.85) + (i % 5) * 0.12}s`;
        drop.style.animationDelay = `-${(i % 7) * 0.18}s`;
        els.boothWeatherLayer.appendChild(drop);
      }
    } else if (weather.id === 'snow') {
      for (let i = 0; i < 24; i++) {
        const flake = document.createElement('span');
        flake.className = 'weather-flake';
        flake.style.left = `${(i * 29) % 100}%`;
        flake.style.width = `${3 + (i % 3)}px`;
        flake.style.height = flake.style.width;
        flake.style.animationDuration = `${3.2 + (i % 6) * 0.65}s`;
        flake.style.animationDelay = `-${(i % 8) * 0.55}s`;
        els.boothWeatherLayer.appendChild(flake);
      }
    } else if (weather.id === 'smog') {
      for (let i = 0; i < 4; i++) {
        const band = document.createElement('div');
        band.className = 'weather-smog-band';
        band.style.top = `${15 + i * 22}%`;
        band.style.animationDelay = `-${i * 2.1}s`;
        els.boothWeatherLayer.appendChild(band);
      }
    }
  }

  function updateBoothTimeOfDay() {
    if (!els.boothWindow) return;
    els.boothWindow.classList.toggle('time-afternoon', state.clockMinutes >= 13 * 60 && state.clockMinutes < 15 * 60 + 30);
    els.boothWindow.classList.toggle('time-dusk', state.clockMinutes >= 15 * 60 + 30);
  }

  function addBoothScar(type, xPct, yPct) {
    if (!Array.isArray(state.boothScars)) state.boothScars = [];
    const x = xPct !== undefined ? xPct : (14 + Math.floor(Math.random() * 72));
    const y = yPct !== undefined ? yPct : (18 + Math.floor(Math.random() * 64));
    const rot = Math.floor(Math.random() * 360);
    state.boothScars.push({ type, x, y, rot });
    if (state.boothScars.length > 28) state.boothScars.shift();
    renderBoothScars();
    saveProgress();
  }

  function renderBoothScars() {
    if (!els.boothScarsLayer) return;
    els.boothScarsLayer.innerHTML = '';
    if (!Array.isArray(state.boothScars)) return;
    state.boothScars.forEach(s => {
      const el = document.createElement('div');
      el.className = `scar-${s.type}`;
      el.style.left = `${s.x}%`;
      el.style.top = `${s.y}%`;
      if (s.type !== 'blood') el.style.transform = `translate(-50%, -50%) rotate(${s.rot || 0}deg)`;
      els.boothScarsLayer.appendChild(el);
    });
  }

  // --- INÍCIO DE DIA: JORNAL DA MANHÃ (SEMPRE!) -> BRIEFING ---
  function openMorningFlow() {
    state.dayConfig = window.GameData.getDayConfig(state.day);
    const paper = window.GameData.generateNewspaper(state.prevStats, state.dayConfig);
    els.newsEdition.textContent = paper.edition;
    els.newsDate.textContent = paper.dateStr;
    els.newsHeadline.textContent = paper.headline;
    els.newsSubhead.textContent = paper.subhead;
    if (els.newsPoliticsText) els.newsPoliticsText.textContent = paper.stupidNews;
    els.newsEventBox.textContent = paper.eventForecast;
    showScreen(els.screenNewspaper);

    // Se a IA estiver ativa, gera edição inédita em background sem travar a tela!
    if (window.AIEngine && window.AIEngine.isReady()) {
      const targetDay = state.day;
      window.AIEngine.generateAINewspaper(state.prevStats, state.dayConfig).then(aiPaper => {
        if (!aiPaper || state.day !== targetDay || !els.screenNewspaper.classList.contains('active')) return;
        els.newsEdition.textContent = `${paper.edition} · 🤖 IA`;
        els.newsHeadline.textContent = aiPaper.headline;
        if (aiPaper.subhead) els.newsSubhead.textContent = aiPaper.subhead;
        if (els.newsPoliticsText && aiPaper.stupidNews) els.newsPoliticsText.textContent = aiPaper.stupidNews;
      });
    }
  }

  function openBriefing() {
    if (!state.dayConfig || state.dayConfig.day !== state.day) {
      state.dayConfig = window.GameData.getDayConfig(state.day);
    }
    const cfg = state.dayConfig;

    els.briefingDayTitle.textContent = `SEMANA ${cfg.week} · DIA ${cfg.day} — ${window.GameData.formatDate(cfg.date)}`;
    els.briefingIntro.textContent = cfg.intro;
    const allRules = [...cfg.rules];
    (cfg.activeEvents || []).forEach(ev => {
      allRules.unshift(`<strong>[EVENTO DE HOJE] ${ev.title}</strong> ${ev.desc}`);
    });
    els.briefingRulesList.innerHTML = allRules.map(r => `<li>${r}</li>`).join('');
    els.briefingNote.textContent = cfg.note;

    showScreen(els.screenBriefing);
  }

  function startDay() {
    showScreen(null);
    window.RetroAudio.playShutter();
    window.RetroAudio.setCombatMusic(false);
    window.RetroAudio.startMusic();

    if (!state.dayConfig || state.dayConfig.day !== state.day) {
      state.dayConfig = window.GameData.getDayConfig(state.day);
    }
    const unlocked = getUnlockedUpgrades();
    // Em dia de Greve da Guarda, o Ministério garante pelo menos 2 balas na gaveta
    if (hasEvent('guard_strike') && unlocked.has('gun_drawer') && state.ammo < 2) {
      state.ammo = 2;
    }
    // Café radioativo drena 5 de saúde no início do turno
    if (unlocked.has('radioactive_coffee')) {
      state.health = Math.max(10, state.health - 5);
    }

    state.queue = window.CitizenGenerator.generateDayQueue(state.dayConfig, unlocked);
    // Pré-carrega diálogos e bilhetes inéditos da fila em background via IA (zero travamento!)
    if (window.AIEngine && window.AIEngine.isReady()) {
      window.AIEngine.enrichDayQueue(state.queue, state.dayConfig, (count) => {
        if (!state.dayEnded) {
          setStatus(`<strong>🤖 IA PRONTA:</strong> ${count} cidadãos da fila enriquecidos com diálogos e bilhetes inéditos!`, 'no-match');
        }
      });
    }
    state.currentCitizen = null;
    state.processedCount = 0;
    state.correctCount = 0;
    state.baggageDoneToday = 0;
    state.currentBeltBag = null;
    state.power = 100;
    state.toolsUsedOnCitizen = 0;
    state.checkedLuggageOnCitizen = false;
    state.bonusToday = 0;
    state.citationsToday = 0;
    state.finesToday = 0;
    state.damageToday = 0;
    state.killsToday = 0;
    state.shelterDeathsToday = 0;
    state.bribesToday = 0;
    state.rebelsHelpedToday = 0;
    state.glassCracked = false;
    state.clockMinutes = 8 * 60;
    state.dayEnded = false;
    state.dayEndingPending = false;
    state.detectedDiscrepancy = false;

    stopDuel();
    stopBombTimer();
    state.liveRadioWanted = null;
    if (els.radioAlertBanner) els.radioAlertBanner.classList.add('hidden');
    setGunArmed(false);
    els.gunDrawer.classList.remove('open');
    clearDesk();
    closeAllGadgetPanels();
    setUVMode(false);
    els.blackoutOverlay.classList.toggle('hidden', !hasEvent('blackout'));
    els.glassCrackOverlay.classList.add('hidden');
    els.boothWindow.classList.remove('extortion-alert');
    els.citationPrinter.innerHTML = '';
    els.boothShutter.classList.remove('closed');
    hideDialogue();
    clearCanvas(els.citizenCanvas);

    els.btnCallNext.disabled = false;
    els.btnReturnDocs.disabled = true;
    els.btnInterrogate.classList.add('hidden');
    els.btnAskDoc.classList.add('hidden');
    els.stampTray.classList.toggle('open', unlocked.has('turbo_stamp'));

    setInspectMode(false);
    updateGadgetButtons();
    renderDeskTrinkets();
    applyDailyWeather(state.dayConfig);
    updateBoothTimeOfDay();
    // Desgaste natural do guichê ao longo das semanas (rachaduras/sujeira acumulando)
    const curWeekScars = (state.dayConfig && state.dayConfig.week) || 1;
    const grimeCount = (state.boothScars || []).filter(s => s.type === 'grime').length;
    if (curWeekScars >= 2 && grimeCount < Math.min(6, curWeekScars - 1)) {
      addBoothScar('grime');
    } else {
      renderBoothScars();
    }
    renderQueue();
    renderManualContent();
    updateHUD();
    if (state.day >= 6) awardTrinket('medal');
    setStatus('Expediente aberto! Clique em <strong>PRÓXIMO!</strong> para chamar o cidadão.');

    if (state.clockInterval) clearInterval(state.clockInterval);
    const curWeek = (state.dayConfig && state.dayConfig.week) || 1;
    const baseTickMs = Math.max(2200, 4100 - (curWeek - 1) * 180);
    const tickMs = unlocked.has('radioactive_coffee') ? Math.round(baseTickMs * 1.35) : baseTickMs;
    state.clockInterval = setInterval(() => {
      if (state.dayEnded) return;
      state.clockMinutes += 10;
      updateBoothTimeOfDay();
      // Semana 8+ (Dia 36+): Boletim de Emergência AO VIVO às 12:00!
      if (state.day >= 36 && state.clockMinutes === 12 * 60 && !state.liveRadioWanted) {
        triggerLiveRadioAlert();
      }
      if (state.clockMinutes >= 17 * 60) {
        state.clockMinutes = 17 * 60;
        updateHUD();
        clearInterval(state.clockInterval);
        state.clockInterval = null;
        if (state.currentCitizen) {
          state.dayEndingPending = true;
          setStatus('<strong>17:00 — Fim do expediente!</strong> Conclua o atendimento atual.');
        } else {
          finishDay();
        }
      } else {
        updateHUD();
      }
    }, tickMs);
  }

  function clearCanvas(canvas) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function clearDesk() {
    if (state.darkMagicTimer) {
      clearInterval(state.darkMagicTimer);
      state.darkMagicTimer = null;
    }
    els.deskDocuments.innerHTML = '';
    els.scaleReadout.classList.add('hidden');
    clearInspectLine();
  }

  function closeAllGadgetPanels() {
    els.xrayOverlay.classList.add('hidden');
    els.luggagePanel.classList.add('hidden');
    els.fpPanel.classList.add('hidden');
    if (els.phonePanel) els.phonePanel.classList.add('hidden');
    if (els.mirrorPanel) els.mirrorPanel.classList.add('hidden');
    if (els.bloodPanel) els.bloodPanel.classList.add('hidden');
    if (els.pulsePanel) els.pulsePanel.classList.add('hidden');
    if (els.handsPanel) els.handsPanel.classList.add('hidden');
    if (els.voicePanel) els.voicePanel.classList.add('hidden');
    if (els.rorschachPanel) els.rorschachPanel.classList.add('hidden');
    if (els.advToolPanel) els.advToolPanel.classList.add('hidden');
    if (els.trinketsDrawerPanel) els.trinketsDrawerPanel.classList.add('hidden');
    if (els.selfMirrorPanel) els.selfMirrorPanel.classList.add('hidden');
    if (els.boothBreathOverlay) {
      els.boothBreathOverlay.classList.add('hidden');
      els.boothBreathOverlay.classList.remove('breath-fog', 'breath-ichor');
    }
    setFlashlightMode(false);
  }

  // --- CHAMAR PRÓXIMO CIDADÃO ---
  function callNextCitizen() {
    if (state.currentCitizen || state.dayEnded) return;
    if (state.queue.length === 0) {
      finishDay();
      return;
    }

    window.RetroAudio.playBell();
    const citizen = state.queue.shift();
    state.currentCitizen = citizen;
    state.detectedDiscrepancy = false;
    state.toolsUsedOnCitizen = 0;
    state.checkedLuggageOnCitizen = false;
    // Semana 15+ (Dia 71+): chance crescente de equipamento superaquecer e precisar recalibrar!
    state.jammedGadget = null;
    state.recalibrating = false;
    const jamWeek = (state.dayConfig && state.dayConfig.week) || 1;
    const jamChance = Math.min(0.55, 0.28 + Math.max(0, jamWeek - 15) * 0.04);
    if (state.day >= 71 && Math.random() < jamChance) {
      const candidates = ['xray', 'scale', 'uv', 'thermometer'].filter(id => hasUpgrade(id));
      if (candidates.length) {
        state.jammedGadget = candidates[Math.floor(Math.random() * candidates.length)];
      }
    }
    renderQueue();
    closeAllGadgetPanels();

    els.btnCallNext.disabled = true;
    els.btnReturnDocs.disabled = true;
    els.btnInterrogate.classList.add('hidden');
    const missingTax = state.day >= 3 && citizen.form.purposeNeedsTax && !citizen.tax;
    els.btnAskDoc.classList.toggle('hidden', !missingTax);
    els.boothWindow.classList.toggle('extortion-alert', citizen.isExtortionist);
    setInspectMode(false);
    setGunArmed(false);
    updateGadgetButtons();

    if (citizen.hiddenNote && !citizen.hiddenNote.isRebelNote) {
      changeSanity(-2);
    }

    els.citizenStage.classList.remove('leaving');
    els.citizenStage.classList.add('entering');
    els.citizenStage.classList.toggle('gigantism', citizen.anomalyType === 'gigantism');
    // Ajusta altura visual na régua da parede (150cm..198cm)
    const hCm = citizen.actualHeight || 175;
    const yShift = Math.round((176 - Math.min(200, hCm)) * 0.75);
    els.citizenStage.style.bottom = citizen.anomalyType === 'gigantism'
      ? '52px'
      : `${Math.max(40, Math.min(82, 62 - yShift))}px`;
    if (els.rulerLiveBadge) els.rulerLiveBadge.textContent = `📐 ${(hCm / 100).toFixed(2).replace('.', ',')}m`;

    window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
    if (els.citizenFlashlightCanvas && window.PortraitRenderer.drawFlashlightLayer) {
      window.PortraitRenderer.drawFlashlightLayer(els.citizenFlashlightCanvas, citizen.flashlightFinding);
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        els.citizenStage.classList.remove('entering');
      });
    });

    if (citizen.isVendor) {
      showDialogue('O MERCADOR DA NÉVOA', citizen.greeting, citizen.voicePitch);
      spawnVendorCatalog();
      setStatus('<strong>🕯️ MERCADOR ANÔMALO:</strong> Compre artefatos que ajudam a identificar monstros — ou dispense-o para continuar a fila.', 'no-match');
      return;
    }

    const speaker = citizen.isExtortionist ? 'EXTORSIONÁRIO (AMEAÇA!)' : 'CIDADÃO';
    showDialogue(speaker, citizen.greeting, citizen.voicePitch, { menacing: citizen.isExtortionist });
    spawnCitizenDocuments(citizen);
    scheduleNextDistraction();
    startPatienceTimer();

    const anomalousAlerts = evaluateAnomalousItemAlerts(citizen);
    if (citizen.isExtortionist) {
      window.RetroAudio.playDiscrepancy();
      const isStrike = state.dayConfig && state.dayConfig.event && state.dayConfig.event.id === 'guard_strike';
      if (isStrike && hasUpgrade('gun_drawer')) {
        setStatus('<strong>⚠ EXTORSIONÁRIO EM DIA DE GREVE!</strong> Abra a <strong>GAVETA [G]</strong> e prepare o revólver!', 'match-found');
      } else {
        setStatus('<strong>⚠ EXTORSÃO VIOLENTA!</strong> Use <strong>🚨 GUARDA</strong> ou o <strong>🔫 REVÓLVER [G]</strong> se ele sacar a arma!', 'match-found');
      }
    } else if (anomalousAlerts.length > 0) {
      setStatus(`<strong>🕯️ ARTEFATOS REAGIRAM:</strong> ${anomalousAlerts.join(' · ')}`, 'match-found');
    } else {
      setStatus('Analise documentos e ferramentas. Use <strong>CONFERIR [Espaço]</strong> ou abra os <strong>CARIMBOS</strong>.');
    }
  }

  // --- CRIAR DOCUMENTOS, BILHETES, SUBORNOS E AMEAÇAS NA MESA ---
  function spawnCitizenDocuments(citizen) {
    clearDesk();
    window.RetroAudio.playPaperDrop();

    const deskW = els.deskPanel.clientWidth || 760;
    const deskH = els.deskPanel.clientHeight || 620;
    const wideDesk = deskW >= 780;

    const rgLeft = wideDesk ? 124 : 114;
    const rgTop = wideDesk ? 186 : 164;
    const formLeft = wideDesk
      ? Math.min(458, Math.max(rgLeft + 328, deskW - 325))
      : Math.max(114, deskW - 322);
    const formTop = wideDesk ? 192 : Math.min(350, Math.max(270, deskH - 250));
    const taxLeft = wideDesk ? 250 : 132;
    const taxTop = Math.min(395, Math.max(255, deskH - 200));

    // 1. RG
    const rgEl = document.createElement('div');
    rgEl.className = 'doc-card doc-rg';
    rgEl.dataset.docType = 'rg';
    rgEl.style.left = `${rgLeft}px`;
    rgEl.style.top = `${rgTop}px`;
    rgEl.style.zIndex = ++state.zCounter;

    const sealClass = citizen.rg.sealValid ? 'seal-official' : 'seal-forged';
    const sealIcon = citizen.rg.sealValid ? '★' : '✦';
    const sealText = citizen.rg.sealValid ? 'REPÚBLICA' : 'REPUBLIKA';
    const uvMarkClass = citizen.rg.uvValid ? '' : 'forged';
    const uvMarkText = citizen.rg.uvValid ? '★ UV: OFICIAL 1984' : '⚠ UV: FEITO NO PORÃO';

    const week = (state.dayConfig && state.dayConfig.week) || 1;
    const bloodRgHtml = week >= 2
      ? `<div class="doc-field inspectable" data-inspect-type="rg_blood" data-inspect-label="Tipo Sanguíneo no RG">
           <span class="doc-field-label">Sangue</span>
           <span class="doc-field-value">${citizen.rg.bloodType}</span>
         </div>`
      : '';

    const heightRgHtml = hasUpgrade('height_ruler')
      ? `<div class="doc-field inspectable" data-inspect-type="rg_height" data-inspect-label="Altura no RG">
           <span class="doc-field-label">Altura</span>
           <span class="doc-field-value">${(citizen.rg.height / 100).toFixed(2).replace('.', ',')}m</span>
         </div>`
      : '';

    const regRgHtml = week >= 7
      ? `<div class="doc-field inspectable" data-inspect-type="rg_regnum" data-inspect-label="Nº Registro no RG">
           <span class="doc-field-label">Reg. Geral</span>
           <span class="doc-field-value" style="font-size:15px;">${citizen.rg.regNumber}</span>
         </div>`
      : '';

    const maritalRgHtml = state.day >= 17
      ? `<div class="doc-field inspectable" data-inspect-type="rg_marital" data-inspect-label="Estado Civil no RG">
           <span class="doc-field-label">Est. Civil</span>
           <span class="doc-field-value" style="font-size:15px;">${citizen.rg.maritalStatus}</span>
         </div>`
      : '';

    const weightRgHtml = hasUpgrade('scale')
      ? `<div class="doc-field inspectable" data-inspect-type="rg_weight" data-inspect-label="Peso no RG">
           <span class="doc-field-label">Peso</span>
           <span class="doc-field-value">${citizen.rg.weight} kg</span>
         </div>`
      : '';

    const cityRgHtml = week >= 2
      ? `<div class="doc-field inspectable" data-inspect-type="rg_city" data-inspect-label="Cidade no Passaporte">
           <span class="doc-field-label">Cidade (Travessia)</span>
           <span class="doc-field-value">${citizen.rg.city}</span>
         </div>`
      : '';

    const rgSigHtml = week >= 11
      ? `<div class="doc-field inspectable" data-inspect-type="rg_sig" data-inspect-label="Assinatura no RG">
           <span class="doc-field-label">Assinatura</span>
           <canvas width="110" height="24" class="sig-canvas rg-sig-canvas"></canvas>
         </div>`
      : '';

    const sealRgHtml = state.day >= 4
      ? `<div class="rg-seal ${sealClass} inspectable" data-inspect-type="rg_seal" data-inspect-label="Selo do RG">
           <span class="rg-seal-icon">${sealIcon}</span>
           <span>${sealText}</span>
         </div>`
      : '';

    rgEl.innerHTML = `
      <div class="doc-header">
        <span>${week >= 2 ? 'PASSAPORTE / IDENTIDADE (RG)' : 'CARTEIRA DE IDENTIDADE (RG)'}</span>
        <span>OFICIAL</span>
      </div>
      <div class="rg-body">
        <div class="rg-photo-box">
          <canvas width="80" height="80" class="pixel-canvas inspectable" data-inspect-type="rg_photo" data-inspect-label="Foto no RG"></canvas>
        </div>
        <div class="rg-fields">
          <div class="doc-field inspectable" data-inspect-type="rg_name" data-inspect-label="Nome no RG">
            <span class="doc-field-label">Nome Completo</span>
            <span class="doc-field-value">${citizen.rg.name}</span>
          </div>
          <div class="rg-row-split">
            <div class="doc-field inspectable" data-inspect-type="rg_dob" data-inspect-label="Nascimento no RG">
              <span class="doc-field-label">Nascimento</span>
              <span class="doc-field-value">${citizen.rg.dob}</span>
            </div>
            ${weightRgHtml}
            ${bloodRgHtml}
          </div>
          <div class="rg-row-split">
            ${heightRgHtml}
            ${maritalRgHtml}
            ${regRgHtml}
          </div>
          ${cityRgHtml}
          <div class="doc-field inspectable" data-inspect-type="rg_expiry" data-inspect-label="Validade do RG">
            <span class="doc-field-label">Validade</span>
            <span class="doc-field-value">${citizen.rg.expiry}</span>
          </div>
          ${rgSigHtml}
          <div class="uv-secret-mark ${uvMarkClass} inspectable" data-inspect-type="rg_uv" data-inspect-label="Marca UV do RG">${uvMarkText}</div>
        </div>
        ${sealRgHtml}
      </div>
    `;
    els.deskDocuments.appendChild(rgEl);
    window.PortraitRenderer.draw(rgEl.querySelector('.rg-photo-box canvas'), citizen.rg.photoAppearance, { isPhoto: true });
    const rgSigCanvas = rgEl.querySelector('.rg-sig-canvas');
    if (rgSigCanvas) window.PortraitRenderer.drawSignature(rgSigCanvas, citizen.rg.sigSeed);
    makeDraggable(rgEl);

    // 2. FORMULÁRIO DE REGISTRO
    const formEl = document.createElement('div');
    formEl.className = 'doc-card doc-form';
    formEl.id = 'active-form-doc';
    formEl.dataset.docType = 'form';
    formEl.style.left = `${formLeft}px`;
    formEl.style.top = `${formTop}px`;
    formEl.style.zIndex = ++state.zCounter;

    const bloodFormHtml = week >= 2
      ? `<div class="doc-field inspectable" data-inspect-type="form_blood" data-inspect-label="Tipo Sanguíneo no Formulário">
           <span class="doc-field-label">Tipo Sanguíneo</span>
           <span class="doc-field-value">${citizen.form.bloodType}</span>
         </div>`
      : '';

    const cepFormHtml = state.day >= 17
      ? `<div class="doc-field inspectable" data-inspect-type="form_cep" data-inspect-label="CEP no Formulário">
           <span class="doc-field-label">CEP</span>
           <span class="doc-field-value">${citizen.form.cep}</span>
         </div>`
      : '';

    const incomeFormHtml = week >= 6
      ? `<div class="doc-field inspectable" data-inspect-type="form_income" data-inspect-label="Renda Mensal no Formulário">
           <span class="doc-field-label">Renda (${state.dayConfig.taxRatePct}% DAR)</span>
           <span class="doc-field-value">R$ ${citizen.form.income},00</span>
         </div>`
      : '';

    const sigFormHtml = week >= 11
      ? `<div class="doc-field inspectable" data-inspect-type="form_sig" data-inspect-label="Caligrafia no Formulário">
           <span class="doc-field-label">Assinatura (Caligrafia)</span>
           ${citizen.form.signed ? '<canvas width="110" height="24" class="sig-canvas form-sig-canvas"></canvas>' : '<div class="form-signature missing">[SEM ASSINATURA]</div>'}
         </div>`
      : (week >= 3
        ? `<div class="doc-field inspectable" data-inspect-type="form_signature" data-inspect-label="Assinatura no Formulário">
             <span class="doc-field-label">Assinatura</span>
             <div class="form-signature ${citizen.form.signed ? '' : 'missing'}">${citizen.form.signed ? citizen.form.name : '[SEM ASSINATURA]'}</div>
           </div>`
        : '');

    const jobFormHtml = hasUpgrade('phone') && citizen.job
      ? `<div class="doc-field">
           <span class="doc-field-label">Profissão / Local (Tel: ${citizen.job.phone})</span>
           <span class="doc-field-value" style="font-size:16px;">${citizen.job.role} — ${citizen.job.company}</span>
         </div>`
      : '';

    formEl.innerHTML = `
      <div class="doc-header">
        <span>FORMULÁRIO DE REGISTRO</span>
        <span class="inspectable" data-inspect-type="form_protocol" data-inspect-label="Protocolo do Formulário">${citizen.form.protocol}</span>
      </div>
      <div class="form-body">
        <div class="doc-field inspectable" data-inspect-type="form_name" data-inspect-label="Nome no Formulário">
          <span class="doc-field-label">Nome Declarado</span>
          <span class="doc-field-value">${citizen.form.name}</span>
        </div>
        <div class="doc-field inspectable" data-inspect-type="form_purpose" data-inspect-label="Finalidade no Formulário">
          <span class="doc-field-label">Finalidade do Registro</span>
          <span class="doc-field-value">${citizen.form.purpose}</span>
        </div>
        ${jobFormHtml}
        <div class="rg-row-split">
          <div class="doc-field inspectable" data-inspect-type="form_date" data-inspect-label="Data do Formulário">
            <span class="doc-field-label">Data do Pedido</span>
            <span class="doc-field-value">${citizen.form.date}</span>
          </div>
          ${bloodFormHtml}
          ${cepFormHtml}
          ${incomeFormHtml}
        </div>
        ${sigFormHtml}
        <div class="form-stamp-zone" id="form-stamp-zone">
          AGUARDANDO CARIMBO
        </div>
      </div>
    `;
    els.deskDocuments.appendChild(formEl);
    const formSigCanvas = formEl.querySelector('.form-sig-canvas');
    if (formSigCanvas) window.PortraitRenderer.drawSignature(formSigCanvas, citizen.form.sigSeed);
    makeDraggable(formEl);

    // 3. GUIA DE TAXA (DAR)
    if (citizen.tax) {
      const taxEl = document.createElement('div');
      taxEl.className = 'doc-card doc-tax';
      taxEl.dataset.docType = 'tax';
      taxEl.style.left = `${taxLeft}px`;
      taxEl.style.top = `${taxTop}px`;
      taxEl.style.zIndex = ++state.zCounter;

      const statusClass = citizen.tax.paid ? 'paid' : 'unpaid';
      const statusText = citizen.tax.paid ? 'PAGO ✓' : 'PENDENTE ✕';

      const bankHtml = week >= 13 && citizen.tax.bank
        ? `<div class="doc-field inspectable" data-inspect-type="tax_bank" data-inspect-label="Banco Emissor da DAR">
             <span class="doc-field-label">Banco Emissor</span>
             <span class="doc-field-value" style="font-size:15px;">${citizen.tax.bank}</span>
           </div>`
        : '';

      taxEl.innerHTML = `
        <div class="doc-header">
          <span>GUIA DE TAXA (DAR)</span>
          <span>${citizen.tax.code}</span>
        </div>
        <div class="tax-body">
          <div class="doc-field inspectable" data-inspect-type="tax_name" data-inspect-label="Nome na Guia de Taxa">
            <span class="doc-field-label">Contribuinte</span>
            <span class="doc-field-value">${citizen.tax.name}</span>
          </div>
          ${bankHtml}
          <div class="doc-field inspectable" data-inspect-type="tax_amount" data-inspect-label="Valor Pago na DAR">
            <span class="doc-field-label">Valor Recolhido</span>
            <span class="doc-field-value">${citizen.tax.amount}</span>
          </div>
          <div class="doc-field">
            <span class="doc-field-label">Situação Bancária</span>
            <span class="tax-status ${statusClass} inspectable" data-inspect-type="tax_status" data-inspect-label="Status da Guia de Taxa">${statusText}</span>
          </div>
        </div>
      `;
      els.deskDocuments.appendChild(taxEl);
      makeDraggable(taxEl);
    }

    // 3B. CARTEIRA DE VACINAÇÃO (SEMANA 4+)
    if (citizen.vaccine) {
      const vacEl = document.createElement('div');
      vacEl.className = 'doc-card doc-vaccine';
      vacEl.dataset.docType = 'vaccine';
      vacEl.style.left = `${Math.max(120, formLeft - 70)}px`;
      vacEl.style.top = `${Math.min(deskH - 180, 340)}px`;
      vacEl.style.zIndex = ++state.zCounter;

      const vacClass = citizen.vaccine.status === 'EM DIA' ? 'paid' : 'unpaid';
      vacEl.innerHTML = `
        <div class="doc-header">
          <span>💉 CARTEIRA DE VACINAÇÃO</span>
          <span>SAÚDE</span>
        </div>
        <div class="vaccine-body">
          <div class="doc-field">
            <span class="doc-field-label">Portador</span>
            <span class="doc-field-value">${citizen.vaccine.name}</span>
          </div>
          <div class="doc-field inspectable" data-inspect-type="vaccine_name" data-inspect-label="Vacina Aplicada">
            <span class="doc-field-label">Dose Registrada</span>
            <span class="doc-field-value">${citizen.vaccine.vaccine}</span>
          </div>
          <div class="doc-field">
            <span class="doc-field-label">Situação</span>
            <span class="tax-status ${vacClass} inspectable" data-inspect-type="vaccine_status" data-inspect-label="Status da Vacina">${citizen.vaccine.status}</span>
          </div>
        </div>
      `;
      els.deskDocuments.appendChild(vacEl);
      makeDraggable(vacEl);
    }

    // 3C. CERTIDÃO DE ANTECEDENTES CRIMINAIS (SEMANA 7+ — 4º DOCUMENTO!)
    if (citizen.record) {
      const recEl = document.createElement('div');
      recEl.className = 'doc-card doc-record';
      recEl.dataset.docType = 'record';
      recEl.style.left = `${Math.max(120, rgLeft + 30)}px`;
      recEl.style.top = `${Math.min(deskH - 175, 345)}px`;
      recEl.style.zIndex = ++state.zCounter;

      const recClass = citizen.record.status === 'NADA CONSTA' ? 'paid' : 'unpaid';
      recEl.innerHTML = `
        <div class="doc-header">
          <span>📑 ANTECEDENTES CRIMINAIS</span>
          <span>POLÍCIA</span>
        </div>
        <div class="record-body">
          <div class="doc-field">
            <span class="doc-field-label">Cidadão</span>
            <span class="doc-field-value">${citizen.record.name}</span>
          </div>
          <div class="doc-field inspectable" data-inspect-type="record_regnum" data-inspect-label="Nº RG na Certidão">
            <span class="doc-field-label">Registro Geral (RG)</span>
            <span class="doc-field-value">${citizen.record.regNumber}</span>
          </div>
          <div class="doc-field">
            <span class="doc-field-label">Situação Criminal</span>
            <span class="tax-status ${recClass} inspectable" data-inspect-type="record_status" data-inspect-label="Situação Criminal">${citizen.record.status}</span>
          </div>
        </div>
      `;
      els.deskDocuments.appendChild(recEl);
      makeDraggable(recEl);
    }

    // 3D. PACOTE SUSPEITO TIC-TAC (SEMANA 9+ — BOMBA NA MESA!)
    stopBombTimer();
    if (citizen.hasBombPackage) {
      const bombEl = document.createElement('div');
      bombEl.className = 'doc-card doc-bomb';
      bombEl.id = 'active-bomb-doc';
      bombEl.dataset.docType = 'bomb';
      bombEl.style.left = `${Math.max(130, Math.floor(deskW / 2) - 125)}px`;
      bombEl.style.top = '175px';
      bombEl.style.zIndex = ++state.zCounter + 20;

      bombEl.innerHTML = `
        <div class="doc-header">
          <span>💣 PACOTE SUSPEITO</span>
          <span>TIC-TAC!</span>
        </div>
        <div class="bomb-body">
          <div style="font-size:16px;">Alguém largou uma caixa fazendo barulho na mesa!</div>
          <div id="bomb-timer-text" class="bomb-timer">7.0s</div>
          <button type="button" class="btn-defuse-bomb">✂️ DESARMAR / JOGAR FORA</button>
        </div>
      `;
      els.deskDocuments.appendChild(bombEl);
      bombEl.querySelector('.btn-defuse-bomb').addEventListener('click', (e) => {
        e.stopPropagation();
        stopBombTimer();
        bombEl.remove();
        state.bonusToday += 25;
        window.RetroAudio.playMatchOk();
        setStatus('<strong>💣 PACOTE NEUTRALIZADO!</strong> Bônus de coragem <strong>+R$ 25</strong>!', 'no-match');
        updateHUD();
      });
      makeDraggable(bombEl);
      startBombTimer(bombEl);
    }

    // 3E. PERMISSÃO DIPLOMÁTICA (SEMANA 21+ — PAÍSES EM GUERRA VS ALIADOS!)
    if (citizen.diplomatic) {
      const dipEl = document.createElement('div');
      dipEl.className = 'doc-card doc-diplomatic';
      dipEl.dataset.docType = 'diplomatic';
      dipEl.style.left = `${Math.max(125, formLeft - 45)}px`;
      dipEl.style.top = `${Math.min(deskH - 170, 355)}px`;
      dipEl.style.zIndex = ++state.zCounter;
      dipEl.innerHTML = `
        <div class="doc-header">
          <span>🌍 PERMISSÃO DIPLOMÁTICA</span>
          <span>${citizen.diplomatic.code}</span>
        </div>
        <div class="diplomatic-body">
          <div class="doc-field">
            <span class="doc-field-label">Portador</span>
            <span class="doc-field-value">${citizen.diplomatic.name}</span>
          </div>
          <div class="doc-field inspectable" data-inspect-type="dip_country" data-inspect-label="País de Origem">
            <span class="doc-field-label">País de Origem</span>
            <span class="doc-field-value">${citizen.diplomatic.country}</span>
          </div>
        </div>
      `;
      els.deskDocuments.appendChild(dipEl);
      makeDraggable(dipEl);
    }

    // 4. BILHETE ESCONDIDO (ESTRANHO, ENGRAÇADO, PROPOSTA INDECENTE OU MAGIA OBSCURA!)
    if (citizen.hiddenNote) {
      const note = citizen.hiddenNote;
      const cat = note.category || 'strange';
      const noteEl = document.createElement('div');
      noteEl.className = `doc-card doc-note note-${cat}`;
      noteEl.dataset.docType = 'note';
      noteEl.style.left = `${Math.max(115, deskW - 275)}px`;
      noteEl.style.top = `${Math.min(deskH - 185, 385)}px`;
      noteEl.style.zIndex = ++state.zCounter;

      const actionBtnHtml = cat === 'dark_magic'
        ? '<button type="button" class="btn-note-action btn-burn-curse">🔥 QUEIMAR FEITIÇO (+4% SANIDADE)</button>'
        : (cat === 'indecent' ? '<button type="button" class="btn-note-action btn-tear-note">✂️ RASGAR PROPOSTA (+2% SANIDADE)</button>' : '');

      noteEl.innerHTML = `
        <div class="doc-header">
          <span>${note.header || '🗒️ BILHETE ESCONDIDO'}</span>
          <span>${note.badge || '???'}</span>
        </div>
        <div class="note-body">
          <div class="note-title">${note.title}</div>
          <div>${note.body}</div>
          <div class="uv-secret-mark">${note.uvSecret || ''}</div>
          ${actionBtnHtml}
        </div>
      `;
      els.deskDocuments.appendChild(noteEl);

      if (cat === 'dark_magic') {
        if (hasAnomalousItem('ward_charm')) {
          setStatus('<strong>📿 AMULETO CONTRA FEITIÇOS:</strong> Bloqueou a magia obscura do pergaminho! (Zero perda de sanidade)', 'no-match');
        } else {
          window.RetroAudio.playDiscrepancy();
          setStatus('<strong>⛧ MAGIA OBSCURA NA MESA!</strong> O pergaminho sussurra tentando te manipular a carimbar HUMANO — clique em <strong>🔥 QUEIMAR FEITIÇO</strong>!', 'match-found');
          state.darkMagicTimer = setInterval(() => {
            if (!document.body.contains(noteEl) || state.dayEnded) {
              clearInterval(state.darkMagicTimer);
              state.darkMagicTimer = null;
              return;
            }
            changeSanity(-2);
            setStatus('<strong>⛧ SUSSURROS DAS RUNAS (-2% Sanidade):</strong> "Carimbe HUMANO... abra a escotilha..." QUEIME O FEITIÇO!', 'match-found');
          }, 6500);
        }

        const burnBtn = noteEl.querySelector('.btn-burn-curse');
        if (burnBtn) {
          burnBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (state.darkMagicTimer) {
              clearInterval(state.darkMagicTimer);
              state.darkMagicTimer = null;
            }
            window.RetroAudio.playMatchOk();
            noteEl.remove();
            changeSanity(4);
            setStatus('<strong>🔥 FEITIÇO QUEIMADO!</strong> A manipulação mental cessou (+4% Sanidade).', 'no-match');
          });
        }
      } else if (cat === 'indecent') {
        const tearBtn = noteEl.querySelector('.btn-tear-note');
        if (tearBtn) {
          tearBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            window.RetroAudio.playPaperPick();
            noteEl.remove();
            changeSanity(2);
            setStatus('<strong>✂️ PROPOSTA RASGADA:</strong> Você ignorou a sedução e manteve o foco (+2% Sanidade).', 'no-match');
          });
        }
      }

      makeDraggable(noteEl);
    }

    // 4B. LAUDO MÉDICO OFICIAL (FALSO POSITIVO HUMANO OU LAUDO FALSIFICADO NA FASE 2+!)
    if (citizen.medicalDoc) {
      const medEl = document.createElement('div');
      medEl.className = 'doc-card doc-medical';
      medEl.dataset.docType = 'medical';
      medEl.style.left = `${wideDesk ? 340 : 190}px`;
      medEl.style.top = `${Math.min(deskH - 180, 290)}px`;
      medEl.style.zIndex = ++state.zCounter;
      const uvTagHtml = citizen.medicalDoc.valid
        ? '<div class="medical-uv-tag ok">UV: SELO MÉDICO AUTÊNTICO</div>'
        : '<div class="medical-uv-tag fake">UV: LAUDO FALSIFICADO!</div>';
      medEl.innerHTML = `
        <div class="doc-header">
          <span>📋 LAUDO MÉDICO OFICIAL</span>
          <span>${citizen.medicalDoc.code}</span>
        </div>
        <div class="doc-body" style="padding:8px 10px;font-size:15px;">
          <div class="doc-field inspectable" data-inspect-type="medical_name" data-inspect-label="Nome no Laudo"><strong>PACIENTE:</strong> ${citizen.medicalDoc.name}</div>
          <div><strong>CONDIÇÃO:</strong> ${citizen.medicalDoc.condition}</div>
          <div style="margin-top:5px;border-top:1px dashed #355442;padding-top:4px;font-size:14px;">${citizen.medicalDoc.note}</div>
          <div class="doc-field inspectable" data-inspect-type="medical_seal" data-inspect-label="Selo do Laudo" style="margin-top:5px;font-weight:bold;color:#1b5e2e;">★ SELO MÉDICO — VERIFICAR NA UV</div>
          ${uvTagHtml}
        </div>
      `;
      els.deskDocuments.appendChild(medEl);
      bindInspectables(medEl);
      makeDraggable(medEl);
    }

    // 5. ENVELOPE DE SUBORNO
    if (citizen.bribe) {
      const bribeEl = document.createElement('div');
      bribeEl.className = 'doc-card doc-bribe';
      bribeEl.id = 'active-bribe-doc';
      bribeEl.dataset.docType = 'bribe';
      bribeEl.style.left = `${wideDesk ? 130 : 120}px`;
      bribeEl.style.top = `${Math.min(deskH - 175, 385)}px`;
      bribeEl.style.zIndex = ++state.zCounter;

      bribeEl.innerHTML = `
        <div class="doc-header">
          <span>💵 ENVELOPE "CAFÉ"</span>
          <span>SUBORNO</span>
        </div>
        <div class="bribe-body">
          <div style="font-size:16px;">Proposta silenciosa na mesa:</div>
          <div class="bribe-amount">+ R$ ${citizen.bribe.amount}</div>
          <div class="bribe-actions">
            <button type="button" class="btn-bribe-accept">EMBOLSO</button>
            <button type="button" class="btn-bribe-reject">RECUSAR (+R$5)</button>
          </div>
        </div>
      `;
      els.deskDocuments.appendChild(bribeEl);
      bribeEl.querySelector('.btn-bribe-accept').addEventListener('click', (e) => {
        e.stopPropagation();
        handleBribe(true, bribeEl);
      });
      bribeEl.querySelector('.btn-bribe-reject').addEventListener('click', (e) => {
        e.stopPropagation();
        handleBribe(false, bribeEl);
      });
      makeDraggable(bribeEl);
    }

    // 6. BILHETE DE EXTORSÃO VIOLENTA
    if (citizen.isExtortionist) {
      const extEl = document.createElement('div');
      extEl.className = 'doc-card doc-extortion';
      extEl.dataset.docType = 'extortion';
      extEl.style.left = `${wideDesk ? 140 : 122}px`;
      extEl.style.top = `${Math.min(deskH - 165, 385)}px`;
      extEl.style.zIndex = ++state.zCounter;

      extEl.innerHTML = `
        <div class="doc-header">
          <span>☠️ AMEAÇA DO SUBMUNDO</span>
          <span>PERIGO</span>
        </div>
        <div class="extortion-body">
          <strong>"CARIMBA HUMANO AGORA."</strong><br />
          Se negar sem chamar a <strong>🚨 GUARDA</strong> (ou sem Vidro Blindado), o guichê será atacado!
        </div>
      `;
      els.deskDocuments.appendChild(extEl);
      makeDraggable(extEl);
    }

    bindInspectables(els.deskDocuments);
  }

  // --- SUBORNO (INCLUINDO ARMADILHA DO AUDITOR DISFARÇADO!) ---
  function handleBribe(accept, bribeEl) {
    const citizen = state.currentCitizen;
    if (!citizen || !citizen.bribe || citizen.bribe.status !== 'pending') return;

    if (accept) {
      if (citizen.bribe.isAuditorTrap) {
        // ARMADILHA! ERA AUDITOR DO MINISTÉRIO!
        citizen.bribe.status = 'trapped';
        state.citationsToday++;
        state.finesToday += 40;
        window.RetroAudio.playSiren();
        citizen.faceAppearance.expression = 'smug';
        window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
    if (els.citizenFlashlightCanvas && window.PortraitRenderer.drawFlashlightLayer) {
      window.PortraitRenderer.drawFlashlightLayer(els.citizenFlashlightCanvas, citizen.flashlightFinding);
    }
        printCitation('FLAGRANTE DE CORRUPÇÃO! O cidadão era AUDITOR DISFARÇADO do Ministério! Propina confiscada + Multa -R$ 40.', 40);
        showDialogue('AUDITOR DO MINISTÉRIO', 'TE PEGUEI! *mostra distintivo* Teste de integridade reprovado! Multa de R$ 40! (E meus docs são válidos, carimba logo!)', 140, { menacing: true });
        setStatus('<strong>ARMADILHA! AUDITOR DISFARÇADO!</strong> Você levou multa de <strong>-R$ 40</strong> por aceitar propina!', 'match-found');
      } else {
        citizen.bribe.status = 'accepted';
        state.money += citizen.bribe.amount;
        state.bribesToday++;
        state.totalBribesAccepted++;
        window.RetroAudio.playCash();
        citizen.faceAppearance.expression = 'smug';
        window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
    if (els.citizenFlashlightCanvas && window.PortraitRenderer.drawFlashlightLayer) {
      window.PortraitRenderer.drawFlashlightLayer(els.citizenFlashlightCanvas, citizen.flashlightFinding);
    }
        showDialogue('CIDADÃO (SORRISO MALICIOSO)', 'Sábia escolha, oficial... agora passa esse carimbo verde aí.', citizen.voicePitch);
        setStatus(`Você embolsou <strong>+R$ ${citizen.bribe.amount}</strong> de suborno! (Atenção: aprovar fraude ainda gera advertência do Ministério!)`);
      }
    } else {
      citizen.bribe.status = 'rejected';
      const bonus = citizen.bribe.isAuditorTrap ? 10 : 5;
      state.bonusToday += bonus;
      window.RetroAudio.playMatchOk();
      if (citizen.bribe.isAuditorTrap) {
        showDialogue('AUDITOR DO MINISTÉRIO', 'Excelente, oficial! Era um teste de corrupção do Ministério. Bônus de integridade +R$ 10! Agora prossiga com meu cadastro.', 150);
        setStatus('<strong>PASSOU NA AUDITORIA SECRETA!</strong> Suborno falso recusado (<strong>+R$ 10</strong>).', 'no-match');
      } else {
        citizen.faceAppearance.expression = 'angry';
        window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
    if (els.citizenFlashlightCanvas && window.PortraitRenderer.drawFlashlightLayer) {
      window.PortraitRenderer.drawFlashlightLayer(els.citizenFlashlightCanvas, citizen.flashlightFinding);
    }
        showDialogue('CIDADÃO', 'Tsc! Bancando o santinho por um salário de fome...', citizen.voicePitch);
        setStatus('Suborno recusado e confiscado! O Ministério agradece (<strong>+R$ 5</strong> de bônus).', 'no-match');
      }
    }

    bribeEl.remove();
    updateHUD();
  }

  // --- FERRAMENTAS DE VERIFICAÇÃO ---
  function openLuggageInspector() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('luggage') || !citizen.hasLuggage || !citizen.luggage) return;
    state.toolsUsedOnCitizen++;
    state.checkedLuggageOnCitizen = true;
    window.RetroAudio.playSuitcase();
    els.fpPanel.classList.add('hidden');
    if (els.phonePanel) els.phonePanel.classList.add('hidden');
    els.luggagePanel.classList.remove('hidden');
    if (els.luggagePanelTitle) els.luggagePanelTitle.textContent = '💼 MALA DO CIDADÃO';
    if (els.luggagePanelSub) els.luggagePanelSub.textContent = 'Clique em qualquer objeto suspeito ou proibido para registrar infração:';
    if (els.beltActions) els.beltActions.classList.add('hidden');
    if (els.beltFalseBottomWrap) els.beltFalseBottomWrap.classList.add('hidden');
    state.currentBeltBag = null;

    els.luggageGrid.innerHTML = '';
    citizen.luggage.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'luggage-item';
      btn.innerHTML = `
        <span class="luggage-icon">${item.icon}</span>
        <div>
          <div class="luggage-name">${item.name}</div>
          <div class="luggage-desc">${item.desc}</div>
        </div>
      `;
      btn.addEventListener('click', () => {
        if (item.isContraband) {
          btn.classList.add('flagged');
          window.RetroAudio.playDiscrepancy();
          state.detectedDiscrepancy = true;
          els.btnInterrogate.classList.remove('hidden');
          if (item.icon === '💀') awardTrinket('skull');
          setStatus(`<strong>CONTRABANDO NA MALA:</strong> ${item.name}! Você pode INTERROGAR, INDEFERIR ou chamar a <strong>🚨 GUARDA</strong>!`, 'match-found');
        } else {
          window.RetroAudio.playClick();
          if (item.icon === '🦆') awardTrinket('duck');
          else if (item.icon === '🕯️') awardTrinket('candle');
          else setStatus(`<strong>${item.name}:</strong> Estranho, mas não é proibido por lei.`);
        }
      });
      els.luggageGrid.appendChild(btn);
    });
  }

  // --- ESTEIRA DE BAGAGENS AVULSAS (SEMANA 3+ COM COTA CRESCENTE) ---
  function openBaggageBelt() {
    if (state.dayEnded || !state.dayConfig || !(state.dayConfig.baggageQuota > 0)) return;
    window.RetroAudio.playSuitcase();
    els.fpPanel.classList.add('hidden');
    if (els.phonePanel) els.phonePanel.classList.add('hidden');

    if (!state.currentBeltBag) {
      const week = (state.dayConfig && state.dayConfig.week) || 1;
      const hasContraband = Math.random() < 0.5;
      const hiddenInFalseBottom = week >= 17 && hasContraband && Math.random() < 0.55;
      const normals = [...window.GameData.NORMAL_LUGGAGE_ITEMS]
        .sort(() => Math.random() - 0.5)
        .slice(0, hasContraband && !hiddenInFalseBottom ? 3 : 4)
        .map(item => ({ ...item, isContraband: false }));
      let falseBottomItem = null;
      if (hasContraband) {
        const illegal = {
          ...window.GameData.CONTRABAND_LUGGAGE_ITEMS[
            Math.floor(Math.random() * window.GameData.CONTRABAND_LUGGAGE_ITEMS.length)
          ],
          isContraband: true
        };
        if (hiddenInFalseBottom) falseBottomItem = illegal;
        else normals.push(illegal);
      }
      state.currentBeltBag = {
        tag: `BAG-${Math.floor(1000 + Math.random() * 9000)}`,
        hasContraband,
        hasFalseBottomCheck: week >= 17,
        falseBottomChecked: false,
        falseBottomItem,
        items: normals.sort(() => Math.random() - 0.5)
      };
    }

    const bag = state.currentBeltBag;
    els.luggagePanel.classList.remove('hidden');
    if (els.luggagePanelTitle) {
      els.luggagePanelTitle.textContent = `🚚 ESTEIRA ${bag.tag} (${state.baggageDoneToday}/${state.dayConfig.baggageQuota})`;
    }
    if (els.luggagePanelSub) {
      els.luggagePanelSub.textContent = 'Verifique se há contrabando e escolha LIBERAR MALA ou CONFISCAR (+R$ 8 por acerto):';
    }
    if (els.beltFalseBottomWrap) {
      els.beltFalseBottomWrap.classList.toggle('hidden', !(bag.hasFalseBottomCheck && !bag.falseBottomChecked));
    }
    if (els.beltActions) els.beltActions.classList.remove('hidden');

    els.luggageGrid.innerHTML = '';
    bag.items.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'luggage-item';
      btn.innerHTML = `
        <span class="luggage-icon">${item.icon}</span>
        <div>
          <div class="luggage-name">${item.name}</div>
          <div class="luggage-desc">${item.desc}</div>
        </div>
      `;
      btn.addEventListener('click', () => {
        if (item.isContraband) {
          btn.classList.add('flagged');
          window.RetroAudio.playDiscrepancy();
          if (item.icon === '💀') awardTrinket('skull');
          setStatus(`<strong>🚚 CONTRABANDO NA ESTEIRA:</strong> ${item.name}! Clique em <strong>🚨 CONFISCAR</strong>!`, 'match-found');
        } else {
          window.RetroAudio.playClick();
          if (item.icon === '🦆') awardTrinket('duck');
          else if (item.icon === '🕯️') awardTrinket('candle');
          else setStatus(`<strong>${item.name}:</strong> Item bizarro, mas legalizado.`);
        }
      });
      els.luggageGrid.appendChild(btn);
    });
  }

  function resolveBeltBag(confiscated) {
    const bag = state.currentBeltBag;
    if (!bag || state.dayEnded) return;

    const correct = (confiscated && bag.hasContraband) || (!confiscated && !bag.hasContraband);
    state.baggageDoneToday++;
    state.currentBeltBag = null;
    els.luggagePanel.classList.add('hidden');
    if (els.beltActions) els.beltActions.classList.add('hidden');

    if (correct) {
      state.bonusToday += 8;
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>🚚 MALA ${bag.tag} TRIADA CORRETAMENTE!</strong> (+R$ 8 · Cota: ${state.baggageDoneToday}/${state.dayConfig.baggageQuota})`, 'no-match');
    } else {
      state.citationsToday++;
      const fine = 10;
      state.finesToday += fine;
      printCitation(
        confiscated
          ? `ESTEIRA (${bag.tag}): Você confiscou uma mala limpa sem contrabando! Multa: -R$ ${fine}.`
          : `ESTEIRA (${bag.tag}): Você liberou contrabando na esteira de bagagens! Multa: -R$ ${fine}.`,
        fine
      );
      setStatus('<strong>🚚 ERRO NA ESTEIRA DE BAGAGENS!</strong> Multa de -R$ 10 aplicada.', 'match-found');
    }

    updateGadgetButtons();
    updateHUD();
  }

  function openXRayScanner() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('xray')) return;
    if (tryRecalibrateGadget('xray')) return;
    if (!consumePower(25)) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playXRay();
    els.xrayOverlay.classList.remove('hidden');
    window.PortraitRenderer.drawXRay(els.xrayCanvas, citizen.xrayFinding);

    els.xrayReadout.textContent = citizen.xrayFinding.label;
    els.xrayReadout.classList.toggle('danger', Boolean(citizen.xrayFinding.illegal));

    if (citizen.xrayFinding.illegal) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>RAIO-X:</strong> ${citizen.xrayFinding.label} Aperte <strong>🚨 GUARDA</strong> ou prepare o <strong>🔫 REVÓLVER [G]</strong>!`, 'match-found');
      if (citizen.willShoot && hasUpgrade('gun_drawer') && !state.duelActive) {
        setTimeout(() => {
          if (state.currentCitizen === citizen && !state.duelActive) {
            els.xrayOverlay.classList.add('hidden');
            startDuel();
          }
        }, 1200);
      }
    } else {
      setStatus(`<strong>RAIO-X:</strong> ${citizen.xrayFinding.label}`, 'no-match');
    }
  }

  function setFlashlightMode(active) {
    state.flashlightMode = Boolean(active) && Boolean(state.currentCitizen) && !state.dayEnded;
    document.body.classList.toggle('flashlight-mode', state.flashlightMode);
    if (els.boothFlashlightOverlay) els.boothFlashlightOverlay.classList.toggle('hidden', !state.flashlightMode);
    if (els.citizenFlashlightCanvas) els.citizenFlashlightCanvas.classList.toggle('hidden', !state.flashlightMode);
    if (els.btnGadgetFlashlight) els.btnGadgetFlashlight.classList.toggle('active', state.flashlightMode);
  }

  function toggleFlashlight() {
    if (!state.currentCitizen || state.dayEnded) return;
    if (!state.flashlightMode && state.gunArmed) setGunArmed(false);
    if (!state.flashlightMode) {
      state.toolsUsedOnCitizen++;
    }
    window.RetroAudio.playUVSwitch();
    setFlashlightMode(!state.flashlightMode);
    if (state.flashlightMode) {
      setStatus('<strong>🔦 LANTERNA LIGADA:</strong> Passe o feixe sobre o rosto, pescoço e gola do sujeito para revelar doenças, tentáculos ou marcas ocultas!');
    } else {
      setStatus('Lanterna desligada. Continue a triagem ou carimbe a ficha.');
    }
  }

  function updateFlashlightBeam(clientX, clientY) {
    if (!state.flashlightMode || !state.currentCitizen) return;
    const boothRect = els.boothWindow.getBoundingClientRect();
    const bx = clientX - boothRect.left;
    const by = clientY - boothRect.top;
    if (els.boothFlashlightOverlay) {
      els.boothFlashlightOverlay.style.setProperty('--bx', `${bx}px`);
      els.boothFlashlightOverlay.style.setProperty('--by', `${by}px`);
    }

    if (els.citizenFlashlightCanvas && els.citizenStage) {
      const stageRect = els.citizenStage.getBoundingClientRect();
      const fx = clientX - stageRect.left;
      const fy = clientY - stageRect.top;
      els.citizenFlashlightCanvas.style.setProperty('--fx', `${fx}px`);
      els.citizenFlashlightCanvas.style.setProperty('--fy', `${fy}px`);

      // Converte posição do cursor para coordenadas do canvas 80x80 e verifica o hotspot
      if (stageRect.width > 0 && stageRect.height > 0 && !state.currentCitizen.flashlightSpotted) {
        const cx = (fx / stageRect.width) * 80;
        const cy = (fy / stageRect.height) * 80;
        const finding = state.currentCitizen.flashlightFinding;
        if (finding && finding.hotspot) {
          const dist = Math.hypot(cx - finding.hotspot.x, cy - finding.hotspot.y);
          if (finding.illegal && dist <= 18) {
            state.currentCitizen.flashlightSpotted = true;
            state.detectedDiscrepancy = true;
            window.RetroAudio.playDiscrepancy();
            els.btnInterrogate.classList.remove('hidden');
            setStatus(`<strong>🔦 LANTERNA REVELOU:</strong> ${finding.label} Marque <strong>ANOMALIA</strong> ou acione <strong>🚨 CONTER</strong>!`, 'match-found');
          } else if (!finding.illegal && cx >= 22 && cx <= 58 && cy >= 24 && cy <= 64) {
            state.currentCitizen.flashlightSpotted = true;
            window.RetroAudio.playMatchOk();
            setStatus(`<strong>🔦 LANTERNA:</strong> ${finding.label}`, 'no-match');
          }
        }
      }
    }
  }

  // --- PAINEL UNIFICADO DAS 10 NOVAS INSPEÇÕES AVANÇADAS ---
  function openAdvInspection(toolId) {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade(toolId)) return;
    if (tryRecalibrateGadget(toolId)) return;
    if ((toolId === 'thermal_cam' || toolId === 'geiger' || toolId === 'emf') && !consumePower(10)) return;
    state.toolsUsedOnCitizen++;

    // Testes que acontecem direto pelo interfone + áudio (sem modal de canvas)
    if (toolId === 'music_box') {
      const f = citizen.musicBoxFinding || { illegal: false, reply: '"Conheço essa música..."', label: 'REAÇÃO CULTURAL HUMANA.' };
      window.RetroAudio.playMusicBox(f.illegal);
      showDialogue(f.illegal ? 'ENTIDADE (TRANSE)' : 'SUJEITO', f.reply, f.illegal ? 74 : citizen.voicePitch, { menacing: f.illegal });
      if (f.illegal) {
        state.detectedDiscrepancy = true;
        els.btnInterrogate.classList.remove('hidden');
        setStatus(`<strong>🎵 CAIXA DE MÚSICA:</strong> ${f.label} Marque <strong>ANOMALIA</strong>!`, 'match-found');
      } else {
        setStatus(`<strong>🎵 CAIXA DE MÚSICA:</strong> ${f.label}`, 'no-match');
      }
      return;
    }

    if (toolId === 'time_test') {
      const f = citizen.timeTestFinding || { illegal: false, reply: '"Estamos em 1984."', label: 'ORIENTAÇÃO TEMPORAL OK.' };
      window.RetroAudio.playClick();
      showDialogue(f.illegal ? 'ENTIDADE (FORA DO TEMPO)' : 'SUJEITO', f.reply, citizen.voicePitch, { menacing: f.illegal });
      if (f.illegal) {
        window.RetroAudio.playDiscrepancy();
        state.detectedDiscrepancy = true;
        els.btnInterrogate.classList.remove('hidden');
        setStatus(`<strong>🕰️ PERCEPÇÃO TEMPORAL:</strong> ${f.label} Marque <strong>ANOMALIA</strong>!`, 'match-found');
      } else {
        window.RetroAudio.playMatchOk();
        setStatus(`<strong>🕰️ PERCEPÇÃO TEMPORAL:</strong> ${f.label}`, 'no-match');
      }
      return;
    }

    closeAllGadgetPanels();
    if (els.advToolPanel) els.advToolPanel.classList.remove('hidden');

    let title = '🔬 INSPEÇÃO';
    let finding = { illegal: false, label: 'NORMAL' };

    if (toolId === 'dental') {
      title = '🦷 INSPEÇÃO DENTÁRIA / BUCAL';
      finding = citizen.dentalFinding || { type: 'normal', illegal: false, label: 'ARCADA HUMANA NORMAL.' };
      window.RetroAudio.playClick();
      window.PortraitRenderer.drawDental(els.advToolCanvas, finding);
    } else if (toolId === 'thermal_cam') {
      title = '📷 CÂMERA TÉRMICA INFRAVERMELHA';
      finding = citizen.thermalFinding || { type: 'normal', illegal: false, label: 'CALOR HUMANO NORMAL.' };
      window.RetroAudio.playXRay();
      window.PortraitRenderer.drawThermalCam(els.advToolCanvas, finding);
    } else if (toolId === 'geiger') {
      title = '☢️ CONTADOR GEIGER (RADIAÇÃO)';
      finding = citizen.geigerFinding || { illegal: false, value: '0.15 µSv', label: 'RADIAÇÃO NORMAL.' };
      window.RetroAudio.playGeiger(finding.illegal);
      window.PortraitRenderer.drawMeter(els.advToolCanvas, finding.illegal, '#8ce84a');
      finding = { ...finding, label: `[${finding.value}] ${finding.label}` };
    } else if (toolId === 'emf') {
      title = '🧲 DETECTOR ELETROMAGNÉTICO (EMF)';
      finding = citizen.emfFinding || { illegal: false, label: 'CAMPO ESTÁVEL.' };
      window.RetroAudio.playEMF(finding.illegal);
      window.PortraitRenderer.drawMeter(els.advToolCanvas, finding.illegal, '#4ac8f5');
    } else if (toolId === 'eye_track') {
      title = '👁️ RASTREAMENTO OCULAR';
      finding = citizen.eyeTrackFinding || { illegal: false, label: 'RASTREAMENTO NORMAL.' };
      window.RetroAudio.playClick();
      window.PortraitRenderer.drawEyeTrack(els.advToolCanvas, finding);
    } else if (toolId === 'water_tray') {
      title = '💧 TESTE DE ÁGUA NA BANDEJA';
      finding = citizen.waterFinding || { type: 'normal', illegal: false, label: 'ÁGUA LIMPA.' };
      window.RetroAudio.playWaterSplash();
      window.PortraitRenderer.drawWaterTray(els.advToolCanvas, finding);
    } else if (toolId === 'lighter') {
      title = '🔥 ISQUEIRO — SOMBRA PROJETADA';
      finding = citizen.lighterFinding || { illegal: false, label: 'SOMBRA ALINHADA.' };
      window.RetroAudio.playUVSwitch();
      window.PortraitRenderer.drawLighterShadow(els.advToolCanvas, finding);
    }

    if (els.advToolTitle) els.advToolTitle.textContent = title;
    if (els.advToolVerdict) {
      els.advToolVerdict.textContent = finding.label;
      els.advToolVerdict.className = 'fp-verdict ' + (finding.illegal ? 'bad' : 'ok');
    }
    if (finding.illegal) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>${title}:</strong> ${finding.label} Marque <strong>ANOMALIA</strong> ou <strong>🚨 CONTER</strong>!`, 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>${title}:</strong> ${finding.label}`, 'no-match');
    }
  }

  function triggerBreathTest() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('breath')) return;
    if (tryRecalibrateGadget('breath')) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playBreath();

    const finding = citizen.breathFinding || { type: 'fog', illegal: false, label: 'VAPOR QUENTE NORMAL.' };
    if (els.boothBreathOverlay) {
      els.boothBreathOverlay.classList.remove('hidden', 'breath-fog', 'breath-ichor');
      if (finding.type === 'fog') els.boothBreathOverlay.classList.add('breath-fog');
      else if (finding.type === 'ichor') els.boothBreathOverlay.classList.add('breath-ichor');
      else els.boothBreathOverlay.classList.add('hidden');
      setTimeout(() => {
        if (els.boothBreathOverlay) els.boothBreathOverlay.classList.add('hidden');
      }, 2400);
    }

    if (finding.illegal) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>💨 RESPIRAÇÃO:</strong> ${finding.label} Marque <strong>ANOMALIA</strong> ou <strong>🚨 CONTER</strong>!`, 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>💨 RESPIRAÇÃO:</strong> ${finding.label}`, 'no-match');
    }
  }

  function triggerSaltSpray() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('salt')) return;
    if (tryRecalibrateGadget('salt')) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playSpray();

    if (citizen.saltReacts) {
      window.RetroAudio.playEntityScreech();
      els.boothWindow.classList.add('ultrasound-shake');
      setTimeout(() => els.boothWindow.classList.remove('ultrasound-shake'), 480);
      citizen.faceAppearance.expression = 'uncanny';
      window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      showDialogue('ENTIDADE (QUEIMANDO!)', '*CHIADO NA PELE* ...SAL E PRATA?! VOCÊ VAI SE ARREPENDER DISSO!', 76, { menacing: true });
      setStatus('<strong>🧂 SAL &amp; PRATA:</strong> A PELE CHIOU E QUEIMOU COM O SPRAY! Entidade confirmada — marque <strong>ANOMALIA</strong> ou <strong>🚨 CONTER</strong>!', 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      showDialogue('SUJEITO (TOSSINDO)', '*cof cof!* Ei, isso entrou no meu olho! É água com sal?!', citizen.voicePitch);
      setStatus('<strong>🧂 SAL &amp; PRATA:</strong> Nenhuma queimadura ou reação sobrenatural — pele humana.', 'no-match');
    }
  }

  function openVoiceSpectrogram() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('voice_spec')) return;
    if (tryRecalibrateGadget('voice_spec')) return;
    if (!consumePower(10)) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playVoiceScan();
    closeAllGadgetPanels();
    if (els.voicePanel) els.voicePanel.classList.remove('hidden');

    const finding = citizen.voiceFinding || { illegal: false, label: 'ESPECTRO VOCAL HUMANO NORMAL.' };
    window.PortraitRenderer.drawVoiceSpectrogram(els.voiceCanvas, finding);
    if (els.voiceVerdict) {
      els.voiceVerdict.textContent = finding.label;
      els.voiceVerdict.className = 'fp-verdict ' + (finding.illegal ? 'bad' : 'ok');
    }
    if (finding.illegal) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>🎙️ ESPECTROGRAMA:</strong> ${finding.label} Marque <strong>ANOMALIA</strong>!`, 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>🎙️ ESPECTROGRAMA:</strong> ${finding.label}`, 'no-match');
    }
  }

  function openRorschachTest() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('rorschach')) return;
    if (tryRecalibrateGadget('rorschach')) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playPaperPick();
    closeAllGadgetPanels();
    if (els.rorschachPanel) els.rorschachPanel.classList.remove('hidden');

    const finding = citizen.rorschachFinding || { seed: 0, illegal: false, reply: '"Uma borboleta..."', label: 'RESPOSTA EMPÁTICA HUMANA.' };
    window.PortraitRenderer.drawRorschach(els.rorschachCanvas, finding.seed);
    showDialogue(finding.illegal ? 'SUJEITO (FRIO)' : 'SUJEITO', finding.reply, citizen.voicePitch, { menacing: finding.illegal });
    if (els.rorschachVerdict) {
      els.rorschachVerdict.textContent = `${finding.reply} — ${finding.label}`;
      els.rorschachVerdict.className = 'fp-verdict ' + (finding.illegal ? 'bad' : 'ok');
    }
    if (finding.illegal) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>🖼️ RORSCHACH:</strong> ${finding.label} Marque <strong>ANOMALIA</strong>!`, 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>🖼️ RORSCHACH:</strong> ${finding.label}`, 'no-match');
    }
  }

  function openHandsInspector() {
    const citizen = state.currentCitizen;
    if (!citizen || state.dayEnded) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playClick();
    if (els.mirrorPanel) els.mirrorPanel.classList.add('hidden');
    if (els.bloodPanel) els.bloodPanel.classList.add('hidden');
    if (els.pulsePanel) els.pulsePanel.classList.add('hidden');
    els.luggagePanel.classList.add('hidden');
    els.fpPanel.classList.add('hidden');
    if (els.handsPanel) els.handsPanel.classList.remove('hidden');

    const finding = citizen.handsFinding || { type: 'normal', illegal: false, label: '5 dedos normais — mãos humanas.' };
    window.PortraitRenderer.drawHands(els.handsCanvas, finding, citizen.faceAppearance.skin);
    if (els.handsVerdict) {
      els.handsVerdict.textContent = finding.label;
      els.handsVerdict.className = 'fp-verdict ' + (finding.illegal ? 'bad' : 'ok');
    }
    if (finding.illegal) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>🖐️ MÃOS:</strong> ${finding.label} Marque <strong>ANOMALIA</strong> ou <strong>🚨 CONTER</strong>!`, 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>🖐️ MÃOS:</strong> ${finding.label}`, 'no-match');
    }
  }

  function openPulseMonitor() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('pulse')) return;
    if (tryRecalibrateGadget('pulse')) return;
    if (!consumePower(10)) return;
    state.toolsUsedOnCitizen++;
    if (els.mirrorPanel) els.mirrorPanel.classList.add('hidden');
    if (els.bloodPanel) els.bloodPanel.classList.add('hidden');
    if (els.handsPanel) els.handsPanel.classList.add('hidden');
    els.luggagePanel.classList.add('hidden');
    els.fpPanel.classList.add('hidden');
    if (els.pulsePanel) els.pulsePanel.classList.remove('hidden');

    const finding = citizen.pulseFinding || { type: 'normal', bpm: 78, illegal: false, label: 'PULSO HUMANO NORMAL: 78 BPM.' };
    window.RetroAudio.playHeartbeat(finding.type);
    window.PortraitRenderer.drawPulseMonitor(els.pulseCanvas, finding);
    if (els.pulseVerdict) {
      els.pulseVerdict.textContent = finding.label;
      els.pulseVerdict.className = 'fp-verdict ' + (finding.illegal ? 'bad' : 'ok');
    }
    if (finding.illegal) {
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>🩺 PULSO:</strong> ${finding.label} Marque <strong>ANOMALIA</strong> ou <strong>🚨 CONTER</strong>!`, 'match-found');
    } else {
      setStatus(`<strong>🩺 PULSO:</strong> ${finding.label}`, 'no-match');
    }
  }

  function triggerCameraFlash() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('flash')) return;
    if (tryRecalibrateGadget('flash')) return;
    if (!consumePower(10)) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playCameraFlash();

    if (els.boothFlashOverlay) {
      els.boothFlashOverlay.classList.remove('hidden');
      setTimeout(() => els.boothFlashOverlay.classList.add('hidden'), 360);
    }

    const prevExpr = citizen.faceAppearance.expression;
    if (citizen.flashNoBlink) {
      citizen.faceAppearance.expression = 'uncanny';
      window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      showDialogue('ENTIDADE (SEM PISCAR)', '...Por que você disparou essa luz? Eu não preciso piscar.', Math.max(72, citizen.voicePitch - 20), { menacing: true });
      setStatus('<strong>📸 TESTE DE FLASH:</strong> O sujeito <strong>NÃO PISCOU</strong> diante da luz intensa! Marque <strong>ANOMALIA</strong>!', 'match-found');
    } else {
      citizen.faceAppearance.expression = 'blinking';
      window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
      setTimeout(() => {
        if (state.currentCitizen === citizen) {
          citizen.faceAppearance.expression = prevExpr;
          window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
        }
      }, 450);
      window.RetroAudio.playMatchOk();
      showDialogue('SUJEITO (PISCANDO)', 'Agh! Que luz forte! Quase me cegou!', citizen.voicePitch);
      setStatus('<strong>📸 TESTE DE FLASH:</strong> Reflexo de piscada humano normal!', 'no-match');
    }
  }

  function triggerUltrasound() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('ultrasound')) return;
    if (tryRecalibrateGadget('ultrasound')) return;
    if (!consumePower(15)) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playUltrasound();

    if (citizen.ultrasoundReacts) {
      window.RetroAudio.playEntityScreech();
      els.boothWindow.classList.add('ultrasound-shake');
      setTimeout(() => els.boothWindow.classList.remove('ultrasound-shake'), 480);
      citizen.faceAppearance.expression = 'uncanny';
      window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      showDialogue('ENTIDADE (ESPASMO!)', '*GUINCHO DISTORCIDO* ...DESLIGUE ESSA FREQUÊNCIA AGORA!', 72, { menacing: true });
      setStatus('<strong>🔊 ULTRASSOM:</strong> REAÇÃO VIOLENTA NÃO-HUMANA à alta frequência! Marque <strong>ANOMALIA</strong> ou <strong>🚨 CONTER</strong>!', 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      setStatus('<strong>🔊 ULTRASSOM:</strong> Nenhuma reação anômala à alta frequência — audição humana normal.', 'no-match');
    }
  }

  function openMirrorScanner() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('mirror')) return;
    if (tryRecalibrateGadget('mirror')) return;
    if (!consumePower(15)) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playClick();
    if (els.bloodPanel) els.bloodPanel.classList.add('hidden');
    els.luggagePanel.classList.add('hidden');
    els.fpPanel.classList.add('hidden');
    if (els.mirrorPanel) els.mirrorPanel.classList.remove('hidden');

    const finding = citizen.mirrorFinding || { type: 'normal', illegal: false, label: 'REFLEXO NORMAL — Silhueta humana.' };
    window.PortraitRenderer.drawMirror(els.mirrorCanvas, finding);
    if (els.mirrorVerdict) {
      els.mirrorVerdict.textContent = finding.label;
      els.mirrorVerdict.className = 'fp-verdict ' + (finding.illegal ? 'bad' : 'ok');
    }
    if (finding.illegal) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>🪞 ESPELHO:</strong> ${finding.label} Marque <strong>ANOMALIA</strong> ou acione <strong>🚨 CONTER</strong>!`, 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>🪞 ESPELHO:</strong> ${finding.label}`, 'no-match');
    }
  }

  function openBloodTestPanel() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('blood_test')) return;
    if (tryRecalibrateGadget('blood_test')) return;
    if (!consumePower(15)) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playScale();
    if (els.mirrorPanel) els.mirrorPanel.classList.add('hidden');
    els.luggagePanel.classList.add('hidden');
    els.fpPanel.classList.add('hidden');
    if (els.bloodPanel) els.bloodPanel.classList.remove('hidden');

    const finding = citizen.bloodTestFinding || { type: 'normal', illegal: false, label: 'SANGUE HUMANO VERMELHO — Sem reação anômala.' };
    window.PortraitRenderer.drawBloodTest(els.bloodCanvas, finding);
    if (els.bloodVerdict) {
      els.bloodVerdict.textContent = finding.label;
      els.bloodVerdict.className = 'fp-verdict ' + (finding.illegal ? 'bad' : 'ok');
    }
    if (finding.illegal) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>🩸 TESTE SANGUE/FERRO:</strong> ${finding.label} Marque <strong>ANOMALIA</strong> ou <strong>🚨 CONTER</strong>!`, 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>🩸 TESTE SANGUE/FERRO:</strong> ${finding.label}`, 'no-match');
    }
  }

  function setUVMode(active) {
    state.uvMode = active;
    document.body.classList.toggle('uv-mode', active);
    els.uvLampOverlay.classList.toggle('hidden', !active);
    els.btnGadgetUv.classList.toggle('active', active);
  }

  function toggleUVLamp() {
    if (!hasUpgrade('uv')) return;
    if (tryRecalibrateGadget('uv')) return;
    if (!state.uvMode && !consumePower(15)) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playUVSwitch();
    setUVMode(!state.uvMode);
    if (state.uvMode) {
      setStatus('<strong>🔦 LUZ UV LIGADA:</strong> Observe marcas d’água ocultas no RG e tinta invisível nos bilhetes!');
    }
  }

  function useFloorScale() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('scale')) return;
    if (tryRecalibrateGadget('scale')) return;
    window.RetroAudio.playScale();
    els.scaleReadout.classList.remove('hidden');
    els.scaleKgValue.textContent = `${citizen.actualWeight} kg`;

    const diff = Math.abs(citizen.actualWeight - citizen.rg.weight);
    if (diff > 5) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>⚖️ BALANÇA:</strong> ${citizen.actualWeight} kg (RG declara ${citizen.rg.weight} kg — DIVERGÊNCIA DE ${diff} kg!)`, 'match-found');
    } else {
      setStatus(`<strong>⚖️ BALANÇA:</strong> ${citizen.actualWeight} kg — compatível com o RG (${citizen.rg.weight} kg).`, 'no-match');
    }
  }

  function openFingerprintScanner() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('fingerprint')) return;
    if (!consumePower(20)) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playClick();
    els.luggagePanel.classList.add('hidden');
    els.fpPanel.classList.remove('hidden');

    window.PortraitRenderer.drawFingerprint(els.fpRgCanvas, citizen.rg.fpSeed);
    window.PortraitRenderer.drawFingerprint(els.fpLiveCanvas, citizen.liveFpSeed);

    const match = citizen.rg.fpSeed === citizen.liveFpSeed;
    els.fpVerdict.className = 'fp-verdict ' + (match ? 'match' : 'mismatch');
    if (match) {
      window.RetroAudio.playMatchOk();
      els.fpVerdict.textContent = '✓ DIGITAIS COMPATÍVEIS';
      setStatus('<strong>🧬 DIGITAIS:</strong> Coleta ao vivo corresponde ao RG.', 'no-match');
    } else {
      window.RetroAudio.playDiscrepancy();
      els.fpVerdict.textContent = '✕ DIVERGÊNCIA BIOMÉTRICA! IMPOSTOR!';
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus('<strong>🧬 DIGITAIS DIVERGENTES!</strong> Este cidadão está usando o RG de outra pessoa!', 'match-found');
    }
  }

  async function callEmployerPhone() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('phone') || !citizen.job) return;
    window.RetroAudio.playPhoneRing();
    els.luggagePanel.classList.add('hidden');
    els.fpPanel.classList.add('hidden');
    els.phonePanel.classList.remove('hidden');

    const job = citizen.job;
    els.phoneTarget.textContent = `DISCANDO ${job.phone} — ${job.company.toUpperCase()}`;
    els.phoneTranscript.textContent = 'Trimmm... Trimmm... aguardando o chefe atender...';
    els.phoneVerdict.className = 'fp-verdict';
    els.phoneVerdict.textContent = '';

    const story = job.fakeBossAccomplice
      ? job.fallbackStory
      : await window.AIEngine.generateEmployerCall(citizen);
    if (state.currentCitizen !== citizen || state.dayEnded) return;
    state.toolsUsedOnCitizen++;

    els.phoneTranscript.textContent = `"${story}"`;
    if (job.fakeBossAccomplice) {
      window.RetroAudio.playClick();
      els.phoneVerdict.className = 'fp-verdict';
      els.phoneVerdict.style.color = '#f2c94c';
      els.phoneVerdict.textContent = '⚠ ATENÇÃO: CONFIRA SE A EMPRESA/CARGO DITO NO TELEFONE BATE COM O FORMULÁRIO!';
      setStatus('<strong>☎️ TELEFONE SUSPEITO:</strong> Leia com atenção o que o "chefe" disse — pode ser um comparsa mentindo!');
    } else if (job.employed) {
      window.RetroAudio.playMatchOk();
      els.phoneVerdict.className = 'fp-verdict match';
      els.phoneVerdict.textContent = '✓ EMPREGO CONFIRMADO PELO CHEFE';
      setStatus(`<strong>☎️ TELEFONE:</strong> Emprego na "${job.company}" confirmado!`, 'no-match');
    } else {
      window.RetroAudio.playDiscrepancy();
      els.phoneVerdict.className = 'fp-verdict mismatch';
      els.phoneVerdict.textContent = '✕ EMPREGO FALSO / DEMITIDO!';
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>☎️ FRAUDE DE EMPREGO:</strong> ${citizen.rg.name} NÃO trabalha na "${job.company}"!`, 'match-found');
    }
  }

  // --- RÁDIO DE EMERGÊNCIA AO VIVO (SEMANA 8+) & PACOTE BOMBA (SEMANA 9+) ---
  function triggerLiveRadioAlert() {
    window.RetroAudio.playSiren();
    const upcoming = state.queue.find(c => c.isValid);
    if (upcoming) {
      upcoming.isValid = false;
      upcoming.issueType = 'wanted_person';
      upcoming.issueReason = 'Procurado urgente anunciado no Boletim das 12:00';
      upcoming.guardJustified = true;
      state.liveRadioWanted = upcoming.rg.name;
      if (els.radioAlertBanner) {
        els.radioAlertBanner.textContent = `📻 BOLETIM URGENTE (12:00): NOVO PROCURADO NA FILA — "${upcoming.rg.name.toUpperCase()}"! INDEFERIR OU CHAMAR GUARDA!`;
        els.radioAlertBanner.classList.remove('hidden');
        setTimeout(() => els.radioAlertBanner.classList.add('hidden'), 11000);
      }
      renderManualContent();
      setStatus(`<strong>📻 RÁDIO URGENTE (12:00):</strong> "${upcoming.rg.name}" entrou na lista de RESTRITOS!`, 'match-found');
    }
  }

  function stopBombTimer() {
    if (state.bombTimer) {
      clearInterval(state.bombTimer);
      state.bombTimer = null;
    }
  }

  function startBombTimer(bombEl) {
    stopBombTimer();
    state.bombRemainingMs = 7000;
    window.RetroAudio.playDuelAlert();
    state.bombTimer = setInterval(() => {
      state.bombRemainingMs -= 100;
      const txt = document.getElementById('bomb-timer-text');
      if (txt) txt.textContent = `${Math.max(0, state.bombRemainingMs / 1000).toFixed(1)}s`;
      if (state.bombRemainingMs <= 0) {
        stopBombTimer();
        if (bombEl && bombEl.parentNode) bombEl.remove();
        window.RetroAudio.playGunshot();
        window.RetroAudio.playGlassSmash();
        flashMuzzle();
        state.damageToday += 40;
        els.glassCrackOverlay.classList.remove('hidden');
        addBoothScar('scorch');
        addBoothScar('scorch');
        printCitation('EXPLOSÃO NO BALCÃO! Você não desarmou o pacote suspeito a tempo! (-25% Saúde | Conserto: -R$ 40)', 40);
        setStatus('<strong>💥 BOOM!</strong> O pacote explodiu na mesa (-25% Saúde | -R$ 40)!', 'match-found');
        changeHealth(-25);
      }
    }, 100);
  }

  // --- TERMÔMETRO INFRAVERMELHO (DIA 12+ OU LOJA) ---
  function useThermometer() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('thermometer')) return;
    if (tryRecalibrateGadget('thermometer')) return;
    if (!consumePower(15)) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playScale();
    const temp = citizen.temperature || 36.5;
    if (citizen.falsePositive && citizen.falsePositive.id === 'fp_hypothermia') {
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>🌡️ HIPOTERMIA HUMANA (${temp}°C):</strong> Temperatura baixa por exposição à névoa — <strong>confira o LAUDO MÉDICO e o ESPELHO!</strong>`, 'no-match');
    } else if (temp < 34 || temp > 38.5) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      const kind = temp < 34 ? 'HIPOTERMIA CADAVÉRICA' : 'FEBRE ANÔMALA EXTREMA';
      setStatus(`<strong>🌡️ ${kind} (${temp}°C)!</strong> Incompatível com humano vivo! Marque <strong>ANOMALIA</strong> ou <strong>🚨 CONTER</strong>!`, 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>🌡️ TERMÔMETRO:</strong> ${temp}°C — temperatura humana normal (36°C–37,5°C).`, 'no-match');
    }
  }

  // --- TESTE DE EMPATIA / HUMANIDADE (NOITE 22+ / FASE 5) ---
  async function runCivicTest() {
    const citizen = state.currentCitizen;
    if (!citizen || state.day < 22 || !state.dayConfig.civicQuestion) return;
    const cq = state.dayConfig.civicQuestion;
    window.RetroAudio.playClick();
    els.btnGadgetCivic.disabled = true;

    showDialogue('OPERADOR (TESTE DE EMPATIA)', cq.question, 140);
    const reply = await window.AIEngine.generateCivicAnswer(citizen, cq);
    if (state.currentCitizen !== citizen || state.dayEnded) return;

    const isSpy = citizen.issueType === 'spy_infiltrator';
    showDialogue(isSpy ? 'ENTIDADE (RESPOSTA ANÔMALA!)' : 'SUJEITO', reply, citizen.voicePitch, { menacing: isSpy });
    els.btnGadgetCivic.disabled = false;

    if (isSpy) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>🧠 FALHA DE EMPATIA!</strong> Resposta não-humana (Esperado: ${cq.correctHint})! Acione <strong>🚨 CONTER</strong> ou marque ANOMALIA!`, 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>🧠 EMPATIA OK:</strong> Resposta compatível com ser humano (${cq.correctHint}).`, 'no-match');
    }
  }

  // --- COBRAR DOCUMENTO FALTANDO (DAR NO BOLSO!) ---
  function askMissingDoc() {
    const citizen = state.currentCitizen;
    if (!citizen) return;
    window.RetroAudio.playClick();
    els.btnAskDoc.classList.add('hidden');

    if (citizen.forgotTaxInPocket && citizen.pocketTaxDoc) {
      citizen.tax = citizen.pocketTaxDoc;
      citizen.forgotTaxInPocket = false;
      citizen.isValid = true;
      citizen.issueType = null;
      citizen.issueReason = null;

      window.RetroAudio.playPaperDrop();
      showDialogue('CIDADÃO (ALIVIADO)', 'OPA! Tava no outro bolso do casaco! Que susto, oficial — aqui está a Guia PAGA!', citizen.voicePitch);
      setStatus('<strong>DOCUMENTO ENTREGUE!</strong> O cidadão achou a Guia de Taxa (DAR) paga no bolso! Confira e carimbe.', 'no-match');

      // Adiciona a DAR na mesa dinamicamente
      const taxEl = document.createElement('div');
      taxEl.className = 'doc-card doc-tax';
      taxEl.dataset.docType = 'tax';
      taxEl.style.left = '240px';
      taxEl.style.top = '320px';
      taxEl.style.zIndex = ++state.zCounter;
      const bankHtml = week >= 13 && citizen.tax.bank
        ? `<div class="doc-field inspectable" data-inspect-type="tax_bank" data-inspect-label="Banco Emissor da DAR">
             <span class="doc-field-label">Banco Emissor</span>
             <span class="doc-field-value" style="font-size:15px;">${citizen.tax.bank}</span>
           </div>`
        : '';

      taxEl.innerHTML = `
        <div class="doc-header">
          <span>GUIA DE TAXA (DAR)</span>
          <span>${citizen.tax.code}</span>
        </div>
        <div class="tax-body">
          <div class="doc-field inspectable" data-inspect-type="tax_name" data-inspect-label="Nome na Guia de Taxa">
            <span class="doc-field-label">Contribuinte</span>
            <span class="doc-field-value">${citizen.tax.name}</span>
          </div>
          ${bankHtml}
          <div class="doc-field inspectable" data-inspect-type="tax_amount" data-inspect-label="Valor Pago na DAR">
            <span class="doc-field-label">Valor Recolhido</span>
            <span class="doc-field-value">${citizen.tax.amount}</span>
          </div>
          <div class="doc-field">
            <span class="doc-field-label">Situação Bancária</span>
            <span class="tax-status paid inspectable" data-inspect-type="tax_status" data-inspect-label="Status da Guia de Taxa">PAGO ✓</span>
          </div>
        </div>
      `;
      els.deskDocuments.appendChild(taxEl);
      makeDraggable(taxEl);
      bindInspectables(taxEl);
    } else {
      citizen.faceAppearance.expression = 'nervous';
      window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
    if (els.citizenFlashlightCanvas && window.PortraitRenderer.drawFlashlightLayer) {
      window.PortraitRenderer.drawFlashlightLayer(els.citizenFlashlightCanvas, citizen.flashlightFinding);
    }
      showDialogue('CIDADÃO (SEM GRAÇA)', citizen.excuse, citizen.voicePitch + 20);
      setStatus('O cidadão NÃO tem a Guia de Taxa obrigatória! Pode <strong>INDEFERIR</strong>.', 'match-found');
    }
  }

  // --- GAVETA DO REVÓLVER & DUELO ARMADO EM TEMPO REAL ---
  function toggleGunDrawer() {
    if (!hasUpgrade('gun_drawer')) return;
    window.RetroAudio.playDrawer();
    els.gunDrawer.classList.toggle('open');
    els.btnToggleDrawer.classList.remove('alert');
  }

  function setGunArmed(armed) {
    if (armed && !hasUpgrade('gun_drawer')) return;
    state.gunArmed = Boolean(armed);
    document.body.classList.toggle('gun-armed', state.gunArmed);
    if (state.gunArmed) setInspectMode(false);
    updateGadgetButtons();
  }

  function startDuel() {
    const citizen = state.currentCitizen;
    if (!citizen || state.duelActive || state.dayEnded) return;

    state.duelActive = true;
    state.duelRemainingMs = 5200;
    if (mobileMode) setMobileTab('booth');
    stopDistractionTimer();
    closeAllGadgetPanels();

    window.RetroAudio.playDuelAlert();
    window.RetroAudio.setCombatMusic(true);

    citizen.faceAppearance.expression = 'menacing';
    window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
    if (els.citizenFlashlightCanvas && window.PortraitRenderer.drawFlashlightLayer) {
      window.PortraitRenderer.drawFlashlightLayer(els.citizenFlashlightCanvas, citizen.flashlightFinding);
    }
    els.duelOverlay.classList.remove('hidden');
    els.duelTimerBar.style.width = '100%';
    els.btnToggleDrawer.classList.add('alert');

    showDialogue('CRIMINOSO ARMADO!', 'NÃO SE MEXE, BUROCRATA! VOU ESTOURAR ESSE GUICHÊ!', 95, { menacing: true });
    setStatus('<strong>🔫 DUELO!</strong> Aperte <strong>[G]</strong>, saque o <strong>REVÓLVER</strong> e <strong>CLIQUE NO CRIMINOSO</strong> antes do tempo acabar!', 'match-found');

    const totalMs = 5200;
    if (state.duelTimer) clearInterval(state.duelTimer);
    state.duelTimer = setInterval(() => {
      state.duelRemainingMs -= 80;
      const pct = Math.max(0, (state.duelRemainingMs / totalMs) * 100);
      els.duelTimerBar.style.width = `${pct}%`;

      if (state.duelRemainingMs <= 0) {
        stopDuel();
        handleEnemyShootsPlayer();
      }
    }, 80);
  }

  function stopDuel() {
    state.duelActive = false;
    if (state.duelTimer) {
      clearInterval(state.duelTimer);
      state.duelTimer = null;
    }
    els.duelOverlay.classList.add('hidden');
    els.btnToggleDrawer.classList.remove('alert');
    window.RetroAudio.setCombatMusic(false);
  }

  function handleEnemyShootsPlayer() {
    const citizen = state.currentCitizen;
    if (!citizen) return;
    window.RetroAudio.playGunshot();
    window.RetroAudio.playGlassSmash();
    flashMuzzle();

    const armored = hasUpgrade('armored_glass');
    const hpLoss = armored ? 15 : 35;
    const bill = armored ? 20 : 45;
    if (!armored) els.glassCrackOverlay.classList.remove('hidden');
    addBoothScar('bullet');
    addBoothScar('bullet');
    addBoothScar('blood');

    state.damageToday += bill;
    state.processedCount++;
    printCitation(`TIROTEIO NO GUICHÊ! O criminoso atirou antes de você reagir! (-${hpLoss}% Saúde, Hospital: -R$ ${bill})`, bill);
    setStatus(`<strong>VOCÊ LEVOU UM TIRO!</strong> (-${hpLoss}% Saúde | Hospital -R$ ${bill})`, 'match-found');

    clearDesk();
    setGunArmed(false);
    state.currentCitizen = null;
    els.boothWindow.classList.remove('extortion-alert');
    updateGadgetButtons();
    changeHealth(-hpLoss);

    if (state.health > 0) {
      setTimeout(() => {
        els.citizenStage.classList.add('leaving');
        setTimeout(() => {
          clearCanvas(els.citizenCanvas);
          hideDialogue();
          if (state.dayEndingPending || state.queue.length === 0) finishDay();
          else els.btnCallNext.disabled = false;
        }, 380);
      }, 900);
    }
  }

  function flashMuzzle() {
    els.muzzleFlash.classList.remove('hidden');
    setTimeout(() => els.muzzleFlash.classList.add('hidden'), 110);
  }

  function fireGunAtBooth() {
    if (!state.gunArmed || !state.currentCitizen || state.dayEnded) return;
    const citizen = state.currentCitizen;

    if (state.ammo <= 0) {
      window.RetroAudio.playEmptyClick();
      setStatus('<strong>*CLIQUE SECO* SEM BALAS!</strong> Compre munição na Loja!', 'match-found');
      return;
    }

    state.ammo--;
    window.RetroAudio.playGunshot();
    flashMuzzle();
    setGunArmed(false);
    els.gunDrawer.classList.remove('open');

    const isJustifiedShot = state.duelActive || citizen.willShoot || citizen.isExtortionist || (citizen.xrayFinding && citizen.xrayFinding.illegal);
    stopDuel();
    stopDistractionTimer();

    if (!isJustifiedShot) {
      // Atirou em cidadão inocente/desarmado -> PRISÃO IMEDIATA!
      triggerEnding('arrested');
      return;
    }

    // Criminoso neutralizado em legítima defesa!
    state.processedCount++;
    state.correctCount++;
    state.bonusToday += 35;
    state.killsToday++;
    state.totalKills++;
    changeSanity(-4);
    awardTrinket('bullet');
    addBoothScar('bullet', 38 + Math.floor(Math.random() * 26), 34 + Math.floor(Math.random() * 28));
    addBoothScar('blood', 35 + Math.floor(Math.random() * 32), 40 + Math.floor(Math.random() * 30));

    showDialogue('OPERADOR (POSTO 04)', 'Entidade neutralizada antes da ruptura! Acionando equipe de descontaminação... (+R$ 35)', 120);
    setStatus('<strong>🔫 ALVO NEUTRALIZADO!</strong> Prêmio de legítima defesa: <strong>+R$ 35</strong>!', 'no-match');

    clearDesk();
    state.currentCitizen = null;
    els.boothWindow.classList.remove('extortion-alert');
    els.btnAskDoc.classList.add('hidden');
    els.btnReturnDocs.disabled = true;
    updateGadgetButtons();
    updateHUD();

    setTimeout(() => {
      els.citizenStage.classList.add('leaving');
      setTimeout(() => {
        clearCanvas(els.citizenCanvas);
        hideDialogue();
        if (state.dayEndingPending || state.queue.length === 0) finishDay();
        else els.btnCallNext.disabled = false;
      }, 380);
    }, 950);
  }

  // --- CHAMAR A GUARDA ---
  function callGuard() {
    const citizen = state.currentCitizen;
    if (!citizen || state.dayEnded) return;

    window.RetroAudio.playSiren();
    stopDistractionTimer();
    stopPatienceTimer();
    closeAllGadgetPanels();
    setInspectMode(false);
    els.btnReturnDocs.disabled = true;
    els.btnInterrogate.classList.add('hidden');

    state.processedCount++;

    if (citizen.guardJustified) {
      state.correctCount++;
      state.bonusToday += 20;
      citizen.faceAppearance.expression = 'nervous';
      window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
    if (els.citizenFlashlightCanvas && window.PortraitRenderer.drawFlashlightLayer) {
      window.PortraitRenderer.drawFlashlightLayer(els.citizenFlashlightCanvas, citizen.flashlightFinding);
    }
      showDialogue('GUARDA DO CARTÓRIO', 'Mãos ao alto! Mais um cliente VIP pro porão do Ministério. Bom trabalho, oficial! (+R$ 20)', 110);
      setStatus('<strong>🚨 PRISÃO EFETUADA!</strong> Prêmio de captura <strong>+R$ 20</strong> garantido!', 'no-match');
    } else {
      state.citationsToday++;
      state.finesToday += 15;
      printCitation('ALARME FALSO DA GUARDA: cidadão não portava arma, contrabando nem ameaça violenta.', 15);
      showDialogue('CIDADÃO', 'SOCORRO! EU SÓ QUERIA RENOVAR MEU CADASTRO!', citizen.voicePitch + 40);
      setStatus('<strong>ALARME FALSO!</strong> Multa de <strong>-R$ 15</strong> por acionar a guarda sem justa causa!', 'match-found');
    }

    clearDesk();
    state.currentCitizen = null;
    els.boothWindow.classList.remove('extortion-alert');
    updateGadgetButtons();
    updateHUD();

    setTimeout(() => {
      els.citizenStage.classList.add('leaving');
      setTimeout(() => {
        clearCanvas(els.citizenCanvas);
        hideDialogue();
        if (state.dayEndingPending || state.queue.length === 0) {
          finishDay();
        } else {
          els.btnCallNext.disabled = false;
        }
      }, 380);
    }, 1050);
  }

  // --- DRAG AND DROP DE DOCUMENTOS ---
  function makeDraggable(el) {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    function onPointerDown(e) {
      if (e.target.closest('button')) return;
      if (state.inspectMode && e.target.closest('.inspectable')) return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;

      dragging = true;
      el.classList.add('dragging');
      el.style.zIndex = ++state.zCounter;
      window.RetroAudio.playPaperPick();

      const rect = el.getBoundingClientRect();
      const deskRect = els.deskPanel.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      origLeft = rect.left - deskRect.left;
      origTop = rect.top - deskRect.top;

      el.setPointerCapture(e.pointerId);
    }

    function onPointerMove(e) {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const deskRect = els.deskPanel.getBoundingClientRect();

      const maxLeft = Math.max(0, deskRect.width - el.offsetWidth + 40);
      const maxTop = Math.max(0, deskRect.height - el.offsetHeight + 40);
      const nextLeft = Math.max(-20, Math.min(origLeft + dx, maxLeft));
      const nextTop = Math.max(0, Math.min(origTop + dy, maxTop));

      el.style.left = `${nextLeft}px`;
      el.style.top = `${nextTop}px`;

      if (el.dataset.docType === 'form' && state.currentCitizen && state.currentCitizen.form.stamp) {
        els.dropzoneReturn.classList.toggle('active-drop', nextLeft < 95);
      }
    }

    function onPointerUp(e) {
      if (!dragging) return;
      dragging = false;
      el.classList.remove('dragging');
      els.dropzoneReturn.classList.remove('active-drop');
      window.RetroAudio.playPaperDrop();
      try { el.releasePointerCapture(e.pointerId); } catch (_) {}

      if (el.dataset.docType === 'form' && state.currentCitizen && state.currentCitizen.form.stamp) {
        const leftPos = parseFloat(el.style.left) || 0;
        if (leftPos < 95) returnDocuments();
      }
    }

    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);
    el.addEventListener('pointercancel', onPointerUp);
  }

  // --- MODO CONFERÊNCIA (LUPA) ---
  function setInspectMode(active) {
    state.inspectMode = active;
    document.body.classList.toggle('inspect-mode', active);
    els.btnInspect.classList.toggle('active', active);

    if (!active) {
      clearInspectSelection();
      clearInspectLine();
    } else {
      window.RetroAudio.playClick();
      setStatus('<strong>MODO CONFERÊNCIA:</strong> Clique em dois campos para comparar (ex: Validade + HOJE, Peso + Balança).');
    }
  }

  function clearInspectSelection() {
    if (state.inspectFirst) {
      state.inspectFirst.classList.remove('selected-inspect');
      state.inspectFirst = null;
    }
    document.querySelectorAll('.selected-inspect').forEach(el => el.classList.remove('selected-inspect'));
  }

  function clearInspectLine() {
    els.inspectLine.classList.add('hidden');
  }

  function drawInspectLineBetween(elA, elB) {
    const deskRect = els.deskPanel.getBoundingClientRect();
    const rA = elA.getBoundingClientRect();
    const rB = elB.getBoundingClientRect();

    const ax = (rA.left + rA.width / 2) - deskRect.left;
    const ay = (rA.top + rA.height / 2) - deskRect.top;
    const bx = (rB.left + rB.width / 2) - deskRect.left;
    const by = (rB.top + rB.height / 2) - deskRect.top;

    els.inspectLine.setAttribute('x1', Math.max(0, ax));
    els.inspectLine.setAttribute('y1', ay);
    els.inspectLine.setAttribute('x2', Math.max(0, bx));
    els.inspectLine.setAttribute('y2', by);
    els.inspectLine.classList.remove('hidden');
  }

  function bindInspectables(root) {
    root.querySelectorAll('.inspectable').forEach(el => {
      if (el.dataset.inspectBound) return;
      el.dataset.inspectBound = '1';
      el.addEventListener('click', (e) => {
        if (!state.inspectMode || !state.currentCitizen) return;
        e.stopPropagation();
        handleInspectClick(el);
      });
    });
  }

  function handleInspectClick(el) {
    window.RetroAudio.playClick();
    if (!state.inspectFirst) {
      clearInspectSelection();
      clearInspectLine();
      state.inspectFirst = el;
      el.classList.add('selected-inspect');
      setStatus(`Selecionado: <strong>${el.dataset.inspectLabel || 'Campo'}</strong>. Clique no segundo campo.`);
      return;
    }

    if (state.inspectFirst === el) {
      clearInspectSelection();
      setStatus('Seleção limpa. Clique em dois campos para comparar.');
      return;
    }

    const elA = state.inspectFirst;
    const elB = el;
    elB.classList.add('selected-inspect');

    const result = evaluateDiscrepancyPair(elA.dataset.inspectType, elB.dataset.inspectType, state.currentCitizen);

    if (result.discrepancy) {
      window.RetroAudio.playDiscrepancy();
      drawInspectLineBetween(elA, elB);
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>DIVERGÊNCIA DETECTADA:</strong> ${result.message}`, 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      clearInspectLine();
      setStatus(`<strong>CONFERIDO:</strong> ${result.message}`, 'no-match');
    }

    state.inspectFirst = null;
    setTimeout(() => {
      if (!state.inspectFirst) {
        elA.classList.remove('selected-inspect');
        elB.classList.remove('selected-inspect');
      }
    }, 900);
  }

  function pairIs(a, b, x, y) {
    return (a === x && b === y) || (a === y && b === x);
  }

  function evaluateDiscrepancyPair(a, b, citizen) {
    const issue = citizen.issueType;

    if (pairIs(a, b, 'rg_name', 'form_name')) {
      return (issue === 'name_mismatch' || issue === 'name_typo')
        ? { discrepancy: true, message: `Nomes divergentes: "${citizen.rg.name}" vs "${citizen.form.name}"!` }
        : { discrepancy: false, message: 'Os nomes no RG e no Formulário são idênticos.' };
    }
    if (pairIs(a, b, 'rg_blood', 'form_blood')) {
      return issue === 'blood_mismatch'
        ? { discrepancy: true, message: `Tipo sanguíneo divergente: RG (${citizen.rg.bloodType}) vs Form (${citizen.form.bloodType})!` }
        : { discrepancy: false, message: 'Tipo sanguíneo confere.' };
    }
    if (pairIs(a, b, 'form_date', 'today_date')) {
      return issue === 'wrong_form_date'
        ? { discrepancy: true, message: `A data do Formulário (${citizen.form.date}) não é a data de hoje!` }
        : { discrepancy: false, message: 'Data do Formulário está correta.' };
    }
    if (pairIs(a, b, 'form_signature', 'manual_week_rules')) {
      return issue === 'missing_signature'
        ? { discrepancy: true, message: 'O Formulário está SEM ASSINATURA!' }
        : { discrepancy: false, message: 'Assinatura presente no Formulário.' };
    }
    if (pairIs(a, b, 'form_protocol', 'manual_week_rules')) {
      if (issue === 'wrong_protocol' || (issue === 'decree_violation' && citizen.issueReason && citizen.issueReason.includes('ÍMPAR'))) {
        return { discrepancy: true, message: citizen.issueReason || `Protocolo (${citizen.form.protocol}) viola o padrão da fase!` };
      }
      return { discrepancy: false, message: 'Protocolo segue o padrão da fase.' };
    }
    if (pairIs(a, b, 'vaccine_name', 'manual_week_rules') || pairIs(a, b, 'vaccine_status', 'manual_week_rules')) {
      return issue === 'vaccine_invalid'
        ? { discrepancy: true, message: 'Carteira de Vacinação vencida ou com dose errada!' }
        : { discrepancy: false, message: 'Vacinação em dia com a dose da semana.' };
    }
    if (pairIs(a, b, 'rg_expiry', 'today_date')) {
      if (issue === 'impossible_date') {
        return { discrepancy: true, message: `DATA IMPOSSÍVEL! "${citizen.rg.expiry}" não existe no calendário!` };
      }
      return issue === 'expired_rg'
        ? { discrepancy: true, message: 'O RG está vencido!' }
        : { discrepancy: false, message: 'O RG está dentro da validade.' };
    }
    if (pairIs(a, b, 'rg_sig', 'form_sig')) {
      return issue === 'forged_signature'
        ? { discrepancy: true, message: 'CALIGRAFIA FALSIFICADA! As assinaturas no RG e no Formulário têm traços diferentes!' }
        : { discrepancy: false, message: 'Caligrafia compatível nos dois documentos.' };
    }
    if (pairIs(a, b, 'tax_bank', 'manual_banks')) {
      return issue === 'fake_bank'
        ? { discrepancy: true, message: `BANCO CLANDESTINO! "${citizen.tax.bank}" não é autorizado pelo Ministério!` }
        : { discrepancy: false, message: 'Banco emissor confirmado como oficial.' };
    }
    if (pairIs(a, b, 'dip_country', 'manual_war')) {
      return issue === 'war_country'
        ? { discrepancy: true, message: `PAÍS EM GUERRA! "${citizen.diplomatic.country}" está sob bloqueio militar!` }
        : { discrepancy: false, message: 'País aliado — permissão diplomática válida.' };
    }
    if (pairIs(a, b, 'rg_photo', 'face')) {
      if (issue === 'uncanny_anomaly') {
        return { discrepancy: true, message: citizen.issueReason || 'ANOMALIA FÍSICA! O rosto diante de você NÃO é humano!' };
      }
      if (issue === 'flashlight_anomaly' && citizen.flashlightSpotted) {
        return { discrepancy: true, message: citizen.issueReason || 'ANOMALIA OCULTA REVELADA PELA LANTERNA!' };
      }
      if (issue === 'decree_violation' && citizen.issueReason && (citizen.issueReason.includes('CHAPÉU') || citizen.issueReason.includes('ÓCULOS'))) {
        return { discrepancy: true, message: citizen.issueReason };
      }
      return issue === 'photo_mismatch'
        ? { discrepancy: true, message: 'A foto do Passe não corresponde ao rosto na escotilha!' }
        : { discrepancy: false, message: 'O rosto corresponde à foto e não apresenta anomalias visuais.' };
    }
    if (pairIs(a, b, 'rg_city', 'manual_cities')) {
      if (issue === 'invalid_city') {
        return citizen.rg.cityStatus === 'blocked'
          ? { discrepancy: true, message: `SETOR CONTAMINADO! "${citizen.rg.city}" está isolado esta noite!` }
          : { discrepancy: true, message: `ORIGEM INEXISTENTE! "${citizen.rg.city}" não consta nos registros oficiais!` };
      }
      if (issue === 'decree_violation' && citizen.issueReason && citizen.issueReason.includes('Embargo')) {
        return { discrepancy: true, message: citizen.issueReason };
      }
      return { discrepancy: false, message: `Setor "${citizen.rg.city}" está SEGURO para triagem esta noite.` };
    }
    if (pairIs(a, b, 'medical_seal', 'manual_seal') || pairIs(a, b, 'medical_name', 'rg_name') || pairIs(a, b, 'medical_name', 'form_name')) {
      return (issue === 'forged_medical' || (citizen.medicalDoc && !citizen.medicalDoc.valid))
        ? { discrepancy: true, message: 'LAUDO MÉDICO FALSIFICADO! Selo UV inválido ou nome divergente!' }
        : { discrepancy: false, message: 'Laudo Médico Oficial autêntico — falso positivo humano confirmado!' };
    }
    if (pairIs(a, b, 'rg_seal', 'manual_seal') || pairIs(a, b, 'rg_uv', 'manual_seal')) {
      return (issue === 'forged_seal' || issue === 'uv_forged')
        ? { discrepancy: true, message: 'Selo ou marca d’água UV falsificados no RG!' }
        : { discrepancy: false, message: 'Selo oficial e marca UV autênticos.' };
    }
    if (pairIs(a, b, 'rg_dob', 'today_date')) {
      return issue === 'underage'
        ? { discrepancy: true, message: 'O solicitante é menor de 18 anos!' }
        : { discrepancy: false, message: 'Solicitante maior de idade.' };
    }
    if (pairIs(a, b, 'rg_weight', 'scale_weight')) {
      if (issue === 'weight_mismatch' || (issue === 'decree_violation' && citizen.issueReason && citizen.issueReason.includes('88kg'))) {
        return { discrepancy: true, message: citizen.issueReason || `Massa na balança (${citizen.actualWeight}kg) diverge do Passe (${citizen.rg.weight}kg)!` };
      }
      return { discrepancy: false, message: 'Massa corporal dentro da tolerância humana.' };
    }
    if (pairIs(a, b, 'rg_height', 'wall_height')) {
      return (issue === 'height_mismatch' || citizen.anomalyType === 'gigantism')
        ? { discrepancy: true, message: `Altura na régua (${(citizen.actualHeight / 100).toFixed(2)}m) diverge drasticamente do Passe (${(citizen.rg.height / 100).toFixed(2)}m)!` }
        : { discrepancy: false, message: 'Altura na régua compatível com o Passe.' };
    }
    if (pairIs(a, b, 'rg_marital', 'form_purpose')) {
      return (issue === 'logic_contradiction' && citizen.form.purpose === 'PENSÃO CONJUGAL')
        ? { discrepancy: true, message: 'Contradição lógica: RG declara SOLTEIRO mas solicitou PENSÃO CONJUGAL!' }
        : { discrepancy: false, message: 'Estado civil compatível com a finalidade.' };
    }
    if (pairIs(a, b, 'form_cep', 'manual_cities') || pairIs(a, b, 'form_cep', 'rg_city')) {
      return (issue === 'logic_contradiction' && citizen.form.purpose !== 'PENSÃO CONJUGAL')
        ? { discrepancy: true, message: `CEP no Formulário (${citizen.form.cep}) não corresponde à cidade ${citizen.rg.city}!` }
        : { discrepancy: false, message: 'CEP compatível com o município oficial.' };
    }
    if (pairIs(a, b, 'form_income', 'tax_amount')) {
      return issue === 'tax_evasion'
        ? { discrepancy: true, message: `SONEGAÇÃO! Pagou ${citizen.tax.amount}, mas ${state.dayConfig.taxRatePct}% de R$ ${citizen.form.income} é R$ ${citizen.tax.expectedNum},00!` }
        : { discrepancy: false, message: 'Valor de imposto recolhido na DAR está correto.' };
    }
    if (pairIs(a, b, 'rg_regnum', 'record_regnum')) {
      return (issue === 'record_mismatch' && citizen.record && citizen.record.status === 'NADA CONSTA')
        ? { discrepancy: true, message: `Nº de Registro na Certidão (${citizen.record.regNumber}) diverge do RG (${citizen.rg.regNumber})!` }
        : { discrepancy: false, message: 'Número de Registro idêntico nos documentos.' };
    }
    if (pairIs(a, b, 'record_status', 'manual_week_rules')) {
      return (issue === 'record_mismatch' && citizen.record && citizen.record.status !== 'NADA CONSTA')
        ? { discrepancy: true, message: 'Certidão acusa PENDÊNCIA CRIMINAL!' }
        : { discrepancy: false, message: 'Antecedentes criminais limpos (NADA CONSTA).' };
    }
    if (pairIs(a, b, 'rg_name', 'manual_wanted') || pairIs(a, b, 'form_name', 'manual_wanted')) {
      return issue === 'wanted_person'
        ? { discrepancy: true, message: 'CIDADÃO CONSTA NA LISTA DE RESTRITOS!' }
        : { discrepancy: false, message: 'Nome não consta na lista de restritos.' };
    }
    if (pairIs(a, b, 'form_purpose', 'manual_rule_tax')) {
      if (issue === 'missing_tax' || (issue === 'decree_violation' && citizen.issueReason && citizen.issueReason.includes('Confisco'))) {
        return { discrepancy: true, message: 'Este acesso exige Autorização Biomédica (DAR), mas ela não foi apresentada!' };
      }
      return { discrepancy: false, message: 'Exigência de Autorização Biomédica está regular.' };
    }
    if (pairIs(a, b, 'tax_status', 'manual_rule_tax')) {
      return issue === 'tax_unpaid'
        ? { discrepancy: true, message: 'A Guia de Taxa (DAR) ainda está PENDENTE!' }
        : { discrepancy: false, message: 'Guia de Taxa devidamente PAGA.' };
    }
    if (pairIs(a, b, 'tax_name', 'rg_name') || pairIs(a, b, 'tax_name', 'form_name')) {
      return issue === 'tax_name_mismatch'
        ? { discrepancy: true, message: 'A Guia de Taxa está em nome de outra pessoa!' }
        : { discrepancy: false, message: 'O nome na Guia de Taxa confere.' };
    }

    return { discrepancy: false, message: 'Nenhuma correlação irregular entre esses campos.' };
  }

  // --- CONFRONTAR (+ ANALISADOR VOCAL & REVELAÇÃO UNCANNY) ---
  function interrogateCitizen() {
    const citizen = state.currentCitizen;
    if (!citizen) return;
    window.RetroAudio.playClick();

    const isUncannyEntity = !citizen.isValid && (
      citizen.issueType === 'uncanny_anomaly'
      || citizen.issueType === 'flashlight_anomaly'
      || citizen.issueType === 'mirror_anomaly'
      || citizen.issueType === 'blood_test_anomaly'
      || citizen.issueType === 'xray_contraband'
      || citizen.issueType === 'spy_infiltrator'
      || citizen.isExtortionist
    );

    citizen.faceAppearance.expression = isUncannyEntity ? 'uncanny' : 'nervous';
    window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
    if (els.citizenFlashlightCanvas && window.PortraitRenderer.drawFlashlightLayer) {
      window.PortraitRenderer.drawFlashlightLayer(els.citizenFlashlightCanvas, citizen.flashlightFinding);
    }

    if (isUncannyEntity) {
      window.RetroAudio.playDiscrepancy();
      changeSanity(-3);
    }

    const polyOptions = {};
    if (hasUpgrade('polygraph')) {
      const isLying = !citizen.isValid;
      window.RetroAudio.playPolygraph(isLying);
      polyOptions.polygraph = isLying ? 'lie' : 'truth';
    }

    showDialogue(
      isUncannyEntity ? 'ENTIDADE (ROSTO DISTORCIDO)' : 'SUJEITO (TRÊMULO)',
      citizen.excuse,
      isUncannyEntity ? Math.max(70, citizen.voicePitch - 25) : citizen.voicePitch + 25,
      { ...polyOptions, menacing: isUncannyEntity }
    );
    els.btnInterrogate.classList.add('hidden');
  }

  // --- CARIMBAR FICHA (+ TINTA LIMITADA NA FASE 22+) ---
  function stampForm(decision) {
    if (!state.currentCitizen) return;
    const stampZone = document.getElementById('form-stamp-zone');
    if (!stampZone) return;

    if (state.day >= 106) {
      if (state.ink <= 0) {
        state.money -= 15;
        state.ink += 4;
        window.RetroAudio.playCash();
        setStatus('<strong>🖋️ TINTA ACABOU!</strong> Recarga de emergência (-R$ 15 → +4 usos). Compre refil no Almoxarifado!', 'match-found');
      }
      state.ink = Math.max(0, state.ink - 1);
      updateHUD();
    }

    window.RetroAudio.playStamp();
    state.currentCitizen.form.stamp = decision;

    const label = decision === 'approve' ? 'HUMANO' : 'ANOMALIA';
    stampZone.innerHTML = `<div class="stamp-mark ${decision}">${label}</div>`;

    const formDoc = document.getElementById('active-form-doc');
    if (formDoc) formDoc.style.zIndex = ++state.zCounter;

    els.btnReturnDocs.disabled = false;
    if (els.btnMobileReturn) els.btnMobileReturn.disabled = false;
    setStatus(`Ficha carimbada como <strong>${label}</strong>. Clique em <strong>DEVOLVER</strong> (ou arraste para a esquerda).`);
  }

  // --- DEVOLVER DOCUMENTOS E AVALIAR DECISÃO ---
  function returnDocuments() {
    const citizen = state.currentCitizen;
    if (!citizen || !citizen.form.stamp) return;

    const approved = citizen.form.stamp === 'approve';

    // Se negar um criminoso armado com a gaveta da arma desbloqueada -> DUELO EM TEMPO REAL!
    if (!approved && citizen.willShoot && hasUpgrade('gun_drawer') && !state.duelActive) {
      startDuel();
      return;
    }

    const isCorrect = (approved && citizen.isValid) || (!approved && !citizen.isValid);

    state.processedCount++;
    stopDistractionTimer();
    stopPatienceTimer();
    stopBombTimer();
    stopDuel();
    closeAllGadgetPanels();
    setInspectMode(false);
    setGunArmed(false);
    if (!hasUpgrade('turbo_stamp')) els.stampTray.classList.remove('open');
    els.btnReturnDocs.disabled = true;
    els.btnInterrogate.classList.add('hidden');
    els.btnAskDoc.classList.add('hidden');

    // Facção Rebelde: se o jogador DEFERIU um agente rebelde conscientemente!
    if (approved && citizen.isRebel) {
      state.rebelRep++;
      state.rebelsHelpedToday++;
      awardTrinket('rebel_pin');
    }

    // Checa vingança de extorsionário violento se INDEFERIDO sem chamar a guarda (quando ainda não tem arma)
    let extortionAttack = false;
    if (citizen.isExtortionist && !approved) {
      if (hasUpgrade('armored_glass')) {
        window.RetroAudio.playStamp();
        printCitation('ATAQUE BLOQUEADO: O extorsionário golpeou o guichê, mas seu VIDRO BLINDADO resistiu intacto!', 0);
      } else {
        extortionAttack = true;
        state.damageToday += 30;
        state.glassCracked = true;
        els.glassCrackOverlay.classList.remove('hidden');
        addBoothScar('blood');
        addBoothScar('grime');
        window.RetroAudio.playGlassSmash();
        changeHealth(-20);
        addPlayerCondition('parasite_mark');
        printCitation('ATAQUE VIOLENTO! O extorsionário quebrou o vidro do guichê! (-20% Saúde | Conserto: -R$ 30)', 30);
      }
    }

    const isAuditDay = hasEvent('audit_day');
    const isRushDay = hasEvent('overtime_rush');
    const payPerCorrect = (isAuditDay || isRushDay) ? 15 : 10;

    // Semana 12+ (Dia 56+): Prisão Obrigatória para criminosos graves!
    if (state.day >= 56 && !approved && citizen.guardJustified && !hasEvent('guard_strike')) {
      state.citationsToday++;
      state.finesToday += 25;
      printCitation('OMISSÃO DE CAPTURA! Criminoso grave foi liberado na rua em vez de preso pela 🚨 GUARDA! Multa: -R$ 25.', 25);
    }

    // Semana 19+ (Dia 91+): Fiscal de Conduta da Corregedoria (multa se aprovou sem vistoria!)
    if (approved && citizen.isConductInspector) {
      const skippedLuggage = hasUpgrade('luggage') && citizen.hasLuggage && !state.checkedLuggageOnCitizen;
      if (skippedLuggage || state.toolsUsedOnCitizen < 1) {
        state.citationsToday++;
        state.finesToday += 25;
        printCitation('CORREGEDORIA (VISTORIA INCOMPLETA)! Fiscal disfarçado aprovou seu carimbo, mas multou em -R$ 25 por não inspecionar mala/ferramentas!', 25);
      }
    }

    if (isCorrect) {
      state.correctCount++;
      if (approved && Math.random() < 0.25) {
        const giftPool = ['cactus', 'pickle', 'radio'];
        awardTrinket(giftPool[Math.floor(Math.random() * giftPool.length)]);
      }
      if (!extortionAttack) {
        setStatus(approved
          ? `Sujeito verificado como <strong>HUMANO</strong>! Entrada liberada (+R$ ${payPerCorrect} no relatório).`
          : `<strong>ANOMALIA</strong> barrada corretamente! A escotilha permanece segura (+R$ ${payPerCorrect}).`, 'no-match');
      } else {
        setStatus('<strong>VIDRO TRINCADO!</strong> Da próxima vez, acione <strong>🚨 CONTER</strong> ou use a <strong>🔫 PISTOLA [G]</strong>!', 'match-found');
      }
    } else {
      state.citationsToday++;
      const curWeek = (state.dayConfig && state.dayConfig.week) || 1;
      let fine;
      if (state.day >= 106) {
        fine = 10 * Math.pow(2, Math.min(3, state.citationsToday - 1));
      } else {
        const freeWarnings = curWeek === 1 ? 2 : (curWeek <= 4 ? 1 : 0);
        const weekBaseFine = 10 + Math.floor((curWeek - 1) / 2) * 5;
        const baseFine = state.citationsToday > freeWarnings ? weekBaseFine : 0;
        fine = isAuditDay ? Math.max(weekBaseFine, baseFine * 2) : baseFine;
      }
      state.finesToday += fine;
      changeSanity(approved ? -14 : -8);

      let victimCount = 0;
      let liabilityFine = 0;
      if (approved) {
        // Anomalia deixada entrar no abrigo MATA pessoas e responsabiliza o operador!
        const isHighLethality = citizen.isExtortionist
          || Boolean(citizen.species && citizen.species.tier >= 2)
          || citizen.issueType === 'xray_contraband'
          || citizen.issueType === 'uncanny_anomaly'
          || citizen.issueType === 'flashlight_anomaly';
        victimCount = isHighLethality
          ? (2 + Math.floor(Math.random() * 3)) // 2 a 4 mortos!
          : (1 + Math.floor(Math.random() * 2)); // 1 a 2 mortos!
        liabilityFine = victimCount * 15;
        state.shelterDeathsToday += victimCount;
        state.totalShelterDeaths += victimCount;
        state.finesToday += liabilityFine;

        // Impacta o moral dos sobreviventes no abrigo
        if (Array.isArray(state.family)) {
          state.family.forEach(m => {
            if (!m.lost) {
              m.comfort = Math.max(0, m.comfort - victimCount * 6);
              if (m.comfort <= 0) m.lost = true;
            }
          });
        }
      }

      const entityName = citizen.species ? citizen.species.name : 'Anomalia não identificada';
      const reason = approved
        ? `BRECHA FATAL! ${entityName} entrou no abrigo e MATOU ${victimCount} PESSOA(S) (${citizen.issueReason}). Você foi responsabilizado: -R$ ${fine + liabilityFine}!`
        : 'ERRO DE TRIAGEM: Um humano legítimo foi mandado de volta para a névoa.';
      printCitation(reason, fine + liabilityFine);

      if (approved && citizen.isRebel) {
        setStatus(`<strong>👁️ PORTADOR DOS DESPERTOS LIBERADO!</strong> (+1 Afinidade Oculta | ${victimCount} morte(s) no abrigo!)`, 'match-found');
      } else if (approved) {
        setStatus(`<strong>☠️ MASSACRE NO ABRIGO (${victimCount} MORTO(S))!</strong> Você deixou ${entityName} entrar e foi responsabilizado (-R$ ${fine + liabilityFine} | -14% Sanidade)!`, 'match-found');
      } else {
        setStatus('<strong>ERRO DE TRIAGEM!</strong> (-8% Sanidade) Gritos humanos ecoam na névoa lá fora.', 'match-found');
      }

      if (state.shelterDeathsToday >= 5 || state.totalShelterDeaths >= 8) {
        triggerEnding('tribunal');
        return;
      }
    }

    if (approved && (citizen.issueType === 'fever_quarantine' || (citizen.flashlightFinding && (citizen.flashlightFinding.type === 'disease_spores' || citizen.flashlightFinding.type === 'fungal_collar')))) {
      changeHealth(-15);
      addPlayerCondition('spore_infection');
      printCitation('CONTAMINAÇÃO! Você liberou um portador de esporos/febre e foi infectado (-15% Saúde)!', 0);
    }
    if (approved && !citizen.isValid && Math.random() < 0.35) {
      addPlayerCondition('void_eyes');
    }

    if (state.health <= 0 || state.sanity <= 0) return;

    // Reação final do cidadão
    let farewell;
    if (extortionAttack) {
      farewell = 'EU AVISEI, RATO DE CARTÓRIO! *CRACK!* Aproveita o prejuízo!';
    } else if (citizen.bribe && citizen.bribe.status === 'accepted' && !approved) {
      farewell = 'PEGOU MEU DINHEIRO E INDEFERIU?! O SUBMUNDO VAI LEMBRAR DO SEU NOME!';
    } else {
      const list = approved ? window.GameData.APPROVE_LINES : window.GameData.DENY_LINES;
      farewell = list[Math.floor(Math.random() * list.length)];
    }

    if (!approved) {
      citizen.faceAppearance.expression = 'angry';
      window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
    if (els.citizenFlashlightCanvas && window.PortraitRenderer.drawFlashlightLayer) {
      window.PortraitRenderer.drawFlashlightLayer(els.citizenFlashlightCanvas, citizen.flashlightFinding);
    }
    }
    showDialogue(extortionAttack ? 'EXTORSIONÁRIO' : 'CIDADÃO', farewell, citizen.voicePitch, { menacing: extortionAttack });

    clearDesk();
    state.currentCitizen = null;
    els.boothWindow.classList.remove('extortion-alert');
    updateGadgetButtons();
    updateHUD();

    setTimeout(() => {
      els.citizenStage.classList.add('leaving');
      setTimeout(() => {
        clearCanvas(els.citizenCanvas);
        hideDialogue();
        if (state.dayEndingPending || state.queue.length === 0) {
          finishDay();
        } else {
          els.btnCallNext.disabled = false;
        }
      }, 380);
    }, 950);
  }

  function printCitation(reason, fine) {
    window.RetroAudio.playCitation();
    const slip = document.createElement('div');
    slip.className = 'citation-slip';
    const penaltyText = fine > 0
      ? `DESCONTO / MULTA: -R$ ${fine}`
      : `REGISTRO DE OCORRÊNCIA — SEM MULTA`;
    slip.innerHTML = `
      <div class="cit-title">REGISTRO DE INCIDENTE — SETOR 04</div>
      <div>${reason}</div>
      <div class="cit-penalty">${penaltyText}</div>
    `;
    els.citationPrinter.prepend(slip);
  }

  // --- GESTÃO DA FAMÍLIA ALEATÓRIA & CRISES BIZARRAS ---
  function ensureFamilyExists() {
    if (!Array.isArray(state.family) || state.family.length === 0) {
      state.family = window.GameData.generateRandomFamily();
    }
  }

  function rollDailyFamilyCrises() {
    ensureFamilyExists();
    const living = state.family.filter(m => !m.lost);
    // Desgaste natural do dia no apartamento
    living.forEach(m => {
      m.comfort = Math.max(5, m.comfort - 7);
    });

    state.familyCrisesToday = [];
    if (living.length === 0) return;

    const week = (state.dayConfig && state.dayConfig.week) || 1;
    const numCrises = Math.min(living.length, week >= 2 ? 2 : 1);
    const chosen = [...living].sort(() => Math.random() - 0.5).slice(0, numCrises);

    chosen.forEach((member, idx) => {
      const crisis = window.GameData.generateFamilyCrisis(member, week);
      state.familyCrisesToday.push(crisis);
      // Enriquece a primeira crise via IA Groq em background!
      if (idx === 0 && window.AIEngine && window.AIEngine.isReady()) {
        window.AIEngine.generateAIFamilyCrisis(member, crisis.cost).then(aiText => {
          if (aiText && !crisis.resolved) {
            crisis.text = `${aiText} (🤖 IA)`;
            renderFamilyPanel();
          }
        });
      }
    });
  }

  function renderFamilyPanel() {
    if (!els.familyMembersList || !els.familyCrisesList) return;
    ensureFamilyExists();

    // 1. Lista de moradores
    els.familyMembersList.innerHTML = '';
    state.family.forEach(m => {
      const row = document.createElement('div');
      row.className = 'family-member-row' + (m.lost ? ' lost' : '');
      const fillClass = m.comfort <= 30 ? 'danger' : (m.comfort <= 60 ? 'warn' : '');
      const statusText = m.lost ? 'PERDIDO' : (m.comfort <= 30 ? 'CRÍTICO!' : (m.comfort <= 60 ? 'MAL' : 'BEM'));
      row.innerHTML = `
        <div>
          <div class="family-member-name">${m.icon} ${m.role} ${m.name}</div>
          <div class="family-member-quirk">${m.quirk}</div>
        </div>
        <div class="family-bar-wrap">
          <div class="family-bar-track"><div class="family-bar-fill ${fillClass}" style="width:${m.lost ? 0 : m.comfort}%"></div></div>
          <div class="family-status-lbl">${statusText} (${m.lost ? 0 : m.comfort}%)</div>
        </div>
      `;
      els.familyMembersList.appendChild(row);
    });

    // 2. Crises / Imprevistos de hoje
    els.familyCrisesList.innerHTML = '';
    if (state.familyCrisesToday.length === 0) {
      els.familyCrisesList.innerHTML = '<div style="font-size:17px;color:#9ba08d;">Nenhum imprevisto doméstico hoje (milagre!).</div>';
      return;
    }

    state.familyCrisesToday.forEach(crisis => {
      const card = document.createElement('div');
      card.className = 'crisis-item' + (crisis.resolved ? (crisis.paid ? ' resolved-paid' : ' resolved-ignored') : '');
      const member = state.family.find(m => m.id === crisis.memberId);

      if (crisis.resolved) {
        card.innerHTML = `
          <div>${crisis.text}</div>
          <div style="margin-top:5px;font-family:var(--font-pixel);font-size:7px;color:${crisis.paid ? '#82f0a9' : '#ff857a'};">
            ${crisis.paid ? `✓ PAGO (-R$ ${crisis.cost}) · Conforto restaurado!` : '✕ IGNORADO · Morador sofreu consequências!'}
          </div>
        `;
      } else {
        const canAfford = state.money >= crisis.cost;
        card.innerHTML = `
          <div>${crisis.text}</div>
          <div class="crisis-actions">
            <button type="button" class="pixel-btn primary btn-crisis-pay" ${!canAfford ? 'disabled' : ''}>PAGAR (R$ ${crisis.cost})</button>
            <button type="button" class="pixel-btn warn-btn btn-crisis-ignore">IGNORAR</button>
          </div>
        `;
        card.querySelector('.btn-crisis-pay').addEventListener('click', () => {
          if (state.money < crisis.cost) return;
          state.money -= crisis.cost;
          state.endDayBaseNet -= crisis.cost;
          crisis.resolved = true;
          crisis.paid = true;
          if (member) member.comfort = Math.min(100, member.comfort + 28);
          state.sanity = Math.min(100, state.sanity + 5);
          window.RetroAudio.playBuy();
          els.ledgerTotal.textContent = `R$ ${state.money}`;
          saveProgress();
          updateHUD();
          renderFamilyPanel();
          renderShop();
        });
        card.querySelector('.btn-crisis-ignore').addEventListener('click', () => {
          crisis.resolved = true;
          crisis.paid = false;
          window.RetroAudio.playDiscrepancy();
          if (member) {
            member.comfort = Math.max(0, member.comfort - 32);
            if (member.comfort <= 0) {
              member.lost = true;
              state.sanity = Math.max(5, state.sanity - 15);
            }
          }
          saveProgress();
          updateHUD();
          renderFamilyPanel();
        });
      }
      els.familyCrisesList.appendChild(card);
    });
  }

  // --- LOJA DE EQUIPAMENTOS + CONSUMÍVEIS NO FIM DO DIA ---
  function renderShop() {
    const nextDay = state.day;
    const unlockedNext = getUnlockedUpgrades(nextDay);
    els.shopItemsList.innerHTML = '';

    // 1. Consumíveis repetíveis (só mostra Munição se já tiver a Gaveta do Revólver!)
    const visibleConsumables = window.GameData.CONSUMABLES_CATALOG.filter(item => {
      if (item.id === 'ammo' && !unlockedNext.has('gun_drawer')) return false;
      if (item.id === 'ink' && nextDay < 106) return false;
      if (item.id === 'medkit' && nextDay < 2 && state.health >= 100) return false;
      return true;
    });

    if (visibleConsumables.length > 0) {
      const consHeader = document.createElement('div');
      consHeader.className = 'shop-section-title';
      consHeader.textContent = 'SUPRIMENTOS & RECUPERAÇÃO';
      els.shopItemsList.appendChild(consHeader);
    }

    visibleConsumables.forEach(item => {
      const canAfford = state.money >= item.cost;
      const row = document.createElement('div');
      row.className = 'shop-item';
      row.innerHTML = `
        <div>
          <div class="shop-item-name">${item.name}</div>
          <div class="shop-item-desc">${item.desc}</div>
        </div>
        <button type="button" class="pixel-btn shop-buy-btn primary" ${!canAfford ? 'disabled' : ''}>
          R$ ${item.cost}
        </button>
      `;
      row.querySelector('.shop-buy-btn').addEventListener('click', () => {
        if (state.money < item.cost) return;
        state.money -= item.cost;
        state.endDayBaseNet -= item.cost;
        if (item.id === 'ammo') state.ammo += 3;
        if (item.id === 'ink') state.ink += 12;
        if (item.id === 'medkit') {
          state.health = Math.min(100, state.health + 40);
          state.playerConditions = state.playerConditions.filter(c => c !== 'spore_infection' && c !== 'parasite_mark' && c !== 'bleeding_fatigue');
          updateSelfMirrorBadge();
        }
        if (item.id === 'sedative') {
          state.sanity = Math.min(100, state.sanity + 40);
          state.playerConditions = state.playerConditions.filter(c => c !== 'paranoia' && c !== 'void_eyes');
          updateSelfMirrorBadge();
        }
        window.RetroAudio.playBuy();
        saveProgress();
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        updateHUD();
        renderFamilyPanel();
        renderShop();
      });
      els.shopItemsList.appendChild(row);
    });

    // 2. Equipamentos Permanentes (revelação progressiva — sem spoilers de semanas distantes!)
    const eqHeader = document.createElement('div');
    eqHeader.className = 'shop-section-title';
    eqHeader.textContent = 'EQUIPAMENTOS DISPONÍVEIS';
    els.shopItemsList.appendChild(eqHeader);

    const exclusiveRevealDay = {
      radioactive_coffee: 1,
      living_plant: 1,
      guard_dog: 2,
      spirit_candle: 2,
      fly_jar: 2,
      turbo_stamp: 2,
      armored_glass: 2,
      polygraph: 3,
      muzak: 6,
      spy_radar: 20
    };

    const visibleShopItems = window.GameData.SHOP_CATALOG.filter(item => {
      if (unlockedNext.has(item.id)) return true;
      if (item.autoDay !== null) return nextDay >= Math.max(2, item.autoDay - 2);
      const minDay = exclusiveRevealDay[item.id] || 1;
      return nextDay >= minDay;
    });

    visibleShopItems.forEach(item => {
      const owned = unlockedNext.has(item.id);
      const canAfford = state.money >= item.cost;

      const row = document.createElement('div');
      row.className = 'shop-item' + (owned ? ' owned' : '');

      const autoNote = item.autoDay !== null && !owned
        ? `<div class="shop-item-auto">Instalação gratuita no Dia ${item.autoDay} (ou compre já!)</div>`
        : '';

      row.innerHTML = `
        <div>
          <div class="shop-item-name">${item.name}</div>
          <div class="shop-item-desc">${item.desc}</div>
          ${autoNote}
        </div>
        <button type="button" class="pixel-btn shop-buy-btn ${owned ? '' : 'primary'}" ${owned || !canAfford ? 'disabled' : ''}>
          ${owned ? 'INSTALADO' : `R$ ${item.cost}`}
        </button>
      `;

      if (!owned) {
        row.querySelector('.shop-buy-btn').addEventListener('click', () => {
          if (state.money < item.cost) return;
          state.money -= item.cost;
          state.endDayBaseNet -= item.cost;
          state.boughtUpgrades.push(item.id);
          if (item.id === 'gun_drawer' && state.ammo < 3) state.ammo = 3;
          window.RetroAudio.playBuy();
          saveProgress();
          els.ledgerTotal.textContent = `R$ ${state.money}`;
          updateHUD();
          renderFamilyPanel();
          renderShop();
        });
      }

      els.shopItemsList.appendChild(row);
    });
  }

  // --- FINAIS MÚLTIPLOS ---
  function triggerEnding(type) {
    state.dayEnded = true;
    stopDuel();
    stopDistractionTimer();
    window.RetroAudio.setCombatMusic(false);
    if (state.clockInterval) {
      clearInterval(state.clockInterval);
      state.clockInterval = null;
    }

    const endings = {
      arrested: {
        badge: 'FINAL 1 — EXPURGO DISCIPLINAR',
        title: 'SANGUE HUMANO NO VIDRO',
        desc: 'Você disparou a Pistola de Prata contra um sobrevivente humano desarmado. O Esquadrão de Contenção selou o Posto 04 com você lá dentro.',
        allowContinue: false
      },
      shot_dead: {
        badge: 'FINAL 2 — RUPTURA FATAL',
        title: 'POSTO 04 SILENCIADO',
        desc: 'Sua integridade física chegou a 0%. Quando a equipe de resgate chegou ao amanhecer, encontrou apenas o vidro quebrado — e algo vestindo o seu uniforme.',
        allowContinue: false
      },
      insane: {
        badge: 'FINAL 3 — COLAPSO MENTAL',
        title: 'VOZES NA ESTÁTICA',
        desc: 'Sua sanidade chegou a 0%. Você abriu todas as escotilhas sorrindo, convencido de que as figuras na névoa eram sua verdadeira família.',
        allowContinue: false
      },
      bankrupt: {
        badge: 'FINAL 4 — ABANDONO DO SETOR',
        title: 'GERADOR APAGADO',
        desc: 'Sem créditos para manter o abrigo e os geradores ativos, o Setor 04 entrou em blecaute total. No escuro, ninguém sabe quem entrou.',
        allowContinue: false
      },
      tribunal: {
        badge: 'FINAL 5 — RESPONSABILIZADO POR MASSACRE',
        title: 'TRIBUNAL DE CONTENÇÃO',
        desc: `Você permitiu que anomalias entrassem no abrigo, resultando em ${state.totalShelterDeaths} morte(s) confirmada(s). O Comando Central julgou você culpado por negligência fatal e o expulsou para a névoa sem arma.`,
        allowContinue: false
      },
      revolution: {
        badge: 'FINAL OCULTO — OS DESPERTOS',
        title: 'A NOVA CARNE ENTROU',
        desc: 'Você liberou portadores suficientes dos Despertos. As sirenes pararam de tocar e a névoa preencheu o abrigo silenciosamente. Eles pouparam você... por enquanto.',
        allowContinue: true
      },
      corrupt_tycoon: {
        badge: 'FINAL OCULTO — ISOLAMENTO PRIVADO',
        title: 'BUNKER PARTICULAR',
        desc: 'Com créditos acumulados acima de R$ 1.200, você comprou passagem num bunker blindado de elite longe da névoa — deixando o Setor 04 à própria sorte.',
        allowContinue: true
      },
      model_officer: {
        badge: 'FINAL CLÁSSICO — CONTENÇÃO PERFEITA',
        title: 'GUARDIÃO DO SETOR 04',
        desc: 'Você sobreviveu à primeira fase de surto sem deixar o abrigo cair. O Comando estendeu seu contrato por tempo indeterminado.',
        allowContinue: true
      }
    };

    const end = endings[type] || endings.bankrupt;
    els.endingBadge.textContent = end.badge;
    els.endingTitle.textContent = end.title;
    els.endingDesc.innerHTML = `<p>${end.desc}</p>`;
    els.endingStats.innerHTML = `
      • <strong>Dia alcançado:</strong> Dia ${state.day} (Semana ${Math.floor((state.day - 1) / 5) + 1})<br />
      • <strong>Saldo final:</strong> R$ ${state.money} · <strong>Saúde:</strong> ${state.health}% · <strong>Sanidade:</strong> ${state.sanity}%<br />
      • <strong>Criminosos abatidos:</strong> ${state.totalKills} · <strong>Subornos aceitos:</strong> ${state.totalBribesAccepted} · <strong>Aliados Rebeldes:</strong> ${state.rebelRep}
    `;
    els.btnEndingContinue.classList.toggle('hidden', !end.allowContinue);
    if (!end.allowContinue) clearSave();
    showScreen(els.screenEnding);
  }

  // --- FIM DO DIA (BALANÇO + LOJA) ---
  function finishDay() {
    if (state.dayEnded) return;
    state.dayEnded = true;
    stopDistractionTimer();
    stopPatienceTimer();
    stopBombTimer();
    if (state.clockInterval) {
      clearInterval(state.clockInterval);
      state.clockInterval = null;
    }

    closeAllGadgetPanels();
    setUVMode(false);
    els.btnCallNext.disabled = true;
    els.btnReturnDocs.disabled = true;
    updateGadgetButtons();
    els.boothShutter.classList.add('closed');
    window.RetroAudio.playShutter();

    setTimeout(() => {
      window.RetroAudio.playDayEnd();

      const prevMoney = state.money;
      const isBonusPayDay = hasEvent('audit_day') || hasEvent('overtime_rush');
      const payRate = isBonusPayDay ? 15 : 10;
      const salary = state.correctCount * payRate;
      const bonus = state.bonusToday;
      const quotaMissed = (state.dayConfig.minQuota > 0 && state.processedCount < state.dayConfig.minQuota) ? 30 : 0;
      const baggageQuotaMissed = (state.dayConfig.baggageQuota > 0 && state.baggageDoneToday < state.dayConfig.baggageQuota) ? 25 : 0;
      const fines = state.finesToday + quotaMissed + baggageQuotaMissed;
      const damage = state.damageToday;
      const rent = state.dayConfig.rentCost || 20;
      const food = state.dayConfig.foodCost || 15;
      const heat = state.dayConfig.heatCost || 0;

      // Semana 14+ (Dia 66+): Contas escolhíveis (Alimentação e Aquecimento/Remédios)!
      const selectableBills = state.day >= 66;
      state.endDayBaseNet = prevMoney + salary + bonus - fines - damage - rent;
      state.pendingFoodCost = food;
      state.pendingHeatCost = heat;

      if (els.chkPayFood) {
        els.chkPayFood.checked = true;
        els.chkPayFood.classList.toggle('hidden', !selectableBills);
      }
      if (els.ledgerHeatRow && els.chkPayHeat) {
        els.ledgerHeatRow.classList.toggle('hidden', !selectableBills);
        els.chkPayHeat.checked = true;
        if (els.ledgerHeat) els.ledgerHeat.textContent = `- R$ ${heat}`;
      }

      const finalMoney = state.endDayBaseNet - food - heat;
      state.money = finalMoney;

      // Troféu de plástico por terminar o dia sem advertências!
      if (state.citationsToday === 0 && state.processedCount >= 3) {
        awardTrinket('trophy');
      }

      // Salva estatísticas de hoje para o Jornal da Manhã de amanhã!
      state.prevStats = {
        killsYesterday: state.killsToday,
        shelterDeathsYesterday: state.shelterDeathsToday,
        bribesYesterday: state.bribesToday,
        rebelsHelpedYesterday: state.rebelsHelpedToday,
        citationsYesterday: state.citationsToday,
        processedYesterday: state.processedCount
      };

      els.enddayTitle.textContent = `FIM DO DIA ${state.day} (SEM ${state.dayConfig.week})`;
      els.enddaySubtitle.textContent = `FECHAMENTO DE CAIXA — ${window.GameData.formatDate(state.dayConfig.date)}`;
      els.ledgerPrev.textContent = `R$ ${prevMoney}`;
      els.ledgerCorrectCount.textContent = state.correctCount;
      els.ledgerSalary.textContent = `+ R$ ${salary}`;
      els.ledgerBonus.textContent = `+ R$ ${bonus}`;
      els.ledgerFineCount.textContent = state.citationsToday
        + (quotaMissed ? ' + META' : '')
        + (baggageQuotaMissed ? ' + MALAS' : '');
      els.ledgerFines.textContent = `- R$ ${fines}`;
      els.ledgerDamageRow.classList.toggle('hidden', damage === 0);
      els.ledgerDamage.textContent = `- R$ ${damage}`;
      els.ledgerRent.textContent = `- R$ ${rent}`;
      els.ledgerFood.textContent = `- R$ ${food}`;
      els.ledgerTotal.textContent = `R$ ${finalMoney}`;

      if (finalMoney < 0 && !selectableBills) {
        triggerEnding('bankrupt');
        return;
      }

      // Finais secretos opcionais (permitem continuar no modo infinito!)
      if (state.rebelRep >= 5 && !state.revolutionTriggered) {
        state.revolutionTriggered = true;
        // Efeitos noturnos das condições não tratadas do próprio Operador
      if (state.playerConditions.includes('spore_infection')) state.health = Math.max(5, state.health - 4);
      if (state.playerConditions.includes('parasite_mark')) state.health = Math.max(5, state.health - 5);
      if (state.playerConditions.includes('void_eyes')) state.sanity = Math.max(5, state.sanity - 5);
      updateSelfMirrorBadge();

      state.day++;
        saveProgress();
        triggerEnding('revolution');
        return;
      }
      if (finalMoney >= 1200 && !state.tycoonTriggered) {
        state.tycoonTriggered = true;
        // Efeitos noturnos das condições não tratadas do próprio Operador
      if (state.playerConditions.includes('spore_infection')) state.health = Math.max(5, state.health - 4);
      if (state.playerConditions.includes('parasite_mark')) state.health = Math.max(5, state.health - 5);
      if (state.playerConditions.includes('void_eyes')) state.sanity = Math.max(5, state.sanity - 5);
      updateSelfMirrorBadge();

      state.day++;
        saveProgress();
        triggerEnding('corrupt_tycoon');
        return;
      }

      let statusHtml = '<strong>TURNO ENCERRADO:</strong> O sol nasceu sobre a névoa. Reforce o abrigo e os equipamentos antes da próxima noite.';
      if (state.shelterDeathsToday > 0) {
        statusHtml = `<strong>☠️ RESPONSABILIZAÇÃO POR BRECHA:</strong> ${state.shelterDeathsToday} pessoa(s) morreram no abrigo esta noite (Total na carreira: ${state.totalShelterDeaths}/8). Cuidado — mais brechas levam ao Tribunal!`;
      } else if (quotaMissed > 0) {
        statusHtml = `<strong>⚠ COTA NÃO ATINGIDA (-R$ 30):</strong> Você realizou ${state.processedCount}/${state.dayConfig.minQuota} triagens.`;
      } else if (state.day === 5) {
        statusHtml = '<strong>👁️ FASE 1 CONCLUÍDA!</strong> A Fase 2 traz Setores Contaminados, Biometria, Linha Interna e Régua Antropométrica!';
      } else if (state.day % 5 === 0) {
        statusHtml = `<strong>🌑 FASE ${state.dayConfig.week} CONCLUÍDA!</strong> A Fase ${state.dayConfig.week + 1} traz novas mutações, protocolos e mais silhuetas na névoa!`;
      }

      els.enddayStatusMsg.innerHTML = statusHtml;
      els.btnNextDay.textContent = `INICIAR NOITE ${state.day + 1}`;
      els.btnNextDay.classList.remove('hidden');
      els.btnRestartFromEnd.classList.add('hidden');
      // Efeitos noturnos das condições não tratadas do próprio Operador
      if (state.playerConditions.includes('spore_infection')) state.health = Math.max(5, state.health - 4);
      if (state.playerConditions.includes('parasite_mark')) state.health = Math.max(5, state.health - 5);
      if (state.playerConditions.includes('void_eyes')) state.sanity = Math.max(5, state.sanity - 5);
      updateSelfMirrorBadge();

      state.day++;
      rollDailyFamilyCrises();
      saveProgress();

      renderFamilyPanel();
      renderShop();
      updateHUD();
      showScreen(els.screenEndday);
    }, 550);
  }

  function resetCareer() {
    state.day = 1;
    state.money = 50;
    state.health = 100;
    state.sanity = 100;
    state.ammo = 3;
    state.power = 100;
    state.ink = 12;
    state.boughtUpgrades = [];
    state.anomalousItems = [];
    state.playerConditions = [];
    updateSelfMirrorBadge();
    state.trinkets = [
      { id: 'duck', x: 185, y: 140, onDesk: false },
      { id: 'candle', x: 295, y: 145, onDesk: false }
    ];
    state.boothScars = [];
    state.family = window.GameData.generateRandomFamily();
    state.familyCrisesToday = [];
    state.rebelRep = 0;
    state.totalBribesAccepted = 0;
    state.totalKills = 0;
    state.shelterDeathsToday = 0;
    state.totalShelterDeaths = 0;
    state.revolutionTriggered = false;
    state.prevStats = {
      killsYesterday: 0,
      bribesYesterday: 0,
      rebelsHelpedYesterday: 0,
      citationsYesterday: 0,
      processedYesterday: 0
    };
    clearSave();
  }

  // --- MODAL DE CONFIGURAÇÃO DE IA & INTERROGATÓRIO LIVRE ---
  let aiReturnScreen = null;

  function openAiConfigModal() {
    aiReturnScreen = document.querySelector('.modal-screen.active');
    const cfg = window.AIEngine.getConfig();
    els.aiEnabledToggle.checked = Boolean(cfg.enabled);
    els.aiEndpoint.value = cfg.endpoint || '';
    els.aiModel.value = cfg.model || '';
    els.aiTone.value = cfg.tone || 'dark_spicy';
    els.aiApikey.value = cfg.apiKey || '';
    els.aiTestStatus.className = 'ai-test-status';
    els.aiTestStatus.innerHTML = 'Dica: para Ollama local no navegador, inicie com <code>OLLAMA_ORIGINS=*</code>.';
    showScreen(els.screenAiConfig);
  }

  function applyAiFormToEngine() {
    const endpoint = els.aiEndpoint.value.trim();
    const isProxy = endpoint === '/api/ai';
    const isGemini = endpoint.includes('generativelanguage.googleapis.com');
    window.AIEngine.saveConfig({
      enabled: els.aiEnabledToggle.checked,
      provider: isProxy ? 'hiwaifu_proxy' : (isGemini ? 'gemini' : 'openai_compat'),
      endpoint,
      model: els.aiModel.value.trim(),
      tone: els.aiTone.value,
      apiKey: els.aiApikey.value.trim()
    });
    updateGadgetButtons();
  }

  async function handleCitizenChatSubmit(e) {
    e.preventDefault();
    const citizen = state.currentCitizen;
    if (!citizen || state.dayEnded) return;
    const question = els.citizenChatInput.value.trim();
    if (!question) return;

    els.citizenChatInput.value = '';
    els.citizenChatInput.disabled = true;
    els.btnChatSend.disabled = true;
    window.RetroAudio.playClick();

    showDialogue('CIDADÃO', '...', citizen.voicePitch);
    const reply = await window.AIEngine.chatWithCitizen(citizen, question);

    if (state.currentCitizen === citizen && !state.dayEnded) {
      const polyOptions = { menacing: citizen.isExtortionist };
      if (hasUpgrade('polygraph')) {
        const isLying = !citizen.isValid;
        window.RetroAudio.playPolygraph(isLying);
        polyOptions.polygraph = isLying ? 'lie' : 'truth';
      }
      const tag = window.AIEngine.isReady() ? 'CIDADÃO (🤖 IA)' : 'CIDADÃO';
      showDialogue(tag, reply, citizen.voicePitch, polyOptions);
      els.citizenChatInput.disabled = false;
      els.btnChatSend.disabled = false;
      els.citizenChatInput.focus();
    }
  }

  // --- MODO CELULAR CONFORTÁVEL (TOGGLE 📱 + ABAS GUICHÊ/MESA) ---
  let mobileMode = false;
  let mobileActiveTab = 'booth';

  function setMobileTab(tab) {
    mobileActiveTab = tab;
    document.body.classList.toggle('mobile-tab-booth', mobileMode && tab === 'booth');
    document.body.classList.toggle('mobile-tab-desk', mobileMode && tab === 'desk');
    if (els.tabMobileBooth) els.tabMobileBooth.classList.toggle('active', tab === 'booth');
    if (els.tabMobileDesk) els.tabMobileDesk.classList.toggle('active', tab === 'desk');
    if (els.mobileStatusMirror) {
      els.mobileStatusMirror.classList.toggle('hidden', !(mobileMode && tab === 'desk'));
    }
  }

  function requestAppFullscreen(enter) {
    try {
      if (enter) {
        const el = document.documentElement;
        if (!document.fullscreenElement) {
          if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
          else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
        }
      } else if (document.fullscreenElement) {
        if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      }
    } catch (_) {}
  }

  function setMobileMode(active, savePref = true, triggerFullscreen = false) {
    mobileMode = Boolean(active);
    document.body.classList.toggle('mobile-mode', mobileMode);
    if (els.mobileViewTabs) els.mobileViewTabs.classList.toggle('hidden', !mobileMode);
    if (els.btnMobileMode) {
      els.btnMobileMode.textContent = mobileMode ? '🖥️ PC' : '📱 CEL';
      els.btnMobileMode.classList.toggle('active-mobile', mobileMode);
    }
    setMobileTab(mobileActiveTab);
    updateGadgetButtons();
    if (triggerFullscreen) requestAppFullscreen(mobileMode);
    if (savePref) {
      try { localStorage.setItem('please_register_mobile_mode', mobileMode ? '1' : '0'); } catch (_) {}
    }
  }

  function initMobileMode() {
    let pref = null;
    try { pref = localStorage.getItem('please_register_mobile_mode'); } catch (_) {}
    if (pref === '1') setMobileMode(true, false);
    else if (pref === '0') setMobileMode(false, false);
    else setMobileMode(window.innerWidth <= 820, false);
  }

  // --- EVENT LISTENERS ---
  function initEvents() {
    els.btnNewGame.addEventListener('click', () => {
      window.RetroAudio.playClick();
      resetCareer();
      openMorningFlow();
    });

    els.btnContinueGame.addEventListener('click', () => {
      window.RetroAudio.playClick();
      const saved = loadSave();
      if (saved) {
        state.day = saved.day;
        state.money = saved.money;
        state.health = saved.health ?? 100;
        state.sanity = saved.sanity ?? 100;
        state.ammo = saved.ammo ?? 3;
        state.ink = saved.ink ?? 12;
        state.boughtUpgrades = Array.isArray(saved.boughtUpgrades) ? saved.boughtUpgrades : [];
        state.anomalousItems = Array.isArray(saved.anomalousItems) ? saved.anomalousItems : [];
        state.playerConditions = Array.isArray(saved.playerConditions) ? saved.playerConditions : [];
        updateSelfMirrorBadge();
        state.trinkets = Array.isArray(saved.trinkets) ? saved.trinkets : [];
        state.boothScars = Array.isArray(saved.boothScars) ? saved.boothScars : [];
        state.family = Array.isArray(saved.family) && saved.family.length ? saved.family : window.GameData.generateRandomFamily();
        state.rebelRep = saved.rebelRep ?? 0;
        state.totalBribesAccepted = saved.totalBribesAccepted ?? 0;
        state.totalKills = saved.totalKills ?? 0;
        if (saved.prevStats) state.prevStats = saved.prevStats;
      }
      openMorningFlow();
    });

    els.btnNewsContinue.addEventListener('click', () => {
      window.RetroAudio.playClick();
      openBriefing();
    });

    els.btnStartDay.addEventListener('click', () => {
      window.RetroAudio.playClick();
      startDay();
    });

    els.btnCallNext.addEventListener('click', callNextCitizen);
    els.btnInspect.addEventListener('click', () => setInspectMode(!state.inspectMode));
    els.btnInterrogate.addEventListener('click', interrogateCitizen);
    els.btnAskDoc.addEventListener('click', askMissingDoc);
    els.btnReturnDocs.addEventListener('click', returnDocuments);

    els.btnToggleDrawer.addEventListener('click', toggleGunDrawer);
    els.btnEquipGun.addEventListener('click', () => setGunArmed(!state.gunArmed));
    els.boothWindow.addEventListener('click', () => {
      if (state.gunArmed) fireGunAtBooth();
    });

    // Feixe da Lanterna de Inspeção seguindo o cursor/toque na escotilha
    els.boothWindow.addEventListener('pointermove', (e) => {
      if (state.flashlightMode) updateFlashlightBeam(e.clientX, e.clientY);
    });
    els.boothWindow.addEventListener('pointerdown', (e) => {
      if (state.flashlightMode) updateFlashlightBeam(e.clientX, e.clientY);
    });
    if (els.btnGadgetFlashlight) {
      els.btnGadgetFlashlight.addEventListener('click', toggleFlashlight);
    }
    if (els.btnGadgetHands) {
      els.btnGadgetHands.addEventListener('click', openHandsInspector);
    }
    if (els.btnCloseHands) {
      els.btnCloseHands.addEventListener('click', () => {
        window.RetroAudio.playClick();
        els.handsPanel.classList.add('hidden');
      });
    }
    if (els.btnGadgetPulse) {
      els.btnGadgetPulse.addEventListener('click', openPulseMonitor);
    }
    if (els.btnClosePulse) {
      els.btnClosePulse.addEventListener('click', () => {
        window.RetroAudio.playClick();
        els.pulsePanel.classList.add('hidden');
      });
    }
    if (els.btnGadgetFlash) {
      els.btnGadgetFlash.addEventListener('click', triggerCameraFlash);
    }
    if (els.btnGadgetUltrasound) {
      els.btnGadgetUltrasound.addEventListener('click', triggerUltrasound);
    }
    if (els.btnGadgetBreath) {
      els.btnGadgetBreath.addEventListener('click', triggerBreathTest);
    }
    if (els.btnGadgetSalt) {
      els.btnGadgetSalt.addEventListener('click', triggerSaltSpray);
    }
    if (els.btnGadgetVoice) {
      els.btnGadgetVoice.addEventListener('click', openVoiceSpectrogram);
    }
    if (els.btnCloseVoice) {
      els.btnCloseVoice.addEventListener('click', () => {
        window.RetroAudio.playClick();
        els.voicePanel.classList.add('hidden');
      });
    }
    if (els.btnGadgetRorschach) {
      els.btnGadgetRorschach.addEventListener('click', openRorschachTest);
    }
    if (els.btnCloseRorschach) {
      els.btnCloseRorschach.addEventListener('click', () => {
        window.RetroAudio.playClick();
        els.rorschachPanel.classList.add('hidden');
      });
    }
    if (els.btnCloseAdvTool) {
      els.btnCloseAdvTool.addEventListener('click', () => {
        window.RetroAudio.playClick();
        els.advToolPanel.classList.add('hidden');
      });
    }
    if (els.btnGadgetDental) els.btnGadgetDental.addEventListener('click', () => openAdvInspection('dental'));
    if (els.btnGadgetEyetrack) els.btnGadgetEyetrack.addEventListener('click', () => openAdvInspection('eye_track'));
    if (els.btnGadgetWater) els.btnGadgetWater.addEventListener('click', () => openAdvInspection('water_tray'));
    if (els.btnGadgetLighter) els.btnGadgetLighter.addEventListener('click', () => openAdvInspection('lighter'));
    if (els.btnGadgetThermal) els.btnGadgetThermal.addEventListener('click', () => openAdvInspection('thermal_cam'));
    if (els.btnGadgetMusicbox) els.btnGadgetMusicbox.addEventListener('click', () => openAdvInspection('music_box'));
    if (els.btnGadgetTimetest) els.btnGadgetTimetest.addEventListener('click', () => openAdvInspection('time_test'));
    if (els.btnGadgetGeiger) els.btnGadgetGeiger.addEventListener('click', () => openAdvInspection('geiger'));
    if (els.btnGadgetEmf) els.btnGadgetEmf.addEventListener('click', () => openAdvInspection('emf'));
    if (els.btnGadgetMirror) {
      els.btnGadgetMirror.addEventListener('click', openMirrorScanner);
    }
    if (els.btnCloseMirror) {
      els.btnCloseMirror.addEventListener('click', () => {
        window.RetroAudio.playClick();
        els.mirrorPanel.classList.add('hidden');
      });
    }
    if (els.btnGadgetBlood) {
      els.btnGadgetBlood.addEventListener('click', openBloodTestPanel);
    }
    if (els.btnCloseBlood) {
      els.btnCloseBlood.addEventListener('click', () => {
        window.RetroAudio.playClick();
        els.bloodPanel.classList.add('hidden');
      });
    }

    // Lanterna no mouse durante evento de APAGÃO
    els.deskPanel.addEventListener('mousemove', (e) => {
      if (els.blackoutOverlay.classList.contains('hidden')) return;
      const rect = els.deskPanel.getBoundingClientRect();
      els.blackoutOverlay.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      els.blackoutOverlay.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });

    if (els.btnMobileMode) {
      els.btnMobileMode.addEventListener('click', () => {
        window.RetroAudio.playClick();
        setMobileMode(!mobileMode, true, true);
      });
    }
    if (els.tabMobileBooth) {
      els.tabMobileBooth.addEventListener('click', () => {
        window.RetroAudio.playClick();
        setMobileTab('booth');
      });
    }
    if (els.tabMobileDesk) {
      els.tabMobileDesk.addEventListener('click', () => {
        window.RetroAudio.playClick();
        setMobileTab('desk');
      });
    }
    if (els.btnMobileInspect) {
      els.btnMobileInspect.addEventListener('click', () => {
        setInspectMode(!state.inspectMode);
        els.btnMobileInspect.classList.toggle('active', state.inspectMode);
      });
    }
    if (els.btnMobileReturn) {
      els.btnMobileReturn.addEventListener('click', () => {
        returnDocuments();
        if (mobileMode) setMobileTab('booth');
      });
    }
    if (els.btnGadgetGunQuick) {
      els.btnGadgetGunQuick.addEventListener('click', () => {
        window.RetroAudio.playDrawer();
        setGunArmed(!state.gunArmed);
      });
    }

    els.btnMusic.addEventListener('click', () => {
      const on = window.RetroAudio.toggleMusic();
      els.btnMusic.textContent = on ? 'AMB: ON' : 'AMB: OFF';
    });

    els.btnAudio.addEventListener('click', () => {
      const on = window.RetroAudio.toggle();
      els.btnAudio.textContent = on ? 'SFX: ON' : 'SFX: OFF';
      if (on) window.RetroAudio.playClick();
    });

    els.btnEndingContinue.addEventListener('click', () => {
      window.RetroAudio.playClick();
      openMorningFlow();
    });

    els.btnEndingRestart.addEventListener('click', () => {
      window.RetroAudio.playClick();
      resetCareer();
      openMorningFlow();
    });

    // Configuração de IA e Chat livre
    if (els.btnTitleAi) els.btnTitleAi.addEventListener('click', () => { window.RetroAudio.playClick(); openAiConfigModal(); });
    if (els.btnAiConfig) els.btnAiConfig.addEventListener('click', () => { window.RetroAudio.playClick(); openAiConfigModal(); });
    if (els.btnAiClose) els.btnAiClose.addEventListener('click', () => { window.RetroAudio.playClick(); showScreen(aiReturnScreen); });
    if (els.btnAiSave) els.btnAiSave.addEventListener('click', () => {
      window.RetroAudio.playMatchOk();
      applyAiFormToEngine();
      showScreen(aiReturnScreen);
    });
    if (els.btnAiTest) els.btnAiTest.addEventListener('click', async () => {
      applyAiFormToEngine();
      els.aiTestStatus.className = 'ai-test-status';
      els.aiTestStatus.textContent = 'Testando conexão com o agente de IA...';
      try {
        const res = await window.AIEngine.testConnection();
        els.aiTestStatus.className = 'ai-test-status ok';
        els.aiTestStatus.textContent = `✓ CONECTADO (${res.ms}ms): "${res.reply}"`;
      } catch (err) {
        els.aiTestStatus.className = 'ai-test-status err';
        els.aiTestStatus.textContent = `✕ FALHA: ${err.message}`;
      }
    });
    document.querySelectorAll('.ai-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.preset;
        const p = window.AIEngine.PRESETS[key];
        if (!p) return;
        window.RetroAudio.playClick();
        els.aiEndpoint.value = p.endpoint;
        els.aiModel.value = p.model;
        window.AIEngine.saveConfig({ preset: key, provider: p.provider });
      });
    });
    if (els.citizenChatForm) {
      els.citizenChatForm.addEventListener('submit', handleCitizenChatSubmit);
    }

    els.btnGadgetLuggage.addEventListener('click', openLuggageInspector);
    if (els.btnGadgetBelt) els.btnGadgetBelt.addEventListener('click', openBaggageBelt);
    if (els.btnBeltFalseBottom) {
      els.btnBeltFalseBottom.addEventListener('click', () => {
        const bag = state.currentBeltBag;
        if (!bag || bag.falseBottomChecked) return;
        bag.falseBottomChecked = true;
        els.beltFalseBottomWrap.classList.add('hidden');
        if (bag.falseBottomItem) {
          bag.items.push(bag.falseBottomItem);
          window.RetroAudio.playDiscrepancy();
          openBaggageBelt();
          setStatus(`<strong>🔒 FUNDO FALSO ABERTO:</strong> CONTRABANDO ESCONDIDO (${bag.falseBottomItem.name})! Clique em <strong>🚨 CONFISCAR</strong>!`, 'match-found');
        } else {
          window.RetroAudio.playMatchOk();
          setStatus('<strong>🔒 FUNDO FALSO VAZIO:</strong> Nenhum objeto escondido embaixo.', 'no-match');
        }
      });
    }
    if (els.btnBeltApprove) els.btnBeltApprove.addEventListener('click', () => resolveBeltBag(false));
    if (els.btnBeltConfiscate) els.btnBeltConfiscate.addEventListener('click', () => resolveBeltBag(true));
    els.btnCloseLuggage.addEventListener('click', () => {
      window.RetroAudio.playClick();
      els.luggagePanel.classList.add('hidden');
    });

    els.btnGadgetXray.addEventListener('click', openXRayScanner);
    els.btnCloseXray.addEventListener('click', () => {
      window.RetroAudio.playClick();
      els.xrayOverlay.classList.add('hidden');
    });

    els.btnGadgetUv.addEventListener('click', toggleUVLamp);
    els.btnGadgetScale.addEventListener('click', useFloorScale);
    els.btnGadgetFp.addEventListener('click', openFingerprintScanner);
    els.btnCloseFp.addEventListener('click', () => {
      window.RetroAudio.playClick();
      els.fpPanel.classList.add('hidden');
    });
    if (els.btnGadgetPhone) els.btnGadgetPhone.addEventListener('click', callEmployerPhone);
    if (els.btnClosePhone) els.btnClosePhone.addEventListener('click', () => {
      window.RetroAudio.playClick();
      els.phonePanel.classList.add('hidden');
    });
    if (els.btnGadgetThermo) els.btnGadgetThermo.addEventListener('click', useThermometer);
    if (els.btnGadgetCivic) els.btnGadgetCivic.addEventListener('click', runCivicTest);
    if (els.btnGadgetCrank) els.btnGadgetCrank.addEventListener('click', crankGenerator);
    els.btnGadgetGuard.addEventListener('click', callGuard);

    els.btnHelp.addEventListener('click', () => {
      window.RetroAudio.playClick();
      const helpList = document.getElementById('help-list');
      if (helpList) {
        const items = [
          '<strong>PRÓXIMO!</strong> chama o sujeito da névoa. Arraste os documentos pela mesa para comparar.',
          '<strong>🔦 LANTERNA [F]</strong> ilumina a escotilha — passe o feixe sobre o rosto, pescoço e gola para revelar <strong>tentáculos, doenças/esporos, brânquias, costuras ou olhos ocultos</strong>!',
          '<strong>CONFERIR [Espaço]</strong> cruza dois campos suspeitos (ex.: Validade + Data, Nome no Passe + Ficha).',
          'Consulte o <strong>📘 MANUAL [M]</strong> para conferir as normas vigentes de hoje.',
          'Abra os <strong>CARIMBOS [C]</strong>, carimbe <strong>HUMANO</strong> ou <strong>ANOMALIA</strong> e clique em <strong>DEVOLVER</strong>.'
        ];
        if (state.day >= 2) items.push('<strong>🚨 GUARDA:</strong> Acione contra extorsionários violentos ou contrabando grave.');
        if (hasUpgrade('gun_drawer')) items.push('<strong>🔫 GAVETA [G]:</strong> Se um criminoso puxar a arma, abra a gaveta, saque o revólver e clique nele antes do tempo acabar!');
        if (hasUpgrade('uv')) items.push('<strong>🔦 LUZ UV [U]:</strong> Revela marcas d’água ocultas no RG e segredos em tinta invisível nos bilhetes.');
        if (hasUpgrade('luggage')) items.push('<strong>💼 MALA:</strong> Quando aparecer o selo <em>COM MALA</em>, vasculhe a bagagem por contrabando.');
        if (hasUpgrade('phone')) items.push('<strong>☎️ LIGAR:</strong> Ligue para o local de trabalho declarado para checar se o cidadão trabalha lá mesmo.');
        helpList.innerHTML = items.map(t => `<li>${t}</li>`).join('');
      }
      showScreen(els.screenHelp);
    });

    els.btnCloseHelp.addEventListener('click', () => {
      window.RetroAudio.playClick();
      showScreen(null);
    });

    if (els.btnToggleTrinkets) {
      els.btnToggleTrinkets.addEventListener('click', () => {
        window.RetroAudio.playDrawer();
        els.trinketsDrawerPanel.classList.toggle('hidden');
        if (!els.trinketsDrawerPanel.classList.contains('hidden')) renderTrinketsDrawer();
      });
    }
    if (els.btnCloseTrinkets) {
      els.btnCloseTrinkets.addEventListener('click', () => {
        window.RetroAudio.playClick();
        els.trinketsDrawerPanel.classList.add('hidden');
      });
    }
    if (els.btnSelfMirror) {
      els.btnSelfMirror.addEventListener('click', () => {
        window.RetroAudio.playClick();
        els.selfMirrorPanel.classList.toggle('hidden');
        if (!els.selfMirrorPanel.classList.contains('hidden')) renderSelfMirrorPanel();
      });
    }
    if (els.btnCloseSelfMirror) {
      els.btnCloseSelfMirror.addEventListener('click', () => {
        window.RetroAudio.playClick();
        els.selfMirrorPanel.classList.add('hidden');
      });
    }
    if (els.btnTreatSelf) {
      els.btnTreatSelf.addEventListener('click', () => {
        if (state.money < 35 || state.playerConditions.length === 0) return;
        state.money -= 35;
        const curedId = state.playerConditions.shift();
        const def = PLAYER_CONDITION_DEFS[curedId];
        window.RetroAudio.playBuy();
        updateSelfMirrorBadge();
        updateHUD();
        saveProgress();
        renderSelfMirrorPanel();
        setStatus(`<strong>💊 TRATAMENTO APLICADO:</strong> ${def ? def.name : 'Condição'} curada (-R$ 35)!`, 'no-match');
      });
    }

    els.btnToggleManual.addEventListener('click', () => {
      window.RetroAudio.playPaperPick();
      els.manualBook.classList.toggle('hidden');
      if (!els.manualBook.classList.contains('hidden')) renderManualContent();
    });

    els.btnCloseManual.addEventListener('click', () => {
      window.RetroAudio.playClick();
      els.manualBook.classList.add('hidden');
    });

    document.querySelectorAll('.manual-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        window.RetroAudio.playPaperPick();
        state.manualTab = btn.dataset.tab;
        renderManualContent();
      });
    });

    els.btnToggleStamps.addEventListener('click', () => {
      window.RetroAudio.playClick();
      els.stampTray.classList.toggle('open');
    });

    els.btnStampApprove.addEventListener('click', () => stampForm('approve'));
    els.btnStampDeny.addEventListener('click', () => stampForm('deny'));

    const recalcBills = () => {
      const payFood = !els.chkPayFood || els.chkPayFood.checked;
      const payHeat = !els.chkPayHeat || els.chkPayHeat.checked;
      state.money = state.endDayBaseNet - (payFood ? state.pendingFoodCost : 0) - (payHeat ? state.pendingHeatCost : 0);
      els.ledgerTotal.textContent = `R$ ${state.money}`;
      updateHUD();
      renderShop();
    };
    if (els.chkPayFood) els.chkPayFood.addEventListener('change', recalcBills);
    if (els.chkPayHeat) els.chkPayHeat.addEventListener('change', recalcBills);

    els.btnNextDay.addEventListener('click', () => {
      window.RetroAudio.playClick();
      if (state.money < 0) {
        triggerEnding('bankrupt');
        return;
      }
      // Crises familiares deixadas sem resposta contam como ignoradas!
      state.familyCrisesToday.forEach(c => {
        if (!c.resolved) {
          c.resolved = true;
          c.paid = false;
          const m = state.family.find(x => x.id === c.memberId);
          if (m && !m.lost) {
            m.comfort = Math.max(0, m.comfort - 25);
            if (m.comfort <= 0) m.lost = true;
          }
        }
      });
      if (els.chkPayFood && !els.chkPayFood.classList.contains('hidden') && !els.chkPayFood.checked) {
        state.health = Math.max(5, state.health - 15);
        state.family.forEach(m => { if (!m.lost) m.comfort = Math.max(0, m.comfort - 15); });
      }
      if (els.chkPayHeat && els.ledgerHeatRow && !els.ledgerHeatRow.classList.contains('hidden') && !els.chkPayHeat.checked) {
        state.sanity = Math.max(5, state.sanity - 15);
        state.family.forEach(m => { if (!m.lost) m.comfort = Math.max(0, m.comfort - 15); });
      }
      saveProgress();
      openMorningFlow();
    });

    els.btnRestartFromEnd.addEventListener('click', () => {
      window.RetroAudio.playClick();
      resetCareer();
      openMorningFlow();
    });

    window.addEventListener('keydown', (e) => {
      const anyModalOpen = document.querySelector('.modal-screen.active');
      if (anyModalOpen) return;
      const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.code === 'Space') {
        e.preventDefault();
        setInspectMode(!state.inspectMode);
      } else if (e.key === 'm' || e.key === 'M') {
        els.btnToggleManual.click();
      } else if (e.key === 'c' || e.key === 'C') {
        els.btnToggleStamps.click();
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFlashlight();
      } else if (e.key === 'h' || e.key === 'H') {
        openHandsInspector();
      } else if (e.key === 'p' || e.key === 'P') {
        openPulseMonitor();
      } else if (e.key === 'v' || e.key === 'V') {
        triggerCameraFlash();
      } else if (e.key === 's' || e.key === 'S') {
        triggerUltrasound();
      } else if (e.key === 'b' || e.key === 'B') {
        triggerBreathTest();
      } else if (e.key === 'k' || e.key === 'K') {
        triggerSaltSpray();
      } else if (e.key === 'o' || e.key === 'O') {
        openVoiceSpectrogram();
      } else if (e.key === 'r' || e.key === 'R') {
        openRorschachTest();
      } else if (e.key === 'e' || e.key === 'E') {
        openMirrorScanner();
      } else if (e.key === 't' || e.key === 'T') {
        openBloodTestPanel();
      } else if (e.key === 'u' || e.key === 'U') {
        toggleUVLamp();
      } else if (e.key === 'g' || e.key === 'G') {
        toggleGunDrawer();
      } else if (hasUpgrade('turbo_stamp') && e.key === '1') {
        stampForm('approve');
      } else if (hasUpgrade('turbo_stamp') && e.key === '2') {
        stampForm('deny');
      }
    });

    bindInspectables(document);
  }

  function init() {
    initEvents();
    initMobileMode();
    if (window.AIEngine && window.AIEngine.probeLocalProxy) {
      window.AIEngine.probeLocalProxy(() => updateGadgetButtons());
    }
    const params = new URLSearchParams(window.location.search);
    const paramDay = parseInt(params.get('day'), 10);
    if (!isNaN(paramDay) && paramDay >= 1) {
      state.day = paramDay;
      const paramMoney = parseInt(params.get('money'), 10);
      if (!isNaN(paramMoney)) state.money = paramMoney;
      openMorningFlow();
      updateHUD();
      return;
    }

    const saved = loadSave();
    if (saved && saved.day > 1) {
      els.savedDayNum.textContent = saved.day;
      els.btnContinueGame.classList.remove('hidden');
    }
    updateHUD();
  }

  init();
})();

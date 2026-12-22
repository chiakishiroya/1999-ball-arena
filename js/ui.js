/* === MODULE: UI CONTROLLER, ROUTING, NON-REPEATING POOL & GAME LOOP === */

const els = {};
let rafId = null;
let lastTs = 0;

function bindDom() {
  const ids = [
    'loadingScreen', 'loadingProgressFill', 'loadingProgressPct', 'loadingProgressCount', 'loadingStatusText', 'appShell',
    'brandHomeBtn', 'headerScorePill', 'headerDotsPlayer', 'headerDotsAi',
    'headerHomeBtn', 'headerSettingsBtn', 'homeSettingsBtn', 'resetMatchBtn',
    'settingsModal', 'settingsCloseBtn',
    'bgmToggleBtn', 'bgmVolumeRange', 'bgmVolumeVal', 'bgmDropdown', 'bgmDropdownBtn', 'bgmDropdownLabel', 'bgmDropdownMenu',
    'sfxToggleBtn', 'sfxVolumeRange', 'sfxVolumeVal',
    'homeView', 'goBattleBtn', 'goCodexBtn', 'homeAvatarRibbon',
    'modeView', 'modeBackHomeBtn',
    'codexView', 'codexCountBadge', 'codexBackHomeBtn', 'codexGoBattleBtn', 'codexGrid',
    'codexSearchInput', 'codexSearchClearBtn', 'codexSearchMeta',
    'selectView', 'selectRoundBadge', 'selectTitle', 'selectScoreGroup',
    'selectDotsPlayer', 'selectDotsAi', 'selectBackModeBtn',
    'draftSlotsBar', 'draftBlueSlots', 'draftRedSlots',
    'charGrid', 'selectRuleHint', 'skipDraftBtn', 'confirmSelectBtn',
    'arenaView', 'hudPlayerCol', 'hudAiCol', 'hudRoundText', 'hudTimerText', 'hudPhaseText',
    'aimBanner', 'launchBtn', 'arenaCanvas',
    'resultOverlay', 'overlayBadge', 'overlayTitle', 'overlayDesc', 'overlayStats', 'overlayActionBtn',
    'battleStatusLine',
    'detailModal', 'detailCloseBtn', 'detailPrevBtn', 'detailNextBtn',
    'detailImg', 'detailFullImg', 'detailName', 'detailTag', 'detailHp', 'detailCol', 'detailSpd', 'detailSkillDesc',
    'detailSkinPanel', 'detailSkinStatus', 'detailModePortraitBtn', 'detailModeL2dBtn', 'detailSkinTabs',
    'settlementView', 'settlementBadge', 'settlementTitle', 'settlementDesc',
    'settlementModePill', 'settlementDurationPill',
    'settlementMvpCol', 'mvpTeamBadge', 'mvpPortraitImg', 'mvpName', 'mvpAlivePill', 'mvpSubline', 'mvpHighlights',
    'settlementBlueTotals', 'settlementBlueList', 'settlementRedTotals', 'settlementRedList',
    'settlementActions',
    'arenaStageRow', 'trainingStatsPanel', 'trainingConsolePanel',
    'trElapsedVal', 'trDpsVal', 'trTotalDmgVal', 'trHpsVal', 'trTotalHealVal', 'trResetStatsBtn',
    'trDummyHpInput', 'trApplyHpBtn', 'trRepositionBtn',
    'trDummyMoveToggle', 'trSpeedWrap', 'trDummySpeedRange', 'trDummySpeedVal',
    'trDummyColToggle', 'trDummyColWrap', 'trDummyColRange', 'trDummyColInput', 'trDummyColVal',
    'trEnvEffectToggle', 'trEnvEffectWrap', 'trEnvModeDmgBtn', 'trEnvModeHealBtn',
    'trEnvRateLabel', 'trEnvRateVal', 'trEnvRateRange', 'trEnvRateInput',
    'trCharSelect', 'trResetCdBtn', 'trFullHealBtn', 'trPauseBtn'
  ];
  ids.forEach(id => { els[id] = document.getElementById(id); });
}

function setActiveView(v) {
  state.view = v;
  ['home', 'mode', 'codex', 'select', 'arena', 'settlement'].forEach(name => {
    if (els[name + 'View']) els[name + 'View'].classList.toggle('hidden', name !== v);
  });
  const inBattle = (v === 'select' || v === 'arena');
  const showScore = (v === 'select' || v === 'arena' || v === 'settlement') && !isDraftMode() && !isTrainingMode();
  els.headerHomeBtn.classList.toggle('hidden', v === 'home');
  if (els.headerSettingsBtn) els.headerSettingsBtn.classList.toggle('hidden', v === 'home');
  els.resetMatchBtn.classList.toggle('hidden', !inBattle);
  els.headerScorePill.classList.toggle('hidden', !showScore);
  if (v !== 'arena') {
    stopLoop();
    state.training.paused = false;
  }
  if (v === 'home' || v === 'mode' || v === 'select' || v === 'arena') {
    if (typeof BGM !== 'undefined' && typeof BGM.stopStinger === 'function') {
      BGM.stopStinger(true);
    }
  }
}

function renderScoreDots() {
  const fillDots = (container, count, cls) => {
    container.innerHTML = '';
    for (let i = 0; i < 2; i++) {
      const d = document.createElement('span');
      d.className = 'score-dot' + (i < count ? ' ' + cls : '');
      container.appendChild(d);
    }
  };
  fillDots(els.headerDotsPlayer, state.playerWins, 'win-player');
  fillDots(els.headerDotsAi, state.aiWins, 'win-ai');
  fillDots(els.selectDotsPlayer, state.playerWins, 'win-player');
  fillDots(els.selectDotsAi, state.aiWins, 'win-ai');
}

// ---- Home & Codex & Detail Modal ----
function renderHomeRibbon() {
  els.homeAvatarRibbon.innerHTML = '';
  CHARACTERS.slice(0, 12).forEach(ch => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ribbon-token';
    btn.dataset.charId = ch.id;
    btn.title = ch.name;
    btn.innerHTML = `<img src="${AVATARS[ch.id]}" alt="${ch.name}" />`;
    btn.addEventListener('click', () => { SFX.click(); openDetailModal(ch.id); });
    els.homeAvatarRibbon.appendChild(btn);
  });
}

// Pinyin syllables for all 50 playable characters (including common polyphones & aliases)
const CHAR_PINYIN = {
  nautika:      [['nuo', 'di', 'ka']],
  beryl:        [['bei', 'li', 'er']],
  aknight:      [['wei', 'xiu', 'kai']],
  sotheby:      [['su', 'fu', 'bi']],
  druvis:       [['hu', 'ji', 'sheng']],
  char37:       [['37'], ['san', 'shi', 'qi']],
  lucy:         [['lu', 'xi']],
  isolde:       [['yi', 'suo', 'er', 'de']],
  rhiannon:     [['xiao', 'rui', 'an', 'nong']],
  charJ:        [['j']],
  ulrich:       [['wu', 'er', 'li', 'xi']],
  corvus:       [['gao', 'si', 'niao']],
  semmelweis:   [['sai', 'mei', 'er', 'wei', 'si']],
  greyblue:     [['hui', 'diao', 'lan'], ['hui', 'tiao', 'lan']],
  enigma:       [['ya', 'mi']],
  mercuria:     [['huan', 'zhuang', 'shui', 'xing']],
  hedone:       [['he', 'duo', 'nie']],
  spathodea:    [['ke', 'ran', 'dian']],
  kakania:      [['ka', 'ka', 'ni', 'ya']],
  hissabeth:    [['leng', 'zhou', 'liu'], ['leng', 'zhou', '6']],
  peshta:       [['pei', 'shi', 'ta']],
  rubuska:      [['ye', 'shu', 'mei']],
  charon:       [['ka', 'rong']],
  lorenz:       [['luo', 'lun', 'zi', 'hu', 'die']],
  voyager:      [['yuan', 'lv'], ['yuan', 'lu']],
  marianna:     [['ma', 'li', 'an', 'na']],
  drake:        [['de', 'lei', 'ke']],
  marcus:       [['ma', 'ku', 'si']],
  chengheguang: [['cheng', 'he', 'guang']],
  aisling:      [['ai', 'si', 'lin']],
  cooper:       [['ku', 'po', 'hua', 'huan']],
  bozeti:       [['bo', 'ze', 'di']],
  charlie:      [['xia', 'li']],
  liangyue:     [['liang', 'yue']],
  lusijian:     [['lu', 'si', 'jian']],
  evelyn:       [['yi', 'fu', 'lin']],
  jiuniangzi:   [['qu', 'niang']],
  dikke:        [['pa', 'mi', 'ai']],
  twins:        [['shuang', 'sheng', 'wu', 'ling']],
  marsha:       [['ma', 'er', 'sha']],
  recoleta:     [['xu', 'gou', 'ji']],
  silver_eagle: [['yin', 'zhuang', 'xiao', 'chun', 'que', 'er']],
  narcissus:    [['na', 'xi', 'suo', 'si']],
  igor:         [['yi', 'ge', 'er']],
  medpocket:    [['tu', 'mao', 'shou', 'dai']],
  moldir:       [['mo', 'li', 'de', 'er']],
  nameless:     [['wu', 'ming', 'zhe']],
  echosong:     [['hui', 'sheng', 'yao']],
  bkornblume:   [['bo', 'lin', 'yi', 'dong'], ['bai', 'lin', 'yi', 'dong']],
  sonetto:      [['shi', 'si', 'hang', 'shi'], ['shi', 'si', 'xing', 'shi'], ['14', 'hang', 'shi']]
};

let codexSearchQuery = '';

function escapeHtmlText(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function matchSyllablesFrom(syllables, sylIdx, query, qPos) {
  if (qPos >= query.length) return true;
  if (sylIdx >= syllables.length) return false;
  const syl = syllables[sylIdx];
  const rem = query.slice(qPos);

  // Full syllable match or prefix match at the end of query
  if (syl.startsWith(rem)) return true;
  if (rem.startsWith(syl)) {
    if (matchSyllablesFrom(syllables, sylIdx + 1, query, qPos + syl.length)) return true;
  }
  // Initial-letter match for this syllable
  if (rem[0] === syl[0]) {
    if (matchSyllablesFrom(syllables, sylIdx + 1, query, qPos + 1)) return true;
  }
  return false;
}

function matchCharacterSearch(ch, rawQuery) {
  const q = String(rawQuery || '').trim().toLowerCase().replace(/[\s\-_'’·]/g, '');
  if (!q) return true;

  // 1. Chinese / display name match
  if (ch.name.toLowerCase().replace(/\s+/g, '').includes(q)) return true;

  // 2. Pinyin full / initials / mixed syllable-prefix match
  const variants = CHAR_PINYIN[ch.id] || [];
  for (const syllables of variants) {
    const fullPy = syllables.join('');
    if (fullPy.includes(q)) return true;
    const initials = syllables.map(s => s[0]).join('');
    if (initials.includes(q)) return true;
    for (let i = 0; i < syllables.length; i++) {
      if (matchSyllablesFrom(syllables, i, q, 0)) return true;
    }
  }

  return false;
}

function renderCodex() {
  const rawQuery = codexSearchQuery || '';
  const trimmed = rawQuery.trim();
  const filtered = CHARACTERS.filter(ch => matchCharacterSearch(ch, rawQuery));

  els.codexCountBadge.textContent = `全员图鉴 · 共 ${CHARACTERS.length} 位角色`;
  if (els.codexSearchClearBtn) {
    els.codexSearchClearBtn.classList.toggle('hidden', !rawQuery);
  }
  if (els.codexSearchMeta) {
    els.codexSearchMeta.textContent = trimmed
      ? `匹配 ${filtered.length} / ${CHARACTERS.length} 位角色`
      : `共 ${CHARACTERS.length} 位角色`;
  }

  els.codexGrid.innerHTML = '';
  if (filtered.length === 0) {
    els.codexGrid.innerHTML = `
      <div class="codex-empty-state">
        未找到匹配「<b>${escapeHtmlText(trimmed)}</b>」的角色<br />
        试试输入中文名、全拼（如 <b>nuodika</b>）或首字母（如 <b>ndk</b>）
      </div>
    `;
    return;
  }

  filtered.forEach(ch => {
    const card = document.createElement('div');
    card.className = 'char-card';
    card.dataset.charId = ch.id;
    card.innerHTML = `
      <div class="card-avatar"><img src="${AVATARS[ch.id]}" alt="${ch.name}" /></div>
      <div class="card-name">${ch.name}</div>
      <span class="card-tag">${ch.tag}</span>
      <div class="card-stats">
        <div class="stat-mini"><span class="k">生命</span><span class="v tabular-nums">${ch.hp}</span></div>
        <div class="stat-mini"><span class="k">碰撞</span><span class="v tabular-nums">${ch.collisionDmg}</span></div>
        <div class="stat-mini"><span class="k">移速</span><span class="v tabular-nums">${ch.speedCells}</span></div>
      </div>
      <div class="card-short-skill">${ch.shortSkill}</div>
    `;
    card.addEventListener('click', () => { SFX.click(); openDetailModal(ch.id); });
    els.codexGrid.appendChild(card);
  });
}

function syncCharacterSkinInDom(charId) {
  const src = AVATARS[charId];
  if (!src) return;
  const targets = [
    els.codexGrid,
    els.homeAvatarRibbon,
    els.charGrid,
    els.draftBlueSlots,
    els.draftRedSlots
  ];
  targets.forEach(container => {
    if (!container) return;
    container.querySelectorAll(`[data-char-id="${charId}"] img`).forEach(img => {
      img.src = src;
    });
  });
}

function renderDetailSkins(charId) {
  const ch = CHAR_MAP[charId];
  if (!ch) return;
  const hasMgr = typeof SkinManager !== 'undefined';
  const skins = hasMgr ? SkinManager.getCharacterSkins(charId) : [];
  const sel = hasMgr ? SkinManager.getActiveSelection(charId) : {
    skinIndex: 0, skin: null, mode: 'portrait', hasL2d: false,
    avatarSrc: AVATARS[charId], fullSrc: FULL_ART[charId] || AVATARS[charId]
  };

  els.detailImg.src = sel.avatarSrc || AVATARS[charId];
  els.detailImg.alt = ch.name;
  if (els.detailFullImg) {
    els.detailFullImg.src = sel.fullSrc || FULL_ART[charId] || AVATARS[charId];
    els.detailFullImg.alt = `${ch.name} · ${sel.skin ? sel.skin.name : '立绘'}`;
    els.detailFullImg.classList.toggle('is-l2d', sel.mode === 'l2d');
  }

  if (!els.detailSkinPanel) return;
  els.detailSkinPanel.classList.toggle('hidden', skins.length === 0);
  if (!skins.length) return;

  const modeLabel = sel.mode === 'l2d' ? 'L2D' : '立绘';
  if (els.detailSkinStatus) {
    els.detailSkinStatus.textContent = `${sel.skin.name} · ${modeLabel}`;
  }
  if (els.detailModePortraitBtn) {
    els.detailModePortraitBtn.classList.toggle('is-active', sel.mode === 'portrait');
  }
  if (els.detailModeL2dBtn) {
    els.detailModeL2dBtn.classList.toggle('is-active', sel.mode === 'l2d');
    els.detailModeL2dBtn.disabled = !sel.hasL2d;
    els.detailModeL2dBtn.title = sel.hasL2d ? '切换为 L2D 版本' : '该皮肤暂无 L2D 版本';
  }

  if (els.detailSkinTabs) {
    els.detailSkinTabs.innerHTML = '';
    skins.forEach((sk, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'detail-skin-tab' + (idx === sel.skinIndex ? ' is-active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', idx === sel.skinIndex ? 'true' : 'false');
      const thumbSrc = (sel.mode === 'l2d' && sk.lAvatar) ? sk.lAvatar : sk.pAvatar;
      btn.innerHTML = `<img class="detail-skin-thumb" src="${thumbSrc}" alt="${escapeHtmlText(sk.name)}" loading="lazy" /><span>${escapeHtmlText(sk.name)}</span>`;
      btn.addEventListener('click', () => {
        SFX.click();
        SkinManager.setCharacterSkin(charId, idx, sel.mode);
        renderDetailSkins(charId);
        syncCharacterSkinInDom(charId);
      });
      els.detailSkinTabs.appendChild(btn);
    });
  }
}

function openDetailModal(charId) {
  const ch = CHAR_MAP[charId];
  if (!ch) return;
  state.detailCharId = charId;
  els.detailName.textContent = ch.name;
  els.detailTag.textContent = ch.tag;
  els.detailHp.textContent = String(ch.hp);
  els.detailCol.textContent = String(ch.collisionDmg);
  els.detailSpd.textContent = `${ch.speedCells} 格/秒`;
  els.detailSkillDesc.textContent = ch.detailSkill;
  renderDetailSkins(charId);
  els.detailModal.classList.remove('hidden');
}

function closeDetailModal() {
  els.detailModal.classList.add('hidden');
}

// ---- Selection & Draft Flow ----
function drawUnusedChoices(count) {
  // Prefer characters NOT used/selected in previous rounds of this match
  const unused = CHARACTERS.filter(c => !state.usedCharIds.has(c.id));
  const shuffle = arr => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const primary = shuffle(unused);
  if (primary.length >= count) return primary.slice(0, count);
  const fallback = shuffle(CHARACTERS.filter(c => state.usedCharIds.has(c.id)));
  return primary.concat(fallback).slice(0, count);
}

function resetFullMatch() {
  state.round = 1;
  state.playerWins = 0;
  state.aiWins = 0;
  state.usedCharIds = new Set();
  showSelectView();
}

function showSelectView() {
  GRID_CELLS = is2v2Mode() ? 10 : 8;
  state.maxRounds = isDraftMode() ? 1 : 3;
  setActiveView('select');
  state.phase = 'select';
  state.selectedPlayerIds = [];
  state.selectedAiIds = [];
  state.draftStep = 0;
  state.draftPendingId = null;

  if (!isDraftMode() && !isTrainingMode()) {
    const drawCount = is2v2Mode() ? 5 : 3;
    state.roundChoices = drawUnusedChoices(drawCount);
    if (!is2v2Mode() && state.roundChoices.length > 0) {
      state.selectedPlayerIds = [state.roundChoices[0].id];
    }
  }
  els.resultOverlay.classList.add('hidden');
  renderScoreDots();
  renderSelectScreen();
}

function renderDraftSlots() {
  const show = (isDraftMode() || is2v2Mode()) && !isTrainingMode();
  els.draftSlotsBar.classList.toggle('hidden', !show);
  if (!show) return;
  const count = is2v2Mode() ? 2 : 1;
  const build = (container, ids, emptyTxt, filledCls) => {
    container.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const ch = ids[i] ? CHAR_MAP[ids[i]] : null;
      const chip = document.createElement('div');
      chip.className = 'slot-chip' + (ch ? ' ' + filledCls : '');
      if (ch) chip.dataset.charId = ch.id;
      chip.innerHTML = ch
        ? `<img src="${AVATARS[ch.id]}" alt="${ch.name}" /><span>${ch.name}</span>`
        : `<span>${emptyTxt}${count > 1 ? ' ' + (i + 1) : ''}</span>`;
      container.appendChild(chip);
    }
  };
  build(els.draftBlueSlots, state.selectedPlayerIds, '蓝方待选', 'filled-blue');
  build(els.draftRedSlots, isDraftMode() ? state.selectedAiIds : [], isDraftMode() ? '红方待选' : '人机随机', 'filled-red');
}

function renderSelectScreen() {
  const draft = isDraftMode();
  const training = isTrainingMode();
  const two = is2v2Mode();
  const needCount = two ? 2 : 1;

  els.selectScoreGroup.classList.toggle('hidden', draft || training);
  els.skipDraftBtn.classList.toggle('hidden', !(draft || training));
  renderDraftSlots();

  if (training) {
    els.selectRoundBadge.textContent = '测试模式 · 自由选人';
    els.selectTitle.textContent = '选择 1 位测试角色进入木桩场地';
    els.selectRuleHint.textContent = '进入场地后点击任意位置放置测试木桩，支持调整木桩生命/移动与实时查看 DPS 及治疗量。';
    els.charGrid.className = 'char-grid-draft';
    els.confirmSelectBtn.textContent = '进入测试场地 →';
  } else if (draft) {
    const turnTeam = getDraftTurnTeam();
    const totalSteps = two ? 4 : 2;
    const turnName = turnTeam === 'player' ? '蓝方' : '红方';
    els.selectRoundBadge.textContent = `${two ? '2v2 自选模式' : '1v1 自选模式'} · 第 ${state.draftStep + 1} / ${totalSteps} 步`;
    els.selectTitle.textContent = two
      ? `交替选人：请为 ${turnName} 选择 1 位出战角色`
      : (turnTeam === 'player' ? '蓝方：从全部角色中任选 1 位' : '红方：从剩余角色中指定 1 位');
    els.selectRuleHint.textContent = two
      ? '10×10 场地四角出生，蓝红交替各选 2 位（蓝1→红1→蓝2→红2），不可重复；自选网格仅展示头像与名称。'
      : '8×8 场地单局定胜负，同一角色不可重复；自选网格仅展示头像与名称。';
    els.charGrid.className = 'char-grid-draft';
    els.confirmSelectBtn.textContent = state.draftStep + 1 >= totalSteps ? '确认并开战 →' : `确认${turnName}选择 →`;
  } else {
    els.selectRoundBadge.textContent = `第 ${state.round} 轮 / 共 ${state.maxRounds} 轮 · ${two ? '2v2 传统 · 五选二' : '1v1 传统 · 三选一'}`;
    els.selectTitle.textContent = two
      ? `选择本轮出战的 2 位角色（已选 ${state.selectedPlayerIds.length}/2）`
      : '选择本轮出战角色';
    els.selectRuleHint.textContent = '本轮候选均来自此前未选择或使用过的角色；点击卡片「详情」可查看精确数值。';
    els.charGrid.className = two ? 'char-grid-5' : 'char-grid-3';
    els.confirmSelectBtn.textContent = '确认出战 →';
  }

  els.charGrid.innerHTML = '';
  const list = (draft || training) ? CHARACTERS : state.roundChoices;
  const taken = new Set([...state.selectedPlayerIds, ...state.selectedAiIds]);

  list.forEach(ch => {
    if (draft || training) {
      // Spec: 自选模式下仅显示角色头像与名称
      const locked = taken.has(ch.id);
      const isSelected = state.draftPendingId === ch.id;
      const card = document.createElement('button');
      card.type = 'button';
      card.dataset.charId = ch.id;
      card.className = `draft-card${isSelected ? ' selected' : ''}${locked ? ' locked' : ''}`;
      card.innerHTML = `
        <div class="draft-avatar"><img src="${AVATARS[ch.id]}" alt="${ch.name}" /></div>
        <div class="draft-name">${ch.name}</div>
      `;
      card.addEventListener('click', () => {
        if (locked) return;
        SFX.click();
        state.draftPendingId = ch.id;
        renderSelectScreen();
      });
      els.charGrid.appendChild(card);
    } else {
      const isSelected = state.selectedPlayerIds.includes(ch.id);
      const card = document.createElement('div');
      card.dataset.charId = ch.id;
      card.className = `char-card${isSelected ? ' selected' : ''}`;
      card.innerHTML = `
        <div class="card-avatar"><img src="${AVATARS[ch.id]}" alt="${ch.name}" /></div>
        <div class="card-name">${ch.name}</div>
        <span class="card-tag">${ch.tag}</span>
        <div class="card-stats">
          <div class="stat-mini"><span class="k">生命</span><span class="v tabular-nums">${ch.hp}</span></div>
          <div class="stat-mini"><span class="k">碰撞</span><span class="v tabular-nums">${ch.collisionDmg}</span></div>
          <div class="stat-mini"><span class="k">移速</span><span class="v tabular-nums">${ch.speedCells}</span></div>
        </div>
        <div class="card-short-skill">${ch.shortSkill}</div>
        <button type="button" class="card-detail-btn">查看详情</button>
      `;
      card.querySelector('.card-detail-btn').addEventListener('click', e => {
        e.stopPropagation();
        SFX.click();
        openDetailModal(ch.id);
      });
      card.addEventListener('click', () => {
        SFX.click();
        if (!two) {
          state.selectedPlayerIds = [ch.id];
        } else {
          const idx = state.selectedPlayerIds.indexOf(ch.id);
          if (idx >= 0) state.selectedPlayerIds.splice(idx, 1);
          else {
            if (state.selectedPlayerIds.length >= 2) state.selectedPlayerIds.shift();
            state.selectedPlayerIds.push(ch.id);
          }
        }
        renderSelectScreen();
      });
      els.charGrid.appendChild(card);
    }
  });

  els.confirmSelectBtn.disabled = (draft || training) ? !state.draftPendingId : (state.selectedPlayerIds.length !== needCount);
}

// ---- Arena Lifecycle & HUD ----
function resizeCanvas() {
  const frame = els.arenaCanvas.parentElement;
  if (!frame) return;
  const size = Math.max(260, Math.floor(frame.getBoundingClientRect().width - 12));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const oldSize = state.arenaSize || size;
  state.arenaSize = size;
  state.cellSize = size / GRID_CELLS;
  els.arenaCanvas.width = Math.round(size * dpr);
  els.arenaCanvas.height = Math.round(size * dpr);
  const ctx = els.arenaCanvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  if (oldSize > 0 && oldSize !== size && state.balls.length > 0) {
    const scale = size / oldSize;
    state.balls.forEach(b => { b.x *= scale; b.y *= scale; b.vx *= scale; b.vy *= scale; b.radius = state.cellSize * 0.5; });
    state.summons.forEach(s => { s.x *= scale; s.y *= scale; s.vx *= scale; s.vy *= scale; s.radius *= scale; });
    state.clones.forEach(cl => { cl.x *= scale; cl.y *= scale; cl.vx *= scale; cl.vy *= scale; cl.radius = state.cellSize * 0.5; });
  }
}

function resetTrainingStats() {
  state.training.totalDmg = 0;
  state.training.totalHeal = 0;
  state.training.elapsed = 0;
  updateTrainingStatsUI();
}

function updateTrainingStatsUI() {
  if (!els.trDpsVal) return;
  const t = state.training.elapsed || 0;
  const dmg = state.training.totalDmg || 0;
  const heal = state.training.totalHeal || 0;
  const dps = t > 0.05 ? (dmg / t) : 0;
  const hps = t > 0.05 ? (heal / t) : 0;
  els.trElapsedVal.textContent = `${t.toFixed(1)}s`;
  els.trDpsVal.textContent = dps.toFixed(1);
  els.trTotalDmgVal.textContent = String(Math.round(dmg));
  els.trHpsVal.textContent = hps.toFixed(1);
  els.trTotalHealVal.textContent = String(Math.round(heal));
}

function populateTrainingCharSelect(currentId) {
  if (!els.trCharSelect) return;
  if (els.trCharSelect.options.length !== CHARACTERS.length) {
    els.trCharSelect.innerHTML = CHARACTERS.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  }
  if (currentId) els.trCharSelect.value = currentId;
}

function setAimBannerText(htmlText, showLaunchBtn) {
  const span = els.aimBanner.querySelector('span');
  if (span) span.innerHTML = htmlText;
  if (els.launchBtn) els.launchBtn.classList.toggle('hidden', !showLaunchBtn);
}

function placeOrMoveTrainingDummy(px, py) {
  const S = state.arenaSize;
  const r = state.cellSize * 0.5;
  let x = Math.max(r, Math.min(S - r, px));
  let y = Math.max(r, Math.min(S - r, py));

  // Avoid direct spawn overlap with player ball during initial placement
  const pb = state.balls.find(b => b.team === 'player');
  if (pb && dist(x, y, pb.x, pb.y) < r * 2.15) {
    const ang = Math.atan2(y - pb.y, x - pb.x) || 0;
    x = Math.max(r, Math.min(S - r, pb.x + Math.cos(ang) * r * 2.25));
    y = Math.max(r, Math.min(S - r, pb.y + Math.sin(ang) * r * 2.25));
  }

  state.training.dummySpawnX = x;
  state.training.dummySpawnY = y;
  state.training.dummyPlaced = true;
  const wasRepositioning = state.training.repositioning;
  state.training.repositioning = false;
  state.training.hoverPoint = null;

  let dummy = state.balls.find(b => b.isTrainingDummy);
  if (!dummy) {
    dummy = createTrainingDummy(x, y);
    state.balls.push(dummy);
  } else {
    dummy.x = x;
    dummy.y = y;
    if (dummy.dummyDead) {
      respawnTrainingDummy(dummy);
    } else if (!state.training.dummyMovable) {
      dummy.vx = 0; dummy.vy = 0;
    }
  }

  SFX.click();
  spawnShockwave(dummy.x, dummy.y, state.cellSize * 0.9, '#cfa968', 0.28, 2.2);

  if (state.phase === 'place_dummy') {
    state.phase = 'aim';
    if (pb) {
      state.aimAngle = Math.atan2(dummy.y - pb.y, dummy.x - pb.x);
      pb.aimAngle = state.aimAngle;
    }
    els.aimBanner.classList.remove('hidden');
    setAimBannerText('🎯 在棋盘内按住拖动瞄准方向，松手立即发射（也可点「发射开战」或按 <b>Space</b>）', true);
    els.hudPhaseText.textContent = '选择方向';
  } else if (wasRepositioning) {
    els.aimBanner.classList.toggle('hidden', state.phase === 'battle');
    if (state.phase === 'aim') {
      setAimBannerText('🎯 在棋盘内按住拖动瞄准方向，松手立即发射（也可点「发射开战」或按 <b>Space</b>）', true);
    }
    els.hudPhaseText.textContent = state.phase === 'battle' ? '测试中' : '选择方向';
    addFloatText(dummy.x, dummy.y - dummy.radius - 6, '木桩已重放', '#fde68a');
  }

  renderHudLayout();
  updateHud();
}

function startRoundArena(opts = {}) {
  const training = isTrainingMode();
  const two = !training && is2v2Mode();
  GRID_CELLS = two ? 10 : 8;

  const playerChars = state.selectedPlayerIds.map(id => CHAR_MAP[id]).filter(Boolean);
  let aiChars = [];
  if (training) {
    aiChars = [];
  } else if (isDraftMode()) {
    aiChars = state.selectedAiIds.map(id => CHAR_MAP[id]).filter(Boolean);
  } else {
    const chosenSet = new Set(playerChars.map(c => c.id));
    const pool = CHARACTERS.filter(c => !chosenSet.has(c.id));
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    aiChars = pool.slice(0, two ? 2 : 1);
    state.selectedAiIds = aiChars.map(c => c.id);
    // Record all characters used this round so classic mode won't re-offer them in later rounds
    playerChars.forEach(c => state.usedCharIds.add(c.id));
    aiChars.forEach(c => state.usedCharIds.add(c.id));
  }

  setActiveView('arena');
  if (els.arenaStageRow) els.arenaStageRow.classList.toggle('is-training', training);
  if (els.trainingStatsPanel) els.trainingStatsPanel.classList.toggle('hidden', !training);
  if (els.trainingConsolePanel) els.trainingConsolePanel.classList.toggle('hidden', !training);

  state.phase = training ? (opts.keepDummy && state.training.dummyPlaced ? 'aim' : 'place_dummy') : 'aim';
  state.aimPoint = null;
  state.training.repositioning = false;
  state.training.hoverPoint = null;
  state.training.paused = false;
  state.training.envTick = 0;
  els.resultOverlay.classList.add('hidden');
  els.aimBanner.classList.remove('hidden');

  // Clear all transient arrays
  state.summons = []; state.clones = []; state.turrets = []; state.decoders = [];
  state.projectiles = []; state.zones = []; state.slashes = []; state.vines = [];
  state.fissures = []; state.arrows = []; state.fireTrails = []; state.snakes = []; state.enigmaBolts = []; state.mariannaPickups = []; state.mariannaBeams = [];
  state.wraiths = []; state.lorenzWalls = []; state.voyagerStars = []; state.voyagerLines = [];
  state.drakeArenas = []; state.marcusGlyphs = []; state.marcusLanterns = []; state.chengSlashes = [];
  state.clayPickups = []; state.lasers = []; state.thunderClouds = []; state.liangyueSlashes = []; state.swordWaves = []; state.paperThrows = []; state.evelynCandies = []; state.evelynTruthBlasts = []; state.wineJars = []; state.twinPairs = {}; state.twinLasers = []; state.twinOrbitalZones = []; state.phantomKnights = []; state.recoletaPages = []; state.blackHoles = []; state.nautikaSkySpears = []; state.igorRockets = []; state.narcissusPools = []; state.narcissusRipples = []; state.swapFlashes = []; state.shockwaves = []; state.particles = [];
  state.floatTexts = []; state.isoldeZone = null;
  state.battleTime = 0; state.shakeTime = 0;
  state.roundId = GlobalStats.generateRoundId();
  state.roundReported = false;
  state.roundStats = { playerDmgDealt: 0, aiDmgDealt: 0 };

  resizeCanvas();

  if (training) {
    const pBall = createBall('player', playerChars[0], 1.6, 4.0);
    state.aimAngle = 0;
    pBall.aimAngle = 0;
    state.balls = [pBall];
    if (opts.keepDummy && state.training.dummyPlaced) {
      const dummy = createTrainingDummy(state.training.dummySpawnX, state.training.dummySpawnY);
      state.balls.push(dummy);
      state.aimAngle = Math.atan2(dummy.y - pBall.y, dummy.x - pBall.x);
      pBall.aimAngle = state.aimAngle;
    } else {
      state.training.dummyPlaced = false;
    }
    resetTrainingStats();
    populateTrainingCharSelect(playerChars[0].id);
    if (els.trDummyHpInput) els.trDummyHpInput.value = String(state.training.dummyMaxHp);
    if (typeof syncTrainingConsoleUI === 'function') syncTrainingConsoleUI();
  } else if (two) {
    const p1 = createBall('player', playerChars[0], 1.5, 1.5);
    const p2 = createBall('player', playerChars[1] || playerChars[0], 1.5, 8.5);
    const a1 = createBall('ai', aiChars[0], 8.5, 1.5);
    const a2 = createBall('ai', aiChars[1] || aiChars[0], 8.5, 8.5);
    p1.aimAngle = 0.35; p2.aimAngle = -0.35;
    state.balls = [p1, p2, a1, a2];
  } else {
    const pY = 2.0 + Math.random() * 4.0;
    const aY = 2.0 + Math.random() * 4.0;
    const pBall = createBall('player', playerChars[0], 1.5, pY);
    const aBall = createBall('ai', aiChars[0], 6.5, aY);
    state.aimAngle = Math.atan2(aBall.y - pBall.y, aBall.x - pBall.x);
    state.aiAimAngle = Math.random() * Math.PI * 2;
    pBall.aimAngle = state.aimAngle;
    state.balls = [pBall, aBall];
  }

  initBattleEntities();
  renderHudLayout();
  updateHud();

  if (training) {
    els.hudRoundText.textContent = '测试模式';
    if (state.phase === 'place_dummy') {
      els.hudPhaseText.textContent = '放置木桩';
      setAimBannerText('🪵 请在场地内点击任意位置放置测试木桩（默认 10000 血、静止无碰撞伤害）', false);
    } else {
      els.hudPhaseText.textContent = '选择方向';
      setAimBannerText('🎯 在棋盘内按住拖动瞄准方向，松手立即发射（也可点「发射开战」或按 <b>Space</b>）', true);
    }
    const pName = playerChars[0] ? playerChars[0].name : '';
    els.battleStatusLine.textContent = `测试场地 8×8 · ${pName} vs 测试木桩`;
  } else {
    setAimBannerText('🎯 在棋盘内按住拖动瞄准方向，松手立即发射（也可点「发射开战」或按 <b>Space</b>）', true);
    els.hudRoundText.textContent = isDraftMode() ? (two ? '2v2 自选' : '1v1 自选') : `第 ${state.round} 轮`;
    els.hudPhaseText.textContent = '选择方向';
    const pNames = state.balls.filter(b => b.team === 'player').map(b => b.name).join(' + ');
    const aNames = state.balls.filter(b => b.team === 'ai').map(b => b.name).join(' + ');
    els.battleStatusLine.textContent = `场地 ${GRID_CELLS}×${GRID_CELLS} · 蓝方 ${pNames} vs 红方 ${aNames}`;
  }

  startLoop();
}

function launchBalls() {
  if (state.phase !== 'aim') return;
  SFX.launch();
  state.phase = 'battle';
  els.aimBanner.classList.add('hidden');
  els.hudPhaseText.textContent = '激战中';

  if (isTrainingMode()) {
    els.hudPhaseText.textContent = '测试中';
  }
  state.balls.forEach(b => {
    if (b.isTrainingDummy) {
      if (state.training.dummyMovable) {
        const dSpd = (Number(state.training.dummySpeed) || 2.0) * state.cellSize;
        const ang = Math.random() * Math.PI * 2;
        b.vx = Math.cos(ang) * dSpd;
        b.vy = Math.sin(ang) * dSpd;
      } else {
        b.vx = 0; b.vy = 0;
      }
      return;
    }
    const spd = b.baseSpeedCells * state.cellSize;
    let ang;
    if (b.team === 'player') {
      ang = is2v2Mode() ? (b.aimAngle !== undefined ? b.aimAngle : state.aimAngle) : state.aimAngle;
    } else {
      ang = is2v2Mode()
        ? (b.y < state.arenaSize / 2 ? Math.PI * 0.72 + Math.random() * 0.35 : -Math.PI * 0.72 - Math.random() * 0.35)
        : state.aiAimAngle;
    }
    if (b.id === 'twins' && b.twinRole) ang += (b.twinRole === 'left' ? -0.07 : 0.07);
    b.vx = Math.cos(ang) * spd;
    b.vy = Math.sin(ang) * spd;
  });
}

function renderHudLayout() {
  const buildCol = (colEl, team) => {
    colEl.innerHTML = '';
    const isAi = team === 'ai';
    state.balls.filter(b => b.team === team).forEach(b => {
      const row = document.createElement('div');
      row.className = 'hud-unit-row' + (isAi ? ' ai-row' : '');
      row.innerHTML = `
        <img class="hud-avatar${isAi ? ' ai' : ''}" src="${AVATARS[b.avatarId || b.id]}" alt="${b.name}" />
        <div class="hud-unit-info">
          <div class="hud-name-line">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${b.name}</span>
            <span id="hudHp_${b.uid}" class="tabular-nums">${Math.ceil(b.hp)}/${Math.round(b.maxHp)}</span>
          </div>
          <div class="hp-track">
            <div id="hudHpBar_${b.uid}" class="hp-fill ${isAi ? 'ai' : 'player'}" style="width:100%"></div>
            <div id="hudShdBar_${b.uid}" class="shield-bar" style="width:0%"></div>
          </div>
          <div class="skill-line">
            <span id="hudSkill_${b.uid}">就绪</span>
            <span id="hudStatus_${b.uid}"></span>
          </div>
          <div class="cd-track"><div id="hudCdBar_${b.uid}" class="cd-fill" style="width:100%"></div></div>
        </div>
      `;
      colEl.appendChild(row);
    });
  };
  buildCol(els.hudPlayerCol, 'player');
  buildCol(els.hudAiCol, 'ai');
}

function getSkillStatusLabel(b) {
  if (b.isTrainingDummy) {
    if (b.dummyDead) {
      const rem = Math.max(0, b.dummyRespawnTimer || 0);
      return [`重生倒计时 ${rem.toFixed(1)}s`, Math.max(0, 1 - rem / 2.0)];
    }
    const colTxt = state.training.dummyColEnabled
      ? `${Math.round(Number(state.training.dummyColDmg) || 0)}碰撞伤`
      : '0碰撞伤';
    return state.training.dummyMovable
      ? [`移动中 · ${Number(state.training.dummySpeed).toFixed(2)}格/s · ${colTxt}`, 1]
      : [`静止木桩 · ${colTxt}`, 1];
  }
  if (isTrainingMode() && b.playerDead) {
    const rem = Math.max(0, b.playerRespawnTimer || 0);
    return [`复活倒计时 ${rem.toFixed(1)}s`, Math.max(0, 1 - rem / 1.0)];
  }
  if (b.hp <= 0) return ['已阵亡', 0];
  const C = state.cellSize || 60;
  const S = state.arenaSize || 480;
  switch (b.id) {
    case 'nautika':
      if (b.nautikaAscendActive) {
        return [`升空齐射 ×${b.nautikaAscendShots || 0}`, 1];
      }
      return [`薪血 ${b.nautikaBlood || 0}/24 · ${Math.max(0, b.skillCd || 0).toFixed(1)}s`, Math.max(0, 1 - Math.min(1, (b.skillCd || 0) / 12.0))];
    case 'beryl': {
      const gems = b.berylGems || [];
      const icons = gems.map(g => g === 'green' ? '🟢' : (g === 'blue' ? '🔵' : '🟣')).join('');
      const dmgPct = Math.floor(b.berylDmgAccum || 0);
      return [`${icons || '无晶'} · 劫 ${dmgPct}/25 · ${Math.max(0, b.skillCd).toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 3.2)];
    }
    case 'aknight':
      return b.aknightCharging
        ? [b.aknightChargeTime >= 7.95 ? '满蓄力 MAX' : `蓄力 ${b.aknightChargeTime.toFixed(1)}s / 8s`, b.aknightChargeTime / 8.0]
        : [`冷却 ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 5.0)];
    case 'sotheby':
      return [`药剂 ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 3.0)];
    case 'druvis':
      return b.druvisActive
        ? ['藤蔓引导中', 1]
        : [`藤蔓 ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 6.0)];
    case 'char37':
      return [`三角 ${(b.char37Count % 4)}/4 · ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 1.1)];
    case 'lucy':
      if (b.lucyOverdrive) {
        return [`过载直发 ${Math.max(0, b.lucyOrbTick).toFixed(1)}s`, Math.max(0, 1 - Math.max(0, b.lucyOrbTick) / 0.7)];
      }
      return b.lucyFiring
        ? ['高压放电中!', 1]
        : [`闪电球 ×${b.lucyOrbs}`, b.lucyOrbs >= 10 ? 1 : Math.min(1, (b.lucyOrbs + (1 - Math.max(0, b.lucyOrbTick) / 0.7)) / 10)];
    case 'isolde': {
      const iz = state.isoldeZone;
      if (!iz) return ['安全圈收缩', 1];
      const minR = C * 0.9, maxR = S * 0.5;
      const pct = Math.max(0, Math.min(1, (iz.radius - minR) / Math.max(1, maxR - minR)));
      return [`安全圈 ${(iz.radius / C).toFixed(1)}格`, pct];
    }
    case 'rhiannon':
      return b.glyndwrRespawnTimer > 0
        ? [`复活 ${b.glyndwrRespawnTimer.toFixed(1)}s`, Math.max(0, 1 - b.glyndwrRespawnTimer / 15.0)]
        : [`冲锋 ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 6.0)];
    case 'charJ':
      if (b.jSlashTimer > 0) return ['大剑劈砍!', 1];
      if (b.jDashing) return ['反击突进!', 1];
      if (b.jChargeTimer > 0) return ['反击蓄力!', Math.max(0, 1 - b.jChargeTimer / 0.30)];
      return b.jBlocking
        ? [`格挡 ${b.jBlockTimer.toFixed(1)}s`, Math.max(0, b.jBlockTimer / 2.0)]
        : [`格挡 ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 5.0)];
    case 'ulrich':
      return [`炮台 ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 5.0)];
    case 'corvus':
      if (b.corvusTargetUid) {
        const hits = b.corvusHitCount || 0;
        const nextDmg = 3 + Math.floor(hits / 3);
        return [`电链 ${hits}击 (伤${nextDmg})`, ((hits % 3) + 1) / 3];
      }
      return b.skillCd > 0
        ? [`冷却 ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 6.0)]
        : ['电链就绪 (1.5格)', 1];
    case 'semmelweis':
      return b.semmelLungeTimer > 0
        ? [`扑击 ${b.semmelLungeTimer.toFixed(1)}s`, Math.max(0, b.semmelLungeTimer / 2.5)]
        : [`血域流失 ${Math.round(b.semmelLost)}/10`, Math.min(1, b.semmelLost / 10)];
    case 'greyblue':
      return b.greyLapActive
        ? [b.greyLapPhase === 'approach' ? '免控奔袭边缘!' : '绕场狂轰中!', b.greyLapPhase === 'approach' ? 1 : Math.max(0, 1 - (b.greyLapDist || 0) / (S * 4))]
        : [`火龙 ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 11.0)];
    case 'enigma': {
      const bhp = Math.ceil(b.enigmaBarrierHp || 0);
      const zcd = Math.max(0, b.enigmaZapCd !== undefined ? b.enigmaZapCd : 3.0);
      return [`壁障 ${bhp}/30 · 电 ${zcd.toFixed(1)}s`, Math.max(0, 1 - zcd / 3.0)];
    }
    case 'mercuria':
      return b.mercuriaStars.length >= 4
        ? ['星体 4/4 MAX', 1]
        : [`星体 ${b.mercuriaStars.length}/4 · ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 2.5)];
    case 'hedone':
      return b.hedoneDetonateTimer > 0
        ? ['箭矢引爆!', 1]
        : [`燃箭 ${(b.hedoneCount % 4)}/3 · ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 2.25)];
    case 'spathodea':
      return b.spathStacks >= 3
        ? ['拳劲 3/3 MAX', 1]
        : [`拳劲 ${b.spathStacks}/3 · ${b.skillCd.toFixed(1)}s`, Math.min(1, (b.spathStacks + Math.max(0, 1 - b.skillCd / 3.0)) / 3)];
    case 'kakania':
      return [`换位 ${b.swapCharges}/2 · ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 9.0)];
    case 'hissabeth':
      return b.hissabethChanneling
        ? [`召蛇引导 ${b.hissabethSpawned}/8`, Math.min(1, b.hissabethSpawned / 8)]
        : [`召蛇 ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 8.0)];
    case 'peshta':
      return b.peshtaActive
        ? [`突刺 ${b.peshtaStage}/3`, Math.max(0, (3 - b.peshtaStage) / 3)]
        : [`记伤 ${Math.round(b.peshtaRecord)} · ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 10.0)];
    case 'rubuska':
      return b.rubuskaShadow
        ? [`蝙蝠影域 ${b.rubuskaShadow.timer.toFixed(1)}s`, Math.max(0, b.rubuskaShadow.timer / 5.0)]
        : [`影蝠 ${(b.rubuskaBatCd || 0).toFixed(1)}s · ${(b.rubuskaRevives || 0) < 1 ? '复生就绪' : '已复生'}`, Math.max(0, 1 - (b.rubuskaBatCd || 0) / 3.5)];
    case 'charon':
      return b.charonLaserActive
        ? ['冥河激光中!', 1]
        : [`亡魂 ×${b.charonWraiths} · ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - Math.min(1, b.skillCd / 9.0))];
    case 'lorenz':
      return [`折光墙 ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 8.0)];
    case 'voyager': {
      const hasLine = state.voyagerLines.some(l => l.ownerUid === b.uid);
      return hasLine
        ? ['星辰横扫中!', 1]
        : [`星辰 ${b.voyagerTick.toFixed(1)}s`, Math.max(0, 1 - b.voyagerTick / 1.7)];
    }
    case 'marianna': {
      const bf = (b.dreadBuffTimer || 0) > 0 && (b.dreadBuffStacks || 0) > 0 ? ` · +${b.dreadBuffStacks * 10}%伤` : '';
      if (b.mariannaCharging) {
        const ct = Math.min(1.5, b.mariannaChargeTime || 0);
        return [`狙击蓄力 ${ct.toFixed(1)}/1.5s${bf}`, Math.max(0, ct / 1.5)];
      }
      const lost = Math.min(10, Math.floor(b.mariannaLost || 0));
      return [`失血 ${lost}/10${bf}`, Math.min(1, lost / 10)];
    }
    case 'drake':
      return [`剑域 ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 7.0)];
    case 'marcus':
      return [`提灯 ${b.marcusLanternTick.toFixed(1)}s`, Math.max(0, 1 - b.marcusLanternTick / 6.0)];
    case 'chengheguang':
      return b.chengActive
        ? [`连环瞬斩 ${b.chengRemaining}`, Math.max(0, b.chengRemaining / 5)]
        : [`瞬斩 ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 8.0)];
    case 'aisling':
      return [`法杖式${b.aislingMode + 1} · ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - Math.min(1, b.skillCd / 2.5))];
    case 'cooper':
      return b.cooperShieldHp > 0
        ? [`护盾 ${Math.ceil(b.cooperShieldHp)}/30`, b.cooperShieldHp / 30]
        : [`重铸 ${b.cooperShieldCd.toFixed(1)}s`, Math.max(0, 1 - b.cooperShieldCd / 6.0)];
    case 'bozeti':
      return [`黏土 ×${b.bozetiClay} · ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - Math.min(1, b.skillCd / 9.0))];
    case 'charlie':
      return [`雷云 ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - Math.min(1, b.skillCd / 7.0))];
    case 'liangyue':
      if (b.liangyuePhase === 1) return [`蓄力瞬移 ${Math.max(0, b.liangyueTimer).toFixed(1)}s`, Math.max(0, Math.min(1, 1 - b.liangyueTimer / 0.5))];
      if (b.liangyuePhase === 2) return [`蓄力剑气 ${Math.max(0, b.liangyueTimer).toFixed(1)}s`, Math.max(0, Math.min(1, 1 - b.liangyueTimer / 0.3))];
      return [`瞬影 ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - Math.min(1, b.skillCd / 4.0))];
    case 'lusijian': {
      if (b.lusiChannelTimer > 0) return [`化五军蓄力 ${Math.max(0, b.lusiChannelTimer).toFixed(1)}s`, Math.max(0, Math.min(1, 1 - b.lusiChannelTimer / 1.0))];
      const names = ['鱼龙变', '观气运', '化五军'];
      return [`${names[b.lusiStep || 0]} ${Math.max(0, b.skillCd).toFixed(1)}s`, Math.max(0, 1 - Math.min(1, b.skillCd / 3.2))];
    }
    case 'evelyn': {
      if (b.evelynUltTimer > 0) return [`真相揭晓 ${Math.max(0, b.evelynUltTimer).toFixed(1)}s`, Math.max(0, Math.min(1, 1 - b.evelynUltTimer / 0.2))];
      return [`线索 ${b.evelynCombo || 0}/5`, Math.min(1, (b.evelynCombo || 0) / 5)];
    }
    case 'jiuniangzi': {
      if (b.jiuDrinking) return [`饮酒中 · 酒浆 ${b.jiuStacks || 0}/9`, Math.max(0, 1 - (b.jiuDrinkTick || 0) / (b.jiuDrinkInterval || 0.7))];
      return [`酒浆 ${b.jiuStacks || 0}/9 · 投坛 ${Math.max(0, b.jiuThrowCd || 0).toFixed(1)}s`, Math.max(0, 1 - Math.min(1, (b.jiuThrowCd || 0) / 3.0))];
    }
    case 'dikke': {
      if (b.dikkePhase === 'windup') {
        return [`${(b.dikkeCount || 0) >= 2 ? '刺击蓄力' : '斩击蓄力'} ${Math.max(0, b.dikkeTimer || 0).toFixed(2)}s`, Math.max(0, 1 - (b.dikkeTimer || 0) / 0.30)];
      }
      if (b.dikkePhase === 'slash') return ['烈焰斩击!', Math.max(0, (b.dikkeTimer || 0) / 0.20)];
      if (b.dikkePhase === 'thrust') return ['烈焰刺击!', Math.max(0, (b.dikkeTimer || 0) / 0.40)];
      const nextLabel = (b.dikkeCount || 0) >= 2 ? '下击:刺击' : `斩击 ${b.dikkeCount || 0}/2`;
      return [`${nextLabel} · ${Math.max(0, b.skillCd || 0).toFixed(1)}s`, Math.max(0, 1 - Math.min(1, (b.skillCd || 0) / 4.0))];
    }
    case 'medpocket':
      return [`针管 ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 4.0)];
    case 'moldir': {
      const act = (b.moldirHelis || []).filter(h => h.active).length;
      return [act > 0 ? `双机交火 (${act}/2)` : '双机护航 · 待命', act > 0 ? act / 2 : 0.25];
    }
    case 'nameless': {
      if (b.namelessForm) {
        return [`化身巨蛾 ${Math.ceil(b.namelessForm.hp)}/12`, Math.max(0, b.namelessForm.hp / 12)];
      }
      const stack = b.namelessDmgCount || 0;
      return [`蛾伤 ${stack}/9 · ${b.skillCd.toFixed(1)}s`, Math.max(0, 1 - b.skillCd / 6.0)];
    }
    case 'igor': {
      if (b.igorBarrageActive) {
        const rem = (b.igorBarrageQueue || []).length;
        return [`火箭轰炸 剩${rem}`, Math.max(0, Math.min(1, rem / 30))];
      }
      return [`火力覆盖 ${Math.max(0, b.skillCd || 0).toFixed(1)}s`, Math.max(0, 1 - Math.min(1, (b.skillCd || 0) / 6.0))];
    }
    case 'narcissus':
      if ((b.narcissusWindup || 0) > 0) {
        return [`潜行蓄力 ${Math.max(0, b.narcissusWindup).toFixed(2)}s`, Math.max(0, 1 - b.narcissusWindup / 0.5)];
      }
      if (b.narcissusDiving) {
        return [`潜水中 ${Math.max(0, b.narcissusDiveTimer || 0).toFixed(1)}s`, 1];
      }
      return [`水域潜行 ${Math.max(0, b.skillCd || 0).toFixed(1)}s`, Math.max(0, 1 - Math.min(1, (b.skillCd || 0) / 7.0))];
    case 'silver_eagle':
      return [`黑洞 ${Math.max(0, b.skillCd || 0).toFixed(1)}s`, Math.max(0, 1 - Math.min(1, (b.skillCd || 0) / 5.0))];
    case 'recoleta':
      if (b.recoletaMazePhase === 'channel') {
        return [`迷宫蓄矛 ×${(b.recoletaSpears || []).length}`, 1];
      }
      if (b.recoletaMazePhase === 'fire') {
        return [`迷宫齐射 ×${(b.recoletaSpears || []).length}`, 1];
      }
      return [`意象/迷宫 ${Math.max(0, b.skillCd || 0).toFixed(1)}s`, Math.max(0, 1 - Math.min(1, (b.skillCd || 0) / 5.0))];
    case 'marsha':
      if (b.marshaCharging) {
        return [`钟鸣蓄力 ${Math.max(0, b.marshaChargeTimer || 0).toFixed(1)}s`, Math.max(0, 1 - (b.marshaChargeTimer || 0) / 1.5)];
      }
      return [`光波 ${Math.max(0, b.skillCd || 0).toFixed(1)}s`, Math.max(0, 1 - Math.min(1, (b.skillCd || 0) / 8.0))];
    case 'twins': {
      const pair = state.twinPairs && state.twinPairs[b.twinPairId];
      if (!pair) return ['双生协舞', 1];
      if (pair.duoPhase === 'converge') return ['双生汇合中!', 1];
      if (pair.duoPhase === 'vanished') {
        const az = (state.twinOrbitalZones || []).find(z => z.pairId === pair.pairId);
        if (az && az.phase === 'active') return [`合击激光 ${Math.max(0, az.timer).toFixed(1)}s`, Math.max(0, az.timer / 3.0)];
        const t = az ? az.timer : 0;
        return [`激光锁定 ${Math.max(0, t).toFixed(1)}s`, Math.max(0, 1 - t / 0.5)];
      }
      if (b.twinRole === 'right' && b.twinSpinTimer > 0) return ['旋风连斩!', Math.max(0, b.twinSpinTimer / (720 / 540))];
      return [`技 ${Math.max(0, pair.soloCd).toFixed(1)}s · 合 ${Math.max(0, pair.duoCd).toFixed(0)}s`, Math.max(0, 1 - Math.min(1, pair.soloCd / 4.0))];
    }
    default:
      return [b.skillCd > 0 ? `冷却 ${b.skillCd.toFixed(1)}s` : '技能就绪', b.skillCd > 0 ? Math.max(0, 1 - b.skillCd / 10) : 1];
  }
}

function updateHud() {
  els.hudTimerText.textContent = `${state.battleTime.toFixed(1)}s`;
  if (isTrainingMode()) updateTrainingStatsUI();
  for (const b of state.balls) {
    const hpEl = document.getElementById(`hudHp_${b.uid}`);
    const hpBar = document.getElementById(`hudHpBar_${b.uid}`);
    const shdBar = document.getElementById(`hudShdBar_${b.uid}`);
    const skEl = document.getElementById(`hudSkill_${b.uid}`);
    const stEl = document.getElementById(`hudStatus_${b.uid}`);
    const cdBar = document.getElementById(`hudCdBar_${b.uid}`);
    if (!hpEl) continue;

    const totalShd = (b.shield || 0) + (b.tempShield || 0);
    hpEl.textContent = b.hp <= 0 ? '阵亡' : `${Math.ceil(b.hp)}/${Math.round(b.maxHp)}${totalShd > 0 ? ` (+${Math.ceil(totalShd)})` : ''}`;
    hpBar.style.width = `${Math.max(0, Math.min(100, (b.hp / b.maxHp) * 100))}%`;
    shdBar.style.width = `${Math.max(0, Math.min(100, (totalShd / b.maxHp) * 100))}%`;

    const [label, pct] = getSkillStatusLabel(b);
    skEl.textContent = label;
    cdBar.style.width = `${Math.max(0, Math.min(100, pct * 100))}%`;

    const tags = [];
    if (b.offField) tags.push('离场');
    if (b.stunTimer > 0) tags.push('眩晕');
    else if (b.silenceTimer > 0) tags.push('沉默');
    else if (b.rootTimer > 0) tags.push('束缚');
    if (b.ccImmune || b.ccImmuneTimer > 0) tags.push('免控');
    if (isLowerHpTwin(b)) tags.push('减伤33%');
    stEl.textContent = tags.join('·');
  }
}

function formatPct(val, total) {
  if (!(total > 0) || !(val > 0)) return '0.0%';
  return `${((val / total) * 100).toFixed(1)}%`;
}

function calcMvpScore(b) {
  const dmg = b.statDmgDealt || 0;
  const heal = b.statHealDone || 0;
  const taken = b.statDmgTaken || 0;
  const aliveBonus = b.hp > 0 ? 18 : 0;
  return dmg * 1.0 + heal * 0.9 + taken * 0.35 + aliveBonus;
}

function selectSettlementMvp(winner) {
  const pool = (winner === 'player' || winner === 'ai')
    ? state.balls.filter(b => b.team === winner)
    : state.balls.slice();
  const candidates = pool.length > 0 ? pool : state.balls.slice();
  if (candidates.length === 0) return null;
  candidates.sort((a, b) => {
    const diff = calcMvpScore(b) - calcMvpScore(a);
    if (Math.abs(diff) > 0.01) return diff;
    const dmgDiff = (b.statDmgDealt || 0) - (a.statDmgDealt || 0);
    if (Math.abs(dmgDiff) > 0.01) return dmgDiff;
    return (b.hp || 0) - (a.hp || 0);
  });
  return candidates[0];
}

function renderSettlementTeamCards(container, totalsEl, balls, mvpUid) {
  const totalDmg = balls.reduce((acc, b) => acc + (b.statDmgDealt || 0), 0);
  const totalHeal = balls.reduce((acc, b) => acc + (b.statHealDone || 0), 0);
  const totalTaken = balls.reduce((acc, b) => acc + (b.statDmgTaken || 0), 0);
  totalsEl.textContent = `总伤害 ${Math.round(totalDmg)} · 总治疗 ${Math.round(totalHeal)} · 总承伤 ${Math.round(totalTaken)}`;

  container.innerHTML = balls.map(b => {
    const alive = b.hp > 0;
    const hpText = alive ? `${Math.ceil(b.hp)} / ${Math.round(b.maxHp)}` : `0 / ${Math.round(b.maxHp)}`;
    const dmg = b.statDmgDealt || 0;
    const heal = b.statHealDone || 0;
    const taken = b.statDmgTaken || 0;
    const dmgPctNum = totalDmg > 0 ? Math.min(100, (dmg / totalDmg) * 100) : 0;
    const healPctNum = totalHeal > 0 ? Math.min(100, (heal / totalHeal) * 100) : 0;
    const takenPctNum = totalTaken > 0 ? Math.min(100, (taken / totalTaken) * 100) : 0;
    const isMvp = b.uid === mvpUid;
    const avatarSrc = AVATARS[b.avatarId || b.id] || '';
    return `
      <div class="settlement-char-card ${isMvp ? 'is-mvp' : ''} ${alive ? '' : 'dead-card'}">
        <div class="settlement-char-top">
          <div class="settlement-char-id">
            <img class="settlement-char-avatar" src="${avatarSrc}" alt="${b.name}" />
            <div class="settlement-char-name">
              <span>${b.name}</span>
              ${isMvp ? '<span class="mvp-inline-tag">★ MVP</span>' : ''}
            </div>
          </div>
          <div class="settlement-char-hp tabular-nums">
            <span class="alive-pill ${alive ? 'is-alive' : 'is-dead'}">${alive ? '存活' : '阵亡'}</span>
            <span>剩余血量 <b>${hpText}</b></span>
          </div>
        </div>
        <div class="settlement-metrics-grid tabular-nums">
          <div class="s-metric">
            <div class="s-metric-row">
              <span class="s-metric-label">总伤害</span>
              <span><span class="s-metric-val">${Math.round(dmg)}</span><span class="s-metric-pct">${formatPct(dmg, totalDmg)}</span></span>
            </div>
            <div class="s-metric-track"><div class="s-metric-fill dmg" style="width:${dmgPctNum.toFixed(1)}%;"></div></div>
          </div>
          <div class="s-metric">
            <div class="s-metric-row">
              <span class="s-metric-label">总治疗</span>
              <span><span class="s-metric-val">${Math.round(heal)}</span><span class="s-metric-pct">${formatPct(heal, totalHeal)}</span></span>
            </div>
            <div class="s-metric-track"><div class="s-metric-fill heal" style="width:${healPctNum.toFixed(1)}%;"></div></div>
          </div>
          <div class="s-metric">
            <div class="s-metric-row">
              <span class="s-metric-label">总承伤</span>
              <span><span class="s-metric-val">${Math.round(taken)}</span><span class="s-metric-pct">${formatPct(taken, totalTaken)}</span></span>
            </div>
            <div class="s-metric-track"><div class="s-metric-fill taken" style="width:${takenPctNum.toFixed(1)}%;"></div></div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  return { totalDmg, totalHeal, totalTaken };
}

function rematchSameDraftRoster() {
  state.playerWins = 0;
  state.aiWins = 0;
  state.round = 1;
  renderScoreDots();
  startRoundArena();
}

function renderSettlementView(winner, matchOver) {
  const needed = isDraftMode() ? 1 : 2;
  const modeNames = {
    '1v1_classic': '1v1 传统',
    '1v1_draft': '1v1 自选',
    '2v2_classic': '2v2 传统',
    '2v2_draft': '2v2 自选'
  };
  els.settlementModePill.textContent = modeNames[state.gameMode] || '对局结算';
  els.settlementDurationPill.textContent = `战斗用时 ${state.battleTime.toFixed(1)}s`;

  if (matchOver) {
    const pWon = state.playerWins >= needed;
    els.settlementBadge.textContent = isDraftMode() ? '自选对决 · 战斗结算' : '三局两胜 · 最终结算';
    els.settlementTitle.textContent = pWon ? '🏆 胜利凯旋' : '💀 人机获胜';
    els.settlementDesc.textContent = pWon
      ? (isDraftMode() ? '你赢下了本场自选对决！' : `你以 ${state.playerWins} : ${state.aiWins} 赢下整场对决！`)
      : (isDraftMode() ? '本场自选对决惜败，可以同阵容再战或重选阵容。' : `人机以 ${state.aiWins} : ${state.playerWins} 获胜，换个阵容或发射角度再战吧。`);
  } else if (winner === 'draw') {
    els.settlementBadge.textContent = `第 ${state.round} 轮 · 平局结算`;
    els.settlementTitle.textContent = '⚔️ 同归于尽';
    els.settlementDesc.textContent = '双方同时全灭，本轮不计分，请重新选人再战。';
  } else {
    const pWin = winner === 'player';
    els.settlementBadge.textContent = `第 ${state.round} 轮 · 战斗结算`;
    els.settlementTitle.textContent = pWin ? '🏆 本轮胜利' : '💀 本轮落败';
    els.settlementDesc.textContent = `当前比分：蓝方 ${state.playerWins} : ${state.aiWins} 红方（先赢 2 轮获胜）`;
  }

  const pBalls = state.balls.filter(b => b.team === 'player');
  const aBalls = state.balls.filter(b => b.team === 'ai');
  const mvp = selectSettlementMvp(winner);

  const pTotals = renderSettlementTeamCards(els.settlementBlueList, els.settlementBlueTotals, pBalls, mvp ? mvp.uid : null);
  const aTotals = renderSettlementTeamCards(els.settlementRedList, els.settlementRedTotals, aBalls, mvp ? mvp.uid : null);

  if (mvp) {
    const mvpIsBlue = mvp.team === 'player';
    const teamTotals = mvpIsBlue ? pTotals : aTotals;
    const chDef = CHAR_MAP[mvp.id] || {};
    const artKey = mvp.avatarId || mvp.id;
    const fullSrc = (typeof FULL_ART !== 'undefined' && (FULL_ART[artKey] || FULL_ART[mvp.id])) || AVATARS[artKey] || AVATARS[mvp.id] || '';
    const mvpAlive = mvp.hp > 0;

    els.settlementMvpCol.classList.toggle('mvp-team-blue', mvpIsBlue);
    els.settlementMvpCol.classList.toggle('mvp-team-red', !mvpIsBlue);
    els.mvpTeamBadge.textContent = mvpIsBlue ? '蓝方 MVP' : '红方 MVP';
    els.mvpTeamBadge.className = `mvp-team-pill ${mvpIsBlue ? 'is-blue' : 'is-red'}`;
    els.mvpPortraitImg.src = fullSrc;
    els.mvpPortraitImg.alt = `${mvp.name} 完整立绘`;
    els.mvpName.textContent = mvp.name;
    els.mvpAlivePill.textContent = mvpAlive ? '存活' : '阵亡';
    els.mvpAlivePill.className = `alive-pill ${mvpAlive ? 'is-alive' : 'is-dead'}`;
    els.mvpSubline.textContent = `${chDef.tag ? chDef.tag + ' · ' : ''}剩余血量 ${mvpAlive ? Math.ceil(mvp.hp) : 0}/${Math.round(mvp.maxHp)}`;

    els.mvpHighlights.innerHTML = `
      <div class="mvp-hi-box tabular-nums">
        <span class="k">总伤害</span>
        <span class="v">${Math.round(mvp.statDmgDealt || 0)}</span>
        <span class="p">${formatPct(mvp.statDmgDealt || 0, teamTotals.totalDmg)}</span>
      </div>
      <div class="mvp-hi-box tabular-nums">
        <span class="k">总治疗</span>
        <span class="v">${Math.round(mvp.statHealDone || 0)}</span>
        <span class="p">${formatPct(mvp.statHealDone || 0, teamTotals.totalHeal)}</span>
      </div>
      <div class="mvp-hi-box tabular-nums">
        <span class="k">总承伤</span>
        <span class="v">${Math.round(mvp.statDmgTaken || 0)}</span>
        <span class="p">${formatPct(mvp.statDmgTaken || 0, teamTotals.totalTaken)}</span>
      </div>
    `;
  }

  // Wire action buttons
  els.settlementActions.innerHTML = '';
  const addBtn = (label, cls, handler) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = cls;
    btn.textContent = label;
    btn.addEventListener('click', () => { SFX.click(); handler(); });
    els.settlementActions.appendChild(btn);
  };

  if (isDraftMode()) {
    // Draft mode: 「再来一局」(same roster) + 「重开一局」(re-pick roster, same as old button)
    addBtn('再来一局', 'btn-brass', () => rematchSameDraftRoster());
    addBtn('重开一局', 'btn-ghost-1999', () => resetFullMatch());
    addBtn('切换模式', 'btn-ghost-1999', () => setActiveView('mode'));
  } else if (matchOver) {
    addBtn('重开一局', 'btn-brass', () => resetFullMatch());
    addBtn('切换模式', 'btn-ghost-1999', () => setActiveView('mode'));
  } else {
    const nextLabel = winner === 'draw' ? '重赛本轮' : `进入第 ${state.round + 1} 轮选人`;
    addBtn(nextLabel, 'btn-brass', () => {
      if (winner !== 'draw') state.round += 1;
      showSelectView();
    });
    addBtn('重开一局', 'btn-ghost-1999', () => resetFullMatch());
  }

  setActiveView('settlement');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function finishRound() {
  const pAlive = state.balls.some(b => b.team === 'player' && b.hp > 0);
  const aAlive = state.balls.some(b => b.team === 'ai' && b.hp > 0);
  let winner = 'draw';
  if (pAlive && !aAlive) winner = 'player';
  else if (aAlive && !pAlive) winner = 'ai';

  if (winner === 'player') {
    state.playerWins += 1;
    const played = (typeof BGM !== 'undefined' && typeof BGM.playStinger === 'function') ? BGM.playStinger('win') : false;
    if (!played) SFX.win();
  } else if (winner === 'ai') {
    state.aiWins += 1;
    const played = (typeof BGM !== 'undefined' && typeof BGM.playStinger === 'function') ? BGM.playStinger('lose') : false;
    if (!played) SFX.lose();
  } else {
    SFX.ballHit();
  }

  // Upload classic-mode round outcome (both blue & red rosters counted; deduplicated by roundId)
  if (!isDraftMode() && !isTrainingMode() && (winner === 'player' || winner === 'ai') && !state.roundReported) {
    state.roundReported = true;
    GlobalStats.reportClassicRound({
      roundId: state.roundId,
      mode: state.gameMode,
      winner,
      playerIds: state.selectedPlayerIds,
      aiIds: state.selectedAiIds,
      duration: state.battleTime
    });
  }

  renderScoreDots();
  const needed = isDraftMode() ? 1 : 2;
  const matchOver = state.playerWins >= needed || state.aiWins >= needed;
  state.phase = matchOver ? 'match_over' : 'round_over';
  els.hudPhaseText.textContent = matchOver ? '对局结束' : '本轮结束';
  els.resultOverlay.classList.add('hidden');
  renderSettlementView(winner, matchOver);
}

// ---- Loop & Inputs ----
function startLoop() {
  stopLoop();
  lastTs = performance.now();
  const tick = now => {
    const dt = Math.min(0.033, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;
    if (state.phase === 'battle' && !(isTrainingMode() && state.training.paused)) {
      updateBattle(dt);
      updateHud();
    }
    const ctx = els.arenaCanvas.getContext('2d');
    drawArena(ctx);
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);
}

function stopLoop() {
  if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
}

function updateAimFromPointer(clientX, clientY) {
  if (state.phase !== 'aim') return;
  const rect = els.arenaCanvas.getBoundingClientRect();
  const x = (clientX - rect.left) * (state.arenaSize / rect.width);
  const y = (clientY - rect.top) * (state.arenaSize / rect.height);
  state.aimPoint = { x, y };
  state.balls.forEach(b => {
    if (b.team === 'player') {
      b.aimAngle = Math.atan2(y - b.y, x - b.x);
      if (!is2v2Mode()) state.aimAngle = b.aimAngle;
    }
  });
}

function wireEvents() {
  els.brandHomeBtn.addEventListener('click', () => { SFX.click(); setActiveView('home'); });
  els.headerHomeBtn.addEventListener('click', () => { SFX.click(); setActiveView('home'); });
  els.goBattleBtn.addEventListener('click', () => { SFX.click(); setActiveView('mode'); });
  els.goCodexBtn.addEventListener('click', () => {
    SFX.click();
    renderCodex();
    setActiveView('codex');
  });
  if (els.codexSearchInput) {
    els.codexSearchInput.addEventListener('input', () => {
      codexSearchQuery = els.codexSearchInput.value || '';
      renderCodex();
    });
    els.codexSearchInput.addEventListener('keydown', e => {
      if (e.key === 'Escape' && els.codexSearchInput.value) {
        els.codexSearchInput.value = '';
        codexSearchQuery = '';
        renderCodex();
      }
    });
  }
  if (els.codexSearchClearBtn) {
    els.codexSearchClearBtn.addEventListener('click', () => {
      SFX.click();
      if (els.codexSearchInput) {
        els.codexSearchInput.value = '';
        els.codexSearchInput.focus();
      }
      codexSearchQuery = '';
      renderCodex();
    });
  }
  els.modeBackHomeBtn.addEventListener('click', () => { SFX.click(); setActiveView('home'); });
  els.codexBackHomeBtn.addEventListener('click', () => { SFX.click(); setActiveView('home'); });
  els.codexGoBattleBtn.addEventListener('click', () => { SFX.click(); setActiveView('mode'); });
  els.selectBackModeBtn.addEventListener('click', () => { SFX.click(); setActiveView('mode'); });

  function setBgmDropdownOpen(open) {
    if (!els.bgmDropdown || !els.bgmDropdownMenu || !els.bgmDropdownBtn) return;
    const isOpen = !!open;
    els.bgmDropdown.classList.toggle('is-open', isOpen);
    els.bgmDropdownMenu.classList.toggle('hidden', !isOpen);
    els.bgmDropdownBtn.setAttribute('aria-expanded', String(isOpen));
  }

  function renderBgmDropdown() {
    if (!els.bgmDropdownMenu || !els.bgmDropdownLabel || !BGM.tracks) return;
    const current = BGM.currentTrack || BGM.tracks[0];
    els.bgmDropdownLabel.textContent = current ? current.name : '';
    els.bgmDropdownMenu.innerHTML = '';
    BGM.tracks.forEach(track => {
      const selected = current && track.id === current.id;
      const opt = document.createElement('button');
      opt.type = 'button';
      opt.className = 'bgm-dropdown-option' + (selected ? ' is-selected' : '');
      opt.setAttribute('role', 'option');
      opt.setAttribute('aria-selected', String(selected));
      opt.dataset.trackId = track.id;
      opt.textContent = track.name;
      opt.addEventListener('click', () => {
        if (!BGM.enabled) BGM.setEnabled(true);
        if (BGM.volume <= 0.001) BGM.setVolume(0.45);
        BGM.setTrack(track.id);
        SFX.click();
        setBgmDropdownOpen(false);
        syncSettingsUI();
      });
      els.bgmDropdownMenu.appendChild(opt);
    });
  }

  function syncSettingsUI() {
    if (!els.bgmToggleBtn) return;
    const bgmOn = BGM.enabled;
    const bgmPct = Math.round(BGM.volume * 100);
    els.bgmToggleBtn.classList.toggle('is-on', bgmOn);
    els.bgmToggleBtn.setAttribute('aria-checked', String(bgmOn));
    els.bgmToggleBtn.querySelector('.settings-switch-text').textContent = bgmOn ? '开启' : '关闭';
    els.bgmVolumeRange.value = String(bgmPct);
    els.bgmVolumeVal.textContent = bgmPct + '%';
    renderBgmDropdown();

    const sfxOn = SFX.enabled;
    const sfxPct = Math.round(SFX.volume * 100);
    els.sfxToggleBtn.classList.toggle('is-on', sfxOn);
    els.sfxToggleBtn.setAttribute('aria-checked', String(sfxOn));
    els.sfxToggleBtn.querySelector('.settings-switch-text').textContent = sfxOn ? '开启' : '关闭';
    els.sfxVolumeRange.value = String(sfxPct);
    els.sfxVolumeVal.textContent = sfxPct + '%';
  }

  function openSettingsModal() {
    setBgmDropdownOpen(false);
    syncSettingsUI();
    els.settingsModal.classList.remove('hidden');
  }
  function closeSettingsModal() {
    setBgmDropdownOpen(false);
    els.settingsModal.classList.add('hidden');
  }

  if (els.bgmDropdownBtn) {
    els.bgmDropdownBtn.addEventListener('click', e => {
      e.stopPropagation();
      SFX.click();
      const willOpen = els.bgmDropdownMenu && els.bgmDropdownMenu.classList.contains('hidden');
      setBgmDropdownOpen(willOpen);
    });
  }
  document.addEventListener('click', e => {
    if (els.bgmDropdown && !els.bgmDropdown.contains(e.target)) {
      setBgmDropdownOpen(false);
    }
  });

  syncSettingsUI();

  const unlockBgmOnce = () => {
    BGM.unlockAndPlay();
    window.removeEventListener('pointerdown', unlockBgmOnce);
    window.removeEventListener('keydown', unlockBgmOnce);
  };
  window.addEventListener('pointerdown', unlockBgmOnce, { passive: true });
  window.addEventListener('keydown', unlockBgmOnce, { passive: true });

  els.headerSettingsBtn.addEventListener('click', () => { SFX.click(); BGM.unlockAndPlay(); openSettingsModal(); });
  els.homeSettingsBtn.addEventListener('click', () => { SFX.click(); BGM.unlockAndPlay(); openSettingsModal(); });
  els.settingsCloseBtn.addEventListener('click', () => { SFX.click(); closeSettingsModal(); });
  els.settingsModal.addEventListener('click', e => { if (e.target === els.settingsModal) closeSettingsModal(); });
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && els.settingsModal && !els.settingsModal.classList.contains('hidden')) {
      closeSettingsModal();
    }
  });

  els.bgmToggleBtn.addEventListener('click', () => {
    BGM.setEnabled(!BGM.enabled);
    if (BGM.enabled && BGM.volume <= 0.001) BGM.setVolume(0.45);
    SFX.click();
    syncSettingsUI();
  });
  els.bgmVolumeRange.addEventListener('input', () => {
    const v = Number(els.bgmVolumeRange.value) / 100;
    if (v > 0 && !BGM.enabled) BGM.setEnabled(true);
    BGM.setVolume(v);
    syncSettingsUI();
  });

  els.sfxToggleBtn.addEventListener('click', () => {
    const next = !SFX.enabled;
    SFX.setEnabled(next);
    if (next && SFX.volume <= 0.001) SFX.setVolume(0.8);
    if (next) SFX.click();
    syncSettingsUI();
  });
  els.sfxVolumeRange.addEventListener('input', () => {
    const v = Number(els.sfxVolumeRange.value) / 100;
    if (v > 0 && !SFX.enabled) SFX.setEnabled(true);
    SFX.setVolume(v);
    syncSettingsUI();
  });
  els.sfxVolumeRange.addEventListener('change', () => {
    if (SFX.enabled && SFX.volume > 0) SFX.click();
  });
  els.resetMatchBtn.addEventListener('click', () => { SFX.click(); resetFullMatch(); });

  document.querySelectorAll('.mode-card').forEach(btn => {
    btn.addEventListener('click', () => {
      SFX.click();
      state.gameMode = btn.dataset.mode || '1v1_classic';
      resetFullMatch();
    });
  });

  els.confirmSelectBtn.addEventListener('click', () => {
    SFX.click();
    if (isTrainingMode()) {
      if (!state.draftPendingId) return;
      state.selectedPlayerIds = [state.draftPendingId];
      state.draftPendingId = null;
      startRoundArena();
    } else if (isDraftMode()) {
      if (!state.draftPendingId) return;
      if (getDraftTurnTeam() === 'player') state.selectedPlayerIds.push(state.draftPendingId);
      else state.selectedAiIds.push(state.draftPendingId);
      state.draftPendingId = null;
      state.draftStep += 1;
      const total = is2v2Mode() ? 4 : 2;
      if (state.draftStep >= total) startRoundArena();
      else renderSelectScreen();
    } else {
      startRoundArena();
    }
  });

  els.skipDraftBtn.addEventListener('click', () => {
    if (isTrainingMode()) {
      SFX.click();
      const pick = CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
      state.selectedPlayerIds = [pick.id];
      state.draftPendingId = null;
      startRoundArena();
      return;
    }
    if (!isDraftMode()) return;
    SFX.click();
    const taken = new Set([...state.selectedPlayerIds, ...state.selectedAiIds]);
    const avail = CHARACTERS.filter(c => !taken.has(c.id));
    if (avail.length === 0) return;
    const pick = avail[Math.floor(Math.random() * avail.length)];
    if (getDraftTurnTeam() === 'player') state.selectedPlayerIds.push(pick.id);
    else state.selectedAiIds.push(pick.id);
    state.draftPendingId = null;
    state.draftStep += 1;
    const total = is2v2Mode() ? 4 : 2;
    if (state.draftStep >= total) startRoundArena();
    else renderSelectScreen();
  });

  // Detail modal
  els.detailCloseBtn.addEventListener('click', () => { SFX.click(); closeDetailModal(); });
  els.detailModal.addEventListener('click', e => { if (e.target === els.detailModal) closeDetailModal(); });
  els.detailPrevBtn.addEventListener('click', () => {
    SFX.click();
    const idx = CHARACTERS.findIndex(c => c.id === state.detailCharId);
    const prev = CHARACTERS[(idx - 1 + CHARACTERS.length) % CHARACTERS.length];
    openDetailModal(prev.id);
  });
  els.detailNextBtn.addEventListener('click', () => {
    SFX.click();
    const idx = CHARACTERS.findIndex(c => c.id === state.detailCharId);
    const next = CHARACTERS[(idx + 1) % CHARACTERS.length];
    openDetailModal(next.id);
  });
  if (els.detailModePortraitBtn) {
    els.detailModePortraitBtn.addEventListener('click', () => {
      if (!state.detailCharId || typeof SkinManager === 'undefined') return;
      SFX.click();
      const sel = SkinManager.getActiveSelection(state.detailCharId);
      SkinManager.setCharacterSkin(state.detailCharId, sel.skinIndex, 'portrait');
      renderDetailSkins(state.detailCharId);
      syncCharacterSkinInDom(state.detailCharId);
    });
  }
  if (els.detailModeL2dBtn) {
    els.detailModeL2dBtn.addEventListener('click', () => {
      if (!state.detailCharId || typeof SkinManager === 'undefined') return;
      const sel = SkinManager.getActiveSelection(state.detailCharId);
      if (!sel.hasL2d) return;
      SFX.click();
      SkinManager.setCharacterSkin(state.detailCharId, sel.skinIndex, 'l2d');
      renderDetailSkins(state.detailCharId);
      syncCharacterSkinInDom(state.detailCharId);
    });
  }

  // Aim & launch + Training dummy placement
  let aimPointerId = null;
  function getCanvasCoords(clientX, clientY) {
    const rect = els.arenaCanvas.getBoundingClientRect();
    return {
      x: (clientX - rect.left) * (state.arenaSize / rect.width),
      y: (clientY - rect.top) * (state.arenaSize / rect.height)
    };
  }

  els.arenaCanvas.addEventListener('pointerdown', e => {
    if (isTrainingMode() && (state.phase === 'place_dummy' || state.training.repositioning)) {
      if (e.pointerType !== 'mouse') e.preventDefault();
      const pt = getCanvasCoords(e.clientX, e.clientY);
      placeOrMoveTrainingDummy(pt.x, pt.y);
      return;
    }
    if (state.phase !== 'aim') return;
    if (e.pointerType !== 'mouse') e.preventDefault();
    aimPointerId = e.pointerId;
    try { els.arenaCanvas.setPointerCapture(e.pointerId); } catch (_) {}
    updateAimFromPointer(e.clientX, e.clientY);
  });

  els.arenaCanvas.addEventListener('pointermove', e => {
    if (isTrainingMode() && (state.phase === 'place_dummy' || state.training.repositioning)) {
      state.training.hoverPoint = getCanvasCoords(e.clientX, e.clientY);
      return;
    }
    if (state.phase !== 'aim') return;
    if (e.pointerType === 'mouse' || aimPointerId === e.pointerId) {
      if (aimPointerId === e.pointerId && e.pointerType !== 'mouse') e.preventDefault();
      updateAimFromPointer(e.clientX, e.clientY);
    }
  });

  els.arenaCanvas.addEventListener('pointerup', e => {
    if (aimPointerId !== e.pointerId) return;
    aimPointerId = null;
    try { els.arenaCanvas.releasePointerCapture(e.pointerId); } catch (_) {}
    if (state.phase === 'aim') {
      updateAimFromPointer(e.clientX, e.clientY);
      launchBalls();
    }
  });

  els.arenaCanvas.addEventListener('pointercancel', e => {
    if (aimPointerId !== e.pointerId) return;
    aimPointerId = null;
    try { els.arenaCanvas.releasePointerCapture(e.pointerId); } catch (_) {}
  });

  // Prevent mobile WebView scroll from interrupting drag-to-aim
  els.arenaCanvas.addEventListener('touchmove', e => {
    if (state.phase === 'aim') e.preventDefault();
  }, { passive: false });

  els.launchBtn.addEventListener('click', () => launchBalls());

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !els.detailModal.classList.contains('hidden')) { closeDetailModal(); return; }
    if (state.view === 'arena' && state.phase === 'aim') {
      if (e.code === 'Space') { e.preventDefault(); launchBalls(); }
      else if (!is2v2Mode() && (e.key === 'ArrowLeft' || e.key === 'ArrowUp')) { state.aimAngle -= 0.12; }
      else if (!is2v2Mode() && (e.key === 'ArrowRight' || e.key === 'ArrowDown')) { state.aimAngle += 0.12; }
    }
  });

  // Training mode console & stats controls
  function applyTrainingDummyHp(newVal) {
    const hp = Math.max(1, Math.min(999999, Math.round(Number(newVal) || 10000)));
    state.training.dummyMaxHp = hp;
    if (els.trDummyHpInput) els.trDummyHpInput.value = String(hp);
    const dummy = state.balls.find(b => b.isTrainingDummy);
    if (dummy) {
      dummy.maxHp = hp;
      dummy.hp = hp;
      if (dummy.dummyDead) respawnTrainingDummy(dummy);
      addFloatText(dummy.x, dummy.y - dummy.radius - 6, `生命设为 ${hp}`, '#fde68a');
      updateHud();
    }
  }
  if (els.trApplyHpBtn) {
    els.trApplyHpBtn.addEventListener('click', () => { SFX.click(); applyTrainingDummyHp(els.trDummyHpInput.value); });
  }
  if (els.trDummyHpInput) {
    els.trDummyHpInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') { SFX.click(); applyTrainingDummyHp(els.trDummyHpInput.value); }
    });
  }
  document.querySelectorAll('.tr-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => { SFX.click(); applyTrainingDummyHp(btn.dataset.hp); });
  });
  if (els.trRepositionBtn) {
    els.trRepositionBtn.addEventListener('click', () => {
      if (!isTrainingMode()) return;
      SFX.click();
      state.training.repositioning = true;
      els.aimBanner.classList.remove('hidden');
      setAimBannerText('🪵 请在场地内点击任意位置重新放置测试木桩', false);
      els.hudPhaseText.textContent = '重放木桩';
    });
  }
  if (els.trDummyMoveToggle) {
    els.trDummyMoveToggle.addEventListener('change', () => {
      SFX.click();
      state.training.dummyMovable = !!els.trDummyMoveToggle.checked;
      syncTrainingConsoleUI();
      const dummy = state.balls.find(b => b.isTrainingDummy);
      if (dummy && !dummy.dummyDead) {
        if (state.training.dummyMovable) {
          const spd = Math.max(0.05, Number(state.training.dummySpeed) || 2.0);
          dummy.baseSpeedCells = spd;
          dummy.speedCells = spd;
          const ang = Math.random() * Math.PI * 2;
          dummy.vx = Math.cos(ang) * spd * state.cellSize;
          dummy.vy = Math.sin(ang) * spd * state.cellSize;
          addFloatText(dummy.x, dummy.y - dummy.radius - 6, '木桩开始移动', '#fde68a');
        } else {
          dummy.baseSpeedCells = 0;
          dummy.speedCells = 0;
          dummy.vx = 0; dummy.vy = 0;
          addFloatText(dummy.x, dummy.y - dummy.radius - 6, '木桩已静止', '#fde68a');
        }
        updateHud();
      }
    });
  }
  if (els.trDummySpeedRange) {
    els.trDummySpeedRange.addEventListener('input', () => {
      const spd = Math.round(Math.max(0.05, Math.min(6.0, Number(els.trDummySpeedRange.value) || 2.0)) * 20) / 20;
      state.training.dummySpeed = spd;
      if (els.trDummySpeedVal) els.trDummySpeedVal.textContent = `${spd.toFixed(2)} 格/秒`;
      const dummy = state.balls.find(b => b.isTrainingDummy);
      if (dummy && state.training.dummyMovable) {
        dummy.baseSpeedCells = spd;
        dummy.speedCells = spd;
        const cur = Math.hypot(dummy.vx, dummy.vy);
        if (cur > 0.01) {
          dummy.vx = (dummy.vx / cur) * spd * state.cellSize;
          dummy.vy = (dummy.vy / cur) * spd * state.cellSize;
        }
        updateHud();
      }
    });
  }

  // Training: Dummy collision damage toggle & value
  function applyTrainingDummyColDmg(val) {
    const dmg = Math.max(0, Math.min(9999, Math.round(Number(val) || 0)));
    state.training.dummyColDmg = dmg;
    if (els.trDummyColInput) els.trDummyColInput.value = String(dmg);
    if (els.trDummyColRange) els.trDummyColRange.value = String(Math.min(100, Math.max(1, dmg)));
    if (els.trDummyColVal) els.trDummyColVal.textContent = `${dmg} 点`;
    const dummy = state.balls.find(b => b.isTrainingDummy);
    if (dummy) {
      dummy.collisionDmg = state.training.dummyColEnabled ? dmg : 0;
      updateHud();
    }
  }
  if (els.trDummyColToggle) {
    els.trDummyColToggle.addEventListener('change', () => {
      SFX.click();
      state.training.dummyColEnabled = !!els.trDummyColToggle.checked;
      syncTrainingConsoleUI();
      const dummy = state.balls.find(b => b.isTrainingDummy);
      if (dummy) {
        dummy.collisionDmg = state.training.dummyColEnabled ? (Number(state.training.dummyColDmg) || 0) : 0;
        addFloatText(dummy.x, dummy.y - dummy.radius - 6, state.training.dummyColEnabled ? `木桩碰撞伤 ${dummy.collisionDmg}` : '木桩无碰撞伤', '#fca5a5');
        updateHud();
      }
    });
  }
  if (els.trDummyColRange) {
    els.trDummyColRange.addEventListener('input', () => applyTrainingDummyColDmg(els.trDummyColRange.value));
  }
  if (els.trDummyColInput) {
    els.trDummyColInput.addEventListener('input', () => applyTrainingDummyColDmg(els.trDummyColInput.value));
  }

  // Training: Environmental sourceless damage / healing toggle, mode & rate
  function applyTrainingEnvRate(val) {
    const rate = Math.max(0, Math.min(9999, Math.round(Number(val) || 0)));
    state.training.envRate = rate;
    if (els.trEnvRateInput) els.trEnvRateInput.value = String(rate);
    if (els.trEnvRateRange) els.trEnvRateRange.value = String(Math.min(100, Math.max(1, rate)));
    if (els.trEnvRateVal) els.trEnvRateVal.textContent = `${rate} 点/秒`;
  }
  if (els.trEnvEffectToggle) {
    els.trEnvEffectToggle.addEventListener('change', () => {
      SFX.click();
      state.training.envEnabled = !!els.trEnvEffectToggle.checked;
      state.training.envTick = 0;
      syncTrainingConsoleUI();
    });
  }
  if (els.trEnvModeDmgBtn) {
    els.trEnvModeDmgBtn.addEventListener('click', () => {
      SFX.click();
      state.training.envMode = 'damage';
      state.training.envTick = 0;
      syncTrainingConsoleUI();
    });
  }
  if (els.trEnvModeHealBtn) {
    els.trEnvModeHealBtn.addEventListener('click', () => {
      SFX.click();
      state.training.envMode = 'heal';
      state.training.envTick = 0;
      syncTrainingConsoleUI();
    });
  }
  if (els.trEnvRateRange) {
    els.trEnvRateRange.addEventListener('input', () => applyTrainingEnvRate(els.trEnvRateRange.value));
  }
  if (els.trEnvRateInput) {
    els.trEnvRateInput.addEventListener('input', () => applyTrainingEnvRate(els.trEnvRateInput.value));
  }

  if (els.trCharSelect) {
    els.trCharSelect.addEventListener('change', () => {
      if (!isTrainingMode()) return;
      const cid = els.trCharSelect.value;
      if (!CHAR_MAP[cid]) return;
      SFX.click();
      state.selectedPlayerIds = [cid];
      startRoundArena({ keepDummy: true });
    });
  }
  if (els.trResetCdBtn) {
    els.trResetCdBtn.addEventListener('click', () => {
      if (!isTrainingMode()) return;
      resetPlayerCooldowns();
      updateHud();
    });
  }
  if (els.trFullHealBtn) {
    els.trFullHealBtn.addEventListener('click', () => {
      if (!isTrainingMode()) return;
      healTrainingPlayersFull();
      updateHud();
    });
  }
  if (els.trPauseBtn) {
    els.trPauseBtn.addEventListener('click', () => {
      if (!isTrainingMode()) return;
      SFX.click();
      state.training.paused = !state.training.paused;
      syncTrainingConsoleUI();
      if (state.phase === 'battle') {
        els.hudPhaseText.textContent = state.training.paused ? '已暂停' : '测试中';
      }
    });
  }
  if (els.trResetStatsBtn) {
    els.trResetStatsBtn.addEventListener('click', () => {
      if (!isTrainingMode()) return;
      SFX.click();
      resetTrainingStats();
    });
  }

  syncTrainingConsoleUI();

  window.addEventListener('resize', () => {
    if (state.view === 'arena') {
      resizeCanvas();
      drawArena(els.arenaCanvas.getContext('2d'));
    }
  });
}

function syncTrainingConsoleUI() {
  const tr = state.training;
  if (els.trDummyMoveToggle) els.trDummyMoveToggle.checked = !!tr.dummyMovable;
  if (els.trSpeedWrap) els.trSpeedWrap.classList.toggle('hidden', !tr.dummyMovable);
  if (els.trDummySpeedRange) els.trDummySpeedRange.value = Number(tr.dummySpeed || 2.0).toFixed(2);
  if (els.trDummySpeedVal) els.trDummySpeedVal.textContent = `${Number(tr.dummySpeed || 2.0).toFixed(2)} 格/秒`;

  if (els.trDummyColToggle) els.trDummyColToggle.checked = !!tr.dummyColEnabled;
  if (els.trDummyColWrap) els.trDummyColWrap.classList.toggle('hidden', !tr.dummyColEnabled);
  const colDmg = Math.max(0, Math.round(Number(tr.dummyColDmg) || 0));
  if (els.trDummyColRange) els.trDummyColRange.value = String(Math.min(100, Math.max(1, colDmg)));
  if (els.trDummyColInput) els.trDummyColInput.value = String(colDmg);
  if (els.trDummyColVal) els.trDummyColVal.textContent = `${colDmg} 点`;

  if (els.trEnvEffectToggle) els.trEnvEffectToggle.checked = !!tr.envEnabled;
  if (els.trEnvEffectWrap) els.trEnvEffectWrap.classList.toggle('hidden', !tr.envEnabled);
  const isHeal = tr.envMode === 'heal';
  if (els.trEnvModeDmgBtn) els.trEnvModeDmgBtn.classList.toggle('is-active', !isHeal);
  if (els.trEnvModeHealBtn) els.trEnvModeHealBtn.classList.toggle('is-active', isHeal);
  if (els.trEnvRateLabel) els.trEnvRateLabel.textContent = isHeal ? '每秒环境治疗' : '每秒无来源伤害';
  const envRate = Math.max(0, Math.round(Number(tr.envRate) || 0));
  if (els.trEnvRateRange) els.trEnvRateRange.value = String(Math.min(100, Math.max(1, envRate)));
  if (els.trEnvRateInput) els.trEnvRateInput.value = String(envRate);
  if (els.trEnvRateVal) {
    els.trEnvRateVal.textContent = `${envRate} 点/秒`;
    els.trEnvRateVal.style.color = isHeal ? '#4ade80' : '#fb7185';
  }

  if (els.trPauseBtn) {
    els.trPauseBtn.classList.toggle('is-paused', !!tr.paused);
    els.trPauseBtn.textContent = tr.paused ? '▶ 继续游戏' : '⏸ 暂停游戏';
  }
}

function updateLoadingUI(loaded, total, statusText) {
  const safeTotal = Math.max(1, total || 1);
  const safeLoaded = Math.max(0, Math.min(safeTotal, loaded || 0));
  const pct = Math.round((safeLoaded / safeTotal) * 100);
  if (els.loadingProgressFill) els.loadingProgressFill.style.width = `${pct}%`;
  if (els.loadingProgressPct) els.loadingProgressPct.textContent = `${pct}%`;
  if (els.loadingProgressCount) els.loadingProgressCount.textContent = `${safeLoaded} / ${safeTotal}`;
  if (els.loadingStatusText && statusText) els.loadingStatusText.textContent = statusText;
}

function finishLoadingScreen() {
  if (els.appShell) els.appShell.classList.remove('is-preloading');
  if (els.loadingScreen) {
    els.loadingScreen.classList.add('is-done');
    setTimeout(() => {
      if (els.loadingScreen) els.loadingScreen.classList.add('hidden');
    }, 450);
  }
}

window.addEventListener('load', () => {
  bindDom();
  wireEvents();
  renderHomeRibbon();
  setActiveView('home');

  const loaderPromise = typeof preloadGameAssets === 'function'
    ? preloadGameAssets(({ loaded, total, statusText }) => {
        updateLoadingUI(loaded, total, statusText);
      })
    : Promise.resolve();

  loaderPromise.finally(() => {
    const total = Object.keys(AVATARS).length + Object.keys(FULL_ART).length + 2;
    updateLoadingUI(total, total, '资源加载完成，正在进入竞技场…');
    setTimeout(finishLoadingScreen, 180);
  });
});


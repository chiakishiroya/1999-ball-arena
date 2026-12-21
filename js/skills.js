/* === MODULE: PHYSICS, SUMMONS & ALL 32 CHARACTER SKILLS === */

function createBall(team, charDef, cellX, cellY) {
  const C = state.cellSize;
  return {
    uid: uid(),
    isSummon: false,
    team,
    id: charDef.id,
    name: charDef.name,
    accent: charDef.accent,
    hp: charDef.hp,
    maxHp: charDef.hp,
    collisionDmg: charDef.collisionDmg,
    baseSpeedCells: charDef.speedCells,
    speedCells: charDef.speedCells,
    radius: C * 0.5,
    x: cellX * C,
    y: cellY * C,
    vx: 0,
    vy: 0,
    aimAngle: 0,

    // Per-character battle stats
    statDmgDealt: 0,
    statHealDone: 0,
    statDmgTaken: 0,

    // Unified status fields
    shield: 0,
    tempShield: 0,
    ccImmune: false,
    ccImmuneTimer: 0,
    offField: false,
    invuln: false,
    rootTimer: 0,
    selfHaltTimer: 0,
    silenceTimer: 0,
    stunTimer: 0,
    collisionImmunity: 0,
    burnTimer: 0,
    burnTick: 0.5,
    burnSourceTeam: null,
    burnSourceUnit: null,
    poisonTimer: 0,
    poisonTick: 0.5,
    poisonInterval: 0.5,
    poisonSourceTeam: null,
    poisonSourceUnit: null,
    sothebyPoisonLinger: 0,
    sothebyPoisonTick: 0.3,
    sothebyPoisonTeam: null,
    sothebyHealLinger: 0,
    sothebyHealTick: 0.75,
    glyndwrBuffTimer: 0,
    rippleTimer: 0,
    rippleTick: 1.0,
    inNarcissusPool: false,
    narcissusDiving: false,
    narcissusDiveTimer: 0,
    narcissusEmergeX: 0,
    narcissusEmergeY: 0,
    jiuDotTimer: 0,
    jiuDotTick: 1.0,
    jiuDotSourceTeam: null,
    jiuDotSourceUnit: null,
    jiuSlowTimer: 0,
    isoldeTickCd: 0,

    // Per-character skill state
    skillCd: 0,
    skillTimer: 0,
    // Nautika
    nautikaDrainTick: 0.5,
    nautikaBlood: 0,
    nautikaBloodSinceSpear: 0,
    nautikaHpLostAccum: 0,
    nautikaBonusMaxHp: 0,
    nautikaAscendActive: false,
    nautikaAscendShots: 0,
    nautikaAscendFired: 0,
    nautikaAscendTick: 0,
    nautikaAscendEndTimer: 0,
    nautikaSpearWindup: 0,
    nautikaSpearAimAng: 0,
    // Aknight
    aknightCharging: false,
    aknightChargeTime: 0,
    // Druvis
    druvisActive: false,
    // 37
    char37Count: 0,
    // Lucy
    lucyOrbs: 0,
    lucyOrbTick: 0.7,
    lucyFiring: false,
    lucyFireDelay: 0,
    lucyOverdrive: false,
    // J
    jBlocking: false,
    jBlockTimer: 0,
    jCounterTriggered: false,
    jCounterUsedThisGuard: false,
    jIsEndGuardCounter: false,
    jChargeTimer: 0,
    jDashing: false,
    jDashAngle: 0,
    jDashTimer: 0,
    jSlashTimer: 0,
    jSlashDuration: 0.20,
    jSlashAngle: 0,
    jFacingAngle: 0,
    jSlashHitUids: null,
    jSlashShieldGranted: false,
    jNextBlockCdReduce: 0,
    // Corvus
    corvusTargetUid: null,
    corvusConnTime: 0,
    corvusTick: 0,
    // Semmelweis
    semmelTick: 0,
    semmelWasIn: false,
    semmelLost: 0,
    semmelWindup: 0,
    semmelLungeTimer: 0,
    semmelLungeAngle: 0,
    // Greyblue
    greyDragonTick: 2.0,
    greyLapActive: false,
    greyLapPhase: 'none',
    greyApproachX: 0,
    greyApproachY: 0,
    greyLapDist: 0,
    greyLapDir: 0,
    // Mercuria
    mercuriaStars: [],
    // Hedone
    hedoneCount: 0,
    hedoneDetonateTimer: 0,
    // Spathodea
    spathStacks: 0,
    spathWindup: 0,
    spathTargetUid: null,
    spathChained: false,
    // Kakania
    swapCharges: 0,
    // Hissabeth
    hissabethChanneling: false,
    hissabethSpawned: 0,
    hissabethSpawnTick: 0,
    hissabethDmgTaken: 0,
    // Peshta
    peshtaRecord: 0,
    peshtaActive: false,
    peshtaStage: 0,
    peshtaWindup: 0,
    peshtaDashTimer: 0,
    peshtaDashAngle: 0,
    // Rubuska
    rubuskaCd: 0,
    rubuskaRevives: 0,
    rubuskaShadow: null,
    // Charon
    charonWraiths: 0,
    charonWindup: 0,
    charonLaserActive: false,
    // Lorenz
    lorenzOrbTick: 2.4,
    // Voyager
    voyagerTick: 1.7,
    // Marianna & Dread Bullet Buff
    dreadBuffStacks: 0,
    dreadBuffTimer: 0,
    mariannaDrainTick: 0.8,
    mariannaLost: 0,
    mariannaCharging: false,
    mariannaChargeTime: 0,
    mariannaInterrupted: false,
    // Drake
    inOwnDrakeArena: false,
    drakeTeleportWindup: 0,
    drakeSwordAngle: 0,
    drakeSwordHitCds: {},
    // Echosong
    echosongTick: 0.27,
    echosongRainTimer: 0,
    echosongRainTick: 0.27,
    echosongRainTeam: null,
    echosongRainOwnerUid: null,
    bkornScanAngle: Math.random() * Math.PI * 2,
    bkornScanHitCd: {},
    bkornMarkTimer: 0,
    bkornMarkOwnerUid: null,
    sonettoDomainCd: 7.0,
    sonettoCastCd: 2.0,
    // Marcus
    marcusGlyphTick: 1.6,
    marcusLanternTick: 6.0,
    // Chengheguang
    chengActive: false,
    chengStep: 0,
    chengStepTimer: 0,
    chengRemaining: 0,
    // Aisling
    aislingMode: 0,
    aislingStaffActive: false,
    aislingStaffPhase: 0,
    aislingStaffTimer: 0,
    aislingStaffAngle: 0,
    aislingStaffHitSet: new Set(),
    aislingBoltsFired: new Set(),
    aislingRuneWindup: 0,
    aislingRunePos: null,
    // Cooper
    cooperShieldHp: 0,
    // Marsha
    marshaCharging: false,
    marshaChargeTimer: 0,
    // Recoleta
    recoletaMazePhase: 'idle', // 'idle' | 'channel' | 'fire'
    recoletaSpearTick: 0,
    recoletaFireTick: 0,
    recoletaSpears: [],
    recoletaPageTimer: 0,
    cooperShieldAngle: 0,
    cooperShieldCd: 0,
    cooperNoDmgTimer: 0,
    cooperRepairTick: 0.8,
    cooperHitCds: {},
    // Bozeti
    bozetiDrainTick: 1.0,
    bozetiLossAccum: 0,
    bozetiClay: 0,
    bozetiPickupTick: 3.0
  };
}

function spawnEvelynCandy(owner, C, S) {
  const margin = 0.9 * C;
  const minGap = 2.0 * C;
  let bestX = margin + Math.random() * Math.max(10, S - 2 * margin);
  let bestY = margin + Math.random() * Math.max(10, S - 2 * margin);
  let bestMinD = -1;
  for (let tries = 0; tries < 40; tries++) {
    const cx = margin + Math.random() * Math.max(10, S - 2 * margin);
    const cy = margin + Math.random() * Math.max(10, S - 2 * margin);
    let minD = Infinity;
    for (const c of state.evelynCandies) {
      const d = dist(cx, cy, c.x, c.y);
      if (d < minD) minD = d;
    }
    if (owner.evelynChainNodes) {
      for (const nd of owner.evelynChainNodes) {
        const d = dist(cx, cy, nd.x, nd.y);
        if (d < minD) minD = d;
      }
    }
    if (minD >= minGap) { bestX = cx; bestY = cy; break; }
    if (minD > bestMinD) { bestMinD = minD; bestX = cx; bestY = cy; }
  }
  state.evelynCandies.push({
    uid: uid(), ownerUid: owner.uid, team: owner.team,
    x: bestX, y: bestY, bornAt: state.battleTime
  });
}

function lockBestEvelynCandy(b) {
  if (!b || b.id !== 'evelyn' || b.hp <= 0) return null;
  const ownCandies = (state.evelynCandies || []).filter(c => c.ownerUid === b.uid);
  if (ownCandies.length === 0) {
    b.evelynTargetCandyUid = null;
    return null;
  }
  if (ownCandies.length === 1) {
    b.evelynTargetCandyUid = ownCandies[0].uid;
    return ownCandies[0];
  }
  const C = state.cellSize;
  const S = state.arenaSize;
  const spd = Math.max(getEffectiveSpeedPx(b), Math.hypot(b.vx || 0, b.vy || 0), 1);
  const baseAng = Math.atan2(b.vy || 0, b.vx || 1);
  const turnRate = 50 * Math.PI / 180;
  const pickR = b.radius + 0.34 * C;
  const stepDt = 0.08;
  const maxSteps = 32; // 2.56s lookahead

  let bestCandy = ownCandies[0];
  let bestScore = Infinity;

  for (const c of ownCandies) {
    let sx = b.x, sy = b.y;
    let ang = baseAng;
    let bounces = 0;
    let hitTime = Infinity;
    let minDist = dist(sx, sy, c.x, c.y);

    if (minDist <= pickR) {
      hitTime = 0;
    } else {
      for (let st = 1; st <= maxSteps; st++) {
        const tgtAng = Math.atan2(c.y - sy, c.x - sx);
        ang = turnToward(ang, tgtAng, turnRate * stepDt);
        let vx = Math.cos(ang) * spd;
        let vy = Math.sin(ang) * spd;
        sx += vx * stepDt;
        sy += vy * stepDt;
        let bounced = false;
        if (sx < b.radius) { sx = b.radius; vx = Math.abs(vx); bounced = true; }
        else if (sx > S - b.radius) { sx = S - b.radius; vx = -Math.abs(vx); bounced = true; }
        if (sy < b.radius) { sy = b.radius; vy = Math.abs(vy); bounced = true; }
        else if (sy > S - b.radius) { sy = S - b.radius; vy = -Math.abs(vy); bounced = true; }
        if (bounced) {
          bounces += 1;
          ang = Math.atan2(vy, vx);
        }
        const d = dist(sx, sy, c.x, c.y);
        if (d < minDist) minDist = d;
        if (d <= pickR) {
          hitTime = st * stepDt;
          break;
        }
      }
    }

    let score;
    if (hitTime < Infinity) {
      score = hitTime + bounces * 0.45;
    } else {
      let angDiff = Math.abs(Math.atan2(c.y - b.y, c.x - b.x) - baseAng);
      while (angDiff > Math.PI) angDiff = Math.abs(angDiff - Math.PI * 2);
      score = 10.0 + (minDist / spd) + (angDiff / turnRate) * 0.5 + bounces * 0.45;
    }

    if (score < bestScore) {
      bestScore = score;
      bestCandy = c;
    }
  }

  b.evelynTargetCandyUid = bestCandy.uid;
  return bestCandy;
}

function triggerPaperLanternHeal(s, C) {
  let healed = false;
  for (const ally of state.balls) {
    if (ally.team === s.team && ally.hp > 0 && !ally.offField && dist(s.x, s.y, ally.x, ally.y) <= 1.5 * C + ally.radius) {
      applyHeal(ally, 3, '#fbbf24', s);
      healed = true;
    }
  }
  for (const sm of state.summons) {
    if (sm.summonType === 'paper_giant' && sm.team === s.team && sm.hp > 0 && dist(s.x, s.y, sm.x, sm.y) <= 1.5 * C + sm.radius) {
      applyHeal(sm, 3, '#fbbf24', s);
      healed = true;
    }
  }
  spawnShockwave(s.x, s.y, 1.5 * C, healed ? '#fde047' : 'rgba(251, 191, 36, 0.55)', 0.35, 2.0);
  if (healed) SFX.heal();
  s.hp = Math.max(0, s.hp - 1);
  if (s.hp <= 0) spawnParticles(s.x, s.y, '#fbbf24', 10);
}

function spawnMariannaPickup(owner) {
  const C = state.cellSize;
  const S = state.arenaSize;
  const margin = C * 0.55;
  const x = margin + Math.random() * (S - margin * 2);
  const y = margin + Math.random() * (S - margin * 2);
  if (!state.mariannaPickups) state.mariannaPickups = [];
  state.mariannaPickups.push({
    uid: uid(), ownerUid: owner.uid, team: owner.team, x, y, pulse: Math.random() * 6
  });
}

function initBattleEntities() {
  const C = state.cellSize;
  const S = state.arenaSize;
  state.twinPairs = {};
  state.twinLasers = [];
  state.twinOrbitalZones = [];
  state.phantomKnights = [];
  state.recoletaPages = [];
  state.blackHoles = [];
  state.nautikaSkySpears = [];
  state.igorRockets = [];
  state.narcissusPools = [];
  state.spatialRifts = [];
  state.narcissusRipples = [];
  state.sonettoDomains = [];
  state.sonettoBeams = [];

  // Expand any 'twins' character into two tightly adjacent independent character balls (左伶 ⭐ & 右伶 ⛰️)
  const expandedBalls = [];
  for (const b of state.balls) {
    if (b.id === 'twins' && !b.twinRole) {
      const r = b.radius;
      const baseY = Math.max(r * 2 + 4, Math.min(S - r * 2 - 4, b.y));
      // Left Twin (左伶 ⭐): 70 / 5.0 / 4.25
      b.twinRole = 'left';
      b.name = '左伶 ⭐';
      b.avatarId = 'twins_left';
      b.hp = 70;
      b.maxHp = 70;
      b.collisionDmg = 5.0;
      b.baseSpeedCells = 4.25;
      b.y = baseY - r - 1;
      b.twinSpinTimer = 0;

      // Right Twin (右伶 ⛰️): 70 / 5.0 / 4.25
      const rt = createBall(b.team, CHAR_MAP['twins'], b.x / C, (baseY + r + 1) / C);
      rt.twinRole = 'right';
      rt.name = '右伶 ⛰️';
      rt.avatarId = 'twins_right';
      rt.hp = 70;
      rt.maxHp = 70;
      rt.collisionDmg = 5.0;
      rt.baseSpeedCells = 4.25;
      rt.x = b.x;
      rt.y = baseY + r + 1;
      rt.aimAngle = b.aimAngle;
      rt.twinSpinTimer = 0;
      rt.twinSpinAngle = 0;
      rt.twinSpinHitCds = {};

      const pairId = b.uid;
      b.twinPairId = pairId;
      b.twinPartnerUid = rt.uid;
      rt.twinPairId = pairId;
      rt.twinPartnerUid = b.uid;

      state.twinPairs[pairId] = {
        pairId,
        team: b.team,
        leftUid: b.uid,
        rightUid: rt.uid,
        soloCd: 4.0,
        duoCd: 15.0,
        duoPhase: 'none',
        duoAnchorUid: null,
        duoMoverUid: null,
        duoTimer: 0,
        duoTimeout: 0,
        duoReappearX: b.x,
        duoReappearY: baseY
      };
      expandedBalls.push(b, rt);
    } else {
      expandedBalls.push(b);
    }
  }
  state.balls = expandedBalls;

  state.balls.forEach(b => {
    // Set initial cooldowns
    if (b.id === 'beryl') { b.skillCd = 3.2; b.berylGemCd = 2.7; b.berylGems = []; b.berylDmgAccum = 0; }
    else if (b.id === 'aknight') b.skillCd = 5.0;
    else if (b.id === 'sotheby') b.skillCd = 3.0;
    else if (b.id === 'druvis') b.skillCd = 6.0;
    else if (b.id === 'char37') b.skillCd = 1.1;
    else if (b.id === 'rhiannon') { b.skillCd = 6.0; b.glyndwrRespawnTimer = 0; }
    else if (b.id === 'charJ') b.skillCd = 5.0;
    else if (b.id === 'ulrich') b.skillCd = 5.0;
    else if (b.id === 'corvus') b.skillCd = 0; // Ready on approach
    else if (b.id === 'greyblue') b.skillCd = 11.0;
    else if (b.id === 'mercuria') b.skillCd = 2.5;
    else if (b.id === 'hedone') b.skillCd = 2.25;
    else if (b.id === 'spathodea') b.skillCd = 3.0;
    else if (b.id === 'kakania') b.skillCd = 10.0;
    else if (b.id === 'echosong') b.skillCd = 5.0;
    else if (b.id === 'bkornblume') b.skillCd = 3.5;
    else if (b.id === 'sonetto') { b.skillCd = 7.0; b.sonettoDomainCd = 7.0; b.sonettoCastCd = 2.0; }
    else if (b.id === 'hissabeth') b.skillCd = 8.0;
    else if (b.id === 'peshta') b.skillCd = 10.0;
    else if (b.id === 'charon') b.skillCd = 9.0;
    else if (b.id === 'lorenz') b.skillCd = 8.0;
    else if (b.id === 'marianna') {
      b.skillCd = 1.0;
      b.mariannaDrainTick = 0.8;
      b.mariannaLost = 0;
      b.mariannaCharging = false;
      b.mariannaChargeTime = 0;
      b.mariannaInterrupted = false;
      if (!state.mariannaPickups) state.mariannaPickups = [];
      for (let k = 0; k < 3; k++) spawnMariannaPickup(b);
    }
    else if (b.id === 'drake') b.skillCd = 6.0;
    else if (b.id === 'chengheguang') b.skillCd = 8.0;
    else if (b.id === 'aisling') b.skillCd = 2.5;
    else if (b.id === 'bozeti') b.skillCd = 9.0;
    else if (b.id === 'charlie') b.skillCd = 6.0;
    else if (b.id === 'liangyue') { b.skillCd = 4.0; b.liangyuePhase = 0; b.liangyueTimer = 0; b.liangyueAimAng = 0; b.liangyueSweep = null; }
    else if (b.id === 'lusijian') { b.skillCd = 3.2; b.lusiStep = 0; b.lusiChannelTimer = 0; }
    else if (b.id === 'evelyn') { b.skillCd = 2.7; b.evelynCombo = 0; b.evelynHasteTimer = 0; b.evelynUltTimer = 0; b.evelynChainNodes = []; b.evelynTargetCandyUid = null; }
    else if (b.id === 'jiuniangzi') { b.jiuStacks = 3; b.jiuThrowCd = 3.0; b.jiuDrinkCd = 9.0; b.jiuDrinking = false; b.jiuDrinkInterval = 0.7; b.jiuDrinkTick = 0.7; }
    else if (b.id === 'dikke') { b.skillCd = 4.0; b.dikkeCount = 0; b.dikkePhase = 'idle'; b.dikkeTimer = 0; b.dikkeAngle = Math.atan2(b.vy || 0, b.vx || 1); b.dikkeHitSet = null; b.dikkeTotalDealt = 0; b.dikkeLastAngle = b.dikkeAngle; }
    else if (b.id === 'marsha') { b.skillCd = 8.0; b.marshaCharging = false; b.marshaChargeTimer = 0; }
    else if (b.id === 'silver_eagle') { b.skillCd = 5.0; b.silverRecoilRem = 0; b.silverRecoilAng = 0; }
    else if (b.id === 'narcissus') { b.skillCd = 6.0; b.narcissusDiving = false; b.narcissusDiveTimer = 0; b.narcissusWindup = 0; }
    else if (b.id === 'medpocket') b.skillCd = 4.0;
    else if (b.id === 'nameless') { b.skillCd = 6.0; b.namelessDmgCount = 0; b.namelessForm = null; b.namelessReappearSafeTimer = 0; }
    else if (b.id === 'moldir') {
      const initAng = b.team === 'player' ? (b.aimAngle || 0) : (state.aiAimAngle !== undefined ? state.aiAimAngle : Math.PI);
      b.moldirFacing = initAng;
      b.moldirInitSynced = false;
      b.moldirHelis = [-1, 1].map(side => {
        const posAng = initAng + side * (3 * Math.PI / 4);
        const rx = Math.cos(posAng) * (1.25 * C);
        const ry = Math.sin(posAng) * (1.25 * C);
        return {
          side,
          rx,
          ry,
          x: b.x + rx,
          y: b.y + ry,
          aimAngle: initAng,
          fireCd: 0,
          active: false,
          rotorAngle: Math.random() * Math.PI * 2
        };
      });
    }
    else if (b.id === 'igor') { b.skillCd = 6.0; b.igorBarrageActive = false; b.igorBarrageQueue = []; b.igorBarrageTick = 0; b.igorAimAngle = b.team === 'player' ? 0 : Math.PI; }
    else if (b.id === 'nautika') { b.skillCd = 12.0; b.nautikaDrainTick = 0.5; b.nautikaMaxHpTick = 1.0; b.nautikaBlood = 0; b.nautikaBloodSinceSpear = 0; b.nautikaHpLostAccum = 0; b.nautikaBonusMaxHp = 0; b.nautikaAscendActive = false; b.nautikaAscendShots = 0; b.nautikaAscendFired = 0; b.nautikaAscendTick = 0; b.nautikaAscendEndTimer = 0; b.nautikaSpearWindup = 0; b.nautikaSpearAimAng = 0; }
    else if (b.id === 'recoleta') {
      b.skillCd = 5.0;
      b.recoletaMazePhase = 'idle';
      b.recoletaSpearTick = 0;
      b.recoletaFireTick = 0;
      b.recoletaSpears = [];
      b.recoletaPageTimer = 0;
      state.recoletaPages = [{
        uid: uid(),
        ownerUid: b.uid,
        team: b.team,
        x: S * 0.5,
        y: S * 0.5,
        size: 0.375 * C,
        radius: 0.1875 * C,
        bobPhase: 0
      }];
    }

    // Opening spawns
    if (b.id === 'isolde') {
      const initR = (is2v2Mode() ? 5.0 : 4.0) * C;
      state.isoldeZone = { ownerUid: b.uid, team: b.team, cx: S / 2, cy: S / 2, radius: initR };
      SFX.char('isolde', 'ring');
    }
    if (b.id === 'rhiannon') {
      const ang = Math.random() * Math.PI * 2;
      const spd = 3.5 * C;
      state.summons.push({
        uid: uid(), isSummon: true, summonType: 'glyndwr', ownerUid: b.uid, team: b.team,
        id: 'glyndwr', name: '格林杜尔', accent: '#2dd4bf',
        hp: 40, maxHp: 40, collisionDmg: 6, speedCells: 3.5, radius: C * 0.45,
        x: Math.max(C, Math.min(S - C, b.x + (b.team === 'player' ? C * 0.9 : -C * 0.9))),
        y: b.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        shield: 0, tempShield: 0, ccImmune: false, ccImmuneTimer: 0, offField: false, invuln: false,
        rootTimer: 0, selfHaltTimer: 0, silenceTimer: 0, stunTimer: 0, collisionImmunity: 0,
        burnTimer: 0, burnTick: 0.5, poisonTimer: 0, poisonTick: 0.5, poisonInterval: 0.5,
        sothebyPoisonLinger: 0, sothebyPoisonTick: 0.3, sothebyHealLinger: 0, sothebyHealTick: 0.75,
        isoldeTickCd: 0, glyndwrBuffTimer: 0,
        selfHealTick: 0.75, auraHealTick: 0.75,
        charging: false, chargeWindup: 0, chargeTargetX: 0, chargeTargetY: 0, chargeHitUids: new Set()
      });
      SFX.char('rhiannon', 'horn');
    }
    if (b.id === 'ulrich') {
      spawnUlrichTurret(b);
    }

    if (b.id === 'enigma') {
      b.enigmaBarrierHp = 30.0;
      b.enigmaBarrierRegenCd = 10.0;
      b.enigmaZapCd = 3.0;
      b.enigmaChainAutoCd = 5.0;
      b.enigmaDmgAccum = 0;
      b.enigmaChainStacks = 0;
      b.skillCd = 10.0;
    }
    if (b.id === 'mercuria') {
      b.mercuriaOrbitAngle = 0;
      b.mercuriaStars.push({ angle: 0 });
    }
    if (b.id === 'evelyn') {
      for (let k = 0; k < 2; k++) spawnEvelynCandy(b, C, S);
      lockBestEvelynCandy(b);
    }
    if (b.id === 'kakania') {
      for (let k = 0; k < 2; k++) {
        let cx = S * 0.5, cy = S * 0.5;
        for (let tries = 0; tries < 40; tries++) {
          const tx = C + Math.random() * (S - C * 2);
          const ty = C + Math.random() * (S - C * 2);
          if (getAllActiveUnits().every(u => dist(tx, ty, u.x, u.y) > C * 1.15)) {
            cx = tx; cy = ty; break;
          }
        }
        const ang = Math.random() * Math.PI * 2;
        const spd = b.baseSpeedCells * C;
        state.summons.push({
          uid: uid(), isSummon: true, summonType: 'kakania_clone', ownerUid: b.uid, team: b.team,
          id: 'kakania', name: '卡卡尼亚分身', accent: '#14b8a6',
          hp: b.maxHp, maxHp: b.maxHp, collisionDmg: b.collisionDmg,
          baseSpeedCells: b.baseSpeedCells, speedCells: b.baseSpeedCells,
          radius: b.radius,
          x: cx, y: cy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
          shield: 0, tempShield: 0, ccImmune: false, ccImmuneTimer: 0, offField: false, invuln: false,
          rootTimer: 0, selfHaltTimer: 0, silenceTimer: 0, stunTimer: 0, collisionImmunity: 0,
          burnTimer: 0, burnTick: 0.5, poisonTimer: 0, poisonTick: 0.5, poisonInterval: 0.5,
          sothebyPoisonLinger: 0, sothebyPoisonTick: 0.3, sothebyHealLinger: 0, sothebyHealTick: 0.75,
          isoldeTickCd: 0, glyndwrBuffTimer: 0
        });
      }
      SFX.char('kakania', 'mirror');
    }
    if (b.id === 'rubuska') {
      b.rubuskaBatCd = 3.5;
    }
    if (b.id === 'charon') {
      for (let k = 0; k < 5; k++) spawnCharonWraith(b);
    }
    if (b.id === 'cooper') {
      b.cooperShieldHp = 30;
      b.cooperNoDmgTimer = 0;
      b.cooperRepairTick = 0.8;
      const opp = getNearestEnemyUnit(b.x, b.y, b.team);
      b.cooperShieldAngle = opp ? Math.atan2(opp.y - b.y, opp.x - b.x) : (b.team === 'player' ? 0 : Math.PI);
    }
  });
}

function refreshUnitSkillCooldown(u) {
  if (!u || u.hp <= 0) return;
  if (!u.recoletaSavedCds) u.recoletaSavedCds = {};
  const saveAndZero = (field) => {
    if (typeof u[field] === 'number') {
      if (u[field] > 0 && u.recoletaSavedCds[field] === undefined) {
        u.recoletaSavedCds[field] = u[field];
      }
      u[field] = 0;
    }
  };
  saveAndZero('skillCd');
  switch (u.id) {
    case 'nautika':
      saveAndZero('skillCd');
      gainNautikaBlood(u, 5);
      break;
    case 'lucy':
      saveAndZero('lucyOrbTick');
      u.lucyOrbs = (u.lucyOrbs || 0) + 1;
      break;
    case 'voyager':
      saveAndZero('voyagerTick');
      break;
    case 'marianna':
      u.mariannaLost = (u.mariannaLost || 0) + 10;
      break;
    case 'marcus':
      saveAndZero('marcusLanternTick');
      break;
    case 'cooper':
      if ((u.cooperShieldHp || 0) <= 0) saveAndZero('cooperShieldCd');
      break;
    case 'rubuska':
      saveAndZero('rubuskaBatCd');
      break;
    case 'jiuniangzi':
      saveAndZero('jiuThrowCd');
      saveAndZero('jiuDrinkCd');
      break;
    case 'greyblue':
      saveAndZero('greyDragonTick');
      break;
    case 'rhiannon':
      if (u.glyndwrRespawnTimer > 0) saveAndZero('glyndwrRespawnTimer');
      break;
    case 'igor':
      saveAndZero('skillCd');
      break;
    case 'twins': {
      const pair = state.twinPairs && state.twinPairs[u.twinPairId];
      if (pair) {
        if (pair.soloCd > 0 && u.recoletaSavedCds.twinsSoloCd === undefined) {
          u.recoletaSavedCds.twinsSoloCd = pair.soloCd;
        }
        pair.soloCd = 0;
        pair.duoCd = Math.max(0, (pair.duoCd || 0) - 5.0);
      }
      break;
    }
    default:
      break;
  }
  if (Object.keys(u.recoletaSavedCds).length === 0) {
    u.recoletaSavedCds = null;
  }
}

function fireLucyBolts(b, count) {
  if (!b || count <= 0) return;
  const C = state.cellSize;
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    state.projectiles.push({
      uid: uid(), kind: 'special_flying', style: 'bolt', ownerUid: b.uid, team: b.team,
      x: b.x, y: b.y, vx: Math.cos(ang) * 3.0 * C, vy: Math.sin(ang) * 3.0 * C,
      angle: ang, length: 0.6 * C, width: 0.3 * C, radius: C * 0.18,
      dmg: 5, color: '#38bdf8', bounces: 1
    });
  }
  SFX.char('lucy', 'volley');
}

function spawnUlrichTurret(owner) {
  const myTurrets = state.turrets.filter(t => t.ownerUid === owner.uid);
  if (myTurrets.length >= 4) return;
  const m = state.cellSize * 0.5;
  state.turrets.push({
    uid: uid(), ownerUid: owner.uid, team: owner.team,
    x: Math.max(m, Math.min(state.arenaSize - m, owner.x)),
    y: Math.max(m, Math.min(state.arenaSize - m, owner.y)),
    hp: 1, radius: state.cellSize * 0.34, fireTick: 1.3
  });
  SFX.char('ulrich', 'deploy');
}



function spawnCharonWraith(owner) {
  const m = state.cellSize * 0.6;
  state.wraiths.push({
    uid: uid(), ownerUid: owner.uid, team: owner.team,
    x: m + Math.random() * (state.arenaSize - m * 2),
    y: m + Math.random() * (state.arenaSize - m * 2),
    vx: 0, vy: 0,
    radius: state.cellSize * (5 / 32)
  });
}

function getCooperShieldEndpoints(b) {
  const C = state.cellSize;
  const cx = b.x + Math.cos(b.cooperShieldAngle) * (0.9 * C);
  const cy = b.y + Math.sin(b.cooperShieldAngle) * (0.9 * C);
  const perp = b.cooperShieldAngle + Math.PI / 2;
  const half = 1.2 * C; // Total length 2.4 cells
  return {
    x1: cx - Math.cos(perp) * half, y1: cy - Math.sin(perp) * half,
    x2: cx + Math.cos(perp) * half, y2: cy + Math.sin(perp) * half,
    cx, cy, nx: Math.cos(b.cooperShieldAngle), ny: Math.sin(b.cooperShieldAngle)
  };
}

function damageCooperShield(cb, amount) {
  if (!cb || cb.hp <= 0 || (cb.cooperShieldHp || 0) <= 0 || amount <= 0) return 0;
  const absorbed = Math.min(cb.cooperShieldHp, amount);
  cb.cooperShieldHp = Math.max(0, cb.cooperShieldHp - absorbed);
  if (cb.cooperShieldHp <= 0) {
    cb.cooperShieldCd = 6.0;
    cb.cooperRepairTick = 0.8;
    const ep = getCooperShieldEndpoints(cb);
    spawnParticles(ep.cx, ep.cy, '#e11d48', 14);
    addFloatText(cb.x, cb.y - cb.radius - 6, '护盾破碎!', '#fb7185');
  }
  return absorbed;
}

// Unified skill-wall collision resolver (Lorenz walls, Drake circular arena rim, Cooper linear shield)
// Ensures dashes, lunges, knockbacks, recoils, and pulls can never clip through skill walls.
function resolveSkillWallCollisions(u, vxKey = 'vx', vyKey = 'vy', opts = {}) {
  const res = { hit: false, hitWall: false, hitCooper: false };
  if (!u || u.hp <= 0 || u.offField) return res;

  // 1. Lorenz refraction walls
  for (const w of state.lorenzWalls) {
    if (w.phaseTimer > 0) continue;
    const cp = closestPointOnSegment(u.x, u.y, w.x1, w.y1, w.x2, w.y2);
    const d = dist(u.x, u.y, cp.x, cp.y);
    if (d < u.radius + 4) {
      const nx = d > 0.01 ? (u.x - cp.x) / d : -Math.sin(w.angle);
      const ny = d > 0.01 ? (u.y - cp.y) / d : Math.cos(w.angle);
      u.x = cp.x + nx * (u.radius + 4.5);
      u.y = cp.y + ny * (u.radius + 4.5);
      const vx = u[vxKey] || 0, vy = u[vyKey] || 0;
      const dot = vx * nx + vy * ny;
      if (dot < 0) {
        u[vxKey] = vx - 2 * dot * nx;
        u[vyKey] = vy - 2 * dot * ny;
      }
      SFX.wallHit();
      if (!opts.noWallEffects) triggerWallHitEffects(u);
      res.hit = true;
      res.hitWall = true;
    }
  }

  // 2a. Sonetto domain circular rim: Sonetto bounces inward when touching her own domain edge
  for (const dom of (state.sonettoDomains || [])) {
    if (u.uid !== dom.ownerUid) continue;
    const d = dist(u.x, u.y, dom.cx, dom.cy);
    if (d + u.radius > dom.radius) {
      const nx = (u.x - dom.cx) / (d || 1);
      const ny = (u.y - dom.cy) / (d || 1);
      u.x = dom.cx + nx * Math.max(0, dom.radius - u.radius - 1);
      u.y = dom.cy + ny * Math.max(0, dom.radius - u.radius - 1);
      const vx = u[vxKey] || 0, vy = u[vyKey] || 0;
      const dot = vx * nx + vy * ny;
      if (dot > 0) {
        u[vxKey] = vx - 2 * dot * nx;
        u[vyKey] = vy - 2 * dot * ny;
      }
      SFX.wallHit();
      if (!opts.noWallEffects) triggerWallHitEffects(u);
      res.hit = true;
      res.hitWall = true;
    }
  }

  // 2. Drake sword arena circular rim
  for (const da of state.drakeArenas) {
    const d = dist(u.x, u.y, da.cx, da.cy);
    if (!u._drakeInside) u._drakeInside = {};
    const wasInside = u._drakeInside[da.uid];
    if (wasInside === undefined) {
      u._drakeInside[da.uid] = d <= da.radius;
    } else if (wasInside && d + u.radius > da.radius) {
      const nx = (u.x - da.cx) / (d || 1);
      const ny = (u.y - da.cy) / (d || 1);
      u.x = da.cx + nx * (da.radius - u.radius - 1);
      u.y = da.cy + ny * (da.radius - u.radius - 1);
      const vx = u[vxKey] || 0, vy = u[vyKey] || 0;
      const dot = vx * nx + vy * ny;
      if (dot > 0) {
        u[vxKey] = vx - 2 * dot * nx;
        u[vyKey] = vy - 2 * dot * ny;
      }
      SFX.wallHit();
      if (!opts.noWallEffects) triggerWallHitEffects(u);
      res.hit = true;
      res.hitWall = true;
    } else if (!wasInside && d - u.radius < da.radius) {
      const nx = (u.x - da.cx) / (d || 1);
      const ny = (u.y - da.cy) / (d || 1);
      u.x = da.cx + nx * (da.radius + u.radius + 1);
      u.y = da.cy + ny * (da.radius + u.radius + 1);
      const vx = u[vxKey] || 0, vy = u[vyKey] || 0;
      const dot = vx * nx + vy * ny;
      if (dot < 0) {
        u[vxKey] = vx - 2 * dot * nx;
        u[vyKey] = vy - 2 * dot * ny;
      }
      SFX.wallHit();
      res.hit = true;
      res.hitWall = true;
    }
  }

  // 3. Cooper linear shield
  for (const cb of state.balls) {
    if (cb.id !== 'cooper' || cb.hp <= 0 || cb.cooperShieldHp <= 0 || cb.uid === u.uid) continue;
    const ep = getCooperShieldEndpoints(cb);
    const cp = closestPointOnSegment(u.x, u.y, ep.x1, ep.y1, ep.x2, ep.y2);
    const d = dist(u.x, u.y, cp.x, cp.y);
    if (d < u.radius + 5) {
      const nx = d > 0.01 ? (u.x - cp.x) / d : ep.nx;
      const ny = d > 0.01 ? (u.y - cp.y) / d : ep.ny;
      u.x = cp.x + nx * (u.radius + 6);
      u.y = cp.y + ny * (u.radius + 6);
      const vx = u[vxKey] || 0, vy = u[vyKey] || 0;
      const dot = vx * nx + vy * ny;
      if (dot < 0) {
        u[vxKey] = vx - 2 * dot * nx;
        u[vyKey] = vy - 2 * dot * ny;
      }
      SFX.char('cooper', 'block');
      if (u.team !== cb.team && !opts.noCooperCounter) {
        const cd = cb.cooperHitCds[u.uid] || 0;
        if (cd <= 0) {
          cb.cooperHitCds[u.uid] = 0.5;
          damageCooperShield(cb, getEffectiveCollisionDmg(u));
          applyDamage(u, 9, { sourceTeam: cb.team, sourceUnit: cb, color: '#fb7185' });
          applyKnockback(u, Math.atan2(ny, nx), 1.0, cb.team);
        }
      }
      res.hit = true;
      res.hitCooper = true;
    }
  }

  if (res.hit && u.id === 'evelyn') {
    lockBestEvelynCandy(u);
  }
  return res;
}

// ---- Main Fixed-Timestep Battle Update ----
function updateBattle(dt) {
  state.battleTime += dt;
  if (state.shakeTime > 0) state.shakeTime = Math.max(0, state.shakeTime - dt);

  // 1. Update status timers & DoTs on all units
  for (const u of getAllActiveUnits()) {
    if (u.collisionImmunity > 0) u.collisionImmunity = Math.max(0, u.collisionImmunity - dt);
    if (u.rootTimer > 0) u.rootTimer = Math.max(0, u.rootTimer - dt);
    if (u.selfHaltTimer > 0) u.selfHaltTimer = Math.max(0, u.selfHaltTimer - dt);
    if (u.silenceTimer > 0) u.silenceTimer = Math.max(0, u.silenceTimer - dt);
    if ((u.bkornMarkTimer || 0) > 0) u.bkornMarkTimer = Math.max(0, u.bkornMarkTimer - dt);
    if (u.stunTimer > 0) u.stunTimer = Math.max(0, u.stunTimer - dt);
    if (u.ccImmuneTimer > 0) u.ccImmuneTimer = Math.max(0, u.ccImmuneTimer - dt);
    if (u.glyndwrBuffTimer > 0) u.glyndwrBuffTimer = Math.max(0, u.glyndwrBuffTimer - dt);
    if ((u.medpocketRegenTimer || 0) > 0) {
      u.medpocketRegenTimer = Math.max(0, u.medpocketRegenTimer - dt);
      u.medpocketRegenTick = (u.medpocketRegenTick !== undefined ? u.medpocketRegenTick : 0.75) - dt;
      if (u.medpocketRegenTick <= 0) {
        u.medpocketRegenTick += 0.75;
        if (u.hp > 0 && !u.offField) applyHeal(u, 1, '#c084fc');
      }
    }
    if ((u.rippleTimer || 0) > 0) {
      if (!u.inNarcissusPool) {
        u.rippleTimer = Math.max(0, u.rippleTimer - dt);
      }
      u.rippleTick = (u.rippleTick ?? 1.0) - dt;
      while (u.rippleTick <= 0 && u.hp > 0) {
        u.rippleTick += 1.0;
        applyHeal(u, 1, '#5eead4', u);
      }
      if (u.rippleTimer <= 0) u.rippleTick = 1.0;
    } else {
      u.rippleTick = 1.0;
    }
    if (u.isoldeTickCd > 0) u.isoldeTickCd = Math.max(0, u.isoldeTickCd - dt);
    if (u.jiuSlowTimer > 0) u.jiuSlowTimer = Math.max(0, u.jiuSlowTimer - dt);
    if (u.dreadBuffTimer > 0) {
      u.dreadBuffTimer = Math.max(0, u.dreadBuffTimer - dt);
      if (u.dreadBuffTimer <= 0) u.dreadBuffStacks = 0;
    }
    if (u.jiuDotTimer > 0) {
      u.jiuDotTimer -= dt;
      u.jiuDotTick -= dt;
      if (u.jiuDotTick <= 0) {
        u.jiuDotTick += 1.0;
        applyDamage(u, 1, { sourceTeam: u.jiuDotSourceTeam, sourceUnit: u.jiuDotSourceUnit, color: '#f59e0b', isDot: true });
      }
    }

    // Generic burn (Hedone: 1 dmg / 0.5s)
    if (u.burnTimer > 0) {
      u.burnTimer -= dt;
      u.burnTick -= dt;
      if (u.burnTick <= 0) {
        u.burnTick += 0.5;
        applyDamage(u, 1, { sourceTeam: u.burnSourceTeam, sourceUnit: u.burnSourceUnit, color: '#fb923c', isDot: true });
      }
    }
    // Generic poison (Hissabeth: 1 dmg / 0.6s)
    if (u.poisonTimer > 0) {
      u.poisonTimer -= dt;
      u.poisonTick -= dt;
      if (u.poisonTick <= 0) {
        u.poisonTick += (u.poisonInterval || 0.6);
        applyDamage(u, 1, { sourceTeam: u.poisonSourceTeam, sourceUnit: u.poisonSourceUnit, color: '#4ade80', isDot: true });
      }
    }
    // Sotheby pool linger poison (1 dmg / 0.25s) & heal (1 hp / 0.5s)
    if (u.sothebyPoisonLinger > 0) {
      u.sothebyPoisonLinger -= dt;
      u.sothebyPoisonTick -= dt;
      if (u.sothebyPoisonTick <= 0) {
        u.sothebyPoisonTick += 0.3;
        applyDamage(u, 1, { sourceTeam: u.sothebyPoisonTeam, sourceUnit: state.balls.find(bb => bb.uid === u.sothebyPoisonSourceUid) || null, color: '#34d399', isDot: true });
      }
    }
    if (u.sothebyHealLinger > 0) {
      u.sothebyHealLinger -= dt;
      u.sothebyHealTick -= dt;
      if (u.sothebyHealTick <= 0) {
        u.sothebyHealTick += 0.75;
        applyHeal(u, 1, '#34d399', state.balls.find(bb => bb.uid === u.sothebyHealSourceUid) || null);
      }
    }
  }

  // 2. Character skills & summons AI
  updateCharacterSkills(dt);
  updateSummons(dt);
  updateClones(dt);

  // 3. Movement, wall bounces & unit collisions
  updateMovementAndCollisions(dt);

  // 4. Projectiles & persistent skill objects
  updateProjectiles(dt);
  updateSkillObjects(dt);

  // 5. Particles & floating text
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.x += p.vx * dt; p.y += p.vy * dt;
    p.vx *= 0.94; p.vy *= 0.94;
    p.life -= dt;
    if (p.life <= 0) state.particles.splice(i, 1);
  }
  for (let i = state.floatTexts.length - 1; i >= 0; i--) {
    const f = state.floatTexts[i];
    f.y -= 28 * dt;
    f.life -= dt;
    if (f.life <= 0) state.floatTexts.splice(i, 1);
  }
  for (let i = state.swapFlashes.length - 1; i >= 0; i--) {
    state.swapFlashes[i].life -= dt;
    if (state.swapFlashes[i].life <= 0) state.swapFlashes.splice(i, 1);
  }
  for (let i = state.shockwaves.length - 1; i >= 0; i--) {
    const sw = state.shockwaves[i];
    sw.life -= dt;
    const prog = 1 - Math.max(0, sw.life / sw.maxLife);
    sw.r = sw.maxR * (0.18 + 0.82 * (1 - Math.pow(1 - prog, 2)));
    if (sw.life <= 0) state.shockwaves.splice(i, 1);
  }
  for (const u of getAllActiveUnits()) {
    if (u.hitFlashTimer > 0) u.hitFlashTimer = Math.max(0, u.hitFlashTimer - dt);
  }

  // Remove dead summons
  state.summons = state.summons.filter(s => s.hp > 0 || (s.summonType === 'nameless_moth' && !s.mothDetonated));

  // 6. Check win/loss (or Training Mode dummy respawn, environmental effect & 1.0s player respawn)
  if (isTrainingMode()) {
    state.training.elapsed += dt;
    const dummy = state.balls.find(b => b.isTrainingDummy);
    if (dummy) {
      if (dummy.hp <= 0 && !dummy.dummyDead) {
        dummy.dummyDead = true;
        dummy.dummyRespawnTimer = 2.0;
        dummy.offField = true;
        dummy.vx = 0; dummy.vy = 0;
        SFX.explode();
        spawnParticles(dummy.x, dummy.y, '#cfa968', 18);
        addFloatText(dummy.x, dummy.y - dummy.radius - 6, '木桩已击破 · 2.0s重生', '#fde68a');
      } else if (dummy.dummyDead) {
        dummy.dummyRespawnTimer -= dt;
        if (dummy.dummyRespawnTimer <= 0) {
          respawnTrainingDummy(dummy);
        }
      }
    }

    // Environmental sourceless damage or healing per second
    if (state.training.envEnabled && (Number(state.training.envRate) || 0) > 0) {
      state.training.envTick = (state.training.envTick || 0) + dt;
      while (state.training.envTick >= 1.0) {
        state.training.envTick -= 1.0;
        const rate = Math.max(0, Number(state.training.envRate) || 0);
        for (const pb of state.balls) {
          if (pb.team !== 'player' || pb.hp <= 0 || pb.playerDead) continue;
          if (state.training.envMode === 'heal') {
            const actual = Math.min(pb.maxHp - pb.hp, rate);
            pb.hp = Math.min(pb.maxHp, pb.hp + rate);
            if (actual >= 0.5) {
              addFloatText(pb.x + (Math.random() - 0.5) * 10, pb.y - pb.radius - 4, `+${Math.round(actual)}`, '#4ade80');
            }
          } else {
            applyDamage(pb, rate, { sourceTeam: null, sourceUnit: null, isDot: false, color: '#fb7185' });
          }
        }
      }
    } else {
      state.training.envTick = 0;
    }

    // Player death -> 1.0s respawn in training mode
    for (const pb of state.balls) {
      if (pb.team !== 'player') continue;
      if (pb.hp <= 0 && !pb.playerDead) {
        pb.playerDead = true;
        pb.playerRespawnTimer = 1.0;
        pb.playerRespawnX = pb.x;
        pb.playerRespawnY = pb.y;
        pb.offField = true;
        pb.invuln = true;
        pb.vx = 0; pb.vy = 0;
        pb.kbTime = 0; pb.kbVx = 0; pb.kbVy = 0;
        SFX.explode();
        spawnParticles(pb.x, pb.y, '#67c2e4', 18);
        addFloatText(pb.x, pb.y - pb.radius - 8, '已阵亡 · 1.0s复活', '#fca5a5');
      } else if (pb.playerDead) {
        pb.playerRespawnTimer -= dt;
        if (pb.playerRespawnTimer <= 0) {
          respawnTrainingPlayer(pb);
        }
      }
    }
  } else {
    const playerAlive = state.balls.some(b => b.team === 'player' && b.hp > 0);
    const aiAlive = state.balls.some(b => b.team === 'ai' && b.hp > 0);
    if (!playerAlive || !aiAlive) {
      finishRound();
    }
  }
}

function getEffectiveSpeedPx(u) {
  let spd = u.baseSpeedCells || u.speedCells;
  if (u.glyndwrBuffTimer > 0) spd += 0.25;
  if (u.cooperShieldHp > 0) spd *= 1.12;
  if (u.evelynHasteTimer > 0) spd *= 1.25;
  if (u.jiuSlowTimer > 0) spd = Math.max(0.5, spd - 1.0);
  return spd * state.cellSize;
}

function getEffectiveCollisionDmg(u) {
  if (u.isTrainingDummy) {
    return state.training.dummyColEnabled ? Math.max(0, Number(state.training.dummyColDmg) || 0) : 0;
  }
  let d = u.collisionDmg;
  if (u.glyndwrBuffTimer > 0) d += 4;
  return d;
}

function createTrainingDummy(px, py) {
  const C = state.cellSize;
  const maxHp = Math.max(1, Number(state.training.dummyMaxHp) || 10000);
  const spd = state.training.dummyMovable ? (Number(state.training.dummySpeed) || 2.0) : 0;
  const dummy = createBall('ai', {
    id: 'training_dummy',
    name: '测试木桩',
    accent: '#cfa968',
    hp: maxHp,
    collisionDmg: state.training.dummyColEnabled ? Math.max(0, Number(state.training.dummyColDmg) || 0) : 0,
    speedCells: spd
  }, px / C, py / C);
  dummy.isTrainingDummy = true;
  dummy.avatarId = 'training_dummy';
  dummy.dummyDead = false;
  dummy.dummyRespawnTimer = 0;
  if (state.training.dummyMovable) {
    const ang = Math.random() * Math.PI * 2;
    dummy.vx = Math.cos(ang) * spd * C;
    dummy.vy = Math.sin(ang) * spd * C;
  }
  return dummy;
}

function respawnTrainingDummy(dummy) {
  if (!dummy) return;
  const C = state.cellSize;
  const S = state.arenaSize;
  const maxHp = Math.max(1, Number(state.training.dummyMaxHp) || 10000);
  const rx = Math.max(dummy.radius, Math.min(S - dummy.radius, state.training.dummySpawnX || S * 0.72));
  const ry = Math.max(dummy.radius, Math.min(S - dummy.radius, state.training.dummySpawnY || S * 0.5));
  dummy.x = rx;
  dummy.y = ry;
  dummy.maxHp = maxHp;
  dummy.hp = maxHp;
  dummy.shield = 0;
  dummy.tempShield = 0;
  dummy.burnTimer = 0; dummy.poisonTimer = 0; dummy.sothebyPoisonLinger = 0;
  dummy.jiuDotTimer = 0; dummy.jiuSlowTimer = 0;
  dummy.rootTimer = 0; dummy.stunTimer = 0; dummy.silenceTimer = 0;
  dummy.kbTime = 0; dummy.kbVx = 0; dummy.kbVy = 0;
  dummy.offField = false;
  dummy.dummyDead = false;
  dummy.dummyRespawnTimer = 0;
  if (state.training.dummyMovable) {
    const spd = (Number(state.training.dummySpeed) || 2.0);
    dummy.baseSpeedCells = spd;
    dummy.speedCells = spd;
    const ang = Math.random() * Math.PI * 2;
    dummy.vx = Math.cos(ang) * spd * C;
    dummy.vy = Math.sin(ang) * spd * C;
  } else {
    dummy.baseSpeedCells = 0;
    dummy.speedCells = 0;
    dummy.vx = 0;
    dummy.vy = 0;
  }
  SFX.reset();
  spawnShockwave(dummy.x, dummy.y, C * 1.1, '#cfa968', 0.3, 2.2);
  addFloatText(dummy.x, dummy.y - dummy.radius - 6, '木桩重生!', '#4ade80');
}

function respawnTrainingPlayer(pb, isManualHeal = false) {
  if (!pb) return;
  const C = state.cellSize;
  const S = state.arenaSize;
  const rx = Math.max(pb.radius, Math.min(S - pb.radius, pb.playerRespawnX || C * 1.6));
  const ry = Math.max(pb.radius, Math.min(S - pb.radius, pb.playerRespawnY || S * 0.5));
  pb.x = rx;
  pb.y = ry;
  pb.hp = pb.maxHp;
  pb.shield = 0;
  pb.tempShield = 0;
  pb.burnTimer = 0; pb.poisonTimer = 0; pb.sothebyPoisonLinger = 0;
  pb.jiuDotTimer = 0; pb.jiuSlowTimer = 0;
  pb.rootTimer = 0; pb.stunTimer = 0; pb.silenceTimer = 0;
  pb.kbTime = 0; pb.kbVx = 0; pb.kbVy = 0;
  pb.offField = false;
  pb.invuln = false;
  pb.playerDead = false;
  pb.playerRespawnTimer = 0;
  if (state.phase === 'battle') {
    const spd = (pb.baseSpeedCells || pb.speedCells || 3.5) * C;
    const dummy = state.balls.find(b => b.isTrainingDummy && !b.dummyDead);
    const ang = dummy ? Math.atan2(dummy.y - pb.y, dummy.x - pb.x) : (Math.random() * Math.PI * 2);
    pb.vx = Math.cos(ang) * spd;
    pb.vy = Math.sin(ang) * spd;
  }
  SFX.reset();
  spawnShockwave(pb.x, pb.y, C * 1.0, '#67c2e4', 0.3, 2.2);
  addFloatText(pb.x, pb.y - pb.radius - 8, isManualHeal ? '💚 复活并满血' : '复活满血!', '#4ade80');
}

function healTrainingPlayersFull() {
  let healedAny = false;
  for (const pb of state.balls) {
    if (pb.team !== 'player') continue;
    healedAny = true;
    if (pb.playerDead || pb.hp <= 0) {
      respawnTrainingPlayer(pb, true);
    } else {
      pb.hp = pb.maxHp;
      spawnShockwave(pb.x, pb.y, state.cellSize * 0.85, '#4ade80', 0.28, 2.0);
      addFloatText(pb.x, pb.y - pb.radius - 8, '💚 体力已回满', '#4ade80');
    }
  }
  if (healedAny) SFX.heal();
}

function resetPlayerCooldowns() {
  for (const b of state.balls) {
    if (b.team !== 'player') continue;
    b.skillCd = 0;
    if (b.jiuThrowCd !== undefined) b.jiuThrowCd = 0;
    if (b.rubuskaBatCd !== undefined) b.rubuskaBatCd = 0;
    if (b.cooperShieldCd !== undefined) b.cooperShieldCd = 0;
    if (b.enigmaZapCd !== undefined) b.enigmaZapCd = 0;
    if (b.voyagerTick !== undefined) b.voyagerTick = 0;
    if (b.marcusLanternTick !== undefined) b.marcusLanternTick = 0;
    if (b.glyndwrRespawnTimer !== undefined) b.glyndwrRespawnTimer = 0;
    if (b.lucyOrbTick !== undefined) b.lucyOrbTick = 0;
    if (b.twinPairId && state.twinPairs && state.twinPairs[b.twinPairId]) {
      state.twinPairs[b.twinPairId].soloCd = 0;
      state.twinPairs[b.twinPairId].duoCd = 0;
    }
    addFloatText(b.x, b.y - b.radius - 8, '⚡ CD已重置', '#fde68a');
  }
  SFX.reset();
}

function updateMovementAndCollisions(dt) {
  const S = state.arenaSize;
  const units = getAllActiveUnits();

  // Move each unit
  for (const u of units) {
    // Active smooth knockback: moves full duration & bounces off walls without stopping early
    if (u.kbTime > 0) {
      const stepDt = Math.min(dt, u.kbTime);
      u.kbTime = Math.max(0, u.kbTime - dt);
      u.x += (u.kbVx || 0) * stepDt;
      u.y += (u.kbVy || 0) * stepDt;

      let hitWall = false;
      if (u.x - u.radius < 0) { u.x = u.radius; u.kbVx = Math.abs(u.kbVx); hitWall = true; }
      else if (u.x + u.radius > S) { u.x = S - u.radius; u.kbVx = -Math.abs(u.kbVx); hitWall = true; }
      if (u.y - u.radius < 0) { u.y = u.radius; u.kbVy = Math.abs(u.kbVy); hitWall = true; }
      else if (u.y + u.radius > S) { u.y = S - u.radius; u.kbVy = -Math.abs(u.kbVy); hitWall = true; }
      if (hitWall) {
        SFX.wallHit();
        triggerWallHitEffects(u);
        if (u.id === 'evelyn') lockBestEvelynCandy(u);
      }

      // Bounce knockback velocity off skill walls (Lorenz walls, Drake arena rim, Cooper shield)
      resolveSkillWallCollisions(u, 'kbVx', 'kbVy');
      continue;
    }

    if (u.isTrainingDummy) {
      if (!state.training.dummyMovable) {
        u.vx = 0; u.vy = 0; u.kbTime = 0;
        continue;
      }
      const dSpd = Math.max(0.05, Number(state.training.dummySpeed) || 2.0);
      u.baseSpeedCells = dSpd;
      u.speedCells = dSpd;
      if (Math.hypot(u.vx, u.vy) < 0.01) {
        const ang = Math.random() * Math.PI * 2;
        u.vx = Math.cos(ang) * dSpd * state.cellSize;
        u.vy = Math.sin(ang) * dSpd * state.cellSize;
      }
    }
    if (isRooted(u) || u.greyLapActive || u.semmelLungeTimer > 0 || u.peshtaDashTimer > 0 || u.jDashing || u.namelessForm || (u.isSummon && (u.charging || u.summonType === 'shadow_bat' || u.summonType === 'nameless_moth'))) {
      continue;
    }
    // Corvus tethered movement: 1.8 cells/s toward tethered enemy
    if (u.id === 'corvus' && u.corvusTargetUid) {
      const tgt = state.balls.find(x => x.uid === u.corvusTargetUid && x.hp > 0 && !x.offField);
      if (tgt) {
        const ang = Math.atan2(tgt.y - u.y, tgt.x - u.x);
        const spd = 1.8 * state.cellSize;
        u.vx = Math.cos(ang) * spd;
        u.vy = Math.sin(ang) * spd;
      }
    } else if (u.id === 'twins' && u.twinRole === 'right' && u.twinSpinTimer > 0) {
      const tgt = getNearestEnemyChar(u.x, u.y, u.team) || getNearestEnemyUnit(u.x, u.y, u.team);
      if (tgt) {
        const ang = Math.atan2(tgt.y - u.y, tgt.x - u.x);
        const spd = 2.0 * state.cellSize;
        u.vx = Math.cos(ang) * spd;
        u.vy = Math.sin(ang) * spd;
      }
    } else if (u.isSummon && u.summonType === 'paper_lantern') {
      u.vx = 0; u.vy = 0;
      continue;
    } else if (u.isSummon && (u.summonType === 'mud_golem' || u.summonType === 'paper_giant')) {
      const tgt = getNearestEnemyChar(u.x, u.y, u.team);
      if (tgt) {
        const ang = Math.atan2(tgt.y - u.y, tgt.x - u.x);
        const spd = u.speedCells * state.cellSize;
        u.vx = Math.cos(ang) * spd;
        u.vy = Math.sin(ang) * spd;
      }
    } else {
      // Normalize velocity magnitude to effective speed
      const curSpd = Math.hypot(u.vx, u.vy);
      const targetSpd = getEffectiveSpeedPx(u);
      if (curSpd > 0.01) {
        u.vx = (u.vx / curSpd) * targetSpd;
        u.vy = (u.vy / curSpd) * targetSpd;
      }
    }

    u.x += u.vx * dt;
    u.y += u.vy * dt;

    // Arena boundary bounce
    let hitWall = false;
    if (u.x - u.radius < 0) { u.x = u.radius; u.vx = Math.abs(u.vx); hitWall = true; }
    else if (u.x + u.radius > S) { u.x = S - u.radius; u.vx = -Math.abs(u.vx); hitWall = true; }
    if (u.y - u.radius < 0) { u.y = u.radius; u.vy = Math.abs(u.vy); hitWall = true; }
    else if (u.y + u.radius > S) { u.y = S - u.radius; u.vy = -Math.abs(u.vy); hitWall = true; }
    if (hitWall) {
      SFX.wallHit();
      triggerWallHitEffects(u);
      if (u.id === 'evelyn') lockBestEvelynCandy(u);
    }

    // Skill wall bounces: Lorenz refraction walls, Drake sword arena rim, Cooper linear shield
    resolveSkillWallCollisions(u, 'vx', 'vy');
  }

  // Unit-to-Unit collisions
  for (let i = 0; i < units.length; i++) {
    for (let j = i + 1; j < units.length; j++) {
      const a = units[i], b = units[j];
      if (a.hp <= 0 || b.hp <= 0) continue;
      if (a.summonType === 'shadow_bat' || b.summonType === 'shadow_bat' || a.summonType === 'nameless_moth' || b.summonType === 'nameless_moth' || a.namelessForm || b.namelessForm || (a.id === 'corvus' && a.corvusTargetUid) || (b.id === 'corvus' && b.corvusTargetUid)) continue;
      const dx = b.x - a.x, dy = b.y - a.y;
      const d = Math.hypot(dx, dy);
      const minD = a.radius + b.radius;
      if (d < minD && d > 0.0001) {
        const nx = dx / d, ny = dy / d;
        const aImmovable = isRooted(a) || (a.isTrainingDummy && !state.training.dummyMovable);
        const bImmovable = isRooted(b) || (b.isTrainingDummy && !state.training.dummyMovable);
        const fullOverlap = (minD - d) + 1.0;
        if (!aImmovable && !bImmovable) {
          a.x -= nx * fullOverlap * 0.5; a.y -= ny * fullOverlap * 0.5;
          b.x += nx * fullOverlap * 0.5; b.y += ny * fullOverlap * 0.5;
        } else if (!aImmovable && bImmovable) {
          a.x -= nx * fullOverlap; a.y -= ny * fullOverlap;
        } else if (aImmovable && !bImmovable) {
          b.x += nx * fullOverlap; b.y += ny * fullOverlap;
        }

        // Elastic velocity reflection along normal
        const rvx = b.vx - a.vx, rvy = b.vy - a.vy;
        const velNorm = rvx * nx + rvy * ny;
        if (velNorm < 0) {
          if (!aImmovable && !bImmovable) {
            a.vx += velNorm * nx; a.vy += velNorm * ny;
            b.vx -= velNorm * nx; b.vy -= velNorm * ny;
          } else if (!aImmovable && bImmovable) {
            a.vx += 2 * velNorm * nx; a.vy += 2 * velNorm * ny;
          } else if (aImmovable && !bImmovable) {
            b.vx -= 2 * velNorm * nx; b.vy -= 2 * velNorm * ny;
          }
        }

        SFX.ballHit();
        if (a.id === 'evelyn') lockBestEvelynCandy(a);
        if (b.id === 'evelyn') lockBestEvelynCandy(b);
        if (a.team !== b.team) {
          // Enemy collision damage (0.5s immunity each)
          const aSemmel = (a.id === 'semmelweis' && a.semmelLungeTimer > 0);
          const bSemmel = (b.id === 'semmelweis' && b.semmelLungeTimer > 0);
          const namelessReappearSafe = ((a.namelessReappearSafeTimer || 0) > 0 || (b.namelessReappearSafeTimer || 0) > 0);
          if (!namelessReappearSafe) {
            const dmgToA = getEffectiveCollisionDmg(b);
            const dmgToB = getEffectiveCollisionDmg(a);
            if (dmgToA > 0 && a.collisionImmunity <= 0 && !aSemmel) {
              applyDamage(a, dmgToA, { sourceTeam: b.team, sourceUnit: b, isCollision: true });
              a.collisionImmunity = 0.5;
            }
            if (dmgToB > 0 && b.collisionImmunity <= 0 && !bSemmel) {
              applyDamage(b, dmgToB, { sourceTeam: a.team, sourceUnit: a, isCollision: true });
              b.collisionImmunity = 0.5;
            }
          }
          spawnParticles((a.x + b.x) / 2, (a.y + b.y) / 2, '#ebd094', 6);
          triggerShake(0.08, 3);
        }
      }
    }
  }
}

// ---- Character Skill Updates (All 32 Characters) ----
function updateCharacterSkills(dt) {
  const C = state.cellSize;
  const S = state.arenaSize;

  for (const b of state.balls) {
    if (b.hp <= 0) continue;
    const silenced = isSilenced(b);
    // Unified off-field rule: all skills, passives & timers continue running normally even when enemies are off-field;
    // target-requiring skills fall back to a random point on the arena via getTargetOrRandomPoint().

    // Cooper shield hit CDs tick regardless
    for (const k of Object.keys(b.cooperHitCds)) {
      b.cooperHitCds[k] -= dt;
      if (b.cooperHitCds[k] <= 0) delete b.cooperHitCds[k];
    }
    if (b.echosongRainTimer > 0) {
      b.echosongRainTimer -= dt;
      if (!b.offField) {
        b.echosongRainTick = (b.echosongRainTick ?? 0.27) - dt;
        while (b.echosongRainTick <= 0) {
          b.echosongRainTick += 0.27;
          const maxR = 1.8 * C;
          const dropR = 0.25 * C;
          for (let k = 0; k < 2; k++) {
            const ang = Math.random() * Math.PI * 2;
            const rad = Math.sqrt(Math.random()) * maxR;
            const dx = Math.max(dropR, Math.min(S - dropR, b.x + Math.cos(ang) * rad));
            const dy = Math.max(dropR, Math.min(S - dropR, b.y + Math.sin(ang) * rad));
            state.zones.push({
              uid: uid(), type: 'echosong_droplet', ownerUid: b.echosongRainOwnerUid, team: b.echosongRainTeam,
              x: dx, y: dy, radius: dropR, delay: 0.27, maxDelay: 0.27,
              heal: 1.5, dmg: 2.5, color: '#2dd4bf'
            });
          }
        }
      }
      if (b.echosongRainTimer <= 0) b.echosongRainTimer = 0;
    }
    for (const k of Object.keys(b.drakeSwordHitCds)) {
      b.drakeSwordHitCds[k] -= dt;
      if (b.drakeSwordHitCds[k] <= 0) delete b.drakeSwordHitCds[k];
    }

    switch (b.id) {
      case 'nautika': {
        // Passive growth: +2 max HP every 1.0s (shares +60 cap with damage-triggered growth)
        b.nautikaMaxHpTick = (b.nautikaMaxHpTick !== undefined ? b.nautikaMaxHpTick : 1.0) - dt;
        if (b.nautikaMaxHpTick <= 0) {
          b.nautikaMaxHpTick += 1.0;
          grantNautikaMaxHp(b, 2);
        }
        // Ascended ultimate state: invulnerable & untargetable in mid-air, firing consumed 薪血 sky spears
        if (b.nautikaAscendActive) {
          b.offField = true;
          b.invuln = true;
          b.ccImmune = true;
          b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 0.1);
          if (b.nautikaAscendShots > 0) {
            b.nautikaAscendTick -= dt;
            while (b.nautikaAscendTick <= 0 && b.nautikaAscendShots > 0) {
              b.nautikaAscendShots -= 1;
              const nextInterval = Math.max(0.15, 0.5 - 0.05 * (b.nautikaAscendFired || 0));
              b.nautikaAscendFired = (b.nautikaAscendFired || 0) + 1;
              b.nautikaAscendTick += nextInterval;
              const enemies = getEnemyUnits(b.team).filter(e => e.hp > 0 && !e.offField);
              const _rp = getRandomArenaPoint();
              let tx = _rp.x, ty = _rp.y;
              if (enemies.length > 0) {
                const tgt = enemies[Math.floor(Math.random() * enemies.length)];
                const rAng = Math.random() * Math.PI * 2;
                const rDist = Math.sqrt(Math.random()) * 1.6 * C;
                tx = Math.max(C * 0.4, Math.min(S - C * 0.4, tgt.x + Math.cos(rAng) * rDist));
                ty = Math.max(C * 0.4, Math.min(S - C * 0.4, tgt.y + Math.sin(rAng) * rDist));
              }
              state.nautikaSkySpears.push({
                uid: uid(),
                ownerUid: b.uid,
                team: b.team,
                sx: b.x + (Math.random() - 0.5) * C * 0.7,
                sy: b.y - C * 1.15,
                tx, ty,
                timer: 0.33,
                maxTimer: 0.33,
                blastRadius: 0.8 * C
              });
              applyHeal(b, 1, '#c4b5fd', b);
              SFX.char('nautika', 'spear');
              if (b.nautikaAscendShots === 0) {
                b.nautikaAscendEndTimer = 0.35;
              }
            }
          } else {
            b.nautikaAscendEndTimer -= dt;
            if (b.nautikaAscendEndTimer <= 0) {
              b.nautikaAscendActive = false;
              b.offField = false;
              b.invuln = false;
              b.ccImmune = false;
              b.skillCd = 12.0;
              spawnShockwave(b.x, b.y, C * 0.9, '#c084fc', 0.25, 2.0);
            }
          }
          break;
        }

        // 1. Passive self-drain: if HP > 15% maxHp, lose 1 HP every 0.5s
        b.nautikaDrainTick -= dt;
        if (b.nautikaDrainTick <= 0) {
          b.nautikaDrainTick += 0.5;
          if (b.hp > b.maxHp * 0.15) {
            applyHpLoss(b, 1, { isDot: true });
          }
        }

        if (silenced) break;

        // 2. Every 16.0s: consume all 薪血, ascend & rain sky spears
        b.skillCd = Math.max(0, (b.skillCd || 0) - dt);
        if (b.skillCd <= 0 && (b.nautikaBlood || 0) > 0) {
          const consumed = b.nautikaBlood;
          b.nautikaBlood = 0;
          b.nautikaAscendActive = true;
          b.nautikaAscendShots = consumed;
          b.nautikaAscendFired = 0;
          b.nautikaAscendTick = 0.16;
          b.nautikaAscendEndTimer = 0;
          b.offField = true;
          b.invuln = true;
          b.ccImmune = true;
          b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 0.2);
          spawnShockwave(b.x, b.y, C * 1.4, '#c084fc', 0.35, 2.8);
          spawnParticles(b.x, b.y, '#f5f3ff', 16);
          SFX.char('nautika', 'ascend');
          addFloatText(b.x, b.y - b.radius - 10, `升空齐射 ×${consumed}`, '#e9d5ff');
          break;
        }

        // 3. Every 5 薪血 gained: lock direction toward nearest enemy, wait 0.12s (direction stays fixed), then lose 7% maxHp & fire 1.2-cell white light spear
        if (b.nautikaSpearWindup > 0) {
          b.nautikaSpearWindup -= dt;
          if (b.nautikaSpearWindup <= 0 && b.hp > 0) {
            b.nautikaSpearWindup = 0;
            applyHpLoss(b, b.maxHp * 0.07, { isDot: true });
            const ang = (b.nautikaSpearAimAng !== undefined && b.nautikaSpearAimAng !== null)
              ? b.nautikaSpearAimAng
              : Math.atan2(b.vy || 0, b.vx || 1);
            state.projectiles.push({
              uid: uid(), kind: 'flying', style: 'spear', ownerUid: b.uid, team: b.team,
              x: b.x + Math.cos(ang) * (b.radius + 4), y: b.y + Math.sin(ang) * (b.radius + 4),
              vx: Math.cos(ang) * 8.0 * C, vy: Math.sin(ang) * 8.0 * C,
              angle: ang, length: 1.2 * C, width: 0.28 * C, radius: C * 0.20,
              dmg: b.maxHp * 0.07, healOwner: false, color: '#f5f3ff', bounces: 0
            });
            SFX.char('nautika', 'spear');
          }
        } else if ((b.nautikaBloodSinceSpear || 0) >= 5 && b.hp > 0) {
          b.nautikaBloodSinceSpear -= 5;
          b.nautikaSpearWindup = 0.12;
          const tgt = getTargetOrRandomPoint(b.x, b.y, b.team, true);
          b.nautikaSpearAimAng = Math.atan2(tgt.y - b.y, tgt.x - b.x);
        }
        break;
      }

      case 'beryl': {
        if (silenced) break;
        if (!b.berylGems) b.berylGems = [];
        if (b.berylGemCd === undefined) b.berylGemCd = 2.7;

        // Every 2.7s: summon 1 orbiting crystal (green/blue/purple equal 1/3 chance, FIFO cap 4)
        b.berylGemCd -= dt;
        if (b.berylGemCd <= 0) {
          b.berylGemCd += 2.7;
          const r = Math.random();
          const gemColor = r < (1 / 3) ? 'green' : (r < (2 / 3) ? 'blue' : 'purple');
          b.berylGems.push(gemColor);
          if (b.berylGems.length > 4) b.berylGems.shift();
          const pCol = gemColor === 'green' ? '#34d399' : (gemColor === 'blue' ? '#38bdf8' : '#c084fc');
          spawnParticles(b.x, b.y, pCol, 5);
          SFX.char('beryl', 'gem');
        }

        // Every 3.2s: fire 1 gem projectile toward nearest enemy
        b.skillCd -= dt;
        if (b.skillCd <= 0) {
          b.skillCd += 3.2;
          const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
          const ang = Math.atan2(opp.y - b.y, opp.x - b.x);
          let greenCount = 0, blueCount = 0, purpleCount = 0;
          for (const g of b.berylGems) {
            if (g === 'green') greenCount++;
            else if (g === 'blue') blueCount++;
            else if (g === 'purple') purpleCount++;
          }
          const spd = 7.0 * C;
          const gemCol = (blueCount > 0 && purpleCount === 0 && greenCount === 0) ? '#38bdf8'
            : (greenCount > 0 && blueCount === 0 && purpleCount === 0) ? '#34d399'
            : (purpleCount > 0 && blueCount === 0 && greenCount === 0) ? '#c084fc'
            : '#d8b4fe';
          state.projectiles.push({
            uid: uid(),
            kind: blueCount > 0 ? 'special' : 'flying',
            style: 'beryl_gem',
            ownerUid: b.uid,
            team: b.team,
            x: b.x,
            y: b.y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            angle: ang,
            radius: C * 0.24,
            dmg: 6.0 + (greenCount > 0 ? (1 + greenCount) : 0),
            color: gemCol,
            pierce: blueCount > 0,
            hitUids: new Set(),
            bounces: blueCount > 0 ? (blueCount + 1) : 0,
            purpleCount,
            greenCount,
            blueCount,
            homingRate: greenCount > 0 ? ((10 + greenCount * 15) * Math.PI / 180) : 0,
            distAccum: 0
          });
          SFX.char('beryl', 'gem');
        }
        break;
      }

      case 'echosong': {
        if (silenced || b.offField) break;
        b.echosongTick = (b.echosongTick ?? 0.27) - dt;
        while (b.echosongTick <= 0) {
          b.echosongTick += 0.27;
          const maxR = 3.0 * C;
          const dropR = 0.25 * C;
          for (let k = 0; k < 5; k++) {
            const ang = Math.random() * Math.PI * 2;
            const r = Math.sqrt(Math.random()) * maxR;
            const dx = Math.max(dropR, Math.min(S - dropR, b.x + Math.cos(ang) * r));
            const dy = Math.max(dropR, Math.min(S - dropR, b.y + Math.sin(ang) * r));
            state.zones.push({
              uid: uid(), type: 'echosong_droplet', ownerUid: b.uid, team: b.team,
              x: dx, y: dy, radius: dropR, delay: 0.27, maxDelay: 0.27,
              heal: 1.5, dmg: 2.5, color: '#2dd4bf'
            });
          }
        }
        const puppetOrRainActive =
          state.projectiles.some(p => p.style === 'echosong_puppet' && p.ownerUid === b.uid) ||
          state.balls.some(c => c.hp > 0 && c.echosongRainTimer > 0 && c.echosongRainOwnerUid === b.uid);
        if (!puppetOrRainActive) {
          b.skillCd -= dt;
        }
        if (!puppetOrRainActive && b.skillCd <= 0) {
          b.skillCd = 5.0;
          let nearestChar = null, bestD = Infinity;
          for (const c of state.balls) {
            if (c.uid === b.uid || c.hp <= 0 || c.offField) continue;
            const d = dist(b.x, b.y, c.x, c.y);
            if (d < bestD) { bestD = d; nearestChar = c; }
          }
          const ang = nearestChar ? Math.atan2(nearestChar.y - b.y, nearestChar.x - b.x) : Math.random() * Math.PI * 2;
          state.projectiles.push({
            uid: uid(), kind: 'special_flying', style: 'echosong_puppet', ownerUid: b.uid, team: b.team,
            x: b.x, y: b.y, vx: Math.cos(ang) * 6.0 * C, vy: Math.sin(ang) * 6.0 * C,
            angle: ang, speed: 6.0 * C, radius: C * 0.22, color: '#2dd4bf', bounces: 0
          });
          SFX.char('echosong', 'puppet');
        }
        break;
      }


      case 'bkornblume': {
        // 1. Continuous 180 deg/s radar sweep within 3.5 cells
        const prevAng = b.bkornScanAngle ?? 0;
        const dAng = Math.PI * dt; // 180 deg/s
        const nextAng = prevAng + dAng;
        b.bkornScanAngle = nextAng % (Math.PI * 2);
        if (!b.bkornScanHitCd) b.bkornScanHitCd = {};
        for (const k of Object.keys(b.bkornScanHitCd)) {
          b.bkornScanHitCd[k] -= dt;
          if (b.bkornScanHitCd[k] <= 0) delete b.bkornScanHitCd[k];
        }

        const scanR = 3.75 * C;
        for (const e of getEnemyUnits(b.team)) {
          if (e.hp <= 0 || e.offField) continue;
          if (b.bkornScanHitCd[e.uid] > 0) continue;
          const d = dist(b.x, b.y, e.x, e.y);
          if (d > scanR + e.radius) continue;
          const angToE = Math.atan2(e.y - b.y, e.x - b.x);
          const diff = ((angToE - prevAng) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
          if (diff <= dAng + 0.06) {
            b.bkornScanHitCd[e.uid] = 0.35;
            if ((e.bkornMarkTimer || 0) > 0) {
              // Marked enemy: clear mark, immediately fire guaranteed-hit bullet, apply 0.5s silence
              e.bkornMarkTimer = 0;
              e.bkornMarkOwnerUid = null;
              applySilence(e, 0.5);
              addFloatText(e.x, e.y - e.radius - 8, '锁敌沉默!', '#93c5fd');
              const ang = Math.atan2(e.y - b.y, e.x - b.x);
              state.projectiles.push({
                uid: uid(), kind: 'special_flying', style: 'bkorn_bullet', ownerUid: b.uid, team: b.team,
                x: b.x + Math.cos(ang) * (b.radius + 4),
                y: b.y + Math.sin(ang) * (b.radius + 4),
                vx: Math.cos(ang) * 9.0 * C, vy: Math.sin(ang) * 9.0 * C,
                angle: ang, radius: C * 0.16, dmg: 10.0, speed: 9.0 * C,
                guaranteedTargetUid: e.uid, hitUids: new Set(), trail: [{ x: b.x + Math.cos(ang) * (b.radius + 4), y: b.y + Math.sin(ang) * (b.radius + 4) }],
                color: '#93c5fd', life: 4.0
              });
              spawnParticles(e.x, e.y, '#93c5fd', 6);
              SFX.char('bkornblume', 'bullet');
            } else {
              // Unmarked enemy: apply 0.2s silence + 6.0s mark
              applySilence(e, 0.2);
              e.bkornMarkTimer = 6.0;
              e.bkornMarkOwnerUid = b.uid;
              addFloatText(e.x, e.y - e.radius - 8, '标记!', '#60a5fa');
              spawnParticles(e.x, e.y, '#60a5fa', 4);
              SFX.char('bkornblume', 'scan');
            }
          }
        }

        // 2. Every 4.0s aim at nearest enemy unit and fire a 7.0 cells/s, 7.0 dmg flying bullet
        if (!silenced) {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            const enemies = getEnemyUnits(b.team).filter(e => e.hp > 0 && !e.offField);
            if (enemies.length > 0) {
              let tgt = enemies[0], bestD = dist(b.x, b.y, tgt.x, tgt.y);
              for (const e of enemies) {
                const d = dist(b.x, b.y, e.x, e.y);
                if (d < bestD) { bestD = d; tgt = e; }
              }
              const ang = Math.atan2(tgt.y - b.y, tgt.x - b.x);
              state.projectiles.push({
                uid: uid(), kind: 'special_flying', style: 'bkorn_bullet', ownerUid: b.uid, team: b.team,
                x: b.x + Math.cos(ang) * (b.radius + 4),
                y: b.y + Math.sin(ang) * (b.radius + 4),
                vx: Math.cos(ang) * 9.0 * C, vy: Math.sin(ang) * 9.0 * C,
                angle: ang, radius: C * 0.15, dmg: 10.0, speed: 9.0 * C,
                guaranteedTargetUid: null, hitUids: new Set(), trail: [{ x: b.x + Math.cos(ang) * (b.radius + 4), y: b.y + Math.sin(ang) * (b.radius + 4) }],
                color: '#3b82f6', life: 4.0
              });
              SFX.char('bkornblume', 'bullet');
              b.skillCd = 3.5;
            }
          }
        }
        break;
      }

      case 'sonetto': {
        if (silenced) break;
        // 1. Every 7.0s (paused while own domain exists) create a 3.0-cell radius domain centered on self for 6.0s
        const hasOwnDom = (state.sonettoDomains || []).some(d => d.ownerUid === b.uid);
        if (!hasOwnDom) {
          b.sonettoDomainCd = (b.sonettoDomainCd ?? 7.0) - dt;
        }
        b.skillCd = Math.max(0, b.sonettoDomainCd ?? 7.0);
        if (!hasOwnDom && b.sonettoDomainCd <= 0) {
          state.sonettoDomains.push({
            uid: uid(), ownerUid: b.uid, team: b.team,
            cx: b.x, cy: b.y, radius: 3.0 * C, life: 6.0, maxLife: 6.0
          });
          spawnShockwave(b.x, b.y, 3.0 * C, '#fbbf24', 0.4, 2.4);
          addFloatText(b.x, b.y - b.radius - 10, '诗域展开!', '#fde68a');
          SFX.char('sonetto', 'domain');
          b.sonettoDomainCd = 7.0;
          b.skillCd = 7.0;
        }
        // 2. Every 2.0s fire a written commandment (flying, 7.0 cells/s, 11.0 dmg + 1.0s root) at nearest enemy
        b.sonettoCastCd = (b.sonettoCastCd ?? 2.0) - dt;
        if (b.sonettoCastCd <= 0) {
          const enemies = getEnemyUnits(b.team).filter(e => e.hp > 0 && !e.offField);
          if (enemies.length > 0) {
            let tgt = enemies[0], bestD = dist(b.x, b.y, tgt.x, tgt.y);
            for (const e of enemies) {
              const d = dist(b.x, b.y, e.x, e.y);
              if (d < bestD) { bestD = d; tgt = e; }
            }
            const ang = Math.atan2(tgt.y - b.y, tgt.x - b.x);
            state.projectiles.push({
              uid: uid(), kind: 'flying', style: 'sonetto_commandment', ownerUid: b.uid, team: b.team,
              x: b.x + Math.cos(ang) * (b.radius + 4),
              y: b.y + Math.sin(ang) * (b.radius + 4),
              vx: Math.cos(ang) * 7.0 * C, vy: Math.sin(ang) * 7.0 * C,
              angle: ang, radius: C * 0.20, dmg: 7.0, rootDur: 0.5,
              color: '#fbbf24', life: 3.2
            });
            SFX.char('sonetto', 'verse');
            b.sonettoCastCd = 2.0;
          }
        }
        break;
      }

      case 'aknight': {
        if (silenced) break;
        if (!b.aknightCharging) {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.aknightCharging = true;
            b.aknightChargeTime = 0;
            SFX.char('aknight', 'charge');
          }
        } else {
          b.aknightChargeTime = Math.min(8.0, b.aknightChargeTime + dt);
          const enemiesInRange = getEnemyUnits(b.team).filter(
            u => dist(b.x, b.y, u.x, u.y) <= b.radius + u.radius + 1.0 * C
          );
          if (enemiesInRange.length > 0) {
            const primaryOpp = enemiesInRange[0];
            const ratio = b.aknightChargeTime / 8.0;
            const isFull = b.aknightChargeTime >= 7.95;
            const dmgMult = 1.0 + 1.5 * ratio; // 1.0x -> 2.5x
            const slashDmg = Math.round(getEffectiveCollisionDmg(b) * dmgMult);
            const kbCells = 2.0 + 3.0 * ratio; // 2 -> 5 cells
            const slashAngle = Math.atan2(primaryOpp.y - b.y, primaryOpp.x - b.x);
            for (const u of enemiesInRange) {
              const kbAng = Math.atan2(u.y - b.y, u.x - b.x);
              applyDamage(u, slashDmg, { sourceTeam: b.team, sourceUnit: b, color: isFull ? '#fde047' : '#e2e8f0' });
              applyKnockback(u, kbAng, kbCells, b.team);
              spawnParticles(u.x, u.y, isFull ? '#fde047' : '#cbd5e1', isFull ? 16 : 10);
            }
            state.slashes.push({
              x: b.x, y: b.y, angle: slashAngle,
              radius: b.radius + 1.15 * C, isFull,
              life: 0.28, maxLife: 0.28, color: isFull ? '#fde047' : '#e2b86b'
            });
            spawnShockwave(b.x, b.y, b.radius + 1.15 * C, isFull ? '#fde047' : '#e2b86b', 0.26, isFull ? 3.5 : 2.2);
            SFX.char('aknight', 'cleave', { full: isFull });
            triggerShake(isFull ? 0.2 : 0.12, isFull ? 8 : 4);
            addFloatText(
              b.x, b.y - b.radius * 1.15,
              isFull ? '满蓄力斩! 击退5格' : `斩击! 击退${kbCells.toFixed(1)}格`,
              isFull ? '#fde047' : '#e2b86b'
            );
            b.aknightCharging = false;
            b.aknightChargeTime = 0;
            b.skillCd = 5.0;
          }
        }
        break;
      }

      case 'sotheby': {
        if (silenced) break;
        b.skillCd -= dt;
        if (b.skillCd <= 0) {
          b.skillCd = 3.0;
          const m = C * 0.7;
          const tx = m + Math.random() * (S - m * 2);
          const ty = m + Math.random() * (S - m * 2);
          const ang = Math.atan2(ty - b.y, tx - b.x);
          state.projectiles.push({
            uid: uid(), kind: 'special_flying', style: 'potion', ownerUid: b.uid, team: b.team,
            x: b.x, y: b.y, vx: Math.cos(ang) * 6.5 * C, vy: Math.sin(ang) * 6.5 * C,
            targetX: tx, targetY: ty, radius: C * 0.16, color: '#34d399', bounces: 0
          });
          SFX.char('sotheby', 'toss');
        }
        break;
      }

      case 'druvis': {
        const hasVine = state.vines.some(v => v.ownerUid === b.uid);
        b.druvisActive = hasVine;
        if (hasVine) {
          b.ccImmuneTimer = Math.max(b.ccImmuneTimer, 0.1);
          break; // CD paused while vine exists
        }
        if (silenced) break;
        b.skillCd -= dt;
        if (b.skillCd <= 0) {
          b.skillCd = 6.0;
          b.druvisActive = true;
          b.selfHaltTimer = Math.max(b.selfHaltTimer, 3.5);
          b.ccImmuneTimer = Math.max(b.ccImmuneTimer, 3.5);
          const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
          const ang = Math.atan2(opp.y - b.y, opp.x - b.x);
          state.vines.push({
            uid: uid(), ownerUid: b.uid, team: b.team,
            points: [{ x: b.x, y: b.y }],
            headX: b.x, headY: b.y, angle: ang,
            timer: 3.5, hitTargetUid: null, dmgTick: 0.1
          });
          SFX.char('druvis', 'vine');
        }
        break;
      }

      case 'char37': {
        if (silenced) break;
        b.skillCd -= dt;
        if (b.skillCd <= 0) {
          b.skillCd = 1.1;
          b.char37Count += 1;
          const isBig = (b.char37Count % 5 === 0);
          const opp = getNearestEnemyChar(b.x, b.y, b.team);
          const ang = (isBig && opp) ? Math.atan2(opp.y - b.y, opp.x - b.x) : Math.random() * Math.PI * 2;
          state.projectiles.push({
            uid: uid(), kind: 'special_flying', style: isBig ? 'big_tri' : 'small_tri',
            ownerUid: b.uid, team: b.team,
            x: b.x, y: b.y, vx: Math.cos(ang) * 6.5 * C, vy: Math.sin(ang) * 6.5 * C,
            angle: ang, radius: isBig ? C * 0.45 : C * 0.16,
            dmg: isBig ? 14 : 7, color: '#7dd3fc', bounces: 2
          });
          SFX.char('char37', isBig ? 'bigPrism' : 'prism');
        }
        break;
      }

      case 'lucy': {
        if (silenced) break;
        if (b.lucyOverdrive) {
          b.lucyOrbTick -= dt;
          if (b.lucyOrbTick <= 0) {
            b.lucyOrbTick += 0.7;
            fireLucyBolts(b, 1);
          }
        } else if (b.lucyFiring) {
          b.lucyFireDelay -= dt;
          if (b.lucyFireDelay <= 0) {
            b.lucyFiring = false;
            const count = b.lucyOrbs;
            b.lucyOrbs = 0;
            if (count > 0) fireLucyBolts(b, count);
          }
        } else {
          b.lucyOrbTick -= dt;
          if (b.lucyOrbTick <= 0) {
            b.lucyOrbTick += 0.7;
            b.lucyOrbs += 1;
          }
        }
        break;
      }

      case 'isolde': {
        if (state.isoldeZone && state.isoldeZone.ownerUid === b.uid) {
          const iz = state.isoldeZone;
          for (const u of getEnemyUnits(b.team)) {
            const outside = dist(u.x, u.y, iz.cx, iz.cy) + u.radius > iz.radius;
            if (outside) {
              if (!u.inIsoldeBurn || u.isoldeTickCd <= 0) {
                u.inIsoldeBurn = true;
                u.isoldeTickCd = 0.2;
                applyDamage(u, 1, { sourceTeam: b.team, sourceUnit: b, color: '#f97316', isDot: true });
                iz.radius = Math.max(C * 0.9, iz.radius - 0.01 * C);
                SFX.char('isolde', 'scorch');
              }
            } else {
              u.inIsoldeBurn = false;
            }
          }
          // Isolde herself in the burn zone also periodically shrinks the safe zone (no self-damage)
          const selfOutside = !b.offField && (dist(b.x, b.y, iz.cx, iz.cy) + b.radius > iz.radius);
          if (selfOutside) {
            if (!b.inIsoldeSelfBurn || b.isoldeTickCd <= 0) {
              b.inIsoldeSelfBurn = true;
              b.isoldeTickCd = 0.2;
              iz.radius = Math.max(C * 0.9, iz.radius - 0.01 * C);
            }
          } else {
            b.inIsoldeSelfBurn = false;
          }
        }
        break;
      }

      case 'rhiannon': {
        const g = state.summons.find(s => s.ownerUid === b.uid && s.summonType === 'glyndwr' && s.hp > 0);
        if (!g) {
          if (b.glyndwrRespawnTimer <= 0) {
            b.glyndwrRespawnTimer = 15.0;
          } else {
            b.glyndwrRespawnTimer -= dt;
            if (b.glyndwrRespawnTimer <= 0) {
              b.glyndwrRespawnTimer = 0;
              b.skillCd = 6.0;
              const ang = Math.random() * Math.PI * 2;
              const spd = 3.5 * C;
              const rx = Math.max(C, Math.min(S - C, b.x + (b.team === 'player' ? C * 0.9 : -C * 0.9)));
              const ry = Math.max(C, Math.min(S - C, b.y));
              state.summons.push({
                uid: uid(), isSummon: true, summonType: 'glyndwr', ownerUid: b.uid, team: b.team,
                id: 'glyndwr', name: '格林杜尔', accent: '#2dd4bf',
                hp: 20, maxHp: 40, collisionDmg: 6, speedCells: 3.5, radius: C * 0.45,
                x: rx, y: ry, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
                shield: 0, tempShield: 0, ccImmune: false, ccImmuneTimer: 0, offField: false, invuln: false,
                rootTimer: 0, selfHaltTimer: 0, silenceTimer: 0, stunTimer: 0, collisionImmunity: 0,
                burnTimer: 0, burnTick: 0.5, poisonTimer: 0, poisonTick: 0.5, poisonInterval: 0.5,
                sothebyPoisonLinger: 0, sothebyPoisonTick: 0.3, sothebyHealLinger: 0, sothebyHealTick: 0.75,
                isoldeTickCd: 0, glyndwrBuffTimer: 0,
                selfHealTick: 0.75, auraHealTick: 0.75,
                charging: false, chargeWindup: 0, chargeTargetX: 0, chargeTargetY: 0, chargeHitUids: new Set()
              });
              SFX.char('rhiannon', 'horn');
              spawnShockwave(rx, ry, C * 1.1, '#2dd4bf', 0.34, 2.5);
              spawnParticles(rx, ry, '#5eead4', 16);
              addFloatText(rx, ry - C * 0.5, '格林杜尔复活!', '#5eead4');
            }
          }
          break;
        }
        b.glyndwrRespawnTimer = 0;
        if (silenced) break;
        b.skillCd -= dt;
        if (b.skillCd <= 0) {
          b.skillCd = 6.0;
          const opp = getTargetOrRandomPoint(g.x, g.y, b.team, false);
          g.charging = true;
          g.chargeWindup = 0.75;
          g.chargeTargetX = opp.x;
          g.chargeTargetY = opp.y;
          g.chargeHitUids = new Set();
          g.selfHaltTimer = Math.max(g.selfHaltTimer, 0.75);
          addFloatText(g.x, g.y - g.radius - 6, '冲锋锁敌!', '#2dd4bf');
          SFX.char('rhiannon', 'horn');
        }
        break;
      }

      case 'charJ': {
        const resetJBlockCd = () => {
          b.skillCd = Math.max(0, 5.0 - (b.jNextBlockCdReduce || 0));
          b.jNextBlockCdReduce = 0;
        };
        const endJCounter = () => {
          const wasEndGuard = !!b.jIsEndGuardCounter;
          b.jIsEndGuardCounter = false;
          b.jDashing = false;
          b.jDashTimer = 0;
          b.jChargeTimer = 0;
          if (!wasEndGuard && b.jBlockTimer > 0 && !silenced) {
            b.jBlocking = true;
            b.jCounterTriggered = false;
            b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, b.jBlockTimer);
            const opp3 = getNearestEnemyUnit(b.x, b.y, b.team);
            if (opp3) b.jFacingAngle = Math.atan2(opp3.y - b.y, opp3.x - b.x);
          } else {
            b.jBlockTimer = 0;
            b.jBlocking = false;
            b.jCounterTriggered = false;
            b.selfHaltTimer = 0;
            resetJBlockCd();
          }
        };

        if (b.jChargeTimer > 0) {
          // 0.2s windup facing nearest enemy before 1.5x base-speed straight dash
          const opp = getNearestEnemyUnit(b.x, b.y, b.team);
          if (opp) b.jFacingAngle = Math.atan2(opp.y - b.y, opp.x - b.x);
          b.jChargeTimer -= dt;
          b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, Math.min(0.1, Math.max(0, b.jChargeTimer)));
          if (b.jChargeTimer <= 0) {
            b.jChargeTimer = 0;
            b.selfHaltTimer = 0;
            b.jDashAngle = b.jFacingAngle;
            b.jDashing = true;
            b.jDashTimer = 3.0;
            const dashSpd = 1.5 * b.baseSpeedCells * C;
            b.vx = Math.cos(b.jDashAngle) * dashSpd;
            b.vy = Math.sin(b.jDashAngle) * dashSpd;
          }
        } else if (b.jDashing) {
          // Straight dash at 1.5x base speed until hitting wall or an enemy enters 1.7 cells
          const dashSpd = 1.5 * b.baseSpeedCells * C;
          b.vx = Math.cos(b.jDashAngle) * dashSpd;
          b.vy = Math.sin(b.jDashAngle) * dashSpd;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.jDashTimer -= dt;

          let hitWall = false;
          if (b.x - b.radius < 0) { b.x = b.radius; b.vx = Math.abs(b.vx); hitWall = true; }
          else if (b.x + b.radius > state.arenaSize) { b.x = state.arenaSize - b.radius; b.vx = -Math.abs(b.vx); hitWall = true; }
          if (b.y - b.radius < 0) { b.y = b.radius; b.vy = Math.abs(b.vy); hitWall = true; }
          else if (b.y + b.radius > state.arenaSize) { b.y = state.arenaSize - b.radius; b.vy = -Math.abs(b.vy); hitWall = true; }
          if (hitWall) {
            SFX.wallHit();
            triggerWallHitEffects(b);
          }
          const preVx = b.vx, preVy = b.vy;
          resolveSkillWallCollisions(b, 'vx', 'vy');
          if (b.vx !== preVx || b.vy !== preVy) hitWall = true;

          let nearEnemy = null;
          let nearDist = Infinity;
          for (const u of getEnemyUnits(b.team)) {
            const d = dist(b.x, b.y, u.x, u.y);
            if (d <= 1.7 * C && d < nearDist) {
              nearDist = d;
              nearEnemy = u;
            }
          }

          if (hitWall || nearEnemy || b.jDashTimer <= 0) {
            b.jDashing = false;
            b.jDashTimer = 0;
            if (nearEnemy) {
              b.jSlashAngle = Math.atan2(nearEnemy.y - b.y, nearEnemy.x - b.x);
              b.jFacingAngle = b.jSlashAngle;
              b.jSlashDuration = 0.20;
              b.jSlashTimer = 0.20;
              b.jSlashHitUids = new Set();
              b.jSlashShieldGranted = false;
              b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 0.20);
              SFX.char('charJ', 'counter');
            } else {
              endJCounter();
            }
          }
        } else if (b.jSlashTimer > 0) {
          // 0.2s 180° greatsword cleave (radius 1.7 cells, 9 dmg + 4 shield on hit)
          const dur = b.jSlashDuration || 0.20;
          const prevProg = Math.max(0, Math.min(1, 1 - b.jSlashTimer / dur));
          b.jSlashTimer = Math.max(0, b.jSlashTimer - dt);
          const curProg = Math.max(0, Math.min(1, 1 - b.jSlashTimer / dur));
          const startAng = b.jSlashAngle - Math.PI * 0.5;
          const curAng = startAng + Math.PI * curProg;
          const swordLen = 1.7 * C;
          if (!b.jSlashHitUids) b.jSlashHitUids = new Set();
          for (const u of getEnemyUnits(b.team)) {
            if (b.jSlashHitUids.has(u.uid)) continue;
            if (dist(b.x, b.y, u.x, u.y) <= swordLen + u.radius) {
              const uAng = Math.atan2(u.y - b.y, u.x - b.x);
              let rel = uAng - startAng;
              while (rel < -Math.PI) rel += Math.PI * 2;
              while (rel > Math.PI) rel -= Math.PI * 2;
              if (rel >= -0.22 && rel <= Math.PI * curProg + 0.22) {
                b.jSlashHitUids.add(u.uid);
                applyDamage(u, 9.0, { sourceTeam: b.team, sourceUnit: b, color: '#f97316' });
                spawnParticles(u.x, u.y, '#fb923c', 8);
                if (!b.jSlashShieldGranted) {
                  b.jSlashShieldGranted = true;
                  b.shield = (b.shield || 0) + 4.0;
                  if (!b.jIsEndGuardCounter) {
                    b.jBlockTimer = (b.jBlockTimer || 0) + 0.5;
                    b.jNextBlockCdReduce = (b.jNextBlockCdReduce || 0) + 0.5;
                  }
                  addFloatText(b.x, b.y - b.radius - 8, b.jIsEndGuardCounter ? '+4护甲' : '+4甲 +0.5s格挡', '#fbbf24');
                }
              }
            }
          }
          if (b.jSlashTimer <= 0) {
            endJCounter();
          }
        } else if (b.jBlocking) {
          if (silenced) {
            b.jBlocking = false;
            b.jCounterTriggered = false;
            b.selfHaltTimer = 0;
            resetJBlockCd();
            break;
          }
          const opp = getNearestEnemyUnit(b.x, b.y, b.team);
          if (opp) b.jFacingAngle = Math.atan2(opp.y - b.y, opp.x - b.x);
          if (b.jCounterTriggered && opp) {
            // Took >1 dmg during guard and a target exists on field -> exit guard, 0.3s windup (can trigger multiple times per guard; off-field multi-hits collapse to 1 pending flag)
            b.jCounterTriggered = false;
            b.jCounterUsedThisGuard = true;
            b.jBlocking = false;
            b.jChargeTimer = 0.30;
            b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 0.30);
            b.jFacingAngle = Math.atan2(opp.y - b.y, opp.x - b.x);
            addFloatText(b.x, b.y - b.radius - 8, '反击!', '#f97316');
          } else {
            b.jBlockTimer -= dt;
            b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, Math.min(0.1, Math.max(0, b.jBlockTimer)));
            if (b.jBlockTimer <= 0) {
              b.jBlockTimer = 0;
              b.jBlocking = false;
              b.jCounterTriggered = false;
              if (!b.jCounterUsedThisGuard) {
                // Guard ended without triggering a counter -> perform guaranteed end-of-guard counterattack (no CD reduction)
                const endTgt = opp || getRandomArenaPoint();
                b.jCounterUsedThisGuard = true;
                b.jIsEndGuardCounter = true;
                b.jChargeTimer = 0.30;
                b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 0.30);
                b.jFacingAngle = Math.atan2(endTgt.y - b.y, endTgt.x - b.x);
                addFloatText(b.x, b.y - b.radius - 8, '反击!', '#f97316');
              } else {
                b.selfHaltTimer = 0;
                resetJBlockCd();
              }
            }
          }
        } else {
          if (silenced) break;
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.jBlocking = true;
            b.jBlockTimer = 2.0;
            b.jCounterTriggered = false;
            b.jCounterUsedThisGuard = false;
            b.jIsEndGuardCounter = false;
            b.shield = (b.shield || 0) + 9.0;
            addFloatText(b.x, b.y - b.radius - 8, '+9护甲', '#fbbf24');
            b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 2.0);
            const opp = getNearestEnemyUnit(b.x, b.y, b.team);
            b.jFacingAngle = opp ? Math.atan2(opp.y - b.y, opp.x - b.x) : Math.atan2(b.vy || 0, b.vx || 1);
            SFX.char('charJ', 'guard');
          }
        }
        break;
      }

      case 'ulrich': {
        if (silenced) break;
        b.skillCd -= dt;
        if (b.skillCd <= 0) {
          b.skillCd = 5.0;
          spawnUlrichTurret(b);
        }
        break;
      }

      case 'corvus': {
        if (b.corvusTargetUid) {
          const tgt = state.balls.find(x => x.uid === b.corvusTargetUid && x.hp > 0 && !x.offField);
          if (!tgt || dist(b.x, b.y, tgt.x, tgt.y) > b.radius + tgt.radius + 2.0 * C || silenced) {
            b.corvusTargetUid = null;
            b.corvusConnTime = 0;
            b.corvusHitCount = 0;
            b.ccImmune = false;
            b.skillCd = 6.0; // CD starts after tether breaks
            addFloatText(b.x, b.y - b.radius * 1.1, '闪电链断开', '#94a3b8');
          } else {
            b.corvusConnTime += dt;
            b.corvusTick -= dt;
            if (b.corvusTick <= 0) {
              b.corvusTick += 0.4;
              const dmg = 3 + Math.floor((b.corvusHitCount || 0) / 3);
              b.corvusHitCount = (b.corvusHitCount || 0) + 1;
              applyDamage(tgt, dmg, { sourceTeam: b.team, sourceUnit: b, color: '#ef4444' });
              spawnParticles(tgt.x, tgt.y, '#dc2626', 5);
              SFX.char('corvus', 'shock');
            }
          }
        } else if (!silenced) {
          if (b.skillCd > 0) b.skillCd -= dt;
          if (b.skillCd <= 0) {
            const opp = getNearestEnemyChar(b.x, b.y, b.team);
            if (opp && dist(b.x, b.y, opp.x, opp.y) <= b.radius + opp.radius + 1.5 * C) {
              b.corvusTargetUid = opp.uid;
              b.corvusConnTime = 0;
              b.corvusHitCount = 1;
              b.corvusTick = 0.4;
              b.ccImmune = true;
              b.rootTimer = 0; b.silenceTimer = 0; b.stunTimer = 0;
              applyDamage(opp, 3, { sourceTeam: b.team, sourceUnit: b, color: '#ef4444' });
              spawnParticles(b.x, b.y, '#dc2626', 10);
              addFloatText(b.x, b.y - b.radius * 1.15, '⚡ 闪电链锁定!', '#38bdf8');
              SFX.char('corvus', 'tether');
            }
          }
        }
        break;
      }

      case 'semmelweis': {
        // Blood field always active unless silenced? Passive field ticks
        if (!silenced) {
          if (b.semmelWindup > 0) {
            b.semmelWindup -= dt;
            if (b.semmelWindup <= 0) {
              const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
              b.semmelLungeAngle = Math.atan2(opp.y - b.y, opp.x - b.x);
              b.semmelLungeTimer = 2.5;
              SFX.char('semmelweis', 'lunge');
            }
          } else if (b.semmelLungeTimer > 0) {
            b.semmelLungeTimer -= dt;
            const opp = getNearestEnemyChar(b.x, b.y, b.team);
            if (opp) {
              const targetAng = Math.atan2(opp.y - b.y, opp.x - b.x);
              b.semmelLungeAngle = turnToward(b.semmelLungeAngle, targetAng, (35 * Math.PI / 180) * dt);
            }
            const spd = 6.0 * C;
            b.vx = Math.cos(b.semmelLungeAngle) * spd;
            b.vy = Math.sin(b.semmelLungeAngle) * spd;
            let nx = b.x + b.vx * dt;
            let ny = b.y + b.vy * dt;
            let bounced = false;
            if (nx < b.radius) { nx = b.radius; b.vx = Math.abs(b.vx); bounced = true; }
            else if (nx > S - b.radius) { nx = S - b.radius; b.vx = -Math.abs(b.vx); bounced = true; }
            if (ny < b.radius) { ny = b.radius; b.vy = Math.abs(b.vy); bounced = true; }
            else if (ny > S - b.radius) { ny = S - b.radius; b.vy = -Math.abs(b.vy); bounced = true; }
            b.x = nx;
            b.y = ny;
            if (bounced) {
              SFX.wallHit();
              triggerWallHitEffects(b);
            }
            const swRes = resolveSkillWallCollisions(b, 'vx', 'vy');
            if (bounced || swRes.hit) {
              b.semmelLungeAngle = Math.atan2(b.vy, b.vx);
              spawnParticles(b.x, b.y, '#dc2626', 6);
            }
            for (const ec of getEnemyChars(b.team)) {
              if (dist(b.x, b.y, ec.x, ec.y) <= b.radius + ec.radius + 4) {
                applyDamage(ec, 10, { sourceTeam: b.team, sourceUnit: b, color: '#dc2626' });
                applyHeal(b, 10, '#f87171');
                b.collisionImmunity = Math.max(b.collisionImmunity || 0, 0.5);
                b.semmelLungeTimer = 0;
                SFX.char('semmelweis', 'drain');
                break;
              }
            }
          } else {
            const inField = getEnemyUnits(b.team).filter(ec => dist(b.x, b.y, ec.x, ec.y) <= 1.75 * C + ec.radius);
            if (inField.length > 0) {
              if (!b.semmelWasIn) {
                b.semmelWasIn = true;
                b.semmelTick = 0.65;
                inField.forEach(ec => {
                  applyDamage(ec, 1, { sourceTeam: b.team, sourceUnit: b, color: '#dc2626', isDot: true });
                  applyHeal(b, 1, '#f87171');
                });
              } else {
                b.semmelTick -= dt;
                if (b.semmelTick <= 0) {
                  b.semmelTick += 0.65;
                  inField.forEach(ec => {
                  SFX.char('semmelweis', 'drain');
                    applyDamage(ec, 1, { sourceTeam: b.team, sourceUnit: b, color: '#dc2626', isDot: true });
                    applyHeal(b, 1, '#f87171');
                  });
                }
              }
            } else {
              b.semmelWasIn = false;
              b.semmelTick -= dt;
              if (b.semmelTick <= 0) {
                b.semmelTick += 0.65;
                if (b.hp > 1) {
                  applyHpLoss(b, 1, { isDot: true });
                } else {
                  b.semmelLost = (b.semmelLost || 0) + 1;
                  if (b.semmelLost >= 10 && (b.semmelWindup || 0) <= 0) {
                    b.semmelLost -= 10;
                    b.semmelWindup = 0.1;
                  }
                }
              }
            }
          }
        }
        break;
      }

      case 'greyblue': {
        // Body fires blue electro orbs normally; during perimeter lap alternates electro orbs & fireballs (identical stats)
        if (!silenced || b.greyLapActive) {
          b.greyDragonTick -= dt;
          const inLap = !!(b.greyLapActive && b.greyLapPhase === 'lap');
          const fireInt = inLap ? 0.3 : 2.0;
          if (b.greyDragonTick <= 0) {
            b.greyDragonTick = fireInt;
            const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
            {
              const ang = Math.atan2(opp.y - b.y, opp.x - b.x);
              let useElectro = true;
              if (inLap) {
                useElectro = !b.greyLapShotToggle;
                b.greyLapShotToggle = !b.greyLapShotToggle;
              }
              state.projectiles.push({
                uid: uid(), kind: 'flying', style: useElectro ? 'electro_orb' : 'fireball',
                ownerUid: b.uid, team: b.team,
                x: b.x, y: b.y, vx: Math.cos(ang) * 7.5 * C, vy: Math.sin(ang) * 7.5 * C,
                radius: C * 0.16, dmg: 6, color: useElectro ? '#38bdf8' : '#f97316', bounces: 0
              });
              SFX.char('greyblue', useElectro ? 'orb' : 'dragon');
            }
          }
        }
        // Fast approach to nearest edge -> perimeter lap (CC immune throughout!)
        if (b.greyLapActive) {
          b.ccImmuneTimer = Math.max(b.ccImmuneTimer, 0.12);
          const pad = b.radius + 3;
          if (b.greyLapPhase === 'approach') {
            const dashStep = 9.0 * C * dt;
            const rem = dist(b.x, b.y, b.greyApproachX, b.greyApproachY);
            if (rem <= dashStep) {
              b.x = b.greyApproachX;
              b.y = b.greyApproachY;
              b.greyLapPhase = 'lap';
              b.greyLapDist = 0;
              b.greyLapShotToggle = false;
              b.greyDragonTick = 0.05;
            } else {
              const ang = Math.atan2(b.greyApproachY - b.y, b.greyApproachX - b.x);
              b.x += Math.cos(ang) * dashStep;
              b.y += Math.sin(ang) * dashStep;
              if (Math.random() < 0.45) spawnParticles(b.x, b.y, '#fb923c', 1);
            }
          } else {
            const step = 6.0 * C * dt;
            const span = S - pad * 2;
            // Move clockwise along edges
            if (b.greyLapEdge === 0) { b.x += step; if (b.x >= S - pad) { b.x = S - pad; b.greyLapEdge = 1; } }
            else if (b.greyLapEdge === 1) { b.y += step; if (b.y >= S - pad) { b.y = S - pad; b.greyLapEdge = 2; } }
            else if (b.greyLapEdge === 2) { b.x -= step; if (b.x <= pad) { b.x = pad; b.greyLapEdge = 3; } }
            else { b.y -= step; if (b.y <= pad) { b.y = pad; b.greyLapEdge = 0; } }
            b.greyLapDist += step;
            if (b.greyLapDist >= span * 4) {
              b.greyLapActive = false;
              b.greyLapPhase = 'none';
              b.skillCd = 11.0;
            }
          }
        } else if (!silenced) {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.greyLapActive = true;
            b.greyLapPhase = 'approach';
            b.greyLapDist = 0;
            b.ccImmuneTimer = Math.max(b.ccImmuneTimer, 0.15);
            b.rootTimer = 0; b.stunTimer = 0; b.kbTime = 0;
            const pad = b.radius + 3;
            const clampX = Math.max(pad, Math.min(S - pad, b.x));
            const clampY = Math.max(pad, Math.min(S - pad, b.y));
            const dTop = b.y - pad, dBot = (S - pad) - b.y, dLeft = b.x - pad, dRight = (S - pad) - b.x;
            const m = Math.min(dTop, dBot, dLeft, dRight);
            if (m === dTop)        { b.greyApproachX = clampX; b.greyApproachY = pad;     b.greyLapEdge = 0; }
            else if (m === dRight) { b.greyApproachX = S - pad; b.greyApproachY = clampY; b.greyLapEdge = 1; }
            else if (m === dBot)   { b.greyApproachX = clampX; b.greyApproachY = S - pad; b.greyLapEdge = 2; }
            else                   { b.greyApproachX = pad;    b.greyApproachY = clampY;  b.greyLapEdge = 3; }
            SFX.char('greyblue', 'dragon');
            addFloatText(b.x, b.y - b.radius - 6, '免控奔袭!', '#fb923c');
          }
        }
        break;
      }

      case 'enigma': {
        // Every 9.0s: recover +6 barrier HP (capped at 30.0)
        if (!silenced) {
          b.enigmaBarrierRegenCd = (b.enigmaBarrierRegenCd !== undefined ? b.enigmaBarrierRegenCd : 10.0) - dt;
          if (b.enigmaBarrierRegenCd <= 0) {
            b.enigmaBarrierRegenCd += 10.0;
            const before = b.enigmaBarrierHp || 0;
            b.enigmaBarrierHp = Math.min(30.0, before + 5.0);
            if (b.enigmaBarrierHp > before) {
              addFloatText(b.x, b.y - b.radius - 8, '+5壁障', '#7dd3fc');
              spawnParticles(b.x, b.y, '#38bdf8', 6);
            }
          }
          // Every 4.0s: passively gain 1 循环链 stack
          b.enigmaChainAutoCd = (b.enigmaChainAutoCd !== undefined ? b.enigmaChainAutoCd : 5.0) - dt;
          if (b.enigmaChainAutoCd <= 0) {
            b.enigmaChainAutoCd += 5.0;
            b.enigmaChainStacks = (b.enigmaChainStacks || 0) + 1;
            if (b.enigmaChainStacks >= 5) {
              b.enigmaChainStacks -= 5;
              triggerEnigmaChainLightning(b);
            } else {
              addFloatText(b.x, b.y - b.radius - 8, '+1循环链', '#7dd3fc');
            }
          }
          // Every 3.6s: single-strand zap enemies within 2.5 cells for 5.0 dmg and gain 1 循环链 stack
          b.enigmaZapCd = (b.enigmaZapCd !== undefined ? b.enigmaZapCd : 3.0) - dt;
          if (b.enigmaZapCd <= 0) {
            b.enigmaZapCd += 3.0;
            const zapRange = 2.5 * C;
            let hitCount = 0;
            for (const u of getEnemyUnits(b.team)) {
              if (dist(b.x, b.y, u.x, u.y) <= zapRange + u.radius) {
                const dealt = applyDamage(u, 5.0, { sourceTeam: b.team, sourceUnit: b, color: '#38bdf8' });
                if (dealt > 0) {
                  if (!state.enigmaBolts) state.enigmaBolts = [];
                  state.enigmaBolts.push({
                    x1: b.x, y1: b.y, x2: u.x, y2: u.y,
                    life: 0.28, maxLife: 0.28, seed: Math.random() * 100, strands: 1
                  });
                  spawnParticles(u.x, u.y, '#7dd3fc', 6);
                  hitCount++;
                }
              }
            }
            spawnShockwave(b.x, b.y, zapRange, '#38bdf8', 0.22, 1.5);
            if (hitCount > 0) {
              SFX.char('enigma', 'chain');
              b.enigmaChainStacks = (b.enigmaChainStacks || 0) + 1;
              if (b.enigmaChainStacks >= 5) {
                b.enigmaChainStacks -= 5;
                triggerEnigmaChainLightning(b);
              } else {
                addFloatText(b.x, b.y - b.radius - 8, '⚡电击 +1链', '#7dd3fc');
              }
            }
          }
        }
        break;
      }

      case 'mercuria': {
        // Rotate stars always in a regular n-gon formation
        const omega = (180 * Math.PI / 180) * dt;
        const orbR = 1.5 * C;
        b.mercuriaOrbitAngle = (b.mercuriaOrbitAngle || 0) + omega;
        const alignMercuriaPolygon = () => {
          const cnt = b.mercuriaStars.length;
          if (cnt <= 0) return;
          const step = (Math.PI * 2) / cnt;
          for (let k = 0; k < cnt; k++) {
            b.mercuriaStars[k].angle = b.mercuriaOrbitAngle + k * step;
          }
        };
        alignMercuriaPolygon();
        let anyShattered = false;
        for (let i = b.mercuriaStars.length - 1; i >= 0; i--) {
          const st = b.mercuriaStars[i];
          const sx = b.x + Math.cos(st.angle) * orbR;
          const sy = b.y + Math.sin(st.angle) * orbR;
          // Hit enemy character -> shatter for 10 dmg + 0.2s stun
          let shattered = false;
          for (const ec of getEnemyChars(b.team)) {
            if (dist(sx, sy, ec.x, ec.y) <= ec.radius + C * 0.16) {
              applyDamage(ec, 10, { sourceTeam: b.team, sourceUnit: b, color: '#c4b5fd' });
              applyStun(ec, 0.2);
              spawnParticles(sx, sy, '#c4b5fd', 8);
              SFX.char('mercuria', 'shatter');
              shattered = true;
              break;
            }
          }
          if (shattered) {
            b.mercuriaStars.splice(i, 1);
            anyShattered = true;
          }
        }
        if (anyShattered) alignMercuriaPolygon();
        if (!silenced && b.mercuriaStars.length < 4) {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.skillCd = 2.5;
            b.mercuriaStars.push({ angle: b.mercuriaOrbitAngle });
            alignMercuriaPolygon();
            SFX.char('mercuria', 'orbit');
          }
        }
        break;
      }

      case 'hedone': {
        if (b.hedoneDetonateTimer > 0) {
          b.hedoneDetonateTimer -= dt;
          if (b.hedoneDetonateTimer <= 0) {
            const myArrows = state.arrows.filter(a => a.ownerUid === b.uid);
            state.arrows = state.arrows.filter(a => a.ownerUid !== b.uid);
            myArrows.forEach(a => {
              for (const u of getEnemyUnits(b.team)) {
                if (dist(a.x, a.y, u.x, u.y) <= 1.5 * C + u.radius) {
                  applyDamage(u, 10, { sourceTeam: b.team, sourceUnit: b, color: '#f43f5e' });
                }
              }
              state.zones.push({
                uid: uid(), type: 'hedone_fire', ownerUid: b.uid, team: b.team,
                x: a.x, y: a.y, radius: 1.5 * C, life: 2.0, maxLife: 2.0, color: '#f43f5e'
              });
              spawnParticles(a.x, a.y, '#f43f5e', 16);
              spawnShockwave(a.x, a.y, 1.5 * C, '#fb7185', 0.34, 2.8);
            });
            if (myArrows.length > 0) SFX.char('hedone', 'detonate');
          }
        }
        if (silenced) break;
        b.skillCd -= dt;
        if (b.skillCd <= 0) {
          b.skillCd = 2.25;
          b.hedoneCount += 1;
          if (b.hedoneCount % 4 === 0) {
            // 4th cast: detonate existing arrows only (do not fire a new arrow)
            b.hedoneDetonateTimer = 0.25;
            addFloatText(b.x, b.y - b.radius - 6, '箭矢引爆!', '#fb7185');
          } else {
            const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
            const ang = Math.atan2(opp.y - b.y, opp.x - b.x);
            state.arrows.push({
              uid: uid(), ownerUid: b.uid, team: b.team,
              x: b.x, y: b.y, vx: Math.cos(ang) * 8.0 * C, vy: Math.sin(ang) * 8.0 * C,
              angle: ang, traveled: 0, maxDist: 7.0 * C, stuck: false, trailTick: 0.06, hitUids: new Set()
            });
            SFX.char('hedone', 'arrow');
          }
        }
        break;
      }

      case 'spathodea': {
        if (silenced) break;
        if (b.spathStacks < 3) {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.skillCd = 3.0;
            b.spathStacks += 1;
          }
        }
        if (b.spathWindup > 0) {
          b.spathWindup -= dt;
          if (b.spathWindup <= 0) {
            const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
            const ang = Math.atan2(opp.y - b.y, opp.x - b.x);
            state.fissures.push({
              uid: uid(), type: 'spathodea', ownerUid: b.uid, team: b.team,
              x: b.x, y: b.y, angle: ang, width: 2.4 * C,
              len: 0, maxLen: 4.0 * C, speed: 7.0 * C,
              frontDmg: 8, frontHitUids: new Set(), life: 0.9
            });
            // Dash forward 0.5 cell
            b.x = Math.max(b.radius, Math.min(S - b.radius, b.x + Math.cos(ang) * 0.5 * C));
            b.y = Math.max(b.radius, Math.min(S - b.radius, b.y + Math.sin(ang) * 0.5 * C));
            resolveSkillWallCollisions(b, 'vx', 'vy');
            SFX.char('spathodea', 'fissure');
            // Check chain
            const oppAfter = getNearestEnemyChar(b.x, b.y, b.team);
            if (b.spathStacks > 0 && oppAfter && dist(b.x, b.y, oppAfter.x, oppAfter.y) <= 1.5 * C + oppAfter.radius) {
              b.spathStacks -= 1;
              b.spathWindup = 0.2; // 50% shorter windup
              b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.2);
            }
          }
        } else if (b.spathStacks > 0) {
          const opp = getNearestEnemyChar(b.x, b.y, b.team);
          if (opp && dist(b.x, b.y, opp.x, opp.y) <= 1.5 * C + opp.radius) {
            b.spathStacks -= 1;
            b.spathWindup = 0.4;
            b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.4);
            SFX.char('spathodea', 'ignite');
          }
        }
        break;
      }

      case 'kakania': {
        if (!silenced && b.swapCharges < 2) {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.skillCd = 10.0;
            b.swapCharges += 1;
          }
        }
        break;
      }

      case 'hissabeth': {
        if (b.hissabethChanneling) {
          if (silenced || b.shield <= 0) {
            b.hissabethChanneling = false;
            b.selfHaltTimer = 0;
            b.skillCd = 8.0;
            break;
          }
          b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.1);
          b.hissabethSpawnTick -= dt;
          if (b.hissabethSpawnTick <= 0) {
            b.hissabethSpawnTick += 1.1;
            const mySnakes = state.snakes.filter(s => s.ownerUid === b.uid);
            if (mySnakes.length < 8 && b.hissabethSpawned < 8) {
              const opp = getNearestEnemyUnit(b.x, b.y, b.team);
              const ang = opp ? Math.atan2(opp.y - b.y, opp.x - b.x) : Math.random() * Math.PI * 2;
              state.snakes.push({
                uid: uid(), ownerUid: b.uid, team: b.team,
                x: b.x, y: b.y, angle: ang, dormant: false, dormantTimer: 0
              });
              b.hissabethSpawned += 1;
            }
            if (b.hissabethSpawned >= 8) {
              b.hissabethChanneling = false;
              b.selfHaltTimer = 0;
              b.skillCd = 8.0;
            }
          }
        } else if (!silenced) {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.hissabethChanneling = true;
            b.hissabethSpawned = 0;
            b.hissabethSpawnTick = 0.05;
            b.hissabethDmgTaken = 0;
            b.shield += 9;
            SFX.char('hissabeth', 'hiss');
          }
        }
        break;
      }

      case 'peshta': {
        if (b.peshtaActive) {
          if (silenced) { b.peshtaActive = false; b.peshtaDashTimer = 0; b.peshtaWindup = 0; b.peshtaRecord = 0; b.skillCd = 10.0; break; }
          if (b.peshtaWindup > 0) {
            b.peshtaWindup -= dt;
            if (b.peshtaWindup <= 0) {
              const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
              b.peshtaDashAngle = Math.atan2(opp.y - b.y, opp.x - b.x);
              b.peshtaDashTimer = 1.28;
              SFX.char('peshta', 'lunge');
            }
          } else if (b.peshtaDashTimer > 0) {
            b.peshtaDashTimer -= dt;
            const spd = 7.5 * C;
            b.vx = Math.cos(b.peshtaDashAngle) * spd;
            b.vy = Math.sin(b.peshtaDashAngle) * spd;
            const nx = b.x + b.vx * dt;
            const ny = b.y + b.vy * dt;
            let ended = false;
            if (nx - b.radius < 0 || nx + b.radius > S || ny - b.radius < 0 || ny + b.radius > S) {
              b.x = Math.max(b.radius, Math.min(S - b.radius, nx));
              b.y = Math.max(b.radius, Math.min(S - b.radius, ny));
              triggerWallHitEffects(b);
              ended = true;
            } else {
              b.x = nx; b.y = ny;
              const swRes = resolveSkillWallCollisions(b, 'vx', 'vy');
              if (swRes.hit) {
                ended = true;
              }
            }
            if (!ended) {
              // Machete tip 0.4 cell in front of body
              const mx = b.x + Math.cos(b.peshtaDashAngle) * (b.radius + 0.4 * C);
              const my = b.y + Math.sin(b.peshtaDashAngle) * (b.radius + 0.4 * C);
              for (const u of getEnemyUnits(b.team)) {
                if (dist(mx, my, u.x, u.y) <= u.radius + C * 0.2 || dist(b.x, b.y, u.x, u.y) <= b.radius + u.radius) {
                  applyDamage(u, 11, { sourceTeam: b.team, sourceUnit: b, isCollision: true, color: '#be123c' });
                  applyKnockback(u, b.peshtaDashAngle, 1.5, b.team);
                  applyHeal(b, b.peshtaRecord / 3, '#fb7185');
                  SFX.char('peshta', 'siphon');
                  ended = true;
                  break;
                }
              }
            }
            if (ended || b.peshtaDashTimer <= 0) {
              b.peshtaDashTimer = 0;
              b.peshtaStage += 1;
              if (b.peshtaStage >= 3) {
                b.peshtaActive = false;
                b.peshtaRecord = 0;
                b.skillCd = 10.0;
              } else {
                b.peshtaWindup = 0.27;
                b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.27);
              }
            }
          }
        } else if (!silenced) {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.peshtaActive = true;
            b.peshtaStage = 0;
            b.peshtaWindup = 0.27;
            b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.27);
          }
        }
        break;
      }

      case 'rubuska': {
        if (b.rubuskaCd > 0) b.rubuskaCd = Math.max(0, b.rubuskaCd - dt);
        if (!b.rubuskaShadow && !b.offField && !silenced) {
          b.rubuskaBatCd = (b.rubuskaBatCd !== undefined ? b.rubuskaBatCd : 3.5) - dt;
          if (b.rubuskaBatCd <= 0) {
            b.rubuskaBatCd = 3.5;
            applyHpLoss(b, 6, { isDot: true, color: '#fb7185' });
            const opp = getNearestEnemyUnit(b.x, b.y, b.team);
            const ang = opp ? Math.atan2(opp.y - b.y, opp.x - b.x) : Math.atan2(b.vy || 0, b.vx || 1);
            const sx = Math.max(C * 0.25, Math.min(S - C * 0.25, b.x + Math.cos(ang) * (b.radius + C * 0.25)));
            const sy = Math.max(C * 0.25, Math.min(S - C * 0.25, b.y + Math.sin(ang) * (b.radius + C * 0.25)));
            state.summons.push({
              uid: uid(), isSummon: true, summonType: 'shadow_bat', ownerUid: b.uid, team: b.team,
              id: 'shadow_bat', name: '影子蝙蝠', accent: '#9f1239',
              hp: 7, maxHp: 7, collisionDmg: 0, collisionDmgImmune: true,
              baseSpeedCells: 2.0, speedCells: 2.0,
              radius: C * 0.24,
              x: sx, y: sy, vx: 0, vy: 0,
              batPhase: 'hunt', batDrainTick: 0.5, batSpawnDelay: 0.8, batAngle: ang,
              shield: 0, tempShield: 0, collisionImmunity: 0, rootTimer: 0, selfHaltTimer: 0,
              silenceTimer: 0, stunTimer: 0, ccImmuneTimer: 0, burnTimer: 0, poisonTimer: 0,
              hitFlashTimer: 0, kbTime: 0, kbVx: 0, kbVy: 0
            });
            spawnParticles(sx, sy, '#9f1239', 8);
            addFloatText(b.x, b.y - b.radius - 6, '影子蝙蝠!', '#fb7185');
            SFX.char('rubuska', 'bats');
          }
        }
        if (b.rubuskaShadow) {
          const sh = b.rubuskaShadow;
          sh.timer -= dt;
          b.offField = true;
          b.invuln = true;
          const opp = getNearestEnemyUnit(sh.x, sh.y, b.team);
          if (opp) {
            const ang = Math.atan2(opp.y - sh.y, opp.x - sh.x);
            sh.x += Math.cos(ang) * 1.8 * C * dt;
            sh.y += Math.sin(ang) * 1.8 * C * dt;
          }
          sh.tickTimer -= dt;
          if (sh.tickTimer <= 0) {
            sh.tickTimer += 0.2;
            for (const u of getEnemyUnits(b.team)) {
              if (dist(sh.x, sh.y, u.x, u.y) <= 2.25 * C + u.radius) {
                sh.dmgDealt += applyDamage(u, 1, { sourceTeam: b.team, sourceUnit: b, color: '#fb7185', isDot: true });
              }
            }
          }
          if (sh.timer <= 0) {
            b.x = Math.max(b.radius, Math.min(S - b.radius, sh.x));
            b.y = Math.max(b.radius, Math.min(S - b.radius, sh.y));
            for (const u of getEnemyUnits(b.team)) {
              if (dist(b.x, b.y, u.x, u.y) <= 2.25 * C + u.radius) {
                sh.dmgDealt += applyDamage(u, 10, { sourceTeam: b.team, sourceUnit: b, color: '#9f1239' });
                applyKnockback(u, Math.atan2(u.y - b.y, u.x - b.x), 1.25, b.team);
              }
            }
            const ratio = Math.max(0.5, 1.5 - 0.5 * b.rubuskaRevives);
            b.rubuskaRevives += 1;
            b.offField = false;
            b.invuln = false;
            b.ccImmune = false;
            b.rubuskaShadow = null;
            b.rubuskaCd = 8.0;
            applyHeal(b, sh.dmgDealt * ratio, '#4ade80');
            spawnParticles(b.x, b.y, '#9f1239', 18);
            spawnShockwave(b.x, b.y, 2.25 * C, '#fb7185', 0.36, 3.2);
            SFX.char('rubuska', 'revive');
          }
        }
        break;
      }

      case 'charon': {
        // Absorb wraiths on touch
        for (let i = state.wraiths.length - 1; i >= 0; i--) {
          const w = state.wraiths[i];
          if (w.ownerUid === b.uid && dist(b.x, b.y, w.x, w.y) <= b.radius + w.radius + 4) {
            state.wraiths.splice(i, 1);
            b.charonWraiths += 1;
            spawnCharonWraith(b);
            addFloatText(b.x, b.y - b.radius - 6, `亡魂 ${b.charonWraiths}`, '#cbd5e1');
            SFX.char('charon', 'soul');
          }
        }
        if (b.charonLaserActive) break;
        if (silenced) break;
        if (b.charonWindup > 0) {
          b.charonWindup -= dt;
          if (b.charonWindup <= 0) {
            const wCount = b.charonWraiths;
            b.charonWraiths = 0;
            const opp = getTargetOrRandomPoint(b.x, b.y, b.team, false);
            const ang = Math.atan2(opp.y - b.y, opp.x - b.x);
            b.tempShield = wCount * 5;
            b.charonLaserActive = true;
            state.lasers.push({
              uid: uid(), ownerUid: b.uid, team: b.team,
              targetUid: opp ? opp.uid : null,
              angle: ang, len: 0, maxLen: 8.0 * C,
              width: (0.4 + 0.1 * wCount) * C,
              dmg: 3 + 0.5 * wCount,
              turnRate: (45 + 3 * wCount) * Math.PI / 180,
              sweepTimer: 1.5 + 0.3 * wCount,
              extending: true, hitTimers: {}
            });
            SFX.char('charon', 'beam');
          }
        } else {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.skillCd = 9.0;
            b.charonWindup = 0.5;
            b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.5);
          }
        }
        break;
      }

      case 'lorenz': {
        if (silenced) break;
        b.lorenzOrbTick -= dt;
        if (b.lorenzOrbTick <= 0) {
          b.lorenzOrbTick = 2.4;
          fireLorenzOrb(b);
        }
        b.skillCd -= dt;
        if (b.skillCd <= 0) {
          b.skillCd = 8.0;
          const opp = getTargetOrRandomPoint(b.x, b.y, b.team, false);
          const mx = (b.x + opp.x) / 2;
          const my = (b.y + opp.y) / 2;
          const dir = Math.atan2(opp.y - b.y, opp.x - b.x);
          const wallAng = dir + Math.PI / 2;
          const half = 3.0 * C; // Total length 6 cells
          state.lorenzWalls.push({
            uid: uid(), ownerUid: b.uid, team: b.team,
            x1: mx - Math.cos(wallAng) * half, y1: my - Math.sin(wallAng) * half,
            x2: mx + Math.cos(wallAng) * half, y2: my + Math.sin(wallAng) * half,
            angle: wallAng, life: 4.0, phaseTimer: 0
          });
          fireLorenzOrb(b);
          SFX.char('lorenz', 'wall');
        }
        break;
      }

      case 'voyager': {
        const hasLine = state.voyagerLines.some(l => l.ownerUid === b.uid);
        if (hasLine) break; // Cooldown paused while line active
        if (silenced) break;
        b.voyagerTick -= dt;
        if (b.voyagerTick <= 0) {
          b.voyagerTick = 1.7;
          const opp = getTargetOrRandomPoint(b.x, b.y, b.team, false);
          const tx = opp.x;
          const ty = opp.y;
          const ang = Math.atan2(ty - b.y, tx - b.x);
          state.voyagerStars.push({
            uid: uid(), ownerUid: b.uid, team: b.team,
            x: b.x, y: b.y, vx: Math.cos(ang) * 7.5 * C, vy: Math.sin(ang) * 7.5 * C,
            targetX: tx, targetY: ty, anchored: false
          });
          SFX.char('voyager', 'star');
        }
        break;
      }

      case 'marianna': {
        // 1. Self-drain 1 HP every 0.8s when HP > 1 (does not trigger at 1 HP; loss during charging feeds next snipe)
        b.mariannaDrainTick = (b.mariannaDrainTick !== undefined ? b.mariannaDrainTick : 0.8) - dt;
        if (b.mariannaDrainTick <= 0) {
          b.mariannaDrainTick += 0.8;
          applyHpLoss(b, 1, { isDot: true, color: '#a855f7' });
        }

        // 2. If currently charging (up to 1.5s)
        if (b.mariannaCharging) {
          if (b.mariannaInterrupted) {
            // Interrupted by > 1 dmg -> fire special piercing wall-ignoring bullet (9 cells/s)
            b.mariannaInterrupted = false;
            b.mariannaCharging = false;
            b.selfHaltTimer = 0;
            const shotDmg = 10 + Math.floor((b.mariannaChargeTime || 0) / 0.3);
            const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
            const ang = Math.atan2(opp.y - b.y, opp.x - b.x);
            state.projectiles.push({
              uid: uid(), kind: 'special', style: 'dread_bullet', ownerUid: b.uid, team: b.team,
              x: b.x, y: b.y, vx: Math.cos(ang) * 9.0 * C, vy: Math.sin(ang) * 9.0 * C,
              angle: ang, radius: C * 0.22, dmg: shotDmg,
              healOwner: true, healRatio: 0.75,
              pierce: true, ignoreWalls: true, ignoreBlock: true,
              hitUids: new Set(), color: '#a855f7', bounces: 0
            });
            SFX.char('marianna', 'snipe');
            addFloatText(b.x, b.y - b.radius - 8, `急射(${shotDmg})!`, '#d8b4fe');
          } else {
            b.mariannaChargeTime = (b.mariannaChargeTime || 0) + dt;
            b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 0.08);
            if (b.mariannaChargeTime >= 1.5) {
              // Full 1.5s charge -> instant sniper line hitting nearest enemy char & all enemy chars on the line
              b.mariannaCharging = false;
              b.selfHaltTimer = 0;
              const shotDmg = 10 + Math.floor(1.5 / 0.3); // 15 base dmg
              const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
              const ang = Math.atan2(opp.y - b.y, opp.x - b.x);
              const rayLen = S * 1.6;
              const ex = b.x + Math.cos(ang) * rayLen;
              const ey = b.y + Math.sin(ang) * rayLen;
              const targets = getEnemyChars(b.team);
              const hitList = targets.length > 0 ? targets : getEnemyUnits(b.team);
              for (const ec of hitList) {
                if ((opp && ec.uid === opp.uid) || distPointToSegment(ec.x, ec.y, b.x, b.y, ex, ey) <= ec.radius + C * 0.22) {
                  const dealt = applyDamage(ec, shotDmg, { sourceTeam: b.team, sourceUnit: b, color: '#a855f7' });
                  if (dealt > 0 && b.hp > 0) applyHeal(b, dealt * 0.75, '#c084fc');
                  spawnParticles(ec.x, ec.y, '#d8b4fe', 14);
                }
              }
              if (!state.mariannaBeams) state.mariannaBeams = [];
              state.mariannaBeams.push({ x1: b.x, y1: b.y, x2: ex, y2: ey, life: 0.42, maxLife: 0.42 });
              SFX.char('marianna', 'snipe');
              triggerShake(0.10, 4);
              addFloatText(b.x, b.y - b.radius - 8, '满蓄瞬狙!', '#e9d5ff');
            }
          }
          break;
        }

        // 3. Trigger teleport + charge at 10 cumulative HP lost
        if (!silenced && (b.mariannaLost || 0) >= 10) {
          b.mariannaLost -= 10;
          const oldX = b.x, oldY = b.y;
          const margin = b.radius + 8;
          b.x = margin + Math.random() * (S - margin * 2);
          b.y = margin + Math.random() * (S - margin * 2);
          state.swapFlashes.push({ x1: oldX, y1: oldY, x2: b.x, y2: b.y, life: 0.3, maxLife: 0.3, color: '#a855f7' });
          b.mariannaCharging = true;
          b.mariannaChargeTime = 0;
          b.mariannaInterrupted = false;
          b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 1.5);
          SFX.char('marianna', 'charge');
          addFloatText(b.x, b.y - b.radius - 8, '闪现蓄力!', '#c084fc');
        }
        break;
      }

      case 'drake': {
        const myArena = state.drakeArenas.find(da => da.ownerUid === b.uid);
        b.inOwnDrakeArena = !!(myArena && dist(b.x, b.y, myArena.cx, myArena.cy) <= myArena.radius);
        if (myArena) {
          if (!b.inOwnDrakeArena && !silenced) {
            if (b.drakeTeleportWindup <= 0) {
              b.drakeTeleportWindup = 0.5;
              b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.5);
            } else {
              b.drakeTeleportWindup -= dt;
              if (b.drakeTeleportWindup <= 0) {
                b.x = myArena.cx; b.y = myArena.cy;
                if (!b._drakeInside) b._drakeInside = {};
                b._drakeInside[myArena.uid] = true;
                b.inOwnDrakeArena = true;
                SFX.char('drake', 'arena');
              }
            }
          } else if (b.inOwnDrakeArena) {
            b.drakeSwordAngle += (225 * Math.PI / 180) * dt;
            const tipX = b.x + Math.cos(b.drakeSwordAngle) * (b.radius + 0.85 * C);
            const tipY = b.y + Math.sin(b.drakeSwordAngle) * (b.radius + 0.85 * C);
            for (const u of getEnemyUnits(b.team)) {
              if ((b.drakeSwordHitCds[u.uid] || 0) <= 0 && distPointToSegment(u.x, u.y, b.x, b.y, tipX, tipY) <= u.radius + 6) {
                b.drakeSwordHitCds[u.uid] = 1.0;
                applyDamage(u, 7, { sourceTeam: b.team, sourceUnit: b, isCollision: true, color: '#f97316' });
                applyKnockback(u, Math.atan2(u.y - b.y, u.x - b.x), 1.5, b.team);
                SFX.char('drake', 'spin');
              }
            }
          }
          break; // CD paused while arena exists
        }
        if (silenced) break;
        b.skillCd -= dt;
        if (b.skillCd <= 0) {
          b.skillCd = 6.0;
          const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
          const cx = opp.x;
          const cy = opp.y;
          const da = { uid: uid(), ownerUid: b.uid, team: b.team, cx, cy, radius: 3.2 * C, life: 4.0, maxLife: 4.0 };
          state.drakeArenas.push(da);
          getAllActiveUnits().forEach(u => {
            if (!u._drakeInside) u._drakeInside = {};
            u._drakeInside[da.uid] = dist(u.x, u.y, cx, cy) <= da.radius;
          });
          SFX.char('drake', 'arena');
        }
        break;
      }

      case 'marcus': {
        if (silenced) break;
        b.marcusGlyphTick -= dt;
        if (b.marcusGlyphTick <= 0) {
          b.marcusGlyphTick = 1.6;
          const myGlyphs = state.marcusGlyphs.filter(g => g.ownerUid === b.uid);
          if (myGlyphs.length >= 7) {
            const oldest = myGlyphs[0];
            state.marcusGlyphs = state.marcusGlyphs.filter(g => g.uid !== oldest.uid);
          }
          state.marcusGlyphs.push({
            uid: uid(), ownerUid: b.uid, team: b.team,
            x: b.x, y: b.y, triggered: false, fuse: 0.25
          });
          SFX.char('marcus', 'page');
        }
        b.marcusLanternTick -= dt;
        if (b.marcusLanternTick <= 0) {
          b.marcusLanternTick = 6.0;
          const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
          if (!opp.isVirtualPoint) applyStun(opp, 0.5);
          state.marcusLanterns.push({ x: opp.x, y: opp.y, radius: 3.2 * C, life: 0.55, maxLife: 0.55 });
          state.marcusGlyphs.forEach(g => {
            if (g.ownerUid === b.uid && dist(g.x, g.y, opp.x, opp.y) <= 3.2 * C) {
              g.x = opp.x + (Math.random() - 0.5) * 14;
              g.y = opp.y + (Math.random() - 0.5) * 14;
              g.triggered = true;
            }
          });
          SFX.char('marcus', 'lantern');
        }
        break;
      }

      case 'chengheguang': {
        if (b.chengActive) {
          if (b.chengRemaining > 0) {
            b.chengStepTimer -= dt;
            if (b.chengStepTimer <= 0) {
              const opp = getTargetOrRandomPoint(b.x, b.y, b.team, false);
              const startAng = Math.random() * Math.PI * 2;
              const sx = opp.x + Math.cos(startAng) * 1.7 * C;
              const sy = opp.y + Math.sin(startAng) * 1.7 * C;
              const ex = opp.x * 2 - sx;
              const ey = opp.y * 2 - sy;
              state.chengSlashes.push({
                uid: uid(), ownerUid: b.uid, team: b.team,
                x1: sx, y1: sy, x2: ex, y2: ey,
                delay: 0.22, life: 0.8, triggered: false
              });
              b.chengRemaining -= 1;
              b.chengStepTimer = 0.22;
            }
          } else {
            const activeSlashes = state.chengSlashes.some(cs => cs.ownerUid === b.uid);
            if (!activeSlashes) {
              b.chengActive = false;
              b.offField = false;
              b.skillCd = 8.0;
            }
          }
        } else if (!silenced) {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.chengActive = true;
            b.offField = true;
            b.chengRemaining = 5;
            b.chengStepTimer = 0.01;
            SFX.char('chengheguang', 'vanish');
          }
        }
        break;
      }

      case 'aisling': {
        if (b.aislingStaffActive) {
          b.aislingStaffTimer -= dt;
          if (b.aislingStaffPhase === 0) {
            // Form 1: Thrust 0.17s, reach 1.7 cells
            const prog = 1 - Math.max(0, b.aislingStaffTimer / 0.17);
            const curAng = b.aislingStaffAngle + (1 - prog) * 0.65;
            const tipX = b.x + Math.cos(curAng) * (1.7 * C * Math.min(1, prog * 1.4));
            const tipY = b.y + Math.sin(curAng) * (1.7 * C * Math.min(1, prog * 1.4));
            for (const u of getEnemyUnits(b.team)) {
              if (!b.aislingStaffHitSet.has(u.uid) && distPointToSegment(u.x, u.y, b.x, b.y, tipX, tipY) <= u.radius + 8) {
                b.aislingStaffHitSet.add(u.uid);
                applyDamage(u, 6, { sourceTeam: b.team, sourceUnit: b, isSpell: true, color: '#38bdf8' });
                applyKnockback(u, b.aislingStaffAngle, 1.5, b.team);
              }
            }
          } else if (b.aislingStaffPhase === 1) {
            // Form 2: Sweep 180° in 0.25s, fire bolts at -20°, 0°, +20°
            const prog = 1 - Math.max(0, b.aislingStaffTimer / 0.25);
            const curAng = (b.aislingStaffAngle + Math.PI / 2) - prog * Math.PI;
            const tipX = b.x + Math.cos(curAng) * (1.2 * C);
            const tipY = b.y + Math.sin(curAng) * (1.2 * C);
            for (const u of getEnemyUnits(b.team)) {
              if (!b.aislingStaffHitSet.has(u.uid) && distPointToSegment(u.x, u.y, b.x, b.y, tipX, tipY) <= u.radius + 8) {
                b.aislingStaffHitSet.add(u.uid);
                applyDamage(u, 6, { sourceTeam: b.team, sourceUnit: b, isSpell: true, color: '#38bdf8' });
                applyKnockback(u, curAng, 1.5, b.team);
              }
            }
            const degOffs = [25, 0, -25];
            degOffs.forEach((deg, idx) => {
              const threshold = 0.5 - (deg / 180);
              if (prog >= threshold && !b.aislingBoltsFired.has(idx)) {
                b.aislingBoltsFired.add(idx);
                fireAislingBolt(b, b.aislingStaffAngle + deg * Math.PI / 180);
              }
            });
          }
          if (b.aislingStaffTimer <= 0) {
            b.aislingStaffActive = false;
            b.skillCd = 2.5;
          }
          break;
        }
        if (b.aislingRuneWindup > 0) {
          if (silenced) { b.aislingRuneWindup = 0; b.skillCd = 2.5; break; }
          b.aislingRuneWindup -= dt;
          if (b.aislingRuneWindup <= 0) {
            const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
            let rx = opp.x, ry = opp.y;
            if (!opp.isVirtualPoint) {
              const spd = Math.hypot(opp.vx, opp.vy);
              const dir = spd > 1 ? Math.atan2(opp.vy, opp.vx) : Math.atan2(opp.y - b.y, opp.x - b.x);
              rx = Math.max(C, Math.min(S - C, opp.x + Math.cos(dir) * 1.25 * C));
              ry = Math.max(C, Math.min(S - C, opp.y + Math.sin(dir) * 1.25 * C));
            }
            state.zones.push({
              uid: uid(), type: 'aisling_rune', ownerUid: b.uid, team: b.team,
              x: rx, y: ry, radius: 1.7 * C, delay: 0.8, maxDelay: 0.8, dmg: 12, color: '#38bdf8'
            });
            b.skillCd = 2.5;
          }
          break;
        }
        if (silenced) break;
        b.skillCd -= dt;
        if (b.skillCd <= 0) {
          // Cost 7 HP (keep alive at 1 HP if low)
          applyHpLoss(b, 7, { isDot: true });
          const opp = getTargetOrRandomPoint(b.x, b.y, b.team, false);
          const ang = Math.atan2(opp.y - b.y, opp.x - b.x);
          const mode = b.aislingMode;
          b.aislingMode = (b.aislingMode + 1) % 3;
          if (mode === 0) {
            b.aislingStaffActive = true; b.aislingStaffPhase = 0; b.aislingStaffTimer = 0.17;
            b.aislingStaffAngle = ang; b.aislingStaffHitSet = new Set();
            b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.17);
            fireAislingBolt(b, ang);
            SFX.char('aisling', 'staff');
          } else if (mode === 1) {
            b.aislingStaffActive = true; b.aislingStaffPhase = 1; b.aislingStaffTimer = 0.25;
            b.aislingStaffAngle = ang; b.aislingStaffHitSet = new Set(); b.aislingBoltsFired = new Set();
            b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.25);
            SFX.char('aisling', 'staff');
          } else {
            b.aislingRuneWindup = 0.8;
            b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.8);
          }
        }
        break;
      }

      case 'cooper': {
        b.cooperNoDmgTimer = (b.cooperNoDmgTimer || 0) + dt;
        if (b.cooperShieldHp > 0) {
          const opp = getNearestEnemyUnit(b.x, b.y, b.team);
          if (opp) b.cooperShieldAngle = Math.atan2(opp.y - b.y, opp.x - b.x);
          const oppChar = getNearestEnemyChar(b.x, b.y, b.team);
          if (oppChar && b.rootTimer <= 0 && b.selfHaltTimer <= 0 && b.stunTimer <= 0) {
            const curSpd = Math.hypot(b.vx, b.vy);
            if (curSpd > 0.01) {
              const curAng = Math.atan2(b.vy, b.vx);
              const tgtAng = Math.atan2(oppChar.y - b.y, oppChar.x - b.x);
              const nextAng = turnToward(curAng, tgtAng, (35 * Math.PI / 180) * dt);
              b.vx = Math.cos(nextAng) * curSpd;
              b.vy = Math.sin(nextAng) * curSpd;
            }
          }
          if (b.cooperShieldHp < 30 && b.cooperNoDmgTimer >= 3.0) {
            b.cooperRepairTick = (b.cooperRepairTick ?? 0.8) - dt;
            if (b.cooperRepairTick <= 0) {
              b.cooperRepairTick += 0.8;
              b.cooperShieldHp = Math.min(30, b.cooperShieldHp + 1);
            }
          } else {
            b.cooperRepairTick = 0.8;
          }
        } else if (!silenced) {
          b.cooperShieldCd -= dt;
          if (b.cooperShieldCd <= 0) {
            b.cooperShieldHp = 30;
            b.cooperRepairTick = 0.8;
            SFX.char('cooper', 'shield');
            addFloatText(b.x, b.y - b.radius - 6, '护盾重铸!', '#e11d48');
          }
        }
        break;
      }

      case 'bozeti': {
        // Spawn random clay pickup every 3s
        b.bozetiPickupTick -= dt;
        if (b.bozetiPickupTick <= 0) {
          b.bozetiPickupTick += 3.0;
          const m = C * 0.7;
          state.clayPickups.push({
            uid: uid(), ownerUid: b.uid, team: b.team,
            x: m + Math.random() * (S - m * 2), y: m + Math.random() * (S - m * 2),
            radius: C * 0.22
          });
        }
        // Collect clay pickups
        for (let i = state.clayPickups.length - 1; i >= 0; i--) {
          const cp = state.clayPickups[i];
          if (cp.ownerUid === b.uid && dist(b.x, b.y, cp.x, cp.y) <= b.radius + cp.radius + 4) {
            state.clayPickups.splice(i, 1);
            b.bozetiClay += 1;
            addFloatText(b.x, b.y - b.radius - 6, `黏土 ${b.bozetiClay}`, '#d97706');
            SFX.char('bozeti', 'pickup');
          }
        }
        if (silenced) break;
        b.skillCd -= dt;
        if (b.skillCd <= 0) {
          b.skillCd = 9.0;
          const clay = b.bozetiClay;
          b.bozetiClay = 0;
          const gHp = 18.0 + clay * 7.0;
          const gDia = 1.0 + clay * 0.1;
          const gSpd = Math.max(0.6, 2.2 - clay * 0.15);
          const gCol = 8 + clay;
          const opp = getNearestEnemyChar(b.x, b.y, b.team);
          const ang = opp ? Math.atan2(opp.y - b.y, opp.x - b.x) : 0;
          state.summons.push({
            uid: uid(), isSummon: true, summonType: 'mud_golem', ownerUid: b.uid, team: b.team,
            id: 'mud_golem', name: '泥像', accent: '#d97706',
            hp: gHp, maxHp: gHp, collisionDmg: gCol, speedCells: gSpd, radius: (gDia * 0.5) * C,
            x: Math.max(C * 0.6, Math.min(S - C * 0.6, b.x + Math.cos(ang) * C * 0.6)),
            y: Math.max(C * 0.6, Math.min(S - C * 0.6, b.y + Math.sin(ang) * C * 0.6)),
            vx: Math.cos(ang) * gSpd * C, vy: Math.sin(ang) * gSpd * C,
            shield: 0, tempShield: 0, ccImmune: false, ccImmuneTimer: 0, offField: false, invuln: false,
            rootTimer: 0, selfHaltTimer: 0, silenceTimer: 0, stunTimer: 0, collisionImmunity: 0,
            burnTimer: 0, burnTick: 0.5, poisonTimer: 0, poisonTick: 0.5, poisonInterval: 0.5,
            sothebyPoisonLinger: 0, sothebyPoisonTick: 0.3, sothebyHealLinger: 0, sothebyHealTick: 0.75,
            isoldeTickCd: 0, glyndwrBuffTimer: 0
          });
          SFX.char('bozeti', 'golem');
          addFloatText(b.x, b.y - b.radius - 6, `泥像成形 (${clay}黏土)`, '#f59e0b');
        }
        break;
      }

      case 'charlie': {
        if (silenced) break;
        b.skillCd -= dt;
        if (b.skillCd <= 0) {
          b.skillCd = 6.0;
          const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
          const ang = Math.atan2(opp.y - b.y, opp.x - b.x);
          state.thunderClouds.push({
            uid: uid(), ownerUid: b.uid, team: b.team,
            x: b.x, y: b.y,
            vx: Math.cos(ang) * 1.5 * C,
            vy: Math.sin(ang) * 1.5 * C,
            radius: 2.5 * C,
            strikeTick: 0.75,
            stopped: false,
            fadeTimer: 1.0,
            bolts: []
          });
          SFX.char('charlie', 'cloud');
          spawnParticles(b.x, b.y, '#818cf8', 12);
          addFloatText(b.x, b.y - b.radius - 6, '雷云降临!', '#a5b4fc');
        }
        break;
      }

      case 'liangyue': {
        // Active 150° melee sword sweep (length 1.0 cell, centered on sword-wave angle)
        if (b.liangyueSweep) {
          const swp = b.liangyueSweep;
          swp.timer -= dt;
          const prog = 1 - Math.max(0, swp.timer / swp.dur);
          const curAng = swp.startAng + swp.sweepSpan * prog;
          swp.curAng = curAng;
          const tipX = b.x + Math.cos(curAng) * (b.radius + swp.len);
          const tipY = b.y + Math.sin(curAng) * (b.radius + swp.len);
          for (const u of getEnemyUnits(b.team)) {
            if (!swp.hitUids.has(u.uid) && distPointToSegment(u.x, u.y, b.x, b.y, tipX, tipY) <= u.radius + 7) {
              swp.hitUids.add(u.uid);
              applyDamage(u, 8, { sourceTeam: b.team, sourceUnit: b, isSpell: true, color: '#2dd4bf' });
              const kbAng = Math.atan2(u.y - b.y, u.x - b.x);
              applyKnockback(u, kbAng, 1.5, b.team);
              spawnParticles(u.x, u.y, '#fef08a', 10);
            }
          }
          if (swp.timer <= 0) b.liangyueSweep = null;
        }
        if (b.liangyuePhase === 1) {
          b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.05);
          b.liangyueTimer -= dt;
          if (b.liangyueTimer <= 0) {
            const ox = b.x, oy = b.y;
            const margin = b.radius + 0.45 * C;
            let nx = margin + Math.random() * Math.max(10, S - 2 * margin);
            let ny = margin + Math.random() * Math.max(10, S - 2 * margin);
            for (let tries = 0; tries < 14; tries++) {
              const cx = margin + Math.random() * Math.max(10, S - 2 * margin);
              const cy = margin + Math.random() * Math.max(10, S - 2 * margin);
              if (dist(ox, oy, cx, cy) >= 2.0 * C) { nx = cx; ny = cy; break; }
            }
            b.x = nx; b.y = ny;
            for (const u of getEnemyUnits(b.team)) {
              if (distPointToSegment(u.x, u.y, ox, oy, nx, ny) <= u.radius + 0.35 * C) {
                applyDamage(u, 8.0, { sourceTeam: b.team, sourceUnit: b, isSpell: true, color: '#2dd4bf' });
                spawnParticles(u.x, u.y, '#5eead4', 10);
              }
            }
            state.liangyueSlashes.push({ x1: ox, y1: oy, x2: nx, y2: ny, life: 0.48, maxLife: 0.48 });
            spawnShockwave(ox, oy, b.radius + 14, '#14b8a6', 0.25, 2.2);
            spawnShockwave(nx, ny, b.radius + 18, '#fde047', 0.28, 2.6);
            spawnParticles(nx, ny, '#2dd4bf', 14);
            SFX.char('liangyue', 'blink');
            addFloatText(nx, ny - b.radius - 6, '瞬影斩!', '#5eead4');
            // Enter Phase 2: 0.3s sword-wave charge
            b.liangyuePhase = 2;
            b.liangyueTimer = 0.3;
            b.selfHaltTimer = 0.35;
            const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
            b.liangyueAimAng = Math.atan2(opp.y - b.y, opp.x - b.x);
          }
        } else if (b.liangyuePhase === 2) {
          b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.05);
          const opp = getNearestEnemyChar(b.x, b.y, b.team) || getNearestEnemyUnit(b.x, b.y, b.team);
          if (opp) b.liangyueAimAng = Math.atan2(opp.y - b.y, opp.x - b.x);
          b.liangyueTimer -= dt;
          if (b.liangyueTimer <= 0) {
            const ang = b.liangyueAimAng;
            state.swordWaves.push({
              uid: uid(), ownerUid: b.uid, team: b.team,
              x: b.x, y: b.y, angle: ang,
              vx: Math.cos(ang) * 7.0 * C,
              vy: Math.sin(ang) * 7.0 * C,
              width: 2.2 * C,
              hitUids: new Set(),
              life: 3.5
            });
            const sweepSpan = 150 * Math.PI / 180;
            b.liangyueSweep = {
              centerAng: ang,
              startAng: ang - sweepSpan * 0.5,
              curAng: ang - sweepSpan * 0.5,
              sweepSpan,
              len: 1.0 * C,
              timer: 0.22,
              dur: 0.22,
              hitUids: new Set()
            };
            SFX.char('liangyue', 'wave');
            spawnParticles(b.x + Math.cos(ang) * b.radius, b.y + Math.sin(ang) * b.radius, '#fde047', 12);
            addFloatText(b.x, b.y - b.radius - 6, '破空剑气!', '#fef08a');
            b.liangyuePhase = 0;
            b.selfHaltTimer = 0;
            b.skillCd = 4.0;
          }
        } else {
          if (silenced) break;
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.liangyuePhase = 1;
            b.liangyueTimer = 0.5;
            b.selfHaltTimer = 0.55;
            SFX.char('liangyue', 'blink');
            spawnParticles(b.x, b.y, '#2dd4bf', 10);
            addFloatText(b.x, b.y - b.radius - 6, '蓄势瞬影', '#5eead4');
          }
        }
        break;
      }

      case 'lusijian': {
        if (b.lusiChannelTimer > 0) {
          b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.05);
          b.lusiChannelTimer -= dt;
          if (b.lusiChannelTimer <= 0) {
            b.selfHaltTimer = 0;
            const opp = getNearestEnemyChar(b.x, b.y, b.team);
            const ang = opp ? Math.atan2(opp.y - b.y, opp.x - b.x) : Math.random() * Math.PI * 2;
            const rGiant = 0.7 * C;
            const sx = Math.max(rGiant + 4, Math.min(S - rGiant - 4, b.x + Math.cos(ang) * (b.radius + rGiant * 0.4)));
            const sy = Math.max(rGiant + 4, Math.min(S - rGiant - 4, b.y + Math.sin(ang) * (b.radius + rGiant * 0.4)));
            state.summons.push({
              uid: uid(), isSummon: true, summonType: 'paper_giant', ownerUid: b.uid, team: b.team,
              id: 'lusijian', name: '巨大纸人', accent: '#dc2626',
              hp: 20, maxHp: 20, collisionDmg: 7, baseSpeedCells: 2.0, speedCells: 2.0,
              radius: rGiant, x: sx, y: sy,
              vx: Math.cos(ang) * 2.0 * C, vy: Math.sin(ang) * 2.0 * C,
              shield: 0, tempShield: 0, ccImmune: false, ccImmuneTimer: 0, offField: false, invuln: false,
              rootTimer: 0, selfHaltTimer: 0, silenceTimer: 0, stunTimer: 0, collisionImmunity: 0,
              burnTimer: 0, burnTick: 0, poisonTimer: 0, poisonTick: 0,
              sothebyPoisonLinger: 0, sothebyHealLinger: 0, glyndwrBuffTimer: 0, hitFlashTimer: 0,
              paperSlashCd: 0, paperSlashFx: null, paperDecayTick: 0.8
            });
            SFX.char('lusijian', 'giant');
            spawnShockwave(sx, sy, rGiant + 18, '#dc2626', 0.3, 2.5);
            spawnParticles(sx, sy, '#fca5a5', 16);
            addFloatText(sx, sy - rGiant - 6, '化五军·纸人现!', '#fca5a5');
            b.skillCd = 3.2;
          }
          break;
        }
        if (silenced) break;
        b.skillCd -= dt;
        if (b.skillCd <= 0) {
          const step = b.lusiStep || 0;
          b.lusiStep = (step + 1) % 3;
          if (step === 0) {
            // 鱼龙变: special flying paper projectile
            const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
            const ang = Math.atan2(opp.y - b.y, opp.x - b.x);
            state.projectiles.push({
              uid: uid(), kind: 'flying', style: 'fish_dragon', ownerUid: b.uid, team: b.team,
              x: b.x + Math.cos(ang) * (b.radius + 4), y: b.y + Math.sin(ang) * (b.radius + 4),
              vx: Math.cos(ang) * 6.0 * C, vy: Math.sin(ang) * 6.0 * C, angle: ang,
              radius: 0.24 * C, dmg: 9.0, isSpell: true, color: '#ef4444', bounces: 0,
              fishStage: 1, fishPauseTimer: 0
            });
            SFX.char('lusijian', 'snip');
            spawnParticles(b.x, b.y, '#ef4444', 8);
            addFloatText(b.x, b.y - b.radius - 6, '鱼龙变!', '#fca5a5');
            b.skillCd = 3.2;
          } else if (step === 1) {
            // 观气运: throw 3 origami papers to 3 random arena spots (0.7s flight -> 6-HP lantern summon)
            const margin = 0.85 * C;
            for (let k = 0; k < 3; k++) {
              const tx = margin + Math.random() * Math.max(10, S - 2 * margin);
              const ty = margin + Math.random() * Math.max(10, S - 2 * margin);
              state.paperThrows.push({
                uid: uid(), ownerUid: b.uid, team: b.team,
                sx: b.x, sy: b.y, tx, ty, timer: 0.7, dur: 0.7
              });
            }
            SFX.char('lusijian', 'snip');
            spawnParticles(b.x, b.y, '#fbbf24', 10);
            addFloatText(b.x, b.y - b.radius - 6, '观气运!', '#fde68a');
            b.skillCd = 3.2;
          } else {
            // 化五军: halt 1.0s channel -> summon giant paper warrior
            b.lusiChannelTimer = 1.0;
            b.selfHaltTimer = 1.05;
            SFX.char('lusijian', 'snip');
            spawnParticles(b.x, b.y, '#dc2626', 10);
            addFloatText(b.x, b.y - b.radius - 6, '化五军蓄力', '#fca5a5');
          }
        }
        break;
      }

      case 'evelyn': {
        if (b.evelynHasteTimer > 0) b.evelynHasteTimer = Math.max(0, b.evelynHasteTimer - dt);

        // Steer toward collision-locked random own-team candy (up to 50°/s; no longer nearest)
        if (!isRooted(b) && b.stunTimer <= 0 && b.evelynUltTimer <= 0) {
          let targetC = state.evelynCandies.find(c => c.ownerUid === b.uid && c.uid === b.evelynTargetCandyUid) || null;
          if (!targetC) {
            targetC = lockBestEvelynCandy(b);
          }
          if (targetC) {
            const curSpd = Math.hypot(b.vx, b.vy);
            if (curSpd > 0.5) {
              const curAng = Math.atan2(b.vy, b.vx);
              const tgtAng = Math.atan2(targetC.y - b.y, targetC.x - b.x);
              const nextAng = turnToward(curAng, tgtAng, (50 * Math.PI / 180) * dt);
              b.vx = Math.cos(nextAng) * curSpd;
              b.vy = Math.sin(nextAng) * curSpd;
            }
          }
        }

        // Ceremony windup: 真相循踪而至 (0.4s halt -> connect all 4 clue nodes into closed polygon, deal 15 dmg to enemies inside)
        if (b.evelynUltTimer > 0) {
          b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.05);
          b.evelynUltTimer -= dt;
          if (b.evelynUltTimer <= 0) {
            const nodes = (b.evelynChainNodes || []).slice();
            // Sort nodes by polar angle around centroid to form a clean non-self-intersecting closed polygon
            let cx = b.x, cy = b.y;
            if (nodes.length > 0) {
              cx = nodes.reduce((s, n) => s + n.x, 0) / nodes.length;
              cy = nodes.reduce((s, n) => s + n.y, 0) / nodes.length;
            }
            const poly = nodes.slice().sort((p1, p2) => Math.atan2(p1.y - cy, p1.x - cx) - Math.atan2(p2.y - cy, p2.x - cx));
            function isInsideOrTouchingPoly(px, py, rad) {
              if (poly.length < 2) return false;
              // Edge intersection check (handles near-collinear & rim overlap)
              for (let ei = 0; ei < poly.length; ei++) {
                const a = poly[ei], c2 = poly[(ei + 1) % poly.length];
                if (distPointToSegment(px, py, a.x, a.y, c2.x, c2.y) <= rad) return true;
              }
              if (poly.length < 3) return false;
              // Standard ray-casting point-in-polygon
              let inside = false;
              for (let i2 = 0, j2 = poly.length - 1; i2 < poly.length; j2 = i2++) {
                const xi = poly[i2].x, yi = poly[i2].y;
                const xj = poly[j2].x, yj = poly[j2].y;
                const intersect = ((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / ((yj - yi) || 1e-9) + xi);
                if (intersect) inside = !inside;
              }
              return inside;
            }
            for (const u of getEnemyUnits(b.team)) {
              if (isInsideOrTouchingPoly(u.x, u.y, u.radius)) {
                applyDamage(u, 15, { sourceTeam: b.team, sourceUnit: b, isSpell: true, color: '#f97316' });
                spawnParticles(u.x, u.y, '#a3e635', 14);
                spawnShockwave(u.x, u.y, u.radius + 16, '#f97316', 0.25, 2.5);
              }
            }
            state.evelynTruthBlasts.push({
              poly, nodes, cx, cy, life: 0.7, maxLife: 0.7
            });
            spawnParticles(cx, cy, '#fde047', 18);
            SFX.char('evelyn', 'truth');
            triggerShake(0.14, 5);
            addFloatText(cx, cy - 10, '真相循踪而至!', '#fef08a');
            b.evelynCombo = 0;
            b.evelynChainNodes = [];
            b.selfHaltTimer = 0;
            // 思绪重整: spawn 2 fresh candies immediately (cap 5, >= 2 cells apart)
            for (let k = 0; k < 2; k++) {
              const ownCount = state.evelynCandies.filter(c => c.ownerUid === b.uid).length;
              if (ownCount >= 5) break;
              spawnEvelynCandy(b, C, S);
            }
          }
          break;
        }

        // Periodic candy spawn every 2.8s (max 5 on field for this Evelyn)
        if (!silenced) {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.skillCd = 2.7;
            const ownCount = state.evelynCandies.filter(c => c.ownerUid === b.uid).length;
            if (ownCount < 5) spawnEvelynCandy(b, C, S);
          }
        }

        // Pickup check: Evelyn OR any allied character touching her candy triggers 怪味构想
        for (let ci = state.evelynCandies.length - 1; ci >= 0; ci--) {
          const c = state.evelynCandies[ci];
          if (c.ownerUid !== b.uid) continue;
          let picked = false;
          for (const ally of state.balls) {
            if (ally.team === b.team && ally.hp > 0 && !ally.offField && dist(ally.x, ally.y, c.x, c.y) <= ally.radius + 0.34 * C) {
              picked = true;
              break;
            }
          }
          if (picked) {
            if (c.uid === b.evelynTargetCandyUid) b.evelynTargetCandyUid = null;
            state.evelynCandies.splice(ci, 1);
            b.evelynCombo = Math.min(5, (b.evelynCombo || 0) + 1);
            b.evelynHasteTimer = 1.0;
            if (!b.evelynChainNodes) b.evelynChainNodes = [];
            b.evelynChainNodes.push({ x: c.x, y: c.y });
            const dmg = 4.5 + 1.5 * (b.evelynCombo - 1);
            const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
            const ang = Math.atan2(opp.y - b.y, opp.x - b.x);
            state.projectiles.push({
              uid: uid(), kind: 'flying', style: 'evelyn_candy', ownerUid: b.uid, team: b.team,
              x: b.x + Math.cos(ang) * (b.radius + 3), y: b.y + Math.sin(ang) * (b.radius + 3),
              vx: Math.cos(ang) * 9.0 * C, vy: Math.sin(ang) * 9.0 * C, angle: ang,
              radius: 0.22 * C, dmg, isSpell: true, color: '#a3e635', bounces: 0,
              comboStep: b.evelynCombo
            });
            SFX.char('evelyn', 'candy');
            spawnParticles(c.x, c.y, '#a3e635', 10);
            addFloatText(c.x, c.y - 10, `怪味构想 ×${b.evelynCombo}`, '#bef264');
            if (b.evelynCombo >= 5 && b.evelynUltTimer <= 0) {
              b.evelynUltTimer = 0.2;
              b.selfHaltTimer = 0.25;
              SFX.char('evelyn', 'truth');
              addFloatText(b.x, b.y - b.radius - 8, '证据链完成!', '#fde047');
              break;
            }
          }
        }
        break;
      }

      case 'jiuniangzi': {
        function drinkGain(unit, count, isStart) {
          let gained = 0;
          let capHeals = 0;
          for (let k = 0; k < count; k++) {
            if ((unit.jiuStacks || 0) >= 9) {
              capHeals += 5;
            } else {
              unit.jiuStacks = (unit.jiuStacks || 0) + 1;
              gained += 1;
            }
          }
          const totalHeal = gained * 3 + capHeals;
          if (totalHeal > 0) applyHeal(unit, totalHeal, '#fbbf24');
          if (gained > 0) {
            addFloatText(unit.x, unit.y - unit.radius - 6, `${isStart ? '停步饮酒' : '饮酒'} +${gained}酒浆`, '#fde68a');
          } else if (capHeals > 0) {
            addFloatText(unit.x, unit.y - unit.radius - 6, `${isStart ? '停步饮酒' : '饮酒'} +${capHeals}生命`, '#fde68a');
          }
        }
        // Helper to throw 1 wine jar toward a random point within 2.0 cells of a random enemy character (flight 0.2s~0.9s by distance)
        function throwWineJar(owner) {
          const enemies = getEnemyChars(owner.team);
          const target = enemies.length > 0
            ? enemies[Math.floor(Math.random() * enemies.length)]
            : getRandomArenaPoint();
          const rAng = Math.random() * Math.PI * 2;
          const rDist = Math.sqrt(Math.random()) * 2.0 * C;
          const margin = 0.35 * C;
          const tx = Math.max(margin, Math.min(S - margin, target.x + Math.cos(rAng) * rDist));
          const ty = Math.max(margin, Math.min(S - margin, target.y + Math.sin(rAng) * rDist));
          const flyDist = dist(owner.x, owner.y, tx, ty);
          const flyDur = Math.max(0.2, Math.min(0.9, 0.2 + (flyDist / S) * 0.7));
          state.wineJars.push({
            uid: uid(), ownerUid: owner.uid, team: owner.team,
            sx: owner.x, sy: owner.y, tx, ty, timer: flyDur, dur: flyDur
          });
          SFX.char('jiuniangzi', 'jar');
          spawnParticles(owner.x, owner.y, '#d97706', 6);
        }

        if (b.jiuDrinking) {
          if (silenced) {
            b.jiuDrinking = false;
            b.selfHaltTimer = 0;
            b.jiuDrinkInterval = 0.7;
          } else {
            b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.05);
            b.jiuDrinkTick -= dt;
            if (b.jiuDrinkTick <= 0) {
              drinkGain(b, 1, false);
              b.jiuDrinkInterval = (b.jiuDrinkInterval || 0.7) + 0.15;
              b.jiuDrinkTick += b.jiuDrinkInterval;
              SFX.char('jiuniangzi', 'drink');
              spawnParticles(b.x, b.y, '#fbbf24', 6);
            }
          }
          break; // While drinking, throw CD does NOT count down
        }

        if (!silenced) {
          b.jiuDrinkCd -= dt;
          if (b.jiuDrinkCd <= 0) {
            b.jiuDrinkCd = 9.0;
            b.jiuDrinking = true;
            b.jiuDrinkInterval = 0.7;
            b.jiuDrinkTick = 0.7;
            b.selfHaltTimer = 0.2;
            drinkGain(b, 2, true);
            SFX.char('jiuniangzi', 'drink');
            spawnParticles(b.x, b.y, '#fbbf24', 10);
            break;
          }
          if ((b.jiuStacks || 0) > 0) {
            b.jiuThrowCd -= dt;
            if (b.jiuThrowCd <= 0) {
              b.jiuThrowCd = 3.0;
              b.jiuStacks -= 1;
              throwWineJar(b);
            }
          }
        }
        break;
      }

      case 'dikke': {
        if (Math.hypot(b.vx, b.vy) > 1) {
          b.dikkeLastAngle = Math.atan2(b.vy, b.vx);
        }
        if (silenced) {
          if (b.dikkePhase !== 'idle') {
            b.dikkePhase = 'idle';
            b.dikkeTimer = 0;
            b.dikkeHitSet = null;
          }
          break;
        }
        if (b.dikkePhase === 'windup') {
          const oppW = getNearestEnemyChar(b.x, b.y, b.team) || getNearestEnemyUnit(b.x, b.y, b.team);
          if (oppW) {
            b.dikkeAngle = Math.atan2(oppW.y - b.y, oppW.x - b.x);
            const spdW = getEffectiveSpeedPx(b);
            b.vx = Math.cos(b.dikkeAngle) * spdW;
            b.vy = Math.sin(b.dikkeAngle) * spdW;
          }
          b.dikkeTimer -= dt;
          if (b.dikkeTimer <= 0) {
            b.dikkeHitSet = new Set();
            b.dikkeTotalDealt = 0;
            if ((b.dikkeCount || 0) >= 2) {
              b.dikkePhase = 'thrust';
              b.dikkeTimer = 0.40;
              SFX.char('dikke', 'flameThrust');
            } else {
              b.dikkePhase = 'slash';
              b.dikkeTimer = 0.20;
              SFX.char('dikke', 'flameSlash');
            }
          }
        } else if (b.dikkePhase === 'slash') {
          b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.08);
          b.dikkeTimer = Math.max(0, b.dikkeTimer - dt);
          const prog = 1 - b.dikkeTimer / 0.20; // 0 -> 1 over 0.2s
          const halfCone = 75 * Math.PI / 180;
          const startAng = b.dikkeAngle - halfCone;
          const sweepSpan = halfCone * 2 * Math.min(1, prog);
          const range = 2.5 * C;
          for (const u of getEnemyUnits(b.team)) {
            if (b.dikkeHitSet.has(u.uid)) continue;
            const d = dist(b.x, b.y, u.x, u.y);
            if (d <= range + u.radius) {
              let rel = Math.atan2(u.y - b.y, u.x - b.x) - startAng;
              while (rel < -Math.PI) rel += Math.PI * 2;
              while (rel > Math.PI) rel -= Math.PI * 2;
              if (d < 1e-3 || (rel >= -0.12 && rel <= sweepSpan + 0.12)) {
                b.dikkeHitSet.add(u.uid);
                b.dikkeTotalDealt += applyDamage(u, 14, { sourceTeam: b.team, sourceUnit: b, color: '#fb923c' });
                spawnParticles(u.x, u.y, '#ea580c', 8);
              }
            }
          }
          if (b.dikkeTimer <= 0) {
            if (b.dikkeTotalDealt > 0) {
              const healAmt = b.dikkeTotalDealt * 0.5;
              for (const ally of getAllyUnits(b.team)) {
                if (dist(b.x, b.y, ally.x, ally.y) <= range + ally.radius) {
                  applyHeal(ally, healAmt, '#fb923c', b);
                }
              }
              state.shockwaves.push({
                x: b.x, y: b.y, radius: 10, maxRadius: range,
                color: '#fb923c', life: 0.34, maxLife: 0.34
              });
            }
            b.dikkeCount = (b.dikkeCount || 0) + 1;
            b.dikkePhase = 'idle';
            b.dikkeHitSet = null;
            b.skillCd = 4.0;
          }
        } else if (b.dikkePhase === 'thrust') {
          b.selfHaltTimer = Math.max(b.selfHaltTimer, 0.08);
          b.dikkeTimer = Math.max(0, b.dikkeTimer - dt);
          const prog = 1 - b.dikkeTimer / 0.40; // 0 -> 1 over 0.4s
          // Thrust reaches full 5-cell length quickly between prog 0.18 and 0.65
          const reachFrac = prog < 0.15 ? 0 : Math.min(1, (prog - 0.15) / 0.45);
          const maxLen = 4.0 * C;
          const curLen = maxLen * reachFrac;
          const halfW = 1.0 * C; // total width 2.0 cells
          if (curLen > 4) {
            const dx = Math.cos(b.dikkeAngle);
            const dy = Math.sin(b.dikkeAngle);
            for (const u of getEnemyUnits(b.team)) {
              if (b.dikkeHitSet.has(u.uid)) continue;
              const rx = u.x - b.x;
              const ry = u.y - b.y;
              const proj = rx * dx + ry * dy;
              const perp = Math.abs(-rx * dy + ry * dx);
              if (proj >= -u.radius && proj <= curLen + u.radius && perp <= halfW + u.radius) {
                b.dikkeHitSet.add(u.uid);
                const thrustDmg = 6 + u.hp * 0.12;
                b.dikkeTotalDealt += applyDamage(u, thrustDmg, { sourceTeam: b.team, sourceUnit: b, color: '#ef4444' });
                spawnParticles(u.x, u.y, '#f97316', 12);
                SFX.char('dikke', 'flameThrust');
              }
            }
          }
          if (b.dikkeTimer <= 0) {
            if (b.dikkeTotalDealt > 0) {
              const healAmt = b.dikkeTotalDealt * 0.5;
              const healRange = 3.0 * C;
              for (const ally of getAllyUnits(b.team)) {
                if (dist(b.x, b.y, ally.x, ally.y) <= healRange + ally.radius) {
                  applyHeal(ally, healAmt, '#fb923c', b);
                }
              }
              state.shockwaves.push({
                x: b.x, y: b.y, radius: 10, maxRadius: healRange,
                color: '#fb923c', life: 0.34, maxLife: 0.34
              });
            }
            b.dikkeCount = 0;
            b.dikkePhase = 'idle';
            b.dikkeHitSet = null;
            b.skillCd = 4.0;
          }
        } else {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.dikkePhase = 'windup';
            b.dikkeTimer = 0.3;
            const opp0 = getNearestEnemyChar(b.x, b.y, b.team) || getNearestEnemyUnit(b.x, b.y, b.team);
            b.dikkeAngle = opp0 ? Math.atan2(opp0.y - b.y, opp0.x - b.x) : (b.dikkeLastAngle || 0);
          }
        }
        break;
      }

      case 'recoleta': {
        // 1. 虚构故事集 (书页) 7s center respawn timer
        if (b.recoletaPageTimer > 0) {
          b.recoletaPageTimer -= dt;
          if (b.recoletaPageTimer <= 0) {
            b.recoletaPageTimer = 0;
            state.recoletaPages = [{
              uid: uid(),
              ownerUid: b.uid,
              team: b.team,
              x: S * 0.5,
              y: S * 0.5,
              size: 0.375 * C,
              radius: 0.1875 * C,
              bobPhase: 0
            }];
            spawnShockwave(S * 0.5, S * 0.5, C * 0.85, '#bef264', 0.3, 2.0);
          }
        }

        // 2. 现实主义迷宫: channeling (spawn nib spear every 0.25s) or firing (launch every 0.1s)
        const spawnRecoletaNibSpear = () => {
          if (b.recoletaSpears.length >= 24) return;
          const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
          const ang = Math.atan2(opp.y - b.y, opp.x - b.x);
          const idx = b.recoletaSpears.length;
          const fanSpread = ((idx % 7) - 3) * 0.28;
          const ringR = b.radius + C * (0.45 + Math.floor(idx / 7) * 0.22);
          const posAng = ang + Math.PI + fanSpread;
          const sx = Math.max(C * 0.25, Math.min(S - C * 0.25, b.x + Math.cos(posAng) * ringR));
          const sy = Math.max(C * 0.25, Math.min(S - C * 0.25, b.y + Math.sin(posAng) * ringR));
          b.recoletaSpears.push({
            uid: uid(),
            angle: ang,
            x: sx,
            y: sy
          });
          SFX.char('recoleta', 'quill');
        };

        if (b.recoletaMazePhase === 'channel') {
          b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 0.06);
          if (!silenced) {
            b.recoletaSpearTick -= dt;
            if (b.recoletaSpearTick <= 0) {
              b.recoletaSpearTick += 0.25;
              spawnRecoletaNibSpear();
              if (b.recoletaSpears.length >= 24) {
                b.recoletaMazePhase = 'fire';
                b.recoletaFireTick = 0;
                b.selfHaltTimer = 0;
                addFloatText(b.x, b.y - b.radius - 8, '满矛齐射!', '#fef08a');
                SFX.char('recoleta', 'charge');
              }
            }
          }
          break;
        }

        if (b.recoletaMazePhase === 'fire') {
          b.recoletaFireTick -= dt;
          if (b.recoletaFireTick <= 0) {
            const sp = b.recoletaSpears.pop();
            if (sp) {
              const opp = getNearestEnemyChar(sp.x, sp.y, b.team) || getNearestEnemyUnit(sp.x, sp.y, b.team);
              const baseAng = opp ? Math.atan2(opp.y - sp.y, opp.x - sp.x) : sp.angle;
              const ang = baseAng + (Math.random() * 2 - 1) * (25 * Math.PI / 180); // up to ±25° spread
              state.projectiles.push({
                uid: uid(),
                kind: 'flying',
                style: 'recoleta_spear',
                ownerUid: b.uid,
                team: b.team,
                x: sp.x,
                y: sp.y,
                vx: Math.cos(ang) * 7.5 * C,
                vy: Math.sin(ang) * 7.5 * C,
                angle: ang,
                length: 1.05 * C,
                width: 0.26 * C,
                radius: C * 0.18,
                dmg: 5,
                color: '#fef08a',
                bounces: 0
              });
              SFX.char('recoleta', 'quill');
              b.recoletaFireTick += 0.08;
            }
            if (b.recoletaSpears.length === 0) {
              b.recoletaMazePhase = 'idle';
              b.skillCd = 6.0;
            }
          }
          break;
        }

        // 3. Idle cooldown -> choose 词的意象 (<= 2.5 cells, 5s CD) or 现实主义迷宫 (> 2.5 cells, 7s CD after fire)
        if (!silenced) {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
            const dOpp = dist(b.x, b.y, opp.x, opp.y);
            if (dOpp > 2.5 * C) {
              // 现实主义迷宫
              b.recoletaMazePhase = 'channel';
              b.recoletaSpears = [];
              b.recoletaSpearTick = 0.25;
              b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 0.15);
              for (let k = 0; k < 4; k++) spawnRecoletaNibSpear();
              spawnShockwave(b.x, b.y, C * 1.0, '#fef08a', 0.3, 2.0);
              addFloatText(b.x, b.y - b.radius - 8, '现实主义迷宫', '#fef08a');
            } else {
              // 词的意象 (2.5-cell dash, 6.0s CD)
              b.skillCd = 6.0;
              const ang = opp ? Math.atan2(opp.y - b.y, opp.x - b.x) : Math.atan2(b.vy || 0, b.vx || 1);
              const sx = Math.max(C * 0.42, Math.min(S - C * 0.42, b.x + Math.cos(ang) * 1.0 * C));
              const sy = Math.max(C * 0.42, Math.min(S - C * 0.42, b.y + Math.sin(ang) * 1.0 * C));
              for (const u of getEnemyUnits(b.team)) {
                const dSpawn = dist(u.x, u.y, sx, sy);
                const dSeg = distPointToSegment(u.x, u.y, b.x, b.y, sx, sy);
                if (dSpawn <= u.radius + 0.6 * C || dSeg <= u.radius + 0.45 * C) {
                  if (!(u.ccImmune || (u.ccImmuneTimer || 0) > 0)) {
                    const awayAng = Math.atan2(u.y - b.y, u.x - b.x);
                    const pushD = 1.2 * C;
                    u.x = Math.max(u.radius + 2, Math.min(S - u.radius - 2, u.x + Math.cos(awayAng) * pushD));
                    u.y = Math.max(u.radius + 2, Math.min(S - u.radius - 2, u.y + Math.sin(awayAng) * pushD));
                    resolveSkillWallCollisions(u, 'vx', 'vy', { noCooperCounter: true });
                  }
                  applyDamage(u, 7, { sourceTeam: b.team, sourceUnit: b, color: '#a3e635' });
                  spawnParticles(u.x, u.y, '#bef264', 7);
                }
              }
              state.phantomKnights.push({
                uid: uid(),
                ownerUid: b.uid,
                team: b.team,
                x: sx,
                y: sy,
                angle: ang,
                radius: C * 0.42,
                traveled: 0,
                maxDist: 2.7 * C,
                speed: 8.0 * C,
                pulledUids: new Set(),
                phase: 'dash',
                slashTimer: 0
              });
              spawnShockwave(sx, sy, C * 0.9, '#a3e635', 0.26, 2.2);
              SFX.char('recoleta', 'charge');
            }
          }
        }
        break;
      }

      case 'medpocket': {
        if (silenced) break;
        b.skillCd -= dt;
        if (b.skillCd <= 0) {
          b.skillCd = 4.0;
          let nearestChar = null, bestD = Infinity;
          for (const c of state.balls) {
            if (c.uid === b.uid || c.hp <= 0 || c.offField) continue;
            const d = dist(b.x, b.y, c.x, c.y);
            if (d < bestD) { bestD = d; nearestChar = c; }
          }
          const tgt = nearestChar || getTargetOrRandomPoint(b.x, b.y, b.team, true);
          const ang = Math.atan2(tgt.y - b.y, tgt.x - b.x);
          const spd = 7.0 * C;
          state.projectiles.push({
            uid: uid(), kind: 'special_flying', style: 'medpocket_syringe',
            ownerUid: b.uid, team: b.team,
            x: b.x + Math.cos(ang) * (b.radius + C * 0.22),
            y: b.y + Math.sin(ang) * (b.radius + C * 0.22),
            vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
            angle: ang, radius: C * 0.2, dmg: 0,
            color: '#c084fc', bounces: 1, lastHitUid: b.uid
          });
          spawnParticles(b.x, b.y, '#c084fc', 8);
          SFX.char('medpocket', 'syringe');
        }
        break;
      }

      case 'moldir': {
        const spdNow = Math.hypot(b.vx || 0, b.vy || 0);
        if (!b.moldirInitSynced && spdNow > 1) {
          const launchAng = Math.atan2(b.vy, b.vx);
          b.moldirFacing = launchAng;
          b.moldirInitSynced = true;
          if (b.moldirHelis) {
            for (const h of b.moldirHelis) {
              const pAng = launchAng + h.side * (3 * Math.PI / 4);
              h.rx = Math.cos(pAng) * (1.25 * C);
              h.ry = Math.sin(pAng) * (1.25 * C);
              h.x = b.x + h.rx;
              h.y = b.y + h.ry;
              h.aimAngle = launchAng;
            }
          }
        } else if (spdNow > 1) {
          b.moldirFacing = Math.atan2(b.vy, b.vx);
        }
        const facing = b.moldirFacing !== undefined ? b.moldirFacing : (b.team === 'player' ? 0 : Math.PI);
        if (!b.moldirHelis) {
          b.moldirHelis = [-1, 1].map(side => {
            const pAng = facing + side * (3 * Math.PI / 4);
            const rx = Math.cos(pAng) * (1.25 * C);
            const ry = Math.sin(pAng) * (1.25 * C);
            return { side, rx, ry, x: b.x + rx, y: b.y + ry, aimAngle: facing, fireCd: 0, active: false, rotorAngle: 0 };
          });
        }
        const rangePx = 2.7 * C;
        const turnRate = (75 * Math.PI / 180) * dt;
        const heliReposStep = 3.0 * C * dt;
        const enemies = getEnemyUnits(b.team);
        for (const h of b.moldirHelis) {
          const posAng = facing + h.side * (3 * Math.PI / 4);
          const targetRx = Math.cos(posAng) * (1.25 * C);
          const targetRy = Math.sin(posAng) * (1.25 * C);
          if (h.rx === undefined || h.ry === undefined) {
            h.rx = targetRx;
            h.ry = targetRy;
          } else {
            const drx = targetRx - h.rx;
            const dry = targetRy - h.ry;
            const dRel = Math.hypot(drx, dry);
            if (dRel <= heliReposStep || dRel < 1e-4) {
              h.rx = targetRx;
              h.ry = targetRy;
            } else {
              h.rx += (drx / dRel) * heliReposStep;
              h.ry += (dry / dRel) * heliReposStep;
            }
          }
          h.x = b.x + h.rx;
          h.y = b.y + h.ry;
          h.rotorAngle = (h.rotorAngle || 0) + dt * 26;
          if (h.fireCd > 0) h.fireCd = Math.max(0, h.fireCd - dt);

          let nearestAny = null, bestAnyD = Infinity;
          let inRangeTarget = null, bestRangeD = Infinity;
          for (const u of enemies) {
            const d = dist(h.x, h.y, u.x, u.y);
            if (d < bestAnyD) {
              bestAnyD = d;
              nearestAny = u;
            }
            if (d <= rangePx + u.radius && d < bestRangeD) {
              bestRangeD = d;
              inRangeTarget = u;
            }
          }
          const trackTarget = inRangeTarget || nearestAny;
          if (trackTarget && !silenced) {
            const tgtAng = Math.atan2(trackTarget.y - h.y, trackTarget.x - h.x);
            h.aimAngle = turnToward(h.aimAngle, tgtAng, turnRate);
          }
          if (inRangeTarget && !silenced) {
            if (!h.active) SFX.char('moldir', 'rotor'); h.active = true;
            if (h.fireCd <= 0) {
              h.fireCd = 0.15;
              const spread = (Math.random() * 2 - 1) * (30 * Math.PI / 180);
              const shotAng = h.aimAngle + spread;
              const bSpd = 9.0 * C;
              state.projectiles.push({
                uid: uid(),
                kind: 'flying',
                style: 'moldir_bullet',
                ownerUid: b.uid,
                team: b.team,
                x: h.x + Math.cos(h.aimAngle) * (C * 0.16),
                y: h.y + Math.sin(h.aimAngle) * (C * 0.16),
                vx: Math.cos(shotAng) * bSpd,
                vy: Math.sin(shotAng) * bSpd,
                angle: shotAng,
                radius: C * 0.11,
                dmg: 2,
                color: '#fbbf24',
                bounces: 0,
                maxDist: 2.5 * C,
                traveled: 0
              });
              SFX.char('moldir', 'minigun');
            }
          } else {
            h.active = false;
          }
        }
        break;
      }

      case 'nameless': {
        if (b.namelessReappearSafeTimer > 0) {
          b.namelessReappearSafeTimer = Math.max(0, b.namelessReappearSafeTimer - dt);
        }
        if (!b.namelessForm && (b.namelessDmgCount || 0) >= 9 && !b.offField) {
          b.namelessDmgCount -= 9;
          b.namelessForm = {
            hp: 12, maxHp: 12, drainTick: 0.5,
            spawnDelay: 1.0,
            fusing: false, fuseTimer: 0,
            angle: Math.atan2(b.vy || 0, b.vx || (b.team === 'player' ? 1 : -1))
          };
          b.vx = 0; b.vy = 0;
          spawnParticles(b.x, b.y, '#e9d5ff', 14);
          spawnShockwave(b.x, b.y, b.radius * 2.2, '#a855f7', 0.28, 2.2);
          addFloatText(b.x, b.y - b.radius - 8, '化身巨蛾!', '#e9d5ff');
          SFX.char('nameless', 'moth');
        }
        if (b.namelessForm) {
          const nf = b.namelessForm;
          if (nf.fusing) {
            b.vx = 0; b.vy = 0;
            nf.fuseTimer -= dt;
            if (nf.fuseTimer <= 0) {
              const blastR = 1.2 * C;
              for (const u of getEnemyUnits(b.team)) {
                if (dist(b.x, b.y, u.x, u.y) <= blastR + u.radius) {
                  applyDamage(u, 12, { sourceTeam: b.team, sourceUnit: b, color: '#c084fc' });
                }
              }
              spawnParticles(b.x, b.y, '#e9d5ff', 24);
              spawnParticles(b.x, b.y, '#38bdf8', 12);
              spawnShockwave(b.x, b.y, blastR, '#a855f7', 0.38, 3.2);
              if (!state.spatialRifts) state.spatialRifts = [];
              const cracks = [];
              for (let cIdx = 0; cIdx < 7; cIdx++) {
                const baseA = (cIdx / 7) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
                const segs = [];
                let cx = 0, cy = 0;
                const len = blastR * (0.72 + Math.random() * 0.38);
                for (let k = 1; k <= 4; k++) {
                  const frac = k / 4;
                  const jitter = (Math.random() - 0.5) * 0.38;
                  cx = Math.cos(baseA + jitter * (1 - frac * 0.3)) * len * frac;
                  cy = Math.sin(baseA + jitter * (1 - frac * 0.3)) * len * frac;
                  segs.push([cx, cy]);
                }
                cracks.push({ ang: baseA, segs });
              }
              state.spatialRifts.push({
                x: b.x, y: b.y, radius: blastR,
                life: 0.65, maxLife: 0.65,
                tilt: Math.random() * Math.PI,
                cracks
              });
              triggerShake(0.22);
              SFX.char('nameless', 'rift');
              const spd = b.baseSpeedCells * C;
              const ang = nf.angle || 0;
              b.vx = Math.cos(ang) * spd;
              b.vy = Math.sin(ang) * spd;
              b.namelessReappearSafeTimer = 0.25;
              b.namelessForm = null;
            }
            break;
          }
          // Drain 1 moth HP every 0.5s
          nf.drainTick -= dt;
          if (nf.drainTick <= 0) {
            nf.drainTick += 0.5;
            nf.hp -= 1;
            if (nf.hp <= 0) {
              nf.hp = 0;
              nf.fusing = true;
              nf.fuseTimer = 0.2;
              b.vx = 0; b.vy = 0;
              break;
            }
          }
          // Initial 1.0s unable to move on birth
          if ((nf.spawnDelay || 0) > 0) {
            nf.spawnDelay = Math.max(0, nf.spawnDelay - dt);
            b.vx = 0; b.vy = 0;
          } else if (!isRooted(b) && b.stunTimer <= 0 && (b.kbTime || 0) <= 0) {
            const tgt = getNearestEnemyUnit(b.x, b.y, b.team);
            if (tgt) {
              const ang = Math.atan2(tgt.y - b.y, tgt.x - b.x);
              nf.angle = ang;
              const spd = 3.5 * C;
              b.vx = Math.cos(ang) * spd;
              b.vy = Math.sin(ang) * spd;
              b.x = Math.max(b.radius, Math.min(S - b.radius, b.x + b.vx * dt));
              b.y = Math.max(b.radius, Math.min(S - b.radius, b.y + b.vy * dt));
            } else {
              b.vx = 0; b.vy = 0;
            }
          }
          // Touch enemy unit -> deal 2.0 contact dmg then 0.2s fuse -> 15.0 dmg in 1.2 cells
          const mothR = C * 0.22;
          for (const eu of getEnemyUnits(b.team)) {
            if (dist(b.x, b.y, eu.x, eu.y) <= mothR + eu.radius) {
              applyDamage(eu, 2, { sourceTeam: b.team, sourceUnit: b, color: '#e9d5ff' });
              nf.fusing = true;
              nf.fuseTimer = 0.2;
              b.vx = 0; b.vy = 0;
              break;
            }
          }
          break;
        }
        if (!silenced) {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.skillCd = 6.0;
            const baseAng = Math.atan2(b.vy || 0, b.vx || (b.team === 'player' ? 1 : -1));
            const triR = 0.75 * C;
            for (let k = 0; k < 4; k++) {
              const ang = baseAng + k * (Math.PI / 2);
              const mx = Math.max(C * 0.25, Math.min(S - C * 0.25, b.x + Math.cos(ang) * triR));
              const my = Math.max(C * 0.25, Math.min(S - C * 0.25, b.y + Math.sin(ang) * triR));
              state.summons.push({
                uid: uid(), isSummon: true, summonType: 'nameless_moth', ownerUid: b.uid, team: b.team,
                id: 'nameless_moth', name: '飞蛾', accent: '#8b5cf6',
                hp: 6, maxHp: 6, collisionDmg: 0, collisionDmgImmune: false,
                baseSpeedCells: 3.0, speedCells: 3.0,
                radius: C * 0.22,
                x: mx, y: my, vx: 0, vy: 0,
                mothSpawnDelay: 0.7, mothDrainTick: 0.5,
                mothFusing: false, mothFuseTimer: 0, mothDetonated: false,
                mothAngle: ang,
                shield: 0, tempShield: 0, collisionImmunity: 0, rootTimer: 0, selfHaltTimer: 0,
                silenceTimer: 0, stunTimer: 0, ccImmuneTimer: 0, burnTimer: 0, poisonTimer: 0,
                hitFlashTimer: 0, kbTime: 0, kbVx: 0, kbVy: 0
              });
              spawnParticles(mx, my, '#c4b5fd', 6);
            }
            addFloatText(b.x, b.y - b.radius - 6, '飞蛾召唤!', '#c4b5fd');
            SFX.char('nameless', 'moth');
          }
        }
        break;
      }

      case 'igor': {
        if (b.igorBarrageActive) {
          b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 0.1);
          // Keep facing nearest on-field enemy while holding saber
          const liveOpp = getNearestEnemyChar(b.x, b.y, b.team) || getNearestEnemyUnit(b.x, b.y, b.team);
          if (liveOpp) {
            b.igorAimAngle = Math.atan2(liveOpp.y - b.y, liveOpp.x - b.x);
          }
          b.igorBarrageTick -= dt;
          while (b.igorBarrageTick <= 0 && b.igorBarrageQueue && b.igorBarrageQueue.length > 0) {
            const volley = Math.min(2, b.igorBarrageQueue.length);
            const backAng = (b.igorAimAngle || 0) + Math.PI;
            const dx = Math.cos(backAng), dy = Math.sin(backAng);
            const txExit = dx > 1e-6 ? (S - b.x) / dx : (dx < -1e-6 ? -b.x / dx : Infinity);
            const tyExit = dy > 1e-6 ? (S - b.y) / dy : (dy < -1e-6 ? -b.y / dy : Infinity);
            const tExit = Math.max(0, Math.min(txExit, tyExit));
            const outDist = tExit + C * 1.15;
            const perpAng = backAng + Math.PI * 0.5;
            for (let v = 0; v < volley; v++) {
              const mk = b.igorBarrageQueue.shift();
              const lateral = (Math.random() - 0.5) * C * 2.4;
              const sx = b.x + dx * outDist + Math.cos(perpAng) * lateral;
              const sy = b.y + dy * outDist + Math.sin(perpAng) * lateral;
              state.igorRockets.push({
                uid: uid(),
                ownerUid: b.uid,
                team: b.team,
                sx, sy,
                tx: mk.tx,
                ty: mk.ty,
                timer: 0.7,
                maxTimer: 0.7,
                blastRadius: 1.5 * C,
                dmg: 7
              });
            }
            SFX.char('igor', 'rocket');
            b.igorBarrageTick += 0.2;
          }
          if (!b.igorBarrageQueue || b.igorBarrageQueue.length === 0) {
            b.igorBarrageActive = false;
            b.skillCd = 6.0;
          }
          break;
        }
        if (silenced) break;
        b.skillCd -= dt;
        if (b.skillCd <= 0) {
          b.igorBarrageActive = true;
          b.igorBarrageTick = 0;
          b.igorBarrageQueue = [];
          b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 0.1);
          const opp = getTargetOrRandomPoint(b.x, b.y, b.team, true);
          b.igorAimAngle = Math.atan2(opp.y - b.y, opp.x - b.x);
          // Drawing saber knocks back enemy units within 1.5 cells by 2.0 cells
          for (const u of getEnemyUnits(b.team)) {
            if (dist(b.x, b.y, u.x, u.y) <= 1.5 * C + u.radius) {
              const kbAng = Math.atan2(u.y - b.y, u.x - b.x);
              applyKnockback(u, kbAng, 2.0, b.team);
              spawnParticles(u.x, u.y, '#fed7aa', 6);
            }
          }
          const margin = C * 0.4;
          for (let k = 0; k < 30; k++) {
            const tx = margin + Math.random() * Math.max(10, S - margin * 2);
            const ty = margin + Math.random() * Math.max(10, S - margin * 2);
            b.igorBarrageQueue.push({ tx, ty });
          }
          spawnShockwave(b.x, b.y, C * 1.5, '#f97316', 0.30, 2.2);
          addFloatText(b.x, b.y - b.radius - 10, '火力覆盖 ×30', '#fb923c');
          SFX.char('igor', 'saber');
        }
        break;
      }

      case 'narcissus': {
        const spawnPoolAndRipple = (px, py) => {
          state.narcissusPools.push({
            uid: uid(),
            ownerUid: b.uid,
            team: b.team,
            x: px,
            y: py,
            radius: 1.75 * C,
            life: 5.0,
            maxLife: 5.0,
            unitTimers: {}
          });
          // Ripple only heals on-field ally characters it hits (on dive Narcissus is already offField so she is not healed; on emerge she is on-field and gets hit)
          state.narcissusRipples.push({
            uid: uid(),
            ownerUid: b.uid,
            team: b.team,
            x: px,
            y: py,
            age: 0,
            expandDur: 0.75,
            lingerDur: 0.25,
            maxRadius: 2.5 * C,
            hitUids: new Set()
          });
          spawnParticles(px, py, '#5eead4', 12);
          spawnShockwave(px, py, 1.75 * C, '#2dd4bf', 0.30, 2.2);
          SFX.char('narcissus', 'ripple');
        };

        if (b.narcissusDiving) {
          b.offField = true;
          b.invuln = true;
          b.ccImmune = true;
          b.narcissusDiveTimer -= dt;
          if (b.narcissusDiveTimer <= 0) {
            b.narcissusDiving = false;
            b.offField = false;
            b.invuln = false;
            b.ccImmune = false;
            b.x = b.narcissusEmergeX;
            b.y = b.narcissusEmergeY;
            b.skillCd = 6.0;
            spawnPoolAndRipple(b.x, b.y);
            addFloatText(b.x, b.y - b.radius - 8, '水域现身', '#5eead4');
            SFX.char('narcissus', 'dive');
          }
          break;
        }

        if (b.narcissusWindup > 0) {
          if (silenced) {
            b.narcissusWindup = 0;
            break;
          }
          b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 0.08);
          b.narcissusWindup -= dt;
          if (b.narcissusWindup <= 0) {
            b.narcissusWindup = 0;
            b.narcissusDiving = true;
            b.narcissusDiveTimer = 1.0;
            b.offField = true;
            b.invuln = true;
            b.ccImmune = true;
            spawnPoolAndRipple(b.x, b.y);
            const m = Math.max(b.radius + 10, C * 0.85);
            b.narcissusEmergeX = m + Math.random() * (S - m * 2);
            b.narcissusEmergeY = m + Math.random() * (S - m * 2);
            addFloatText(b.x, b.y - b.radius - 8, '水域潜行', '#2dd4bf');
            SFX.char('narcissus', 'dive');
          }
          break;
        }

        if (!silenced) {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.narcissusWindup = 0.5;
            b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 0.5);
            addFloatText(b.x, b.y - b.radius - 8, '潜行蓄力', '#5eead4');
          }
        }
        break;
      }

      case 'silver_eagle': {
        // Active backward recoil movement (1.5 cells opposite to firing angle)
        if (b.silverRecoilRem > 0) {
          const step = Math.min(b.silverRecoilRem, 10.0 * C * dt);
          b.x = Math.max(b.radius + 2, Math.min(S - b.radius - 2, b.x + Math.cos(b.silverRecoilAng) * step));
          b.y = Math.max(b.radius + 2, Math.min(S - b.radius - 2, b.y + Math.sin(b.silverRecoilAng) * step));
          resolveSkillWallCollisions(b, 'vx', 'vy');
          b.silverRecoilRem -= step;
          b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 0.04);
          if (Math.random() < 0.6) spawnParticles(b.x, b.y, '#6ee7b7', 1);
        }
        const hasOwnBlackHole = (state.blackHoles || []).some(bh => bh.ownerUid === b.uid);
        if (!silenced && !hasOwnBlackHole) {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.skillCd = 5.0;
            const opp = getTargetOrRandomPoint(b.x, b.y, b.team, false);
            const ang = Math.atan2(opp.y - b.y, opp.x - b.x);
            const margin = C * 0.35;
            const sx = Math.max(margin, Math.min(S - margin, b.x + Math.cos(ang) * (b.radius + 4)));
            const sy = Math.max(margin, Math.min(S - margin, b.y + Math.sin(ang) * (b.radius + 4)));
            const spd = 3.0 * C;
            state.blackHoles.push({
              uid: uid(),
              ownerUid: b.uid,
              team: b.team,
              x: sx,
              y: sy,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              traveled: 0,
              maxDist: 3.0 * C,
              coreRadius: 0.36 * C,
              stopped: false,
              life: 2.4,
              maxLife: 2.4,
              pullSpeed: 4.0 * C,
              pullDecayRate: 1.0,
              explodeRadius: 1.35 * C,
              hitDmg: 8,
              dmg: 15,
              dotTimers: {},
              spin: 0
            });
            // Recoil 1.5 cells in the opposite direction of firing
            b.silverRecoilAng = ang + Math.PI;
            b.silverRecoilRem = 1.5 * C;
            spawnParticles(sx, sy, '#10b981', 8);
            spawnShockwave(sx, sy, C * 0.65, '#34d399', 0.22, 2.0);
            SFX.char('silver_eagle', 'launch');
            addFloatText(b.x, b.y - b.radius - 8, '奇点发射', '#34d399');
          }
        }
        break;
      }

      case 'marsha': {
        if (b.marshaCharging) {
          b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 0.05);
          b.marshaChargeTimer -= dt;
          if (b.marshaChargeTimer <= 0) {
            b.marshaCharging = false;
            b.marshaChargeTimer = 0;
            b.skillCd = 8.0;
            for (let k = 0; k < 12; k++) {
              const ang = -Math.PI / 2 + k * (Math.PI / 6);
              state.projectiles.push({
                uid: uid(),
                kind: 'flying',
                style: 'marsha_wave',
                ownerUid: b.uid,
                team: b.team,
                x: b.x + Math.cos(ang) * (b.radius * 0.65),
                y: b.y + Math.sin(ang) * (b.radius * 0.65),
                vx: Math.cos(ang) * 4.0 * C,
                vy: Math.sin(ang) * 4.0 * C,
                angle: ang,
                radius: C * 0.22,
                waveWidth: 1.2 * C,
                dmg: 5,
                burnDur: 3.0,
                returning: false,
                returnTargetX: b.x,
                returnTargetY: b.y,
                returnLife: 6.0,
                pierce: true,
                hitUids: new Set(),
                healedUids: new Set([b.uid]),
                color: '#fbbf24',
                bounces: 0
              });
            }
            spawnShockwave(b.x, b.y, C * 1.4, '#fde047', 0.32, 2.6);
            spawnParticles(b.x, b.y, '#fbbf24', 14);
            SFX.char('marsha', 'bell');
          }
        } else if (!silenced) {
          b.skillCd -= dt;
          if (b.skillCd <= 0) {
            b.marshaCharging = true;
            b.marshaChargeTimer = 1.5;
            b.selfHaltTimer = Math.max(b.selfHaltTimer || 0, 1.5);
            spawnShockwave(b.x, b.y, C * 1.15, '#fcd34d', 0.35, 2.0);
            SFX.char('marsha', 'bell');
          }
        }
        break;
      }

      case 'twins': {
        // Right Twin active 540deg/s 2-revolution whirlwind spin (keeps normal physics movement, no halt)
        if (b.twinRole === 'right' && b.twinSpinTimer > 0) {
          if (silenced) {
            b.twinSpinTimer = 0;
            break;
          }
          if (b.stunTimer > 0) break;
          const spinDt = Math.min(dt, b.twinSpinTimer);
          const prevAng = b.twinSpinAngle;
          const stepAng = (540 * Math.PI / 180) * spinDt;
          b.twinSpinAngle += stepAng;
          b.twinSpinTimer = Math.max(0, b.twinSpinTimer - dt);

          // Tick per-enemy 0.15s hit cooldowns
          if (!b.twinSpinHitCds) b.twinSpinHitCds = {};
          for (const k of Object.keys(b.twinSpinHitCds)) {
            b.twinSpinHitCds[k] -= dt;
            if (b.twinSpinHitCds[k] <= 0) delete b.twinSpinHitCds[k];
          }

          // Check enemies within 2.0 cells along swept spin arc (exact 2 revolutions, no phantom 3rd wrap hit)
          const spinRange = 2.0 * C;
          for (const u of getEnemyUnits(b.team)) {
            if ((b.twinSpinHitCds[u.uid] || 0) > 0) continue;
            const d = dist(b.x, b.y, u.x, u.y);
            if (d <= spinRange + u.radius) {
              const uAng = Math.atan2(u.y - b.y, u.x - b.x);
              let rel = uAng - prevAng;
              while (rel < -Math.PI) rel += Math.PI * 2;
              while (rel > Math.PI) rel -= Math.PI * 2;
              if (d < 1e-3 || (rel >= 0 && rel < stepAng)) {
                b.twinSpinHitCds[u.uid] = 0.15;
                applyDamage(u, 9, { sourceTeam: b.team, sourceUnit: b, color: '#f59e0b' });
                applyKnockback(u, uAng, 2.0, b.team);
                SFX.char('twins', 'solo');
                spawnParticles(u.x, u.y, '#fbbf24', 8);
              }
            }
          }
        }
        break;
      }
    }
  }

  // Twin Pair Coordinator (4.0s closer-twin solo skill + 15.0s duo convergence & orbital laser)
  for (const pairId of Object.keys(state.twinPairs || {})) {
    const pair = state.twinPairs[pairId];
    const left = state.balls.find(x => x.uid === pair.leftUid && x.hp > 0);
    const right = state.balls.find(x => x.uid === pair.rightUid && x.hp > 0);
    if (!left && !right) continue;

    // 1) Active Duo Convergence / Vanish State Machine
    if (pair.duoPhase === 'converge') {
      const anchor = state.balls.find(x => x.uid === pair.duoAnchorUid && x.hp > 0);
      const mover = state.balls.find(x => x.uid === pair.duoMoverUid && x.hp > 0);
      pair.duoTimeout -= dt;
      if (!anchor || !mover || pair.duoTimeout <= 0) {
        pair.duoPhase = 'none';
        pair.duoCd = 15.0;
      } else {
        anchor.selfHaltTimer = Math.max(anchor.selfHaltTimer, 0.08);
        mover.selfHaltTimer = Math.max(mover.selfHaltTimer, 0.08);
        const dPair = dist(mover.x, mover.y, anchor.x, anchor.y);
        const step = 6.0 * C * dt;
        if (dPair <= anchor.radius + mover.radius + 6 || dPair <= step) {
          const midX = (anchor.x + mover.x) * 0.5;
          const midY = (anchor.y + mover.y) * 0.5;
          const opp = getTargetOrRandomPoint(midX, midY, pair.team, true);
          const tx = opp.x;
          const ty = opp.y;
          anchor.offField = true;
          mover.offField = true;
          anchor.twinSpinTimer = 0;
          mover.twinSpinTimer = 0;
          pair.duoReappearX = midX;
          pair.duoReappearY = midY;
          pair.duoPhase = 'vanished';
          pair.duoTimer = 0.5;
          state.twinOrbitalZones.push({
            uid: uid(), pairId: pair.pairId, team: pair.team,
            ownerUid: anchor.uid,
            x: tx, y: ty,
            radius: 1.5 * C,
            phase: 'telegraph',
            timer: 0.5,
            tickTimer: 0.1,
            vfxTick: 0,
            beamFlash: 0
          });
          SFX.char('twins', 'duo');
          spawnParticles(midX, midY, '#f59e0b', 16);
          addFloatText(midX, midY - 12, '双生合舞!', '#fde047');
        } else {
          const cAng = Math.atan2(anchor.y - mover.y, anchor.x - mover.x);
          mover.x = Math.max(mover.radius, Math.min(S - mover.radius, mover.x + Math.cos(cAng) * step));
          mover.y = Math.max(mover.radius, Math.min(S - mover.radius, mover.y + Math.sin(cAng) * step));
        }
      }
      continue;
    } else if (pair.duoPhase === 'vanished') {
      const activeZone = (state.twinOrbitalZones || []).find(z => z.pairId === pair.pairId);
      if (!activeZone) {
        const rx = Math.max(C * 0.6, Math.min(S - C * 0.6, pair.duoReappearX));
        const ry = Math.max(C * 1.1, Math.min(S - C * 1.1, pair.duoReappearY));
        if (left) {
          left.offField = false;
          left.x = rx;
          left.y = Math.max(left.radius + 2, ry - left.radius - 1);
          const aL = Math.random() * Math.PI * 2;
          left.vx = Math.cos(aL) * left.baseSpeedCells * C;
          left.vy = Math.sin(aL) * left.baseSpeedCells * C;
        }
        if (right) {
          right.offField = false;
          right.x = rx;
          right.y = Math.min(S - right.radius - 2, ry + right.radius + 1);
          const aR = Math.random() * Math.PI * 2;
          right.vx = Math.cos(aR) * right.baseSpeedCells * C;
          right.vy = Math.sin(aR) * right.baseSpeedCells * C;
        }
        spawnParticles(rx, ry, '#fde047', 14);
        pair.duoPhase = 'none';
        pair.duoCd = 15.0;
      }
      continue;
    }

    // 2) Tick 15.0s Duo CD (requires BOTH twins alive; do not converge while solo skill is active)
    const soloSkillActive = (right && right.twinSpinTimer > 0) || (state.twinLasers || []).some(l => l.team === pair.team && !l.done);
    if (left && right) {
      pair.duoCd -= dt;
      if (pair.duoCd <= 0 && !soloSkillActive && !isSilenced(left) && !isSilenced(right)) {
        const oppL = getNearestEnemyChar(left.x, left.y, pair.team) || getNearestEnemyUnit(left.x, left.y, pair.team);
        const oppR = getNearestEnemyChar(right.x, right.y, pair.team) || getNearestEnemyUnit(right.x, right.y, pair.team);
        const dL = oppL ? dist(left.x, left.y, oppL.x, oppL.y) : Infinity;
        const dR = oppR ? dist(right.x, right.y, oppR.x, oppR.y) : Infinity;
        const anchor = dL <= dR ? left : right;
        const mover = anchor === left ? right : left;
        anchor.twinSpinTimer = 0;
        mover.twinSpinTimer = 0;
        pair.duoPhase = 'converge';
        pair.duoAnchorUid = anchor.uid;
        pair.duoMoverUid = mover.uid;
        pair.duoTimeout = 5.0;
        addFloatText(anchor.x, anchor.y - anchor.radius - 8, '汇合!', '#fde047');
        continue;
      }
    }

    // 3) Tick 4.0s Closer-Twin Solo Skill CD (do not overlap an active solo skill)
    pair.soloCd -= dt;
    if (pair.soloCd <= 0 && !soloSkillActive) {
      const candL = (left && !isSilenced(left)) ? left : null;
      const candR = (right && !isSilenced(right)) ? right : null;
      if (!candL && !candR) {
        pair.soloCd = 0.25;
        continue;
      }
      let caster = null;
      if (candL && candR) {
        const oppL = getNearestEnemyChar(candL.x, candL.y, pair.team) || getNearestEnemyUnit(candL.x, candL.y, pair.team);
        const oppR = getNearestEnemyChar(candR.x, candR.y, pair.team) || getNearestEnemyUnit(candR.x, candR.y, pair.team);
        const dL = oppL ? dist(candL.x, candL.y, oppL.x, oppL.y) : Infinity;
        const dR = oppR ? dist(candR.x, candR.y, oppR.x, oppR.y) : Infinity;
        caster = dL <= dR ? candL : candR;
      } else {
        caster = candL || candR;
      }
      pair.soloCd = 4.0;

      const oppC = getTargetOrRandomPoint(caster.x, caster.y, pair.team, true);
      const aimAng = Math.atan2(oppC.y - caster.y, oppC.x - caster.x);

      if (caster.twinRole === 'left') {
        // Left Twin: fire 3 accelerating extending lasers without halting
        for (const degOff of [-30, 0, 30]) {
          state.twinLasers.push({
            uid: uid(), ownerUid: caster.uid, team: pair.team,
            x: caster.x, y: caster.y, angle: aimAng + degOff * Math.PI / 180,
            len: 0,
            speedCells: 2.0,
            accelPerSec: 10.0,
            hitSet: new Set(),
            done: false,
            fadeTimer: 0.24
          });
        }
        SFX.char('twins', 'solo');
      } else {
        // Right Twin: halt & spin 2 revolutions at 540deg/s (4/3 s), 9 dmg/0.15s in 2 cells + 2-cell knockback, moving 2 cells/s toward nearest enemy
        caster.twinSpinTimer = 720 / 540;
        caster.twinSpinAngle = aimAng - 0.01;
        caster.twinSpinHitCds = {};
        SFX.char('twins', 'solo');
      }
    }
  }

  // ---- Recoleta Page Saved-CD Restore Hook ----
  for (const b of state.balls) {
    if (!b.recoletaSavedCds || b.hp <= 0) continue;
    const saved = b.recoletaSavedCds;
    for (const key of Object.keys(saved)) {
      if (key === 'twinsSoloCd') {
        const pair = state.twinPairs && state.twinPairs[b.twinPairId];
        if (pair && pair.soloCd > 0) {
          pair.soloCd = saved[key];
          delete saved[key];
        }
      } else if (typeof b[key] === 'number' && b[key] > 0) {
        b[key] = saved[key];
        delete saved[key];
      }
    }
    if (Object.keys(saved).length === 0) {
      b.recoletaSavedCds = null;
    }
  }
}

function fireLorenzOrb(b) {
  const C = state.cellSize;
  const opp = getTargetOrRandomPoint(b.x, b.y, b.team, false);
  const ang = Math.atan2(opp.y - b.y, opp.x - b.x);
  state.projectiles.push({
    uid: uid(), kind: 'flying', style: 'lorenz_orb', ownerUid: b.uid, team: b.team,
    x: b.x, y: b.y, vx: Math.cos(ang) * 7.0 * C, vy: Math.sin(ang) * 7.0 * C,
    radius: C * 0.16, dmg: 6, color: '#c4b5fd', bounces: 0, splitWalls: new Set(), isClone: false
  });
}

function fireAislingBolt(b, ang) {
  const C = state.cellSize;
  state.projectiles.push({
    uid: uid(), kind: 'flying', style: 'aisling_bolt', ownerUid: b.uid, team: b.team,
    x: b.x, y: b.y, vx: Math.cos(ang) * 8.0 * C, vy: Math.sin(ang) * 8.0 * C,
    angle: ang, radius: C * 0.16, dmg: 7, isSpell: true, homingRate: 45 * Math.PI / 180,
    color: '#38bdf8', bounces: 0
  });
}

// ---- Summons & Clones ----
function updateSummons(dt) {
  const C = state.cellSize;
  for (const s of state.summons) {
    if (s.summonType === 'nameless_moth') {
      if (s.mothDetonated) continue;
      const S = state.arenaSize;
      // Trigger 0.2s self-destruct fuse if HP depleted from any source
      if (!s.mothFusing && s.hp <= 0) {
        s.hp = 0;
        s.mothFusing = true;
        s.mothFuseTimer = 0.2;
        s.invuln = true;
        s.vx = 0; s.vy = 0;
      }
      if (s.mothFusing) {
        s.vx = 0; s.vy = 0;
        s.mothFuseTimer -= dt;
        if (s.mothFuseTimer <= 0) {
          const owner = state.balls.find(b => b.uid === s.ownerUid);
          const blastR = 0.6 * C;
          for (const u of getEnemyUnits(s.team)) {
            if (dist(s.x, s.y, u.x, u.y) <= blastR + u.radius) {
              const dealt = applyDamage(u, 6, { sourceTeam: s.team, sourceUnit: owner || s, color: '#a78bfa' });
              if (dealt > 0 && !u.isSummon && !u.isClone && state.balls.includes(u) && owner && owner.id === 'nameless' && owner.hp > 0) {
                owner.namelessDmgCount = (owner.namelessDmgCount || 0) + 1;
              }
            }
          }
          spawnParticles(s.x, s.y, '#c4b5fd', 12);
          spawnShockwave(s.x, s.y, blastR, '#8b5cf6', 0.26, 2.2);
          SFX.char('nameless', 'rift');
          s.mothDetonated = true;
          s.mothFusing = false;
          s.hp = 0;
        }
        continue;
      }
      // Initial 0.7s unable to act
      if ((s.mothSpawnDelay || 0) > 0) {
        s.mothSpawnDelay = Math.max(0, s.mothSpawnDelay - dt);
        s.vx = 0; s.vy = 0;
        continue;
      }
      // Lose 1 HP every 0.5s
      s.mothDrainTick = (s.mothDrainTick !== undefined ? s.mothDrainTick : 0.5) - dt;
      if (s.mothDrainTick <= 0) {
        s.mothDrainTick += 0.5;
        s.hp -= 1;
        if (s.hp <= 0) {
          s.hp = 0;
          s.mothFusing = true;
          s.mothFuseTimer = 0.2;
          s.invuln = true;
          s.vx = 0; s.vy = 0;
          continue;
        }
      }
      // Move toward nearest enemy unit at 2.5 cells/s
      if (!isRooted(s) && s.stunTimer <= 0 && (s.kbTime || 0) <= 0) {
        const tgt = getNearestEnemyUnit(s.x, s.y, s.team);
        if (tgt) {
          const ang = Math.atan2(tgt.y - s.y, tgt.x - s.x);
          s.mothAngle = ang;
          const spd = 3.0 * C;
          s.vx = Math.cos(ang) * spd;
          s.vy = Math.sin(ang) * spd;
          s.x = Math.max(s.radius, Math.min(S - s.radius, s.x + s.vx * dt));
          s.y = Math.max(s.radius, Math.min(S - s.radius, s.y + s.vy * dt));
        } else {
          s.vx = 0; s.vy = 0;
        }
      }
      // Touch any enemy unit -> deal 2.0 contact dmg first, then 0.2s self-destruct fuse
      for (const eu of getEnemyUnits(s.team)) {
        if (dist(s.x, s.y, eu.x, eu.y) <= s.radius + eu.radius) {
          const owner = state.balls.find(b => b.uid === s.ownerUid);
          const dealt = applyDamage(eu, 2, { sourceTeam: s.team, sourceUnit: owner || s, color: '#c4b5fd' });
          if (dealt > 0 && !eu.isSummon && !eu.isClone && state.balls.includes(eu) && owner && owner.id === 'nameless' && owner.hp > 0) {
            owner.namelessDmgCount = (owner.namelessDmgCount || 0) + 1;
          }
          s.mothFusing = true;
          s.mothFuseTimer = 0.2;
          s.invuln = true;
          s.vx = 0; s.vy = 0;
          break;
        }
      }
      continue;
    }
    if (s.hp <= 0) continue;
    if (s.summonType === 'kakania_clone') {
      const owner = state.balls.find(b => b.uid === s.ownerUid);
      if (!owner || owner.hp <= 0) { s.hp = 0; continue; }
    }
    if (s.summonType === 'shadow_bat') {
      const S = state.arenaSize;
      // Spawn grace: 0.8s without moving, attacking, or losing stamina
      if ((s.batSpawnDelay || 0) > 0) {
        s.batSpawnDelay = Math.max(0, s.batSpawnDelay - dt);
        s.vx = 0;
        s.vy = 0;
        continue;
      }
      // Lose 1 HP every 0.5s
      s.batDrainTick = (s.batDrainTick !== undefined ? s.batDrainTick : 0.5) - dt;
      if (s.batDrainTick <= 0) {
        s.batDrainTick += 0.5;
        s.hp -= 1;
        if (s.hp <= 0) {
          s.hp = 0;
          spawnParticles(s.x, s.y, '#9f1239', 6);
          continue;
        }
      }
      if (!isRooted(s) && s.stunTimer <= 0 && (s.kbTime || 0) <= 0) {
        if (s.batPhase === 'hunt') {
          const tgt = getNearestEnemyUnit(s.x, s.y, s.team);
          if (tgt) {
            const ang = Math.atan2(tgt.y - s.y, tgt.x - s.x);
            s.batAngle = ang;
            const spd = 2.0 * C;
            s.vx = Math.cos(ang) * spd;
            s.vy = Math.sin(ang) * spd;
            s.x = Math.max(s.radius, Math.min(S - s.radius, s.x + s.vx * dt));
            s.y = Math.max(s.radius, Math.min(S - s.radius, s.y + s.vy * dt));
            if (dist(s.x, s.y, tgt.x, tgt.y) <= s.radius + tgt.radius + 2) {
              const owner = state.balls.find(b => b.uid === s.ownerUid);
              const drained = applyDamage(tgt, 9, { sourceTeam: s.team, sourceUnit: owner, color: '#9f1239' });
              if (drained > 0) {
                s.hp += drained;
                s.maxHp = Math.max(s.maxHp, s.hp);
              }
              s.batPhase = 'return';
              s.baseSpeedCells = 4.0;
              s.speedCells = 4.0;
              spawnParticles(tgt.x, tgt.y, '#e11d48', 10);
              addFloatText(s.x, s.y - s.radius - 6, `吸取 +${Math.round(drained)}`, '#fb7185');
              SFX.char('rubuska', 'bats');
            }
          }
        } else {
          // Return to nearest on-field ally character at 4.0 cells/s
          let nearAlly = null, bestD = Infinity;
          for (const a of state.balls) {
            if (a.team === s.team && a.hp > 0 && !a.offField) {
              const d = dist(s.x, s.y, a.x, a.y);
              if (d < bestD) { bestD = d; nearAlly = a; }
            }
          }
          if (nearAlly) {
            const ang = Math.atan2(nearAlly.y - s.y, nearAlly.x - s.x);
            s.batAngle = ang;
            const spd = 4.0 * C;
            s.vx = Math.cos(ang) * spd;
            s.vy = Math.sin(ang) * spd;
            s.x = Math.max(s.radius, Math.min(S - s.radius, s.x + s.vx * dt));
            s.y = Math.max(s.radius, Math.min(S - s.radius, s.y + s.vy * dt));
            if (dist(s.x, s.y, nearAlly.x, nearAlly.y) <= s.radius + nearAlly.radius + 2) {
              const healAmt = Math.max(0, s.hp);
              if (healAmt > 0) {
                applyHeal(nearAlly, healAmt, '#4ade80', s);
                addFloatText(nearAlly.x, nearAlly.y - nearAlly.radius - 6, `蝠血 +${Math.round(healAmt)}`, '#4ade80');
                SFX.heal();
              }
              spawnParticles(nearAlly.x, nearAlly.y, '#fb7185', 10);
              s.hp = 0;
              continue;
            }
          }
        }
      }
      continue;
    }
    if (s.summonType === 'paper_lantern') {
      s.healTick -= dt;
      if (s.healTick <= 0) {
        s.healTick += 1.2;
        triggerPaperLanternHeal(s, C);
      }
    }
    if (s.summonType === 'paper_giant') {
      // Natural stamina decay: lose 1 HP every 0.8s
      s.paperDecayTick = (s.paperDecayTick !== undefined ? s.paperDecayTick : 0.8) - dt;
      if (s.paperDecayTick <= 0) {
        s.paperDecayTick += 0.8;
        applyDamage(s, 1, { isSelfDrain: true, isDot: true });
        if (s.hp <= 0) continue;
      }
      if (s.paperSlashFx) {
        s.paperSlashFx.life -= dt;
        if (s.paperSlashFx.life <= 0) s.paperSlashFx = null;
      }
      if (s.paperSlashCd > 0) {
        s.paperSlashCd -= dt;
      } else if (!isSilenced(s) && s.stunTimer <= 0) {
        let nearest = null, bestD = Infinity;
        for (const u of getEnemyUnits(s.team)) {
          const d = dist(s.x, s.y, u.x, u.y);
          if (d <= 1.4 * C + u.radius && d < bestD) { bestD = d; nearest = u; }
        }
        if (nearest) {
          const owner = state.balls.find(b => b.uid === s.ownerUid);
          const ang = Math.atan2(nearest.y - s.y, nearest.x - s.x);
          applyDamage(nearest, 10, { sourceTeam: s.team, sourceUnit: owner || s, isSpell: true, color: '#ef4444' });
          applyKnockback(nearest, ang, 1.5, s.team);
          spawnParticles(nearest.x, nearest.y, '#fca5a5', 14);
          spawnShockwave(nearest.x, nearest.y, nearest.radius + 16, '#dc2626', 0.25, 2.5);
          SFX.char('lusijian', 'giant');
          s.paperSlashFx = { ang, life: 0.28, maxLife: 0.28 };
          s.selfHaltTimer = 1.8;
          s.paperSlashCd = 1.8;
        }
      }
    }
    if (s.summonType === 'glyndwr') {
      // Self heal 1 HP / 0.75s
      s.selfHealTick -= dt;
      if (s.selfHealTick <= 0) { s.selfHealTick += 0.75; applyHeal(s, 1, '#2dd4bf'); }
      // Aura (radius 1.5 cells): allies excluding Glyndwr get +1 HP/0.75s, +4 colDmg, +0.25 speed (3.0s linger)
      s.auraHealTick -= dt;
      const doHeal = s.auraHealTick <= 0;
      if (doHeal) s.auraHealTick += 0.75;
      for (const ally of getAllyUnits(s.team, s.uid)) {
        if (dist(s.x, s.y, ally.x, ally.y) <= 1.5 * C + ally.radius) {
          ally.glyndwrBuffTimer = 3.0;
        }
        if (doHeal && ally.glyndwrBuffTimer > 0) {
          applyHeal(ally, 1, '#5eead4', s);
        }
      }
      // Charge logic: tracks nearest enemy during 0.35s windup, then locks that exact position when dash begins (no mid-dash homing)
      if (s.charging) {
        if (s.chargeWindup > 0) {
          const liveOpp = getNearestEnemyUnit(s.x, s.y, s.team);
          if (liveOpp) {
            s.chargeTargetX = liveOpp.x;
            s.chargeTargetY = liveOpp.y;
          }
          s.chargeWindup -= dt;
        } else {
          s.invuln = true;
          const ang = Math.atan2(s.chargeTargetY - s.y, s.chargeTargetX - s.x);
          const step = 7.0 * C * dt;
          const rem = dist(s.x, s.y, s.chargeTargetX, s.chargeTargetY);
          if (rem <= step) {
            s.x = s.chargeTargetX; s.y = s.chargeTargetY;
            s.charging = false; s.invuln = false;
            const owner = state.balls.find(b => b.uid === s.ownerUid);
            for (const u of getEnemyUnits(s.team)) {
              if (dist(s.x, s.y, u.x, u.y) <= 1.5 * C + u.radius) {
                applyDamage(u, 12, { sourceTeam: s.team, sourceUnit: owner, color: '#2dd4bf' });
              }
            }
            spawnParticles(s.x, s.y, '#2dd4bf', 16);
            spawnShockwave(s.x, s.y, 1.5 * C, '#2dd4bf', 0.34, 2.6);
            SFX.char('rhiannon', 'charge');
          } else {
            s.x += Math.cos(ang) * step; s.y += Math.sin(ang) * step;
            const owner = state.balls.find(b => b.uid === s.ownerUid);
            for (const u of getEnemyUnits(s.team)) {
              if (!s.chargeHitUids.has(u.uid) && dist(s.x, s.y, u.x, u.y) <= s.radius + u.radius) {
                s.chargeHitUids.add(u.uid);
                applyDamage(u, 8, { sourceTeam: s.team, sourceUnit: owner, color: '#2dd4bf' });
                applyKnockback(u, ang, 2.0, s.team);
              }
            }
          }
        }
      }
    }
  }
}

function updateClones(dt) {
  const S = state.arenaSize;
  for (let i = state.clones.length - 1; i >= 0; i--) {
    const c = state.clones[i];
    const owner = state.balls.find(b => b.uid === c.ownerUid);
    if (!owner || owner.hp <= 0) { state.clones.splice(i, 1); continue; }
    if (c.collisionImmunity > 0) c.collisionImmunity -= dt;
    c.x += c.vx * dt; c.y += c.vy * dt;
    if (c.x - c.radius < 0) { c.x = c.radius; c.vx = Math.abs(c.vx); }
    else if (c.x + c.radius > S) { c.x = S - c.radius; c.vx = -Math.abs(c.vx); }
    if (c.y - c.radius < 0) { c.y = c.radius; c.vy = Math.abs(c.vy); }
    else if (c.y + c.radius > S) { c.y = S - c.radius; c.vy = -Math.abs(c.vy); }

    for (const u of getEnemyUnits(c.team)) {
      if (u.id === 'corvus' && u.corvusTargetUid) continue;
      if (c.collisionImmunity <= 0 && dist(c.x, c.y, u.x, u.y) <= c.radius + u.radius) {
        c.collisionImmunity = 0.5;
        applyDamage(u, c.collisionDmg, { sourceTeam: c.team, sourceUnit: owner, isCollision: true, color: '#14b8a6' });
        applyDamage(owner, 1, { isSelfDrain: true, isDot: true });
        const ang = Math.atan2(c.y - u.y, c.x - u.x);
        const spd = Math.hypot(c.vx, c.vy);
        c.vx = Math.cos(ang) * spd; c.vy = Math.sin(ang) * spd;
      }
    }
  }
}

function ricochetMedpocketSyringe(p, excludeUid) {
  const C = state.cellSize;
  p.bounces -= 1;
  p.lastHitUid = excludeUid || null;
  let nearestChar = null, bestD = Infinity;
  for (const c of state.balls) {
    if (c.hp <= 0 || c.offField || (excludeUid && c.uid === excludeUid)) continue;
    const d = dist(p.x, p.y, c.x, c.y);
    if (d < bestD) { bestD = d; nearestChar = c; }
  }
  if (!nearestChar) {
    for (const c of state.balls) {
      if (c.hp <= 0 || c.offField) continue;
      const d = dist(p.x, p.y, c.x, c.y);
      if (d < bestD) { bestD = d; nearestChar = c; }
    }
  }
  const spd = 7.0 * C;
  if (nearestChar) {
    const ang = Math.atan2(nearestChar.y - p.y, nearestChar.x - p.x);
    p.vx = Math.cos(ang) * spd;
    p.vy = Math.sin(ang) * spd;
    p.angle = ang;
  } else {
    const ang = Math.atan2(p.vy, p.vx);
    p.vx = Math.cos(ang) * spd;
    p.vy = Math.sin(ang) * spd;
    p.angle = ang;
  }
  spawnParticles(p.x, p.y, '#e9d5ff', 8);
}

// ---- Projectiles & Blocking Rules ----
function burstSothebyPotion(p) {
  const C = state.cellSize;
  const owner = state.balls.find(b => b.uid === p.ownerUid);
  const rad = 1.1 * C;
  for (const u of getEnemyUnits(p.team)) {
    if (dist(p.x, p.y, u.x, u.y) <= rad + u.radius) {
      applyDamage(u, 7 + (p._sonettoDmgBonus || 0), { sourceTeam: p.team, sourceUnit: owner, color: '#34d399' });
    }
  }
  for (const a of getAllyUnits(p.team)) {
    if (dist(p.x, p.y, a.x, a.y) <= rad + a.radius) {
      applyHeal(a, 7, '#34d399', owner);
    }
  }
  state.zones.push({
    uid: uid(), type: 'sotheby_pool', ownerUid: p.ownerUid, team: p.team,
    x: p.x, y: p.y, radius: rad, life: 5.0, maxLife: 5.0, color: '#34d399'
  });
  spawnParticles(p.x, p.y, '#34d399', 16);
  spawnShockwave(p.x, p.y, rad * 1.05, '#34d399', 0.32, 2.4);
  SFX.char('sotheby', 'shatter');
}

function checkProjectileBlocked(p) {
  if (p.kind === 'special') return false; // 特殊弹幕: cannot be blocked by non-walls
  const C = state.cellSize;

  // 1. Mercuria orbiting stars
  for (const b of state.balls) {
    if (b.id !== 'mercuria' || b.hp <= 0 || b.team === p.team) continue;
    const orbR = 1.5 * C;
    for (let i = b.mercuriaStars.length - 1; i >= 0; i--) {
      const sx = b.x + Math.cos(b.mercuriaStars[i].angle) * orbR;
      const sy = b.y + Math.sin(b.mercuriaStars[i].angle) * orbR;
      if (dist(p.x, p.y, sx, sy) <= p.radius + C * 0.22) {
        spawnParticles(sx, sy, '#c4b5fd', 6);
        SFX.char('mercuria', 'shatter');
        return true;
      }
    }
  }
  // 2. Kakania mirror clone summons (each block costs Kakania 1 HP)
  for (const cl of state.summons) {
    if (cl.summonType !== 'kakania_clone' || cl.hp <= 0 || cl.team === p.team) continue;
    if (dist(p.x, p.y, cl.x, cl.y) <= cl.radius + p.radius) {
      const owner = state.balls.find(b => b.uid === cl.ownerUid);
      if (owner && owner.hp > 0) applyDamage(owner, 1, { isSelfDrain: true, isDot: true });
      cl.hitFlashTimer = 0.12;
      SFX.char('kakania', 'mirror');
      return true;
    }
  }
  // 3. Hissabeth snakes (active -> curl dormant 2.5s; dormant -> vanish)
  for (let i = state.snakes.length - 1; i >= 0; i--) {
    const sn = state.snakes[i];
    if (sn.team === p.team) continue;
    const hitR = sn.dormant ? C * 0.35 : C * 0.32;
    if (dist(p.x, p.y, sn.x, sn.y) <= hitR + p.radius) {
      if (sn.dormant) state.snakes.splice(i, 1);
      else { sn.dormant = true; sn.dormantTimer = 2.5; }
      SFX.char('hissabeth', 'coil');
      return true;
    }
  }
  // 4. Cooper linear shield (absorbs enemy flying projectiles within 0.3 cell)
  for (const cb of state.balls) {
    if (cb.id !== 'cooper' || cb.hp <= 0 || cb.cooperShieldHp <= 0 || cb.team === p.team) continue;
    const ep = getCooperShieldEndpoints(cb);
    if (distPointToSegment(p.x, p.y, ep.x1, ep.y1, ep.x2, ep.y2) <= 0.3 * C + p.radius) {
      damageCooperShield(cb, p.dmg || 6);
      SFX.char('cooper', 'block');
      return true;
    }
  }
  return false;
}

function triggerEnigmaChainLightning(eb) {
  const C = state.cellSize;
  const range = 2.5 * C;
  let hitCount = 0;
  for (const u of getEnemyUnits(eb.team)) {
    if (dist(eb.x, eb.y, u.x, u.y) <= range + u.radius) {
      applyDamage(u, 7.0, { sourceTeam: eb.team, sourceUnit: eb, color: '#38bdf8' });
      if (!state.enigmaBolts) state.enigmaBolts = [];
      state.enigmaBolts.push({
        x1: eb.x, y1: eb.y, x2: u.x, y2: u.y,
        life: 0.36, maxLife: 0.36, seed: Math.random() * 100
      });
      spawnParticles(u.x, u.y, '#7dd3fc', 8);
      hitCount++;
    }
  }
  eb.enigmaBarrierHp = Math.min(30.0, (eb.enigmaBarrierHp || 0) + 5.0);
  spawnShockwave(eb.x, eb.y, range, '#38bdf8', 0.28, 2.0);
  addFloatText(eb.x, eb.y - eb.radius - 10, hitCount > 0 ? '⚡循环链 +5盾' : '循环链 +5盾', '#7dd3fc');
  SFX.char('enigma', 'chain');
}

function damageEnigmaBarrier(eb, rawAmt, fxX, fxY) {
  if (!eb || eb.hp <= 0 || rawAmt <= 0 || (eb.enigmaBarrierHp || 0) <= 0) return 0;
  const absorbed = Math.min(eb.enigmaBarrierHp, rawAmt);
  eb.enigmaBarrierHp = Math.max(0, eb.enigmaBarrierHp - absorbed);
  spawnParticles(fxX !== undefined ? fxX : eb.x, fxY !== undefined ? fxY : eb.y, '#38bdf8', 5);
  SFX.char('enigma', 'barrier');
  if (absorbed > 0) {
    eb.enigmaDmgAccum = (eb.enigmaDmgAccum || 0) + absorbed;
    while (eb.enigmaDmgAccum >= 5) {
      eb.enigmaDmgAccum -= 5;
      eb.enigmaChainStacks = (eb.enigmaChainStacks || 0) + 1;
      if (eb.enigmaChainStacks >= 5) {
        eb.enigmaChainStacks -= 5;
        triggerEnigmaChainLightning(eb);
      }
    }
  }
  if (eb.enigmaBarrierHp <= 0) {
    addFloatText(eb.x, eb.y - eb.radius - 8, '壁障破碎!', '#38bdf8');
    spawnShockwave(eb.x, eb.y, eb.radius + 16, '#38bdf8', 0.28, 2.2);
  }
  return absorbed;
}

function spawnBerylMiniGems(p) {
  const C = state.cellSize;
  const spd = Math.hypot(p.vx, p.vy) || (7.0 * C);
  let count = 1;
  const pc = p.purpleCount || 0;
  for (let k = 0; k < pc; k++) {
    if (Math.random() < 0.25) count += 1;
  }
  for (let k = 0; k < count; k++) {
    const a = Math.random() * Math.PI * 2;
    state.projectiles.push({
      uid: uid(),
      kind: 'flying',
      style: 'beryl_mini',
      ownerUid: p.ownerUid,
      team: p.team,
      x: p.x,
      y: p.y,
      vx: Math.cos(a) * spd,
      vy: Math.sin(a) * spd,
      angle: a,
      radius: p.radius / 3,
      dmg: (p.dmg || 7.0) * 0.5,
      color: '#c084fc',
      pierce: false,
      bounces: 0,
      homingRate: p.homingRate || 0,
      maxDist: 1.5 * C,
      traveled: 0
    });
  }
}

function updateProjectiles(dt) {
  const C = state.cellSize;
  const S = state.arenaSize;

  function stopOrRemoveFish(p, idx) {
    if (p.fishStage === 1) {
      p.x = Math.max(p.radius + 2, Math.min(S - p.radius - 2, p.x));
      p.y = Math.max(p.radius + 2, Math.min(S - p.radius - 2, p.y));
      p.vx = 0; p.vy = 0;
      p.fishStage = 2;
      p.fishPauseTimer = 1.0;
      spawnParticles(p.x, p.y, '#fca5a5', 8);
    } else {
      state.projectiles.splice(idx, 1);
    }
  }

  for (let i = state.projectiles.length - 1; i >= 0; i--) {
    const p = state.projectiles[i];

    // Sonetto domain projectile empowerment:
    // - Allied normal 'flying' projectiles inside domain instantly strike the full straight line from origin to arena wall
    // - Allied 'special_flying' projectiles inside domain gain +1.0 cells/s flight speed
    if (state.sonettoDomains && state.sonettoDomains.length > 0) {
      const inAllyDom = isInsideSonettoDomain(p, p.team);
      if (inAllyDom && p.kind === 'flying' && p.style !== 'echosong_puppet') {
        const vx = p.vx || Math.cos(p.angle || 0);
        const vy = p.vy || Math.sin(p.angle || 0);
        const vLen = Math.hypot(vx, vy);
        if (vLen > 0.001) {
          const dx = vx / vLen, dy = vy / vLen;
          // Raycast to arena boundary (0..S, 0..S)
          let tMax = 2 * S;
          if (dx > 1e-6) tMax = Math.min(tMax, (S - p.x) / dx);
          else if (dx < -1e-6) tMax = Math.min(tMax, (0 - p.x) / dx);
          if (dy > 1e-6) tMax = Math.min(tMax, (S - p.y) / dy);
          else if (dy < -1e-6) tMax = Math.min(tMax, (0 - p.y) / dy);
          tMax = Math.max(0, tMax);
          const ex = p.x + dx * tMax;
          const ey = p.y + dy * tMax;
          const owner = state.balls.find(b => b.uid === p.ownerUid);
          const hitDmg = (p.dmg !== undefined && p.dmg > 0) ? p.dmg : 7.0;
          const beamHalfW = Math.max(p.radius || C * 0.16, C * 0.16);
          for (const e of getEnemyUnits(p.team)) {
            if (e.hp <= 0 || e.offField) continue;
            if (distPointToSegment(e.x, e.y, p.x, p.y, ex, ey) <= e.radius + beamHalfW) {
              applyDamage(e, hitDmg, { sourceTeam: p.team, sourceUnit: owner, isSpell: true, color: '#fbbf24' });
              if (e.hp > 0 && p.rootDur > 0) applyRoot(e, p.rootDur);
              if (e.hp > 0 && p.burnDur > 0) applyBurn(e, p.burnDur, p.team, owner);
              spawnParticles(e.x, e.y, '#fde68a', 7);
            }
          }
          state.sonettoBeams.push({
            x1: p.x, y1: p.y, x2: ex, y2: ey, life: 0.32, maxLife: 0.32,
            color: p.style === 'sonetto_commandment' ? '#fbbf24' : (p.color || '#fde68a')
          });
          SFX.char('sonetto', 'verse');
          state.projectiles.splice(i, 1);
          continue;
        }
      } else if (p.kind === 'special_flying') {
        if (inAllyDom && !p._sonettoBoosted) {
          const curSpd = Math.hypot(p.vx || 0, p.vy || 0);
          if (curSpd > 0.001) {
            const newSpd = curSpd + 1.0 * C;
            p.vx = (p.vx / curSpd) * newSpd;
            p.vy = (p.vy / curSpd) * newSpd;
          }
          if (p.speed) p.speed += 1.0 * C;
          if (p.dmg !== undefined && p.dmg > 0) p.dmg += 1;
          p._sonettoDmgBonus = 1;
          p._sonettoBoosted = true;
        }
      }
    }
    const owner = state.balls.find(b => b.uid === p.ownerUid);

    // Fish-Dragon paper paused in place for 1.0s before 2nd dash (+2.0 cells/s -> 8.0 cells/s)
    if (p.style === 'fish_dragon' && p.fishStage === 2) {
      p.fishPauseTimer -= dt;
      if (p.fishPauseTimer <= 0) {
        const opp = getNearestEnemyChar(p.x, p.y, p.team) || getNearestEnemyUnit(p.x, p.y, p.team);
        const ang = opp ? Math.atan2(opp.y - p.y, opp.x - p.x) : (p.angle || 0);
        p.angle = ang;
        p.vx = Math.cos(ang) * 8.0 * C;
        p.vy = Math.sin(ang) * 8.0 * C;
        p.fishStage = 3;
        SFX.char('lusijian', 'snip');
        spawnParticles(p.x, p.y, '#fde047', 10);
      }
      continue;
    }

    // Echosong hand puppet: 6 cells/s, turns 30 deg/s toward nearest character, applies 5.0s 1.8-cell rain zone on hit
    // Bkornblume bullet: special_flying (blockable), 9.0 cells/s, 10.0 dmg, leaves flight trail, pierces enemies (losing homing on hit), no wall bounce
    if (p.style === 'bkorn_bullet') {
      const owner = state.balls.find(b => b.uid === p.ownerUid);
      if (!p.hitUids) p.hitUids = new Set();
      if (!p.trail) p.trail = [];
      p.life -= dt;
      if (p.life <= 0) {
        state.projectiles.splice(i, 1);
        continue;
      }

      if (p.guaranteedTargetUid) {
        const tgt = getEnemyUnits(p.team).find(e => e.uid === p.guaranteedTargetUid && e.hp > 0 && !e.offField);
        if (tgt) {
          const ang = Math.atan2(tgt.y - p.y, tgt.x - p.x);
          const spd = p.speed || 9.0 * C;
          p.angle = ang;
          p.vx = Math.cos(ang) * spd;
          p.vy = Math.sin(ang) * spd;
        } else {
          p.guaranteedTargetUid = null;
        }
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > 14) p.trail.shift();

      if (checkProjectileBlocked(p)) {
        state.projectiles.splice(i, 1);
        continue;
      }
      let wallBlocked = false;
      for (const w of state.lorenzWalls) {
        if (w.team !== p.team && distPointToSegment(p.x, p.y, w.x1, w.y1, w.x2, w.y2) <= p.radius + 4) {
          spawnParticles(p.x, p.y, '#c4b5fd', 5);
          wallBlocked = true;
          break;
        }
      }
      if (wallBlocked) {
        state.projectiles.splice(i, 1);
        continue;
      }

      // Pierce through enemies (lose homing if homing was active)
      for (const e of getEnemyUnits(p.team)) {
        if (e.hp <= 0 || e.offField || p.hitUids.has(e.uid)) continue;
        if (dist(p.x, p.y, e.x, e.y) <= p.radius + e.radius) {
          p.hitUids.add(e.uid);
          const wasHoming = !!p.guaranteedTargetUid;
          applyDamage(e, p.dmg || 10.0, { sourceTeam: p.team, sourceUnit: owner, isSpell: true, color: wasHoming ? '#93c5fd' : '#60a5fa' });
          spawnParticles(e.x, e.y, wasHoming ? '#93c5fd' : '#60a5fa', 7);
          if (wasHoming) {
            p.guaranteedTargetUid = null;
          }
        }
      }

      // Remove on arena wall contact (no bounce)
      if (p.x - p.radius <= 0 || p.x + p.radius >= S || p.y - p.radius <= 0 || p.y + p.radius >= S) {
        spawnParticles(p.x, p.y, '#93c5fd', 4);
        state.projectiles.splice(i, 1);
      }
      continue;
    }

    // Sonetto written commandment (outside domain): flying, 7.0 cells/s, 11.0 dmg + 1.0s root
    if (p.style === 'sonetto_commandment') {
      const owner = state.balls.find(b => b.uid === p.ownerUid);
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (checkProjectileBlocked(p)) {
        state.projectiles.splice(i, 1);
        continue;
      }
      let wallBlocked = false;
      for (const w of state.lorenzWalls) {
        if (w.team !== p.team && distPointToSegment(p.x, p.y, w.x1, w.y1, w.x2, w.y2) <= p.radius + 4) {
          spawnParticles(p.x, p.y, '#fde68a', 5);
          wallBlocked = true;
          break;
        }
      }
      if (wallBlocked) {
        state.projectiles.splice(i, 1);
        continue;
      }
      let hitTarget = null;
      for (const e of getEnemyUnits(p.team)) {
        if (e.hp <= 0 || e.offField) continue;
        if (dist(p.x, p.y, e.x, e.y) <= p.radius + e.radius) {
          hitTarget = e;
          break;
        }
      }
      if (hitTarget) {
        applyDamage(hitTarget, p.dmg || 7.0, { sourceTeam: p.team, sourceUnit: owner, isSpell: true, color: '#fbbf24' });
        if (hitTarget.hp > 0) applyRoot(hitTarget, p.rootDur || 0.5);
        spawnParticles(hitTarget.x, hitTarget.y, '#fde68a', 8);
        state.projectiles.splice(i, 1);
        continue;
      }
      if (p.life <= 0 || p.x < -p.radius || p.x > S + p.radius || p.y < -p.radius || p.y > S + p.radius) {
        state.projectiles.splice(i, 1);
      }
      continue;
    }

    if (p.style === 'echosong_puppet') {
      let nearestChar = null, bestD = Infinity;
      for (const c of state.balls) {
        if (c.uid === p.ownerUid || c.hp <= 0 || c.offField) continue;
        const d = dist(p.x, p.y, c.x, c.y);
        if (d < bestD) { bestD = d; nearestChar = c; }
      }
      if (nearestChar) {
        const tgtAng = Math.atan2(nearestChar.y - p.y, nearestChar.x - p.x);
        p.angle = turnToward(p.angle ?? Math.atan2(p.vy, p.vx), tgtAng, (30 * Math.PI / 180) * dt);
        const epSpd = p.speed || 6.0 * C;
        p.vx = Math.cos(p.angle) * epSpd;
        p.vy = Math.sin(p.angle) * epSpd;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      let hitTarget = null;
      for (const c of state.balls) {
        if (c.uid === p.ownerUid || c.hp <= 0 || c.offField) continue;
        if (dist(p.x, p.y, c.x, c.y) <= p.radius + c.radius) {
          hitTarget = c;
          break;
        }
      }
      if (hitTarget) {
        hitTarget.echosongRainTimer = 5.0;
        hitTarget.echosongRainTick = 0.27;
        hitTarget.echosongRainTeam = p.team;
        hitTarget.echosongRainOwnerUid = p.ownerUid;
        spawnParticles(hitTarget.x, hitTarget.y, '#5eead4', 10);
        spawnShockwave(hitTarget.x, hitTarget.y, 1.8 * C, '#2dd4bf', 0.35, 2.2);
        addFloatText(hitTarget.x, hitTarget.y - hitTarget.radius - 8, '雨区降临!', '#5eead4');
        SFX.char('echosong', 'puppet');
        state.projectiles.splice(i, 1);
        continue;
      }
      if (p.x < -p.radius || p.x > S + p.radius || p.y < -p.radius || p.y > S + p.radius) {
        state.projectiles.splice(i, 1);
      }
      continue;
    }

    // Marsha 12-direction radiant light wave (outbound 4.0 cells/s, wall-return 6.0 cells/s to Marsha)
    if (p.style === 'marsha_wave') {
      if (p.returning) {
        if (owner && owner.hp > 0 && !owner.offField) {
          p.returnTargetX = owner.x;
          p.returnTargetY = owner.y;
        }
        const rAng = Math.atan2(p.returnTargetY - p.y, p.returnTargetX - p.x);
        p.angle = rAng;
        p.vx = Math.cos(rAng) * 6.0 * C;
        p.vy = Math.sin(rAng) * 6.0 * C;
        p.returnLife = (p.returnLife || 6.0) - dt;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      // Blockable special flying projectile (Mercuria stars, Kakania clones, Hissabeth snakes, Cooper shield)
      if (checkProjectileBlocked(p)) {
        state.projectiles.splice(i, 1);
        continue;
      }

      // Outbound wall hit -> bounce back toward Marsha at 6.0 cells/s with halved enemy dmg & burn
      if (!p.returning) {
        let hitWall = false;
        for (const w of state.lorenzWalls) {
          if (w.phaseTimer > 0 || w.ownerUid === p.ownerUid) continue;
          if (distPointToSegment(p.x, p.y, w.x1, w.y1, w.x2, w.y2) <= p.radius + 4) {
            hitWall = true;
            break;
          }
        }
        if (p.x - p.radius < 0 || p.x + p.radius > S || p.y - p.radius < 0 || p.y + p.radius > S) {
          hitWall = true;
        }
        if (hitWall) {
          p.x = Math.max(p.radius, Math.min(S - p.radius, p.x));
          p.y = Math.max(p.radius, Math.min(S - p.radius, p.y));
          p.returning = true;
          p.dmg = 2.5;
          p.burnDur = 1.5;
          p.hitUids.clear();
          p.healedUids.clear();
          if (owner && owner.hp > 0 && !owner.offField) {
            p.returnTargetX = owner.x;
            p.returnTargetY = owner.y;
          }
          const rAng = Math.atan2(p.returnTargetY - p.y, p.returnTargetX - p.x);
          p.angle = rAng;
          p.vx = Math.cos(rAng) * 6.0 * C;
          p.vy = Math.sin(rAng) * 6.0 * C;
          spawnParticles(p.x, p.y, '#fde047', 4);
          SFX.char('marsha', 'rebound');
        }
      }

      // 1.2-cell-wide perpendicular wave segment for hit & heal detection
      const perp = p.angle + Math.PI / 2;
      const hw = (p.waveWidth || 1.2 * C) * 0.5;
      const wx1 = p.x - Math.cos(perp) * hw;
      const wy1 = p.y - Math.sin(perp) * hw;
      const wx2 = p.x + Math.cos(perp) * hw;
      const wy2 = p.y + Math.sin(perp) * hw;
      const waveThick = C * 0.16;

      // Enemy units: pierce (do not vanish), deal dmg (4 outbound / 2 return) + burn (3.0s / 1.5s)
      for (const u of getEnemyUnits(p.team)) {
        if (p.hitUids.has(u.uid)) continue;
        if (distPointToSegment(u.x, u.y, wx1, wy1, wx2, wy2) <= u.radius + waveThick) {
          p.hitUids.add(u.uid);
          applyDamage(u, p.dmg, { sourceTeam: p.team, sourceUnit: owner, isSpell: true, color: p.returning ? '#fcd34d' : '#f59e0b' });
          applyBurn(u, p.burnDur, p.team, owner, false, true);
          spawnParticles(u.x, u.y, '#fbbf24', 5);
        }
      }

      // Ally units: heal 2.0 HP (Marsha receives halved 1.0 HP)
      for (const a of getAllyUnits(p.team)) {
        if (p.healedUids.has(a.uid)) continue;
        if (distPointToSegment(a.x, a.y, wx1, wy1, wx2, wy2) <= a.radius + waveThick) {
          p.healedUids.add(a.uid);
          const healAmt = (a.uid === p.ownerUid) ? 1.5 : 3.0;
          applyHeal(a, healAmt, '#4ade80', owner);
        }
      }

      // Returning wave reaches Marsha (or expires if Marsha died/off-field)
      if (p.returning) {
        if (owner && owner.hp > 0 && !owner.offField) {
          if (dist(p.x, p.y, owner.x, owner.y) <= owner.radius + C * 0.28) {
            if (!p.healedUids.has(owner.uid)) {
              p.healedUids.add(owner.uid);
              applyHeal(owner, 1.5, '#4ade80', owner);
            }
            spawnParticles(owner.x, owner.y, '#fde047', 3);
            state.projectiles.splice(i, 1);
            continue;
          }
        } else if (dist(p.x, p.y, p.returnTargetX, p.returnTargetY) <= C * 0.3 || p.returnLife <= 0) {
          state.projectiles.splice(i, 1);
          continue;
        }
        if (p.returnLife <= 0) {
          state.projectiles.splice(i, 1);
          continue;
        }
      }
      continue;
    }

    // Homing (Aisling bolts)
    if (p.homingRate) {
      const opp = getNearestEnemyUnit(p.x, p.y, p.team);
      if (opp) {
        const curAng = Math.atan2(p.vy, p.vx);
        const spd = Math.hypot(p.vx, p.vy);
        const newAng = turnToward(curAng, Math.atan2(opp.y - p.y, opp.x - p.x), p.homingRate * dt);
        p.vx = Math.cos(newAng) * spd; p.vy = Math.sin(newAng) * spd;
        p.angle = newAng;
      }
    }

    p.x += p.vx * dt;
    p.y += p.vy * dt;
    const stepDist = Math.hypot(p.vx * dt, p.vy * dt);
    if (p.maxDist !== undefined) {
      p.traveled = (p.traveled || 0) + stepDist;
    }
    if (p.style === 'beryl_gem' && p.purpleCount > 0) {
      p.distAccum = (p.distAccum || 0) + stepDist;
      while (p.distAccum >= 1.5 * C) {
        p.distAccum -= 1.5 * C;
        spawnBerylMiniGems(p);
      }
    }

    // Sotheby potion arrival
    if (p.style === 'potion' && dist(p.x, p.y, p.targetX, p.targetY) <= 10) {
      burstSothebyPotion(p);
      state.projectiles.splice(i, 1);
      continue;
    }

    // Lorenz orb splitting through own wall (even while phased!)
    if (p.style === 'lorenz_orb' && !p.isClone) {
      for (const w of state.lorenzWalls) {
        if (w.ownerUid === p.ownerUid && !p.splitWalls.has(w.uid) &&
            distPointToSegment(p.x, p.y, w.x1, w.y1, w.x2, w.y2) <= p.radius + 6) {
          p.splitWalls.add(w.uid);
          const baseAng = Math.atan2(p.vy, p.vx);
          const spd = Math.hypot(p.vx, p.vy);
          [-20, -10, 10, 20].forEach(deg => {
            const na = baseAng + deg * Math.PI / 180;
            state.projectiles.push({
              uid: uid(), kind: 'flying', style: 'lorenz_orb', ownerUid: p.ownerUid, team: p.team,
              x: p.x, y: p.y, vx: Math.cos(na) * spd, vy: Math.sin(na) * spd,
              radius: p.radius * 0.85, dmg: 6, color: '#ddd6fe', bounces: 0, splitWalls: new Set([w.uid]), isClone: true
            });
          });
          SFX.char('lorenz', 'split');
        }
      }
    }

    // Check enemy Lorenz walls (bounce/vanish + phase out 0.7s)
    let hitWall = false;
    if (!p.ignoreWalls) for (const w of state.lorenzWalls) {
      if (w.phaseTimer > 0 || w.ownerUid === p.ownerUid) continue;
      if (distPointToSegment(p.x, p.y, w.x1, w.y1, w.x2, w.y2) <= p.radius + 4) {
        if (p.bounces > 0) {
          p.bounces -= 1;
          const wdx = w.x2 - w.x1, wdy = w.y2 - w.y1;
          const wlen = Math.hypot(wdx, wdy) || 1;
          let nx = -wdy / wlen, ny = wdx / wlen;
          if (p.vx * nx + p.vy * ny > 0) { nx = -nx; ny = -ny; }
          const dot = p.vx * nx + p.vy * ny;
          p.vx -= 2 * dot * nx;
          p.vy -= 2 * dot * ny;
          p.x += nx * (p.radius + 6);
          p.y += ny * (p.radius + 6);
          p.angle = Math.atan2(p.vy, p.vx);
          if (p.hitUids) p.hitUids.clear();
          if (p.style === 'medpocket_syringe') { p.bounces += 1; ricochetMedpocketSyringe(p, null); }
          if (p.style === 'beryl_gem' && p.purpleCount > 0) spawnBerylMiniGems(p);
          SFX.wallHit();
        } else {
          hitWall = true;
        }
        break;
      }
    }

    // Arena walls (ignoreWalls bullets pass straight through and expire offscreen)
    if (p.ignoreWalls) {
      if (p.x < -C || p.x > S + C || p.y < -C || p.y > S + C) hitWall = true;
    } else if (p.x - p.radius < 0 || p.x + p.radius > S || p.y - p.radius < 0 || p.y + p.radius > S) {
      if (p.bounces > 0) {
        p.bounces -= 1;
        if (p.x - p.radius < 0 || p.x + p.radius > S) p.vx = -p.vx;
        if (p.y - p.radius < 0 || p.y + p.radius > S) p.vy = -p.vy;
        p.x = Math.max(p.radius, Math.min(S - p.radius, p.x));
        p.y = Math.max(p.radius, Math.min(S - p.radius, p.y));
        p.angle = Math.atan2(p.vy, p.vx);
        if (p.hitUids) p.hitUids.clear();
        if (p.style === 'medpocket_syringe') { p.bounces += 1; ricochetMedpocketSyringe(p, null); }
        if (p.style === 'beryl_gem' && p.purpleCount > 0) spawnBerylMiniGems(p);
        SFX.wallHit();
      } else {
        hitWall = true;
      }
    }

    if (hitWall) {
      if (p.style === 'fish_dragon') { stopOrRemoveFish(p, i); continue; }
      if (p.style === 'potion') burstSothebyPotion(p);
      state.projectiles.splice(i, 1);
      continue;
    }

    // Check blocked
    if (!p.ignoreBlock && checkProjectileBlocked(p)) {
      if (p.style === 'fish_dragon') { stopOrRemoveFish(p, i); continue; }
      if (p.style === 'potion') burstSothebyPotion(p);
      state.projectiles.splice(i, 1);
      continue;
    }

    // Special handling: Medicine Pocket multi-effect syringe (hits enemy -> 5s poison 1/0.5s; hits ally -> 5s heal 1/0.75s; ricochets once)
    if (p.style === 'medpocket_syringe') {
      let hitTarget = null;
      let hitIsAlly = false;
      for (const u of getEnemyUnits(p.team)) {
        if (u.uid === p.lastHitUid) continue;
        if (dist(p.x, p.y, u.x, u.y) <= u.radius + p.radius) {
          hitTarget = u; hitIsAlly = false; break;
        }
      }
      if (!hitTarget) {
        for (const a of state.balls) {
          if (a.team !== p.team || a.hp <= 0 || a.offField || a.uid === p.lastHitUid) continue;
          if (dist(p.x, p.y, a.x, a.y) <= a.radius + p.radius) {
            hitTarget = a; hitIsAlly = true; break;
          }
        }
      }
      if (hitTarget) {
        if (hitIsAlly) {
          applyHeal(hitTarget, 5, '#4ade80', owner);
          if ((hitTarget.medpocketRegenTimer || 0) <= 0) hitTarget.medpocketRegenTick = 0.75;
          hitTarget.medpocketRegenTimer = Math.max(hitTarget.medpocketRegenTimer || 0, 5.0);
          spawnParticles(hitTarget.x, hitTarget.y, '#4ade80', 10);
          addFloatText(hitTarget.x, hitTarget.y - hitTarget.radius - 6, '多效治疗 +5', '#4ade80');
          SFX.char('medpocket', 'bounce');
        } else {
          applyDamage(hitTarget, 5, { sourceTeam: p.team, sourceUnit: owner, isSpell: true, color: '#c084fc' });
          applyPoison(hitTarget, 5.0, 0.5, p.team, owner);
          spawnParticles(hitTarget.x, hitTarget.y, '#a855f7', 10);
          addFloatText(hitTarget.x, hitTarget.y - hitTarget.radius - 6, '多效中毒 -5', '#c084fc');
          SFX.char('medpocket', 'bounce');
        }
        if (p.bounces > 0) {
          ricochetMedpocketSyringe(p, hitTarget.uid);
        } else {
          state.projectiles.splice(i, 1);
        }
      }
      continue;
    }

    // Check hit enemy units
    let consumed = false;
    for (const u of getEnemyUnits(p.team)) {
      if (p.hitUids && p.hitUids.has(u.uid)) continue;
      if (dist(p.x, p.y, u.x, u.y) <= u.radius + p.radius) {
        if (p.style === 'potion') {
          burstSothebyPotion(p);
          consumed = true;
          break;
        }
        const dealt = applyDamage(u, p.dmg, { sourceTeam: p.team, sourceUnit: owner, isSpell: !!p.isSpell, color: p.color });
        if (p.healOwner && owner && owner.hp > 0) applyHeal(owner, dealt * (p.healRatio !== undefined ? p.healRatio : 1.0), '#c084fc');
        spawnParticles(p.x, p.y, p.color, 6);
        if (p.style === 'beryl_gem' && p.purpleCount > 0) {
          spawnBerylMiniGems(p);
        }
        if (p.pierce) {
          p.hitUids.add(u.uid);
        } else {
          consumed = true;
          break;
        }
      }
    }
    if (consumed || (p.maxDist !== undefined && (p.traveled || 0) >= p.maxDist)) {
      if (consumed && p.style === 'fish_dragon') stopOrRemoveFish(p, i);
      else state.projectiles.splice(i, 1);
    }
  }
}

// ---- Persistent Skill Objects ----
function updateSkillObjects(dt) {
  const C = state.cellSize;
  const S = state.arenaSize;

  // 1. Zones (Beryl runes, Aisling runes, Sotheby pools, Hedone fire zones)
  for (let i = state.zones.length - 1; i >= 0; i--) {
    const z = state.zones[i];
    const owner = state.balls.find(b => b.uid === z.ownerUid);
    if (z.type === 'beryl_rune' || z.type === 'aisling_rune') {
      z.delay -= dt;
      if (z.delay <= 0) {
        let hitAny = false;
        for (const u of getEnemyUnits(z.team)) {
          if (dist(z.x, z.y, u.x, u.y) <= z.radius + u.radius) {
            applyDamage(u, z.dmg, { sourceTeam: z.team, sourceUnit: owner, isSpell: z.type === 'aisling_rune', color: z.color });
            hitAny = true;
          }
        }
        SFX.char(z.type === 'beryl_rune' ? 'beryl' : 'aisling', z.type === 'beryl_rune' ? 'rune' : 'blast');
        spawnParticles(z.x, z.y, z.color, 18);
        spawnShockwave(z.x, z.y, z.radius * 1.12, z.color, 0.34, 3.0);
        state.zones.splice(i, 1);
      }
    } else if (z.type === 'sotheby_pool') {
      z.life -= dt;
      for (const u of getEnemyUnits(z.team)) {
        if (dist(z.x, z.y, u.x, u.y) <= z.radius + u.radius) {
          u.sothebyPoisonLinger = 1.5;
          u.sothebyPoisonTeam = z.team; u.sothebyPoisonSourceUid = z.ownerUid;
        }
      }
      for (const a of getAllyUnits(z.team)) {
        if (dist(z.x, z.y, a.x, a.y) <= z.radius + a.radius) {
          a.sothebyHealLinger = 1.5; a.sothebyHealSourceUid = z.ownerUid;
        }
      }
      if (z.life <= 0) state.zones.splice(i, 1);
    } else if (z.type === 'hedone_fire') {
      z.life -= dt;
      for (const u of getEnemyUnits(z.team)) {
        if (dist(z.x, z.y, u.x, u.y) <= z.radius + u.radius) {
          const wasBurning = u.burnTimer > 0;
          applyBurn(u, 1.5, z.team, owner, !wasBurning);
        }
      }
      if (z.life <= 0) state.zones.splice(i, 1);
    } else if (z.type === 'echosong_droplet') {
      z.delay -= dt;
      if (z.delay <= 0) {
        for (const a of getAllyUnits(z.team)) {
          if (dist(z.x, z.y, a.x, a.y) <= z.radius + a.radius) {
            applyHeal(a, z.heal || 1.5, '#5eead4', owner);
          }
        }
        for (const u of getEnemyUnits(z.team)) {
          if (dist(z.x, z.y, u.x, u.y) <= z.radius + u.radius) {
            applyDamage(u, z.dmg || 2.5, { sourceTeam: z.team, sourceUnit: owner, isSpell: true, color: '#38bdf8' });
          }
        }
        spawnParticles(z.x, z.y, '#5eead4', 4);
        spawnShockwave(z.x, z.y, z.radius * 1.4, '#2dd4bf', 0.22, 1.5);
        SFX.char('echosong', 'droplet');
        state.zones.splice(i, 1);
      }
    }
  }

  // 2. Slashes visual decay
  for (let i = state.slashes.length - 1; i >= 0; i--) {
    state.slashes[i].life -= dt;
    if (state.slashes[i].life <= 0) state.slashes.splice(i, 1);
  }

  // 3. Druvis Vines
  for (let i = state.vines.length - 1; i >= 0; i--) {
    const v = state.vines[i];
    const owner = state.balls.find(b => b.uid === v.ownerUid);
    v.timer -= dt;
    if (v.timer <= 0 || !owner || owner.hp <= 0) { state.vines.splice(i, 1); continue; }
    if (v.hitTargetUid) {
      const tgt = state.balls.find(b => b.uid === v.hitTargetUid && b.hp > 0 && !b.offField);
      if (tgt) {
        tgt.stunTimer = Math.max(tgt.stunTimer, 0.12);
        v.headX = tgt.x; v.headY = tgt.y;
        v.dmgTick -= dt;
        if (v.dmgTick <= 0) {
          v.dmgTick += 0.1;
          applyDamage(tgt, 1, { sourceTeam: v.team, sourceUnit: owner, color: '#22c55e', isDot: true });
        }
      }
    } else {
      const opp = getNearestEnemyChar(v.headX, v.headY, v.team);
      if (opp) {
        v.angle = turnToward(v.angle, Math.atan2(opp.y - v.headY, opp.x - v.headX), (75 * Math.PI / 180) * dt);
      }
      v.headX += Math.cos(v.angle) * 5.0 * C * dt;
      v.headY += Math.sin(v.angle) * 5.0 * C * dt;
      if (v.headX < 6 || v.headX > S - 6) { v.angle = Math.PI - v.angle; v.headX = Math.max(6, Math.min(S - 6, v.headX)); }
      if (v.headY < 6 || v.headY > S - 6) { v.angle = -v.angle; v.headY = Math.max(6, Math.min(S - 6, v.headY)); }
      const last = v.points[v.points.length - 1];
      if (dist(last.x, last.y, v.headX, v.headY) > 8) v.points.push({ x: v.headX, y: v.headY });
      for (const ec of getEnemyChars(v.team)) {
        if (dist(v.headX, v.headY, ec.x, ec.y) <= ec.radius + 8) {
          v.hitTargetUid = ec.uid;
          applyStun(ec, v.timer);
          SFX.char('druvis', 'ensnare');
          break;
        }
      }
    }
  }

  // 4. Fissures (J & Spathodea)
  for (let i = state.fissures.length - 1; i >= 0; i--) {
    const f = state.fissures[i];
    const owner = state.balls.find(b => b.uid === f.ownerUid);
    f.life -= dt;
    const prevLen = f.len;
    if (f.len < f.maxLen) f.len = Math.min(f.maxLen, f.len + f.speed * dt);
    const cosA = Math.cos(f.angle), sinA = Math.sin(f.angle);
    const fx = f.x + cosA * f.len;
    const fy = f.y + sinA * f.len;
    const hw = f.width * 0.5;
    // Front edge hit
    for (const u of getEnemyUnits(f.team)) {
      if (f.frontHitUids.has(u.uid)) continue;
      let hitFront = false;
      if (f.type === 'charJ') {
        // J's counter burst only triggers when touching the advancing front tip (not the trailing fissure sides)
        if (f.len > prevLen) {
          const dx = u.x - f.x, dy = u.y - f.y;
          const along = dx * cosA + dy * sinA;
          const perp = Math.abs(-dx * sinA + dy * cosA);
          const dAlong = along < prevLen ? (prevLen - along) : (along > f.len ? (along - f.len) : 0);
          const dPerp = Math.max(0, perp - hw);
          hitFront = Math.hypot(dAlong, dPerp) <= u.radius;
        }
      } else {
        hitFront = distPointToSegment(u.x, u.y, f.x, f.y, fx, fy) <= hw + u.radius;
      }
      if (hitFront) {
        f.frontHitUids.add(u.uid);
        applyDamage(u, f.frontDmg, { sourceTeam: f.team, sourceUnit: owner, color: '#ef4444' });
        if (f.type === 'charJ' && !f.shieldGranted && owner && owner.hp > 0) {
          f.shieldGranted = true;
          owner.shield += 10.0;
          addFloatText(owner.x, owner.y - owner.radius - 6, '+10盾', '#fbbf24');
        }
      }
    }
    // J burn area
    if (f.type === 'charJ') {
      f.burnTick -= dt;
      if (f.burnTick <= 0) {
        f.burnTick += 0.5;
        for (const u of getEnemyUnits(f.team)) {
          if (distPointToSegment(u.x, u.y, f.x, f.y, fx, fy) <= hw + u.radius) {
            applyDamage(u, 1, { sourceTeam: f.team, sourceUnit: owner, color: '#fb923c', isDot: true });
          }
        }
      }
    }
    if (f.life <= 0) state.fissures.splice(i, 1);
  }

  // 5. Ulrich Turrets
  for (let i = state.turrets.length - 1; i >= 0; i--) {
    const t = state.turrets[i];
    const owner = state.balls.find(b => b.uid === t.ownerUid);
    if (!owner || owner.hp <= 0) { state.turrets.splice(i, 1); continue; }
    // Ulrich 2.5-cell electric field makes turrets inside indestructible
    const inElectricField = state.balls.some(ub => ub.id === 'ulrich' && ub.team === t.team && ub.hp > 0 && !ub.offField && dist(t.x, t.y, ub.x, ub.y) <= 2.5 * C);
    t.inElectricField = inElectricField;
    // Enemy unit body collision destroys 1-HP turret (unless protected by electric field)
    let destroyed = false;
    if (!inElectricField) {
      for (const u of getEnemyUnits(t.team)) {
        if (dist(t.x, t.y, u.x, u.y) <= t.radius + u.radius) { destroyed = true; break; }
      }
    }
    if (destroyed) { spawnParticles(t.x, t.y, '#eab308', 8); state.turrets.splice(i, 1); continue; }
    t.fireTick -= dt;
    if (t.fireTick <= 0) {
      t.fireTick += 1.3;
      const opp = getTargetOrRandomPoint(t.x, t.y, t.team, true);
      const ang = Math.atan2(opp.y - t.y, opp.x - t.x);
      state.projectiles.push({
        uid: uid(), kind: 'flying', style: 'bolt', ownerUid: t.ownerUid, team: t.team,
        x: t.x, y: t.y, vx: Math.cos(ang) * 5.0 * C, vy: Math.sin(ang) * 5.0 * C,
        angle: ang, length: 0.6 * C, width: 0.3 * C, radius: C * 0.16, dmg: 9, color: '#eab308', bounces: 0
      });
      SFX.char('ulrich', 'zap');
    }
  }

  // 5a. Marianna Dread Bullet Pickups & Sniper Beams
  if (state.mariannaPickups && state.mariannaPickups.length > 0) {
    for (let i = state.mariannaPickups.length - 1; i >= 0; i--) {
      const pk = state.mariannaPickups[i];
      const owner = state.balls.find(b => b.uid === pk.ownerUid);
      if (!owner || owner.hp <= 0) {
        state.mariannaPickups.splice(i, 1);
        continue;
      }
      pk.pulse = (pk.pulse || 0) + dt * 4;
      for (const a of state.balls) { if (a.team !== pk.team || a.hp <= 0 || a.offField) continue;
        if (dist(a.x, a.y, pk.x, pk.y) <= a.radius + C * 0.24) {
          applyHpLoss(a, 7, { color: '#a855f7' });
          a.dreadBuffStacks = Math.min(3, (a.dreadBuffStacks || 0) + 1);
          a.dreadBuffTimer = 7.0;
          spawnParticles(pk.x, pk.y, '#c084fc', 10);
          SFX.char('marianna', 'charge');
          addFloatText(a.x, a.y - a.radius - 8, `惊惧+${a.dreadBuffStacks * 10}%伤`, '#d8b4fe');
          // Immediately refresh at a new random spot away from picker
          const margin = C * 0.55;
          let nx = margin + Math.random() * (S - margin * 2);
          let ny = margin + Math.random() * (S - margin * 2);
          for (let tries = 0; tries < 10; tries++) {
            const cx = margin + Math.random() * (S - margin * 2);
            const cy = margin + Math.random() * (S - margin * 2);
            if (dist(cx, cy, a.x, a.y) >= 1.3 * C) { nx = cx; ny = cy; break; }
          }
          pk.x = nx; pk.y = ny; pk.pulse = 0;
          break;
        }
      }
    }
  }
  if (state.mariannaBeams && state.mariannaBeams.length > 0) {
    for (let i = state.mariannaBeams.length - 1; i >= 0; i--) {
      state.mariannaBeams[i].life -= dt;
      if (state.mariannaBeams[i].life <= 0) state.mariannaBeams.splice(i, 1);
    }
  }

  // 5b. Enigma Chain Lightning Bolts decay
  if (state.enigmaBolts && state.enigmaBolts.length > 0) {
    for (let i = state.enigmaBolts.length - 1; i >= 0; i--) {
      state.enigmaBolts[i].life -= dt;
      if (state.enigmaBolts[i].life <= 0) state.enigmaBolts.splice(i, 1);
    }
  }

  // 6. Enigma Decoders
  for (const d of state.decoders) {
    const owner = state.balls.find(b => b.uid === d.ownerUid);
    if (!owner || owner.hp <= 0) continue;
    if (d.state === 'charging') {
      if (d.charge < 10) {
        d.chargeTick -= dt;
        if (d.chargeTick <= 0) { d.chargeTick += 1.2; d.charge = Math.min(10, d.charge + 1); }
      }
      if (d.charge >= 6 && getEnemyUnits(d.team).length > 0) {
        const triggered = getAllActiveUnits().some(u => dist(d.x, d.y, u.x, u.y) <= 1.4 * C + u.radius);
        if (triggered) {
          d.storedCharge = d.charge;
          d.charge = 0;
          d.state = 'delay';
          d.timer = 0.2;
        }
      }
    } else if (d.state === 'delay') {
      d.timer -= dt;
      if (d.timer <= 0) { d.state = 'wave'; d.timer = 1.0; d.waveTick = 0.01; SFX.char('enigma', 'barrier'); }
    } else if (d.state === 'wave') {
      d.timer -= dt;
      const elapsed = 1.0 - Math.max(0, d.timer);
      if (elapsed < 0.4) d.waveRadius = (elapsed / 0.4) * 1.4 * C;
      else if (elapsed < 0.6) d.waveRadius = 1.4 * C;
      else d.waveRadius = ((1.0 - elapsed) / 0.4) * 1.4 * C;
      d.waveTick -= dt;
      if (d.waveTick <= 0) {
        d.waveTick += 0.5;
        const dmgVal = Math.max(1, d.storedCharge - 2);
        const shdVal = Math.max(1, d.storedCharge - 4);
        for (const u of getEnemyUnits(d.team)) {
          if (dist(d.x, d.y, u.x, u.y) <= d.waveRadius + u.radius) {
            applyDamage(u, dmgVal, { sourceTeam: d.team, sourceUnit: owner, color: '#38bdf8' });
          }
        }
        for (const a of getAllyUnits(d.team)) {
          if (dist(d.x, d.y, a.x, a.y) <= d.waveRadius + a.radius) {
            a.shield += shdVal;
          }
        }
      }
      if (d.timer <= 0) { d.state = 'cooldown'; d.timer = 3.0; d.waveRadius = 0; }
    } else if (d.state === 'cooldown') {
      d.timer -= dt;
      if (d.timer <= 0) { d.state = 'charging'; d.chargeTick = 1.2; }
    }
  }

  // 7. Hedone Arrows & Fire Trails
  for (const a of state.arrows) {
    if (a.stuck) continue;
    const owner = state.balls.find(b => b.uid === a.ownerUid);
    const step = Math.hypot(a.vx, a.vy) * dt;
    a.x += a.vx * dt; a.y += a.vy * dt;
    a.traveled += step;
    a.trailTick -= dt;
    if (a.trailTick <= 0) {
      a.trailTick = 0.06;
      state.fireTrails.push({ x: a.x, y: a.y, team: a.team, ownerUid: a.ownerUid, life: 2.0, radius: C * 0.25 });
    }
    if (a.traveled >= a.maxDist || a.x <= 8 || a.x >= S - 8 || a.y <= 8 || a.y >= S - 8) {
      a.x = Math.max(8, Math.min(S - 8, a.x));
      a.y = Math.max(8, Math.min(S - 8, a.y));
      a.stuck = true;
    } else {
      for (const u of getEnemyUnits(a.team)) {
        if (!a.hitUids.has(u.uid) && dist(a.x, a.y, u.x, u.y) <= u.radius + C * 0.2) {
          a.hitUids.add(u.uid);
          applyDamage(u, 9, { sourceTeam: a.team, sourceUnit: owner, color: '#f43f5e' });
          applyBurn(u, 2.5, a.team, owner, false);
          a.stuck = true;
          break;
        }
      }
    }
  }
  for (let i = state.fireTrails.length - 1; i >= 0; i--) {
    const ft = state.fireTrails[i];
    ft.life -= dt;
    const owner = state.balls.find(b => b.uid === ft.ownerUid);
    for (const u of getEnemyUnits(ft.team)) {
      if (dist(ft.x, ft.y, u.x, u.y) <= ft.radius + u.radius) {
        const wasBurning = u.burnTimer > 0;
        applyBurn(u, 1.5, ft.team, owner, !wasBurning);
      }
    }
    if (ft.life <= 0) state.fireTrails.splice(i, 1);
  }

  // 8. Hissabeth Snakes
  for (let i = state.snakes.length - 1; i >= 0; i--) {
    const sn = state.snakes[i];
    const owner = state.balls.find(b => b.uid === sn.ownerUid);
    if (sn.dormant) {
      sn.dormantTimer -= dt;
      if (sn.dormantTimer <= 0) {
        // Wake up cleanly: push away from wall, aim inward/toward enemy, grant brief wall grace so it never vanishes on wake
        sn.dormant = false;
        sn.dormantTimer = 0;
        sn.wakeWallGrace = 0.3;
        sn.x = Math.max(16, Math.min(S - 16, sn.x));
        sn.y = Math.max(16, Math.min(S - 16, sn.y));
        const oppWake = getNearestEnemyUnit(sn.x, sn.y, sn.team);
        let vx = oppWake ? (oppWake.x - sn.x) : (S * 0.5 - sn.x);
        let vy = oppWake ? (oppWake.y - sn.y) : (S * 0.5 - sn.y);
        if (sn.x <= 18 && vx < 0) vx = Math.abs(vx) || 1;
        if (sn.x >= S - 18 && vx > 0) vx = -(Math.abs(vx) || 1);
        if (sn.y <= 18 && vy < 0) vy = Math.abs(vy) || 1;
        if (sn.y >= S - 18 && vy > 0) vy = -(Math.abs(vy) || 1);
        sn.angle = Math.atan2(vy, vx);
        continue;
      }
      for (const u of getEnemyUnits(sn.team)) {
        if (dist(sn.x, sn.y, u.x, u.y) <= C * 0.35 + u.radius) {
          state.snakes.splice(i, 1);
          break;
        }
      }
      continue;
    }
    if (sn.wakeWallGrace > 0) sn.wakeWallGrace -= dt;
    const opp = getNearestEnemyUnit(sn.x, sn.y, sn.team);
    if (opp) {
      sn.angle = turnToward(sn.angle, Math.atan2(opp.y - sn.y, opp.x - sn.x), (45 * Math.PI / 180) * dt);
    }
    sn.x += Math.cos(sn.angle) * 5.0 * C * dt;
    sn.y += Math.sin(sn.angle) * 5.0 * C * dt;
    if (sn.x < 10 || sn.x > S - 10 || sn.y < 10 || sn.y > S - 10) {
      if (sn.wakeWallGrace > 0) {
        let vx = Math.cos(sn.angle), vy = Math.sin(sn.angle);
        if (sn.x < 10) { sn.x = 12; vx = Math.abs(vx); }
        else if (sn.x > S - 10) { sn.x = S - 12; vx = -Math.abs(vx); }
        if (sn.y < 10) { sn.y = 12; vy = Math.abs(vy); }
        else if (sn.y > S - 10) { sn.y = S - 12; vy = -Math.abs(vy); }
        sn.angle = Math.atan2(vy, vx);
      } else {
        sn.x = Math.max(12, Math.min(S - 12, sn.x));
        sn.y = Math.max(12, Math.min(S - 12, sn.y));
        sn.dormant = true; sn.dormantTimer = 2.5;
        continue;
      }
    }
    for (const u of getEnemyUnits(sn.team)) {
      if (dist(sn.x, sn.y, u.x, u.y) <= C * 0.32 + u.radius) {
        applyDamage(u, 8, { sourceTeam: sn.team, sourceUnit: owner, color: '#2dd4bf' });
        applyPoison(u, 12.0, 0.6, sn.team, owner);
        state.snakes.splice(i, 1);
        break;
      }
    }
  }

  // 9. Charon Wraiths (stationary) & Lasers
  for (let i = state.lasers.length - 1; i >= 0; i--) {
    const l = state.lasers[i];
    const owner = state.balls.find(b => b.uid === l.ownerUid);
    if (!owner || owner.hp <= 0) { state.lasers.splice(i, 1); continue; }
    owner.selfHaltTimer = Math.max(owner.selfHaltTimer, 0.1);
    if (l.extending) {
      l.len = Math.min(l.maxLen, l.len + 14.0 * C * dt);
      if (l.len >= l.maxLen) l.extending = false;
    } else {
      l.sweepTimer -= dt;
      const tgt = getEnemyUnits(l.team).find(u => u.uid === l.targetUid) || getNearestEnemyUnit(owner.x, owner.y, l.team);
      if (tgt) l.angle = turnToward(l.angle, Math.atan2(tgt.y - owner.y, tgt.x - owner.x), l.turnRate * dt);
    }
    const ex = owner.x + Math.cos(l.angle) * l.len;
    const ey = owner.y + Math.sin(l.angle) * l.len;
    for (const u of getEnemyUnits(l.team)) {
      if (distPointToSegment(u.x, u.y, owner.x, owner.y, ex, ey) <= l.width * 0.5 + u.radius) {
        const lastT = l.hitTimers[u.uid];
        if (lastT === undefined || lastT <= 0) {
          l.hitTimers[u.uid] = 0.3;
          applyDamage(u, l.dmg, { sourceTeam: l.team, sourceUnit: owner, color: '#94a3b8' });
        }
      }
      if (l.hitTimers[u.uid] > 0) l.hitTimers[u.uid] -= dt;
    }
    if (!l.extending && l.sweepTimer <= 0) {
      owner.charonLaserActive = false;
      owner.tempShield = 0;
      state.lasers.splice(i, 1);
    }
  }

  // 10. Lorenz Walls
  for (let i = state.lorenzWalls.length - 1; i >= 0; i--) {
    const w = state.lorenzWalls[i];
    w.life -= dt;
    if (w.phaseTimer > 0) w.phaseTimer = Math.max(0, w.phaseTimer - dt);
    if (w.life <= 0) state.lorenzWalls.splice(i, 1);
  }

  // 11. Voyager Stars & Sweeping Lines
  for (const st of state.voyagerStars) {
    if (st.anchored) continue;
    const owner = state.balls.find(b => b.uid === st.ownerUid);
    st.x += st.vx * dt; st.y += st.vy * dt;
    if (dist(st.x, st.y, st.targetX, st.targetY) <= 10 || st.x < 10 || st.x > S - 10 || st.y < 10 || st.y > S - 10) {
      st.anchored = true;
    } else {
      for (const u of getEnemyUnits(st.team)) {
        if (dist(st.x, st.y, u.x, u.y) <= u.radius + C * 0.2) {
          applyDamage(u, 7, { sourceTeam: st.team, sourceUnit: owner, color: '#818cf8' });
          st.anchored = true;
          break;
        }
      }
    }
  }
  // Link pairs of anchored stars per Voyager
  for (const vb of state.balls.filter(b => b.id === 'voyager' && b.hp > 0)) {
    const anchored = state.voyagerStars.filter(s => s.ownerUid === vb.uid && s.anchored);
    if (anchored.length >= 2) {
      const s1 = anchored[0], s2 = anchored[1];
      state.voyagerStars = state.voyagerStars.filter(s => s.uid !== s1.uid && s.uid !== s2.uid);
      const lineAng = Math.atan2(s2.y - s1.y, s2.x - s1.x);
      let nx = -Math.sin(lineAng), ny = Math.cos(lineAng);
      // Choose normal side with more / nearest enemy characters
      const mx = (s1.x + s2.x) / 2, my = (s1.y + s2.y) / 2;
      let sideScore = 0;
      for (const ec of getEnemyChars(vb.team)) {
        sideScore += ((ec.x - mx) * nx + (ec.y - my) * ny >= 0) ? 1 : -1;
      }
      if (sideScore < 0) { nx = -nx; ny = -ny; }
      const line = {
        uid: uid(), ownerUid: vb.uid, team: vb.team,
        x1: s1.x, y1: s1.y, x2: s2.x, y2: s2.y,
        nx, ny, sweepTick: 0.25
      };
      // Instant hit on creation
      for (const u of getEnemyUnits(vb.team)) {
        if (distPointToSegment(u.x, u.y, line.x1, line.y1, line.x2, line.y2) <= u.radius + 8) {
          applyDamage(u, 11, { sourceTeam: vb.team, sourceUnit: vb, color: '#818cf8' });
        }
      }
      state.voyagerLines.push(line);
      SFX.char('voyager', 'constellation');
    }
  }
  for (let i = state.voyagerLines.length - 1; i >= 0; i--) {
    const l = state.voyagerLines[i];
    const owner = state.balls.find(b => b.uid === l.ownerUid);
    l.sweepTick -= dt;
    if (l.sweepTick <= 0) {
      l.sweepTick += 0.25;
      const step = 0.8 * C;
      l.x1 += l.nx * step; l.y1 += l.ny * step;
      l.x2 += l.nx * step; l.y2 += l.ny * step;
      const hitWall = (l.x1 <= 4 || l.x1 >= S - 4 || l.y1 <= 4 || l.y1 >= S - 4 ||
          l.x2 <= 4 || l.x2 >= S - 4 || l.y2 <= 4 || l.y2 >= S - 4);
      if (hitWall && l.wallExtraUsed) {
        for (const u of getEnemyUnits(l.team)) {
          if (distPointToSegment(u.x, u.y, l.x1, l.y1, l.x2, l.y2) <= u.radius + 8) {
            applyDamage(u, 11, { sourceTeam: l.team, sourceUnit: owner, color: '#818cf8' });
          }
        }
        if (owner) owner.voyagerTick = 1.7;
        state.voyagerLines.splice(i, 1);
        continue;
      }
      if (hitWall && !l.wallExtraUsed) {
        l.wallExtraUsed = true;
      }
      for (const u of getEnemyUnits(l.team)) {
        if (distPointToSegment(u.x, u.y, l.x1, l.y1, l.x2, l.y2) <= u.radius + 8) {
          applyDamage(u, 11, { sourceTeam: l.team, sourceUnit: owner, color: '#818cf8' });
        }
      }
    }
  }

  // 12. Drake Arenas
  for (let i = state.drakeArenas.length - 1; i >= 0; i--) {
    state.drakeArenas[i].life -= dt;
    if (state.drakeArenas[i].life <= 0) state.drakeArenas.splice(i, 1);
  }

  // 13. Marcus Glyphs & Lanterns
  for (let i = state.marcusGlyphs.length - 1; i >= 0; i--) {
    const g = state.marcusGlyphs[i];
    const owner = state.balls.find(b => b.uid === g.ownerUid);
    if (!g.triggered) {
      if (getEnemyUnits(g.team).some(eu => dist(g.x, g.y, eu.x, eu.y) <= 0.7 * C + eu.radius)) {
        g.triggered = true;
      }
    } else {
      g.fuse -= dt;
      if (g.fuse <= 0) {
        for (const eu of getEnemyUnits(g.team)) {
          if (dist(g.x, g.y, eu.x, eu.y) <= 0.7 * C + eu.radius) {
            if (eu.isSummon) {
              applyDamage(eu, 6 * 1.5, { sourceTeam: g.team, sourceUnit: owner, color: '#38bdf8' });
            } else {
              applyDamage(eu, 6, { sourceTeam: g.team, sourceUnit: owner, color: '#38bdf8' });
              applySilence(eu, 0.6, true);
            }
          }
        }
        spawnParticles(g.x, g.y, '#facc15', 14);
        spawnShockwave(g.x, g.y, 0.85 * C, '#facc15', 0.28, 2.4);
        SFX.char('marcus', 'lantern');
        state.marcusGlyphs.splice(i, 1);
      }
    }
  }
  for (let i = state.marcusLanterns.length - 1; i >= 0; i--) {
    state.marcusLanterns[i].life -= dt;
    if (state.marcusLanterns[i].life <= 0) state.marcusLanterns.splice(i, 1);
  }

  // 14. Chengheguang Slashes
  for (let i = state.chengSlashes.length - 1; i >= 0; i--) {
    const cs = state.chengSlashes[i];
    const owner = state.balls.find(b => b.uid === cs.ownerUid);
    if (!cs.triggered) {
      cs.delay -= dt;
      if (cs.delay <= 0) {
        cs.triggered = true;
        for (const u of getEnemyUnits(cs.team)) {
          if (distPointToSegment(u.x, u.y, cs.x1, cs.y1, cs.x2, cs.y2) <= u.radius + 10) {
            applyDamage(u, 9, { sourceTeam: cs.team, sourceUnit: owner, color: '#2dd4bf' });
          }
        }
        SFX.char('chengheguang', 'slash');
      }
    } else {
      cs.life -= dt;
      if (cs.life <= 0) state.chengSlashes.splice(i, 1);
    }
  }

  // 15. Charlie Thunder Clouds (radius 2.5 cells, 1.5 cells/s, 11 dmg/s to all enemies in range; stop when center hits wall, vanish 1.0s later)
  for (let i = state.thunderClouds.length - 1; i >= 0; i--) {
    const tc = state.thunderClouds[i];
    const owner = state.balls.find(b => b.uid === tc.ownerUid);
    for (let k = tc.bolts.length - 1; k >= 0; k--) {
      tc.bolts[k].life -= dt;
      if (tc.bolts[k].life <= 0) tc.bolts.splice(k, 1);
    }
    if (!tc.stopped) {
      const opp = getNearestEnemyChar(tc.x, tc.y, tc.team);
      if (opp) {
        const curAng = Math.atan2(tc.vy, tc.vx);
        const targetAng = Math.atan2(opp.y - tc.y, opp.x - tc.x);
        const newAng = turnToward(curAng, targetAng, (10 * Math.PI / 180) * dt);
        const spd = 1.5 * C;
        tc.vx = Math.cos(newAng) * spd;
        tc.vy = Math.sin(newAng) * spd;
      }
      tc.x += tc.vx * dt;
      tc.y += tc.vy * dt;
      if (tc.x <= 0 || tc.x >= S || tc.y <= 0 || tc.y >= S) {
        tc.x = Math.max(0, Math.min(S, tc.x));
        tc.y = Math.max(0, Math.min(S, tc.y));
        tc.vx = 0; tc.vy = 0;
        tc.stopped = true;
        tc.fadeTimer = 1.0;
      }
    } else {
      tc.fadeTimer -= dt;
    }
    tc.strikeTick -= dt;
    if (tc.strikeTick <= 0) {
      tc.strikeTick += 0.75;
      let hitAny = false;
      for (const u of getEnemyUnits(tc.team)) {
        if (dist(tc.x, tc.y, u.x, u.y) <= tc.radius + u.radius) {
          applyDamage(u, 11, { sourceTeam: tc.team, sourceUnit: owner, isSpell: true, color: '#a5b4fc' });
          spawnParticles(u.x, u.y, '#c7d2fe', 10);
          spawnShockwave(u.x, u.y, u.radius + 16, '#818cf8', 0.24, 2.4);
          tc.bolts.push({ x1: tc.x, y1: tc.y - tc.radius * 0.22, x2: u.x, y2: u.y, life: 0.24, maxLife: 0.24 });
          hitAny = true;
        }
      }
      if (hitAny) {
        SFX.char('charlie', 'bolt');
        triggerShake(0.08, 3);
      }
    }
    if (tc.stopped && tc.fadeTimer <= 0) {
      state.thunderClouds.splice(i, 1);
    }
  }

  // 16. Liangyue Blink Slash Trails & Unblockable Special Sword Waves
  for (let i = state.liangyueSlashes.length - 1; i >= 0; i--) {
    state.liangyueSlashes[i].life -= dt;
    if (state.liangyueSlashes[i].life <= 0) state.liangyueSlashes.splice(i, 1);
  }
  for (let i = state.swordWaves.length - 1; i >= 0; i--) {
    const sw = state.swordWaves[i];
    const owner = state.balls.find(b => b.uid === sw.ownerUid);
    sw.x += sw.vx * dt;
    sw.y += sw.vy * dt;
    sw.life -= dt;
    const fx = Math.cos(sw.angle), fy = Math.sin(sw.angle);
    const halfW = sw.width * 0.5;
    for (const u of getEnemyUnits(sw.team)) {
      if (sw.hitUids.has(u.uid)) continue;
      const dx = u.x - sw.x, dy = u.y - sw.y;
      const along = dx * fx + dy * fy;
      const perp = Math.abs(-dx * fy + dy * fx);
      if (Math.abs(along) <= u.radius + 0.28 * C && perp <= halfW + u.radius) {
        sw.hitUids.add(u.uid);
        applyDamage(u, 10.0, { sourceTeam: sw.team, sourceUnit: owner, isSpell: true, color: '#2dd4bf' });
        spawnParticles(u.x, u.y, '#5eead4', 12);
        spawnShockwave(u.x, u.y, u.radius + 16, '#14b8a6', 0.22, 2.4);
        SFX.char('liangyue', 'wave');
      }
    }
    const pad = sw.width * 0.75 + 24;
    if (sw.life <= 0 || sw.x < -pad || sw.x > S + pad || sw.y < -pad || sw.y > S + pad) {
      state.swordWaves.splice(i, 1);
    }
  }

  // 17. Lusijian Paper Throws (0.7s flight -> stationary 1-HP Lantern Summon)
  for (let i = state.paperThrows.length - 1; i >= 0; i--) {
    const pt = state.paperThrows[i];
    pt.timer -= dt;
    if (pt.timer <= 0) {
      const lantern = {
        uid: uid(), isSummon: true, summonType: 'paper_lantern', ownerUid: pt.ownerUid, team: pt.team,
        id: 'lusijian', name: '折纸灯笼', accent: '#f59e0b',
        hp: 6, maxHp: 6, collisionDmg: 0, baseSpeedCells: 0, speedCells: 0,
        radius: 0.36 * C, x: pt.tx, y: pt.ty, vx: 0, vy: 0,
        shield: 0, tempShield: 0, ccImmune: false, ccImmuneTimer: 0, offField: false, invuln: false,
        rootTimer: 0, selfHaltTimer: 0, silenceTimer: 0, stunTimer: 0, collisionImmunity: 0,
        burnTimer: 0, burnTick: 0, poisonTimer: 0, poisonTick: 0,
        sothebyPoisonLinger: 0, sothebyHealLinger: 0, glyndwrBuffTimer: 0, hitFlashTimer: 0,
        healTick: 1.2
      };
      state.summons.push(lantern);
      spawnParticles(pt.tx, pt.ty, '#fbbf24', 8);
      triggerPaperLanternHeal(lantern, C);
      state.paperThrows.splice(i, 1);
    }
  }

  // 18. Evelyn Truth Blasts (真相循踪而至 visual decay)
  for (let i = state.evelynTruthBlasts.length - 1; i >= 0; i--) {
    state.evelynTruthBlasts[i].life -= dt;
    if (state.evelynTruthBlasts[i].life <= 0) state.evelynTruthBlasts.splice(i, 1);
  }

  // 19. Jiuniangzi Wine Jars (0.5s flight -> 1.8-cell burst, 8 dmg + 3s 1dmg/s + 1cell/s slow, self hit +1 stack +5 HP, 50% chain throw)
  for (let i = state.wineJars.length - 1; i >= 0; i--) {
    const wj = state.wineJars[i];
    wj.timer -= dt;
    if (wj.timer <= 0) {
      const owner = state.balls.find(b => b.uid === wj.ownerUid);
      const blastR = 1.8 * C;
      for (const u of getEnemyUnits(wj.team)) {
        if (dist(wj.tx, wj.ty, u.x, u.y) <= blastR + u.radius) {
          applyDamage(u, 9, { sourceTeam: wj.team, sourceUnit: owner, isSpell: true, color: '#d97706' });
          if (u.jiuDotTimer > 0 || u.jiuSlowTimer > 0) {
            u.jiuDotTimer = (u.jiuDotTimer || 0) + 2.0;
            u.jiuSlowTimer = (u.jiuSlowTimer || 0) + 2.0;
          } else {
            u.jiuDotTimer = 3.3;
            u.jiuDotTick = 1.0;
            u.jiuSlowTimer = 3.3;
          }
          u.jiuDotSourceTeam = wj.team;
          u.jiuDotSourceUnit = owner;
          spawnParticles(u.x, u.y, '#fbbf24', 8);
        }
      }
      if (owner && owner.hp > 0) {
        if (!owner.offField && dist(wj.tx, wj.ty, owner.x, owner.y) <= blastR + owner.radius) {
          applyHeal(owner, 5, '#fbbf24');
          addFloatText(owner.x, owner.y - owner.radius - 8, '醉香回血 +5', '#fde68a');
        }
        owner.jiuThrowCd = 3.0;
        if (owner.jiuStacks > 0 && Math.random() < (0.5 + owner.jiuStacks * 0.05)) {
          const enemies = getEnemyChars(owner.team);
          if (enemies.length > 0) {
            owner.jiuStacks -= 1;
            const target = enemies[Math.floor(Math.random() * enemies.length)];
            const rAng = Math.random() * Math.PI * 2;
            const rDist = Math.sqrt(Math.random()) * 2.0 * C;
            const margin = 0.35 * C;
            const ntx = Math.max(margin, Math.min(S - margin, target.x + Math.cos(rAng) * rDist));
            const nty = Math.max(margin, Math.min(S - margin, target.y + Math.sin(rAng) * rDist));
            const flyDist = dist(owner.x, owner.y, ntx, nty);
            const flyDur = Math.max(0.2, Math.min(0.9, 0.2 + (flyDist / S) * 0.7));
            state.wineJars.push({
              uid: uid(), ownerUid: owner.uid, team: owner.team,
              sx: owner.x, sy: owner.y, tx: ntx, ty: nty, timer: flyDur, dur: flyDur
            });
            addFloatText(owner.x, owner.y - owner.radius - 18, '连投酒坛!', '#fbbf24');
          }
        }
      }
      spawnShockwave(wj.tx, wj.ty, blastR, '#d97706', 0.34, 2.8);
      spawnParticles(wj.tx, wj.ty, '#f59e0b', 16);
      SFX.char('jiuniangzi', 'jar');
      state.wineJars.splice(i, 1);
    }
  }

  // 20. Twin Left Accelerating Lasers
  for (let i = state.twinLasers.length - 1; i >= 0; i--) {
    const l = state.twinLasers[i];
    const owner = state.balls.find(b => b.uid === l.ownerUid && b.hp > 0);
    if (!l.done) {
      if (owner && !owner.offField) owner.selfHaltTimer = Math.max(owner.selfHaltTimer, 0.08);
      l.speedCells += l.accelPerSec * dt;
      l.len += l.speedCells * C * dt;
      const dx = Math.cos(l.angle);
      const dy = Math.sin(l.angle);
      let tx = l.x + dx * l.len;
      let ty = l.y + dy * l.len;
      let hitWall = false;
      if (tx <= 0 || tx >= S || ty <= 0 || ty >= S) {
        // Clamp to exact wall intersection
        let tMax = l.len;
        if (dx < -1e-6) tMax = Math.min(tMax, (0 - l.x) / dx);
        else if (dx > 1e-6) tMax = Math.min(tMax, (S - l.x) / dx);
        if (dy < -1e-6) tMax = Math.min(tMax, (0 - l.y) / dy);
        else if (dy > 1e-6) tMax = Math.min(tMax, (S - l.y) / dy);
        l.len = Math.max(0, tMax);
        tx = l.x + dx * l.len;
        ty = l.y + dy * l.len;
        hitWall = true;
      }
      // Hit all enemy units intersecting laser segment
      for (const u of getEnemyUnits(l.team)) {
        if (l.hitSet.has(u.uid)) continue;
        const dSeg = distPointToSegment(u.x, u.y, l.x, l.y, tx, ty);
        if (dSeg <= u.radius + 0.16 * C) {
          l.hitSet.add(u.uid);
          applyDamage(u, 11.0, { sourceTeam: l.team, sourceUnit: owner, color: '#fbbf24' });
          spawnParticles(u.x, u.y, '#fde047', 10);
        }
      }
      if (hitWall) {
        l.done = true;
        l.fadeTimer = 0.24;
        spawnParticles(tx, ty, '#fbbf24', 10);
      }
    } else {
      l.fadeTimer -= dt;
      if (l.fadeTimer <= 0) state.twinLasers.splice(i, 1);
    }
  }

  // 21. Twin Duo Orbital Laser Zones (0.8s telegraph -> 8 dmg -> 3.0s moving 1.5 cells/s, 8 dmg / 0.8s)
  // Update Recoleta Phantom Knights & Manuscript Pages
  for (let i = state.phantomKnights.length - 1; i >= 0; i--) {
    const k = state.phantomKnights[i];
    const owner = state.balls.find(b => b.uid === k.ownerUid) || null;
    if (k.phase === 'dash') {
      const step = Math.min(k.speed * dt, Math.max(0, k.maxDist - k.traveled));
      const nx = k.x + Math.cos(k.angle) * step;
      const ny = k.y + Math.sin(k.angle) * step;
      let hitWall = false;
      for (const w of state.lorenzWalls) {
        if (w.phaseTimer > 0 || w.ownerUid === k.ownerUid) continue;
        if (distPointToSegment(nx, ny, w.x1, w.y1, w.x2, w.y2) <= k.radius + 4) {
          hitWall = true;
          break;
        }
      }
      if (nx - k.radius < 0 || nx + k.radius > S || ny - k.radius < 0 || ny + k.radius > S) {
        hitWall = true;
      }
      k.x = Math.max(k.radius, Math.min(S - k.radius, nx));
      k.y = Math.max(k.radius, Math.min(S - k.radius, ny));
      k.traveled += step;

      for (const u of getEnemyUnits(k.team)) {
        const immune = !!(u.ccImmune || (u.ccImmuneTimer || 0) > 0);
        if (immune) {
          k.pulledUids.delete(u.uid);
          continue;
        }
        if (!k.pulledUids.has(u.uid) && dist(u.x, u.y, k.x, k.y) <= u.radius + k.radius + 0.18 * C) {
          k.pulledUids.add(u.uid);
          spawnParticles(u.x, u.y, '#bef264', 4);
        }
        if (k.pulledUids.has(u.uid)) {
          const leadDist = k.radius + u.radius * 0.72;
          const tx = Math.max(u.radius + 2, Math.min(S - u.radius - 2, k.x + Math.cos(k.angle) * leadDist));
          const ty = Math.max(u.radius + 2, Math.min(S - u.radius - 2, k.y + Math.sin(k.angle) * leadDist));
          u.x = tx;
          u.y = ty;
          resolveSkillWallCollisions(u, 'vx', 'vy', { noCooperCounter: true });
        }
      }

      if (hitWall || k.traveled >= k.maxDist - 0.5) {
        // Forward cleave at endpoint: hit all pushed enemies + enemies in forward slash zone
        const slashCx = k.x + Math.cos(k.angle) * 0.65 * C;
        const slashCy = k.y + Math.sin(k.angle) * 0.65 * C;
        const hitDone = new Set();
        for (const u of getEnemyUnits(k.team)) {
          if (k.pulledUids.has(u.uid) || dist(u.x, u.y, slashCx, slashCy) <= u.radius + 1.15 * C) {
            if (!hitDone.has(u.uid)) {
              hitDone.add(u.uid);
              applyDamage(u, 11, { sourceTeam: k.team, sourceUnit: owner, color: '#bef264' });
              spawnParticles(u.x, u.y, '#a3e635', 9);
            }
          }
        }

        k.phase = 'slash';
        k.slashTimer = 0.24;
        spawnShockwave(k.x, k.y, C * 1.1, '#bef264', 0.26, 2.4);
        SFX.char('recoleta', 'charge');
      }
    } else {
      k.slashTimer -= dt;
      if (k.slashTimer <= 0) state.phantomKnights.splice(i, 1);
    }
  }

  for (let i = state.recoletaPages.length - 1; i >= 0; i--) {
    const pg = state.recoletaPages[i];
    let picked = false;
    for (const a of state.balls) {
      if (a.team !== pg.team || a.hp <= 0 || a.offField) continue;
      if (dist(a.x, a.y, pg.x, pg.y) <= a.radius + pg.radius + 0.08 * C) {
        refreshUnitSkillCooldown(a);
        spawnShockwave(a.x, a.y, C * 0.95, '#bef264', 0.3, 2.2);
        spawnParticles(pg.x, pg.y, '#fde047', 10);
        addFloatText(a.x, a.y - a.radius - 8, '书页·技能刷新!', '#bef264');
        const pgOwner = state.balls.find(bb => bb.uid === pg.ownerUid);
        if (pgOwner && pgOwner.hp > 0) pgOwner.recoletaPageTimer = 7.0;
        SFX.char('recoleta', 'quill');
        picked = true;
        break;
      }
    }
    if (picked) state.recoletaPages.splice(i, 1);
  }

  for (let i = state.twinOrbitalZones.length - 1; i >= 0; i--) {
    const z = state.twinOrbitalZones[i];
    const owner = state.balls.find(b => b.uid === z.ownerUid);
    if (z.beamFlash > 0) z.beamFlash = Math.max(0, z.beamFlash - dt);
    if (z.phase === 'telegraph') {
      z.timer -= dt;
      if (z.timer <= 0) {
        z.phase = 'active';
        z.timer = 3.0;
        z.tickTimer = 0.1;
        z.vfxTick = 0.4;
        z.beamFlash = 0.36;
        SFX.char('twins', 'duo');
        state.shakeTime = Math.max(state.shakeTime, 0.14);
        for (const u of getEnemyUnits(z.team)) {
          if (dist(z.x, z.y, u.x, u.y) <= z.radius + u.radius) {
            applyDamage(u, 1, { sourceTeam: z.team, sourceUnit: owner, color: '#ef4444' });
            spawnParticles(u.x, u.y, '#fbbf24', 5);
          }
        }
        spawnShockwave(z.x, z.y, z.radius, '#ef4444', 0.30, 2.8);
      }
    } else {
      z.timer -= dt;
      // Move toward nearest enemy char at 2.0 cells/s
      const opp = getNearestEnemyChar(z.x, z.y, z.team) || getNearestEnemyUnit(z.x, z.y, z.team);
      if (opp) {
        const d = dist(z.x, z.y, opp.x, opp.y);
        if (d > 2) {
          const step = Math.min(d, 2.0 * C * dt);
          z.x = Math.max(z.radius * 0.35, Math.min(S - z.radius * 0.35, z.x + ((opp.x - z.x) / d) * step));
          z.y = Math.max(z.radius * 0.35, Math.min(S - z.radius * 0.35, z.y + ((opp.y - z.y) / d) * step));
        }
      }
      z.beamFlash = Math.max(z.beamFlash, 0.18);
      z.tickTimer -= dt;
      while (z.tickTimer <= 0 && z.timer > 0) {
        z.tickTimer += 0.1;
        for (const u of getEnemyUnits(z.team)) {
          if (dist(z.x, z.y, u.x, u.y) <= z.radius + u.radius) {
            applyDamage(u, 1, { sourceTeam: z.team, sourceUnit: owner, color: '#ef4444' });
          }
        }
      }
      z.vfxTick = (z.vfxTick || 0) - dt;
      if (z.vfxTick <= 0 && z.timer > 0) {
        z.vfxTick = 0.4;
        spawnShockwave(z.x, z.y, z.radius, '#f59e0b', 0.24, 2.0);
      }
      if (z.timer <= 0) state.twinOrbitalZones.splice(i, 1);
    }
  }

  // Silver Eagle: Small Black Holes (hit enemy -> stop + 8 dmg; pull all enemies at 2.5 cells/s; stun enemies inside 1.75-cell range; explode after 2.0s for 15 dmg)
  for (let i = state.blackHoles.length - 1; i >= 0; i--) {
    const bh = state.blackHoles[i];
    const owner = state.balls.find(b => b.uid === bh.ownerUid);
    bh.spin = (bh.spin || 0) + dt * 6.5;
    if (!bh.stopped) {
      const dx = bh.vx * dt;
      const dy = bh.vy * dt;
      const stepLen = Math.hypot(dx, dy);
      if (stepLen > 0) {
        if (bh.traveled + stepLen >= bh.maxDist) {
          const rem = Math.max(0, bh.maxDist - bh.traveled);
          const ratio = rem / stepLen;
          bh.x += dx * ratio;
          bh.y += dy * ratio;
          bh.traveled = bh.maxDist;
          bh.stopped = true;
        } else {
          bh.x += dx;
          bh.y += dy;
          bh.traveled += stepLen;
        }
      }
      const margin = C * 0.35;
      if (bh.x <= margin || bh.x >= S - margin || bh.y <= margin || bh.y >= S - margin) {
        bh.x = Math.max(margin, Math.min(S - margin, bh.x));
        bh.y = Math.max(margin, Math.min(S - margin, bh.y));
        bh.stopped = true;
      }
      // Check impact against enemy units during flight (including exact arrival frame) -> stop early and deal 8 dmg
      const hitR = bh.coreRadius || 0.36 * C;
      for (const u of getEnemyUnits(bh.team)) {
        if (u.hp <= 0 || u.offField) continue;
        if (dist(bh.x, bh.y, u.x, u.y) <= hitR + u.radius) {
          bh.stopped = true;
          applyDamage(u, bh.hitDmg || 8, { sourceTeam: bh.team, sourceUnit: owner, color: '#10b981' });
          spawnParticles(u.x, u.y, '#34d399', 10);
          spawnShockwave(bh.x, bh.y, C * 0.75, '#6ee7b7', 0.22, 2.2);
          SFX.ballHit();
          break;
        }
      }
    }
    // Distance-based gravity pull (4.5 cells/s inside 1.75-cell blast radius, -0.9 cells/s per extra cell outside) & 1 dmg / 0.2s inside black hole (no stun)
    if (!bh.dotTimers) bh.dotTimers = {};
    for (const u of getEnemyUnits(bh.team)) {
      if (u.hp <= 0 || u.offField) continue;
      const pdx = bh.x - u.x;
      const pdy = bh.y - u.y;
      const pd = Math.hypot(pdx, pdy);
      if (!isCcImmune(u) && pd > 2) {
        const extraDist = Math.max(0, pd - bh.explodeRadius);
        const effPullSpeed = Math.max(1.0 * C, (bh.pullSpeed || 4.0 * C) - (bh.pullDecayRate ?? 1.0) * extraDist);
        if (effPullSpeed > 0) {
          const pullStep = Math.min(pd, effPullSpeed * dt);
          u.x = Math.max(u.radius + 2, Math.min(S - u.radius - 2, u.x + (pdx / pd) * pullStep));
          u.y = Math.max(u.radius + 2, Math.min(S - u.radius - 2, u.y + (pdy / pd) * pullStep));
          resolveSkillWallCollisions(u, 'vx', 'vy', { noCooperCounter: true });
        }
      }
      const inRange = dist(bh.x, bh.y, u.x, u.y) <= bh.explodeRadius + u.radius;
      if (inRange) {
        if (bh.dotTimers[u.uid] === undefined) bh.dotTimers[u.uid] = 0.2;
        bh.dotTimers[u.uid] -= dt;
        while (bh.dotTimers[u.uid] <= 0 && u.hp > 0) {
          bh.dotTimers[u.uid] += 0.2;
          applyDamage(u, 1, { sourceTeam: bh.team, sourceUnit: owner, color: '#34d399' });
        }
      } else if (bh.dotTimers[u.uid] !== undefined) {
        delete bh.dotTimers[u.uid];
      }
    }
    bh.life -= dt;
    if (bh.life <= 0) {
      for (const u of getEnemyUnits(bh.team)) {
        if (u.hp <= 0 || u.offField) continue;
        if (dist(bh.x, bh.y, u.x, u.y) <= bh.explodeRadius + u.radius) {
          applyDamage(u, bh.dmg, { sourceTeam: bh.team, sourceUnit: owner, color: '#10b981' });
          spawnParticles(u.x, u.y, '#34d399', 8);
        }
      }
      spawnShockwave(bh.x, bh.y, bh.explodeRadius, '#10b981', 0.36, 3.2);
      spawnShockwave(bh.x, bh.y, bh.explodeRadius * 0.6, '#a78bfa', 0.28, 2.2);
      spawnParticles(bh.x, bh.y, '#10b981', 20);
      spawnParticles(bh.x, bh.y, '#c4b5fd', 12);
      SFX.char('silver_eagle', 'collapse');
      state.shakeTime = Math.max(state.shakeTime, 0.14);
      state.blackHoles.splice(i, 1);
    }
  }

  // Nautika Ascended Sky Spears: arrive in 0.4s, explode in 0.8-cell radius for 8% Nautika max HP; each spear that hits heals Nautika 5% max HP
  for (let i = state.nautikaSkySpears.length - 1; i >= 0; i--) {
    const sp = state.nautikaSkySpears[i];
    sp.timer -= dt;
    if (sp.timer <= 0) {
      const owner = state.balls.find(b => b.uid === sp.ownerUid);
      const maxHpRef = owner ? owner.maxHp : 140;
      const blastDmg = maxHpRef * 0.025;
      let hitAny = false;
      for (const u of getEnemyUnits(sp.team)) {
        if (u.hp <= 0 || u.offField) continue;
        if (dist(sp.tx, sp.ty, u.x, u.y) <= sp.blastRadius + u.radius) {
          applyDamage(u, blastDmg, { sourceTeam: sp.team, sourceUnit: owner, color: '#e9d5ff' });
          spawnParticles(u.x, u.y, '#ffffff', 6);
          hitAny = true;
        }
      }
      if (hitAny && owner && owner.hp > 0) {
        applyHeal(owner, owner.maxHp * 0.04, '#c4b5fd', owner);
      }
      spawnShockwave(sp.tx, sp.ty, sp.blastRadius, '#a855f7', 0.30, 2.6);
      spawnShockwave(sp.tx, sp.ty, sp.blastRadius * 0.55, '#ffffff', 0.22, 2.0);
      spawnParticles(sp.tx, sp.ty, '#f5f3ff', 10);
      SFX.char('nautika', 'impact');
      state.nautikaSkySpears.splice(i, 1);
    }
  }

  // Igor Off-field Rocket Barrage: arrive in 0.7s, explode in 1.5-cell radius for 7 dmg
  for (let i = state.igorRockets.length - 1; i >= 0; i--) {
    const rk = state.igorRockets[i];
    rk.timer -= dt;
    if (rk.timer <= 0) {
      const owner = state.balls.find(b => b.uid === rk.ownerUid);
      for (const u of getEnemyUnits(rk.team)) {
        if (u.hp <= 0 || u.offField) continue;
        if (dist(rk.tx, rk.ty, u.x, u.y) <= rk.blastRadius + u.radius) {
          applyDamage(u, rk.dmg || 7, { sourceTeam: rk.team, sourceUnit: owner, isSpell: true, color: '#f97316' });
          spawnParticles(u.x, u.y, '#fed7aa', 6);
        }
      }
      spawnShockwave(rk.tx, rk.ty, rk.blastRadius, '#f97316', 0.30, 2.5);
      spawnShockwave(rk.tx, rk.ty, rk.blastRadius * 0.5, '#fef08a', 0.20, 1.8);
      spawnParticles(rk.tx, rk.ty, '#fb923c', 12);
      triggerShake(0.06, 2.5);
      SFX.char('igor', 'rocket');
      state.igorRockets.splice(i, 1);
    }
  }

  // Narcissus: Water Pools (radius 1.5 cells, 3.0s duration; ally entry 1 heal + 1 heal & +0.5s ripple every 0.8s; enemy entry 1 dmg + 1 dmg every 0.8s; pauses ripple countdown)
  for (const u of getAllActiveUnits()) {
    u.inNarcissusPool = false;
  }
  for (let i = state.narcissusPools.length - 1; i >= 0; i--) {
    const pl = state.narcissusPools[i];
    const owner = state.balls.find(b => b.uid === pl.ownerUid);
    if (!pl.unitTimers) pl.unitTimers = {};

    // Ally units (balls + summons of same team)
    const allies = state.balls.filter(u => u.team === pl.team && u.hp > 0 && !u.offField)
      .concat(state.summons.filter(s => s.team === pl.team && s.hp > 0));
    for (const u of allies) {
      if (dist(pl.x, pl.y, u.x, u.y) <= pl.radius + u.radius) {
        u.inNarcissusPool = true;
        if (pl.unitTimers[u.uid] === undefined) {
          applyHeal(u, 1, '#5eead4', owner);
          pl.unitTimers[u.uid] = 1.2;
        } else {
          pl.unitTimers[u.uid] -= dt;
          while (pl.unitTimers[u.uid] <= 0 && u.hp > 0) {
            pl.unitTimers[u.uid] += 1.2;
            applyHeal(u, 1, '#5eead4', owner);
            u.rippleTimer = (u.rippleTimer || 0) + 1.0;
          }
        }
      } else if (pl.unitTimers[u.uid] !== undefined) {
        delete pl.unitTimers[u.uid];
      }
    }

    // Enemy units
    for (const u of getEnemyUnits(pl.team)) {
      if (u.hp <= 0 || u.offField) continue;
      if (dist(pl.x, pl.y, u.x, u.y) <= pl.radius + u.radius) {
        if (pl.unitTimers[u.uid] === undefined) {
          applyDamage(u, 1, { sourceTeam: pl.team, sourceUnit: owner, color: '#2dd4bf', isDot: true });
          pl.unitTimers[u.uid] = 0.5;
        } else {
          pl.unitTimers[u.uid] -= dt;
          while (pl.unitTimers[u.uid] <= 0 && u.hp > 0) {
            pl.unitTimers[u.uid] += 0.5;
            applyDamage(u, 1, { sourceTeam: pl.team, sourceUnit: owner, color: '#2dd4bf', isDot: true });
          }
        }
      } else if (pl.unitTimers[u.uid] !== undefined) {
        delete pl.unitTimers[u.uid];
      }
    }

    pl.life -= dt;
    if (pl.life <= 0) state.narcissusPools.splice(i, 1);
  }
  if (state.spatialRifts && state.spatialRifts.length > 0) {
    for (let i = state.spatialRifts.length - 1; i >= 0; i--) {
      state.spatialRifts[i].life -= dt;
      if (state.spatialRifts[i].life <= 0) state.spatialRifts.splice(i, 1);
    }
  }

  // Narcissus: Expanding Water Ripples (0 -> 2.0 cells in 0.5s, lingers 0.25s; +7 heal & 4.0s ripple to allies, 7 dmg to enemies)
  for (let i = state.narcissusRipples.length - 1; i >= 0; i--) {
    const rp = state.narcissusRipples[i];
    const owner = state.balls.find(b => b.uid === rp.ownerUid);
    rp.age += dt;
    const totalDur = (rp.expandDur || 0.5) + (rp.lingerDur || 0.25);
    const curR = rp.age < (rp.expandDur || 0.5)
      ? (rp.age / (rp.expandDur || 0.5)) * rp.maxRadius
      : rp.maxRadius;

    // Ally characters hit by ripple
    for (const u of state.balls) {
      if (u.team !== rp.team || u.hp <= 0 || u.offField) continue;
      if (!rp.hitUids.has(u.uid) && dist(rp.x, rp.y, u.x, u.y) <= curR + u.radius) {
        rp.hitUids.add(u.uid);
        applyHeal(u, 9, '#2dd4bf', owner);
        u.rippleTimer = Math.max(u.rippleTimer || 0, 4.0);
        spawnParticles(u.x, u.y, '#99f6e4', 6);
      }
    }
    // Enemy units hit by ripple
    for (const u of getEnemyUnits(rp.team)) {
      if (u.hp <= 0 || u.offField) continue;
      if (!rp.hitUids.has(u.uid) && dist(rp.x, rp.y, u.x, u.y) <= curR + u.radius) {
        rp.hitUids.add(u.uid);
        applyDamage(u, 9, { sourceTeam: rp.team, sourceUnit: owner, color: '#2dd4bf' });
        spawnParticles(u.x, u.y, '#5eead4', 6);
      }
    }

    if (rp.age >= totalDur) state.narcissusRipples.splice(i, 1);
  }
  for (let i = (state.sonettoDomains || []).length - 1; i >= 0; i--) {
    state.sonettoDomains[i].life -= dt;
    if (state.sonettoDomains[i].life <= 0) state.sonettoDomains.splice(i, 1);
  }
  for (let i = (state.sonettoBeams || []).length - 1; i >= 0; i--) {
    state.sonettoBeams[i].life -= dt;
    if (state.sonettoBeams[i].life <= 0) state.sonettoBeams.splice(i, 1);
  }
}



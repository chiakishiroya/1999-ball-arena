/* === MODULE: ROSTER DATA (50 Playable Characters + Summons) === */
const COVER_POSTER_SRC = "./assets/images/cover-poster.webp";
const COVER_POSTER_WIDE_SRC = "./assets/images/cover-poster-wide.webp";

function getActiveCoverPosterSrc() {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    if (window.matchMedia('(min-width: 821px) and (orientation: landscape)').matches) {
      return COVER_POSTER_WIDE_SRC;
    }
  }
  return COVER_POSTER_SRC;
}
const AVATARS = {
  "nautika": "./assets/images/skins/avatars/nautika/312001_p.webp",
  "beryl": "./assets/images/skins/avatars/beryl/313401_p.webp",
  "aknight": "./assets/images/skins/avatars/aknight/300701_p.webp",
  "sotheby": "./assets/images/skins/avatars/sotheby/300901_p.webp",
  "druvis": "./assets/images/skins/avatars/druvis/300301_p.webp",
  "char37": "./assets/images/skins/avatars/char37/306601_p.webp",
  "lucy": "./assets/images/skins/avatars/lucy/308601_p.webp",
  "isolde": "./assets/images/skins/avatars/isolde/308101_p.webp",
  "rhiannon": "./assets/images/skins/avatars/rhiannon/314601_p.webp",
  "charJ": "./assets/images/skins/avatars/charJ/309401_p.webp",
  "ulrich": "./assets/images/skins/avatars/ulrich/310701_p.webp",
  "corvus": "./assets/images/skins/avatars/corvus/313201_p.webp",
  "semmelweis": "./assets/images/skins/avatars/semmelweis/308801_p.webp",
  "greyblue": "./assets/images/skins/avatars/greyblue/313501_p.webp",
  "enigma": "./assets/images/skins/avatars/enigma/314301_p.webp",
  "mercuria": "./assets/images/skins/avatars/mercuria/309501_p.webp",
  "hedone": "./assets/images/skins/avatars/hedone/315601_p.webp",
  "spathodea": "./assets/images/skins/avatars/spathodea/307301_p.webp",
  "kakania": "./assets/images/skins/avatars/kakania/308001_p.webp",
  "hissabeth": "./assets/images/skins/avatars/hissabeth/311601_p.webp",
  "peshta": "./assets/images/skins/avatars/peshta/315901_p.webp",
  "rubuska": "./assets/images/skins/avatars/rubuska/312501_p.webp",
  "charon": "./assets/images/skins/avatars/charon/312801_p.webp",
  "lorenz": "./assets/images/skins/avatars/lorenz/313901_p.webp",
  "voyager": "./assets/images/skins/avatars/voyager/304801_p.webp",
  "marianna": "./assets/images/skins/avatars/marianna/312601_p.webp",
  "drake": "./assets/images/skins/avatars/drake/315801_p.webp",
  "marcus": "./assets/images/skins/avatars/marcus/306501_p.webp",
  "chengheguang": "./assets/images/skins/avatars/chengheguang/313701_p.webp",
  "aisling": "./assets/images/skins/avatars/aisling/316101_p.webp",
  "cooper": "./assets/images/skins/avatars/cooper/311701_p.webp",
  "bozeti": "./assets/images/skins/avatars/bozeti/316701_p.webp",
  "charlie": "./assets/images/skins/avatars/charlie/301701_p.webp",
  "liangyue": "./assets/images/skins/avatars/liangyue/311001_p.webp",
  "lusijian": "./assets/images/skins/avatars/lusijian/314101_p.webp",
  "evelyn": "./assets/images/skins/avatars/evelyn/316001_p.webp",
  "jiuniangzi": "./assets/images/skins/avatars/jiuniangzi/308301_p.webp",
  "dikke": "./assets/images/skins/avatars/dikke/302201_p.webp",
  "twins": "./assets/images/skins/avatars/twins/314901_p.webp",
  "twins_left": "./assets/images/skins/avatars/twins/314901_p_left.webp",
  "twins_right": "./assets/images/skins/avatars/twins/314901_p_right.webp",
  "marsha": "./assets/images/skins/avatars/marsha/312701_p.webp",
  "recoleta": "./assets/images/skins/avatars/recoleta/311401_p.webp",
  "silver_eagle": "./assets/images/skins/avatars/silver_eagle/315401_p.webp",
  "narcissus": "./assets/images/skins/avatars/narcissus/315701_p.webp",
  "igor": "./assets/images/skins/avatars/igor/309201_p.webp",
  "medpocket": "./assets/images/skins/avatars/medpocket/304701_p.webp",
  "moldir": "./assets/images/skins/avatars/moldir/312101_p.webp",
  "nameless": "./assets/images/skins/avatars/nameless/314701_p.webp",
  "echosong": "./assets/images/skins/avatars/echosong/314501_p.webp",
  "bkornblume": "./assets/images/skins/avatars/bkornblume/302001_p.webp",
  "sonetto": "./assets/images/skins/avatars/sonetto/302301_p.webp",
  "glyndwr": "./assets/images/original/avatars/glyndwr.webp",
  "mud_golem": "./assets/images/original/avatars/mud_golem.webp",
  "training_dummy": "./assets/images/original/avatars/training_dummy.webp"
};

const FULL_ART = {
  "aisling": "./assets/images/skins/full_art/aisling/316101_p.webp",
  "aknight": "./assets/images/skins/full_art/aknight/300701_p.webp",
  "beryl": "./assets/images/skins/full_art/beryl/313401_p.webp",
  "bkornblume": "./assets/images/skins/full_art/bkornblume/302001_p.webp",
  "bozeti": "./assets/images/skins/full_art/bozeti/316701_p.webp",
  "char37": "./assets/images/skins/full_art/char37/306601_p.webp",
  "charJ": "./assets/images/skins/full_art/charJ/309401_p.webp",
  "charlie": "./assets/images/skins/full_art/charlie/301701_p.webp",
  "charon": "./assets/images/skins/full_art/charon/312801_p.webp",
  "chengheguang": "./assets/images/skins/full_art/chengheguang/313701_p.webp",
  "cooper": "./assets/images/skins/full_art/cooper/311701_p.webp",
  "corvus": "./assets/images/skins/full_art/corvus/313201_p.webp",
  "dikke": "./assets/images/skins/full_art/dikke/302201_p.webp",
  "drake": "./assets/images/skins/full_art/drake/315801_p.webp",
  "druvis": "./assets/images/skins/full_art/druvis/300301_p.webp",
  "echosong": "./assets/images/skins/full_art/echosong/314501_p.webp",
  "enigma": "./assets/images/skins/full_art/enigma/314301_p.webp",
  "evelyn": "./assets/images/skins/full_art/evelyn/316001_p.webp",
  "greyblue": "./assets/images/skins/full_art/greyblue/313501_p.webp",
  "hedone": "./assets/images/skins/full_art/hedone/315601_p.webp",
  "hissabeth": "./assets/images/skins/full_art/hissabeth/311601_p.webp",
  "igor": "./assets/images/skins/full_art/igor/309201_p.webp",
  "isolde": "./assets/images/skins/full_art/isolde/308101_p.webp",
  "jiuniangzi": "./assets/images/skins/full_art/jiuniangzi/308301_p.webp",
  "kakania": "./assets/images/skins/full_art/kakania/308001_p.webp",
  "liangyue": "./assets/images/skins/full_art/liangyue/311001_p.webp",
  "lorenz": "./assets/images/skins/full_art/lorenz/313901_p.webp",
  "lucy": "./assets/images/skins/full_art/lucy/308601_p.webp",
  "lusijian": "./assets/images/skins/full_art/lusijian/314101_p.webp",
  "marcus": "./assets/images/skins/full_art/marcus/306501_p.webp",
  "marianna": "./assets/images/skins/full_art/marianna/312601_p.webp",
  "marsha": "./assets/images/skins/full_art/marsha/312701_p.webp",
  "medpocket": "./assets/images/skins/full_art/medpocket/304701_p.webp",
  "mercuria": "./assets/images/skins/full_art/mercuria/309501_p.webp",
  "moldir": "./assets/images/skins/full_art/moldir/312101_p.webp",
  "nameless": "./assets/images/skins/full_art/nameless/314701_p.webp",
  "narcissus": "./assets/images/skins/full_art/narcissus/315701_p.webp",
  "nautika": "./assets/images/skins/full_art/nautika/312001_p.webp",
  "peshta": "./assets/images/skins/full_art/peshta/315901_p.webp",
  "recoleta": "./assets/images/skins/full_art/recoleta/311401_p.webp",
  "rhiannon": "./assets/images/skins/full_art/rhiannon/314601_p.webp",
  "rubuska": "./assets/images/skins/full_art/rubuska/312501_p.webp",
  "semmelweis": "./assets/images/skins/full_art/semmelweis/308801_p.webp",
  "silver_eagle": "./assets/images/skins/full_art/silver_eagle/315401_p.webp",
  "sonetto": "./assets/images/skins/full_art/sonetto/302301_p.webp",
  "sotheby": "./assets/images/skins/full_art/sotheby/300901_p.webp",
  "spathodea": "./assets/images/skins/full_art/spathodea/307301_p.webp",
  "twins": "./assets/images/skins/full_art/twins/314901_p.webp",
  "twins_left": "./assets/images/skins/full_art/twins/314901_p.webp",
  "twins_right": "./assets/images/skins/full_art/twins/314901_p.webp",
  "ulrich": "./assets/images/skins/full_art/ulrich/310701_p.webp",
  "voyager": "./assets/images/skins/full_art/voyager/304801_p.webp"
};

// Strictly 0-digit shortSkill (no Arabic digits, no Chinese numerals)
const CHARACTERS = [
  {
    id: 'nautika', name: '诺蒂卡', tag: '薪血光矛', hp: 140, collisionDmg: 7, speedCells: 3.5, accent: '#38bdf8',
    shortSkill: '自损积攒薪血并凭攻防提升体力上限，满层射出光矛，周期升空无敌离场倾泻光矛群。',
    detailSkill: '【薪血与成长】若当前体力大于体力上限的 15%，每 0.5 秒流失 1 点体力；每累计流失 6 点体力获得 1 点薪血（上限 24 点）；每秒自动获得 2 点体力上限，每次造成或受到伤害时额外获得 4 点体力上限（合计至多获得 60 点）。【薪血光矛】每累计获得 5 点薪血后，先锁定最近敌方方向并等待 0.12 秒后（期间方向不变）流失 7% 最大体力并朝该方向射出 1 根白色光矛（长度 1.2 格、飞行弹幕、8.0 格/秒），命中造成最大体力值 7% 的伤害。【升空齐射】每隔 12.0 秒消耗全部薪血升空（期间离场、不存在碰撞体积且不会被锁定），依次发射与消耗薪血数量相同的光矛（初始发射间隔 0.5 秒，每发射 1 根降低 0.05 秒，射出 7 根后达到最快 0.15 秒/根；每次射出光矛时恢复 1 点体力）：每根朝随机敌方单位所在位置 1.6 格内一处发射，0.33 秒后到达目的地并爆炸，对 0.8 格内所有敌方单位造成 2.5% 诺蒂卡最大生命值的伤害；每命中 1 根，诺蒂卡恢复 4% 最大生命的体力。'
  },
  {
    id: 'beryl', name: '贝丽尔', tag: '晶石法阵', hp: 90, collisionDmg: 8, speedCells: 4.5, accent: '#a78bfa',
    shortSkill: '周期凝聚环绕自身的彩晶，发射受晶石增益的弹幕并在累计伤害后引爆法阵。',
    detailSkill: '【环绕晶石】每隔 2.7 秒在自身周围生成 1 颗环绕宝石（绿、蓝、紫概率各约 33%，最多 4 颗，超出时最早生成的宝石消失）。【晶石弹幕】每隔 3.2 秒朝最近敌方发射 1 颗速度 7.0 格/秒、伤害 6.0 点的飞行弹幕宝石：存在蓝色宝石时改为穿透且不可被阻挡的特殊飞行弹幕并获得 1 次基础撞墙弹射，每颗蓝宝石额外提供 1 次弹射（4 颗蓝宝石弹射 5 次）；存在紫色宝石时，大宝石每飞行 1.5 格、每次弹射及每次命中敌方时均向随机方向射出 1 颗 1/3 体积、50% 伤害、飞距 1.5 格的飞行小宝石，每颗紫宝石独立提供 25% 概率额外射出 1 颗；存在绿色宝石时获得 10°/秒基础追踪转向（对紫宝石射出的小宝石同样生效）与 +1 点大宝石伤害，每颗绿宝石额外提供 +15°/秒转向速率与 +1 点大宝石伤害。【在劫难逃】贝丽尔每累计造成 25 点伤害，在最近敌方角色所在格 1 格内生成直径 2.5 格（半径 1.25 格）、0.5 秒后引爆造成 10 点伤害的法阵。'
  },
  {
    id: 'aknight', name: '未锈铠', tag: '蓄力斩击', hp: 120, collisionDmg: 12, speedCells: 4.5, accent: '#e2b86b',
    shortSkill: '持续蓄力强化威力与击退，敌方近身时立即挥出重击斩击。',
    detailSkill: '冷却 5 秒后进入蓄力（最多 8 秒），随蓄力时间将斩击伤害由 1 倍碰撞伤害提升至 2.5 倍、击退距离由 2 格提升至 5 格；敌方进入 1 格范围内时立即挥出斩击。'
  },
  {
    id: 'sotheby', name: '苏芙比', tag: '药剂毒愈', hp: 100, collisionDmg: 8, speedCells: 3.75, accent: '#34d399',
    shortSkill: '向随机落点投掷爆裂药剂，持续毒蚀敌方并为己方恢复生命。',
    detailSkill: '冷却 3 秒：向场地随机点投掷药剂（6.5 格/秒，大小约为 1/4 格，为特殊飞行弹幕），抵达时或发生碰撞或被阻挡会爆裂，并生成半径 1.1 格、持续 5 秒的药剂池。爆裂时处于药剂池中的敌方单位立即造成 7 点伤害，友方单位立即造成 7 点治疗；处于池内及离开后 1.5 秒内，敌方单位每 0.3 秒受 1 点毒伤，自身或友方单位每 0.75 秒恢复 1 点生命。'
  },
  {
    id: 'druvis', name: '槲寄生', tag: '追踪藤蔓', hp: 125, collisionDmg: 8, speedCells: 3.0, accent: '#22c55e',
    shortSkill: '停步免控并延伸追踪藤蔓，缠住敌方后令其眩晕并持续受损。',
    detailSkill: '冷却 6 秒（藤蔓存在期间不计时）：停步 3.5 秒并获得 50% 减伤与免控，从自身延伸出延长速度为 5 格/秒的追踪藤蔓（每秒至多朝最近的敌方角色转向 75°，撞墙反弹）；命中敌方角色后，在剩余持续时间内令其眩晕并每 0.1 秒造成 1 点伤害。'
  },
  {
    id: 'char37', name: '37', tag: '几何弹幕', hp: 111, collisionDmg: 7, speedCells: 4.5, accent: '#7dd3fc',
    shortSkill: '高频发射可反弹的几何棱体，周期性朝敌方射出巨型瞄准棱体。',
    detailSkill: '冷却 1.1 秒：向随机方向发射 1/4 大小的高速小三角（6.5 格/秒，7 点伤害，特殊飞行弹幕：可撞墙反弹 2 次）；每第 5 次施放改为瞄准敌方发射完整尺寸大三角（1 格大小，14 点伤害，特殊飞行弹幕：可撞墙反弹 2 次，6.5 格/秒）。'
  },
  {
    id: 'lucy', name: '露西', tag: '电球反击', hp: 125, collisionDmg: 11, speedCells: 3.25, accent: '#38bdf8',
    shortSkill: '持续蓄积闪电球，遭受碰撞后短暂停步并将全部闪电向周围齐射。',
    detailSkill: '每 0.7 秒蓄积 1 枚闪电球；受到碰撞伤害时立即额外获得 5 枚闪电球并停步 0.8 秒，随后将全部闪电球向随机方向齐射（呈现闪电形状，长 0.6 格，宽 0.3 格，速度 3 格/秒，每枚 5 点伤害，特殊飞行弹幕：可撞墙反弹 1 次）。当生命首次降至 20 或以下时，会立即发射当前储存的全部闪电球并进入过载状态：此后每 0.7 秒蓄力完成的闪电球会直接发射而不再储存，且此状态下受到碰撞伤害时会直接瞬发 5 枚闪电球。'
  },
  {
    id: 'isolde', name: '伊索尔德', tag: '缩圈灼烧', hp: 125, collisionDmg: 10, speedCells: 3.0, accent: '#f97316',
    shortSkill: '开局布设场地安全圈，敌方触碰圈外红区将受灼烧并令安全圈收缩。',
    detailSkill: '开局生成初始半径 4 格的场地安全圈（2v2 半径 5 格），圈外为持续燃烧区域；敌方单位边缘进入圈外红区时及此后每 0.2 秒受到 1 点伤害，并将安全圈半径缩小 0.01 格；伊索尔德自身处于圈外红区时同样会定时令安全圈缩小（不伤及自身）。'
  },
  {
    id: 'rhiannon', name: '小瑞安侬', tag: '召唤冲锋', hp: 100, collisionDmg: 8, speedCells: 4.0, accent: '#2dd4bf',
    shortSkill: '开局召唤格林杜尔提供光环增益，周期性指挥其免伤冲锋撞击敌方。',
    detailSkill: '开局召唤格林杜尔（友方召唤物，40 生命、3.5 格/秒、6 碰撞伤害，每 0.75 秒自愈 1 点生命）。格林杜尔周围存在半径 1.5 格光环，赋予己方除自己以外单位每 0.75 秒回 1 血、+4 碰撞伤害与 +0.25 格/秒移速的增益效果（离开光环后持续 3 秒）。小瑞安侬每 6 秒指挥格林杜尔停步 0.75 秒蓄力后，以 7 格/秒的速度免伤直线冲锋至冲锋开始时最近敌方所在的位置（冲锋前预览冲刺路径与抵达后的伤害范围圈，冲锋中途不追踪转向；中途撞击敌方单位造成 8 伤并击退 2 格，抵达时对 1.5 格内造成 12 伤）。格林杜尔阵亡 15 秒后会在小瑞安侬身旁复活并恢复 50% 生命。'
  },
  {
    id: 'charJ', name: 'J', tag: '举剑反斩', hp: 125, collisionDmg: 8, speedCells: 4.0, accent: '#ef4444',
    shortSkill: '周期停步举剑格挡，受击后短暂蓄力高速突进，遇敌近身即挥出大剑劈砍伤敌获甲。',
    detailSkill: '每隔 5.0 秒进入 2.0 秒的停步举剑格挡状态并立即获得 9 点护甲（举剑与反击期间均拥有 30% 伤害减免），掏出宽度为 1.7 格的大剑横置在角色前方。格挡期间每次受到大于 1 点的伤害均可触发反击（若场上暂无敌方目标，连续承受多次场外攻击也仅保留 1 次反击，待敌方回场后触发）；若整次格挡期间未触发过反击，则在格挡结束时保底触发 1 次反击。反击时退出格挡状态，面朝最近的敌方方向蓄力 0.3 秒后以 1.5 倍基础移速向该方向直线移动，碰到墙体或敌方进入 1.7 格内时停止；若此时 1.7 格内存在敌方，则面朝该敌方进行 0.2 秒 180° 大剑劈砍（命中造成 9 点伤害与 4 点护甲，受击触发的反击命中还会增加 0.5 秒当前格挡时间并降低下一次格挡 0.5 秒冷却，保底反击不减少冷却），随后结束本次反击（若仍有剩余格挡时间则继续格挡，保底反击完成后直接进入冷却）。'
  },
  {
    id: 'ulrich', name: '乌尔里希', tag: '炮台阵地', hp: 100, collisionDmg: 8, speedCells: 3.75, accent: '#eab308',
    shortSkill: '持续在场内架设免疫弹幕的分析仪炮台，自动向附近敌方发射闪电。',
    detailSkill: '开局召唤 1 座分析仪炮台，此后每 5 秒部署 1 座（不会移动，场上最多 4 座，每座 1 点生命，免疫弹幕伤害）；乌尔里希自身周围 2.5 格内存在电场，处于电场内的己方炮台无法被破坏。每座炮台每 1.3 秒向最近的敌方角色发射 1 发 5 格/秒、造成 9 点伤害的闪电弹幕（飞行弹幕，长 0.6 格，宽 0.3 格）。'
  },
  {
    id: 'corvus', name: '告死鸟', tag: '电链牵引', hp: 125, collisionDmg: 10, speedCells: 4.5, accent: '#38bdf8',
    shortSkill: '靠近敌方时建立持续牵引的闪电链，连接越久电击伤害越高。',
    detailSkill: '冷却 7 秒（断链后开始计时）：敌方角色进入 1.5 格内时牵引闪电链（超出 2.0 格断开）。连接期间获得免疫控制效果并以 1.8 格/秒面朝敌方角色移动，且追踪期间无碰撞体积、不会造成或受到碰撞伤害，链接建立时立即造成一次伤害，此后每 0.4 秒电击一次，初始造成 3 点伤害，每累计造成 3 次电击伤害便使后续电击伤害 +1。'
  },
  {
    id: 'semmelweis', name: '塞梅尔维斯', tag: '血域扑击', hp: 150, collisionDmg: 10, speedCells: 3.3, accent: '#dc2626',
    shortSkill: '身周血域持续吸取敌方生命，空域自损蓄满后发动免碰撞高速扑击。',
    detailSkill: '以自身为中心持续生成半径 1.75 格的血域。区域内有敌方单位时立即吸取其 1 点生命，此后每 0.65 秒吸取 1 点；区域内无敌方单位时每 0.65 秒流失 1 点生命。累计流失 10 点后蓄力 0.1 秒发动 6 格/秒转向扑击（每秒至多朝最近的敌方转向 35°，最长 2.5 秒、撞墙反弹且免受自身碰撞伤害），撞击敌方角色会吸取 10 点生命。'
  },
  {
    id: 'greyblue', name: '灰调蓝', tag: '环场火龙', hp: 110, collisionDmg: 9, speedCells: 3.75, accent: '#60a5fa',
    shortSkill: '本体持续发射蓝色电球，周期性免控高速环场并交替连射电球与火球。',
    detailSkill: '本体每 2 秒朝最近的敌方角色发射 1 枚大小为 1/4 格的蓝色电球（7.5 格/秒，6 点伤害，飞行弹幕）。冷却 11 秒：先免控快速移动至距离自身最近的场地边缘，随后以 6 格/秒免控沿该边环绕场地一圈，期间射速大幅提升至每 0.3 秒 1 发，并交替发射蓝色电球与火球（电球与火球性质一致）。'
  },
  {
    id: 'enigma', name: '哑谜', tag: '循环壁障', hp: 110, collisionDmg: 10, speedCells: 3.75, accent: '#38bdf8',
    shortSkill: '展开棱晶电盾为自身与友方承伤并周期电击近敌，叠满循环链释放连锁闪电并回盾。',
    detailSkill: '【六边形壁障】自身周围展开每条边长 0.5 格的六边形电盾，初始提供 30.0 点壁障护盾（上限 30 点），壁障存在期间哑谜会为友方角色承受全部伤害；壁障每 10.0 秒恢复 5 点。【近距电击】每隔 3.0 秒以单股闪电电击 2.5 格内所有敌方单位，造成 5.0 点伤害（仅命中敌方时获得 1 层循环链）。【循环链】每 5.0 秒自动获得 1 层循环链，壁障每累计受到 5 点伤害也获得 1 层；叠满 5 层时释放双股闪电攻击 2.5 格内所有敌方单位并造成 7.0 点伤害，随后回复 5 点壁障护盾。'
  },
  {
    id: 'mercuria', name: '环状水星', tag: '星体护航', hp: 100, collisionDmg: 8, speedCells: 3.75, accent: '#c4b5fd',
    shortSkill: '持续生成环绕自身的星体，既能拦截敌方弹幕也可撞击敌方碎裂伤敌。',
    detailSkill: '开局拥有 1 颗环绕星体，每 2.5 秒生成 1 颗（最多 4 颗），星体固定均匀排布形成对应正多边形（2 颗对角、3 颗正三角形、4 颗正方形）。大小 1/4 格，星体以 1.5 格半径、180°/秒环绕自身，可阻挡飞行弹幕（阻挡后不会碎裂），或在撞击敌方角色时碎裂，对其造成 10 点伤害并令其眩晕 0.2 秒。'
  },
  {
    id: 'hedone', name: '赫多涅', tag: '燃箭爆破', hp: 110, collisionDmg: 7, speedCells: 4.5, accent: '#f43f5e',
    shortSkill: '周期性射出留驻火径的燃烧箭，蓄满轮次后同时引爆场上所有箭矢。',
    detailSkill: '每 2.25 秒朝最近的敌方角色发射 1 支 8 格/秒的燃烧箭（特殊飞行弹幕，最远飞出 7 格，撞墙或敌方不会消失，停驻在原地，碰到敌方造成 9 伤与 2.5 秒燃烧，沿途留下 2 秒火径）。每第 4 次施放会在 0.25 秒后引爆场上所有己方箭矢，对每只箭矢半径 1.5 格内造成 10 点伤害并留下 2 秒燃烧火域；火径与火域进入会燃烧 1.5 秒（立即受 1 伤并每 0.5 秒受 1 伤）。'
  },
  {
    id: 'spathodea', name: '可燃点', tag: '烈焰连拳', hp: 125, collisionDmg: 10, speedCells: 4.5, accent: '#f97316',
    shortSkill: '储存烈焰拳劲，敌方近身时蓄力轰出熔岩裂痕并可顺势加快连击。',
    detailSkill: '冷却 3 秒，最多储存 3 层烈焰拳劲。敌方角色进入 1.5 格内时，消耗 1 层，面朝其停步蓄力 0.4 秒，打出宽 2.4 格、长 4 格、速度 7 格/秒的熔岩裂痕（8 点伤害），挥拳后向前冲刺 0.5 格，若仍有敌方角色处于半径内，则可以立即再次消耗，且此次蓄力时间缩短 50%。'
  },
  {
    id: 'kakania', name: '卡卡尼亚', tag: '镜影换位', hp: 100, collisionDmg: 10, speedCells: 3.75, accent: '#14b8a6',
    shortSkill: '召唤不死镜影分身挡弹撞敌，本体遇险时自动与最远分身交换位置。',
    detailSkill: '开局在不与任何单位重合的随机位置召唤 2 个同属性不死镜影分身（友方召唤物），分身可挡弹幕、受击并撞击敌方（每次抵挡、受击或碰撞扣除本体 1 点生命）。每 10 秒储存 1 次镜影换位（最多 2 次），本体即将受大于 1 点的伤害时立即消耗 1 次与最远分身换位。'
  },
  {
    id: 'hissabeth', name: '冷周六', tag: '群蛇剧毒', hp: 90, collisionDmg: 8, speedCells: 4.5, accent: '#2dd4bf',
    shortSkill: '停步举盾持续召唤追踪毒蛇噬敌施毒，毒蛇撞墙后还会蜷缩挡弹。',
    detailSkill: '冷却 8 秒：停步持续召唤毒蛇（每 1.1 秒 1 条，单次最多 8 条且场上上限 8 条），进入时获得 9 点护盾（期间无伤害减免），护盾耗尽或累计受 9 点伤害时打断。毒蛇（长 4/3 格、宽 1/3 格，出生时指向最近的敌方，速度 5 格/秒，每秒会朝最近的敌方转向至多 45°）命中造成 8 伤并施加 12 秒中毒（每 0.6 秒 1 伤，重复命中刷新）；撞墙或挡弹后蜷缩休眠 2.5 秒（2/3×2/3 格，仍可挡弹，休眠期受弹幕或敌方碰撞即消失，休眠结束后重新苏醒索敌）。'
  },
  {
    id: 'peshta', name: '佩施塔', tag: '记伤突刺', hp: 135, collisionDmg: 6, speedCells: 3.5, accent: '#be123c',
    shortSkill: '持续记录平时所受伤害，技能启动后连续挥刀突刺并按记录值回血。',
    detailSkill: '非技能状态记录所受伤害的 75%。冷却 10 秒：掏出 0.4 格砍刀置于正前方，朝最近的敌方角色进行三段突刺（每段蓄力 0.27 秒），每段朝敌方以 7.5 格/秒冲刺最多 1.28 秒（撞墙、刺中或本体碰撞提前终止）。砍刀不视为本体也不挡弹幕，刺中造成 11 点碰撞伤害、击退 1.5 格并恢复记录值的 1/3 生命；蓄力与冲刺期间不记录，三段结束后清空记录值。'
  },
  {
    id: 'rubuska', name: '野树莓', tag: '蝙蝠复生', hp: 80, collisionDmg: 10, speedCells: 4.5, accent: '#9f1239',
    shortSkill: '周期耗血召唤影子蝙蝠吸取敌方体力回血，濒死时化作蝙蝠影域追击吸伤并复生。',
    detailSkill: '每隔 3.5 秒损耗 6 点生命召唤 1 只影子蝙蝠（7 点体力，免疫碰撞伤害且碰撞伤害为 0，诞生后 0.8 秒内不会移动、攻击与流失体力；此后每 0.5 秒流失 1 点体力，以 2.0 格/秒飞向最近敌方单位，接触时吸取其 9 点体力，随后以 4.0 格/秒飞回最近友方角色，接触时死亡并令其恢复等同于蝙蝠剩余生命的生命）。受到致死伤害时免死并令本体离场（每局游戏限触发 1 次），化作持续 5 秒、半径 2.25 格的蝙蝠影子领域（期间本体离场无法被选中，影子领域以 1.8 格/秒独立追敌并每 0.2 秒造成 1 点伤害）。结束时本体现身于领域中心，对范围内造成 10 点伤害并击退 1.25 格，并将期间全部伤害的 150% 转化为自身生命。'
  },
  {
    id: 'charon', name: '卡戎', tag: '亡魂激光', hp: 90, collisionDmg: 5, speedCells: 4.5, accent: '#94a3b8',
    shortSkill: '拾取场上游荡亡魂强化技能，周期性停步蓄力扫射追踪冥河激光。',
    detailSkill: '场上始终存在 5 个大小为 5/16 格的游荡亡魂，卡戎接触后立即吸收并在随机位置生成新的亡魂。每隔 9 秒，卡戎消耗已吸收的全部亡魂并停步蓄力 0.5 秒，随后锁定最近的敌方发射宽 0.4 格、延伸速度 14 格/秒、最长 8 格的冥河范围激光；延伸至最长后以至多 45°/秒旋转追踪锁定的敌方持续 1.5 秒。激光对光束范围内的所有敌方目标生效，命中立即造成 3 点伤害且每 0.3 秒造成 3 点伤害；每吸收 1 个亡魂，激光持续时间 +0.3 秒、宽度 +0.1 格、每次伤害 +0.5、转向速率 +3°/秒，并在卡戎释放激光期间额外获得 5 点临时护盾。'
  },
  {
    id: 'lorenz', name: '洛伦兹蝴蝶', tag: '折光分裂', hp: 100, collisionDmg: 6, speedCells: 3.75, accent: '#c4b5fd',
    shortSkill: '展开折射墙体并持续发射光球，光球穿过己方折射墙会分裂为多道齐射。',
    detailSkill: '冷却 8 秒：在自身与敌方之间生成一道长 6 格、持续 4 秒的折射墙体（视为墙体）并立即朝最近的敌方发射 1 发 光球，其碰撞特性与正常墙体完全一致，且不会因单位碰撞或弹幕触碰而短暂消失。每隔 2.4 秒朝最近的敌方发射 1 发 光球（7 格/秒，命中造成 6 点伤害，飞行弹幕），光球穿过自身墙体时会在光球移动方向左右 ±10° 与 ±20° 各分裂生成 1 个光球克隆。'
  },
  {
    id: 'voyager', name: '远旅', tag: '星光连线', hp: 110, collisionDmg: 7, speedCells: 3.75, accent: '#6366f1',
    shortSkill: '投射定驻星辰并连成星光连线，朝敌方反复横扫直至星辰触墙消散。',
    detailSkill: '每隔 1.7 秒朝最近的敌方当前所在位置发射 1 枚星辰（7.5 格/秒，特殊弹幕），抵达目标点或发生触碰后停止定驻，触碰敌方造成 7 点伤害。场上存在两颗定驻星辰后立即连成一条星光连线，生成瞬间对连线上的敌方单位造成 11 点伤害；随后星星与连线根据最近的敌方角色数量沿垂直于连线的方向朝敌方横扫（每 0.25 秒移动 0.8 格），每次移动对新位置上的敌方造成 11 点伤害，任一星辰碰到墙体后仍会继续向前延伸横扫 1 次再终止。连线存在期间发射星辰的冷却暂停计时，连线消失后 1.7 秒才会发射下一枚星辰。'
  },
  {
    id: 'marianna', name: '玛丽安娜', tag: '惊惧蓄狙', hp: 115, collisionDmg: 6, speedCells: 3.5, accent: '#a855f7',
    shortSkill: '场上刷新惊惧子弹令友军耗血增伤，自身持续失血并在累计失血后闪现蓄力狙击吸血。',
    detailSkill: '【惊惧子弹】场上随机位置始终存在 3 颗惊惧子弹（被拾取后立即在随机位置刷新）。友方角色拾取时会损失 7 点体力（低于 7 血则不损失体力）并获得持续 7 秒的 10% 伤害加成（最多叠加 3 层，拾取时重置持续时间）。【闪现蓄狙】玛丽安娜每 0.8 秒流失 1 点体力（体力为 1 时不触发，蓄力期间流失的体力会计入下一次狙击）；累计流失 10 点时瞬移到场上随机位置并开始蓄力（最多 1.5 秒）。蓄力期间受到大于 1 的伤害时会提前中断蓄力并朝最近敌方发射 1 发特殊弹幕（9 格/秒，无视墙体与阻拦且穿透敌方，基础 10 点伤害、每蓄力 0.3 秒伤害 +1，造成伤害时令玛丽安娜恢复 75% 伤害量体力）；蓄满 1.5 秒后直接瞬发狙击射线，立即命中最近的敌方角色及该直线上的所有敌方角色（15 点基础伤害并恢复 75% 伤害量体力）。'
  },
  {
    id: 'drake', name: '德雷克', tag: '剑域旋斩', hp: 125, collisionDmg: 8, speedCells: 4.0, accent: '#f97316',
    shortSkill: '在敌方处展开圆形剑域并瞬移入阵，减伤同时挥舞旋转大剑击退敌方。',
    detailSkill: '冷却 7 秒（剑域存在期间不计时）：在最近的敌方角色所在位置展开一个半径 3.2 格、持续 4 秒的圆形场地，其边缘视为墙体；处于领域内的敌方单位只要碰撞任何墙体（包含天然场地边界与折光墙体）都会受到 3 点伤害。若德雷克处于领域外，会停步 0.5 秒后瞬移至圆心；德雷克处于领域内时，受到的任何伤害降低 3 点（至多减免至 1 点），并掏出长 0.85 格的大剑以 225°/秒持续旋转，触碰敌方时造成 7 点碰撞伤害并将其朝远离德雷克方向击退 1.5 格（每名敌方每秒最多受 1 次大剑伤害）。大剑不视为本体且不会阻挡飞行物。'
  },
  {
    id: 'marcus', name: '马库斯', tag: '书页提灯', hp: 110, collisionDmg: 6, speedCells: 3.5, accent: '#38bdf8',
    shortSkill: '沿途遗留可沉默敌方的字符书页，周期性点亮提灯眩晕并聚爆字符。',
    detailSkill: '每隔 1.6 秒在自身原地留下 1 个字符书页（场上最多同时存在 7 个，拥有半径 0.7 格的引爆范围；敌方单位进入后书页会在 0.25 秒后爆炸，对范围内敌方角色造成 6 点伤害并施加 0.6 秒可叠加沉默效果，对敌方非角色单位不沉默但造成 1.5 倍伤害（9 点））。同时每隔 6 秒使用提灯点亮最近的敌方角色周围半径 3.2 格的区域，眩晕目标 0.5 秒并令区域内所有被照射到的己方字符瞬移至圈中心。'
  },
  {
    id: 'chengheguang', name: '程和光', tag: '离场连斩', hp: 120, collisionDmg: 7, speedCells: 3.75, accent: '#2dd4bf',
    shortSkill: '隐匿离场规避全部伤害，围绕目标连续划出多道对称剑痕后重新现身。',
    detailSkill: '冷却 8 秒：离场并连续进行 5 段斩击。每段斩击以目标当前位置为中心随机选取距离 1.7 格的起始点，0.22 秒后在起始点与目标原位置的对称点连线处形成一道斩击（命中造成 9 点伤害），并立即衔接下一段斩击；斩痕在场上保留 0.8 秒，最后一道斩击的剑痕消失时程和光才重新现身。'
  },
  {
    id: 'aisling', name: '爱丝琳', tag: '三式法杖', hp: 130, collisionDmg: 5, speedCells: 3.75, accent: '#38bdf8',
    shortSkill: '耗血施法并全额吸血，轮流施展法杖突刺、扇形挥舞与预判爆裂法阵。',
    detailSkill: '每次发动法术消耗自身 7 点生命，法术造成伤害后恢复 100% 伤害量生命；交替使用长度 1.2 格的法杖进行三式攻击，每段攻击间隔 2.5 秒：① 停步朝敌方，法杖先在右侧出现并移至正前方突刺（动作总时长 0.17 秒，刺击距离 1.7 格），刺击开始时射出 1 发魔法飞弹，命中造成 6 点伤害并击退 1.5 格；② 停步朝敌方将法杖置于右侧，0.25 秒内挥舞 180°，命中造成 6 点伤害并击退 1.5 格，经过正前方与左右 ±25° 时各射出 1 发魔法飞弹；③ 停步蓄力 0.8 秒后在敌方移动方向前方 1.25 格处召唤半径 1.7 格的法阵，0.8 秒后爆炸造成 12 点伤害。魔法飞弹造成 7 点伤害，为飞行弹幕，移速 8 格/秒且每秒可朝敌方偏转至多 45°。'
  },
  {
    id: 'cooper', name: '库珀花环', tag: '定向盾墙', hp: 115, collisionDmg: 7, speedCells: 4.0, accent: '#e11d48',
    shortSkill: '展开面向敌方的星光护盾拦截弹幕与分担友军承伤，持盾追击逼近并可脱战自修。',
    detailSkill: '开局立即生成（破碎后每 6 秒冷却）一面长 2.4 格、距离自身 0.9 格且始终面向最近敌方单位的直线光盾（30 点耐久，不会随时间消失，视为墙体）。光盾存在期间库珀花环获得 12% 移速加成，航向会以每秒至多 35° 向最近敌方角色偏移，且光盾会分担承受自身与友方角色所受伤害的 30%；若库珀花环连续 3 秒未受到伤害且光盾存在，光盾将每 0.8 秒自动修复 1 点耐久。光盾会吸附并承担 0.3 格内的敌方飞行弹幕，被敌方碰撞时承受敌方碰撞伤害并击退敌方 1 格、造成 9 点伤害。'
  },
  {
    id: 'bozeti', name: '波泽蒂', tag: '黏土泥像', hp: 120, collisionDmg: 6, speedCells: 3.75, accent: '#d97706',
    shortSkill: '受损与拾取场上黏土积攒素材，周期性消耗全部黏土塑造成长型泥像追敌。',
    detailSkill: '生命累计减少 20 点时获得 1 枚可塑黏土；每隔 3 秒场上随机位置也会刷新 1 枚可塑黏土，波泽蒂触碰即可拾取。冷却 9.0 秒：消耗当前持有的全部可塑黏土制造 1 尊泥像（召唤物，基础生命 18.0、大小 1.0 格、基础碰撞伤害 8，以 2.2 格/秒朝最近敌方角色移动，并在触碰时视为碰撞，生命归零直接消失）。每消耗 1 枚可塑黏土，泥像基础生命 +7.0、大小 +0.1 格、移速 -0.15 格/秒、基础碰撞伤害 +1。'
  },
  {
    id: 'charlie', name: '夏利', tag: '雷云天罚', hp: 110, collisionDmg: 7, speedCells: 4.0, accent: '#818cf8',
    shortSkill: '周期性召唤向敌方飘移的雷云，持续对云下敌方降下高额雷击。',
    detailSkill: '冷却 7.0 秒：以自身为中心召唤半径 2.5 格的雷云，并朝最近的敌方角色方向以 1.5 格/秒移动，移动期间每秒可朝最近敌方转向至多 10°。雷云每 0.75 秒对范围内所有敌方单位降下一次雷击，造成 11 点伤害；当雷云中心碰到场地墙体时停止移动，并在 1.0 秒后消散。'
  },
  {
    id: 'liangyue', name: '梁月', tag: '瞬影剑气', hp: 125, collisionDmg: 10, speedCells: 4.0, accent: '#14b8a6',
    shortSkill: '蓄力后瞬移至随机位置并斩击路径敌方，随后再度蓄力挥出穿透全场的宽幅剑气。',
    detailSkill: '冷却 4.0 秒：停步蓄力 0.5 秒后瞬移至场地随机位置，对原位置与现位置连线上的所有敌方单位斩击一次，造成 8.0 点伤害；随后继续停步蓄力 0.3 秒，朝最近敌方方向发射一道宽 2.2 格的特殊穿透剑气（不会被任何墙体或护盾阻挡，移速 7.0 格/秒，命中造成 10.0 点伤害），同时以剑气方向为圆弧中心挥舞长 1.0 格的剑旋转 150°，对命中敌方造成 8 点伤害并击退 1.5 格。'
  },
  {
    id: 'lusijian', name: '鹭鸶剪', tag: '剪纸三式', hp: 105, collisionDmg: 7, speedCells: 4.0, accent: '#dc2626',
    shortSkill: '轮流施展纸鱼追袭、折纸灯笼治愈与蓄力召唤巨大纸人斩敌。',
    detailSkill: '冷却 3.2 秒，依次循环施展三种剪纸术：① 鱼龙变：朝最近敌方发射特殊飞行剪纸鱼，以 6.0 格/秒飞向发射时敌方位置，被阻拦或碰撞后停在原地（命中敌方造成 9.0 点伤害）；停留 1.0 秒后化作剪纸龙再次朝彼时最近敌方位置以 8.0 格/秒突进（移速提升 2.0 格/秒），再次被阻拦或碰撞后消失（命中造成 9.0 点伤害）。② 观气运：向场上随机 3 处抛投折纸，0.7 秒后落地化为 6 点生命、不可移动、0 碰撞伤害的召唤物灯笼，落地时立即释放一次治愈，此后每 1.2 秒照亮半径 1.5 格内友方角色与化五军纸人（不治疗其余召唤物）恢复 3 点生命，且每次释放治愈时自身降低 1 点生命。③ 化五军：停步蓄力 1.0 秒后召唤半径 0.7 格、20 点生命、7 点碰撞伤害的巨大纸人武士（每 0.8 秒自然流失 1 点生命），以 2.0 格/秒追向最近敌方角色；有敌方进入 1.4 格范围时挥舞巨剑斩击一次造成 10 点伤害并击退 1.5 格，随后停步 1.8 秒且期间不斩击。'
  },
  {
    id: 'evelyn', name: '伊芙琳', tag: '证据链循踪', hp: 115, collisionDmg: 7, speedCells: 4.25, accent: '#f97316',
    shortSkill: '循迹拾取场上脉络糖球并连射递进糖球，集齐线索后引爆证据链真相法阵。',
    detailSkill: '【完美证据链】开局在场上生成 2 枚「脉络：怪味糖球」，此后每 2.7 秒再刷新 1 枚（同场至多 5 枚，每枚均生成在距离其余糖球与已有线索节点至少 2 格远的位置）；伊芙琳在每次碰撞后会计算并优先锁定场上最有可能拾取的 1 枚自身糖球并向其偏转航向（每秒至多 50°）。伊芙琳或友方角色拾取糖球后，伊芙琳获得 1.0 秒 +25% 移速并在原地留下发光线索节点，同时朝最近敌方发射 1 枚高速飞行弹幕「怪味构想」（移速 9.0 格/秒），连击第 1~5 颗依次造成 4.5 / 6.0 / 7.5 / 9.0 / 10.5 点伤害。累计触发 5 次「怪味构想」后，停步蓄力 0.2 秒自动发动至终的仪式「真相循踪而至」：将全部 5 个发光线索节点直接首尾连接围成证据链区域，对处于其中的所有敌方单位造成 15 点伤害，随后清空线索节点并在场上刷新 2 枚新糖球。'
  },
  {
    id: 'jiuniangzi', name: '曲娘', tag: '酒浆连投', hp: 99, collisionDmg: 7, speedCells: 4.0, accent: '#d97706',
    shortSkill: '周期性停步饮酒积攒酒浆，消耗酒浆投掷酒坛炸伤减速敌方并有概率连投。',
    detailSkill: '战斗开始时拥有 3 层酒浆（上限 9 层），每次获得酒浆时额外恢复 3 点生命。若存在酒浆，每隔 3.0 秒消耗 1 层朝随机一名敌方角色半径 2.0 格内的一处投掷酒坛（飞行时间随双方距离在 0.2~0.9 秒间变化），爆开时对 1.8 格内敌方单位造成 9 点伤害并使其在 3.3 秒内每秒受到 1 点伤害且减速 1 格/秒（若目标已处于该减益影响下，再次命中会令减益持续时间增加 2 秒）；若爆开命中曲娘自身，则令其恢复 5 点生命。酒坛爆开时将投掷冷却重置为 3.0 秒，且若仍有酒浆则有 50% 基础概率（每持有 1 层酒浆额外 +5%）再次消耗 1 层酒浆投出酒坛。每隔 9.0 秒停步饮酒，停步时立即获得 2 层酒浆，此后首次饮酒间隔为 0.7 秒，且每次饮酒都会使下次饮酒间隔延长 0.15 秒（0.7 / 0.85 / 1.0…，每次饮酒获得 1 层酒浆，酒浆达 9 层上限后每次饮酒改为恢复 5 点生命）；饮酒期间受到大于 3 点的伤害会立即停止饮酒并重置饮酒间隔为 0.7 秒，且饮酒期间投掷酒坛冷却不会减少。'
  },
  {
    id: 'dikke', name: '帕米埃', tag: '烈焰斩刺', hp: 125, collisionDmg: 9, speedCells: 4.0, accent: '#ea580c',
    shortSkill: '周期性蓄力朝最近敌方挥出广域烈焰斩击并治愈身周友方，多次斩击后改挥长距烈焰刺击重创目标。',
    detailSkill: '每隔 4.0 秒蓄力 0.3 秒（蓄力期间持续朝最近的敌方移动），随后面朝最近的敌方角色发动攻击：前 2 次为烈焰斩击（在 0.2 秒内向目标方向两侧各 75°、半径 2.5 格范围挥剑斩击，造成 14 点伤害，若命中则令 3.0 格内所有友方单位恢复造成伤害总量 50% 的生命）；每斩击 2 次，第 3 次改为烈焰刺击（在 0.4 秒内掏出火焰巨剑朝最近敌方角色方向刺出，对长 4.0 格、宽 2.0 格内的所有敌方单位造成「6 + 12% 目标当前生命」点伤害，若命中同样令 3.0 格内所有友方单位恢复造成伤害总量 50% 的生命）。'
  },
  {
    id: 'twins', name: '双生舞伶', tag: '双体协舞', hp: 140, collisionDmg: 5, speedCells: 4.25, accent: '#d97706',
    shortSkill: '开局同步生成紧靠的左伶与右伶协同作战，周期性由近敌者施放加速激光或旋风击退，并定时汇合唤起追踪激光场。',
    detailSkill: '开局生成紧靠的 2 个独立角色球（左伶⭐ 与 右伶⛰️ 均为 70/5/4.25，均视为角色，两伶均阵亡时才视为死亡；两伶均存活时，当前生命较低的舞伶拥有 33% 伤害减免）。每隔 4.0 秒由距离敌方角色较近的舞伶释放技能（技能持续期间不会停步，也不会触发双生汇合）：① 左伶：面朝敌方及两侧各 30° 共射出 3 道不断加速延伸的激光（初速 2.0 格/秒，每 0.1 秒加速 1 格/秒，碰墙停止），对命中所有敌方单位造成 11.0 点伤害；② 右伶：以 540°/秒旋转两圈，期间以 2 格/秒向最近敌方角色移动，对当前旋转方向 2 格内敌方单位造成 9 点伤害（每 0.15 秒至多 1 次）并击退 2 格。每隔 15 秒（非单人技能期间），近敌舞伶停步，另一名舞伶以 6.0 格/秒向其汇合；触碰后两伶消失并锁定最近敌方当前位置，0.5 秒后降下激光对该处 1.5 格内敌方单位每 0.1 秒造成 1 点伤害，同时伤害范围以 2.0 格/秒追向最近敌方角色，持续 3 秒；激光全部结束后两伶才会重新现身。'
  },
  {
    id: 'marsha', name: '玛尔莎', tag: '钟鸣光波', hp: 100, collisionDmg: 5, speedCells: 3.5, accent: '#f59e0b',
    shortSkill: '周期性蓄力并向周身齐射穿透光波，灼烧敌方并治疗友军，触墙后加速折返。',
    detailSkill: '每隔 8.0 秒蓄力 1.5 秒，然后朝 12 个时钟方向一齐射出 12 道宽 1.2 格、飞行速度 4.0 格/秒的光波（特殊飞行弹幕，可被阻挡，触碰敌方时不消失继续向前飞行）。敌方单位触碰光波会被点燃 3.0 秒并受到 5 点伤害（点燃每 0.5 秒造成 1 点伤害，多次施加时持续时间可叠加）；友方单位触碰光波会恢复 3.0 点生命（玛尔莎自身受到的光波治疗量减半，回复 1.5 点）。光波触碰墙体后会以 6.0 格/秒的速度飞回玛尔莎，返回的光波对敌方造成的伤害与点燃时间减半（2.5 点伤害、点燃 1.5 秒），对友方仍恢复 3.0 点生命（玛尔莎自身回复 1.5 点）。'
  },
  {
    id: 'recoleta', name: '虚构集', tag: '意象迷宫', hp: 100, collisionDmg: 9, speedCells: 3.75, accent: '#84cc16',
    shortSkill: '开场于中心刷新可重置友军冷却的虚构故事集，近敌施放词的意象冲斩，远敌则展开现实主义迷宫蓄积光矛反击。',
    detailSkill: '【虚构故事集】开场后立即在场地正中心生成 1 张 3/8 格大小的书页，友方角色拾取后先记录当前技能剩余冷却再立即刷新自身技能或充能冷却，在释放完技能后将冷却重置为该记录值；被拾取后 7.0 秒重新于场地正中心生成（场地中央显示倒计时）。【技能机制】技能就绪时根据最近敌方角色距离施放：① 距离 ≤ 2.5 格（词的意象，冷却 6.0 秒）：面朝最近敌方在前方 1.0 格处召唤词的意象，击退范围内非免控敌方 1.2 格并造成 7 点伤害，随后以 8.0 格/秒直线冲锋至多 2.5 格并将沿途非免控敌方击退至终点，终点向前斩击一次造成 11 点伤害；② 距离 > 2.5 格（现实主义迷宫，释放后冷却 6.0 秒）：停步并立即蓄力 4 根光矛，此后每隔 0.25 秒生成 1 根朝向最近敌方角色方向的钢笔尖光矛，受到大于 2 点伤害或光矛达到 24 根时，从最后生成的光矛起倒序以 0.08 秒间隔依次发射全部光矛：发射时面朝最近敌方方向（随机偏移至多 ±25°），飞行弹幕，7.5 格/秒，每根造成 5 点伤害。'
  },
  {
    id: 'silver_eagle', name: '银装小春雀儿', tag: '引力奇点', hp: 110, collisionDmg: 6, speedCells: 4.0, accent: '#10b981',
    shortSkill: '周期性后撤并朝最近敌方发射小型黑洞，命中停驻伤敌，按距离衰减牵引并持续灼伤范围内敌方后引爆。',
    detailSkill: '冷却 5.0 秒（场上存在自身黑洞时不计时）：用手中的枪朝最近的敌方方向发射 1 个小型黑洞，同时自身朝发射反方向后撤 1.5 格。黑洞以 3.0 格/秒的速度飞行、最多飞行 3.0 格（触墙提前停驻），飞行途中命中敌方单位会提前停下并对其造成 8 点伤害；存在期间对场上所有非免控敌方单位施加随距离衰减的引力牵引（不改变敌方自身移动方向，相当于矢量叠加）：1.35 格引爆半径内吸引速度为 4.0 格/秒，超出该范围后引力随距离连续线性衰减（衰减速率 1.0 格/秒·格，最低保底为 1.0 格/秒）。处于黑洞 1.35 格范围内的敌方单位每 0.2 秒受到 1 点伤害；黑洞在发射 2.4 秒后爆炸，对 1.35 格内的敌方单位造成 15 点伤害。'
  },
  {
    id: 'narcissus', name: '纳西索斯', tag: '水镜涟漪', hp: 100, collisionDmg: 8, speedCells: 4.0, accent: '#2dd4bf',
    shortSkill: '周期性潜入水中并随机现身，于起落处形成水潭与扩散涟漪，治疗减伤友军并持续灼伤敌方。',
    detailSkill: '每隔 7.0 秒先蓄力 0.5 秒再潜入水中（期间离场无敌）并在当前位置形成半径 1.75 格的水潭，1.0 秒后从场上随机位置现身并再次形成半径 1.75 格的水潭（水潭持续 5.0 秒）。水潭形成时会泛起涟漪，从中心在 0.75 秒内扩大至 2.5 格并于最大后 0.25 秒消失，仅对被涟漪命中的在场友方角色立即施加 9 点治疗与 4.0 秒涟漪效果（入水时离场，故入水涟漪无法治疗纳西索斯），对被命中的敌方单位造成 9 点伤害。【涟漪】每 1.0 秒恢复 1 点体力，受到的伤害降低 30%，但受到伤害后会立即清空剩余涟漪时间。【水潭】对进入其中的友方单位立即造成 1 次 1 点治疗，此后每 1.2 秒治疗 1 点并令其获得或增加 1.0 秒涟漪效果；对进入其中的敌方单位立即造成 1 点伤害，此后每 0.5 秒造成 1 点伤害；处于水潭中时，涟漪效果不会计时。'
  },
  {
    id: 'igor', name: '伊戈尔', tag: '火力覆盖', hp: 100, collisionDmg: 7, speedCells: 3.75, accent: '#6b8e78',
    shortSkill: '周期停步拔出军刀面朝敌方并标记全场多处坐标，随后从身后场外连续发射火箭轰炸目标区域。',
    detailSkill: '每隔 6.0 秒，伊戈尔停步并面朝敌方掏出军刀（击退 1.5 格内敌方单位 2.0 格），在全图随机标记 30 处目标点，随后以 0.2 秒的间隔每次同时从身后方向的场外发射 2 枚火箭轰炸；每枚火箭在 0.7 秒后到达目的地并爆炸，对 1.5 格内的所有敌方单位造成 7 点伤害。'
  },
  {
    id: 'medpocket', name: '兔毛手袋', tag: '多效针管', hp: 115, collisionDmg: 7, speedCells: 3.75, accent: '#c084fc',
    shortSkill: '周期朝最近角色发射可弹射的特殊多效针管，命中敌方施毒、命中友方持续治疗。',
    detailSkill: '每隔 4.0 秒朝最近的场上角色发射 1 根多效针管（特殊飞行弹幕，飞行速度 7.0 格/秒）。针管首次命中或碰墙时不会消失，而是朝最近的场上角色弹射一次；弹射后再次命中或碰墙时消失。针管命中敌方单位时立即造成 5 点伤害并施加 5.0 秒中毒效果（每 0.5 秒受到 1 点伤害），命中友方角色时立即恢复 5 点生命并施加 5.0 秒治疗效果（每 0.75 秒恢复 1 点生命）。'
  },
  {
    id: 'moldir', name: '莫莉德尔', tag: '双机援护', hp: 100, collisionDmg: 8, speedCells: 3.75, accent: '#3b82f6',
    shortSkill: '身侧伴随离场武装直升机协同护航，红线索敌并持续转向倾泻短距机炮弹幕。',
    detailSkill: '在自身两侧后方 45° 距离 1.25 格处召唤 2 架随身移动的武装直升机（直升机不在场、不视为飞行物；角色转向时，直升机会以 3.0 格/秒的速度移动至新的两侧后方 45°、距离 1.25 格位置）。每架直升机拥有 2.7 格索敌范围，初始面朝生成时的前进方向并沿面朝方向显示红色瞄准线，且始终以 75°/秒朝最近的敌方单位转向（即使敌方不在索敌范围内）；当有敌方单位进入其 2.7 格索敌范围时，每 0.15 秒朝当前面朝方向射出 1 发偏移至多 ±30° 的飞行弹幕弹药（至多飞行 2.7 格，命中造成 2 点伤害）。'
  },
  {
    id: 'nameless', name: '无名者', tag: '蛾群自爆', hp: 110, collisionDmg: 7, speedCells: 4.0, accent: '#8b5cf6',
    shortSkill: '周期在身周召唤追敌自爆飞蛾，触敌或体力耗尽后延时引爆范围伤敌。',
    detailSkill: '每隔 6.0 秒在自身前后左右召唤 4 只飞蛾（召唤物，6.0 点生命，初始 0.7 秒内无法行动）。此后飞蛾以 3.0 格/秒飞向最近敌方单位，且每 0.5 秒流失 1 点体力；碰到敌方单位时会先造成 2.0 点伤害再进入自爆，碰到敌方单位或失去全部体力时将在 0.2 秒后自爆，对半径 0.6 格内的所有敌方单位造成 6 点伤害。飞蛾每累计对敌方角色造成 9 次伤害，无名者自身会短暂化身为具有 12.0 点生命、3.5 格/秒移速的飞蛾（外观与普通飞蛾一致，诞生时 1.0 秒内无法移动；碰撞造成 2.0 点伤害后引爆，自爆引发空间撕裂并对半径 1.2 格内所有敌方单位造成 12.0 点伤害；自爆后恢复本体，重新出现时不会与敌方互相造成碰撞伤害）。'
  },
  {
    id: 'echosong', name: '回声谣', tag: '治愈水滴', hp: 95, collisionDmg: 5, speedCells: 3.75, accent: '#2dd4bf',
    shortSkill: '身周持续降下治愈水滴，并周期性丢出追踪手偶在目标周围制造雨区。',
    detailSkill: '持续在自身半径 3.0 格范围内，每 0.27 秒降下 1 波共 5 滴治愈水滴；每滴水滴半径 0.25 格，0.27 秒后落地，治疗范围内友方单位 1.5 点生命，并对范围内敌方单位造成 2.5 点伤害。此外冷却 5.0 秒（手偶飞行及雨区持续期间不计冷却）朝最近的角色丢出手偶（特殊飞行弹幕，移速 6 格/秒，每秒朝最近角色转向 30°），命中后令目标周围半径 1.8 格在 5.0 秒内变为雨区，每 0.27 秒额外降下 2 滴治愈水滴。'
  },
  {
    id: 'bkornblume', name: '柏林以东', tag: '声波扫描', hp: 100, collisionDmg: 8, speedCells: 4.0, accent: '#3b82f6',
    shortSkill: '环绕扫描身周沉默并施加易伤标记，再次扫中清除标记发射高速追踪贯穿子弹，并周期瞄准射击。',
    detailSkill: '以 180°/秒的速度环绕扫描自身半径 3.75 格内的敌方单位：每次扫描命中时施加 0.2 秒沉默并赋予持续 6.0 秒的易伤标记（使目标受到的所有伤害提高 20%）；若扫描到已存在标记的敌方，则清除其标记、立即朝其射出一发必定命中的追踪子弹并施加 0.5 秒沉默。此外每隔 3.5 秒瞄准最近的敌方单位射出一发子弹。子弹为高速特殊飞行弹幕（9.0 格/秒，基础 10 点伤害，带飞行尾痕），可被阻挡，命中敌方后会直接贯穿（若具备追踪效果则于穿透后失去追踪），触碰墙体后消失。'
  },
  {
    id: 'sonetto', name: '十四行诗', tag: '戒律诗域', hp: 110, collisionDmg: 7, speedCells: 4.0, accent: '#f59e0b',
    shortSkill: '周期展开增伤减伤诗域并在边缘反弹，持续发射定身文字戒律，领域内强化友方飞行弹幕。',
    detailSkill: '每隔 7.0 秒（领域存在期间不计冷却）以自身为中心创建半径 3.0 格、持续 6.0 秒的诗域领域，领域内友方单位受到的伤害降低 25%、造成的伤害提高 25%；领域持续期间十四行诗触碰领域边缘时会向内反弹。每隔 2.0 秒朝最近的敌方单位发射一条文字戒律（飞行弹幕，7.0 格/秒，命中造成 7.0 伤害与 0.5 秒定身）。领域内的友方普通飞行弹幕改为从发出点沿整条直线瞬发打击所有敌方单位，穿过领域的友方特殊飞行弹幕将永久加快 1.0 格/秒飞行速度，且命中时若造成伤害则额外提高 1 点伤害。'
  }
];

const CHAR_MAP = Object.fromEntries(CHARACTERS.map(c => [c.id, c]));
const IMAGE_CACHE = {};
const FULL_IMAGE_CACHE = {};

function preloadSingleImage(src, cacheMap, key) {
  return new Promise(resolve => {
    const img = new Image();
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      resolve(img);
    };
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(done);
      } else {
        done();
      }
    };
    img.onerror = done;
    img.src = src;
    if (cacheMap && key) cacheMap[key] = img;
    if (img.complete && img.naturalWidth > 0) done();
  });
}

function preloadAvatars() {
  Object.entries(AVATARS).forEach(([id, src]) => {
    if (!IMAGE_CACHE[id]) {
      const img = new Image();
      img.src = src;
      IMAGE_CACHE[id] = img;
    }
  });
}

function preloadGameAssets(onProgress) {
  const imageJobs = [
    { src: getActiveCoverPosterSrc(), cache: null, key: null, label: '正在加载主界面封面…' },
    ...Object.entries(AVATARS).map(([id, src]) => ({
      src, cache: IMAGE_CACHE, key: id, label: '正在加载角色头像…'
    })),
    ...Object.entries(FULL_ART).map(([id, src]) => ({
      src, cache: FULL_IMAGE_CACHE, key: id, label: '正在加载角色立绘…'
    }))
  ];
  const hasBgmPreload = (typeof BGM !== 'undefined' && typeof BGM.preloadActiveTrack === 'function');
  const total = imageJobs.length + (hasBgmPreload ? 1 : 0);
  let loaded = 0;

  const notify = (statusText) => {
    if (typeof onProgress === 'function') {
      onProgress({ loaded, total, statusText });
    }
  };
  notify('正在准备游戏资源…');

  const tasks = imageJobs.map(job =>
    preloadSingleImage(job.src, job.cache, job.key).then(() => {
      loaded += 1;
      notify(job.label);
    })
  );

  if (hasBgmPreload) {
    tasks.push(
      BGM.preloadActiveTrack(8000).then(() => {
        loaded += 1;
        notify('正在加载背景音乐…');
      })
    );
  }

  return new Promise(resolve => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(safetyTimer);
      resolve();
    };
    const safetyTimer = setTimeout(finish, 25000);
    Promise.all(tasks).then(finish);
  });
}



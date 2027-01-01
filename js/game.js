// 《问仙途》v1.5 试玩引擎
// 轮回殿+存档 | 妖潮课表 | 三槽佩饰（法宝/护符/灵佩）+ 掉落佩饰/本命佩 | 器韵 | 冠袍履服饰（T1/T2/T3）| 武器软锁与确定性品质 | 零震动
(() => {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  let VIEW_W = 480;
  let VIEW_H = 270;
  const ARENA_W = 960;
  const ARENA_H = 540;

  const el = {
    hud: document.getElementById('hud'),
    screenTitle: document.getElementById('screen-title'),
    screenHall: document.getElementById('screen-hall'),
    modalChar: document.getElementById('modal-char'),
    modalPath: document.getElementById('modal-path'),
    modalChoice: document.getElementById('modal-choice'),
    modalShop: document.getElementById('modal-shop'),
    modalForge: document.getElementById('modal-forge'),
    modalEnd: document.getElementById('modal-end'),
    // HUD
    pathTag: document.getElementById('hud-path-tag'),
    realmText: document.getElementById('hud-realm-text'),
    daoGrade: document.getElementById('hud-dao-grade'),
    barHp: document.getElementById('bar-hp'),
    valHp: document.getElementById('val-hp'),
    barMp: document.getElementById('bar-mp'),
    valMp: document.getElementById('val-mp'),
    barXp: document.getElementById('bar-xp'),
    valXp: document.getElementById('val-xp'),
    labelXp: document.getElementById('label-xp'),
    statPhy: document.getElementById('stat-phy'),
    statQi: document.getElementById('stat-qi'),
    statSoul: document.getElementById('stat-soul'),
    pillQi: document.getElementById('pill-qi'),
    pillSoul: document.getElementById('pill-soul'),
    hudPdef: document.getElementById('hud-pdef'),
    hudPdr: document.getElementById('hud-pdr'),
    hudQdef: document.getElementById('hud-qdef'),
    hudSdef: document.getElementById('hud-sdef'),
    hudBuffs: document.getElementById('hud-buffs'),
    modeBadge: document.getElementById('hud-mode-badge'),
    stones: document.getElementById('hud-stones'),
    kills: document.getElementById('hud-kills'),
    time: document.getElementById('hud-time'),
    extremeWrap: document.getElementById('hud-extreme-token'),
    tokens: document.getElementById('hud-tokens'),
    embryoBadge: document.getElementById('hud-embryo-badge'),
    embryosNum: document.getElementById('hud-embryos'),
    btnInspect: document.getElementById('btn-inspect'),
    hudThreat: document.getElementById('hud-threat'),
    btnAim: document.getElementById('btn-aim-toggle'),
    btnMute: document.getElementById('btn-mute'),
    btnShop: document.getElementById('btn-shop'),
    btnClimbExtreme: document.getElementById('btn-climb-extreme'),
    btnAscendExtreme: document.getElementById('btn-ascend-extreme'),
    btnBreakthrough: document.getElementById('btn-breakthrough'),
    btnForge: document.getElementById('btn-forge'),
    realmHud: document.getElementById('realm-hud'),
    realmHudName: document.getElementById('realm-hud-name'),
    realmHudTimer: document.getElementById('realm-hud-timer'),
    realmHudObj: document.getElementById('realm-hud-obj'),
    realmBarFill: document.getElementById('realm-bar-fill'),
    bossHud: document.getElementById('boss-hud'),
    bossName: document.getElementById('boss-name'),
    bossSub: document.getElementById('boss-sub'),
    bossFill: document.getElementById('boss-bar-fill'),
    banner: document.getElementById('banner-toast'),
    bannerTitle: document.getElementById('banner-title'),
    bannerSub: document.getElementById('banner-sub'),
    slotWeapon: document.getElementById('slot-weapon'),
    weaponQ: document.getElementById('hud-weapon-q'),
    weaponCat: document.getElementById('hud-weapon-cat'),
    weaponDmgType: document.getElementById('hud-weapon-dmgtype'),
    weaponName: document.getElementById('hud-weapon-name'),
    weaponStats: document.getElementById('hud-weapon-stats'),
    slotDodge: document.getElementById('slot-dodge'),
    cdDodge: document.getElementById('cd-dodge'),
    slotElixir: document.getElementById('slot-elixir'),
    elixirName: document.getElementById('hud-elixir-name'),
    elixirCount: document.getElementById('hud-elixir-count'),
    slotUlt: document.getElementById('slot-ult'),
    ultName: document.getElementById('hud-ult-name'),
    cdUlt: document.getElementById('cd-ult'),
    autoSpells: document.getElementById('hud-auto-spells'),
    lowHpVignette: document.getElementById('low-hp-vignette'),
    // Touch controls
    touchControls: document.getElementById('touch-controls'),
    touchJoyZone: document.getElementById('touch-joy-zone'),
    touchJoyBase: document.getElementById('touch-joy-base'),
    touchJoyKnob: document.getElementById('touch-joy-knob'),
    tbtnDodge: document.getElementById('tbtn-dodge'),
    tbtnDodgeSub: document.getElementById('tbtn-dodge-sub'),
    tbtnUlt: document.getElementById('tbtn-ult'),
    tbtnUltSub: document.getElementById('tbtn-ult-sub'),
    tbtnElixir: document.getElementById('tbtn-elixir'),
    tbtnElixirSub: document.getElementById('tbtn-elixir-sub'),
    tbtnCycleElixir: document.getElementById('tbtn-cycle-elixir'),
    // Hall
    hallDaoyun: document.getElementById('hall-daoyun'),
    hallCrystals: document.getElementById('hall-crystals'),
    hallExtreme: document.getElementById('hall-extreme'),
    hallContent: document.getElementById('hall-content'),
    // Char Sheet
    charTabBody: document.getElementById('char-tab-body'),
    // Modals
    pathCards: document.getElementById('path-cards'),
    choiceTag: document.getElementById('choice-tag'),
    choiceTitle: document.getElementById('choice-title'),
    choiceDesc: document.getElementById('choice-desc'),
    choiceExtra: document.getElementById('choice-extra-badge'),
    btnChoiceReroll: document.getElementById('btn-choice-reroll'),
    btnChoiceClose: document.getElementById('btn-choice-close'),
    choiceCards: document.getElementById('choice-cards'),
    // Shop (云游仙坊商店)
    shopStones: document.getElementById('shop-stones'),
    shopLog: document.getElementById('shop-log'),
    shopGrid: document.getElementById('shop-grid'),
    shopOwnedList: document.getElementById('shop-owned-list'),
    btnShopRefresh: document.getElementById('btn-shop-refresh'),
    // Forge
    forgeStones: document.getElementById('forge-stones'),
    forgeRelicInd: document.getElementById('forge-relic-indicator'),
    forgeCurrentCard: document.getElementById('forge-current-card'),
    forgeLog: document.getElementById('forge-log'),
    forgeBases: document.getElementById('forge-bases'),
    forgeMaterials: document.getElementById('forge-materials'),
    forgeRunes: document.getElementById('forge-runes'),
    forgeRuneCount: document.getElementById('forge-rune-count'),
    forgePreviewName: document.getElementById('forge-preview-name'),
    forgeDiffLine: document.getElementById('forge-diff-line'),
    forgePreviewDesc: document.getElementById('forge-preview-desc'),
    forgeRiskReadout: document.getElementById('forge-risk-readout'),
    btnSafeUpgrade: document.getElementById('btn-safe-upgrade'),
    btnDoForge: document.getElementById('btn-do-forge'),
    btnRiskRefine: document.getElementById('btn-risk-refine'),
    btnFeedBlack: document.getElementById('btn-feed-black'),
    btnMeltRelic: document.getElementById('btn-melt-relic'),
    // End
    endTag: document.getElementById('end-tag'),
    endTitle: document.getElementById('end-title'),
    endDesc: document.getElementById('end-desc'),
    endSettlement: document.getElementById('end-settlement-box'),
    btnContinueEndless: document.getElementById('btn-continue-endless')
  };

  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  let selectedMode = 'normal';
  let state = 'title';
  let autoAim = isTouchDevice;
  const touchJoy = { active: false, id: null, originX: 0, originY: 0, dx: 0, dy: 0 };
  if (isTouchDevice) {
    document.body.classList.add('touch-mode');
    if (el.btnAim) el.btnAim.textContent = '瞄准: 自动';
  }

  const gameShell = document.getElementById('game-shell');
  let forceLandscape = false;

  function syncViewportSize() {
    const ww = window.innerWidth || document.documentElement.clientWidth || 480;
    const wh = window.innerHeight || document.documentElement.clientHeight || 270;
    const mobileViewport = isTouchDevice || ww <= 900;
    // 手机端统一采用横屏视野：若当前物理处于竖屏，则将游戏容器旋转 90° 强制横屏
    forceLandscape = mobileViewport && ww < wh;
    document.body.classList.toggle('force-landscape', forceLandscape);
    document.body.classList.toggle('mobile-landscape', mobileViewport);
    if (gameShell) {
      if (forceLandscape) {
        gameShell.style.width = `${wh}px`;
        gameShell.style.height = `${ww}px`;
      } else {
        gameShell.style.width = '';
        gameShell.style.height = '';
      }
    }

    let nextW = 480;
    let nextH = 270;
    if (mobileViewport && ww > 0 && wh > 0) {
      const effW = Math.max(ww, wh);
      const effH = Math.min(ww, wh);
      const aspect = effW / effH;
      nextH = 240;
      nextW = Math.round(nextH * aspect);
      if (nextW > ARENA_W - 20) {
        nextW = ARENA_W - 20;
        nextH = Math.max(160, Math.round(nextW / aspect));
      }
    }
    if (VIEW_W !== nextW || VIEW_H !== nextH || canvas.width !== nextW || canvas.height !== nextH) {
      VIEW_W = nextW;
      VIEW_H = nextH;
      canvas.width = VIEW_W;
      canvas.height = VIEW_H;
      ctx.imageSmoothingEnabled = false;
      if (G && G.player) {
        G.camX = clamp(G.player.x - VIEW_W / 2, 0, Math.max(0, ARENA_W - VIEW_W));
        G.camY = clamp(G.player.y - VIEW_H / 2, 0, Math.max(0, ARENA_H - VIEW_H));
      }
    }
  }
  syncViewportSize();
  window.addEventListener('resize', syncViewportSize);
  window.addEventListener('orientationchange', () => setTimeout(syncViewportSize, 120));
  let activeHallTab = 'classes';
  let activeHallClassId = 'sword';
  let fusionDraft = { primaryId: 'sword', secondaryId: 'mage', affixIds: [], name: '' };
  let activeCharTab = 'overview';
  let lastTs = 0;

  const keys = {};
  const mouse = { x: VIEW_W / 2, y: VIEW_H / 2, down: false, worldX: ARENA_W / 2, worldY: ARENA_H / 2 };
  let G = null;

  const arenaProps = [];
  for (let i = 0; i < 28; i++) {
    arenaProps.push({
      x: 40 + ((i * 173) % (ARENA_W - 80)),
      y: 40 + ((i * 131) % (ARENA_H - 80)),
      kind: i % 3 === 0 ? 'pillar' : 'crack',
      w: 10 + (i % 4) * 4
    });
  }

  // ==================== 底层优化：离屏静态场地背景缓存 + 渲染对象上限 ====================
  const MAX_PARTICLES = 80;
  const MAX_FLOAT_TEXTS = 22;
  const MAX_ENEMY_PROJ = 55;
  const bgCache = {};
  function getBgCanvas(themeKey, bgColor, gridColor, borderColor) {
    const key = `${themeKey}_${borderColor}`;
    if (bgCache[key]) return bgCache[key];
    const c = document.createElement('canvas');
    c.width = ARENA_W; c.height = ARENA_H;
    const bctx = c.getContext('2d');
    bctx.fillStyle = bgColor;
    bctx.fillRect(0, 0, ARENA_W, ARENA_H);
    bctx.strokeStyle = gridColor;
    bctx.lineWidth = 1;
    bctx.beginPath();
    for (let x = 0; x <= ARENA_W; x += 32) { bctx.moveTo(x, 0); bctx.lineTo(x, ARENA_H); }
    for (let y = 0; y <= ARENA_H; y += 32) { bctx.moveTo(0, y); bctx.lineTo(ARENA_W, y); }
    bctx.stroke();
    bctx.strokeStyle = borderColor;
    bctx.lineWidth = 2;
    bctx.strokeRect(8, 8, ARENA_W - 16, ARENA_H - 16);
    for (const prop of arenaProps) {
      if (prop.kind === 'pillar') {
        bctx.fillStyle = '#253147'; bctx.fillRect(prop.x, prop.y, 10, 12);
        bctx.fillStyle = '#3b4d6e'; bctx.fillRect(prop.x, prop.y, 10, 3);
      } else {
        bctx.fillStyle = '#1e2738'; bctx.fillRect(prop.x, prop.y, prop.w, 2);
      }
    }
    bgCache[key] = c;
    return c;
  }
  function pushEnemyProj(proj) {
    if (G.enemyProjectiles.length >= MAX_ENEMY_PROJ) G.enemyProjectiles.shift();
    G.enemyProjectiles.push(proj);
  }

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);
  const rand = (lo, hi) => lo + Math.random() * (hi - lo);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

  // ==================== 品质、技能与武器辅助 ====================
  function getSpellDisplayName(sp) {
    const def = SPELLS[sp.id];
    if (!def) return sp.id;
    return def.evolutions[clamp(sp.realmTier || 0, 0, def.evolutions.length - 1)];
  }

  function getSpellPowerMult(sp) {
    const q = QUALITY_TIERS[sp.qualityId] || QUALITY_TIERS.white;
    const stageIdx = clamp((sp.realmTier || 0) + 1, 1, REALM_SCALING.length - 1);
    // v1.2：形态阶只有 4 档（最高元婴），无尽里大境界超过元婴后仍按当前大境界给倍率（品质不变）。
    const curIdx = G && G.player ? clamp(G.player.realmIdx, 0, REALM_SCALING.length - 1) : 0;
    const realmBase = REALM_SCALING[Math.max(stageIdx, curIdx)];
    const growthBonus = q.growable ? (1 + (sp.growthLv || 0) * 0.09) : 1.0;
    const itemMult = G && G.player ? (G.player.spellPowerMult || 1) : 1;
    return realmBase * q.mult * growthBonus * itemMult;
  }

  function getRuneById(id) {
    return FORGE_DATA.baseRunes.find((r) => r.id === id) || FORGE_DATA.rareRunes.find((r) => r.id === id);
  }

  function hasWeaponRune(w, spec) { return w.runeSpecials && w.runeSpecials.includes(spec); }

  function makeWeapon({ tpl, material = null, runes = [], relicId = null, qualityId = 'white', embryo = null, realmIdx = 1, extraForgeDmg = 0 }) {
    const baseTpl = embryo ? WEAPON_TEMPLATES[embryo.baseWeaponId] : tpl;
    const split = { ...(embryo ? embryo.dmgSplit : baseTpl.dmgSplit) };
    if (material && material.addType) {
      split[material.addType] = (split[material.addType] || 0) + 0.25;
      const sum = Object.values(split).reduce((a, b) => a + b, 0);
      for (const k of Object.keys(split)) split[k] = Number((split[k] / sum).toFixed(2));
    }
    const runeSpecials = runes.map((r) => r.special).filter(Boolean);
    let rangeBonus = 1.0;
    if (runeSpecials.includes('far_sight')) rangeBonus += 0.18;
    if (runeSpecials.includes('chaos_all')) rangeBonus += 0.12;

    const qId = embryo ? 'black' : qualityId;
    const q = QUALITY_TIERS[qId] || QUALITY_TIERS.white;
    const statBonus = { phy: 0, qi: 0, soul: 0 };
    if (material && material.bonus) { for (const k of ['phy', 'qi', 'soul']) statBonus[k] += material.bonus[k] || 0; }
    runes.forEach((r) => { if (r && r.bonus) for (const k of ['phy', 'qi', 'soul']) statBonus[k] += r.bonus[k] || 0; });
    const rawBase = (embryo ? embryo.baseDamage : baseTpl.baseDamage) + (material ? material.dmgBonus : 0) + extraForgeDmg;
    const displayBaseName = embryo ? embryo.name.replace('胎', '') : baseTpl.name;
    const fullName = material ? `${material.name.slice(0, 2)}·${displayBaseName}` : displayBaseName;

    return {
      templateId: baseTpl.id, name: fullName, qualityId: qId, growable: q.growable, statBonus,
      growthKills: 0, growthLv: 0, forgedRealmIdx: Math.max(1, realmIdx),
      category: baseTpl.category, visual: baseTpl.visual, dmgSplit: split,
      baseDamage: rawBase, cd: baseTpl.cd, mpGain: baseTpl.mpGain || 6,
      optRange: Math.round(baseTpl.optRange * rangeBonus), maxRange: Math.round(baseTpl.maxRange * rangeBonus),
      arc: baseTpl.arc || 1.2, speed: baseTpl.speed || 200, pierce: baseTpl.pierce || 0,
      explodeR: baseTpl.explodeR || 0, maxTargets: baseTpl.maxTargets || 2, kb: baseTpl.kb || 40,
      color: qId === 'rainbow' ? '#fef08a' : (q.growable ? '#f5c85b' : (material ? material.color : baseTpl.color)),
      materialId: material ? material.id : null, materialName: material ? material.name : '无（基础原胚）',
      runeIds: runes.map((r) => r.id), runeNames: runes.length ? runes.map((r) => r.name).join('、') : '无',
      runeSpecials, relicId: relicId || null,
      relicName: relicId ? (FORGE_DATA.relics.find((r) => r.id === relicId)?.name || '古宝') : '无',
      refineLevel: 0, refineBonusMult: 1.0, desc: embryo ? embryo.desc : baseTpl.desc
    };
  }

  function getWeaponMainDmgType(w) {
    let bestK = 'phys', bestV = -1;
    for (const [k, v] of Object.entries(w.dmgSplit)) { if (v > bestV) { bestV = v; bestK = k; } }
    return bestK;
  }

  function formatDmgSplitText(split) {
    return Object.entries(split).filter(([, v]) => v > 0).map(([k, v]) => `${DMG_TYPES[k].name}${Math.round(v * 100)}%`).join(' + ');
  }

  function getWeaponPools(pathId) {
    const cfg = Meta.getClassById(pathId);
    if (cfg && cfg.isCustomFused) return [cfg.primaryId, cfg.secondaryId].filter(Boolean);
    if (pathId === 'dual_body_qi') return ['dual_body_qi', 'body', 'mage'];
    if (pathId === 'dual_sword_talisman') return ['dual_sword_talisman', 'sword', 'talisman'];
    return [pathId];
  }
  function hasPathRole(p, id) {
    if (!p) return false;
    if (p.pathId === id) return true;
    const cfg = Meta.getClassById(p.pathId);
    return !!(cfg && cfg.isCustomFused && (cfg.primaryId === id || cfg.secondaryId === id));
  }

  // v1.4 软锁：本命 +15% / 通用 0 / 跨职 −20%；根据当前职业（或传入 pathId）判断。
  function getWeaponAttunement(tpl, pathId = null) {
    const id = typeof tpl === 'string' ? tpl : (tpl && tpl.templateId);
    const t = WEAPON_TEMPLATES[id];
    const pid = pathId || (G && G.player ? G.player.pathId : null);
    if (!pid) return { rank: 'universal', mult: 1.0, label: '通用' };
    if (pid === 'mortal') return { rank: 'native', mult: 1.0, label: '凡人' };
    if (!t || !t.classIds) return { rank: 'universal', mult: 1.0, label: '通用' };
    if (t.classIds.includes('all')) return { rank: 'universal', mult: 1.0, label: '通用' };
    const pools = getWeaponPools(pid);
    if (t.classIds.some((c) => pools.includes(c))) return { rank: 'native', mult: 1.15, label: '本命 +15%' };
    return { rank: 'off', mult: 0.80, label: '跨职 −20%' };
  }

  function getWeaponEffectiveBaseDamage(w, currentRealmIdx = 1) {
    const q = QUALITY_TIERS[w.qualityId] || QUALITY_TIERS.white;
    // v1.4：普通武器也按当前大境界倍率结算（不再随锻造时的境界冻结）。
    const realmMult = REALM_SCALING[clamp(currentRealmIdx, 1, REALM_SCALING.length - 1)];
    const growthMult = w.growable ? (1 + (w.growthLv || 0) * 0.08) : 1.0;
    const relicMult = w.relicId === 'blood_curse' ? 1.10 : 1.0;
    const runeDmgMult = (w.runeSpecials.includes('vamp') ? 1.09 : 1.0) * (w.runeSpecials.includes('chaos_all') ? 1.08 : 1.0);
    const attuneMult = getWeaponAttunement(w).mult;
    return Math.round(w.baseDamage * q.mult * realmMult * growthMult * w.refineBonusMult * relicMult * runeDmgMult * attuneMult);
  }

  // 普通锻造：品质由铭文数决定（0 白 / 1 绿 / 2 蓝 / 3 紫 / 4 橙 / 5 金 / 6 红 / ≥7 七彩），不再随机。
  const FORGE_QUALITY_BY_RUNES = ['white', 'green', 'blue', 'purple', 'orange', 'gold', 'red', 'rainbow'];
  function getForgeQualityForRuneCount(n) {
    return FORGE_QUALITY_BY_RUNES[Math.min(FORGE_QUALITY_BY_RUNES.length - 1, Math.max(0, n || 0))];
  }
  // v1.5 器韵：随武器（模板）生效的加算小被动；黑胚继承基础器胚的器韵。
  function getWeaponResonance(w) {
    return (w && WEAPON_RESONANCES[w.templateId]) || null;
  }
  function applyWeaponResonance(p, w, sign) {
    const res = getWeaponResonance(w);
    if (!res || !res.stats) return;
    for (const [k, v] of Object.entries(res.stats)) p[k] = (p[k] || 0) + sign * v;
  }

  // ==================== 创建主角（接入轮回殿天赋 + 三防公式 + 灵力经济 + 灰色诅咒） ====================
  function createPlayer() {
    const base = PATHS.mortal;
    const lvRoot = Meta.getLv('root_bone');
    const lvVein = Meta.getLv('spirit_vein');
    const lvSense = Meta.getLv('divine_sense');
    const lvHeritage = Meta.getLv('heritage');
    const lvReroll = Meta.getLv('reroll_art');
    const lvElixir = Meta.getLv('elixir_pouch');

    const startElixirs = [];
    if (lvElixir >= 1) startElixirs.push('heal');
    if (lvElixir >= 2) startElixirs.push('mana');
    if (lvElixir >= 3) startElixirs.push('calm');

    return {
      x: ARENA_W / 2, y: ARENA_H / 2,
      facing: 1, aimAngle: 0, radius: 7, swingAnim: 0,

      pathId: 'mortal', realmIdx: 0, layer: 0, daoGrade: '', perfectLayers: 0,
      phy: base.phy, qi: base.qi, soul: base.soul,
      metaBonusHp: lvRoot * 12,
      metaBonusPdef: lvRoot * 4,
      metaBonusMp: lvVein * 8,
      metaBonusMpRegen: lvVein * 0.3,
      metaBonusSdef: lvSense * 4,
      metaBonusCrit: lvSense * 0.015,
      extraQdef: 0,
      stoneBonus: 0,
      advFlags: [],
      fusionFlags: [],
      pathRerollsLeft: 2 + Meta.getLv('extra_path_reroll'),
      alchemyKillCounter: 0,
      swordIntent: 0, // 剑修【御剑】计数
      bodyRage: 0,    // 体修【积怒反震】计数
      shopBag: {},    // 云游仙坊购入的可叠加法宝 { relicId: count }
      equippedRelics: { treasure: null, talisman: null, spirit: null, charm: null }, // v1.5+：法宝/护符/灵佩/本命 四槽（佩戴才生效）
      ownedAccessories: {},   // v1.5：掉落佩饰/本命佩
      classCharmGiven: false, // v1.5：本局是否已领本命佩
      swordCharmBoost: false, // 本命佩青莲剑佩：御剑门槛 4→3
      elixirCursor: 0,        // v1.5：R 服用的丹药位置（V 切换）
      shockChainChanceBonus: 0, shockChainDmgMult: 1, fullHpHunter: false,
      killHealPct: 0, killMpOnKill: 0, guardJadeEnabled: false, guardJadeCd: 0,
      healingMult: 1, soulTakenMult: 1, slowQiBonus: false, rotDamageBonus: 0, soulKillHealPct: 0,
      outfit: null,   // v1.4：冠/袍/履 三槽服饰 { crown, robe, boots }（阶 0/1/2）
      lastHits: [],   // v1.4：陨落回执用的最近承伤记录
      curseSoulCd: 0, // v1.4：镇魂裂识咒的限频计时

      hp: 180, mp: 0, shield: 0, xp: 0, xpNeeded: 55,
      stones: 35 + lvHeritage * 15,
      extremeTokens: 0, usedExtremeTokens: 0,
      pendingRelics: [],
      rerollsLeft: lvReroll,
      elixirs: startElixirs, // ['heal', 'mana', 'calm']

      rareRunesInv: {},
      embryosInv: [],
      trialCurse: null, // 进入【登天极境台】按职业触发的临时灰诅咒，出极境台即解！
      extremeTrialUsedThisRealm: false, // 每个大境界仅限进入一次【登天极境台】，突破大境界后重置！
      buffs: {},  // { buffId: remainingSec }

      // 修正倍率
      moveSpeedBonus: 0, damageMult: 1.0,
      physBonusMult: 0, qiBonusMult: 0, soulBonusMult: 0,
      atkSpeedMult: 1.0, critMult: 1.45, extraCrit: 0,
      dodgeCdMult: 1.0, extraCdr: 0, extraMpRegen: 0,
      rangeMult: 1.0, minFalloff: 0.50, resPen: 0, lifeSteal: 0,
      // v1.3 构筑件倍率（默认 1 / 0；只在买对应构筑件时改变）
      maxHpMult: 1, maxMpMult: 1, spellPowerMult: 1, spellCostMult: 1, reactionMult: 1,
      shieldDamageBonus: 0, unshieldedVulnerability: 0, hasWealthSeal: false,
      domainLevel: 0, dodgeShield: false, perfectDodgeNova: false,
      ultChargeMult: 1.0, ultPowerMult: 1.0, divinePowers: [],
      dualEmpowered: false, // 体法双修【法催体】强化下一次近战！

      weapon: makeWeapon({ tpl: WEAPON_TEMPLATES.mortal_blade, qualityId: 'white', realmIdx: 0 }),
      attackTimer: 0, attackCount: 0,
      spells: [], // [{ id, level, qualityId, realmTier, growthKills, growthLv, timer }]
      nextSpellCursor: 0,
      orbitAngle: 0,

      // 大招分支与等级（仅大境界突破时升级或换分支！）
      ultId: null, ultLevel: 1, ultCharge: 0, ultMax: 100,

      dodgeTimer: 0, dodgeCd: 0, dodgeDirX: 1, dodgeDirY: 0,
      invulnTimer: 0, perfectWindowTimer: 0, perfectTriggeredThisDodge: false, hurtFlash: 0,
      voidStepDist: 0,

      get cursePenaltyScale() {
        return Math.max(0.4, 1 - Meta.getLv('curse_mastery') * 0.20);
      },
      hasTrialCurse(id) { return this.trialCurse === id; },
      get maxHp() {
        return Math.round((85 + this.phy * 8 + this.realmIdx * 36 + this.metaBonusHp) * (this.maxHpMult || 1));
      },
      get maxMp() {
        return this.realmIdx === 0 ? 0 : Math.round((26 + this.qi * 5.0 + this.realmIdx * 10 + this.metaBonusMp) * (this.maxMpMult || 1));
      },
      get mpRegenPerSec() {
        if (this.realmIdx === 0) return 0;
        const runeRegen = hasWeaponRune(this.weapon, 'fast_cd') ? 0.8 : 0;
        const calMult = Meta.hasCalamity('cal_mp') ? 0.7 : 1.0;
        const curseMult = this.hasTrialCurse('curse_mana_burn') ? (1 - 0.30 * this.cursePenaltyScale) : 1.0;
        return Number(((1.1 + this.qi * 0.14 + this.realmIdx * 0.6 + this.metaBonusMpRegen + this.extraMpRegen + runeRegen) * calMult * curseMult).toFixed(1));
      },
      // 三系显性防御值
      get pdef() {
        let v = this.phy * 1.8 + this.metaBonusPdef;
        if (this.buffs.body_armor > 0) v *= 1.45;
        if (this.buffs.dual_surge > 0 || this.buffs.dual_thunder > 0) v *= 1.25;
        if (this.buffs.qi_shield > 0) v *= 1.15;
        if (this.hasTrialCurse('curse_glass_blade')) v *= (1 - 0.28 * this.cursePenaltyScale);
        if (this.hasTrialCurse('curse_no_regen')) v *= (1 - 0.20 * this.cursePenaltyScale);
        return Math.max(0, Math.round(v));
      },
      get qdef() {
        let v = this.qi * 1.5 + this.extraQdef;
        if (this.buffs.mage_swift > 0 || this.buffs.body_armor > 0 || this.buffs.dual_surge > 0) v *= 1.25;
        if (this.buffs.qi_shield > 0) v *= 1.15;
        return Math.max(0, Math.round(v));
      },
      get sdef() {
        let v = this.soul * 1.8 + this.metaBonusSdef + (hasWeaponRune(this.weapon, 'anti_demon') ? 12 : 0);
        if (this.buffs.soul_def > 0) v *= 1.40;
        if (this.buffs.calm_elixir > 0) v *= 1.45;
        if (this.buffs.sword_focus > 0) v *= 1.25;
        if (this.buffs.qi_shield > 0) v *= 1.15;
        if (this.hasTrialCurse('curse_soul_blood')) v *= (1 - 0.25 * this.cursePenaltyScale);
        return Math.max(0, Math.round(v));
      },
      get physDR() { return this.pdef / (this.pdef + 100); },
      get qiDR() { return this.qdef / (this.qdef + 100); },
      get spiritDR() { return this.sdef / (this.sdef + 90); },
      get ehpPhys() { return Math.round(this.maxHp / (1 - this.physDR)); },

      get critRate() {
        const star = this.weapon.materialId === 'star_iron' ? 0.04 : 0;
        const runeCrit = hasWeaponRune(this.weapon, 'soul_crit') ? 0.06 : 0;
        const focus = this.buffs.sword_focus > 0 ? 0.20 : 0;
        const eye = this.buffs.free_eye > 0 ? 0.25 : 0;
        return clamp(0.05 + this.soul * 0.008 + this.metaBonusCrit + this.extraCrit + star + runeCrit + focus + eye, 0.05, 0.85);
      },
      get effCritMult() { return this.critMult + (hasWeaponRune(this.weapon, 'soul_crit') ? 0.15 : 0); },
      get effResPen() {
        const eye = this.buffs.free_eye > 0 ? 0.40 : 0;
        return clamp(this.resPen + (hasWeaponRune(this.weapon, 'res_pen') ? 0.10 : 0) + eye, 0, 0.75);
      },
      get effLifeSteal() {
        const bloodSea = this.buffs.blood_sea > 0 ? 0.18 : 0;
        return this.lifeSteal + (hasWeaponRune(this.weapon, 'vamp') ? 0.03 : 0) + bloodSea;
      },
      getTypeMult(dmgType) {
        // 统一加法收益桶：避免多倍率相乘导致后期数值瞬间爆炸，叠加成长更线性可控！
        const statVal = dmgType === 'phys' ? this.phy : (dmgType === 'qi' ? this.qi : this.soul);
        const extra = dmgType === 'phys' ? this.physBonusMult : (dmgType === 'qi' ? this.qiBonusMult : this.soulBonusMult);
        const alcBonus = this.buffs.alchemy_burst > 0 ? (this.divinePowers.includes('alchemy_toxic') ? 0.40 : 0.22) : 0;
        const shBonus = (this.divinePowers.includes('shield_guard') && this.shield > 0) ? 0.18 : 0;
        const bodyAdvShBonus = (this.advFlags.includes('body_adv') && this.shield > 0) ? 0.18 : 0;
        const sealBonus = this.hasWealthSeal ? Math.min(0.20, Math.floor((this.stones || 0) / 100) * 0.02) : 0;
        const shieldSealBonus = this.shield > 0 ? (this.shieldDamageBonus || 0) : 0;
        return Math.max(0.5, 1 + statVal * 0.010 + extra + (this.damageMult - 1) + alcBonus + shBonus + bodyAdvShBonus + sealBonus + shieldSealBonus);
      },
      get cdr() {
        const runeCdr = hasWeaponRune(this.weapon, 'fast_cd') ? 0.06 : 0;
        const turret = this.buffs.mage_turret > 0 ? 0.45 : 0;
        return clamp(this.qi / (this.qi + 140) + this.extraCdr + runeCdr + turret, 0, 0.65);
      },
      get freeManaActive() {
        return this.buffs.mana_elixir > 0 || this.buffs.mage_turret > 0 || this.buffs.dual_clone > 0;
      },
      getSpellMpCost(baseCost) {
        if (this.freeManaActive || baseCost <= 0) return 0;
        let curseAdd = 1.0;
        if (this.hasTrialCurse('curse_mana_burn')) curseAdd = 1 + 0.40 * this.cursePenaltyScale;
        else if (this.hasTrialCurse('curse_no_regen')) curseAdd = 1 + 0.25 * this.cursePenaltyScale;
        const talAdv = this.advFlags.includes('talisman_adv') ? 0.80 : 1.0;
        return Math.max(1, Math.round(baseCost * curseAdd * talAdv * (this.spellCostMult || 1)));
      },
      get moveSpeed() {
        let bonus = this.moveSpeedBonus + (hasWeaponRune(this.weapon, 'wide_dodge') ? 0.06 : 0);
        if (this.buffs.speed > 0) bonus += 0.22;
        if (this.buffs.body_sprint > 0 || this.buffs.mage_swift > 0) bonus += 0.32;
        if (this.buffs.sword_step > 0) bonus += 0.25;
        if (this.buffs.dual_surge > 0) bonus += 0.22;
        if (this.buffs.dual_thunder > 0) bonus += 0.30;
        return (this.realmIdx === 0 ? 84 : 98) * (1 + bonus);
      },
      heal(amt, isNaturalOrLevel = false) {
        if (isNaturalOrLevel && (this.hasTrialCurse('curse_no_regen') || this.hasTrialCurse('curse_glass_blade'))) return;
        this.hp = Math.min(this.maxHp, this.hp + amt * (this.healingMult || 1));
      }
    };
  }

  function initRun(mode) {
    selectedMode = mode;
    const player = createPlayer();
    player.hp = player.maxHp;

    G = {
      mode, time: 0,
      mobKills: 0, eliteKills: 0, bossKills: 0, extremeGuardKills: 0, secretClears: 0, totalKills: 0,
      player,
      enemies: [], projectiles: [], enemyProjectiles: [],
      slashes: [], hazards: [], persistentZones: [], orbs: [], particles: [], afterimages: [], floatTexts: [],
      spawnTimer: 0.7,
      shopItems: [], shopHasNew: false, shopRefreshCount: 0, shopTimer: SHOP_TIMER_INTERVAL,
      activeRealm: null,
      boss: null, bosses: [], bossTotalMaxHp: 0, trialType: null, trialThunderTimer: 0,
      bannerTimer: 0, awakenFlash: 0,
      threat: null, threatName: '', threatLayer: 0, packTimer: 0, packIndex: 0, eliteQueue: [], eliteTimer: 0,
      camX: clamp(player.x - VIEW_W / 2, 0, Math.max(0, ARENA_W - VIEW_W)),
      camY: clamp(player.y - VIEW_H / 2, 0, Math.max(0, ARENA_H - VIEW_H)),
      forgeSel: { baseKind: 'normal', baseIdx: 0, embryoUid: null, material: 0, runes: [] },
      meltConfirm: false,
      normalWon: false,
      pendingVictory: false,
      breakthroughResolved: false,
      choiceContext: null
    };

    el.screenTitle.classList.add('hidden');
    el.screenHall.classList.add('hidden');
    el.modalEnd.classList.add('hidden');
    el.modalChar.classList.add('hidden');
    el.modalPath.classList.add('hidden');
    el.modalChoice.classList.add('hidden');
    el.modalShop.classList.add('hidden');
    el.modalForge.classList.add('hidden');
    el.hud.classList.remove('hidden');
    el.bossHud.classList.add('hidden');
    el.realmHud.classList.add('hidden');
    el.modeBadge.textContent = mode === 'normal' ? '普通模式' : '无尽模式';

    showBanner('凡尘起步 · 斩妖入道', 'WASD 移动 · 左键普攻（或按 T 自动瞄准）· Space 闪避 ｜ 升级后「测灵择道」，按 [C] 看人物属性', 4.2);
    for (let i = 0; i < 4; i++) spawnEnemy('wolf');
    updateHud();
    state = 'playing';
  }

  // ==================== 妖潮课表（v1.3：每层一套主题 + 编队 + 词缀妖将） ====================
  function applyThreatTheme(layer, announce = false) {
    if (!G) return;
    const key = Math.max(1, Math.min(9, layer || 1));
    const base = THREAT_THEMES[key];
    G.threat = base;
    G.threatLayer = layer || 1;
    G.threatName = (layer >= 10) ? '极境妖潮' : base.name;
    G.packTimer = 4.5;
    G.packIndex = 0;
    G.eliteQueue = [...(base.elite || [])];
    G.eliteTimer = 3.0;
    if (announce) {
      const nextName = key >= 9 ? '极境妖潮（破限后）' : THREAT_THEMES[key + 1].name;
      const eliteNames = (base.elite || []).map((id) => ELITE_AFFIXES[id]?.name || id).join('、');
      const hpMult = Math.pow(THREAT_HP_GROWTH, Math.min(key - 1, 11));
      const dmgMult = Math.pow(THREAT_DMG_GROWTH, Math.min(key - 1, 11));
      const intro = THREAT_INTROS[key] || '';
      showBanner(`妖潮升至第 ${layer} 层 · ${G.threatName}`,
        `下一层：${nextName} ｜ 本层气血×${hpMult.toFixed(2)} 伤害×${dmgMult.toFixed(2)} ｜ ${intro}${eliteNames ? ` ｜ 本层妖将：${eliteNames}` : ''}`,
        4.2);
    }
  }

  function applyEliteAffix(e, id) {
    const def = ELITE_AFFIXES[id];
    if (!def) return;
    e.affix = id;
    if (id === 'swift') e.speed *= 1.30;
    else if (id === 'shield') e.shield = Math.round(e.maxHp * 0.35);
    else if (id === 'frenzy') e.dmg *= 1.25;
  }

  function showBanner(title, sub, dur = 2.4) {
    el.bannerTitle.textContent = title;
    el.bannerSub.textContent = sub;
    el.banner.classList.remove('hidden');
    G.bannerTimer = dur;
  }

  function addFloatText(x, y, text, color = '#ffffff', big = false) {
    if (G.floatTexts.length >= MAX_FLOAT_TEXTS) G.floatTexts.shift();
    G.floatTexts.push({ x, y, text, color, big, life: 0.72, maxLife: 0.72, vy: big ? -24 : -17 });
  }

  function spawnParticles(x, y, color, count = 5, speed = 46, size = 2, inward = false) {
    for (let i = 0; i < count; i++) {
      if (G.particles.length >= MAX_PARTICLES) G.particles.shift();
      const a = Math.random() * Math.PI * 2;
      const spd = rand(speed * 0.4, speed);
      if (inward) {
        const r = rand(26, 65);
        G.particles.push({ x: x + Math.cos(a) * r, y: y + Math.sin(a) * r, vx: -Math.cos(a) * spd * 1.4, vy: -Math.sin(a) * spd * 1.4, color, size, life: rand(0.28, 0.46), maxLife: 0.46 });
      } else {
        G.particles.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, color, size, life: rand(0.18, 0.4), maxLife: 0.4 });
      }
    }
  }

  // ==================== 妖潮成长（v1.3：按境界 × 层数显性成长） ====================
  // 普通模式不再有隐藏的“时间越久越硬 / 你买得越多怪越硬”系数；层数本身就是成长刻度。
  // 无尽模式只保留一条很慢的气血时间压力，避免真仙之后失去张力。
  function getEnemyHpScale() {
    const p = G.player;
    const realmBase = REALM_ENEMY_HP_MULT[clamp(p.realmIdx, 0, REALM_ENEMY_HP_MULT.length - 1)];
    const layerFactor = p.realmIdx === 0 ? 1.0 : Math.pow(THREAT_HP_GROWTH, Math.min(p.layer - 1, 11));
    const endlessFactor = G.mode === 'endless' ? (1 + Math.max(0, G.time - 240) * 0.0006) : 1.0;
    return realmBase * layerFactor * endlessFactor;
  }

  function getEnemyDmgScale() {
    const p = G.player;
    const realmBase = REALM_SCALING[clamp(p.realmIdx, 0, REALM_SCALING.length - 1)];
    const layerFactor = p.realmIdx === 0 ? 1.0 : Math.pow(THREAT_DMG_GROWTH, Math.min(p.layer - 1, 11));
    return realmBase * layerFactor;
  }

  // 每种怪物原型拥有独立的成长斜率与偏科抗性成长（越往后期，物种数值分化越鲜明！）
  const ARCHETYPE_GROWTH = {
    wolf:                { hpExp: 0.88, dmgExp: 0.98, spdPerR: 5.5, physR: 0.012, qiR: 0.012, soulR: 0.008 },
    boar:                { hpExp: 1.24, dmgExp: 1.08, spdPerR: 2.2, physR: 0.058, qiR: 0.010, soulR: 0.008 },
    toad:                { hpExp: 0.92, dmgExp: 1.20, spdPerR: 1.8, physR: 0.010, qiR: 0.054, soulR: 0.015 },
    wraith:              { hpExp: 0.78, dmgExp: 1.18, spdPerR: 4.5, physR: 0.008, qiR: 0.012, soulR: 0.056 },
    field_elite:         { hpExp: 1.30, dmgExp: 1.14, spdPerR: 3.0, physR: 0.036, qiR: 0.032, soulR: 0.022 },
    extreme_abyss_beast: { hpExp: 1.36, dmgExp: 1.20, spdPerR: 3.5, physR: 0.038, qiR: 0.038, soulR: 0.030 },
    extreme_elite:       { hpExp: 1.28, dmgExp: 1.16, spdPerR: 2.8, physR: 0.034, qiR: 0.032, soulR: 0.025 }
  };

  function spawnEnemy(kind, customPos = null, opts = {}) {
    const p = G.player;
    let x, y;
    if (customPos) {
      x = clamp(customPos.x, 30, ARENA_W - 30);
      y = clamp(customPos.y, 30, ARENA_H - 30);
    } else {
      const a = Math.random() * Math.PI * 2;
      const r = rand(140, 215);
      x = clamp(p.x + Math.cos(a) * r, 26, ARENA_W - 26);
      y = clamp(p.y + Math.sin(a) * r, 26, ARENA_H - 26);
    }

    const hpScale = getEnemyHpScale();
    const dmgScale = getEnemyDmgScale();
    const g = ARCHETYPE_GROWTH[kind] || ARCHETYPE_GROWTH.wolf;
    const progStep = Math.max(0, (p.realmIdx - 1) + (p.layer - 1) / 9);
    // 不同物种随境界/层数拉开血攻曲线差异（而非统一等比放大！）
    const archHpMult = Math.pow(1 + progStep * 0.22, g.hpExp - 1);
    const archDmgMult = Math.pow(1 + progStep * 0.20, g.dmgExp - 1);

    const calHp = Meta.hasCalamity('cal_hp') ? 1.25 : 1.0;
    const calDmg = Meta.hasCalamity('cal_dmg') ? 1.20 : 1.0;
    const calSpd = Meta.hasCalamity('cal_spd') ? 1.15 : 1.0;
    const rDelta = Math.max(0, p.realmIdx - 1);
    // 经验与灵石慢速随大境界微涨，避免后期经验通胀导致秒升级
    const xpScale = 1 + rDelta * 0.22;
    const stoneScale = 1 + rDelta * 0.25;

    const defs = {
      // 山野狼妖（迅捷群袭型：低血成长、高移速成长，筑基起成对突袭）
      wolf: {
        name: '山野狼妖', sprite: 'wolf', hp: 90 * hpScale * archHpMult * calHp, dmg: 15 * dmgScale * archDmgMult * calDmg,
        speed: (48 + Math.min(28, rDelta * g.spdPerR + p.layer * 0.5)) * calSpd, dmgType: 'phys',
        physRes: 0.12, qiRes: 0.12, soulRes: 0.08, radius: 7, xp: Math.round(12 * xpScale), stones: Math.round(4 * stoneScale), scaleDraw: 1.15
      },
      // 重甲猪妖（物防重坦型：高血成长 + 物抗陡增至68%，逼迫叠破甲或混伤）
      boar: {
        name: '重甲猪妖', sprite: 'boar', hp: 155 * hpScale * archHpMult * calHp, dmg: 20 * dmgScale * archDmgMult * calDmg,
        speed: (36 + Math.min(14, rDelta * g.spdPerR)) * calSpd, dmgType: 'phys',
        physRes: 0.42, qiRes: 0.10, soulRes: 0.05, radius: 8, xp: Math.round(17 * xpScale), stones: Math.round(6 * stoneScale), scaleDraw: 1.25,
        charger: true, chargeTimer: rand(Math.max(1.2, 2.0 - rDelta * 0.16), Math.max(1.8, 2.7 - rDelta * 0.18))
      },
      // 灵壳毒蟾（远程灵炮型：高灵伤成长 + 灵抗陡增 + 随境界升级双发/三连扇形弹幕！）
      toad: {
        name: '灵壳毒蟾', sprite: 'toad', hp: 110 * hpScale * archHpMult * calHp, dmg: 17 * dmgScale * archDmgMult * calDmg,
        speed: (33 + Math.min(10, rDelta * g.spdPerR)) * calSpd, dmgType: 'qi',
        physRes: 0.08, qiRes: 0.42, soulRes: 0.12, radius: 7, xp: Math.round(16 * xpScale), stones: Math.round(6 * stoneScale), scaleDraw: 1.15,
        shooter: true, shootTimer: rand(1.5, 2.4)
      },
      // ★ 蚀魂妖灵（神魂骚扰型：脆皮高速、高魂伤与高魂抗，盘活主角神魂防御与清心丹！）
      wraith: {
        name: '蚀魂妖灵', sprite: 'wraith', hp: 78 * hpScale * archHpMult * calHp, dmg: 17 * dmgScale * archDmgMult * calDmg,
        speed: (52 + Math.min(22, rDelta * g.spdPerR)) * calSpd, dmgType: 'soul',
        physRes: 0.08, qiRes: 0.10, soulRes: 0.38, radius: 7, xp: Math.round(15 * xpScale), stones: Math.round(5 * stoneScale), scaleDraw: 1.18,
        wraithDrift: true
      },
      field_elite: {
        name: '荒野巡山妖将', sprite: 'field_elite', hp: 330 * hpScale * archHpMult * calHp, dmg: 25 * dmgScale * archDmgMult * calDmg,
        speed: (42 + Math.min(15, rDelta * g.spdPerR)) * calSpd, dmgType: 'phys',
        physRes: 0.30, qiRes: 0.26, soulRes: 0.14, radius: 11, xp: Math.round(48 * xpScale), stones: Math.round(22 * stoneScale), scaleDraw: 1.55,
        isElite: true, charger: true, chargeTimer: 2.0
      },
      extreme_abyss_beast: {
        name: '极境劫兽', sprite: 'boss_demon', hp: 420 * hpScale * archHpMult * calHp, dmg: 27 * dmgScale * archDmgMult * calDmg,
        speed: (46 + Math.min(16, rDelta * g.spdPerR)) * calSpd, dmgType: 'soul',
        physRes: 0.34, qiRes: 0.34, soulRes: 0.20, radius: 11, xp: Math.round(65 * xpScale), stones: Math.round(28 * stoneScale), scaleDraw: 1.48,
        isElite: true, mirrorShooter: true, shootTimer: 1.7
      },
      // 登天极境台专属：一次列阵 13 只极境镇碑将（每斩 1 只掉 1 极境机缘！）
      extreme_elite: {
        name: '极境镇碑将', sprite: 'extreme_elite', hp: 345 * hpScale * archHpMult * calHp, dmg: 26 * dmgScale * archDmgMult * calDmg,
        speed: (39 + Math.min(14, rDelta * g.spdPerR)) * calSpd, dmgType: 'soul',
        physRes: 0.28, qiRes: 0.26, soulRes: 0.14, radius: 12, xp: Math.round(45 * xpScale), stones: Math.round(18 * stoneScale), scaleDraw: 1.55,
        isElite: true, isExtremeGuard: true, shootTimer: rand(1.8, 4.2), slamTimer: rand(2.8, 5.8)
      }
    };

    const d = defs[kind] || defs.wolf;
    const enemy = {
      id: Math.random(), kind, ...d,
      physRes: Math.min(0.68, d.physRes + rDelta * g.physR),
      qiRes: Math.min(0.66, d.qiRes + rDelta * g.qiR),
      soulRes: Math.min(0.62, d.soulRes + rDelta * g.soulR),
      maxHp: d.hp,
      x, y, kbX: 0, kbY: 0, facing: 1, flash: 0, ftCd: 0, ftAcc: 0,
      slowTimer: 0,
      talismanMarks: 0,
      armorBreakTimer: 0, burnTimer: 0, burnTick: 0, burnDmg: 0, shockTimer: 0, soulRotTimer: 0,
      chargeState: 'idle', chargeAngle: 0, chargeStateTimer: 0
    };
    if (opts.affix) applyEliteAffix(enemy, opts.affix);
    G.enemies.push(enemy);
  }

  // ==================== 🏮 云游仙坊商店（节点为主 3/6/9层+破大境 + 九层/无尽每90秒游商补货兜底 + 刷新费递增！） ====================
  function getShopRefreshCost() {
    if (!G) return SHOP_REFRESH_COSTS[0];
    return SHOP_REFRESH_COSTS[Math.min(G.shopRefreshCount || 0, SHOP_REFRESH_COSTS.length - 1)];
  }

  function restockShop(reasonText = '') {
    if (!G) return;
    G.shopTimer = SHOP_TIMER_INTERVAL;
    rollShopStock();
    if (reasonText && G.player) {
      addFloatText(G.player.x, G.player.y - 26, `🏮 ${reasonText} [F]!`, '#f5c85b', true);
    }
  }

  // 同一件法宝：每多买一件价格 ×1.5（基础件最多 3 件；构筑件唯一、不再出现）。
  function getShopRelicPrice(ref, owned, realmIdx) {
    const priceScale = 1 + Math.max(0, (realmIdx || 1) - 1) * 0.35;
    return Math.round(ref.price * priceScale * Math.pow(SHOP_COPY_PRICE_MULT, Math.max(0, owned || 0)));
  }

  // ==================== v1.5+：法宝四槽佩戴饰品（法宝/护符/灵佩/本命） ====================
  const RELIC_SLOT_NAMES = { treasure: '法宝', talisman: '护符', spirit: '灵佩', charm: '本命' };
  function getOwnedRelicCount(p, id) { return (p.shopBag && p.shopBag[id]) || 0; }
  function getRelicLayers(ref, p) { return ref.slot === 'stack' ? Math.min(ref.maxCopies || 3, getOwnedRelicCount(p, ref.id)) : 1; }

  // 可装备效果的施加与移除（sign=+1 装备 / −1 卸下）；基础件按已拥有层数生效，满 3 层带圆满小加成。
  function applyRelicEffect(ref, p, sign, layers = 1) {
    const L = Math.max(1, layers || 1);
    const fullStack = L >= 3 ? 1 : 0;
    switch (ref.id) {
      case 'sr_mp_jade': p.extraMpRegen += 1.0 * L * sign; p.metaBonusMp += 12 * L * sign; if (fullStack) p.extraCdr += 0.04 * sign; break;
      case 'sr_iron_heart': p.metaBonusHp += (22 * L + 25 * fullStack) * sign; p.metaBonusPdef += 8 * L * sign; break;
      case 'sr_wind_boot': p.moveSpeedBonus += (0.07 * L + 0.04 * fullStack) * sign; p.dodgeCdMult *= Math.pow(0.94, L * sign); break;
      case 'sr_soul_bell': p.metaBonusSdef += 12 * L * sign; p.soul += 2 * L * sign; if (fullStack) p.extraCrit += 0.03 * sign; break;
      case 'sr_whetstone': p.damageMult += 0.07 * sign; p.atkSpeedMult *= Math.pow(0.95, sign); break;
      case 'sr_crit_gem': p.extraCrit += 0.05 * sign; p.critMult += 0.20 * sign; break;
      case 'sr_gourd_cd': p.extraCdr += 0.08 * sign; p.metaBonusMp += 20 * sign; p.extraMpRegen += 1.0 * sign; break;
      case 'sr_pen_orb': p.resPen += 0.07 * sign; p.damageMult += 0.06 * sign; break;
      case 'sr_blood_ring': p.lifeSteal += 0.025 * sign; p.phy += 2 * sign; break;
      case 'sr_dao_fruit': p.phy += 3 * sign; p.qi += 3 * sign; p.soul += 3 * sign; p.damageMult += 0.10 * sign; break;
      case 'sr_mana_ring': p.spellPowerMult *= Math.pow(1.30, sign); p.spellCostMult *= Math.pow(1.25, sign); break;
      case 'sr_blood_pact': p.lifeSteal += 0.08 * sign; p.maxHpMult *= Math.pow(0.85, sign); break;
      case 'sr_shield_seal': p.shieldDamageBonus += 0.25 * sign; p.unshieldedVulnerability += 0.10 * sign; break;
      case 'sr_thunder_stone': p.reactionMult *= Math.pow(1.60, sign); p.maxMpMult *= Math.pow(0.85, sign); break;
      case 'sr_wealth_seal': p.hasWealthSeal = sign > 0; break;
      // v1.5 掉落佩饰（12 件）
      case 'acc_ember_ring': p.reactionMult *= Math.pow(1.30, sign); break;
      case 'acc_storm_ring': p.shockChainChanceBonus += 0.20 * sign; p.shockChainDmgMult *= Math.pow(1.15, sign); break;
      case 'acc_hunt_ring': p.fullHpHunter = sign > 0; break;
      case 'acc_blood_ring': p.killHealPct += 0.03 * sign; p.killMpOnKill += 4 * sign; break;
      case 'acc_guard_jade': p.guardJadeEnabled = sign > 0; if (sign < 0) p.guardJadeCd = 0; break;
      case 'acc_herb_jade': p.healingMult += 0.25 * sign; break;
      case 'acc_still_jade': p.soulTakenMult *= Math.pow(0.88, sign); break;
      case 'acc_frost_jade': p.slowQiBonus = sign > 0; break;
      case 'acc_wind_bell': p.dodgeCdMult *= Math.pow(0.90, sign); p.moveSpeedBonus += 0.04 * sign; break;
      case 'acc_wealth_bell': p.stoneBonus += 0.20 * sign; break;
      case 'acc_soul_bell': p.rotDamageBonus += 0.15 * sign; p.soulKillHealPct += 0.02 * sign; break;
      case 'acc_swift_bell': p.extraCdr += 0.08 * sign; p.maxHpMult *= Math.pow(0.92, sign); break;
      // v1.5 九职业本命佩（独立本命槽）
      case 'acc_charm_sword': p.extraCrit += 0.05 * sign; p.critMult += 0.15 * sign; p.swordCharmBoost = sign > 0; break;
      case 'acc_charm_mage': p.extraCdr += 0.08 * sign; p.metaBonusMp += 25 * sign; break;
      case 'acc_charm_body': p.metaBonusHp += 40 * sign; p.metaBonusPdef += 12 * sign; break;
      case 'acc_charm_talisman': p.extraCrit += 0.04 * sign; p.damageMult += 0.04 * sign; break;
      case 'acc_charm_array': p.metaBonusSdef += 15 * sign; p.extraMpRegen += 1.0 * sign; break;
      case 'acc_charm_alchemy': p.healingMult += 0.15 * sign; p.metaBonusHp += 25 * sign; break;
      case 'acc_charm_dual_bq': p.phy += 3 * sign; p.qi += 3 * sign; break;
      case 'acc_charm_dual_st': p.extraCrit += 0.04 * sign; p.extraCdr += 0.04 * sign; break;
      case 'acc_charm_soul': p.soul += 4 * sign; p.metaBonusSdef += 10 * sign; break;
      default: break;
    }
  }

  // 购买瞬间效果（与佩戴无关；不是装备时的持续属性）
  function applyRelicPurchaseInstant(ref, p) {
    if (ref.id === 'sr_iron_heart') p.heal(22, false);
    else if (ref.id === 'sr_dao_fruit') {
      p.heal(p.maxHp * 0.35, false);
      p.mp = Math.min(p.maxMp, p.mp + p.maxMp * 0.35);
    }
  }

  function findRelicById(id) {
    return SHOP_RELICS.find((r) => r.id === id)
      || ACCESSORY_DROPS.find((r) => r.id === id)
      || Object.values(CLASS_ACCESSORIES).find((r) => r.id === id)
      || null;
  }
  function ownsRelicRef(p, ref) {
    if (!ref) return false;
    if (ref.isAccessory) return !!(p.ownedAccessories && p.ownedAccessories[ref.id]);
    return getOwnedRelicCount(p, ref.id) > 0;
  }
  function pickUnownedAccessoryDrop() {
    const p = G.player;
    const pool = ACCESSORY_DROPS.filter((a) => !(p.ownedAccessories && p.ownedAccessories[a.id]));
    return pool.length ? pick(pool) : null;
  }  function grantAccessory(p, item, announce = true) {
    if (!item) return null;
    p.ownedAccessories = p.ownedAccessories || {};
    if (p.ownedAccessories[item.id]) return null;
    p.ownedAccessories[item.id] = true;
    let auto = false;
    if (!p.equippedRelics[item.equipSlot]) auto = equipRelic(item.equipSlot, item.id);
    if (announce) {
      showBanner(`获得佩饰 · ${item.name}`, `${RELIC_SLOT_NAMES[item.equipSlot]}槽 ｜ ${item.desc}${auto ? '（已自动佩戴）' : '（可在人物属性[装备]佩戴）'}`, 2.6);
    }
    return item;
  }
  function grantClassCharm(p) {
    if (p.classCharmGiven) return null;
    p.classCharmGiven = true;
    const cid = getOutfitClassId(p);
    const item = CLASS_ACCESSORIES[cid] || CLASS_ACCESSORIES.sword;
    return grantAccessory(p, item, false);
  }

  function equipRelic(slot, id) {
    if (!G || !G.player || !RELIC_SLOT_NAMES[slot]) return false;
    const p = G.player;
    const curId = p.equippedRelics[slot] || null;
    const nextId = id || null;
    if (nextId && nextId !== curId) {
      const ref = findRelicById(nextId);
      if (!ref || ref.equipSlot !== slot || !ownsRelicRef(p, ref)) return false;
    }
    if (curId === nextId) return true;
    if (curId) {
      const oldRef = findRelicById(curId);
      if (oldRef) applyRelicEffect(oldRef, p, -1, getRelicLayers(oldRef, p));
    }
    p.equippedRelics[slot] = nextId;
    if (nextId) {
      const ref = findRelicById(nextId);
      applyRelicEffect(ref, p, +1, getRelicLayers(ref, p));
    }
    p.hp = Math.min(p.hp, p.maxHp); p.mp = Math.min(p.mp, p.maxMp);
    return true;
  }

  // ==================== v1.4：服饰（冠/袍/履 三槽，职业专属两阶；套装 2/3 件） ====================
  function getOutfitClassId(p) {
    const cfg = Meta.getClassById(p.pathId);
    return (cfg && cfg.isCustomFused) ? cfg.primaryId : p.pathId;
  }
  function getOutfitProfile(p) { return OUTFIT_PROFILES[getOutfitClassId(p)] || OUTFIT_PROFILES.sword; }
  function isOutfitTierUnlocked(p, tier) {
    if (tier <= 1) return true;
    const cid = getOutfitClassId(p);
    if (tier === 2) return ((Meta.data.classBestRealm || {})[cid] || 0) >= 2;
    if (tier === 3) return !!(Meta.data.classExtremeClears && Meta.data.classExtremeClears[cid]);
    return false;
  }
  function outfitTierValue(def, tier) {
    return tier === 3 ? def[2] * 1.25 : (tier === 2 ? def[2] : def[1]);
  }
  function getOutfitPieceName(p, tier, slot) {
    const prof = getOutfitProfile(p);
    const cid = getOutfitClassId(p);
    const setName = tier === 3 ? (OUTFIT_T3_NAMES[cid] || '极境') : (prof.names[tier === 2 ? 1 : 0]);
    return `${setName}${OUTFIT_PIECES[slot]}`;
  }
  function addPlayerStat(p, stat, delta) {
    if (!stat || !delta) return;
    p[stat] = (p[stat] || 0) + delta;
  }
  function applyOutfitStats(p, sign) {
    if (!p.outfit) return;
    const prof = getOutfitProfile(p);
    for (const slot of ['crown', 'robe', 'boots']) {
      const t = p.outfit[slot] || 0;
      if (!t) continue;
      const def = prof[slot];
      addPlayerStat(p, def[0], sign * outfitTierValue(def, t));
    }
    for (const t of [1, 2, 3]) {
      const cnt = ['crown', 'robe', 'boots'].filter((s) => (p.outfit[s] || 0) === t).length;
      if (cnt >= 2) { const d2 = prof.set2; addPlayerStat(p, d2[0], sign * outfitTierValue(d2, t)); }
      if (cnt >= 3) { const d3 = prof.set3; addPlayerStat(p, d3[0], sign * outfitTierValue(d3, t)); }
    }
  }
  function initOutfitForPlayer(p) {
    if (!p || p.realmIdx === 0) { p.outfit = null; return; }
    const cid = getOutfitClassId(p);
    const saved = (Meta.data.outfitPick || {})[cid] || null;
    const out = { crown: 1, robe: 1, boots: 1 };
    if (saved) {
      for (const slot of ['crown', 'robe', 'boots']) {
        const v = saved[slot];
        if ([0, 1].includes(v)) out[slot] = v;
        else if ((v === 2 || v === 3) && isOutfitTierUnlocked(p, v)) out[slot] = v;
      }
    }
    p.outfit = out;
    applyOutfitStats(p, +1);
  }
  function setOutfitSlot(slot, tier) {
    if (!G || !G.player) return false;
    const p = G.player;
    if (!['crown', 'robe', 'boots'].includes(slot)) return false;
    const t = Math.max(0, Math.min(3, tier | 0));
    if (t >= 2 && !isOutfitTierUnlocked(p, t)) return false;
    if (!p.outfit) p.outfit = { crown: 1, robe: 1, boots: 1 };
    if (p.outfit[slot] === t) return true;
    applyOutfitStats(p, -1);
    p.outfit[slot] = t;
    applyOutfitStats(p, +1);
    p.hp = Math.min(p.hp, p.maxHp); p.mp = Math.min(p.mp, p.maxMp);
    const cid = getOutfitClassId(p);
    Meta.data.outfitPick = Meta.data.outfitPick || {};
    Meta.data.outfitPick[cid] = { ...p.outfit };
    Meta.save();
    return true;
  }
  const OUTFIT_STAT_LABEL = { phy: '体魄', qi: '灵力', soul: '魂力', extraCrit: '暴击率', critMult: '暴击伤害', extraCdr: '冷却缩减', metaBonusHp: '气血', metaBonusMp: '灵力', metaBonusPdef: '物防', metaBonusSdef: '魂防', extraMpRegen: '回灵/秒', moveSpeedBonus: '移速', damageMult: '全伤' };
  const OUTFIT_STAT_PCT = new Set(['extraCrit', 'critMult', 'extraCdr', 'moveSpeedBonus', 'damageMult']);
  function formatOutfitStat(stat, v) {
    return `${OUTFIT_STAT_LABEL[stat] || stat} +${OUTFIT_STAT_PCT.has(stat) ? Math.round(v * 100) + '%' : (Math.round(v * 10) / 10)}`;
  }
  function getPlayerSprite(p) {
    if (!p || p.realmIdx === 0) return 'mortal';
    const cfg = Meta.getClassById(p.pathId);
    const cid = getOutfitClassId(p);
    if (p.outfit && p.outfit.robe >= 3) return `${cid}_t3`;
    if (p.outfit && p.outfit.robe >= 2) return `${cid}_t2`;
    if (cfg && cfg.isCustomFused) return 'custom_fused';
    return cid;
  }

  function rollShopStock() {
    const p = G.player;
    const items = [];
    const priceScale = 1 + Math.max(0, p.realmIdx - 1) * 0.35;
    const bag = p.shopBag || {};
    const owned = (id) => bag[id] || 0;
    const tierAllowed = (q) => p.realmIdx >= 3 ? true : (p.realmIdx === 2 ? q !== 'gold' : (q === 'green' || q === 'blue' || q === 'purple'));

    // 1~4 号槽：2 基础可叠件 + 2 构筑件（池子不够时从另一池补齐，同一次货架不重复）
    const stackPool = SHOP_RELICS.filter((r) => r.slot === 'stack' && owned(r.id) < r.maxCopies && tierAllowed(r.quality));
    const buildPool = SHOP_RELICS.filter((r) => r.slot === 'build' && owned(r.id) === 0 && tierAllowed(r.quality));
    const picked = [];
    shuffle(stackPool).forEach((r) => { if (picked.length < 2 && !picked.some((x) => x.id === r.id)) picked.push(r); });
    shuffle(buildPool).forEach((r) => { if (picked.length < 4 && !picked.some((x) => x.id === r.id)) picked.push(r); });
    shuffle(stackPool).forEach((r) => { if (picked.length < 4 && !picked.some((x) => x.id === r.id)) picked.push(r); });
    shuffle(buildPool).forEach((r) => { if (picked.length < 4 && !picked.some((x) => x.id === r.id)) picked.push(r); });

    picked.slice(0, 4).forEach((sr) => {
      const n = owned(sr.id);
      items.push({
        uid: `sr_${sr.id}_${Math.random().toString(36).slice(2, 6)}`,
        kind: 'shop_relic', ref: sr, name: sr.name, quality: sr.quality,
        badge: sr.slot === 'stack' ? `可叠 ${Math.min(n + 1, sr.maxCopies)}/${sr.maxCopies}` : '构筑 · 唯一',
        price: getShopRelicPrice(sr, n, p.realmIdx), desc: sr.desc, sold: false
      });
    });

    // 5 号槽：快捷丹药
    const elx = pick(Object.values(ELIXIRS));
    items.push({
      uid: `elx_${elx.id}_${Math.random().toString(36).slice(2, 6)}`,
      kind: 'elixir', ref: elx, name: `丹药 · ${elx.name}`, quality: 'green',
      badge: '快捷丹药 [R]', price: Math.round(40 * priceScale), desc: elx.desc, sold: false
    });

    // 6 号槽：黑市（筑基+黑胚 / 未收录大道词条 / 稀有铭文 / 古宝）——同样受大境界品阶过滤（v1.4 修复越级）
    const unownedAffixes = FUSION_AFFIXES.filter((a) => tierAllowed(a.quality) && !Meta.data.ownedAffixes.includes(a.id));
    const allowedRareRunes = FORGE_DATA.rareRunes.filter((r) => tierAllowed(r.quality));
    const roll = Math.random();
    if (p.realmIdx >= 2 && roll < 0.25) {
      const emb = pickClassEmbryo();
      items.push({
        uid: `emb_${emb.id}_${Math.random().toString(36).slice(2, 6)}`,
        kind: 'embryo', ref: emb, name: `黑市 · ${emb.name}`, quality: 'black',
        badge: '本职业黑胚', price: Math.round(180 * priceScale), desc: emb.desc, sold: false
      });
    } else if (unownedAffixes.length > 0 && roll < 0.55) {
      const af = pick(unownedAffixes);
      items.push({
        uid: `af_${af.id}_${Math.random().toString(36).slice(2, 6)}`,
        kind: 'affix', ref: af, name: `大道词条 · ${af.name}`, quality: af.quality,
        badge: '永久收录融合', price: Math.round(120 * priceScale), desc: af.desc, sold: false
      });
    } else if (roll < 0.80) {
      const rr = pick(allowedRareRunes.length ? allowedRareRunes : FORGE_DATA.rareRunes);
      items.push({
        uid: `rr_${rr.id}_${Math.random().toString(36).slice(2, 6)}`,
        kind: 'rare_rune', ref: rr, name: `稀有铭文 · ${rr.name}`, quality: rr.quality,
        badge: '锻造铭文+1次', price: Math.round(85 * priceScale), desc: rr.desc, sold: false
      });
    } else {
      const rel = pick(FORGE_DATA.relics);
      items.push({
        uid: `rel_${rel.id}_${Math.random().toString(36).slice(2, 6)}`,
        kind: 'relic', ref: rel, name: `古宝器灵 · ${rel.name}`, quality: 'purple',
        badge: '器阁熔炼古宝', price: Math.round(110 * priceScale), desc: rel.desc, sold: false
      });
    }

    G.shopItems = items;
    G.shopHasNew = true;
  }

  function openShopModal() {
    if (!G || G.player.realmIdx === 0 || G.boss || G.activeRealm || state !== 'playing') return;
    if (G.shopItems.length === 0) rollShopStock();
    G.shopHasNew = false;
    state = 'paused_modal';
    el.modalShop.classList.remove('hidden');
    renderShopModal();
  }

  function closeShopModal() {
    el.modalShop.classList.add('hidden');
    state = 'playing';
    updateHud();
  }

  function renderShopModal(logMsg = null) {
    const p = G.player;
    const refCost = getShopRefreshCost();
    el.shopStones.textContent = p.stones;
    el.btnShopRefresh.textContent = `🎲 刷新货架（${refCost} 灵石）`;
    el.btnShopRefresh.disabled = p.stones < refCost;
    if (logMsg) el.shopLog.innerHTML = logMsg;
    else {
      const nextHint = (p.layer >= 9 || G.mode === 'endless')
        ? `游商定时补货倒计时：${Math.ceil(G.shopTimer)}s（手动刷新费在本大境界内递增，补货不重置）`
        : `下次自动上新：${p.layer < 3 ? '三层' : (p.layer < 6 ? '六层' : '九层')}（每逢 3/6/9 层与破大境上新；手动刷新费在本大境界内递增，破大境才重置）`;
      el.shopLog.innerHTML = `🏮 ${nextHint}`;
    }

    el.shopGrid.innerHTML = '';
    G.shopItems.forEach((item) => {
      const q = QUALITY_TIERS[item.quality] || QUALITY_TIERS.white;
      const canBuy = !item.sold && p.stones >= item.price && (item.kind !== 'elixir' || p.elixirs.length < 3);
      const slotTxt = item.kind === 'shop_relic' && item.ref ? RELIC_SLOT_NAMES[item.ref.equipSlot] : '';
      const stackNote = (item.kind === 'shop_relic' && item.ref && item.ref.slot === 'stack')
        ? `<div class="card-desc" style="font-size:11px;color:#9fb3cc;">${item.sold ? `已购 ${p.shopBag[item.ref.id] || 0}/${item.ref.maxCopies || 3} 件；本货架售罄，叠层需下次上新/刷新再遇` : `本货架限购 1 件；可叠 ${item.ref.maxCopies || 3} 层（需再次上新/刷新），当前 ${p.shopBag[item.ref.id] || 0}/${item.ref.maxCopies || 3}`}</div>` : '';
      const btnTxt = item.sold ? '已购' : ((item.kind === 'elixir' && p.elixirs.length >= 3) ? '丹匣已满' : (p.stones < item.price ? `还差 ${item.price - p.stones}` : '购买'));
      const card = document.createElement('div');
      card.className = `shop-card card-q-${item.quality} ${item.sold ? 'sold' : ''}`;
      card.innerHTML = `
        <div class="card-top">
          <span class="card-title" style="font-size:14px;color:${q.color}">${item.name}</span>
          <div><span class="mini-badge q-${item.quality}">${item.badge}</span>${slotTxt ? `<span class="mini-badge" style="background:#1f2937;color:#93c5fd;">${slotTxt}槽</span>` : ''}</div>
        </div>
        <div class="card-desc" style="font-size:12px;">${item.desc}</div>
        ${stackNote}
        <div class="tc-foot">
          <span style="color:#f5c85b;font-weight:bold;font-size:13px;">${item.sold ? '已售罄' : `${item.price} 灵石`}</span>
          <button class="primary-btn" style="padding:5px 12px;font-size:12px" ${canBuy ? '' : 'disabled'}>${btnTxt}</button>
        </div>
      `;
      card.querySelector('button').onclick = () => buyShopItem(item);
      el.shopGrid.appendChild(card);
    });

    const ownedEntries = Object.entries(p.shopBag).filter(([, c]) => c > 0)
      .map(([id, c]) => {
        const sr = SHOP_RELICS.find((x) => x.id === id);
        return sr ? `<span class="mini-badge q-${sr.quality}">${sr.name}×${c}</span>` : '';
      }).join(' ');
    el.shopOwnedList.innerHTML = ownedEntries || '暂无（基础件最多叠 3 层；构筑件每件唯一、各有取舍）';
  }

  function buyShopItem(item) {
    const p = G.player;
    if (item.sold || p.stones < item.price) return;
    if (item.kind === 'elixir' && p.elixirs.length >= 3) return;
    if (item.kind === 'shop_relic') {
      const ref = item.ref;
      if ((p.shopBag[ref.id] || 0) >= (ref.maxCopies || 1)) {
        renderShopModal(`⚠ 【${ref.name}】已达持有上限（${ref.maxCopies || 1} 件），本件买不了。`);
        return;
      }
    }
    p.stones -= item.price;
    item.sold = true;
    SFX.pickup();

    let msg = '';
    if (item.kind === 'shop_relic') {
      const ref = item.ref;
      const prevLayers = getRelicLayers(ref, p);
      p.shopBag[ref.id] = (p.shopBag[ref.id] || 0) + 1;
      const nextLayers = getRelicLayers(ref, p);
      applyRelicPurchaseInstant(ref, p);
      const eq = p.equippedRelics[ref.equipSlot];
      if (!eq) {
        equipRelic(ref.equipSlot, ref.id);
        msg = `✅ 购入【${ref.name}】×${p.shopBag[ref.id]}，已自动佩戴到【${RELIC_SLOT_NAMES[ref.equipSlot]}】槽！可在人物属性[装备]换装。`;
      } else if (eq === ref.id) {
        if (prevLayers > 0) applyRelicEffect(ref, p, -1, prevLayers);
        applyRelicEffect(ref, p, +1, nextLayers);
        p.hp = Math.min(p.hp, p.maxHp); p.mp = Math.min(p.mp, p.maxMp);
        msg = `✅ 购入【${ref.name}】×${p.shopBag[ref.id]}，已佩戴 → 层数提升为 ${nextLayers}${nextLayers >= 3 && ref.slot === 'stack' ? '（已激活满层圆满加成！）' : ''}！`;
      } else {
        msg = `✅ 购入【${ref.name}】入法宝囊（已持有 ×${p.shopBag[ref.id]}），请在人物属性[装备]替换当前【${RELIC_SLOT_NAMES[ref.equipSlot]}】。`;
      }
    } else if (item.kind === 'elixir') {
      addElixir(item.ref.id);
      msg = `✅ 购入【${item.ref.name}】，按 [R] 随时服用！`;
    } else if (item.kind === 'rare_rune') {
      p.rareRunesInv[item.ref.id] = (p.rareRunesInv[item.ref.id] || 0) + 1;
      msg = `✅ 购入稀有铭文【${item.ref.name}】（剩 ${p.rareRunesInv[item.ref.id]} 次），可去 [E] 器阁镶嵌！`;
    } else if (item.kind === 'relic') {
      p.pendingRelics.push(item.ref);
      msg = `✅ 购入古宝【${item.ref.name}】，可去 [E] 器阁免费熔炼进武器！`;
    } else if (item.kind === 'embryo') {
      p.embryosInv.push({ uid: `${item.ref.id}_${Date.now()}`, embryoId: item.ref.id });
      msg = `★ 购入本职业黑胚【${item.ref.name}】，可去 [E] 器阁锻造或吞噬强化！`;
    } else if (item.kind === 'affix') {
      Meta.collectAffix(item.ref.id);
      msg = `★ 永久收录大道词条【${item.ref.name}】，已存入轮回殿造道炉！`;
    }
    renderShopModal(msg);
    updateHud();
  }

  // ==================== 九层专属【登天极境台（极境试炼）】 ====================
  function enterSecretRealm(realmId) {
    const cfg = SECRET_REALMS[realmId];
    if (!cfg) return;
    if (realmId === 'extreme_climb' && G.player.extremeTrialUsedThisRealm) {
      showBanner('本大境界已挑战过【登天极境台】', '每个大境界仅限进入一次，突破至下一大境界后才会重置机会！', 3.2);
      return;
    }
    if (realmId === 'extreme_climb') G.player.extremeTrialUsedThisRealm = true;
    G.enemies = []; G.enemyProjectiles = []; G.hazards = []; G.persistentZones = [];
    const extraClimbTime = Meta.getLv('nine_layer_call') * 5;
    G.activeRealm = { id: realmId, cfg, timer: cfg.duration + extraClimbTime, kills: 0, targetKills: cfg.targetKills };
    G.player.x = ARENA_W / 2; G.player.y = ARENA_H / 2;
    G.player.invulnTimer = Math.max(G.player.invulnTimer || 0, 2.5); // v1.5：极境台入场 2.5 秒庇护（首次体验不被瞬间集火）
    el.realmHud.classList.remove('hidden');
    SFX.awaken(); G.awakenFlash = 0.35;

    // 入场立刻按当前职业施加临时灰色天道诅咒（出极境台即解）！
    const cls = Meta.getClassById(G.player.pathId);
    const key = cls.isCustomFused ? cls.primaryId : G.player.pathId;
    const curseId = CLASS_TO_TRIAL_CURSE[key] || 'curse_no_regen';
    G.player.trialCurse = curseId;
    const curseObj = EXTREME_CLASS_CURSES[curseId];
    showBanner(`踏入【${cfg.name}】（本大境界限1次）· 诅咒降临！`, `⚠ 承受【${curseObj.name}】：${curseObj.penaltyDesc} ｜ 入场庇护 2.5 秒｜ 斩杀13守卫夺取极境机缘！`, 4.4);

    for (let i = 0; i < 13; i++) {
      const a = (i * Math.PI * 2) / 13;
      const rad = i % 2 === 0 ? 185 : 235;
      spawnEnemy('extreme_elite', { x: ARENA_W / 2 + Math.cos(a) * rad, y: ARENA_H / 2 + Math.sin(a) * rad });
    }
    updateHud();
  }

  function finishSecretRealm(success) {
    const ar = G.activeRealm;
    if (!ar) return;
    const p = G.player;
    const hadCurse = p.trialCurse;
    p.trialCurse = null; // 离开极境试炼立刻解除临时灰色诅咒！
    // v1.5：极境台全清时，地面上的 xp / 灵石 / 稀有铭文 / 黑胚 / 机缘一并入账；超时仍作废未拾取物。
    if (success) {
      for (const o of G.orbs) {
        if (o.kind === 'xp') gainXp(o.val || 0);
        else if (o.kind === 'stone') p.stones += (o.val || 0);
        else if (o.kind === 'rare_rune' && o.rune) p.rareRunesInv[o.rune.id] = (p.rareRunesInv[o.rune.id] || 0) + 1;
        else if (o.kind === 'embryo' && o.embryo) p.embryosInv.push({ uid: `${o.embryo.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, embryoId: o.embryo.id });
        else if (o.kind === 'extreme_token') p.extremeTokens += (o.val || 1);
        else if (o.kind === 'heal_herb') p.heal(p.maxHp * 0.14, false);
        else if (o.kind === 'relic' && o.relic) p.pendingRelics.push(o.relic);
      }
    }
    // 时间到离场：不自动收集未打死的守卫；失败时地面残留机缘作废。
    G.activeRealm = null; G.enemies = []; G.enemyProjectiles = []; G.hazards = []; G.persistentZones = []; G.orbs = [];
    el.realmHud.classList.add('hidden');
    // v1.4：离场回春——残缺状态离场不再直接残血进 Boss（成功/超时均生效，已陨落则不处理）。
    if (p.hp > 0) p.hp = Math.min(p.maxHp, p.hp + Math.round(p.maxHp * 0.35));

    const clearNote = hadCurse ? `【${EXTREME_CLASS_CURSES[hadCurse].name}】已自动解除！` : '';
    let accDropName = '';
    let t3New = false;
    if (success) {
      const accDrop = pickUnownedAccessoryDrop();
      if (accDrop) { grantAccessory(p, accDrop, false); accDropName = ` 获得佩饰【${accDrop.name}】！`; }
      // v1.5：首次用该职业全清极境台 → 解锁 T3 极境华服
      const t3Cid = getOutfitClassId(p);
      Meta.data.classExtremeClears = Meta.data.classExtremeClears || {};
      if (!Meta.data.classExtremeClears[t3Cid]) { Meta.data.classExtremeClears[t3Cid] = true; Meta.save(); t3New = true; }
    }
    const msg = success
      ? `${clearNote} 斩尽全部 13 只极境镇碑将！${accDropName}${t3New ? ' 解锁三阶【极境华服】（人物属性[装备]）！' : ''} 离场回复 35% 气血；需集齐机缘并将当前层修为拉满后按 [X] 破极（本境试炼已用，破大境重置）！`
      : `${clearNote} 试炼时间已到，离场回复 35% 气血；共斩杀 ${ar.kills}/13 守卫！未斩杀及未及时拾取的机缘不再收集（本境试炼已用，破大境重置）！`;
    if (success) {
      G.secretClears += 1;
      SFX.awaken(); G.awakenFlash = 0.45;
      if (Math.random() < 0.70) giveRandomRareRune(1);
      tryDropFusionAffix();
    }
    showBanner(success ? '★【登天极境台 · 十三将全灭！】' : '⛰【登天极境台 · 时间到离场】', msg, 4.2);
    updateHud();
  }

  function addElixir(id) {
    if (G.player.elixirs.length < 3) G.player.elixirs.push(id);
  }

  function useElixir() {
    if (state !== 'playing' || !G || G.player.elixirs.length === 0) return;
    const p = G.player;
    if (!Number.isInteger(p.elixirCursor) || p.elixirCursor < 0 || p.elixirCursor >= p.elixirs.length) p.elixirCursor = 0;
    const id = p.elixirs.splice(p.elixirCursor, 1)[0];
    if (p.elixirCursor >= p.elixirs.length) p.elixirCursor = 0;
    SFX.levelUp();
    if (id === 'heal') {
      const amt = Math.round(p.maxHp * 0.35);
      p.heal(amt, false); // 丹药可绕过禁自然回血诅咒！
      addFloatText(p.x, p.y - 16, `回春丹 +${amt}气血`, '#4ade80', true);
    } else if (id === 'mana') {
      p.mp = Math.min(p.maxMp, p.mp + p.maxMp * 0.65);
      p.buffs.mana_elixir = 5.0;
      addFloatText(p.x, p.y - 16, '聚灵丹 · 5秒零耗灵!', '#59c8ff', true);
    } else if (id === 'calm') {
      p.buffs.calm_elixir = 12.0;
      addFloatText(p.x, p.y - 16, '清心丹 · 魂防+45%!', '#d58cff', true);
    }
    // 丹修专属【丹气爆发】：服丹后 8 秒全伤大幅飙升！
    const cls = Meta.getClassById(p.pathId);
    if (p.pathId === 'alchemy' || (cls.isCustomFused && (cls.primaryId === 'alchemy' || cls.secondaryId === 'alchemy'))) {
      p.buffs.alchemy_burst = 8.0;
      addFloatText(p.x, p.y - 26, '丹气爆发 8s!', '#4ade80', true);
    }
    updateHud();
  }

  // v1.5：V 键切换下一次 [R] 要服的丹药（不再只能按队列吃第一颗）
  function cycleElixir() {
    if (state !== 'playing' || !G) return;
    const p = G.player;
    if (!p.elixirs || p.elixirs.length <= 1) return;
    p.elixirCursor = (p.elixirCursor + 1) % p.elixirs.length;
    addFloatText(p.x, p.y - 18, `下一颗：${ELIXIRS[p.elixirs[p.elixirCursor]].name}`, ELIXIRS[p.elixirs[p.elixirCursor]].color, true);
    updateHud();
  }

  function giveRandomRareRune(count = 1) {
    const rr = pick(FORGE_DATA.rareRunes);
    G.player.rareRunesInv[rr.id] = (G.player.rareRunesInv[rr.id] || 0) + count;
    return rr;
  }

  function pickClassEmbryo() {
    const p = G.player;
    const cls = Meta.getClassById(p.pathId);
    let targetClassId = p.pathId;
    if (cls && cls.isCustomFused) {
      targetClassId = Math.random() < 0.5 ? cls.primaryId : cls.secondaryId;
    }
    const matched = GROWABLE_EMBRYOS.find((e) => e.forClass === targetClassId);
    return matched || pick(GROWABLE_EMBRYOS);
  }

  function giveRandomEmbryo() {
    const emb = pickClassEmbryo();
    G.player.embryosInv.push({ uid: `${emb.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, embryoId: emb.id });
    return emb;
  }

  function tryDropFusionAffix() {
    const unowned = FUSION_AFFIXES.filter((a) => !Meta.data.ownedAffixes.includes(a.id));
    if (unowned.length === 0) return null;
    const picked = pick(unowned);
    Meta.collectAffix(picked.id);
    return picked;
  }

  // ==================== 破境特殊战（极境突破与高大境：Boss 数量更多且强度更强！） ====================
  function startBreakthroughTrial() {
    const p = G.player;
    if (G.boss || G.activeRealm || p.realmIdx === 0 || p.layer < 9) return;
    G.breakthroughResolved = false;
    G.enemies = []; G.enemyProjectiles = []; G.hazards = []; G.persistentZones = [];

    const nextRealm = p.realmIdx + 1;
    const isHeartDemon = nextRealm === 2;
    G.trialType = isHeartDemon ? 'heart_demon' : 'thunder';
    const hpScale = getEnemyHpScale();
    const dmgScale = getEnemyDmgScale();
    const calHp = Meta.hasCalamity('cal_hp') ? 1.25 : 1.0;
    const calDmg = Meta.hasCalamity('cal_dmg') ? 1.20 : 1.0;

    // 极境破阶（10/11/12层）与高大境界 → Boss 更多且更强！
    const extraExtreme = Math.max(0, p.layer - 9); // 0(9层), 1(10层), 2(11层), 3(12层)
    const bossCount = extraExtreme >= 3 ? 3 : ((extraExtreme >= 2 || nextRealm >= 3) ? 2 : 1);
    const mainHpMult = [1.0, 1.30, 1.55, 1.80][extraExtreme] * (1 + Math.max(0, nextRealm - 2) * 0.15);
    const mainDmgMult = [1.0, 1.15, 1.25, 1.32][extraExtreme];

    const makeBoss = (idx) => {
      const isMain = idx === 0;
      const ang = (idx * Math.PI * 2) / bossCount;
      const hpM = isMain ? mainHpMult : (mainHpMult * 0.62);
      const dmgM = isMain ? mainDmgMult : (mainDmgMult * 0.88);
      const baseHp = Math.round((isHeartDemon ? 960 : 1480) * hpScale * hpM * calHp);
      const baseDmg = Math.round((isHeartDemon ? 26 : 32) * dmgScale * dmgM * calDmg);
      const subTitle = idx === 1 ? '左护法·暗影分身' : '右护法·天劫神将';
      return {
        name: isMain
          ? (isHeartDemon ? '筑基心魔 · 暗影镜像' : `${REALM_NAMES[Math.min(nextRealm, 9)]}雷劫 · 九霄天灵`)
          : (isHeartDemon ? `心魔${subTitle}` : `雷劫${subTitle}`),
        sprite: isMain ? (isHeartDemon ? 'boss_demon' : 'boss_thunder') : (isHeartDemon ? 'mirror_shadow' : 'extreme_elite'),
        isBoss: true, isMainBoss: isMain, dmgType: isMain ? 'soul' : 'qi',
        physRes: isHeartDemon ? 0.32 : 0.24, qiRes: isHeartDemon ? 0.24 : 0.35, soulRes: isHeartDemon ? 0.08 : 0.14,
        hp: baseHp, maxHp: baseHp, dmg: baseDmg,
        speed: (isHeartDemon ? 48 : 44) + (isMain ? 0 : 5) + extraExtreme * 2,
        x: clamp(p.x + Math.cos(ang) * 120, 60, ARENA_W - 60),
        y: clamp(p.y + Math.sin(ang) * 95, 60, ARENA_H - 60),
        kbX: 0, kbY: 0, radius: isMain ? 15 : 12, scaleDraw: isMain ? 2.0 : 1.6, facing: -1, flash: 0,
        slowTimer: 0, talismanMarks: 0, armorBreakTimer: 0, burnTimer: 0, burnTick: 0, burnDmg: 0, shockTimer: 0, soulRotTimer: 0,
        skillTimer: 1.5 + idx * 0.8, patternIdx: idx % 2
      };
    };

    G.bosses = [];
    for (let i = 0; i < bossCount; i++) {
      const b = makeBoss(i);
      G.bosses.push(b);
      G.enemies.push(b);
    }
    G.boss = G.bosses[0];
    G.bossTotalMaxHp = G.bosses.reduce((s, b) => s + b.maxHp, 0);
    G.trialThunderTimer = 1.25;

    SFX.awaken();
    el.bossHud.classList.remove('hidden');
    el.bossName.textContent = bossCount > 1 ? `${G.boss.name} + ${bossCount - 1} 护法（${bossCount} Boss 联手！）` : G.boss.name;
    el.bossSub.textContent = `极境强化倍率 ${Math.round(mainHpMult * 100)}% | 物抗${Math.round(G.boss.physRes * 100)}% 灵抗${Math.round(G.boss.qiRes * 100)}% 魂抗${Math.round(G.boss.soulRes * 100)}%`;
    showBanner(
      bossCount > 1 ? `【极境破大境 · ${bossCount} 重天劫 Boss 降临！】` : (isHeartDemon ? '【筑基破境 · 心魔镜像战】' : '【九霄雷劫 · 破境试炼】'),
      bossCount > 1 ? '因已破入极境，天道降下多尊强化破境 Boss！全部斩灭方能结极品道果与觉醒极道神通！' : '击败强敌将解锁职业专属神通、大招三分支晋升、技能进化与本职业黑胚！',
      3.8
    );
    updateHud();
  }

  // ==================== 三系独立伤害 + 四大异常状态协同 ====================
  function calcDistanceFalloff(travelDist, optRange, maxRange) {
    const p = G.player;
    const effOpt = optRange * p.rangeMult, effMax = maxRange * p.rangeMult;
    if (travelDist <= effOpt) return 1.0;
    if (effMax <= effOpt) return p.minFalloff;
    return 1.0 - clamp((travelDist - effOpt) / (effMax - effOpt), 0, 1) * (1.0 - p.minFalloff);
  }

  function calcRadialFalloff(d, radius) {
    return d <= radius * 0.55 ? 1.0 : Math.max(G.player.minFalloff, 0.55);
  }

  function applyTypedDamage(e, rawBaseDmg, dmgSplit, opts = {}) {
    if (!e || e.hp <= 0) return;
    const p = G.player;
    const falloff = opts.falloff ?? 1.0;

    // 蚀魂增加被暴击率 +12%
    const bonusCritFromRot = e.soulRotTimer > 0 ? 0.12 : 0;
    const isCrit = opts.forceCrit || Math.random() < (p.critRate + bonusCritFromRot);
    const critFactor = isCrit ? p.effCritMult : 1.0;

    let totalDmg = 0, dominantType = 'phys', maxPart = -1;
    for (const [typeKey, ratio] of Object.entries(dmgSplit)) {
      if (!ratio || ratio <= 0) continue;
      const meta = DMG_TYPES[typeKey];
      let rawRes = e[meta.resKey] || 0;
      if (typeKey === 'phys' && e.armorBreakTimer > 0) rawRes = Math.max(0, rawRes - 0.20);
      if (typeKey === 'soul' && e.soulRotTimer > 0) rawRes = Math.max(0, rawRes - 0.18);
      const effRes = Math.max(0, rawRes - p.effResPen);
      let part = rawBaseDmg * ratio * p.getTypeMult(typeKey) * critFactor * falloff * (1 - effRes);
      if (typeKey === 'qi' && e.slowTimer > 0 && p.ultId === 'mage_b') part *= 1.35;
      if (typeKey === 'qi' && e.slowTimer > 0 && p.slowQiBonus) part *= 1.18;
      totalDmg += part;
      if (part > maxPart) { maxPart = part; dominantType = typeKey; }
    }

    if (e.soulRotTimer > 0 && p.divinePowers.includes('soul_reap')) totalDmg *= 1.40;
    if (p.fullHpHunter && e.hp >= e.maxHp - 0.5) totalDmg *= 1.20;
    if (p.rotDamageBonus > 0 && e.soulRotTimer > 0) totalDmg *= (1 + p.rotDamageBonus);
    if (e.isExtremeGuard) totalDmg *= (1 + Meta.getLv('nine_layer_call') * 0.12);
    totalDmg = Math.max(1, Math.round(totalDmg));
    // 妖将【玄盾】：先打护盾；护盾没破之前不扣气血、也不挂异常。
    if (e.shield > 0) {
      const absorbed = Math.min(e.shield, totalDmg);
      e.shield -= absorbed;
      totalDmg -= absorbed;
      addFloatText(e.x, e.y - 10, `盾 -${absorbed}`, '#f5c85b');
      if (totalDmg <= 0) { e.flash = 0.08; return; }
    }
    e.hp -= totalDmg;
    e.flash = 0.08;
    if (opts.slow) e.slowTimer = Math.max(e.slowTimer, opts.slow);

    // 极道神通【天道斩灵真眸】：所有攻击自动挂破甲 + 蚀魂！
    if (p.divinePowers.includes('ext_dao_eye')) {
      e.armorBreakTimer = Math.max(e.armorBreakTimer, 5.0);
      e.soulRotTimer = Math.max(e.soulRotTimer, 5.0);
    }

    // 四大修仙异常状态挂载 & 雷火寂灭引爆！
    if (opts.status === 'armor_break') e.armorBreakTimer = 5.0;
    if (opts.status === 'soul_rot') e.soulRotTimer = 5.0;
    if (opts.status === 'burn') {
      e.burnTimer = 4.0;
      e.burnDmg = Math.max(e.burnDmg || 0, Math.round(totalDmg * 0.22));
    }
    if (opts.status === 'shock') {
      e.shockTimer = 4.0;
      e.slowTimer = Math.max(e.slowTimer, 1.2);
      // 雷遇灼烧 → 触发【雷火寂灭】爆发！
      if (e.burnTimer > 0) {
        e.burnTimer = 0;
        const burst = Math.round(totalDmg * 0.75 * (p.reactionMult || 1));
        e.hp -= burst;
        if (p.advFlags.includes('mage_adv')) p.mp = Math.min(p.maxMp, p.mp + p.maxMp * 0.12);
        G.slashes.push({ type: 'ring', x: e.x, y: e.y, r: 30, color: '#fb923c', life: 0.2, maxLife: 0.2 });
        addFloatText(e.x, e.y - 18, `雷火寂灭 ${burst}!`, '#fb923c', true);
      }
    }

    // 职业专属玩法机制触发（严格对齐 v6：每职业 1 个清晰核心机制！）
    const isSwordTal = hasPathRole(p, 'dual_sword_talisman');
    // ① 符修 / 剑符双绝【符印引爆】：攻击贴符，叠满 3 层炸裂（灵55%爆炸 + 魂45%余震）！
    if ((dominantType === 'qi' || dominantType === 'soul') && (hasPathRole(p, 'talisman') || isSwordTal) && !opts.fromTalismanPop && e.hp > 0) {
      e.talismanMarks = (e.talismanMarks || 0) + 1;
      if (e.talismanMarks >= 3) {
        e.talismanMarks = 0;
        if (isSwordTal) p.swordIntent += 1; // 剑符双绝：符爆反充剑意！
        G.slashes.push({ type: 'ring', x: e.x, y: e.y, r: 44, color: '#ff9248', life: 0.2, maxLife: 0.2 });
        addFloatText(e.x, e.y - 20, '三符连爆!', '#ff9248', true);
        G.enemies.filter((oe) => oe.hp > 0 && dist(e.x, e.y, oe.x, oe.y) <= 44 + oe.radius).slice(0, 4)
          .forEach((oe) => applyTypedDamage(oe, 15 * REALM_SCALING[clamp(p.realmIdx, 1, 9)], { qi: 0.55, soul: 0.45 }, { status: 'burn', fromTalismanPop: true }));
      }
    }
    // ② 剑修 / 剑符双绝【御剑】：魂/灵每命中 4 次（佩戴青莲剑佩为 3 次）凝 1 道神识追踪剑意飞剑（魂伤）并缩闪避CD！
    if ((dominantType === 'soul' || dominantType === 'qi') && (hasPathRole(p, 'sword') || isSwordTal) && !opts.fromSwordIntent) {
      p.swordIntent += (isCrit && p.advFlags.includes('sword_adv')) ? 2 : 1;
      const needIntent = p.swordCharmBoost ? 3 : 4;
      if (p.swordIntent >= needIntent) {
        p.swordIntent = 0;
        p.dodgeCd = Math.max(0, p.dodgeCd - 0.30);
        const sa = Math.atan2(e.y - p.y, e.x - p.x);
        G.projectiles.push({
          startX: p.x, startY: p.y, x: p.x, y: p.y, vx: Math.cos(sa) * 255, vy: Math.sin(sa) * 255,
          dmg: 14 * REALM_SCALING[clamp(p.realmIdx, 1, 9)], dmgSplit: { soul: 1.0 }, status: 'soul_rot',
          homing: true, optRange: 115, maxRange: 155, radius: 5, pierceLeft: 1, hitCount: 0, life: 1.1,
          color: '#4de3b2', shape: 'sword', angle: sa, fromSwordIntent: true, hitSet: new Set()
        });
        addFloatText(p.x, p.y - 18, '剑意飞剑!', '#4de3b2');
      }
    }
    // ③ 魂修【蚀魂收割】：对带蚀魂且血量 < 25% 的非Boss妖兽直接处决并回血回灵！
    if (e.hp > 0 && !e.isBoss && hasPathRole(p, 'soul_reaper') && e.soulRotTimer > 0 && e.hp < e.maxHp * 0.25) {
      e.hp = 0;
      p.heal(p.maxHp * 0.05, false);
      p.mp = Math.min(p.maxMp, p.mp + 12);
      G.slashes.push({ type: 'ring', x: e.x, y: e.y, r: 28, color: '#e879f9', life: 0.18, maxLife: 0.18 });
      addFloatText(e.x, e.y - 18, '冥魂处决!', '#e879f9', true);
    }
    // 感电传导
    if (e.shockTimer > 0 && !opts.fromShockChain && Math.random() < 0.35 + (p.shockChainChanceBonus || 0)) {
      const near = findNearestEnemy(e.x, e.y, 60, e);
      if (near) {
        G.slashes.push({ type: 'lightning_line', x1: e.x, y1: e.y, x2: near.x, y2: near.y, life: 0.1, maxLife: 0.1, color: '#59c8ff' });
        applyTypedDamage(near, rawBaseDmg * 0.35 * (p.shockChainDmgMult || 1), { qi: 1.0 }, { fromShockChain: true });
      }
    }

    if (opts.kb && !e.isBoss && !e.isExtremeGuard) {
      const a = opts.angle ?? Math.atan2(e.y - p.y, e.x - p.x);
      e.kbX += Math.cos(a) * opts.kb; e.kbY += Math.sin(a) * opts.kb;
    }

    if (isCrit && p.advFlags.includes('sword_adv')) p.mp = Math.min(p.maxMp, p.mp + 5);
    if (isCrit && (p.advFlags.includes('sword_tal_adv') || p.fusionFlags.includes('sword_thunder')) && Math.random() < 0.35) {
      e.shockTimer = 4.0; e.slowTimer = Math.max(e.slowTimer, 1.0);
    }
    if (p.fusionFlags.includes('poison_soul') && Math.random() < 0.30) e.soulRotTimer = 5.0;
    if (p.fusionFlags.includes('ice_fire') && Math.random() < 0.25) { e.burnTimer = 4.0; e.burnDmg = Math.max(e.burnDmg || 0, Math.round(totalDmg * 0.2)); }

    if (p.effLifeSteal > 0) p.heal(totalDmg * p.effLifeSteal, false);
    if (isCrit && p.weapon.relicId === 'soul_mirror') {
      p.mp = Math.min(p.maxMp, p.mp + p.maxMp * 0.08);
      p.dodgeCd = Math.max(0, p.dodgeCd - 0.2);
    }
    if (isCrit && p.divinePowers.includes('sword_dan')) p.dodgeCd = Math.max(0, p.dodgeCd - 0.30);
    if (isCrit && !opts.fromSwordDan && p.divinePowers.includes('sword_dan') && Math.random() < 0.35) {
      fireLimitedHomingSword(true, 100, 140, REALM_SCALING[clamp(p.realmIdx, 1, 9)]);
    }
    if (opts.canChain && p.weapon.materialId === 'thunder_wood') {
      const near = findNearestEnemy(e.x, e.y, 65, e);
      if (near) {
        G.slashes.push({ type: 'lightning_line', x1: e.x, y1: e.y, x2: near.x, y2: near.y, life: 0.1, maxLife: 0.1, color: '#59c8ff' });
        applyTypedDamage(near, rawBaseDmg * 0.4, { qi: 1.0 }, { canChain: false, falloff: 0.8 });
      }
    }
    if (p.realmIdx > 0 && !opts.fromUlt) {
      p.ultCharge = Math.min(p.ultMax, p.ultCharge + (isCrit ? 2.2 : 1.3) * p.ultChargeMult);
    }

    SFX.hit(isCrit);
    // 零震动：受击只闪白、飘字、击退；不冻结时间、不晃镜头。

    const dmgCol = DMG_TYPES[dominantType].color;
    const fallMark = falloff < 0.92 ? '↓' : '';
    // 防眼花：同一敌人 0.35s 内的普通伤害合并为一个数字，暴击/击杀才立刻显示
    e.ftAcc = (e.ftAcc || 0) + totalDmg;
    if (isCrit || e.hp <= 0 || !(e.ftCd > 0)) {
      addFloatText(e.x, e.y - 10, isCrit ? `${e.ftAcc}!${fallMark}` : `${e.ftAcc}${fallMark}`, isCrit ? '#fde047' : dmgCol, isCrit);
      e.ftAcc = 0; e.ftCd = 0.35;
    }
    if (isCrit) spawnParticles(e.x, e.y, dmgCol, 3, 36, 2);

    if (e.hp <= 0) onEnemyKilled(e);
  }

  function advanceBlackGrowthOnKill() {
    const p = G.player;
    if (p.weapon.growable) {
      p.weapon.growthKills += 1;
      const need = 20 + p.weapon.growthLv * 12;
      if (p.weapon.growthKills >= need) {
        p.weapon.growthKills = 0; p.weapon.growthLv += 1;
        addFloatText(p.x, p.y - 22, `★黑兵成长 Lv.${p.weapon.growthLv}!`, '#fef08a', true);
        SFX.levelUp();
      }
    }
    p.spells.forEach((sp) => {
      if (sp.qualityId === 'black') {
        sp.growthKills = (sp.growthKills || 0) + 1;
        const need = 18 + (sp.growthLv || 0) * 10;
        if (sp.growthKills >= need) {
          sp.growthKills = 0; sp.growthLv = (sp.growthLv || 0) + 1;
          addFloatText(p.x, p.y - 18, `★黑技【${getSpellDisplayName(sp)}】成长!`, '#fef08a', true);
        }
      }
    });
  }

  function onEnemyKilled(e) {
    const p = G.player;
    G.totalKills += 1;
    if (e.isBoss) G.bossKills += 1;
    else if (e.isElite) { G.eliteKills += 1; if (e.isExtremeGuard) G.extremeGuardKills += 1; }
    else G.mobKills += 1;

    advanceBlackGrowthOnKill();
    if (p.realmIdx > 0) p.mp = Math.min(p.maxMp, p.mp + 2);
    spawnParticles(e.x, e.y, e.isBoss ? '#f5c85b' : '#94a3b8', e.isBoss ? 18 : 5, e.isBoss ? 95 : 46, e.isBoss ? 3 : 2);
    if (p.weapon.materialId === 'blood_stone') p.heal(3, false);
    if (p.killHealPct > 0) p.heal(p.maxHp * p.killHealPct, false);
    if (p.killMpOnKill > 0) p.mp = Math.min(p.maxMp, p.mp + p.killMpOnKill);
    if (e.soulRotTimer > 0 && p.soulKillHealPct > 0) p.heal(p.maxHp * p.soulKillHealPct, false);
    if (p.advFlags.includes('soul_adv') && e.soulRotTimer > 0) { p.heal(p.maxHp * 0.05, false); p.mp = Math.min(p.maxMp, p.mp + 10); }
    if (p.advFlags.includes('alchemy_adv') || hasPathRole(p, 'alchemy')) {
      p.alchemyKillCounter += 1;
      const needK = p.divinePowers.includes('alchemy_toxic') ? 14 : (p.advFlags.includes('alchemy_adv') ? 18 : 26);
      if (p.alchemyKillCounter >= needK) {
        p.alchemyKillCounter = 0;
        addElixir(pick(['heal', 'mana', 'calm']));
        addFloatText(p.x, p.y - 18, '丹修凝丹 +1!', '#4ade80');
      }
    }
    // 魂修专属神通【九幽冥域】：击杀蚀魂敌人引发 58px 灵魂连锁自爆！
    if (e.soulRotTimer > 0 && p.divinePowers.includes('soul_reap')) {
      G.slashes.push({ type: 'ring', x: e.x, y: e.y, r: 58, color: '#e879f9', life: 0.22, maxLife: 0.22 });
      const rb = REALM_SCALING[clamp(p.realmIdx, 1, 9)];
      G.enemies.filter((oe) => oe !== e && oe.hp > 0 && dist(e.x, e.y, oe.x, oe.y) <= 58 + oe.radius).slice(0, 4)
        .forEach((oe) => applyTypedDamage(oe, 24 * rb, { soul: 1.0 }, { status: 'soul_rot' }));
    }
    if (e.isBoss) {
      const aliveBosses = G.bosses.filter((b) => b !== e && b.hp > 0);
      if (aliveBosses.length === 0) {
        onBossDefeated();
      } else {
        G.boss = aliveBosses[0];
        p.stones += 25;
        addFloatText(e.x, e.y - 18, `斩灭破境护法！剩 ${aliveBosses.length} Boss!`, '#f5c85b', true);
      }
      return;
    }

    if (e.isExtremeGuard) {
      const isFinalClearKill = G.activeRealm && (G.activeRealm.kills + 1 >= G.activeRealm.targetKills);
      if (isFinalClearKill) p.extremeTokens += 1; // 第13只斩灭瞬间直接入账，不额外扫场
      else G.orbs.push({ kind: 'extreme_token', x: e.x, y: e.y - 5, val: 1 });
      const af = tryDropFusionAffix();
      if (af) addFloatText(e.x, e.y - 28, `收录大道词条【${af.name}】!`, '#fef08a', true);
      if (Math.random() < 0.25 && p.realmIdx >= 2) G.orbs.push({ kind: 'embryo', x: e.x + 10, y: e.y, embryo: pickClassEmbryo() });
      addFloatText(e.x, e.y - 18, '斩灭极境镇碑将！掉落【极境机缘】!', '#f5c85b', true);
    }

    if (G.activeRealm) {
      const trialCfg = G.activeRealm.cfg;
      const xpMult = trialCfg.xpMult;
      const stoneMult = trialCfg.stoneMult * (1 + Meta.getLv('fortune') * 0.12 + p.stoneBonus);
      G.orbs.push({ kind: 'xp', x: e.x + rand(-4, 4), y: e.y + rand(-4, 4), val: Math.round(e.xp * xpMult) });
      if (Math.random() < 0.72 || e.isElite) {
        G.orbs.push({ kind: 'stone', x: e.x + rand(-6, 6), y: e.y + rand(-6, 6), val: Math.max(1, Math.round(e.stones * stoneMult * STONE_DROP_MULT)) });
      }
      if (p.realmIdx >= 1 && (e.isElite ? Math.random() < 0.75 : Math.random() < 0.03)) {
        G.orbs.push({ kind: 'rare_rune', x: e.x + rand(-8, 8), y: e.y + rand(-6, 6), rune: pick(FORGE_DATA.rareRunes) });
      }
      G.activeRealm.kills += 1;
      // v1.5：先生成最后一只守卫的掉落，再结算清场（finishSecretRealm 成功时会把地面 xp/stone/铭文/黑胚一并入账）。
      if (G.activeRealm.kills >= G.activeRealm.targetKills) { finishSecretRealm(true); return; }
    }

    // 普通击杀掉落（极境台内的守卫已在上面 activeRealm 分支处理）
    if (!G.activeRealm) {
      const stoneMult = 1 + Meta.getLv('fortune') * 0.12 + p.stoneBonus;
      G.orbs.push({ kind: 'xp', x: e.x + rand(-4, 4), y: e.y + rand(-4, 4), val: Math.round(e.xp) });
      if (Math.random() < 0.72 || e.isElite) {
        G.orbs.push({ kind: 'stone', x: e.x + rand(-6, 6), y: e.y + rand(-6, 6), val: Math.max(1, Math.round(e.stones * stoneMult * STONE_DROP_MULT)) });
      }
      if (p.realmIdx >= 1 && (e.isElite ? Math.random() < 0.75 : Math.random() < 0.03)) {
        G.orbs.push({ kind: 'rare_rune', x: e.x + rand(-8, 8), y: e.y + rand(-6, 6), rune: pick(FORGE_DATA.rareRunes) });
      }
      // v1.5：妖将掉落（先到先得，不重复拥有）
      if (e.kind === 'field_elite' && !e.isExtremeGuard && Math.random() < 0.25) {
        const accDrop = pickUnownedAccessoryDrop();
        if (accDrop) grantAccessory(p, accDrop);
      }
    }
  }

  function triggerPerfectDodge() {
    const p = G.player;
    if (p.perfectTriggeredThisDodge) return;
    p.perfectTriggeredThisDodge = true;
    SFX.perfectDodge();
    addFloatText(p.x, p.y - 16, '神识预判！回灵!', '#5efce8', true);
    spawnParticles(p.x, p.y, '#5efce8', 12, 80, 2);

    // 极限闪避大额回灵 15% 最大灵力！
    p.mp = Math.min(p.maxMp, p.mp + Math.max(10, p.maxMp * 0.15));
    p.ultCharge = Math.min(p.ultMax, p.ultCharge + 12 * p.ultChargeMult);
    p.dodgeCd = Math.max(0.28, p.dodgeCd * 0.5);

    const radius = p.perfectDodgeNova ? 82 : 56;
    const rb = REALM_SCALING[clamp(p.realmIdx, 1, 9)];
    G.slashes.push({ type: 'ring', x: p.x, y: p.y, r: radius, color: '#5efce8', life: 0.22, maxLife: 0.22 });
    G.enemies.map((e) => ({ e, d: dist(p.x, p.y, e.x, e.y) })).filter((x) => x.d <= radius + x.e.radius)
      .sort((a, b) => a.d - b.d).slice(0, 4)
      .forEach(({ e, d }) => applyTypedDamage(e, 22 * rb, { soul: 1.0 }, { forceCrit: true, kb: 68, falloff: calcRadialFalloff(d, radius) }));
  }

  function damagePlayer(rawDmg, dmgType = 'phys') {
    const p = G.player;
    if (p.perfectWindowTimer > 0) { triggerPerfectDodge(); return; }
    if (p.invulnTimer > 0) return;

    const dr = dmgType === 'soul' ? p.spiritDR : (dmgType === 'qi' ? p.qiDR : p.physDR);
    const fatianDR = p.buffs.fatian > 0 ? 0.60 : 1.0;
    const noShieldVuln = p.shield <= 0 ? (p.unshieldedVulnerability || 0) : 0;
    let dmg = Math.max(2, Math.round(rawDmg * (1 + noShieldVuln) * (1 - dr) * fatianDR * (dmgType === 'soul' ? (p.soulTakenMult || 1) : 1)));

    if (p.shield > 0) {
      const absorbed = Math.min(p.shield, dmg);
      p.shield -= absorbed; dmg -= absorbed;
      if (absorbed > 0) addFloatText(p.x, p.y - 14, `格挡 ${absorbed}`, '#ffd670');
    }

    if (p.divinePowers.includes('immortal_body')) {
      G.slashes.push({ type: 'ring', x: p.x, y: p.y, r: 64, color: '#f5c85b', life: 0.22, maxLife: 0.22 });
      p.heal(p.maxHp * 0.06, false);
      const rb = REALM_SCALING[clamp(p.realmIdx, 1, 9)];
      G.enemies.filter((e) => dist(p.x, p.y, e.x, e.y) <= 64 + e.radius).slice(0, 5)
        .forEach((e) => applyTypedDamage(e, 26 * rb, { phys: 0.70, qi: 0.30 }, { status: 'armor_break', kb: 75 }));
    }
    // 体修专属玩法【积怒反震】：承受攻击或格挡 3 次触发罡气震波（物70%+灵30%）并叠护盾！
    const pCls = Meta.getClassById(p.pathId);
    if (p.pathId === 'body' || (pCls.isCustomFused && (pCls.primaryId === 'body' || pCls.secondaryId === 'body'))) {
      p.bodyRage += 1;
      if (p.bodyRage >= 3) {
        p.bodyRage = 0;
        const sh = Math.round(p.maxHp * 0.08);
        p.shield = Math.min(Math.round(p.maxHp * 0.55), p.shield + sh);
        G.slashes.push({ type: 'ring', x: p.x, y: p.y, r: 62, color: '#f5b841', life: 0.22, maxLife: 0.22 });
        addFloatText(p.x, p.y - 20, `罡气反震! 盾+${sh}`, '#f5b841', true);
        const rb = REALM_SCALING[clamp(p.realmIdx, 1, 9)];
        G.enemies.filter((e) => dist(p.x, p.y, e.x, e.y) <= 62 + e.radius).slice(0, 5)
          .forEach((e) => applyTypedDamage(e, 16 * rb, { phys: 0.70, qi: 0.30 }, { status: 'armor_break', kb: 78 }));
      }
    }

    if (dmg > 0) {
      p.hp -= dmg;
      p.hurtFlash = 0.22;
      p.invulnTimer = 0.62;
      p.lastHits.push({ dmg, type: dmgType });
      if (p.lastHits.length > 5) p.lastHits.shift();
      if (p.fusionFlags.includes('blood_mana')) p.mp = Math.min(p.maxMp, p.mp + 18);
      SFX.playerHurt();
      const col = dmgType === 'soul' ? '#d8b4fe' : (dmgType === 'qi' ? '#7dd3fc' : '#ff5a5f');
      addFloatText(p.x, p.y - 12, `-${dmg}`, col, true);
      if (p.hp > 0 && p.guardJadeEnabled && (p.guardJadeCd || 0) <= 0 && p.hp < p.maxHp * 0.4) {
        p.guardJadeCd = 20;
        const gsh = Math.round(p.maxHp * 0.12);
        p.shield = Math.min(Math.round(p.maxHp * 0.6), p.shield + gsh);
        addFloatText(p.x, p.y - 24, `护心盾 +${gsh}`, '#6ee7b7', true);
      }
    }
    if (p.hp <= 0) { p.hp = 0; endGame(false); }
  }

  // ==================== 普攻（产灵核心！）与真耗灵法术/辅助秘术 ====================
  function findNearestEnemy(x, y, maxRange = 9999, exclude = null) {
    let best = null, bestD = maxRange;
    for (const e of G.enemies) {
      if (e === exclude || e.hp <= 0) continue;
      const d = dist(x, y, e.x, e.y);
      if (d < bestD) { bestD = d; best = e; }
    }
    return best;
  }

  function grantManaOnWeaponHit(w, hitCount) {
    const p = G.player;
    if (p.realmIdx === 0 || hitCount <= 0) return;
    // 体法双修【体养法】：近战命中双倍回灵 + 叠加炼体护盾！（混沌体法神通再+50%，兼容融合职业）
    const isDualMelee = hasPathRole(p, 'dual_body_qi') && w.category === 'melee';
    const dualMult = isDualMelee ? (p.divinePowers.includes('dual_chaos') ? 2.5 : 2.0) : 1.0;
    const gain = Math.round(w.mpGain * dualMult);
    p.mp = Math.min(p.maxMp, p.mp + gain);
    if (isDualMelee) {
      const shAdd = Math.round(4 + p.phy * 0.25);
      p.shield = Math.min(Math.round(p.maxHp * 0.45), p.shield + shAdd);
    }
  }

  function performWeaponAttack() {
    const p = G.player;
    const w = p.weapon;
    const effDmg = getWeaponEffectiveBaseDamage(w, p.realmIdx);
    const focusSpd = p.buffs.sword_focus > 0 ? 0.82 : 1.0;
    p.attackTimer = w.cd * p.atkSpeedMult * focusSpd;
    p.attackCount += 1;
    p.swingAnim = 0.16;

    let angle = p.aimAngle;
    if (autoAim) {
      const target = findNearestEnemy(p.x, p.y, w.maxRange * p.rangeMult + 25);
      if (target) angle = Math.atan2(target.y - p.y, target.x - p.x);
    }
    p.facing = Math.cos(angle) >= 0 ? 1 : -1;

    if (w.category === 'melee') {
      const maxR = w.maxRange * p.rangeMult * (p.buffs.fatian > 0 ? 1.3 : 1.0);
      const optR = w.optRange * p.rangeMult;
      const isHeavy = w.visual === 'heavy_blade';
      const sprintBonus = (p.buffs.body_sprint > 0 ? 1.2 : 1.0);
      const dualBurst = p.dualEmpowered ? (p.advFlags.includes('dual_adv') ? 1.50 : 1.30) : 1.0;
      if (p.dualEmpowered) p.dualEmpowered = false;

      isHeavy ? SFX.heavySwing() : SFX.slash();
      G.slashes.push({ type: 'arc', x: p.x, y: p.y, angle, range: maxR, arc: w.arc, color: dualBurst > 1 ? '#d58cff' : w.color, life: 0.14, maxLife: 0.14 });

      const candidates = [];
      for (const e of G.enemies) {
        const d = dist(p.x, p.y, e.x, e.y);
        if (d <= maxR + e.radius) {
          const ea = Math.atan2(e.y - p.y, e.x - p.x);
          let diff = Math.abs(ea - angle);
          if (diff > Math.PI) diff = Math.PI * 2 - diff;
          if (diff <= w.arc / 2 + 0.32 || d < 18) candidates.push({ e, d, ea });
        }
      }
      const hits = candidates.sort((a, b) => a.d - b.d).slice(0, w.maxTargets);
      if (hits.length > 0) grantManaOnWeaponHit(w, hits.length);
      hits.forEach(({ e, d, ea }) => {
        applyTypedDamage(e, effDmg * sprintBonus * dualBurst, w.dmgSplit, {
          angle: ea, kb: w.kb, heavy: isHeavy, isMelee: true, canChain: true,
          falloff: d <= optR ? 1.0 : Math.max(p.minFalloff, 0.72)
        });
      });

      // 混沌体法神通：法催体触发时引爆 66px 物理+灵力双系冲击波！
      if (dualBurst > 1 && hits.length > 0 && p.divinePowers.includes('dual_chaos')) {
        G.slashes.push({ type: 'ring', x: p.x, y: p.y, r: 66, color: '#d58cff', life: 0.22, maxLife: 0.22 });
        const rb = REALM_SCALING[clamp(p.realmIdx, 1, 9)];
        G.enemies.filter((oe) => dist(p.x, p.y, oe.x, oe.y) <= 66 + oe.radius).slice(0, 5)
          .forEach((oe) => applyTypedDamage(oe, 24 * rb, { phys: 0.5, qi: 0.5 }, { status: 'shock' }));
      }
      // 阴阳双相大招期间近战附带体法震荡波
      if (p.buffs.dual_clone > 0 && hits.length > 0) {
        G.slashes.push({ type: 'ring', x: p.x, y: p.y, r: 58, color: '#d58cff', life: 0.16, maxLife: 0.16 });
      }
    } else {
      w.visual === 'bow' ? SFX.slash() : SFX.talismanCast();
      const shape = w.visual === 'bow' ? 'arrow' : (w.visual === 'banner' ? 'orb' : 'talisman');
      G.projectiles.push({
        startX: p.x, startY: p.y, x: p.x + Math.cos(angle) * 8, y: p.y + Math.sin(angle) * 8,
        vx: Math.cos(angle) * w.speed, vy: Math.sin(angle) * w.speed,
        dmg: effDmg, dmgSplit: w.dmgSplit, optRange: w.optRange, maxRange: w.maxRange,
        mpGainOnHit: w.mpGain,
        radius: 5, pierceLeft: w.pierce, hitCount: 0, explodeR: w.explodeR || 0, maxTargets: w.maxTargets || 2,
        life: 2.0, color: w.color, shape, angle, canChain: true, hitSet: new Set()
      });
    }

    // 剑修专属神通【本命剑丹】：每 3 次普攻自动额外迸发 2 道追踪物理子剑！
    if (p.divinePowers.includes('sword_dan') && p.attackCount % 3 === 0) {
      const rb = REALM_SCALING[clamp(p.realmIdx, 1, 9)];
      fireLimitedHomingSword(true, 105, 150, rb);
      fireLimitedHomingSword(true, 105, 150, rb);
    }
    if (hasWeaponRune(w, 'proc_thunder') && Math.random() < 0.22) {
      const t = findNearestEnemy(p.x, p.y, 110);
      if (t) strikeLimitedThunder(t.x, t.y, 18 * REALM_SCALING[clamp(p.realmIdx, 1, 9)], 22, 2);
    }
    if (w.relicId === 'thunder_core' && p.attackCount % 4 === 0) {
      const t = findNearestEnemy(p.x, p.y, 115);
      if (t) strikeLimitedThunder(t.x, t.y, 20 * REALM_SCALING[clamp(p.realmIdx, 1, 9)], 22, 2);
    }
    if (w.relicId === 'blood_curse' && p.hp > 15 && p.attackCount % 6 === 0) p.hp -= 1;
  }

  function fireLimitedHomingSword(fromSwordDan = false, optR = 105, maxR = 150, powerMult = 1.0) {
    const p = G.player;
    const t = findNearestEnemy(p.x, p.y, maxR * p.rangeMult);
    if (!t) return;
    const angle = Math.atan2(t.y - p.y, t.x - p.x);
    G.projectiles.push({
      startX: p.x, startY: p.y, x: p.x, y: p.y,
      vx: Math.cos(angle) * 220, vy: Math.sin(angle) * 220,
      dmg: (fromSwordDan ? 11 : 10) * powerMult, dmgSplit: { soul: 1.0 },
      optRange: optR, maxRange: maxR, radius: 5, pierceLeft: 1, hitCount: 0,
      homing: true, fromSwordDan, life: 1.5, color: fromSwordDan ? '#fde047' : '#4de3b2', shape: 'sword', angle, hitSet: new Set()
    });
  }

  function strikeLimitedThunder(x, y, baseDmg, radius, maxTargets) {
    SFX.thunder();
    G.slashes.push({ type: 'thunder', x, y, life: 0.2, maxLife: 0.2, color: '#59c8ff' });
    spawnParticles(x, y, '#59c8ff', 6, 50, 2);
    G.enemies.map((e) => ({ e, d: dist(x, y, e.x, e.y) })).filter((o) => o.d <= radius + o.e.radius)
      .sort((a, b) => a.d - b.d).slice(0, maxTargets)
      .forEach(({ e, d }) => applyTypedDamage(e, baseDmg, { qi: 1.0 }, { status: 'shock', slow: 0.6, falloff: calcRadialFalloff(d, radius) }));
  }

  // 真实扣灵力 + 触发体法双修【法催体】+ 灰色诅咒扣血检查！
  function consumeSpellMana(cost) {
    const p = G.player;
    const effCost = p.getSpellMpCost(cost);
    if (p.mp < effCost) return false;
    p.mp -= effCost;

    // 体法双修【法催体】：每耗10灵回2%气血并强化下次近战+30%（兼容融合职业）！
    if (hasPathRole(p, 'dual_body_qi') && effCost > 0) {
      p.heal(p.maxHp * (effCost * 0.002), false);
      p.dualEmpowered = true;
    }
    // v1.4 极境试炼临时灰诅咒【镇魂裂识咒】：施法扣 1.5% 当前血、每 1.2 秒最多触发一次（出极境台即解）
    if (p.hasTrialCurse('curse_soul_blood') && p.hp > 10 && (p.curseSoulCd || 0) <= 0) {
      const loss = Math.max(1, Math.round(p.hp * 0.015 * p.cursePenaltyScale));
      p.hp = Math.max(1, p.hp - loss);
      p.curseSoulCd = 1.2;
    }
    return true;
  }

  function castAutoSpell(sp) {
    const p = G.player;
    const def = SPELLS[sp.id];
    const lvl = sp.level;
    const pm = getSpellPowerMult(sp);
    const maxR = (def.maxRange || 120) * p.rangeMult;

    // 辅助增益秘术：检查是否需要触发（例如满血时不浪费回血蓝，已有同名长Buff不重复扣蓝）
    if (def.kind === 'buff') {
      if ((def.buffId === 'heal' || def.buffId === 'body_heal') && p.hp >= p.maxHp * 0.94) return false;
      if (def.buffDur && (p.buffs[def.buffId] || 0) > 1.2) return false;
      if (!consumeSpellMana(def.mpCost)) return false;

      SFX.pickup();
      const name = getSpellDisplayName(sp);
      if (def.buffId === 'heal') {
        const amt = Math.round(p.maxHp * (0.12 + lvl * 0.02));
        p.heal(amt, false);
        addFloatText(p.x, p.y - 16, `${name} +${amt}血`, '#4ade80');
      } else if (def.buffId === 'body_heal') {
        const amt = Math.round(p.maxHp * (0.20 + lvl * 0.03));
        p.heal(amt, false);
        addFloatText(p.x, p.y - 16, `${name} +${amt}血`, '#4ade80', true);
      } else if (def.buffId === 'body_armor') {
        p.buffs.body_armor = def.buffDur;
        const sh = Math.round((24 + p.phy * 1.4 + lvl * 8) * pm);
        p.shield = Math.min(Math.round(p.maxHp * 0.5), p.shield + sh);
        addFloatText(p.x, p.y - 16, `${name} 物防+45% 盾+${sh}`, '#ffd670');
      } else if (def.buffId === 'qi_shield') {
        p.buffs.qi_shield = def.buffDur;
        const sh = Math.round((20 + p.qi * 1.3 + lvl * 7) * pm);
        p.shield = Math.min(Math.round(p.maxHp * 0.45), p.shield + sh);
        addFloatText(p.x, p.y - 16, `${name} 灵盾+${sh}`, '#59c8ff');
      } else if (def.buffId === 'dual_surge') {
        p.buffs.dual_surge = def.buffDur;
        p.heal(p.maxHp * 0.14, false);
        addFloatText(p.x, p.y - 16, `${name} 移速+双防+回血`, '#d58cff');
      } else {
        p.buffs[def.buffId] = def.buffDur;
        addFloatText(p.x, p.y - 16, `${name} 激活!`, '#7dd3fc');
      }
      spawnParticles(p.x, p.y, '#7dd3fc', 7, 40, 2);
      return true;
    }

    // 输出法术：先确认范围内有敌人，再扣灵力释放（绝不空放白扣蓝！）
    const nearest = findNearestEnemy(p.x, p.y, maxR + 10);
    if (!nearest) return false;
    if (!consumeSpellMana(def.mpCost)) return false;

    const angle = Math.atan2(nearest.y - p.y, nearest.x - p.x);

    switch (sp.id) {
      case 'gen_sweep': {
        SFX.slash();
        G.slashes.push({ type: 'arc', x: p.x, y: p.y, angle, range: maxR, arc: 1.4, color: '#ffd18a', life: 0.14, maxLife: 0.14 });
        G.enemies.map((e) => ({ e, d: dist(p.x, p.y, e.x, e.y) })).filter((o) => o.d <= maxR + o.e.radius)
          .sort((a, b) => a.d - b.d).slice(0, def.maxTargets)
          .forEach(({ e, d }) => applyTypedDamage(e, (9 + lvl * 2.2) * pm, { phys: 1.0 }, { status: 'armor_break', kb: 42, falloff: d <= def.optRange ? 1.0 : 0.72 }));
        break;
      }
      case 'gen_qi_bolt': {
        const bolts = 1 + (sp.realmTier >= 1 ? 1 : 0);
        SFX.talismanCast();
        for (let i = 0; i < bolts; i++) {
          const a = angle + (i - (bolts - 1) / 2) * 0.15;
          G.projectiles.push({
            startX: p.x, startY: p.y, x: p.x, y: p.y, vx: Math.cos(a) * 215, vy: Math.sin(a) * 215,
            dmg: (10 + lvl * 2.2) * pm / (bolts > 1 ? 1.18 : 1), dmgSplit: { qi: 1.0 },
            optRange: def.optRange, maxRange: def.maxRange, radius: 4, pierceLeft: 0, hitCount: 0, life: 1.4,
            color: '#59c8ff', shape: 'orb', angle: a, hitSet: new Set()
          });
        }
        break;
      }
      case 'gen_soul_needle':
      case 'ex_soul_slash':
      case 'ex_wind_blade':
      case 'ex_metal_spike': {
        SFX.swordQi();
        const colMap = {
          gen_soul_needle: '#c084fc',
          ex_soul_slash: '#d946ef',
          ex_wind_blade: '#34d399',
          ex_metal_spike: '#fef08a'
        };
        const col = colMap[sp.id] || '#e2e8f0';
        G.projectiles.push({
          startX: p.x, startY: p.y, x: p.x, y: p.y, vx: Math.cos(angle) * 235, vy: Math.sin(angle) * 235,
          dmg: (10 + lvl * 2.5) * pm, dmgSplit: { [def.dmgType]: 1.0 }, status: def.status,
          optRange: def.optRange, maxRange: def.maxRange, radius: 5, pierceLeft: (def.maxTargets || 2) - 1, hitCount: 0, life: 1.3,
          color: col, shape: 'arrow', angle, hitSet: new Set()
        });
        break;
      }
      case 'ex_fireball': {
        SFX.talismanCast();
        G.projectiles.push({
          startX: p.x, startY: p.y, x: p.x, y: p.y, vx: Math.cos(angle) * 195, vy: Math.sin(angle) * 195,
          dmg: (11 + lvl * 2.6) * pm, dmgSplit: { qi: 1.0 }, status: 'burn',
          optRange: def.optRange, maxRange: def.maxRange, radius: 5, pierceLeft: 0, hitCount: 0,
          explodeR: def.aoeR, maxTargets: def.maxTargets, life: 1.4,
          color: '#ff4d2e', shape: 'orb', angle, hitSet: new Set()
        });
        break;
      }
      case 'ex_thunder_rune': {
        const targets = shuffle(G.enemies.filter((e) => dist(p.x, p.y, e.x, e.y) <= maxR));
        const strikes = Math.min(3, 1 + Math.floor((lvl - 1) / 2) + (sp.realmTier >= 1 ? 1 : 0));
        for (let i = 0; i < strikes && i < targets.length; i++) {
          const t = targets[i];
          const df = calcDistanceFalloff(dist(p.x, p.y, t.x, t.y), def.optRange, def.maxRange);
          strikeLimitedThunder(t.x, t.y, (12 + lvl * 2.8) * pm * df, def.aoeR, def.maxTargets);
        }
        break;
      }
      case 'ex_chain_lightning': {
        SFX.thunder();
        let cur = nearest, prevX = p.x, prevY = p.y;
        const visited = new Set();
        for (let hop = 0; hop < 3 && cur; hop++) {
          visited.add(cur.id);
          G.slashes.push({ type: 'lightning_line', x1: prevX, y1: prevY, x2: cur.x, y2: cur.y, life: 0.14, maxLife: 0.14, color: '#7cc4ff' });
          applyTypedDamage(cur, (10 + lvl * 2.5) * pm * Math.pow(0.85, hop), { qi: 1.0 }, { status: 'shock', falloff: Math.pow(0.85, hop) });
          prevX = cur.x; prevY = cur.y;
          cur = G.enemies.find((e) => e.hp > 0 && !visited.has(e.id) && dist(prevX, prevY, e.x, e.y) <= 75);
        }
        break;
      }
      case 'ex_ice_fan':
      case 'ex_sword_rain': {
        SFX.talismanCast();
        const cnt = 3 + (sp.realmTier >= 2 ? 1 : 0);
        const col = sp.id === 'ex_ice_fan' ? '#67e8f9' : '#fde68a';
        for (let i = 0; i < cnt; i++) {
          const a = angle + (i - (cnt - 1) / 2) * 0.22;
          G.projectiles.push({
            startX: p.x, startY: p.y, x: p.x, y: p.y, vx: Math.cos(a) * 205, vy: Math.sin(a) * 205,
            dmg: (8 + lvl * 2.2) * pm, dmgSplit: { [def.dmgType]: 1.0 }, status: def.status,
            slow: sp.id === 'ex_ice_fan' ? 2.2 : 0,
            optRange: def.optRange, maxRange: def.maxRange, radius: 4, pierceLeft: 1, hitCount: 0, life: 1.1,
            color: col, shape: 'arrow', angle: a, hitSet: new Set()
          });
        }
        break;
      }
      case 'ex_frost_ring':
      case 'ex_earth_quake':
      case 'ex_blood_spin':
      case 'ex_dual_ring': {
        const r = (def.aoeR + sp.realmTier * 4) * p.rangeMult;
        const ringColMap = {
          ex_frost_ring: '#67e8f9',
          ex_earth_quake: '#a67c52',
          ex_blood_spin: '#ef4444',
          ex_dual_ring: '#c084fc'
        };
        const col = ringColMap[sp.id] || '#a67c52';
        const split = def.dmgSplit || (sp.id === 'ex_dual_ring' ? { phys: 0.5, qi: 0.5 } : { [def.dmgType]: 1.0 });
        SFX.heavySwing();
        G.slashes.push({ type: 'ring', x: p.x, y: p.y, r, color: col, life: 0.22, maxLife: 0.22 });
        if (sp.id === 'ex_earth_quake') spawnParticles(p.x, p.y, '#8b5e34', 6, 56, 3);
        const targets = G.enemies.map((e) => ({ e, d: dist(p.x, p.y, e.x, e.y) })).filter((o) => o.d <= r + o.e.radius)
          .sort((a, b) => a.d - b.d).slice(0, def.maxTargets);
        targets.forEach(({ e, d }) => {
          applyTypedDamage(e, (11 + lvl * 2.6) * pm, split, {
            status: def.status, slow: sp.id === 'ex_frost_ring' ? 2.4 : 0,
            kb: sp.id === 'ex_frost_ring' ? 90 : 70, falloff: calcRadialFalloff(d, r)
          });
        });
        if (sp.id === 'ex_blood_spin' && targets.length > 0) p.heal(targets.length * 3, false);
        break;
      }
      case 'ex_heavy_stomp':
      case 'ex_dual_fist': {
        const tx = p.x + Math.cos(angle) * 28, ty = p.y + Math.sin(angle) * 28;
        const r = def.aoeR;
        const split = def.dmgSplit || (sp.id === 'ex_dual_fist' ? { phys: 0.55, qi: 0.45 } : { phys: 1.0 });
        SFX.heavySwing();
        const col = sp.id === 'ex_dual_fist' ? '#a855f7' : '#a67c52';
        G.slashes.push({ type: 'ring', x: tx, y: ty, r, color: col, life: 0.2, maxLife: 0.2 });
        if (sp.id === 'ex_heavy_stomp') spawnParticles(tx, ty, '#8b5e34', 6, 48, 3);
        G.enemies.map((e) => ({ e, d: dist(tx, ty, e.x, e.y) })).filter((o) => o.d <= r + o.e.radius)
          .sort((a, b) => a.d - b.d).slice(0, def.maxTargets)
          .forEach(({ e, d }) => applyTypedDamage(e, (13 + lvl * 2.8) * pm, split, { status: def.status, kb: 68, falloff: calcRadialFalloff(d, r) }));
        break;
      }
      case 'ex_earth_meteor':
      case 'ex_array_kill': {
        const isArr = sp.id === 'ex_array_kill';
        G.hazards.push({
          kind: isArr ? 'player_array' : 'player_meteor',
          x: clamp(nearest.x, 24, ARENA_W - 24), y: clamp(nearest.y, 24, ARENA_H - 24),
          r: def.aoeR, maxTargets: def.maxTargets, timer: 0.6, maxTimer: 0.6, dmg: (isArr ? 13 + lvl * 2.8 : 16 + lvl * 3.2) * pm
        });
        break;
      }
      case 'ex_poison_mist': {
        SFX.talismanCast();
        G.projectiles.push({
          startX: p.x, startY: p.y, x: p.x, y: p.y, vx: Math.cos(angle) * 185, vy: Math.sin(angle) * 185,
          dmg: (10 + lvl * 2.4) * pm, dmgSplit: def.dmgSplit || { qi: 0.60, phys: 0.40 }, status: 'burn',
          optRange: def.optRange, maxRange: def.maxRange, radius: 5, pierceLeft: 0, hitCount: 0,
          explodeR: def.aoeR, maxTargets: def.maxTargets, life: 1.4, color: '#22c55e', shape: 'orb', angle, hitSet: new Set()
        });
        break;
      }
      case 'ex_soul_wail': {
        const r = def.aoeR * p.rangeMult;
        SFX.swordQi();
        G.slashes.push({ type: 'ring', x: p.x, y: p.y, r, color: '#e879f9', life: 0.22, maxLife: 0.22 });
        G.enemies.map((e) => ({ e, d: dist(p.x, p.y, e.x, e.y) })).filter((o) => o.d <= r + o.e.radius)
          .sort((a, b) => a.d - b.d).slice(0, def.maxTargets)
          .forEach(({ e, d }) => applyTypedDamage(e, (11 + lvl * 2.6) * pm, def.dmgSplit || { soul: 0.85, qi: 0.15 }, { status: 'soul_rot', kb: 52, falloff: calcRadialFalloff(d, r) }));
        break;
      }
      case 'ex_flying_sword': {
        const cnt = Math.min(3, 1 + Math.floor(p.soul / 22) + (sp.realmTier >= 1 ? 1 : 0));
        SFX.swordQi();
        for (let i = 0; i < cnt; i++) fireLimitedHomingSword(false, def.optRange, def.maxRange, pm);
        break;
      }
    }
    // 法修/符修专属神通【五行轮转】：施放输出法术 35% 概率触发免费雷火连爆并返还 30% 灵力！
    if (p.divinePowers.includes('mage_elements') && Math.random() < 0.35) {
      const refund = Math.round(p.getSpellMpCost(def.mpCost) * 0.30);
      p.mp = Math.min(p.maxMp, p.mp + refund);
      strikeLimitedThunder(nearest.x, nearest.y, 18 * REALM_SCALING[clamp(p.realmIdx, 1, 9)], 26, 3);
    }
    return true;
  }

  // 大招释放（根据当前所选大招分支 + 大招等级表现差异化！）
  function triggerUltimate() {
    const p = G.player;
    if (p.realmIdx === 0 || p.ultCharge < p.ultMax || !p.ultId) return;
    p.ultCharge = 0;

    const u = ULT_BRANCHES[p.ultId];
    SFX.ult();

    const rb = REALM_SCALING[clamp(p.realmIdx, 1, 9)];
    const mult = rb * p.ultPowerMult * (1 + (p.ultLevel - 1) * 0.35 + p.perfectLayers * 0.2);
    const radius = 110 * p.rangeMult;

    const clsCfg = Meta.getClassById(p.pathId);
    addFloatText(p.x, p.y - 20, `【${u.name} Lv.${p.ultLevel}】`, clsCfg.color, true);

    if (u.id === 'mage_c' || u.id === 'talisman_c' || u.id === 'alchemy_b') {
      p.buffs.mage_turret = 8.0; p.mp = Math.min(p.maxMp, p.mp + p.maxMp * 0.5);
      if (u.id === 'alchemy_b') p.heal(p.maxHp * 0.55, false);
      G.slashes.push({ type: 'ring', x: p.x, y: p.y, r: 75, color: '#59c8ff', life: 0.3, maxLife: 0.3 });
      return;
    }
    if (u.id === 'array_c') {
      p.heal(p.maxHp * 0.45, false); p.mp = Math.min(p.maxMp, p.mp + p.maxMp * 0.6); p.buffs.body_armor = 6.0;
      G.slashes.push({ type: 'ring', x: p.x, y: p.y, r: 80, color: '#818cf8', life: 0.3, maxLife: 0.3 });
      return;
    }
    if (u.id === 'alchemy_c' || u.id === 'soul_c') { p.buffs.free_eye = 9.0; if (u.id === 'alchemy_c') p.buffs.alchemy_burst = 9.0; p.mp = Math.min(p.maxMp, p.mp + p.maxMp * 0.4); return; }
    if (u.id === 'sword_c' || u.id === 'array_a') { p.buffs.sword_domain = 6.5; if (u.id === 'array_a') p.shield += Math.round(p.maxHp * 0.25); G.slashes.push({ type: 'ring', x: p.x, y: p.y, r: 72, color: clsCfg.color, life: 0.3, maxLife: 0.3 }); return; }
    if (u.id === 'body_c') { p.buffs.blood_sea = 7.0; G.slashes.push({ type: 'ring', x: p.x, y: p.y, r: 68, color: '#ef4444', life: 0.3, maxLife: 0.3 }); return; }
    if (u.id === 'dual_b') { p.buffs.dual_thunder = 6.0; G.slashes.push({ type: 'ring', x: p.x, y: p.y, r: 72, color: '#d58cff', life: 0.3, maxLife: 0.3 }); return; }
    if (u.id === 'dual_c') { p.buffs.dual_clone = 8.0; G.slashes.push({ type: 'ring', x: p.x, y: p.y, r: 72, color: '#d58cff', life: 0.3, maxLife: 0.3 }); return; }

    if (u.id === 'body_a') { p.buffs.fatian = 6.0; p.shield = Math.min(p.maxHp, p.shield + Math.round(p.maxHp * 0.32)); }
    if (u.id === 'dual_a') { p.heal(p.maxHp * 0.25, false); p.mp = Math.min(p.maxMp, p.mp + p.maxMp * 0.4); }
    if (u.id === 'alchemy_a') addElixir(pick(['heal', 'mana', 'calm']));
    if (u.id === 'soul_a') p.mp = Math.min(p.maxMp, p.mp + p.maxMp * 0.35);

    if (u.id === 'sword_b' || u.id === 'body_b' || u.id === 'soul_b' || u.id === 'talisman_b') {
      const t = findNearestEnemy(p.x, p.y, 140);
      const a = t ? Math.atan2(t.y - p.y, t.x - p.x) : p.aimAngle;
      G.slashes.push({ type: 'arc', x: p.x, y: p.y, angle: a, range: 115, arc: 0.85, color: '#fde047', life: 0.24, maxLife: 0.24 });
      G.enemies.map((e) => ({ e, d: dist(p.x, p.y, e.x, e.y) })).filter((x) => x.d <= 120)
        .sort((a2, b2) => a2.d - b2.d).slice(0, 2)
        .forEach(({ e }) => applyTypedDamage(e, 92 * mult, u.dmgSplit, { status: (u.id === 'soul_b' || u.id === 'talisman_b') ? 'soul_rot' : 'armor_break', forceCrit: true, kb: 100, fromUlt: true }));
    } else {
      G.slashes.push({ type: 'ring', x: p.x, y: p.y, r: radius, color: clsCfg.color, life: 0.3, maxLife: 0.3 });
      G.enemies.map((e) => ({ e, d: dist(p.x, p.y, e.x, e.y) })).filter((x) => x.d <= radius + x.e.radius)
        .sort((a, b) => a.d - b.d).slice(0, 8)
        .forEach(({ e, d }) => applyTypedDamage(e, 48 * mult, u.dmgSplit, {
          status: (u.id === 'mage_a' || u.id === 'talisman_a' || u.id === 'alchemy_a') ? 'shock' : (u.id === 'sword_a' || u.id === 'soul_a' || u.id === 'array_b' ? 'soul_rot' : null),
          slow: (u.id === 'mage_b' || u.id === 'array_b') ? 4.0 : 0,
          kb: 75, fromUlt: true, falloff: calcRadialFalloff(d, radius)
        }));
    }
  }

  // ==================== 升级、择道、极境灰诅咒、大招分支与技能进化 ====================
  function gainXp(amount) {
    const p = G.player;
    if (p.realmIdx > 0 && p.layer >= 12) { p.xp = p.xpNeeded; return; }
    // 九层至十一层：不再自动填满，需杀怪将当前层修为积满至 p.xpNeeded 才允许按 [X] 极境进阶！
    if (p.realmIdx > 0 && p.layer >= 9) {
      p.xp = Math.min(p.xpNeeded, p.xp + amount);
      return;
    }
    p.xp += amount;
    if (p.xp >= p.xpNeeded) { p.xp -= p.xpNeeded; onLevelUp(); }
  }

  function tryAscendExtremeLayer() {
    if (!G || state !== 'playing' || G.boss || G.activeRealm) return;
    const p = G.player;
    if (p.realmIdx === 0 || p.layer < 9 || p.layer >= 12) return;
    const nextLayer = p.layer + 1;
    const need = EXTREME_LAYER_COSTS[nextLayer] || 9;
    if (p.extremeTokens < need) {
      const trialTip = p.extremeTrialUsedThisRealm
        ? '本大境界【登天极境台】挑战次数已用，请按 [B] 突破至下一大境界后重置！'
        : '请按 [G] 进入【登天极境台（本大境界限1次 · 13守卫）】斩杀极境守卫获取！';
      showBanner(`破限至${LAYER_CN[nextLayer]}需 ${need} 枚极境机缘`, `当前持有 ${p.extremeTokens} 枚。${trialTip}`, 3.2);
      return;
    }
    if (p.xp < p.xpNeeded) {
      showBanner(`本层修为尚未拉满（${Math.floor(p.xp)}/${p.xpNeeded}）！`, `持有 ${need} 枚极境机缘后，仍需继续杀怪将本层修为积满，方可按 [X] 破限至${LAYER_CN[nextLayer]}！`, 3.4);
      return;
    }
    p.extremeTokens -= need;
    p.usedExtremeTokens += need;
    p.layer = nextLayer;
    applyThreatTheme(p.layer, false);
    if (p.layer >= 12) {
      p.xp = p.xpNeeded;
    } else {
      p.xp = 0;
      p.xpNeeded = calcLayerXpNeeded(p.realmIdx, p.layer, Meta.getClassById(p.pathId).xpMult);
    }
    SFX.awaken();
    // 极境试炼后突破小境界（10/11/12层）：立刻在主界招来强力【极境劫兽】！
    const spawnCnt = p.layer - 9;
    for (let k = 0; k < spawnCnt; k++) spawnEnemy('extreme_abyss_beast');
    showBanner(`⚠ 突破${LAYER_CN[p.layer]}惊动天地！`, `主界现身 ${spawnCnt} 只强力【极境劫兽】！${p.layer < 12 ? '若欲继续破极，需再度将本层修为拉满！' : '已达十二层无瑕极境！'}`, 3.8);
    openExtremeChoiceModal(p.layer);
  }

  function onLevelUp() {
    const p = G.player;
    SFX.levelUp();
    if (p.realmIdx === 0) { openPathModal(); return; }
    if (p.layer >= 9) { p.xp = Math.min(p.xpNeeded, p.xp); return; }

    p.layer += 1;
    applyThreatTheme(p.layer, p.layer !== 9); // 9 层与“九层圆满”横幅合并展示
    const pathCfg = Meta.getClassById(p.pathId);
    p.phy += pathCfg.growth.phy; p.qi += pathCfg.growth.qi; p.soul += pathCfg.growth.soul;
    p.heal(p.maxHp * 0.14, true);
    p.xpNeeded = calcLayerXpNeeded(p.realmIdx, p.layer, pathCfg.xpMult);

    // 节点为主的商店刷新：每逢 3 / 6 / 9 层自动上新（手动刷新费不重置，破大境才重置）
    if (SHOP_MILESTONE_LAYERS.includes(p.layer)) {
      restockShop(`${LAYER_CN[p.layer]}节点 · 仙坊上新`);
    }

    if (p.layer === 9) {
      p.xp = Math.min(p.xp, Math.max(0, p.xpNeeded - 1));
      showBanner(`${REALM_NAMES[p.realmIdx]}九层圆满！`, `本层妖潮：九层妖潮（下一层：极境妖潮，需破限）· 气血×${Math.pow(THREAT_HP_GROWTH, 8).toFixed(2)} 伤害×${Math.pow(THREAT_DMG_GROWTH, 8).toFixed(2)} ｜ ${THREAT_INTROS[9]} ｜ 仙坊已上新！可按 [B] 直接破大境，或按 [G] 攀登【登天极境台（本境限1次）】；极境进阶需机缘(1/3/7)且拉满本层修为！`, 4.5);
    }
    openMinorChoiceModal();
  }

  function openPathModal() {
    state = 'paused_modal';
    el.modalPath.classList.remove('hidden');
    renderPathChoices();
  }

  function renderPathChoices() {
    const p = G.player;
    const btnReroll = document.getElementById('btn-reroll-path');
    btnReroll.textContent = `🎲 刷新职业（剩 ${p.pathRerollsLeft} 次）`;
    btnReroll.disabled = p.pathRerollsLeft <= 0;

    // 从已解锁的职业池（6基础已解锁 + 3特殊已解锁 + 自创极道融合职业）随机抽取 3 个！
    const playable = Meta.getAllPlayableClasses();
    const list = shuffle(playable).slice(0, 3);

    el.pathCards.innerHTML = '';
    list.forEach((path) => {
      const startW = WEAPON_TEMPLATES[path.startWeaponId];
      const badgeText = path.isCustomFused ? '★ 极道自创职业' : (path.tier === 'special' ? '★ 特殊职业' : '基础职业');
      const badgeCls = path.isCustomFused ? 'q-rainbow' : (path.tier === 'special' ? 'q-purple' : 'q-blue');
      const card = document.createElement('div');
      card.className = `choice-card ${path.isCustomFused ? 'card-q-rainbow' : (path.tier === 'special' ? 'card-q-purple' : '')}`;
      card.innerHTML = `
        <div class="card-top"><span class="card-title">${path.name}</span><span class="mini-badge ${badgeCls}">${badgeText}</span></div>
        <div class="card-desc">${path.desc}</div>
        <div class="card-rule">初阶武器：<b>${startW.name}</b>（${startW.category === 'melee' ? '近战' : '远程'} · 回灵+${startW.mpGain}）</div>
        <div class="stat-bars-mini">
          <div class="sbm-row"><span>体魄</span><div class="sbm-track"><div class="sbm-fill phy" style="width:${Math.min(100, path.phy * 4)}%"></div></div><span class="sbm-val">${path.phy}</span></div>
          <div class="sbm-row"><span>灵力</span><div class="sbm-track"><div class="sbm-fill qi" style="width:${Math.min(100, path.qi * 4)}%"></div></div><span class="sbm-val">${path.qi}</span></div>
          <div class="sbm-row"><span>魂力</span><div class="sbm-track"><div class="sbm-fill soul" style="width:${Math.min(100, path.soul * 4)}%"></div></div><span class="sbm-val">${path.soul}</span></div>
        </div>
        <div class="pros-cons"><div class="pro">▲ ${path.pro}</div><div class="con">▼ ${path.con}</div></div>
      `;
      card.onclick = () => awakenAsCultivator(path);
      el.pathCards.appendChild(card);
    });
  }

  function applyClassMasteryToPlayer(p, classId) {
    const m = CLASS_MASTERY[classId];
    if (!m) return;
    const upg = Meta.getClassUpg(classId);
    m.bases.forEach((b) => {
      const lv = upg[b.id] || 0;
      if (lv > 0) b.apply(p, lv);
    });
    if (upg.adv >= 1 && m.adv) m.adv.apply(p);
  }

  function awakenAsCultivator(path) {
    const p = G.player;
    const prevMaxHp = p.maxHp; // v1.5：入道保底（原版少数职业 165→161/153）
    p.pathId = path.id; p.realmIdx = 1; p.layer = 1;
    applyThreatTheme(1, false);
    p.phy = path.phy; p.qi = path.qi; p.soul = path.soul;
    p.weapon = makeWeapon({ tpl: WEAPON_TEMPLATES[path.startWeaponId], qualityId: 'green', realmIdx: 1 });
    applyWeaponResonance(p, p.weapon, +1);
    p.ultId = path.defaultUlt; p.ultLevel = 1; p.ultCharge = 45;

    // 注入该职业在轮回殿点的【三项基础加强 + 进阶觉醒】
    if (path.isCustomFused) {
      applyClassMasteryToPlayer(p, path.primaryId);
      applyClassMasteryToPlayer(p, path.secondaryId);
      (path.affixIds || []).forEach((aid) => {
        const af = FUSION_AFFIXES.find((x) => x.id === aid);
        if (af) af.apply(p);
      });
    } else {
      applyClassMasteryToPlayer(p, path.id);
    }

    initOutfitForPlayer(p);
    if (p.maxHp < prevMaxHp) p.metaBonusHp += (prevMaxHp - p.maxHp);
    p.hp = p.maxHp; p.mp = p.maxMp; p.xp = 0; p.xpNeeded = calcLayerXpNeeded(1, 1, path.xpMult);
    G.shopRefreshCount = 0;
    restockShop('云游仙坊开市');
    const startQ = rollQuality({ allowBlack: true, fortuneLv: Meta.getLv('fortune'), chaosLv: Meta.getLv('chaos_call') });
    p.spells = [{ id: path.startSpell, level: 1, qualityId: startQ, realmTier: 0, growthKills: 0, growthLv: 0, timer: 0.4 }];
    if (path.secondarySpell && path.secondarySpell !== path.startSpell) {
      p.spells.push({ id: path.secondarySpell, level: 1, qualityId: 'blue', realmTier: 0, growthKills: 0, growthLv: 0, timer: 0.7 });
    }
    if (path.id === 'body') p.spells.push({ id: 'ex_body_armor', level: 1, qualityId: 'green', realmTier: 0, growthKills: 0, growthLv: 0, timer: 0.8 });
    if (path.id === 'alchemy') addElixir('heal');

    // 进阶觉醒自带额外技能
    const addBonusSpell = (sid) => { if (!p.spells.some((s) => s.id === sid)) p.spells.push({ id: sid, level: 1, qualityId: 'blue', realmTier: 0, growthKills: 0, growthLv: 0, timer: 0.7 }); };
    if (p.advFlags.includes('sword_adv')) addBonusSpell('ex_sword_orbit');
    if (p.advFlags.includes('mage_adv')) addBonusSpell('ex_chain_lightning');
    if (p.advFlags.includes('body_adv')) addBonusSpell('ex_body_sprint');
    if (p.advFlags.includes('talisman_adv')) addBonusSpell('ex_mage_swift');
    if (p.advFlags.includes('array_adv')) addBonusSpell('ex_array_heal');
    if (p.advFlags.includes('alchemy_adv')) { addElixir('mana'); addElixir('calm'); }
    if (p.advFlags.includes('dual_adv')) addBonusSpell('ex_dual_fist');
    if (p.advFlags.includes('sword_tal_adv')) addBonusSpell('ex_thunder_rune');
    if (p.advFlags.includes('soul_adv')) addBonusSpell('ex_soul_slash');

    el.modalPath.classList.add('hidden');
    state = 'playing';

    SFX.awaken(); G.awakenFlash = 0.45;
    spawnParticles(p.x, p.y, path.color, 30, 80, 2, true);
    G.slashes.push({ type: 'ring', x: p.x, y: p.y, r: 90, color: path.color, life: 0.3, maxLife: 0.3 });
    G.enemies.forEach((e) => {
      if (dist(p.x, p.y, e.x, e.y) < 100) {
        const a = Math.atan2(e.y - p.y, e.x - p.x);
        e.kbX += Math.cos(a) * 130; e.kbY += Math.sin(a) * 130;
      }
    });

    showBanner(`引气入体 · 炼气一层（${path.name}）`, `普攻回灵、法术耗灵已激活！按 [C] 看人物属性页，按 [E] 进多铭文器阁！`, 3.6);
    updateHud();
  }

  function openMinorChoiceModal() {
    const p = G.player;
    state = 'paused_modal';
    G.choiceContext = 'minor';
    el.modalChoice.classList.remove('hidden');
    el.btnChoiceClose.classList.add('hidden');
    el.choiceTag.textContent = `小境界突破 · 十阶品质（含七彩与黑·可成长）`;
    el.choiceTitle.textContent = `${REALM_NAMES[p.realmIdx]}${LAYER_CN[p.layer]} · 领悟法术或辅助秘术`;
    const SPELL_SOFT_CAP = 5;
    const atSpellCap = p.spells.length >= SPELL_SOFT_CAP;
    el.choiceDesc.textContent = atSpellCap
      ? `已达 ${SPELL_SOFT_CAP} 个法术位：优先精进已有法术（避免法术过多互抢灵力）；重复抽到黑色技能将直接化作本源成长 +1！`
      : '可抽取【输出法术】、【耗灵辅助秘术（加移速/加防/回血）】与属性；重复抽到黑色技能将直接化作本源成长 +1！';
    el.choiceExtra.classList.add('hidden');

    if (p.rerollsLeft > 0) {
      el.btnChoiceReroll.classList.remove('hidden');
      el.btnChoiceReroll.textContent = `🎲 重掷选项 (剩${p.rerollsLeft}次)`;
    } else el.btnChoiceReroll.classList.add('hidden');

    const clsCfg = Meta.getClassById(p.pathId);
    const matchPaths = clsCfg.isCustomFused ? [clsCfg.primaryId, clsCfg.secondaryId] : [p.pathId];
    const ownedIds = new Set(p.spells.map((s) => s.id));
    let exclPool = Object.values(SPELLS).filter((s) => !s.universal && matchPaths.some((mp) => s.paths.includes(mp)));
    let uniPool = Object.values(SPELLS).filter((s) => s.universal);
    if (atSpellCap) {
      const ownedExcl = exclPool.filter((s) => ownedIds.has(s.id));
      const ownedUni = uniPool.filter((s) => ownedIds.has(s.id));
      if (ownedExcl.length) exclPool = ownedExcl;
      if (ownedUni.length) uniPool = ownedUni;
    }
    const curRealmTier = Math.max(0, p.realmIdx - 1);

    const makeSpellOpt = (s) => {
      const owned = p.spells.find((x) => x.id === s.id);
      const rolledQ = rollQuality({ allowBlack: true, fortuneLv: Meta.getLv('fortune'), chaosLv: Meta.getLv('chaos_call') });
      const qId = owned ? owned.qualityId : rolledQ;
      const isBlackDup = owned && owned.qualityId === 'black' && rolledQ === 'black';
      const q = QUALITY_TIERS[qId];
      const nameAtRealm = s.evolutions[clamp(owned ? owned.realmTier : curRealmTier, 0, s.evolutions.length - 1)];
      return {
        title: nameAtRealm, qualityId: qId,
        badge: q.name, badgeClass: `q-${qId}`,
        subBadge: owned ? (isBlackDup ? '★黑源吞噬成长!' : `升至 Lv.${owned.level + 1}`) : (s.kind === 'buff' ? '耗灵辅助' : `${s.universal ? '通用' : '专属'}·${DMG_TYPES[s.dmgType].name}`),
        desc: s.desc,
        rule: `${s.ruleHint} | 品质倍率 ${q.mult}×`,
        onPick: () => {
          if (owned) {
            owned.level += 1;
            if (isBlackDup) owned.growthLv += 1 + Meta.getLv('origin_resonance');
          } else {
            p.spells.push({ id: s.id, level: 1, qualityId: qId, realmTier: curRealmTier, growthKills: 0, growthLv: 0, timer: 0.35 });
          }
        }
      };
    };

    const options = [];
    if (exclPool.length) options.push(makeSpellOpt(pick(exclPool)));
    if (uniPool.length) options.push(makeSpellOpt(pick(uniPool)));
    const statPick = pick(STAT_UPGRADES);
    options.push({
      title: statPick.name, qualityId: 'white', badge: statPick.badge, badgeClass: 'badge-universal',
      desc: statPick.desc, rule: '扎实提升三防与攻击基准',
      onPick: () => statPick.apply(p)
    });
    renderChoiceCards(options);
  }

  // 10~12 层极境：提供极境天道强化三选一（灰色诅咒已移至进入极境试炼即触发、出境即解！）
  function openExtremeChoiceModal(layerNum) {
    const p = G.player;
    state = 'paused_modal';
    el.modalChoice.classList.remove('hidden');
    el.btnChoiceReroll.classList.add('hidden');
    el.btnChoiceClose.classList.add('hidden');
    el.choiceTag.textContent = '★ 破限机缘 · 极境专属强化（突破后主界将出现强力劫兽！）';
    el.choiceTitle.textContent = `${REALM_NAMES[p.realmIdx]}${LAYER_CN[layerNum]}（特殊提升）`;
    el.choiceDesc.textContent = '打破传统九层极限！选择一项极境强化，后续大境界突破 Boss 将变得更多更强：';
    el.choiceExtra.textContent = `当前极境：第 ${layerNum} 层`;
    el.choiceExtra.classList.remove('hidden');

    const basePool = EXTREME_REWARDS[layerNum] || EXTREME_REWARDS[12];
    renderChoiceCards(basePool.map((r) => ({
      title: r.name, qualityId: r.qualityId, badge: r.badge, badgeClass: `q-${r.qualityId}`, desc: r.desc, onPick: () => r.apply(p)
    })));
  }

  // 大境界突破三连高光流程：1.天赋神通 → 2.大招升级/分支(仅大境给!) → 3.技能随境进化(保品质!)
  function openUltBranchModal() {
    const p = G.player;
    state = 'paused_modal';
    el.modalChoice.classList.remove('hidden');
    el.btnChoiceReroll.classList.add('hidden');
    el.btnChoiceClose.classList.add('hidden');
    el.choiceTag.textContent = `⚡ 大境界专属 · 大招升阶与方向分支`;
    el.choiceTitle.textContent = '选择你的 Q 绝技晋升方向';
    el.choiceDesc.textContent = '仅在突破大境界时可升级现有大招或切换至不同战斗流派的大招分支：';
    el.choiceExtra.classList.add('hidden');

    const clsCfg = Meta.getClassById(p.pathId);
    const ultKey = clsCfg.isCustomFused ? clsCfg.primaryId : (p.pathId === 'dual_sword_talisman' ? 'sword' : p.pathId);
    const branches = Object.values(ULT_BRANCHES).filter((u) => u.path === ultKey);
    renderChoiceCards(branches.map((u) => {
      const isCur = p.ultId === u.id;
      return {
        title: isCur ? `${u.name} → Lv.${p.ultLevel + 1}` : `转修大招：${u.name}`,
        qualityId: isCur ? 'gold' : 'purple',
        badge: isCur ? '升阶强化 (+35%威力)' : `新分支 · ${u.branch}`,
        badgeClass: isCur ? 'q-gold' : 'q-purple',
        desc: u.desc,
        rule: `伤害构成：${formatDmgSplitText(u.dmgSplit)}`,
        keepModalFlow: true,
        onPick: () => {
          if (isCur) p.ultLevel += 1;
          else { p.ultId = u.id; p.ultLevel = Math.max(1, p.ultLevel); }
          openSkillEvolutionModal();
        }
      };
    }));
  }

  // 破境奖励链收尾：若有待结算的通关，则先结算；否则回到战斗。
  function finishBreakthroughFlow() {
    el.modalChoice.classList.add('hidden');
    if (G.pendingVictory) { G.pendingVictory = false; endGame(true); return; }
    state = 'playing';
    updateHud();
  }

  function openSkillEvolutionModal() {
    const p = G.player;
    const targetTier = clamp(p.realmIdx - 1, 0, 3);
    const evolvable = p.spells.filter((sp) => (sp.realmTier || 0) < targetTier);
    if (evolvable.length === 0) { finishBreakthroughFlow(); return; }

    state = 'paused_modal';
    el.modalChoice.classList.remove('hidden');
    el.choiceTag.textContent = `✨ 大境界技能进化 · ${REALM_NAMES[p.realmIdx]}阶（品质严格不变）`;
    el.choiceTitle.textContent = '法术随境进化';
    el.choiceDesc.textContent = `踏入 ${REALM_NAMES[p.realmIdx]} 期，基础境界倍率跃迁至 ${REALM_SCALING[p.realmIdx]}×，原七彩品质保持不变：`;
    el.choiceExtra.classList.add('hidden');

    const opts = [{
      title: '全体法术自动进化', qualityId: 'blue', badge: '全体进阶 · 保品质', badgeClass: 'q-blue',
      desc: evolvable.map((sp) => `【${QUALITY_TIERS[sp.qualityId].short}】${getSpellDisplayName(sp)} → ${SPELLS[sp.id].evolutions[targetTier]}`).join('<br/>'),
      rule: `全部法术晋升 ${REALM_NAMES[p.realmIdx]} 阶`,
      onPick: () => { evolvable.forEach((sp) => { sp.realmTier = targetTier; }); finishBreakthroughFlow(); }
    }];

    evolvable.slice(0, 2).forEach((sp) => {
      const q = QUALITY_TIERS[sp.qualityId];
      const nextName = SPELLS[sp.id].evolutions[targetTier];
      opts.push({
        title: `专精进化：${nextName}`, qualityId: sp.qualityId, badge: `${q.name}（不变）`, badgeClass: `q-${sp.qualityId}`,
        desc: `将【${getSpellDisplayName(sp)}】进化为 <b>${nextName}</b> 且额外 <b>Lv +2</b>（其余法术同步进阶）！`,
        rule: '品质不变，境界系数大幅跃升',
        onPick: () => { evolvable.forEach((x) => { x.realmTier = targetTier; }); sp.level += 2; finishBreakthroughFlow(); }
      });
    });
    renderChoiceCards(opts);
  }

  function onBossDefeated() {
    // 同一场破境只结算一次：蚀魂/连锁/爆炸可能在同一个调用栈里连杀多个 Boss。
    if (!G || state === 'gameover' || state === 'hall' || state === 'title') return;
    if (G.breakthroughResolved || !G.bosses || G.bosses.length === 0) return;
    G.breakthroughResolved = true;
    const p = G.player;
    const prevLayer = p.layer;
    G.boss = null; G.bosses = []; G.bossTotalMaxHp = 0; G.trialType = null;
    el.bossHud.classList.add('hidden');

    let grade = '中品道果', bonusMult = 1.0;
    if (prevLayer >= 12) { grade = '无瑕极品道果'; bonusMult = 1.45; }
    else if (prevLayer >= 10) { grade = '上品道果'; bonusMult = 1.2; }

    p.realmIdx += 1; p.layer = 1; p.daoGrade = grade;
    applyThreatTheme(1, false);
    // v1.4：记录该职业达到过的最高大境界 → 首次到筑基解锁 T2 服饰
    const outfitCid = getOutfitClassId(p);
    if (!Meta.data.classBestRealm) Meta.data.classBestRealm = {};
    const prevBestRealm = Meta.data.classBestRealm[outfitCid] || 0;
    if (p.realmIdx > prevBestRealm) { Meta.data.classBestRealm[outfitCid] = p.realmIdx; Meta.save(); }
    const unlockedOutfitT2 = prevBestRealm < 2 && p.realmIdx >= 2;
    p.extremeTrialUsedThisRealm = false; // 突破至新大境界，重置【登天极境台】进入机会！
    p.phy += Math.round(5 * bonusMult); p.qi += Math.round(5 * bonusMult); p.soul += Math.round(4 * bonusMult);
    p.hp = p.maxHp; p.mp = p.maxMp;
    p.stones += Math.round(40 * bonusMult);
    p.xp = 0; p.xpNeeded = calcLayerXpNeeded(p.realmIdx, 1, Meta.getClassById(p.pathId).xpMult);
    G.shopRefreshCount = 0;
    restockShop(`${REALM_NAMES[Math.min(p.realmIdx, 9)]}仙坊焕新`);

    const emb = giveRandomEmbryo();
    const rr = giveRandomRareRune(1);
    const af = tryDropFusionAffix();
    p.pendingRelics.push(pick(FORGE_DATA.relics));
    // v1.5：每个破境 Boss 掉 1 件未拥有的掉落佩饰；本局首次破境额外送该职业「本命佩」。
    const accDrop = pickUnownedAccessoryDrop();
    if (accDrop) grantAccessory(p, accDrop, false);
    const charmDrop = grantClassCharm(p);

    SFX.awaken(); G.awakenFlash = 0.55;
    if (unlockedOutfitT2) addFloatText(p.x, p.y - 34, `解锁【${getOutfitProfile(p).names[1]}】进阶服饰（人物属性[装备]）`, '#fde047', true);

    if (G.mode === 'normal' && p.realmIdx >= 3 && !G.normalWon) {
      G.normalWon = true; G.pendingVictory = true;
    }

    state = 'paused_modal';
    el.modalChoice.classList.remove('hidden');
    el.btnChoiceReroll.classList.add('hidden');
    el.btnChoiceClose.classList.add('hidden');
    el.choiceTag.textContent = prevLayer >= 10
      ? `★ 极境破阶（${LAYER_CN[prevLayer]}）· 觉醒极道神通与职业专属神通！`
      : `⚡ 破境成功 · ${grade} · 掉落职业专属黑色本命胚胎！`;
    el.choiceTitle.textContent = `晋升 ${REALM_NAMES[Math.min(p.realmIdx, 9)]}一层 · 觉醒天赋神通`;
    el.choiceDesc.textContent = `战利品：★专属黑胚【${emb.name}】、稀有铭文【${rr.name}】${af ? `、★大道词条【${af.name}】` : ''}${accDrop ? `、佩饰【${accDrop.name}】` : ''}${charmDrop ? `、本命佩【${charmDrop.name}】` : ''}！（神通 → 大招三分支 → 技能进化）`;
    el.choiceExtra.textContent = grade; el.choiceExtra.classList.remove('hidden');

    // 按职业专属 + 极境突破专属【极道神通】精准构建三选一！
    const cls = Meta.getClassById(p.pathId);
    const myRoles = cls.isCustomFused ? [cls.primaryId, cls.secondaryId] : [p.pathId];
    const notOwned = (d) => !p.divinePowers.includes(d.id.replace('div_', ''));

    const extremePool = prevLayer >= 10
      ? shuffle(DIVINE_POWERS.filter((d) => d.tier === 'extreme' && (d.minLayer || 10) <= prevLayer && notOwned(d)))
      : [];
    const classPool = shuffle(DIVINE_POWERS.filter((d) => d.tier === 'normal' && !d.paths.includes('all') && myRoles.some((r) => d.paths.includes(r)) && notOwned(d)));
    const uniPool = shuffle(DIVINE_POWERS.filter((d) => d.tier === 'normal' && d.paths.includes('all') && notOwned(d)));
    const fallbackPool = shuffle(DIVINE_POWERS.filter((d) => d.tier === 'normal'));

    const picked = [];
    const pushUnique = (item) => { if (item && !picked.some((x) => x.id === item.id) && picked.length < 3) picked.push(item); };
    if (extremePool.length > 0) pushUnique(extremePool[0]);
    if (prevLayer >= 12 && extremePool.length > 1) pushUnique(extremePool[1]);
    if (classPool.length > 0) pushUnique(classPool[0]);
    uniPool.forEach(pushUnique);
    classPool.slice(1).forEach(pushUnique);
    fallbackPool.forEach(pushUnique);

    renderChoiceCards(picked.slice(0, 3).map((d) => ({
      title: d.name,
      qualityId: d.qualityId || (d.tier === 'extreme' ? 'rainbow' : 'gold'),
      badge: d.badge,
      badgeClass: d.tier === 'extreme' ? 'q-rainbow' : (d.qualityId ? `q-${d.qualityId}` : 'q-gold'),
      desc: d.desc,
      rule: d.tier === 'extreme' ? '★ 仅以极境(10~12层)突破大境界方可觉醒' : '职业专属/大境核心神通',
      keepModalFlow: true,
      onPick: () => { d.apply(p); openUltBranchModal(); }
    })));
  }

  function renderChoiceCards(options) {
    el.choiceCards.innerHTML = '';
    options.forEach((opt) => {
      const card = document.createElement('div');
      card.className = `choice-card ${opt.qualityId ? 'card-q-' + opt.qualityId : ''}`;
      card.innerHTML = `
        <div class="card-top">
          <span class="card-title">${opt.title}</span>
          <div>
            <span class="mini-badge ${opt.badgeClass || 'q-blue'}">${opt.badge}</span>
            ${opt.subBadge ? `<span class="mini-badge" style="background:#27354d;color:#fde047;">${opt.subBadge}</span>` : ''}
          </div>
        </div>
        <div class="card-desc">${opt.desc}</div>
        ${opt.cursePen ? `<div class="card-curse-pen">${opt.cursePen}</div>` : ''}
        ${opt.rule ? `<div class="card-rule">📏 ${opt.rule}</div>` : ''}
      `;
      card.onclick = () => {
        if (!opt.keepModalFlow) { el.modalChoice.classList.add('hidden'); state = 'playing'; }
        if (G && G.player) G.player.invulnTimer = Math.max(G.player.invulnTimer || 0, 1.0); // v1.5：选完卡 1 秒缓冲，别在读卡时被围杀
        opt.onPick();
        updateHud();
      };
      el.choiceCards.appendChild(card);
    });
  }

  // ==================== 🏛 轮回殿渲染与交互 ====================
  function openReincarnationHall() {
    state = 'hall';
    el.screenTitle.classList.add('hidden');
    el.modalEnd.classList.add('hidden');
    el.hud.classList.add('hidden');
    el.screenHall.classList.remove('hidden');
    renderHall();
  }

  function renderHall() {
    const md = Meta.data;
    el.hallDaoyun.textContent = md.daoYun;
    el.hallCrystals.textContent = md.crystals;
    el.hallExtreme.textContent = md.extremePts;

    document.querySelectorAll('#hall-tabs .tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.hall === activeHallTab);
    });

    el.hallContent.innerHTML = '';

    // ===== 1. 职业殿堂：6 基础职业(道韵解锁) + 3 特殊职业(天道结晶解锁) + 单职业三基础/进阶加强 =====
    if (activeHallTab === 'classes') {
      const wrap = document.createElement('div');
      wrap.className = 'class-hall-wrap';
      const listCol = document.createElement('div');
      listCol.className = 'class-selector-list';

      const allToShow = [...ALL_OFFICIAL_CLASS_IDS.map((id) => PATHS[id]), ...md.customClasses];
      allToShow.forEach((cls) => {
        const unlocked = Meta.isClassUnlocked(cls.id);
        const btn = document.createElement('button');
        btn.className = `class-row-btn ${activeHallClassId === cls.id ? 'active' : ''} ${!unlocked ? 'locked' : ''}`;
        const badge = cls.isCustomFused ? '<span class="mini-badge q-rainbow">自创</span>'
          : (cls.tier === 'special' ? '<span class="mini-badge q-purple">特殊</span>' : '<span class="mini-badge q-blue">基础</span>');
        const status = unlocked ? '<span style="color:#4ade80;font-size:11px">已解锁</span>'
          : (cls.unlockType === 'crystal' ? `<span style="color:#38bdf8;font-size:11px">🔒 ${cls.unlockCost}结晶+${cls.daoCost}道韵</span>` : `<span style="color:#f5c85b;font-size:11px">🔒 ${cls.unlockCost}道韵</span>`);
        btn.innerHTML = `<span>${badge} <b>${cls.name}</b></span>${status}`;
        btn.onclick = () => { activeHallClassId = cls.id; renderHall(); };
        listCol.appendChild(btn);
      });

      const detail = document.createElement('div');
      detail.className = 'class-detail-pane';
      const cur = Meta.getClassById(activeHallClassId);
      const unlocked = Meta.isClassUnlocked(cur.id);

      let bodyHtml = `
        <div class="wd-head">
          <span class="wd-name">${cur.name}（体${cur.phy} / 灵${cur.qi} / 魂${cur.soul}）</span>
          <span class="mini-badge ${cur.isCustomFused ? 'q-rainbow' : (cur.tier === 'special' ? 'q-purple' : 'q-blue')}">${cur.isCustomFused ? '★ 极道自创职业' : (cur.tier === 'special' ? '特殊职业 · 天道结晶解锁' : '六大基础职业之一')}</span>
        </div>
        <div class="card-desc">${cur.desc}</div>
        <div class="pros-cons"><div class="pro">▲ ${cur.pro}</div><div class="con">▼ ${cur.con}</div></div>
      `;

      if (!unlocked) {
        const dCost = cur.unlockType === 'daoYun' ? cur.unlockCost : (cur.daoCost || 0);
        const cCost = cur.unlockType === 'crystal' ? cur.unlockCost : 0;
        const canBuy = md.daoYun >= dCost && md.crystals >= cCost;
        bodyHtml += `<div style="margin-top:10px;"><button id="btn-unlock-cur-cls" class="primary-btn" ${canBuy ? '' : 'disabled'}>🔓 解锁【${cur.name}】（需 ${cCost > 0 ? `${cCost} 天道结晶 + ` : ''}${dCost} 轮回道韵）</button></div>`;
        detail.innerHTML = bodyHtml;
        const ubtn = detail.querySelector('#btn-unlock-cur-cls');
        if (ubtn) ubtn.onclick = () => { if (Meta.unlockClass(cur.id)) { SFX.awaken(); renderHall(); } };
      } else if (cur.isCustomFused) {
        bodyHtml += `<div class="card-rule">★ 自创极道职业自动继承主副职业（${PATHS[cur.primaryId].name} + ${PATHS[cur.secondaryId].name}）在轮回殿已点亮的全部基础与进阶加强，并永久生效铭刻的大道词条！</div>`;
        detail.innerHTML = bodyHtml;
      } else {
        const mastery = CLASS_MASTERY[cur.id];
        const upg = Meta.getClassUpg(cur.id);
        const allBaseMax = Meta.isClassBasesMaxed(cur.id);

        bodyHtml += `<div style="font-size:12px;color:var(--jade);font-weight:bold;">一、职业三项基础加强（消耗轮回道韵 · 全部 Lv.3 满级后解锁进阶觉醒）</div><div class="mastery-grid" id="cls-bases-grid"></div>`;
        const advDone = upg.adv >= 1;
        const canAdv = allBaseMax && !advDone && md.crystals >= mastery.adv.crystalCost && md.daoYun >= mastery.adv.daoCost;
        bodyHtml += `
          <div style="font-size:12px;color:var(--gold);font-weight:bold;margin-top:4px;">二、职业额外进阶加强（需三基础全满 · 消耗天道结晶）</div>
          <div class="talent-card ${advDone ? 'maxed' : ''}">
            <div class="tc-head"><span class="tc-name">${mastery.adv.name}</span><span class="tc-lv">${advDone ? '已觉醒' : (allBaseMax ? '可觉醒' : '🔒 先点满三项基础加强')}</span></div>
            <div class="tc-desc">${mastery.adv.desc}</div>
            <div class="tc-foot">
              <span class="tc-cost">需 ${mastery.adv.crystalCost} 天道结晶 + ${mastery.adv.daoCost} 轮回道韵</span>
              <button id="btn-buy-adv" class="primary-btn" style="padding:6px 14px;font-size:12px" ${canAdv ? '' : 'disabled'}>${advDone ? '已圆满' : '觉醒进阶'}</button>
            </div>
          </div>
        `;
        detail.innerHTML = bodyHtml;

        const grid = detail.querySelector('#cls-bases-grid');
        mastery.bases.forEach((b) => {
          const lv = upg[b.id] || 0;
          const maxed = lv >= 3;
          const cost = maxed ? 0 : CLASS_BASE_UPGRADE_COSTS[lv];
          const card = document.createElement('div');
          card.className = `talent-card ${maxed ? 'maxed' : ''}`;
          card.innerHTML = `
            <div class="tc-head"><span class="tc-name" style="font-size:13px">${b.name}</span><span class="tc-lv">Lv.${lv}/3</span></div>
            <div class="tc-desc" style="font-size:11px">${b.desc}</div>
            <div class="tc-foot"><span class="tc-cost">${maxed ? '满级' : `${cost}道韵`}</span><button class="primary-btn" style="padding:4px 9px;font-size:11px" ${maxed || md.daoYun < cost ? 'disabled' : ''}>${maxed ? '满' : '升'}</button></div>
          `;
          card.querySelector('button').onclick = () => { if (Meta.upgradeClassBase(cur.id, b.id)) { SFX.levelUp(); renderHall(); } };
          grid.appendChild(card);
        });

        const advBtn = detail.querySelector('#btn-buy-adv');
        if (advBtn) advBtn.onclick = () => { if (Meta.upgradeClassAdv(cur.id)) { SFX.awaken(); renderHall(); } };
      }

      wrap.appendChild(listCol); wrap.appendChild(detail);
      el.hallContent.appendChild(wrap);
      return;
    }

    // ===== 2. ★ 极道造道炉（全职业解锁 + 先天天赋满级 + 极道点解锁 → 词条融合自创职业！） =====
    if (activeHallTab === 'fusion') {
      const wrap = document.createElement('div');
      wrap.className = 'fusion-wrap';
      const pre = Meta.getFusionPrereq();

      if (!md.fusionUnlocked) {
        const canUnlock = pre.readyToUnlock && md.extremePts >= 3;
        wrap.innerHTML = `
          <div class="talent-card card-q-black">
            <div class="tc-head"><span class="tc-name" style="color:#fef08a">★ 太初造道炉 · 极道职业融合（终局自创职业）</span><span class="mini-badge q-black">需极道点解封</span></div>
            <div class="tc-desc">解锁全部基础与特殊职业、并点满先天道台全部基础天赋后，可消耗 <b>3 极道点</b> 开启造道炉！之后可使用闯关收集的【大道词条】将任意两个职业融合，创造出原本不存在的全新自创职业并永久加入开局职业池！</div>
            <div class="wd-row"><span>条件 1：解锁全部职业（6基础 + 3特殊）</span><b style="color:${pre.unlockedCnt >= pre.totalClasses ? '#4ade80' : '#fca5a5'}">${pre.unlockedCnt} / ${pre.totalClasses}</b></div>
            <div class="wd-row"><span>条件 2：点满先天道台全部基础天赋</span><b style="color:${pre.daoTaiCur >= pre.daoTaiMax ? '#4ade80' : '#fca5a5'}">${pre.daoTaiCur} / ${pre.daoTaiMax}</b></div>
            <div class="wd-row"><span>条件 3：持有极道点（需 3 点解封）</span><b style="color:${md.extremePts >= 3 ? '#4ade80' : '#fca5a5'}">${md.extremePts} / 3</b></div>
            <div class="wd-row"><span>已闯关收集的大道词条</span><b>${md.ownedAffixes.length} / ${FUSION_AFFIXES.length}</b></div>
            <div style="margin-top:8px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
              <button id="btn-unlock-fusion" class="primary-btn" ${canUnlock ? '' : 'disabled'}>🔓 消耗 3 极道点开启【太初造道炉】</button>
              <span style="font-size:11px;color:#94a3b8">（想立刻试玩融合？可在「6. 功德碑」底部点开发者试玩快捷解锁）</span>
            </div>
          </div>
        `;
        const ub = wrap.querySelector('#btn-unlock-fusion');
        if (ub) ub.onclick = () => { if (Meta.unlockFusionFurnace()) { SFX.awaken(); renderHall(); } };
        el.hallContent.appendChild(wrap);
        return;
      }

      const cost = 1 + fusionDraft.affixIds.length;
      const canFuse = fusionDraft.primaryId !== fusionDraft.secondaryId && fusionDraft.affixIds.length >= 1 && md.extremePts >= cost;
      const makeOpts = (selId) => ALL_OFFICIAL_CLASS_IDS.map((id) => `<option value="${id}" ${selId === id ? 'selected' : ''}>${PATHS[id].name}（体${PATHS[id].phy}/灵${PATHS[id].qi}/魂${PATHS[id].soul}）</option>`).join('');

      wrap.innerHTML = `
        <div class="fusion-grid">
          <div class="weapon-detail-card">
            <h3 style="margin:0;color:var(--gold);font-size:13px;">1. 选择主/副融合职业</h3>
            <label style="font-size:11px;color:#94a3b8">主职业基底（继承武器与主大招方向）</label>
            <select id="sel-fus-p1" class="fusion-input">${makeOpts(fusionDraft.primaryId)}</select>
            <label style="font-size:11px;color:#94a3b8;margin-top:4px;">副职业精髓（兼容副职业技能池）</label>
            <select id="sel-fus-p2" class="fusion-input">${makeOpts(fusionDraft.secondaryId)}</select>
            <label style="font-size:11px;color:#94a3b8;margin-top:4px;">为你的新职业命名（选填）</label>
            <input id="inp-fus-name" class="fusion-input" maxlength="10" placeholder="例如：毒剑魔尊 / 雷阵战圣" value="${fusionDraft.name}" />
          </div>

          <div class="weapon-detail-card">
            <h3 style="margin:0;color:var(--jade);font-size:13px;">2. 勾选 1~3 枚闯关词条（已选 ${fusionDraft.affixIds.length}/3）</h3>
            <div id="fus-affix-list" style="display:flex;flex-direction:column;gap:5px;max-height:230px;overflow-y:auto;"></div>
          </div>

          <div class="weapon-detail-card card-q-rainbow">
            <h3 style="margin:0;color:#fef08a;font-size:13px;">3. 极道融合预览与自创名录</h3>
            <div class="card-desc">融合费用：<b>${fusionDraft.affixIds.length === 0 ? '请先选1~3个词条' : `${cost} 极道点`}</b>（当前持有 ${md.extremePts} 极道点）</div>
            <button id="btn-do-fuse" class="primary-btn" ${canFuse ? '' : 'disabled'}>★ 消耗 ${cost} 极道点 · 创造全新职业！</button>
            <div style="font-size:11.5px;color:#cbd5e1;margin-top:6px;">已创造的自创融合职业（${md.customClasses.length} 个，已加入开局 3 选 1 池）：</div>
            <div style="font-size:11px;color:#fde68a;max-height:110px;overflow-y:auto;">
              ${md.customClasses.length ? md.customClasses.map((c) => `• <b>${c.name}</b>（${PATHS[c.primaryId].name}×${PATHS[c.secondaryId].name}）`).join('<br/>') : '尚未创造，立刻融合你的第一个独门职业！'}
            </div>
          </div>
        </div>
      `;

      const p1Sel = wrap.querySelector('#sel-fus-p1');
      const p2Sel = wrap.querySelector('#sel-fus-p2');
      const nameInp = wrap.querySelector('#inp-fus-name');
      p1Sel.onchange = () => { fusionDraft.primaryId = p1Sel.value; renderHall(); };
      p2Sel.onchange = () => { fusionDraft.secondaryId = p2Sel.value; renderHall(); };
      nameInp.oninput = () => { fusionDraft.name = nameInp.value; };

      const afList = wrap.querySelector('#fus-affix-list');
      if (md.ownedAffixes.length === 0) {
        afList.innerHTML = '<div style="font-size:11.5px;color:#94a3b8">尚未收集到大道词条（击败破境Boss / 极境守卫，或在云游仙坊黑市购入即可永久收录！）</div>';
      } else {
        md.ownedAffixes.forEach((aid) => {
          const af = FUSION_AFFIXES.find((x) => x.id === aid);
          if (!af) return;
          const on = fusionDraft.affixIds.includes(aid);
          const chip = document.createElement('div');
          chip.className = `affix-chip ${on ? 'selected' : ''}`;
          chip.innerHTML = `<div><b>${on ? '☑' : '☐'} ${af.name}</b> <span class="mini-badge q-${af.quality}">${QUALITY_TIERS[af.quality].short}</span></div><div style="font-size:10.5px;color:#94a3b8">${af.desc}</div>`;
          chip.onclick = () => {
            const idx = fusionDraft.affixIds.indexOf(aid);
            if (idx >= 0) fusionDraft.affixIds.splice(idx, 1);
            else if (fusionDraft.affixIds.length < 3) fusionDraft.affixIds.push(aid);
            renderHall();
          };
          afList.appendChild(chip);
        });
      }

      const fuseBtn = wrap.querySelector('#btn-do-fuse');
      fuseBtn.onclick = () => {
        const created = Meta.createFusedClass({
          primaryId: fusionDraft.primaryId, secondaryId: fusionDraft.secondaryId,
          affixIds: fusionDraft.affixIds, customName: fusionDraft.name
        });
        if (created) {
          SFX.awaken();
          fusionDraft.affixIds = []; fusionDraft.name = '';
          renderHall();
        }
      };

      el.hallContent.appendChild(wrap);
      return;
    }

    // ===== 6. 轮回功德碑 + 天道劫难 + 试玩快捷解锁 =====
    if (activeHallTab === 'monument') {
      const s = md.stats;
      const summaryCard = document.createElement('div');
      summaryCard.className = 'talent-card';
      summaryCard.style.gridColumn = '1 / -1';
      summaryCard.innerHTML = `
        <div class="tc-head"><span class="tc-name">📜 历代轮回功德战绩</span><span class="tc-lv">累计 ${s.runs} 世 · 飞升 ${s.victories} 次</span></div>
        <div class="tc-desc">最高境界：<b>${s.bestRealmIdx === 0 ? '凡人' : REALM_NAMES[Math.min(s.bestRealmIdx, 9)] + LAYER_CN[s.bestLayer]}</b> | 累计斩妖：<b>${s.totalKills}</b> | 已解锁职业：<b>${md.unlockedClasses.length}/9 + ${md.customClasses.length} 自创</b> | 收集大道词条：<b>${md.ownedAffixes.length}/${FUSION_AFFIXES.length}</b></div>
      `;
      el.hallContent.appendChild(summaryCard);

      CALAMITIES.forEach((c) => {
        const on = Meta.hasCalamity(c.id);
        const card = document.createElement('div');
        card.className = `talent-card ${on ? 'cal-on' : ''}`;
        card.innerHTML = `
          <div class="tc-head"><span class="tc-name">🔥 ${c.name}</span><span class="tc-lv">${on ? '已启用' : '未启用'}</span></div>
          <div class="tc-desc">${c.desc}</div>
          <div class="tc-foot"><span></span><button class="${on ? 'risk-btn' : 'secondary-btn'}">${on ? '关闭劫难' : '启用劫难 (+25%道韵)'}</button></div>
        `;
        card.querySelector('button').onclick = () => { Meta.toggleCalamity(c.id); SFX.pickup(); renderHall(); };
        el.hallContent.appendChild(card);
      });

      const devCard = document.createElement('div');
      devCard.className = 'talent-card';
      devCard.style.gridColumn = '1 / -1';
      devCard.innerHTML = `
        <div class="tc-head"><span class="tc-name">🧪 试玩体验辅助（供你快速测试全部职业与极道融合）</span><button id="btn-dev-unlock" class="secondary-btn">一键解锁全职业、大道词条与造道炉</button></div>
      `;
      devCard.querySelector('#btn-dev-unlock').onclick = () => { Meta.grantDevSandboxUnlock(); SFX.awaken(); renderHall(); };
      el.hallContent.appendChild(devCard);
      return;
    }

    // ===== 3/4/5. 先天道台 / 藏经阁&炼器坊 / 极境殿堂 =====
    const list = Object.values(HALL_TALENTS).filter((t) =>
      activeHallTab === 'mech' ? (t.hall === 'library' || t.hall === 'forge_hall') : t.hall === activeHallTab
    );
    list.forEach((t) => {
      const lv = Meta.getLv(t.id);
      const maxed = lv >= t.maxLv;
      const cost = Meta.getNextCost(t.id);
      const affordable = Meta.canAfford(t.id);
      let costStr = '已满级';
      if (cost) {
        const parts = [];
        if (cost.daoYun > 0) parts.push(`${cost.daoYun} 道韵`);
        if (cost.crystals > 0) parts.push(`${cost.crystals} 结晶`);
        if (cost.extremePts > 0) parts.push(`${cost.extremePts} 极道点`);
        costStr = `下级需：${parts.join(' + ')}`;
      }
      const card = document.createElement('div');
      card.className = `talent-card ${maxed ? 'maxed' : ''}`;
      card.innerHTML = `
        <div class="tc-head"><span class="tc-name">${t.name}</span><span class="tc-lv">Lv.${lv} / ${t.maxLv}</span></div>
        <div class="tc-desc">${t.desc}</div>
        <div class="tc-foot"><span class="tc-cost">${costStr}</span><button class="primary-btn" style="padding:6px 12px;font-size:12px" ${maxed || !affordable ? 'disabled' : ''}>${maxed ? '圆满' : '升级'}</button></div>
      `;
      card.querySelector('button').onclick = () => { if (Meta.buyTalent(t.id)) { SFX.levelUp(); renderHall(); } };
      el.hallContent.appendChild(card);
    });
  }

  // ==================== 独立 4 分页人物属性页面 [C / Tab] ====================
  function buildWeaponDetailHTML(w, p) {
    const q = QUALITY_TIERS[w.qualityId] || QUALITY_TIERS.white;
    const effDmg = getWeaponEffectiveBaseDamage(w, p.realmIdx);
    const mainT = getWeaponMainDmgType(w);
    const tierTxt = w.refineLevel > 0 ? `+${w.refineLevel}` : (w.refineLevel < 0 ? `${w.refineLevel}` : '+0');
    const multPct = Math.round((w.refineBonusMult - 1) * 100);
    const growRow = w.growable
      ? `<div class="wd-row"><span>★ 黑·混沌成长</span><b style="color:#fef08a">Lv.${w.growthLv}（杀敌 ${w.growthKills}/${20 + w.growthLv * 12} · 破大境自动跃迁）</b></div>`
      : `<div class="wd-row"><span>打造境界基准</span><b>${REALM_NAMES[clamp(w.forgedRealmIdx || 1, 1, 9)]}阶</b></div>`;

    return `
      <div class="wd-head">
        <span class="wd-name">${w.name} ${tierTxt}</span>
        <div>
          <span class="mini-badge q-${w.qualityId}">${q.name}</span>
          <span class="mini-badge ${w.category === 'melee' ? 'cat-melee' : 'cat-ranged'}">${w.category === 'melee' ? '近战' : '远程'}</span>
          <span class="mini-badge ${DMG_TYPES[mainT].badgeClass}">${DMG_TYPES[mainT].name}</span>
        </div>
      </div>
      <div class="wd-row"><span>有效攻击（品质/境界/淬炼）</span><b>基础${w.baseDamage} → <span style="color:#6ee7b7">${effDmg}</span>（淬炼 ${multPct >= 0 ? '+' : ''}${multPct}%）</b></div>
      <div class="wd-row"><span>命中回灵 / 攻速</span><b style="color:#59c8ff">+${w.mpGain * (p.pathId === 'dual_body_qi' && w.category === 'melee' ? 2 : 1)} 灵力/次 · ${(1 / (w.cd * p.atkSpeedMult)).toFixed(2)} 次/秒</b></div>
      ${growRow}
      <div class="wd-row"><span>三系伤害构成</span><b>${formatDmgSplitText(w.dmgSplit)}</b></div>
      <div class="wd-row"><span>最佳 / 最大射程</span><b>${Math.round(w.optRange * p.rangeMult)} / ${Math.round(w.maxRange * p.rangeMult)}px · 最多 ${w.maxTargets} 敌</b></div>
      <div class="wd-row"><span>主材 / 古宝</span><b>${w.materialName} · ${w.relicName}</b></div>
      <div class="wd-row"><span>已刻多铭文</span><b>${w.runeNames}</b></div>
      <div class="wd-row"><span>器韵（随武器）</span><b>${getWeaponResonance(w) ? `${getWeaponResonance(w).name} · ${getWeaponResonance(w).text}` : '无'}</b></div>
    `;
  }

  function toggleCharModal() {
    if (!G || (state !== 'playing' && el.modalChar.classList.contains('hidden'))) return;
    if (!el.modalChar.classList.contains('hidden')) {
      el.modalChar.classList.add('hidden'); state = 'playing'; return;
    }
    state = 'paused_modal';
    el.modalChar.classList.remove('hidden');
    renderCharSheet();
  }

  function renderCharSheet() {
    const p = G.player;
    document.querySelectorAll('#char-tabs .tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.ctab === activeCharTab);
    });

    el.charTabBody.className = 'char-body';

    if (activeCharTab === 'overview') {
      // 灵力收支速率诊断
      const cdrMult = 1 - p.cdr;
      const spellMpPerSec = p.spells.reduce((sum, sp) => {
        const d = SPELLS[sp.id];
        if (!d || !d.mpCost || d.passiveOrbit) return sum;
        return sum + p.getSpellMpCost(d.mpCost) / Math.max(0.32, d.baseCd * cdrMult);
      }, 0);
      const cursesHtml = p.trialCurse
        ? `<span class="mini-badge q-gray">${EXTREME_CLASS_CURSES[p.trialCurse]?.name}（出极境台即解）</span>`
        : '无（仅进入登天极境台试炼时按职业触发，出极境台即解）';
      const clsInfo = Meta.getClassById(p.pathId);

      el.charTabBody.innerHTML = `
        <div class="weapon-detail-card">
          <h3 style="margin:0 0 4px;color:var(--jade);font-size:14px;">🛡 生存与三系防御面板</h3>
          <div class="wd-row"><span>最大气血 / 当前护盾</span><b>${Math.ceil(p.hp)} / ${p.maxHp}（盾 ${p.shield}）</b></div>
          <div class="wd-row"><span>物理有效生命 (EHP)</span><b style="color:#6ee7b7">${p.ehpPhys}</b></div>
          <div class="wd-row"><span>🛡 物理防御 (PDEF)</span><b>${p.pdef} → 物理减伤 ${Math.round(p.physDR * 100)}%</b></div>
          <div class="wd-row"><span>💠 灵力防御 (QDEF)</span><b>${p.qdef} → 灵力减伤 ${Math.round(p.qiDR * 100)}%</b></div>
          <div class="wd-row"><span>🔮 神魂防御 (SDEF)</span><b>${p.sdef} → 心魔/魂伤减伤 ${Math.round(p.spiritDR * 100)}%</b></div>
          <div class="wd-row"><span>移速 / 吸血 / 闪避冷却</span><b>${Math.round(p.moveSpeed)} · ${Math.round(p.effLifeSteal * 100)}% · ${(1.15 * p.dodgeCdMult).toFixed(2)}s</b></div>
          <div class="wd-row"><span>极境试炼灰诅咒</span><b>${cursesHtml}</b></div>
        </div>
        <div class="weapon-detail-card">
          <h3 style="margin:0 0 4px;color:var(--gold);font-size:14px;">⚡ 输出与灵力收支诊断</h3>
          <div class="wd-row"><span>境界 / 职业构成</span><b>${clsInfo.name}${clsInfo.dmgRatioDesc ? `（${clsInfo.dmgRatioDesc}）` : ''} · ${p.realmIdx === 0 ? '凡人' : REALM_NAMES[p.realmIdx] + LAYER_CN[p.layer]}</b></div>
          <div class="wd-row"><span>三系伤害倍率（物/灵/魂）</span><b><span class="c-phys">${Math.round(p.getTypeMult('phys') * 100)}%</span> / <span class="c-qi">${Math.round(p.getTypeMult('qi') * 100)}%</span> / <span class="c-soul">${Math.round(p.getTypeMult('soul') * 100)}%</span></b></div>
          <div class="wd-row"><span>暴击率 / 暴伤 / 破三抗</span><b>${Math.round(p.critRate * 100)}% / ${Math.round(p.effCritMult * 100)}% / 无视 ${Math.round(p.effResPen * 100)}%</b></div>
          <div class="wd-row"><span>自然回灵速率</span><b style="color:#59c8ff">+${p.mpRegenPerSec} 灵力/秒</b></div>
          <div class="wd-row"><span>法术全开消耗速率</span><b style="color:${spellMpPerSec > p.mpRegenPerSec + 4 ? '#fca5a5' : '#6ee7b7'}">-${spellMpPerSec.toFixed(1)} 灵力/秒（靠普攻回灵补齐！）</b></div>
          <div class="wd-row"><span>当前 Q 大招分支</span><b>${p.ultId ? `${ULT_BRANCHES[p.ultId].name} Lv.${p.ultLevel}（${ULT_BRANCHES[p.ultId].branch}）` : '未觉醒'}</b></div>
          <div class="wd-row"><span>法术冷却缩减</span><b>-${Math.round(p.cdr * 100)}%</b></div>
        </div>
      `;
    } else if (activeCharTab === 'weapon') {
      el.charTabBody.className = 'char-body single-col';
      el.charTabBody.innerHTML = `<div class="weapon-detail-card card-q-${p.weapon.qualityId}">${buildWeaponDetailHTML(p.weapon, p)}</div>`;
    } else if (activeCharTab === 'spells') {
      el.charTabBody.className = 'char-body single-col';
      if (p.spells.length === 0) {
        el.charTabBody.innerHTML = '<div class="weapon-detail-card">尚未觉醒法术，凡人升级引气入体后解锁！</div>';
      } else {
        const items = p.spells.map((sp) => {
          const def = SPELLS[sp.id];
          const q = QUALITY_TIERS[sp.qualityId];
          const nextEvo = def.evolutions[Math.min(sp.realmTier + 1, def.evolutions.length - 1)];
          return `
            <div class="weapon-detail-card card-q-${sp.qualityId}">
              <div class="wd-head">
                <span class="wd-name" style="color:${q.color}">${getSpellDisplayName(sp)} Lv.${sp.level}</span>
                <div><span class="mini-badge q-${sp.qualityId}">${q.name}</span><span class="mini-badge ${def.kind === 'buff' ? 'badge-buff' : DMG_TYPES[def.dmgType].badgeClass}">${def.kind === 'buff' ? '辅助秘术' : DMG_TYPES[def.dmgType].name}</span></div>
              </div>
              <div class="wd-row"><span>单次灵力消耗 / 冷却</span><b>${p.getSpellMpCost(def.mpCost)} 灵力 · ${(def.baseCd * (1 - p.cdr)).toFixed(2)}s</b></div>
              <div class="wd-row"><span>下境界进化预览（品质不变）</span><b>${nextEvo}</b></div>
              <div class="card-desc">${def.desc}</div>
            </div>`;
        }).join('');
        el.charTabBody.innerHTML = `<div class="spell-list-grid">${items}</div>`;
      }
    } else if (activeCharTab === 'equip') {
      el.charTabBody.className = 'char-body single-col';
      const slots = [
        { key: 'treasure', name: '法宝', hint: '仙坊构筑件（唯一）+ 战斗掉落的攻/触发佩饰（可装备 1 件）' },
        { key: 'talisman', name: '护符', hint: '玄铁护心镜/镇魂古铃（满 3 层激活圆满加成）+ 掉落防御/反应佩饰' },
        { key: 'spirit', name: '灵佩', hint: '聚灵玉佩/御风灵履（满 3 层激活圆满加成）+ 掉落资源/传导佩饰' },
        { key: 'charm', name: '本命', hint: '首次破境发放的职业本命佩（独立第 4 槽，不与构筑件冲突）' }
      ];
      const slotCards = slots.map((s) => {
        const eqId = p.equippedRelics[s.key];
        const eqRef = eqId ? findRelicById(eqId) : null;
        const owned = [...SHOP_RELICS, ...ACCESSORY_DROPS, ...Object.values(CLASS_ACCESSORIES)].filter((r) => r.equipSlot === s.key && ownsRelicRef(p, r));
        const opts = owned.map((r) => {
          const layers = getRelicLayers(r, p);
          const on = eqId === r.id;
          return `<button class="equip-opt ${on ? 'on' : ''}" data-equip data-slot="${s.key}" data-id="${r.id}">${on ? '已佩戴 · ' : ''}${r.name}${r.slot === 'stack' ? ` ×${layers}` : ''}</button>`;
        }).join('') || '<span class="equip-empty">囊中暂无，去云游仙坊购买</span>';
        return `<div class="weapon-detail-card equip-slot">
          <div class="wd-head"><span class="wd-name">${s.name}槽</span><span class="mini-badge ${eqRef ? 'q-' + eqRef.quality : 'q-white'}">${eqRef ? eqRef.name : '空'}</span></div>
          <div class="fi-desc">${s.hint}</div>
          <div class="fi-desc" style="color:#9fb3cc">${eqRef ? eqRef.desc : '未佩戴（购买后会自动佩戴到空槽；也可在下方手动替换）'}</div>
          <div class="equip-options">${opts}${eqRef ? `<button class="equip-opt off" data-equip data-slot="${s.key}" data-id="">卸下</button>` : ''}</div>
        </div>`;
      }).join('');

      const prof = getOutfitProfile(p);
      const outfitClassId = getOutfitClassId(p);
      const t2ok = isOutfitTierUnlocked(p, 2);
      const t3ok = isOutfitTierUnlocked(p, 3);
      const outfitRows = ['crown', 'robe', 'boots'].map((slot) => {
        const cur = p.outfit ? (p.outfit[slot] || 0) : 0;
        const def = prof[slot];
        const btns = [0, 1, 2, 3].map((t) => {
          if (t === 2 && !t2ok) return `<button class="equip-opt" disabled title="首次用该职业突破筑基后解锁">二阶（未解锁）</button>`;
          if (t === 3 && !t3ok) return `<button class="equip-opt" disabled title="首次用该职业打通登天极境台后解锁">三阶（未解锁）</button>`;
          const label = t === 0 ? '卸下' : getOutfitPieceName(p, t, slot);
          return `<button class="equip-opt ${cur === t ? 'on' : ''}" data-outfit data-slot="${slot}" data-tier="${t}">${label}</button>`;
        }).join('');
        const statTxt = cur === 0
          ? '未佩戴（不生效）'
          : `${formatOutfitStat(def[0], outfitTierValue(def, cur))} · 当前：${getOutfitPieceName(p, cur, slot)}`;
        return `<div class="wd-row"><span>${OUTFIT_PIECES[slot]}</span><b>${statTxt}</b><div class="equip-options">${btns}</div></div>`;
      }).join('');
      const tierCounts = [1, 2, 3].map((t) => ['crown', 'robe', 'boots'].filter((s) => p.outfit && p.outfit[s] === t).length);
      const setText = (t) => {
        const n = tierCounts[t - 1]; const parts = [];
        if (n >= 2) parts.push(`2件：${formatOutfitStat(prof.set2[0], outfitTierValue(prof.set2, t))}`);
        if (n >= 3) parts.push(`3件：${formatOutfitStat(prof.set3[0], outfitTierValue(prof.set3, t))}`);
        return parts.join(' / ') || '—';
      };
      el.charTabBody.innerHTML = `
        <div class="weapon-detail-card">
          <div class="wd-head"><span class="wd-name">💠 四槽佩饰 · ${RELIC_SLOT_NAMES.treasure} / ${RELIC_SLOT_NAMES.talisman} / ${RELIC_SLOT_NAMES.spirit} / ${RELIC_SLOT_NAMES.charm}</span><span class="mini-desc">佩戴才生效；本命佩独立成槽，基础件满 3 层触发圆满加成</span></div>
        </div>
        <div class="equip-grid">${slotCards}</div>
        <div class="weapon-detail-card">
          <div class="wd-head"><span class="wd-name">🧥 道衣 · ${prof.names[0]} / ${prof.names[1]}</span><span class="mini-desc">T2 首次筑基解锁；T3 极境华服需用该职业全清极境台；袍的阶数决定 T2/T3 外观</span></div>
          ${outfitRows}
          <div class="wd-row"><span>套装（一阶）</span><b>${setText(1)}（当前 ${tierCounts[0]} 件）</b></div>
          <div class="wd-row"><span>套装（二阶）</span><b>${t2ok ? setText(2) + `（当前 ${tierCounts[1]} 件）` : '未解锁（首次用该职业突破筑基）'}</b></div>
          <div class="wd-row"><span>套装（三阶）</span><b>${t3ok ? setText(3) + `（当前 ${tierCounts[2]} 件）` : '未解锁（用该职业全清登天极境台）'}</b></div>
        </div>`;
      el.charTabBody.querySelectorAll('[data-equip]').forEach((btn) => {
        btn.onclick = () => { const ok = equipRelic(btn.dataset.slot, btn.dataset.id || null); if (ok) { updateHud(); renderCharSheet(); } };
      });
      el.charTabBody.querySelectorAll('[data-outfit]').forEach((btn) => {
        btn.onclick = () => { const ok = setOutfitSlot(btn.dataset.slot, Number(btn.dataset.tier)); if (ok) { updateHud(); renderCharSheet(); } };
      });
    } else {
      const rareList = Object.entries(p.rareRunesInv).filter(([, c]) => c > 0)
        .map(([id, c]) => `${getRuneById(id)?.name} (剩${c}次)`).join('、') || '暂无（击杀精英/极境守卫掉落）';
      const embList = p.embryosInv.map((e) => GROWABLE_EMBRYOS.find((x) => x.id === e.embryoId)?.name).join('、') || '暂无（破境Boss/极境守卫/黑市掉落）';
      const elixirList = p.elixirs.map((id) => ELIXIRS[id].name).join('、') || '暂无（云游仙坊/丹修凝丹/轮回殿丹匣）';

    const shopOwned = Object.entries(p.shopBag).filter(([, c]) => c > 0)
      .map(([id, c]) => `${SHOP_RELICS.find((x) => x.id === id)?.name}×${c}`).join('、') || '暂无（按 [F] 在云游仙坊购入叠加！）';

      el.charTabBody.innerHTML = `
        <div class="weapon-detail-card">
          <h3 style="margin:0 0 4px;color:var(--gold);font-size:14px;">🎒 行囊、佩饰与稀有材料</h3>
          <div class="wd-row"><span>🏮 云游仙坊已购法宝（佩戴生效）</span><b style="color:#6ee7b7">${shopOwned}</b></div>
          <div class="wd-row"><span>快捷丹药 [R]</span><b>${elixirList}</b></div>
          <div class="wd-row"><span>持有黑色本命胚胎</span><b style="color:#fef08a">${embList}</b></div>
          <div class="wd-row"><span>限次稀有铭文</span><b style="color:#c084fc">${rareList}</b></div>
          <div class="wd-row"><span>极境机缘（未用 / 已用）</span><b>${p.extremeTokens} 未用（100%带出） / ${p.usedExtremeTokens} 已用（60%折损带出）</b></div>
        </div>
        <div class="weapon-detail-card">
          <h3 style="margin:0 0 4px;color:var(--jade);font-size:14px;">📖 妖兽三抗与元素协同速查</h3>
          <div class="wd-row"><span>重甲猪妖</span><b>物防 40%（怕灵力/灵魂伤害）</b></div>
          <div class="wd-row"><span>灵壳毒蟾</span><b>灵抗 40%（怕物理/灵魂伤害）</b></div>
          <div class="wd-row"><span>筑基心魔</span><b>物32% 灵24% 魂仅5%（灵魂伤克制！）</b></div>
          <div class="wd-row"><span>🔥⚡ 雷火寂灭</span><b>火系【灼烧】遇雷系【感电】立刻引爆巨额灵伤！</b></div>
          <div class="wd-row"><span>🛡 破甲 / 🔮 蚀魂</span><b>破甲降物防20%；蚀魂降魂防18%并加12%被暴击率</b></div>
        </div>
      `;
    }
  }

  // ==================== 灵墟器阁（多铭文 + 黑胚 + 重复黑胚吞噬强化！） ====================
  function calcForgeCostAndRate() {
    const isEmbryo = G.forgeSel.baseKind === 'embryo';
    const selectedRunes = G.forgeSel.runes.map(getRuneById).filter(Boolean);
    const n = selectedRunes.length;
    const rareCnt = selectedRunes.filter((r) => r.rare).length;

    const runeExtraCosts = [0, 10, 26, 48, 76, 110, 150];
    const runeSuccessRates = [100, 92, 82, 66, 50, 36, 25];
    const hallSteadyBonus = Meta.getLv('steady_flame') * 4;

    const cost = (isEmbryo ? 35 : 20) + runeExtraCosts[Math.min(n, runeExtraCosts.length - 1)] + rareCnt * 8;
    const successRate = clamp(runeSuccessRates[Math.min(n, runeSuccessRates.length - 1)] - rareCnt * 3 + hallSteadyBonus, 15, 100);
    return { cost, successRate, failRate: 100 - successRate, selectedRunes, isEmbryo };
  }

  function openForgeModal() {
    if (!G || G.player.realmIdx === 0 || state !== 'playing') return;
    state = 'paused_modal';
    G.meltConfirm = false;
    el.modalForge.classList.remove('hidden');
    G.forgeSel.runes = G.forgeSel.runes.filter((id) => {
      const r = getRuneById(id);
      return r && (!r.rare || (G.player.rareRunesInv[id] || 0) > 0);
    });
    if (G.forgeSel.baseKind === 'embryo' && !G.player.embryosInv.some((x) => x.uid === G.forgeSel.embryoUid)) {
      G.forgeSel.baseKind = 'normal'; G.forgeSel.embryoUid = null;
    }
    // v1.4：默认器胚 = 当前武器（若在列表）或本职业的第一个本命器胚。
    if (G.forgeSel.baseKind === 'normal') {
      const curIdx = FORGE_DATA.bases.findIndex((b) => b.id === G.player.weapon.templateId);
      const natives = FORGE_DATA.bases.findIndex((b) => getWeaponAttunement(b.id, G.player.pathId).rank === 'native');
      G.forgeSel.baseIdx = curIdx >= 0 ? curIdx : (natives >= 0 ? natives : 0);
    }
    renderForgeModal();
  }

  function closeForgeModal() {
    el.modalForge.classList.add('hidden'); if (G) G.meltConfirm = false; state = 'playing'; updateHud();
  }

  function renderForgeModal(logMsg = null) {
    const p = G.player;
    el.forgeStones.textContent = p.stones;
    el.forgeCurrentCard.className = `weapon-detail-card card-q-${p.weapon.qualityId}`;
    el.forgeCurrentCard.innerHTML = buildWeaponDetailHTML(p.weapon, p);
    if (logMsg) el.forgeLog.innerHTML = logMsg;

    // 重复黑色胚胎吞噬按钮（当已装备黑色武器且背包还有黑胚时点亮！）
    if (p.weapon.growable && p.embryosInv.length > 0) {
      el.btnFeedBlack.classList.remove('hidden');
      const lvGain = 1 + Meta.getLv('origin_resonance');
      el.btnFeedBlack.textContent = `⬛ 吞噬多余黑胚强化本命神兵（成长 Lv+${lvGain}，剩${p.embryosInv.length}胚）`;
    } else el.btnFeedBlack.classList.add('hidden');

    el.forgeBases.innerHTML = '';
    p.embryosInv.forEach((entry) => {
      const emb = GROWABLE_EMBRYOS.find((x) => x.id === entry.embryoId);
      if (!emb) return;
      const baseT = WEAPON_TEMPLATES[emb.baseWeaponId];
      const selected = G.forgeSel.baseKind === 'embryo' && G.forgeSel.embryoUid === entry.uid;
      const div = document.createElement('div');
      div.className = `forge-item embryo-item ${selected ? 'selected' : ''}`;
      div.innerHTML = `
        <div class="fi-head"><span class="fi-name" style="color:#fef08a">★ ${emb.name}</span><span class="mini-badge q-black">黑·可成长</span></div>
        <div class="fi-desc">${baseT.category === 'melee' ? '近战' : '远程'} · 攻${emb.baseDamage} · 杀敌与破境永久成长！</div>
      `;
      div.onclick = () => { G.forgeSel.baseKind = 'embryo'; G.forgeSel.embryoUid = entry.uid; renderForgeModal(); };
      el.forgeBases.appendChild(div);
    });

    FORGE_DATA.bases.forEach((b, idx) => {
      const mainT = getWeaponMainDmgType(b);
      const att = getWeaponAttunement(b.id, p.pathId);
      const attClass = att.rank === 'native' ? 'q-green' : (att.rank === 'universal' ? 'q-blue' : 'q-white');
      const isNewBase = ['shadow_sword', 'star_orb', 'titan_gauntlet', 'thunder_talisman', 'star_compass', 'alchemy_cauldron', 'soul_lantern'].includes(b.id);
      const selected = G.forgeSel.baseKind === 'normal' && G.forgeSel.baseIdx === idx;
      const div = document.createElement('div');
      div.className = `forge-item ${selected ? 'selected' : ''}`;
      div.innerHTML = `
        <div class="fi-head"><span class="fi-name">${b.name}</span><div><span class="mini-badge ${b.category === 'melee' ? 'cat-melee' : 'cat-ranged'}">${b.category === 'melee' ? '近战' : '远程'}</span><span class="mini-badge ${DMG_TYPES[mainT].badgeClass}">${DMG_TYPES[mainT].name}</span><span class="mini-badge ${attClass}">${att.label}</span>${isNewBase ? '<span class="mini-badge q-gold">新</span>' : ''}</div></div>
        <div class="fi-desc">攻${b.baseDamage} · 攻速${(1 / Math.max(0.1, b.cd * (p.atkSpeedMult || 1))).toFixed(2)}/s · 回灵+${b.mpGain} · 距${b.optRange}/${b.maxRange}</div>
      `;
      div.onclick = () => { G.forgeSel.baseKind = 'normal'; G.forgeSel.baseIdx = idx; renderForgeModal(); };
      el.forgeBases.appendChild(div);
    });

    el.forgeMaterials.innerHTML = '';
    FORGE_DATA.materials.forEach((m, idx) => {
      const div = document.createElement('div');
      div.className = `forge-item ${G.forgeSel.material === idx ? 'selected' : ''}`;
      div.innerHTML = `<div class="fi-name">${m.name}</div><div class="fi-desc">${m.desc}</div>`;
      div.onclick = () => { G.forgeSel.material = idx; renderForgeModal(); };
      el.forgeMaterials.appendChild(div);
    });

    el.forgeRunes.innerHTML = '';
    const toggleRune = (id) => {
      const i = G.forgeSel.runes.indexOf(id);
      if (i >= 0) G.forgeSel.runes.splice(i, 1); else G.forgeSel.runes.push(id);
      renderForgeModal();
    };

    FORGE_DATA.rareRunes.forEach((r) => {
      const uses = p.rareRunesInv[r.id] || 0;
      if (uses <= 0) return;
      const checked = G.forgeSel.runes.includes(r.id);
      const div = document.createElement('div');
      div.className = `forge-item rare-rune-item ${checked ? 'selected' : ''}`;
      div.innerHTML = `<div class="fi-head"><span class="fi-name">${checked ? '☑' : '☐'} ${r.name}</span><span class="mini-badge q-${r.quality}">限次: 剩${uses}次</span></div><div class="fi-desc">${r.desc}</div>`;
      div.onclick = () => toggleRune(r.id);
      el.forgeRunes.appendChild(div);
    });

    FORGE_DATA.baseRunes.forEach((r) => {
      const checked = G.forgeSel.runes.includes(r.id);
      const div = document.createElement('div');
      div.className = `forge-item ${checked ? 'selected' : ''}`;
      div.innerHTML = `<div class="fi-head"><span class="fi-name">${checked ? '☑' : '☐'} ${r.name}</span><span class="mini-badge q-white">常驻</span></div><div class="fi-desc">${r.desc}</div>`;
      div.onclick = () => toggleRune(r.id);
      el.forgeRunes.appendChild(div);
    });

    const { cost, successRate, failRate, selectedRunes, isEmbryo } = calcForgeCostAndRate();
    el.forgeRuneCount.textContent = selectedRunes.length;
    const embObj = isEmbryo ? GROWABLE_EMBRYOS.find((x) => x.id === p.embryosInv.find((e) => e.uid === G.forgeSel.embryoUid)?.embryoId) : null;
    const baseTpl = isEmbryo ? null : FORGE_DATA.bases[G.forgeSel.baseIdx];
    const mat = FORGE_DATA.materials[G.forgeSel.material];
    const preview = makeWeapon({
      tpl: baseTpl, embryo: embObj, material: mat, runes: selectedRunes, relicId: p.weapon.relicId,
      qualityId: isEmbryo ? 'black' : getForgeQualityForRuneCount(selectedRunes.length), realmIdx: p.realmIdx, extraForgeDmg: Meta.getLv('spirit_temper') * 2
    });
    // 重铸会继承当前强化等级（见 doForgeWeapon），预览同步带上。
    preview.refineLevel = p.weapon.refineLevel || 0;
    preview.refineBonusMult = p.weapon.refineBonusMult || 1.0;

    const curDmg = getWeaponEffectiveBaseDamage(p.weapon, p.realmIdx);
    const newDmg = getWeaponEffectiveBaseDamage(preview, p.realmIdx);
    const dDmg = newDmg - curDmg;
    const pvQ = QUALITY_TIERS[preview.qualityId] || QUALITY_TIERS.white;
    const pvAtt = getWeaponAttunement(preview.templateId, p.pathId);
    el.forgePreviewName.textContent = `${preview.name} [${isEmbryo ? '★黑·可成长' : pvQ.name}] · ${pvAtt.label}`;
    const curAtkSpeed = (1 / Math.max(0.1, p.weapon.cd * p.atkSpeedMult)).toFixed(2);
    const pvAtkSpeed = (1 / Math.max(0.1, preview.cd * p.atkSpeedMult)).toFixed(2);
    el.forgeDiffLine.innerHTML = `<span class="${dDmg >= 0 ? 'diff-up' : 'diff-down'}">参考攻: ${curDmg} → ${newDmg} (${dDmg >= 0 ? '+' : ''}${dDmg})</span><span class="diff-eq">回灵: +${preview.mpGain}</span><span class="diff-eq">攻速: ${curAtkSpeed} → ${pvAtkSpeed}/秒</span><span class="diff-eq">三系: ${formatDmgSplitText(preview.dmgSplit)}</span>`;
    const oldQ = QUALITY_TIERS[p.weapon.qualityId] || QUALITY_TIERS.white;
    const qDown = preview.qualityId !== 'black' && p.weapon.qualityId !== 'black' && pvQ.mult < oldQ.mult;
    const pvSB = preview.statBonus || {}, curSB = p.weapon.statBonus || {};
    const sbDelta = (k) => { const d = (pvSB[k] || 0) - (curSB[k] || 0); return `${k === 'phy' ? '体' : (k === 'qi' ? '灵' : '魂')}${d >= 0 ? '+' : ''}${d}`; };
    const pvRes = getWeaponResonance(preview);
    const warnings = [];
    if (qDown) warnings.push(`<span style="color:#fca5a5;font-weight:bold">⚠ 将降品：${oldQ.name} → ${pvQ.name}（建议至少加 1 枚铭文）</span>`);
    if (dDmg < 0) warnings.push(`<span style="color:#fca5a5">⚠ 参考攻击下降 ${dDmg}</span>`);
    el.forgePreviewDesc.innerHTML = `已选 ${selectedRunes.length} 铭文：${preview.runeNames} ｜ 品质规则：${isEmbryo ? '黑胚固定为黑·可成长' : '1 铭文升 1 品（0 白 → ≥7 七彩）'} ｜ 器韵：${pvRes ? `${pvRes.name}（${pvRes.text}）` : '无'}<br>绑定三维变化：${sbDelta('phy')} ${sbDelta('qi')} ${sbDelta('soul')} ｜ 成功会替换当前武器；失败仅损失灵石与稀有铭文次数，<b>不毁武器</b>${warnings.length ? ' ｜ ' + warnings.join(' ') : ''}`;
    el.forgeRiskReadout.textContent = `成功率 ${successRate}%（炸炉率 ${failRate}%）· 耗 ${cost} 灵石`;
    el.forgeRiskReadout.classList.toggle('danger', failRate >= 40);
    el.btnDoForge.textContent = isEmbryo ? `★ 锻造黑色本命武器（${cost} 灵石）` : `⚒ 锻造武器（${cost} 灵石）`;
    el.btnDoForge.disabled = p.stones < cost;
    // v1.5：淬炼上限（每大境 +2，基础 5）与递增费用；器阁按钮文案实时显示
    const refineCap = getRefineCap(p);
    const safeCost = getSafeRefineCost(p), riskCost = getRiskRefineCost(p);
    el.btnSafeUpgrade.textContent = p.weapon.refineLevel >= refineCap ? `⬆ 稳定淬炼（已满 +${refineCap}）` : `⬆ 稳定淬炼强化（${safeCost} 灵石 · 必成 +10%攻）`;
    el.btnRiskRefine.textContent = p.weapon.refineLevel >= refineCap ? `🔥 秘火升品（已满 +${refineCap}）` : `🔥 秘火强行升品（${riskCost} 灵石 · 65%成 +16% / 炸炉−8%）`;
    el.btnSafeUpgrade.disabled = p.weapon.refineLevel >= refineCap || p.stones < safeCost;
    el.btnRiskRefine.disabled = p.weapon.refineLevel >= refineCap || p.stones < riskCost;

    const pendingRelics = p.pendingRelics || [];
    if (pendingRelics.length > 0) {
      const nextRelic = pendingRelics[0];
      const curRelicName = p.weapon.relicName || (FORGE_DATA.relics.find((r) => r.id === p.weapon.relicId)?.name || '古宝');
      el.forgeRelicInd.classList.remove('hidden');
      el.forgeRelicInd.textContent = `待熔炼古宝 ×${pendingRelics.length}`;
      el.btnMeltRelic.classList.remove('hidden');
      if (p.weapon.relicId) {
        el.btnMeltRelic.textContent = G.meltConfirm
          ? `⚠ 再次点击确认：替换【${curRelicName}】→【${nextRelic.name}】`
          : `♻ 替换【${curRelicName}】→【${nextRelic.name}】（待熔炼 ×${pendingRelics.length}）`;
      } else {
        el.btnMeltRelic.textContent = `✨ 熔炼【${nextRelic.name}】进当前武器（待熔炼 ×${pendingRelics.length}）`;
      }
    } else { el.forgeRelicInd.classList.add('hidden'); el.btnMeltRelic.classList.add('hidden'); }
  }

  function doFeedBlackEmbryo() {
    const p = G.player;
    if (!p.weapon.growable || p.embryosInv.length === 0) return;
    const consumed = p.embryosInv.shift();
    const embName = GROWABLE_EMBRYOS.find((e) => e.id === consumed.embryoId)?.name || '黑胚';
    const before = getWeaponEffectiveBaseDamage(p.weapon, p.realmIdx);
    const gainLv = 1 + Meta.getLv('origin_resonance');
    p.weapon.growthLv += gainLv;
    const after = getWeaponEffectiveBaseDamage(p.weapon, p.realmIdx);
    SFX.awaken();
    renderForgeModal(`⬛ <b>混沌本源吞噬成功！</b>将重复黑胚【${embName}】化作强化材料喂给【${p.weapon.name}】，成长等级 <b>+${gainLv}（Lv.${p.weapon.growthLv}）</b>，攻击 <b>${before} → ${after} (+${after - before})</b>！`);
    updateHud();
  }

  function doForgeWeapon() {
    const p = G.player;
    const { cost, successRate, selectedRunes, isEmbryo } = calcForgeCostAndRate();
    if (p.stones < cost) return;
    p.stones -= cost;

    if (Math.random() * 100 >= successRate) {
      SFX.forge(false);
      renderForgeModal(`💥 <span style="color:#fca5a5"><b>多铭文反噬炸炉！</b></span>（成功率 ${successRate}% 未成）消耗了 ${cost} 灵石；<b>稀有铭文未消耗、原武器未受损</b>！`);
      updateHud(); return;
    }
    // v1.5：成功后才扣稀有限次铭文（失败保护），并清理已无次数的选中项
    selectedRunes.forEach((r) => { if (r.rare) p.rareRunesInv[r.id] = Math.max(0, (p.rareRunesInv[r.id] || 0) - 1); });
    G.forgeSel.runes = G.forgeSel.runes.filter((id) => { const r = getRuneById(id); return r && (!r.rare || (p.rareRunesInv[id] || 0) > 0); });

    let embObj = null;
    if (isEmbryo) {
      const idx = p.embryosInv.findIndex((x) => x.uid === G.forgeSel.embryoUid);
      if (idx >= 0) { embObj = GROWABLE_EMBRYOS.find((e) => e.id === p.embryosInv[idx].embryoId); p.embryosInv.splice(idx, 1); }
      G.forgeSel.baseKind = 'normal'; G.forgeSel.embryoUid = null;
    }

    const rolledQ = embObj ? 'black' : getForgeQualityForRuneCount(selectedRunes.length);

    const baseTpl = embObj ? null : FORGE_DATA.bases[G.forgeSel.baseIdx];
    const mat = FORGE_DATA.materials[G.forgeSel.material];
    const oldWeapon = p.weapon;
    applyWeaponResonance(p, oldWeapon, -1);
    const oldBonus = oldWeapon.statBonus || { phy: 0, qi: 0, soul: 0 };
    const newWeapon = makeWeapon({
      tpl: baseTpl, embryo: embObj, material: mat, runes: selectedRunes, relicId: oldWeapon.relicId,
      qualityId: rolledQ, realmIdx: p.realmIdx, extraForgeDmg: Meta.getLv('spirit_temper') * 2
    });
    // 重铸继承强化等级；材料/铭文的三维属性只随“当前武器”生效：替换时扣掉旧武器的、加上新武器的。
    newWeapon.refineLevel = oldWeapon.refineLevel || 0;
    newWeapon.refineBonusMult = oldWeapon.refineBonusMult || 1.0;
    const newBonus = newWeapon.statBonus || { phy: 0, qi: 0, soul: 0 };
    p.phy += (newBonus.phy || 0) - (oldBonus.phy || 0);
    p.qi += (newBonus.qi || 0) - (oldBonus.qi || 0);
    p.soul += (newBonus.soul || 0) - (oldBonus.soul || 0);
    p.weapon = newWeapon;
    applyWeaponResonance(p, newWeapon, +1);
    p.hp = Math.min(p.hp, p.maxHp); p.mp = Math.min(p.mp, p.maxMp);

    SFX.forge(true);
    renderForgeModal(`✅ <b>锻造大成！</b>出炉 <b style="color:${QUALITY_TIERS[rolledQ].color}">【${QUALITY_TIERS[rolledQ].name}】${p.weapon.name}</b>！品质=${embObj ? '黑胚固定黑' : `${selectedRunes.length} 铭文 → ${QUALITY_TIERS[rolledQ].name}`}；属性随武器生效、重铸继承强化！`);
    updateHud();
  }

  function getRefineCap(p) { return 3 + Math.max(1, p.realmIdx || 1) * 2; }
  function getSafeRefineCost(p) { return 18 + Math.max(0, (p.weapon.refineLevel || 0) - 2) * 6; }
  function getRiskRefineCost(p) { return 24 + Math.max(0, (p.weapon.refineLevel || 0) - 2) * 6; }

  function doSafeUpgrade() {
    const p = G.player;
    const cost = getSafeRefineCost(p);
    const cap = getRefineCap(p);
    if (p.weapon.refineLevel >= cap) { renderForgeModal(`⬆ 稳定淬炼已达本境界上限（+${cap}）；突破大境界后上限 +2。`); return; }
    if (p.stones < cost) return;
    const before = getWeaponEffectiveBaseDamage(p.weapon, p.realmIdx);
    const bLv = p.weapon.refineLevel;
    p.stones -= cost; p.weapon.refineLevel += 1;
    p.weapon.refineBonusMult = Number((p.weapon.refineBonusMult + 0.10).toFixed(2));
    const after = getWeaponEffectiveBaseDamage(p.weapon, p.realmIdx);
    SFX.forge(true);
    renderForgeModal(`⬆ <b>稳定淬炼成功！</b>+${bLv} → +${p.weapon.refineLevel}，攻击 <b>${before} → ${after} (+${after - before})</b>！本境界上限 +${cap}。`);
    updateHud();
  }

  function doRiskRefine() {
    const p = G.player;
    const cost = getRiskRefineCost(p);
    const cap = getRefineCap(p);
    if (p.weapon.refineLevel >= cap) { renderForgeModal(`🔥 秘火升品已达本境界上限（+${cap}）；突破大境界后上限 +2。`); return; }
    if (p.stones < cost) return;
    const before = getWeaponEffectiveBaseDamage(p.weapon, p.realmIdx);
    p.stones -= cost;
    if (Math.random() < 0.65) {
      p.weapon.refineLevel += 1; p.weapon.refineBonusMult = Number((p.weapon.refineBonusMult + 0.16).toFixed(2));
      const after = getWeaponEffectiveBaseDamage(p.weapon, p.realmIdx);
      SFX.forge(true);
      renderForgeModal(`🔥 <b>秘火升品成功！</b>+${p.weapon.refineLevel}，攻击 <b>${before} → ${after} (+${after - before})</b>！`);
    } else {
      p.weapon.refineLevel = Math.max(-1, p.weapon.refineLevel - 1);
      p.weapon.refineBonusMult = Math.max(0.84, Number((p.weapon.refineBonusMult - 0.08).toFixed(2)));
      const after = getWeaponEffectiveBaseDamage(p.weapon, p.realmIdx);
      SFX.forge(false);
      renderForgeModal(`💥 <span style="color:#fca5a5"><b>秘火炸炉！</b></span>攻击 <b>${before} → ${after}</b>。`);
    }
    updateHud();
  }

  function doMeltRelic() {
    const p = G.player;
    const pending = p.pendingRelics || [];
    if (pending.length === 0) return;
    // 单槽规则：已有器灵时第一次点击只进入确认态，不替换；再点一次才替换。
    if (p.weapon.relicId && !G.meltConfirm) {
      G.meltConfirm = true;
      renderForgeModal(`♻ 当前武器已有【${p.weapon.relicName || p.weapon.relicId}】。再点一次下方按钮确认替换为【${pending[0].name}】：旧器灵的持续效果会消失，被替换的古宝会消耗掉。`);
      return;
    }
    const rel = pending.shift();
    G.meltConfirm = false;
    p.pendingRelics = pending;
    const oldRelicId = p.weapon.relicId;
    if (oldRelicId === 'soul_mirror') p.soul -= 5;
    if (oldRelicId === 'blood_curse') p.lifeSteal -= 0.05;
    p.weapon.relicId = rel.id; p.weapon.relicName = rel.name;
    if (rel.id === 'soul_mirror') p.soul += 5;
    if (rel.id === 'blood_curse') p.lifeSteal += 0.05;
    p.hp = Math.min(p.hp, p.maxHp); p.mp = Math.min(p.mp, p.maxMp);
    SFX.awaken();
    renderForgeModal(`✨ <b>古宝熔炼成功！</b>【${rel.name}】已融入【${p.weapon.name}】！${pending.length ? `（待熔炼剩余 ×${pending.length}）` : ''}`);
    updateHud();
  }

  // ==================== 透明公式结算 → 进入轮回殿 ====================
  function endGame(victory) {
    state = 'gameover';
    const p = G.player;
    const settle = Meta.settleRun({
      victory,
      mobKills: G.mobKills, eliteKills: G.eliteKills, bossKills: G.bossKills,
      extremeGuardKills: G.extremeGuardKills, totalKills: G.totalKills,
      stones: p.stones, realmIdx: p.realmIdx, layer: p.layer,
      secretClears: G.secretClears,
      unusedExtremeTokens: p.extremeTokens, usedExtremeTokens: p.usedExtremeTokens
    });

    el.modalEnd.classList.remove('hidden');
    el.endTag.textContent = victory ? '★ 普通模式飞升 · 功德圆满 ★' : '一世轮回终结 · 功德结算';
    el.endTitle.textContent = victory ? '成就金丹大道！' : '道消身陨';
    if (victory) {
      el.endDesc.textContent = `本世收益已自动存入【轮回殿】本地存档，快去轮回殿升级天赋再战下一世！`;
    } else {
      const layerName = p.realmIdx === 0 ? '凡人 · 未入道' : `${REALM_NAMES[Math.min(p.realmIdx, 9)]}${p.layer > 0 ? LAYER_CN[Math.min(p.layer, 12)] : ''}`;
      const groupedHits = [];
      for (const h of (p.lastHits || []).slice(-3)) {
        const key = `${h.type || 'phys'}|${h.dmg}`;
        const found = groupedHits.find((x) => x.key === key);
        if (found) found.n += 1; else groupedHits.push({ key, type: h.type, dmg: h.dmg, n: 1 });
      }
      const hits = groupedHits.map((g) => `${DMG_TYPES[g.type]?.name || g.type} ${g.dmg}${g.n > 1 ? `×${g.n}` : ''}`).join('、');
      const lastHit = (p.lastHits || []).slice(-1)[0];
      const tip = !lastHit ? '' : lastHit.type === 'soul'
        ? '魂防吃紧：下一世可用清心丹、镇魂古铃或清心纹补一补'
        : lastHit.type === 'qi'
          ? '灵防吃紧：下一世试试玄光灵盾符或灵防类法宝'
          : '物防或走位吃紧：留好闪避，别被围住';
      el.endDesc.innerHTML = `陨落于 <b>${layerName}</b>${G.threatName ? ` · ${G.threatName}` : ''} · 存活 ${Math.max(1, Math.round(G.time))}s${hits ? ` ｜ 最后受击：${hits}` : ''}${tip ? `<br>建议：${tip}` : ''}<br>本世收益已自动存入【轮回殿】本地存档，快去轮回殿升级天赋再战下一世！`;
    }

    el.endSettlement.innerHTML = `
      <div class="settle-summary">
        <span style="color:#f5c85b">轮回道韵 +${settle.totalDaoYun}</span>
        <span style="color:#38bdf8">天道结晶 +${settle.totalCrystals}</span>
        <span style="color:#fef08a">极道点 +${settle.totalExtremePts}</span>
      </div>
      ${settle.breakdown.map((b) => `<div class="settle-row"><span>${b.label}</span><b>${b.val}</b></div>`).join('')}
    `;
    el.btnContinueEndless.classList.toggle('hidden', !victory);
  }

  // ==================== 主更新循环 ====================
  function update(dt) {
    if (state !== 'playing' || !G) return;
    if (G.bannerTimer > 0) { G.bannerTimer -= dt; if (G.bannerTimer <= 0) el.banner.classList.add('hidden'); }
    if (G.awakenFlash > 0) G.awakenFlash = Math.max(0, G.awakenFlash - dt);

    G.time += dt;
    const p = G.player;

    // 自然回灵（较慢，主要靠普攻与极限闪避！）
    if (p.realmIdx > 0) p.mp = Math.min(p.maxMp, p.mp + p.mpRegenPerSec * dt);

    if (p.attackTimer > 0) p.attackTimer -= dt;
    if (p.swingAnim > 0) p.swingAnim -= dt;
    if (p.dodgeCd > 0) p.dodgeCd -= dt;
    if (p.invulnTimer > 0) p.invulnTimer -= dt;
    if (p.perfectWindowTimer > 0) p.perfectWindowTimer -= dt;
    if (p.hurtFlash > 0) p.hurtFlash -= dt;
    if (p.curseSoulCd > 0) p.curseSoulCd -= dt;
    if (p.guardJadeCd > 0) p.guardJadeCd -= dt;

    // 递减全部 Buff 计时器
    for (const k of Object.keys(p.buffs)) {
      if (p.buffs[k] > 0) p.buffs[k] = Math.max(0, p.buffs[k] - dt);
    }

    // 大招持续领域型效果（青莲剑域 / 不灭血海 / 混沌雷罡体；按大招等级、威力倍率与无瑕层数成长）
    if (p.buffs.sword_domain > 0 || p.buffs.blood_sea > 0 || p.buffs.dual_thunder > 0) {
      G.ultDomainTick = (G.ultDomainTick || 0) - dt;
      if (G.ultDomainTick <= 0) {
        G.ultDomainTick = 0.45;
        const rb = REALM_SCALING[clamp(p.realmIdx, 1, 9)];
        const ultMult = rb * p.ultPowerMult * (1 + (p.ultLevel - 1) * 0.35 + p.perfectLayers * 0.2);
        const col = p.buffs.sword_domain > 0 ? '#4de3b2' : (p.buffs.blood_sea > 0 ? '#ef4444' : '#d58cff');
        const split = p.buffs.sword_domain > 0 ? { soul: 0.60, qi: 0.40 } : (p.buffs.blood_sea > 0 ? { phys: 0.70, qi: 0.30 } : { phys: 0.50, qi: 0.50 });
        G.slashes.push({ type: 'ring', x: p.x, y: p.y, r: 68, color: col, life: 0.16, maxLife: 0.16 });
        G.enemies.filter((e) => dist(p.x, p.y, e.x, e.y) <= 72).slice(0, 5)
          .forEach((e) => applyTypedDamage(e, 18 * ultMult, split, { fromUlt: true }));
      }
    }

    if (G.activeRealm) {
      G.activeRealm.timer -= dt;
      if (G.activeRealm.timer <= 0) { finishSecretRealm(false); return; }
    }

    let mx = 0, my = 0;
    if (keys['KeyW'] || keys['ArrowUp']) my -= 1;
    if (keys['KeyS'] || keys['ArrowDown']) my += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) mx -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) mx += 1;
    if (touchJoy.active) {
      mx += touchJoy.dx;
      my += touchJoy.dy;
    }
    const mLen = Math.hypot(mx, my);
    if (mLen > 1) { mx /= mLen; my /= mLen; }
    else if (mLen > 0 && !touchJoy.active) { mx /= mLen; my /= mLen; }

    const prevX = p.x, prevY = p.y;
    if (p.dodgeTimer > 0) {
      p.dodgeTimer -= dt;
      p.x += p.dodgeDirX * p.moveSpeed * 2.6 * dt;
      p.y += p.dodgeDirY * p.moveSpeed * 2.6 * dt;
      if (Math.random() < 0.6) G.afterimages.push({ x: p.x, y: p.y, sprite: getPlayerSprite(p), flip: p.facing < 0, life: 0.18, maxLife: 0.18, scale: p.buffs.fatian > 0 ? 1.65 : 1.25 });
    } else {
      p.x += mx * p.moveSpeed * dt;
      p.y += my * p.moveSpeed * dt;
    }
    p.x = clamp(p.x, 18, ARENA_W - 18); p.y = clamp(p.y, 18, ARENA_H - 18);

    if (p.divinePowers.includes('void_talisman')) {
      p.voidStepDist += dist(prevX, prevY, p.x, p.y);
      if (p.voidStepDist >= 68) {
        p.voidStepDist = 0;
        G.hazards.push({ kind: 'player_fire', x: p.x, y: p.y, r: 30, maxTargets: 4, timer: 0.55, maxTimer: 0.55, dmg: 22 * REALM_SCALING[clamp(p.realmIdx, 1, 9)] });
      }
    }

    const targetCamX = clamp(p.x - VIEW_W / 2, 0, Math.max(0, ARENA_W - VIEW_W));
    const targetCamY = clamp(p.y - VIEW_H / 2, 0, Math.max(0, ARENA_H - VIEW_H));
    G.camX += (targetCamX - G.camX) * Math.min(1, dt * 10);
    G.camY += (targetCamY - G.camY) * Math.min(1, dt * 10);

    mouse.worldX = mouse.x + G.camX; mouse.worldY = mouse.y + G.camY;
    p.aimAngle = Math.atan2(mouse.worldY - p.y, mouse.worldX - p.x);
    if (!autoAim) p.facing = Math.cos(p.aimAngle) >= 0 ? 1 : -1;

    if ((mouse.down || autoAim) && p.attackTimer <= 0) {
      if (!autoAim || G.enemies.length > 0) performWeaponAttack();
    }

    // 自动法术 & 辅助秘术调度（轮询公平触发 + 高费/辅助防抢蓝预留机制！）
    const cdrMult = 1 - p.cdr;
    const isSpellActionable = (sp) => {
      const def = SPELLS[sp.id];
      if (!def || def.passiveOrbit || sp.timer > 0) return false;
      if (def.kind === 'buff') {
        if ((def.buffId === 'heal' || def.buffId === 'body_heal') && p.hp >= p.maxHp * 0.94) return false;
        if (def.buffDur && (p.buffs[def.buffId] || 0) > 1.2) return false;
        return true;
      }
      const maxR = (def.maxRange || 120) * p.rangeMult;
      return !!findNearestEnemy(p.x, p.y, maxR + 10);
    };

    // 第 1 步：更新被动环绕剑与全部法术冷却计时
    p.spells.forEach((sp) => {
      const def = SPELLS[sp.id];
      if (!def) return;
      if (def.passiveOrbit) {
        p.orbitAngle += dt * (2.9 + sp.level * 0.35);
        const count = Math.min(4, 2 + Math.floor(sp.level / 2));
        const pm = getSpellPowerMult(sp);
        for (let i = 0; i < count; i++) {
          const a = p.orbitAngle + (i * Math.PI * 2) / count;
          const sx = p.x + Math.cos(a) * 34, sy = p.y + Math.sin(a) * 34;
          for (const e of G.enemies) {
            if (dist(sx, sy, e.x, e.y) <= e.radius + 6 && e.flash <= 0) {
              applyTypedDamage(e, (9 + sp.level * 2.5) * pm, { qi: 1.0 }, { kb: 26 });
            }
          }
        }
        return;
      }
      if (sp.timer > 0) sp.timer -= dt;
    });

    // 第 2 步：检查是否有已就绪的高费输出技或辅助秘术正在等蓝（避免低费基础灵弹一到门槛就抢蓝！）
    let reserveManaForPriority = false;
    for (const sp of p.spells) {
      if (!isSpellActionable(sp)) continue;
      const def = SPELLS[sp.id];
      const effCost = p.getSpellMpCost(def.mpCost);
      const isPriority = def.kind === 'buff' || effCost >= 10;
      if (isPriority && p.mp < effCost) {
        reserveManaForPriority = true;
        break;
      }
    }

    // 第 3 步：从上次游标位置开始公平轮询施法（槽位 0 不再垄断灵力）
    if (p.spells.length > 0) {
      const n = p.spells.length;
      const startIdx = p.nextSpellCursor % n;
      for (let step = 0; step < n; step++) {
        const idx = (startIdx + step) % n;
        const sp = p.spells[idx];
        if (!isSpellActionable(sp)) continue;
        const def = SPELLS[sp.id];
        const effCost = p.getSpellMpCost(def.mpCost);
        // 若高费法术/辅助秘术正等蓝，且当前灵力低于 40%，低费技能暂缓释放让位！
        if (reserveManaForPriority && def.kind !== 'buff' && effCost <= 7 && p.mp < p.maxMp * 0.40) continue;
        const castOk = castAutoSpell(sp);
        if (castOk) {
          sp.timer = Math.max(0.32, def.baseCd * cdrMult);
          p.nextSpellCursor = (idx + 1) % n;
        }
      }
    }

    // 领域与高阶神通周期效果（周天星斗魂域 / 万毒丹域 / 极道天罚 / 太初混沌体再生护盾）
    if (p.domainLevel > 0 || p.divinePowers.includes('array_star')) {
      G.domainTick = (G.domainTick || 0) - dt;
      if (G.domainTick <= 0) {
        G.domainTick = 0.62;
        const rb = REALM_SCALING[clamp(p.realmIdx, 1, 9)];
        const isStar = p.divinePowers.includes('array_star');
        const domR = isStar ? 72 : 54;
        const split = isStar ? { soul: 0.55, qi: 0.45 } : { qi: 1.0 };
        const hits = G.enemies.filter((e) => dist(p.x, p.y, e.x, e.y) <= domR).slice(0, 5);
        hits.forEach((e) => applyTypedDamage(e, (10 + p.domainLevel * 4.5) * rb, split, { status: isStar ? 'soul_rot' : null, slow: isStar ? 1.1 : 0.5 }));
        if (isStar && hits.length > 0) p.mp = Math.min(p.maxMp, p.mp + hits.length * 2);
      }
    }
    if (p.divinePowers.includes('alchemy_toxic')) {
      G.alcTick = (G.alcTick || 0) - dt;
      if (G.alcTick <= 0) {
        G.alcTick = 0.7;
        const rb = REALM_SCALING[clamp(p.realmIdx, 1, 9)];
        G.enemies.filter((e) => dist(p.x, p.y, e.x, e.y) <= 64).slice(0, 5)
          .forEach((e) => applyTypedDamage(e, 14 * rb, { qi: 1.0 }, { status: 'burn' }));
      }
    }
    if (p.divinePowers.includes('ext_annihilate')) {
      G.extAnnTick = (G.extAnnTick || 4.0) - dt;
      if (G.extAnnTick <= 0 && G.enemies.length > 0) {
        G.extAnnTick = 4.0;
        const rb = REALM_SCALING[clamp(p.realmIdx, 1, 9)];
        const targets = G.enemies.map((e) => ({ e, d: dist(p.x, p.y, e.x, e.y) })).filter((o) => o.d <= 190).sort((a, b) => a.d - b.d).slice(0, 3);
        targets.forEach(({ e }) => {
          G.slashes.push({ type: 'thunder', x: e.x, y: e.y, life: 0.22, maxLife: 0.22, color: '#fef08a' });
          applyTypedDamage(e, 46 * rb, { phys: 0.34, qi: 0.33, soul: 0.33 }, { forceCrit: true, status: 'shock' });
        });
      }
    }
    if (p.divinePowers.includes('ext_chaos_body')) {
      G.extShTick = (G.extShTick || 2.0) - dt;
      if (G.extShTick <= 0) {
        G.extShTick = 2.0;
        p.shield = Math.min(Math.round(p.maxHp * 0.80), p.shield + Math.round(p.maxHp * 0.06));
      }
    }

    // 持续地面区域更新（阵修持续4秒星斗阵域 / 敌人毒瘴池）
    for (let i = G.persistentZones.length - 1; i >= 0; i--) {
      const z = G.persistentZones[i];
      z.life -= dt; z.tick -= dt;
      if (z.tick <= 0) {
        z.tick = 0.60;
        if (z.kind === 'player_array_zone') {
          const hits = G.enemies.filter((e) => e.hp > 0 && dist(z.x, z.y, e.x, e.y) <= z.r + e.radius).slice(0, 5);
          hits.forEach((e) => applyTypedDamage(e, z.dmg, { soul: 0.55, qi: 0.45 }, { status: 'soul_rot', slow: 1.0 }));
          if (p.advFlags.includes('array_adv') && hits.length > 0) p.mp = Math.min(p.maxMp, p.mp + hits.length * 2);
        } else if (z.kind === 'enemy_poison') {
          if (dist(z.x, z.y, p.x, p.y) <= z.r + p.radius) damagePlayer(z.dmg, 'qi');
        }
      }
      if (z.life <= 0) G.persistentZones.splice(i, 1);
    }

    // 主界刷怪循环（非 Boss 且非极境试炼时正常刷新；物种随境界演化 + 九层/无尽游商定时补货兜底！）
    if (!G.boss && !G.activeRealm) {
      if (p.realmIdx >= 1 && (p.layer >= 9 || G.mode === 'endless')) {
        G.shopTimer -= dt;
        if (G.shopTimer <= 0) restockShop('游商定时补货');
      }
      G.spawnTimer -= dt;
      const calBoost = Meta.hasCalamity('cal_spd') ? 1.15 : 1.0;
      const maxEnemies = p.realmIdx === 0 ? 7 : Math.min(MAX_ENEMIES_CAP, 11 + p.realmIdx * 4 + Math.floor(p.layer * 0.6));

      if (p.realmIdx >= 1) {
        // 1) 妖将入场：课表规定的词缀妖将按队列在约 3 秒后出现。
        if (G.eliteQueue && G.eliteQueue.length > 0) {
          G.eliteTimer -= dt;
          if (G.eliteTimer <= 0 && G.enemies.length < maxEnemies) {
            const affix = G.eliteQueue.shift();
            const ea = Math.random() * Math.PI * 2, er = rand(170, 210);
            spawnEnemy('field_elite', {
              x: clamp(p.x + Math.cos(ea) * er, 30, ARENA_W - 30),
              y: clamp(p.y + Math.sin(ea) * er, 30, ARENA_H - 30)
            }, { affix });
            const adef = ELITE_AFFIXES[affix];
            showBanner(`妖将入场 · ${adef ? adef.name : affix}`, `词缀：${adef ? adef.desc : ''} ｜ 本层词缀妖将已登场，先处理它或拉开距离`, 2.4);
            G.eliteTimer = 8.0;
          }
        }
        // 2) 定时编队：每层主题自带阵型，每 13 秒一次（按层循环）。
        if (G.threat) {
          G.packTimer -= dt;
          if (G.packTimer <= 0 && G.enemies.length < maxEnemies - 1) {
            const pack = G.threat.packs[G.packIndex % G.threat.packs.length];
            G.packIndex += 1;
            G.packTimer = 13.0;
            const baseA = Math.random() * Math.PI * 2;
            pack.members.forEach((m) => {
              if (G.enemies.length >= maxEnemies) return;
              spawnEnemy(m.kind, {
                x: clamp(p.x + Math.cos(baseA + m.ang) * m.r, 30, ARENA_W - 30),
                y: clamp(p.y + Math.sin(baseA + m.ang) * m.r, 30, ARENA_H - 30)
              });
            });
          }
        }
      }

      if (G.spawnTimer <= 0 && G.enemies.length < maxEnemies) {
        const baseInt = p.realmIdx === 0 ? 1.25 : Math.max(0.50, 1.08 - p.realmIdx * 0.06 - p.layer * 0.018);
        G.spawnTimer = baseInt / calBoost;
        const r = Math.random();
        if (p.realmIdx === 0) {
          spawnEnemy(r < 0.76 ? 'wolf' : 'boar');
        } else {
          const abyssCap = p.layer >= 10 ? (p.layer - 8) : 0;
          const abyssAlive = G.enemies.filter((e) => e.kind === 'extreme_abyss_beast').length;
          if (p.layer >= 10 && r < 0.18 && abyssAlive < abyssCap) {
            spawnEnemy('extreme_abyss_beast');
          } else {
            // 按当前层主题权重抽一只（权重是 0–100 的百分比）
            const w = (G.threat && G.threat.weights) || { wolf: 100 };
            let rollW = Math.random() * 100, accW = 0, pickedKind = 'wolf';
            for (const [kind, weight] of Object.entries(w)) {
              accW += weight;
              if (rollW < accW) { pickedKind = kind; break; }
            }
            spawnEnemy(pickedKind);
          }
        }
      }
    } else if (G.trialType === 'thunder') {
      G.trialThunderTimer -= dt;
      if (G.trialThunderTimer <= 0) {
        G.trialThunderTimer = 1.2;
        for (let i = 0; i < 3; i++) {
          G.hazards.push({
            kind: 'enemy_thunder', x: clamp(p.x + rand(-100, 100), 30, ARENA_W - 30),
            y: clamp(p.y + rand(-70, 70), 30, ARENA_H - 30), r: 25, timer: 0.9, maxTimer: 0.9, dmg: G.boss.dmg
          });
        }
      }
    }

    updateEnemies(dt);
    updateProjectiles(dt);
    updateHazards(dt);
    updateOrbs(dt);
    updateEffects(dt);
    updateHud();
  }

  function updateEnemies(dt) {
    const p = G.player;
    for (let i = G.enemies.length - 1; i >= 0; i--) {
      const e = G.enemies[i];
      if (e.hp <= 0) { G.enemies.splice(i, 1); continue; }
      if (e.flash > 0) e.flash -= dt;
      if (e.ftCd > 0) e.ftCd -= dt;
      // 妖将词缀：再生 / 狂暴（半血后提速）
      if (e.affix === 'regen' && e.hp < e.maxHp) e.hp = Math.min(e.maxHp, e.hp + e.maxHp * 0.015 * dt);
      if (e.affix === 'frenzy' && !e._frenzied && e.hp <= e.maxHp * 0.5) { e._frenzied = true; e.speed *= 1.25; }
      if (e.slowTimer > 0) e.slowTimer -= dt;
      if (e.armorBreakTimer > 0) e.armorBreakTimer -= dt;
      if (e.shockTimer > 0) e.shockTimer -= dt;
      if (e.soulRotTimer > 0) e.soulRotTimer -= dt;

      // 灼烧 DOT
      if (e.burnTimer > 0) {
        e.burnTimer -= dt;
        e.burnTick -= dt;
        if (e.burnTick <= 0) {
          e.burnTick = 0.85;
          e.hp -= e.burnDmg;
          addFloatText(e.x, e.y - 8, `${e.burnDmg}`, '#fb923c');
          if (e.hp <= 0) { onEnemyKilled(e); G.enemies.splice(i, 1); continue; }
        }
      }

      const slowMult = e.slowTimer > 0 ? 0.55 : 1.0;
      const enraged = (e.isExtremeGuard || e.isRealmWarden) && e.hp < e.maxHp * 0.45;
      const dx = p.x - e.x, dy = p.y - e.y;
      const d = Math.hypot(dx, dy) || 1;
      const angle = Math.atan2(dy, dx);
      e.facing = dx >= 0 ? 1 : -1;

      if (e.isBoss) {
        e.x += (dx / d) * e.speed * slowMult * dt; e.y += (dy / d) * e.speed * slowMult * dt;
        e.skillTimer -= dt;
        if (e.skillTimer <= 0) {
          e.skillTimer = G.trialType === 'heart_demon' ? 1.95 : 2.15;
          e.patternIdx = (e.patternIdx + 1) % 2;
          const n = e.patternIdx === 0 ? 6 : 10;
          for (let k = 0; k < n; k++) {
            const a = e.patternIdx === 0 ? angle + (k - (n - 1) / 2) * 0.25 : (k * Math.PI * 2) / n + G.time;
            pushEnemyProj({
              x: e.x, y: e.y, vx: Math.cos(a) * 118, vy: Math.sin(a) * 118,
              r: 4, dmg: e.dmg * 0.9, dmgType: 'soul', life: 2.2,
              color: G.trialType === 'heart_demon' ? '#d946ef' : '#38bdf8'
            });
          }
        }
      } else if (e.isExtremeGuard || e.isRealmWarden) {
        const rs = enraged ? 1.2 : 1.0;
        e.x += (dx / d) * e.speed * rs * slowMult * dt; e.y += (dy / d) * e.speed * rs * slowMult * dt;
        e.shootTimer -= dt; e.slamTimer -= dt;
        if (e.shootTimer <= 0 && d < 220) {
          e.shootTimer = enraged ? 1.35 : 1.85;
          const cnt = enraged ? 9 : 7;
          for (let k = 0; k < cnt; k++) {
            const a = (k * Math.PI * 2) / cnt + G.time;
            pushEnemyProj({ x: e.x, y: e.y, vx: Math.cos(a) * 114, vy: Math.sin(a) * 114, r: 4, dmg: e.dmg * 0.82, dmgType: e.dmgType, life: 2.0, color: e.isExtremeGuard ? '#f5c85b' : '#c084fc' });
          }
        }
        if (e.slamTimer <= 0 && d < 165) {
          e.slamTimer = enraged ? 2.5 : 3.5;
          G.hazards.push({ kind: 'enemy_thunder', x: p.x, y: p.y, r: 40, timer: 0.9, maxTimer: 0.9, dmg: e.dmg * 1.25 });
        }
      } else if (e.charger) {
        if (e.chargeState === 'idle') {
          e.x += (dx / d) * e.speed * slowMult * dt; e.y += (dy / d) * e.speed * slowMult * dt;
          e.chargeTimer -= dt;
          if (e.chargeTimer <= 0 && d < 130) { e.chargeState = 'telegraph'; e.chargeAngle = angle; e.chargeStateTimer = 0.58; }
        } else if (e.chargeState === 'telegraph') {
          e.chargeStateTimer -= dt;
          if (e.chargeStateTimer <= 0) { e.chargeState = 'dash'; e.chargeStateTimer = 0.38; }
        } else {
          e.chargeStateTimer -= dt;
          e.x += Math.cos(e.chargeAngle) * 160 * dt; e.y += Math.sin(e.chargeAngle) * 160 * dt;
          if (e.chargeStateTimer <= 0) { e.chargeState = 'idle'; e.chargeTimer = rand(2.2, 3.2); }
        }
      } else if (e.mirrorShooter) {
        if (d > 82) { e.x += (dx / d) * e.speed * slowMult * dt; e.y += (dy / d) * e.speed * slowMult * dt; }
        e.shootTimer -= dt;
        if (e.shootTimer <= 0 && d < 195) {
          e.shootTimer = 2.0;
          for (let k = -1; k <= 1; k++) {
            const a = angle + k * 0.24;
            pushEnemyProj({ x: e.x, y: e.y, vx: Math.cos(a) * 116, vy: Math.sin(a) * 116, r: 4, dmg: e.dmg * 0.85, dmgType: 'soul', life: 2.0, color: '#e879f9' });
          }
        }
      } else if (e.shooter) {
        if (d > 85) { e.x += (dx / d) * e.speed * slowMult * dt; e.y += (dy / d) * e.speed * slowMult * dt; }
        e.shootTimer -= dt;
        if (e.shootTimer <= 0 && d < 185) {
          e.shootTimer = Math.max(1.55, 2.35 - Math.max(0, p.realmIdx - 1) * 0.14);
          // 远程灵壳毒蟾随大境界演化弹幕：炼气单发 → 筑基双发夹角 → 金丹+三连扇形！
          const shots = p.realmIdx >= 3 ? [-0.22, 0, 0.22] : (p.realmIdx >= 2 ? [-0.14, 0.14] : [0]);
          const spdP = 105 + Math.min(28, Math.max(0, p.realmIdx - 1) * 8);
          shots.forEach((off) => {
            const a = angle + off;
            pushEnemyProj({ x: e.x, y: e.y, vx: Math.cos(a) * spdP, vy: Math.sin(a) * spdP, r: 4, dmg: e.dmg * (shots.length > 1 ? 0.82 : 1.0), dmgType: 'qi', life: 2.0, color: '#a855f7' });
          });
        }
      } else if (e.wraithDrift) {
        // 蚀魂妖灵：S型漂浮逼近，考验神魂防御与走位
        const sway = Math.sin(G.time * 4.5 + e.id * 20) * 0.48;
        const moveAng = angle + sway;
        e.x += Math.cos(moveAng) * e.speed * slowMult * dt;
        e.y += Math.sin(moveAng) * e.speed * slowMult * dt;
      } else {
        e.x += (dx / d) * e.speed * slowMult * dt; e.y += (dy / d) * e.speed * slowMult * dt;
      }

      e.x += e.kbX * dt; e.y += e.kbY * dt;
      e.kbX *= Math.pow(0.05, dt); e.kbY *= Math.pow(0.05, dt);
      e.x = clamp(e.x, 16, ARENA_W - 16); e.y = clamp(e.y, 16, ARENA_H - 16);

      if (dist(p.x, p.y, e.x, e.y) <= p.radius + e.radius) {
        damagePlayer(e.dmg, e.dmgType || 'phys');
      }
    }
  }

  function updateProjectiles(dt) {
    const p = G.player;
    for (let i = G.projectiles.length - 1; i >= 0; i--) {
      const pr = G.projectiles[i];
      pr.life -= dt; pr.x += pr.vx * dt; pr.y += pr.vy * dt;
      const travel = dist(pr.startX, pr.startY, pr.x, pr.y);
      if (pr.life <= 0 || travel > pr.maxRange * p.rangeMult) {
        spawnParticles(pr.x, pr.y, pr.color, 2, 18, 1);
        G.projectiles.splice(i, 1); continue;
      }
      if (pr.homing) {
        const t = findNearestEnemy(pr.x, pr.y, 110);
        if (t) {
          const desired = Math.atan2(t.y - pr.y, t.x - pr.x), cur = Math.atan2(pr.vy, pr.vx);
          let diff = desired - cur;
          while (diff > Math.PI) diff -= Math.PI * 2; while (diff < -Math.PI) diff += Math.PI * 2;
          const spd = Math.hypot(pr.vx, pr.vy), na = cur + clamp(diff, -dt * 6.5, dt * 6.5);
          pr.vx = Math.cos(na) * spd; pr.vy = Math.sin(na) * spd; pr.angle = na;
        }
      }

      const distFalloff = calcDistanceFalloff(travel, pr.optRange, pr.maxRange);
      let destroyed = false;
      for (const e of G.enemies) {
        if (e.hp <= 0 || pr.hitSet.has(e.id)) continue;
        if (dist(pr.x, pr.y, e.x, e.y) <= pr.radius + e.radius) {
          pr.hitSet.add(e.id);
          if (pr.mpGainOnHit && pr.hitCount === 0 && p.realmIdx > 0) {
            p.mp = Math.min(p.maxMp, p.mp + pr.mpGainOnHit);
          }
          if (pr.explodeR > 0) {
            G.slashes.push({ type: 'ring', x: pr.x, y: pr.y, r: pr.explodeR, color: pr.color, life: 0.16, maxLife: 0.16 });
            G.enemies.map((oe) => ({ oe, d: dist(pr.x, pr.y, oe.x, oe.y) })).filter((x) => x.d <= pr.explodeR + x.oe.radius)
              .sort((a, b) => a.d - b.d).slice(0, pr.maxTargets || 3)
              .forEach(({ oe, d }) => applyTypedDamage(oe, pr.dmg, pr.dmgSplit, { status: pr.status, canChain: pr.canChain, falloff: distFalloff * calcRadialFalloff(d, pr.explodeR) }));
            destroyed = true; break;
          } else {
            const pierceFall = Math.max(0.45, 1 - pr.hitCount * 0.25);
            pr.hitCount += 1;
            applyTypedDamage(e, pr.dmg, pr.dmgSplit, { status: pr.status, slow: pr.slow, kb: 30, canChain: pr.canChain, fromSwordDan: pr.fromSwordDan, falloff: distFalloff * pierceFall });
            if (pr.pierceLeft <= 0) { destroyed = true; break; }
            pr.pierceLeft -= 1;
          }
        }
      }
      if (destroyed) G.projectiles.splice(i, 1);
    }

    for (let i = G.enemyProjectiles.length - 1; i >= 0; i--) {
      const ep = G.enemyProjectiles[i];
      ep.life -= dt; ep.x += ep.vx * dt; ep.y += ep.vy * dt;
      if (ep.life <= 0) { G.enemyProjectiles.splice(i, 1); continue; }
      if (dist(ep.x, ep.y, p.x, p.y) <= ep.r + p.radius) {
        damagePlayer(ep.dmg, ep.dmgType || 'qi');
        G.enemyProjectiles.splice(i, 1);
      }
    }
  }

  function updateHazards(dt) {
    const p = G.player;
    for (let i = G.hazards.length - 1; i >= 0; i--) {
      const h = G.hazards[i];
      h.timer -= dt;
      if (h.timer <= 0) {
        if (h.kind === 'player_fire' || h.kind === 'player_meteor' || h.kind === 'player_array') {
          SFX.heavySwing();
          const isMet = h.kind === 'player_meteor', isArr = h.kind === 'player_array';
          const ringCol = isArr ? '#818cf8' : (isMet ? '#a67c52' : '#ff4d2e');
          G.slashes.push({ type: 'ring', x: h.x, y: h.y, r: h.r, color: ringCol, life: 0.22, maxLife: 0.22 });
          if (isMet) {
            spawnParticles(h.x, h.y, '#8b5e34', 10, 68, 3);
            spawnParticles(h.x, h.y, '#d4a373', 6, 48, 2);
          } else if (isArr) {
            spawnParticles(h.x, h.y, '#818cf8', 10, 60, 2);
          } else {
            spawnParticles(h.x, h.y, '#ff4d2e', 10, 68, 2);
            spawnParticles(h.x, h.y, '#ff8c38', 6, 48, 2);
          }
          const hits = G.enemies.map((e) => ({ e, d: dist(h.x, h.y, e.x, e.y) })).filter((o) => o.d <= h.r + o.e.radius)
            .sort((a, b) => a.d - b.d).slice(0, h.maxTargets || 4);
          hits.forEach(({ e, d }) => applyTypedDamage(e, h.dmg, isArr ? { soul: 0.55, qi: 0.45 } : { qi: 1.0 }, {
            status: isArr ? 'soul_rot' : (isMet ? 'armor_break' : 'burn'), slow: isArr ? 1.8 : 0, kb: 45, falloff: calcRadialFalloff(d, h.r)
          }));
          if (isArr) {
            // 阵修专属机制：落地后留下持续 4 秒的【星斗镇魂域】！
            G.persistentZones.push({ kind: 'player_array_zone', x: h.x, y: h.y, r: h.r + 4, life: 4.0, maxLife: 4.0, tick: 0.4, dmg: h.dmg * 0.45 });
            if (p.advFlags.includes('array_adv') && hits.length > 0) p.mp = Math.min(p.maxMp, p.mp + hits.length * 2);
          }
        } else if (h.kind === 'enemy_thunder') {
          SFX.thunder();
          G.slashes.push({ type: 'thunder', x: h.x, y: h.y, life: 0.22, maxLife: 0.22, color: '#fde047' });
          if (dist(h.x, h.y, p.x, p.y) <= h.r + p.radius) damagePlayer(h.dmg, 'soul');
        }
        G.hazards.splice(i, 1);
      }
    }
  }

  function updateOrbs(dt) {
    const p = G.player;
    const magnetDist = p.realmIdx === 0 ? 56 : 78 + p.soul * 1.1;
    for (let i = G.orbs.length - 1; i >= 0; i--) {
      const o = G.orbs[i];
      const d = dist(p.x, p.y, o.x, o.y);
      if (d < magnetDist) {
        const pull = 200 * dt;
        o.x += ((p.x - o.x) / (d || 1)) * pull; o.y += ((p.y - o.y) / (d || 1)) * pull;
      }
      if (d <= p.radius + 7) {
        SFX.pickup();
        if (o.kind === 'xp') gainXp(o.val);
        else if (o.kind === 'stone') { p.stones += o.val; addFloatText(p.x, p.y - 10, `+${o.val} 灵石`, '#f5c85b'); }
        else if (o.kind === 'rare_rune') {
          p.rareRunesInv[o.rune.id] = (p.rareRunesInv[o.rune.id] || 0) + 1;
          addFloatText(p.x, p.y - 16, `稀有铭文【${o.rune.name}】`, '#c084fc', true);
        } else if (o.kind === 'embryo') {
          p.embryosInv.push({ uid: `${o.embryo.id}_${Date.now()}`, embryoId: o.embryo.id });
          addFloatText(p.x, p.y - 18, `★黑胚【${o.embryo.name}】!`, '#fef08a', true);
        } else if (o.kind === 'extreme_token') {
          p.extremeTokens += 1;
          addFloatText(p.x, p.y - 16, `极境机缘 +1 (共${p.extremeTokens})`, '#f5c85b', true);
        } else if (o.kind === 'heal_herb') {
          const hAmt = Math.round(p.maxHp * 0.14);
          p.heal(hAmt, false);
          addFloatText(p.x, p.y - 14, `丹谷灵果 +${hAmt}气血`, '#4ade80', true);
        } else if (o.kind === 'relic') {
          p.pendingRelics.push(o.relic);
          addFloatText(p.x, p.y - 16, `遗迹古宝【${o.relic.name}】`, '#d58cff', true);
        }
        G.orbs.splice(i, 1);
      }
    }
  }

  function updateEffects(dt) {
    for (let i = G.slashes.length - 1; i >= 0; i--) { G.slashes[i].life -= dt; if (G.slashes[i].life <= 0) G.slashes.splice(i, 1); }
    for (let i = G.particles.length - 1; i >= 0; i--) {
      const pt = G.particles[i]; pt.life -= dt; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vx *= 0.94; pt.vy *= 0.94;
      if (pt.life <= 0) G.particles.splice(i, 1);
    }
    for (let i = G.afterimages.length - 1; i >= 0; i--) { G.afterimages[i].life -= dt; if (G.afterimages[i].life <= 0) G.afterimages.splice(i, 1); }
    for (let i = G.floatTexts.length - 1; i >= 0; i--) { G.floatTexts[i].life -= dt; G.floatTexts[i].y += G.floatTexts[i].vy * dt; if (G.floatTexts[i].life <= 0) G.floatTexts.splice(i, 1); }
  }

  // ==================== 像素渲染（v1.3：零镜头震动） ====================
  function drawHeldWeapon(p) {
    const w = p.weapon;
    const swingOffset = p.swingAnim > 0 ? Math.sin((p.swingAnim / 0.16) * Math.PI) * 1.15 : 0;
    const angle = p.aimAngle + (w.category === 'melee' ? swingOffset - 0.35 : 0);

    ctx.save();
    ctx.translate(Math.round(p.x), Math.round(p.y));
    ctx.rotate(angle);

    if (w.qualityId === 'rainbow') {
      ctx.fillStyle = `hsl(${(G.time * 180) % 360}, 90%, 65%)`;
      ctx.fillRect(5, -4, 17, 8);
    } else if (w.growable) {
      ctx.fillStyle = 'rgba(245, 200, 91, 0.55)'; ctx.fillRect(5, -4, 17, 8);
      ctx.fillStyle = 'rgba(15, 10, 25, 0.9)'; ctx.fillRect(6, -3, 15, 6);
    } else if (w.refineLevel > 0) {
      ctx.fillStyle = QUALITY_TIERS[w.qualityId].color + '55'; ctx.fillRect(6, -3, 14, 6);
    }

    const col = w.growable ? '#fef08a' : (w.color || '#cbd5e1');
    if (w.visual === 'blade' || w.visual === 'heavy_blade') {
      const thick = w.visual === 'heavy_blade' ? 4 : 2;
      ctx.fillStyle = '#5c4033'; ctx.fillRect(5, -1, 4, 2);
      ctx.fillStyle = col; ctx.fillRect(9, -thick / 2, 11, thick);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(10, -thick / 2, 9, 1);
    } else if (w.visual === 'sword') {
      ctx.fillStyle = '#f5c85b'; ctx.fillRect(7, -3, 2, 6);
      ctx.fillStyle = col; ctx.fillRect(9, -1, 13, 2);
    } else if (w.visual === 'dagger') {
      ctx.fillStyle = '#4c1d95'; ctx.fillRect(6, -1, 3, 2);
      ctx.fillStyle = col; ctx.fillRect(9, -1.5, 9, 3);
    } else if (w.visual === 'spear') {
      ctx.fillStyle = '#78350f'; ctx.fillRect(3, -1, 14, 2);
      ctx.fillStyle = col; ctx.fillRect(17, -2, 6, 4);
    } else if (w.visual === 'bow') {
      ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(7, 0, 7, -1.1, 1.1); ctx.stroke();
      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(10, -6); ctx.lineTo(10, 6); ctx.stroke();
    } else if (w.visual === 'brush') {
      ctx.fillStyle = '#7c2d12'; ctx.fillRect(5, -1, 9, 2);
      ctx.fillStyle = col; ctx.fillRect(14, -2, 4, 4);
    } else if (w.visual === 'banner') {
      ctx.fillStyle = '#3b0764'; ctx.fillRect(6, -1, 12, 2);
      ctx.fillStyle = col; ctx.fillRect(13, 1, 5, 6);
    }
    ctx.restore();
  }

  function render() {
    ctx.fillStyle = '#111622';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    if (!G) return;

    const p = G.player;
    // 零镜头震动：永远只按相机位置绘制
    ctx.save();
    ctx.translate(Math.round(-G.camX), Math.round(-G.camY));

    // 底层渲染优化：离屏缓存静态场地背景+网格+石柱，每帧仅 1 次局部 drawImage！
    let themeKey = 'normal', bg = '#161d29', grid = '#1f293b';
    if (G.activeRealm) { themeKey = G.activeRealm.id; bg = G.activeRealm.cfg.bgColor; grid = G.activeRealm.cfg.gridColor; }
    else if (G.trialType === 'heart_demon') { themeKey = 'demon'; bg = '#1a0f24'; grid = '#2c173d'; }
    else if (G.trialType === 'thunder') { themeKey = 'thunder'; bg = '#0f1b2e'; grid = '#1b304d'; }
    const borderCol = G.activeRealm ? G.activeRealm.cfg.portalColor : (p.realmIdx === 0 ? '#475569' : Meta.getClassById(p.pathId).color);
    const bgImg = getBgCanvas(themeKey, bg, grid, borderCol);
    const vx = clamp(Math.floor(G.camX - 10), 0, Math.max(0, ARENA_W - VIEW_W));
    const vy = clamp(Math.floor(G.camY - 10), 0, Math.max(0, ARENA_H - VIEW_H));
    const vw = Math.min(VIEW_W + 20, ARENA_W - vx);
    const vh = Math.min(VIEW_H + 20, ARENA_H - vy);
    ctx.drawImage(bgImg, vx, vy, vw, vh, vx, vy, vw, vh);

    ctx.save();
    ctx.strokeStyle = p.weapon.category === 'melee' ? 'rgba(255, 209, 138, 0.16)' : 'rgba(89, 200, 255, 0.16)';
    ctx.setLineDash([3, 4]); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.weapon.optRange * p.rangeMult, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    if (p.domainLevel > 0 || p.divinePowers.includes('array_star')) {
      const isStar = p.divinePowers.includes('array_star');
      ctx.strokeStyle = isStar ? 'rgba(129, 140, 248, 0.45)' : 'rgba(245, 200, 91, 0.35)';
      ctx.beginPath(); ctx.arc(p.x, p.y, isStar ? 72 : 54, 0, Math.PI * 2); ctx.stroke();
    }
    if (p.divinePowers.includes('alchemy_toxic')) {
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.35)';
      ctx.beginPath(); ctx.arc(p.x, p.y, 64, 0, Math.PI * 2); ctx.stroke();
    }

    // 渲染持续地面阵域与丹谷毒瘴池
    for (const z of G.persistentZones) {
      ctx.save();
      const a = clamp(z.life / z.maxLife, 0.25, 1);
      ctx.globalAlpha = a;
      if (z.kind === 'player_array_zone') {
        ctx.fillStyle = 'rgba(129, 140, 248, 0.16)';
        ctx.strokeStyle = '#818cf8';
        ctx.beginPath(); ctx.arc(z.x, z.y, z.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else {
        ctx.fillStyle = 'rgba(34, 197, 94, 0.22)';
        ctx.strokeStyle = '#4ade80';
        ctx.beginPath(); ctx.arc(z.x, z.y, z.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    for (const h of G.hazards) {
      const prog = 1 - h.timer / h.maxTimer;
      ctx.save();
      if (h.kind === 'enemy_thunder') {
        ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
        ctx.strokeStyle = '#fde047';
      } else if (h.kind === 'player_meteor') {
        // 土系陨石/落岩：岩石棕褐色（与火系赤红彻底区分！）
        ctx.fillStyle = 'rgba(139, 94, 52, 0.30)';
        ctx.strokeStyle = '#c28e5c';
      } else if (h.kind === 'player_array') {
        // 阵法杀阵：星阵靛紫色
        ctx.fillStyle = 'rgba(129, 140, 248, 0.22)';
        ctx.strokeStyle = '#818cf8';
      } else {
        // 火系爆燃：烈焰赤红色
        ctx.fillStyle = 'rgba(255, 77, 46, 0.22)';
        ctx.strokeStyle = '#ff4d2e';
      }
      ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(h.x, h.y, h.r * prog, 0, Math.PI * 2); ctx.stroke();
      if (h.kind === 'player_meteor') {
        // 绘制土系岩石坠落阴影与碎石块
        ctx.fillStyle = '#785535';
        const rockSz = 4 + Math.round(prog * 6);
        ctx.fillRect(Math.round(h.x - rockSz / 2), Math.round(h.y - rockSz / 2 - (1 - prog) * 32), rockSz, rockSz);
        ctx.fillStyle = '#d4a373';
        ctx.fillRect(Math.round(h.x - rockSz / 2), Math.round(h.y - rockSz / 2 - (1 - prog) * 32), rockSz, 2);
      }
      ctx.restore();
    }

    for (const o of G.orbs) {
      if (o.kind === 'xp') { ctx.fillStyle = '#4de3b2'; ctx.fillRect(Math.round(o.x - 2), Math.round(o.y - 2), 4, 4); }
      else if (o.kind === 'stone') { ctx.fillStyle = '#f5c85b'; ctx.fillRect(Math.round(o.x - 2), Math.round(o.y - 2), 4, 5); }
      else if (o.kind === 'rare_rune') { ctx.fillStyle = '#a855f7'; ctx.fillRect(Math.round(o.x - 3), Math.round(o.y - 4), 6, 8); ctx.fillStyle = '#fde047'; ctx.fillRect(Math.round(o.x - 1), Math.round(o.y - 2), 2, 4); }
      else if (o.kind === 'embryo') { ctx.fillStyle = '#f5c85b'; ctx.fillRect(Math.round(o.x - 5), Math.round(o.y - 5), 10, 10); ctx.fillStyle = '#090a10'; ctx.fillRect(Math.round(o.x - 3), Math.round(o.y - 3), 6, 6); }
      else if (o.kind === 'extreme_token') { ctx.fillStyle = '#fde047'; ctx.fillRect(Math.round(o.x - 4), Math.round(o.y - 4), 8, 8); ctx.fillStyle = '#fff'; ctx.fillRect(Math.round(o.x - 2), Math.round(o.y - 2), 4, 4); }
      else if (o.kind === 'heal_herb') { ctx.fillStyle = '#22c55e'; ctx.fillRect(Math.round(o.x - 3), Math.round(o.y - 3), 6, 6); ctx.fillStyle = '#bbf7d0'; ctx.fillRect(Math.round(o.x - 1), Math.round(o.y - 1), 2, 2); }
      else if (o.kind === 'relic') { ctx.fillStyle = '#d58cff'; ctx.fillRect(Math.round(o.x - 4), Math.round(o.y - 3), 8, 6); }
    }

    for (const ai of G.afterimages) Sprites.draw(ctx, ai.sprite, ai.x, ai.y, ai.scale, ai.flip, false, (ai.life / ai.maxLife) * 0.45);

    for (const e of G.enemies) {
      if (e.chargeState === 'telegraph') {
        ctx.save(); ctx.strokeStyle = 'rgba(239, 68, 68, 0.85)'; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.lineTo(e.x + Math.cos(e.chargeAngle) * 85, e.y + Math.sin(e.chargeAngle) * 85); ctx.stroke(); ctx.restore();
      }
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(Math.round(e.x - e.radius * 0.8), Math.round(e.y + e.radius * 0.6), Math.round(e.radius * 1.6), 3);

      // 妖将词缀光环（颜色区分：迅捷青 / 玄盾金 / 狂暴赤 / 再生绿）
      if (e.affix && ELITE_AFFIXES[e.affix]) {
        ctx.save();
        ctx.strokeStyle = ELITE_AFFIXES[e.affix].color;
        ctx.globalAlpha = 0.72;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(e.x, e.y, e.radius + 5, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      Sprites.draw(ctx, e.sprite, e.x, e.y, e.scaleDraw || 1.2, e.facing < 0, false, e.flash > 0 ? 0.7 : 1);

      // 异常状态头顶像素标记点
      let sxDot = e.x - 6;
      if (e.burnTimer > 0) { ctx.fillStyle = '#fb923c'; ctx.fillRect(sxDot, e.y - e.radius - 11, 3, 3); sxDot += 4; }
      if (e.shockTimer > 0) { ctx.fillStyle = '#59c8ff'; ctx.fillRect(sxDot, e.y - e.radius - 11, 3, 3); sxDot += 4; }
      if (e.armorBreakTimer > 0) { ctx.fillStyle = '#ffd18a'; ctx.fillRect(sxDot, e.y - e.radius - 11, 3, 3); sxDot += 4; }
      if (e.soulRotTimer > 0) { ctx.fillStyle = '#d58cff'; ctx.fillRect(sxDot, e.y - e.radius - 11, 3, 3); }

      if (!e.isBoss && e.hp < e.maxHp) {
        const bw = e.isElite ? 30 : 16;
        ctx.fillStyle = '#1f2937'; ctx.fillRect(Math.round(e.x - bw / 2), Math.round(e.y - e.radius - 7), bw, 2.5);
        ctx.fillStyle = e.isExtremeGuard ? '#f5c85b' : (e.isRealmWarden ? '#c084fc' : '#ef4444');
        ctx.fillRect(Math.round(e.x - bw / 2), Math.round(e.y - e.radius - 7), Math.round(bw * (e.hp / e.maxHp)), 2.5);
      }
    }

    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.fillRect(Math.round(p.x - 6), Math.round(p.y + 7), 12, 3);
    const pSprite = getPlayerSprite(p);
    Sprites.draw(ctx, pSprite, p.x, p.y, p.buffs.fatian > 0 ? 1.65 : 1.25, p.facing < 0, false, p.hurtFlash > 0 ? 0.6 : 1);
    drawHeldWeapon(p);

    if (p.shield > 0) {
      ctx.strokeStyle = 'rgba(255, 214, 112, 0.78)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(p.x, p.y, 13, 0, Math.PI * 2); ctx.stroke();
    }

    const orbitSpell = p.spells.find((s) => s.id === 'ex_sword_orbit');
    if (orbitSpell) {
      const count = Math.min(4, 2 + Math.floor(orbitSpell.level / 2));
      for (let i = 0; i < count; i++) {
        const a = p.orbitAngle + (i * Math.PI * 2) / count;
        ctx.save(); ctx.translate(p.x + Math.cos(a) * 34, p.y + Math.sin(a) * 34); ctx.rotate(a + Math.PI / 2);
        ctx.fillStyle = '#67f2d2'; ctx.fillRect(-5, -1, 10, 2); ctx.restore();
      }
    }

    for (const sl of G.slashes) {
      const alpha = clamp(sl.life / sl.maxLife, 0, 1);
      ctx.save(); ctx.globalAlpha = alpha;
      if (sl.type === 'arc') { ctx.strokeStyle = sl.color; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(sl.x, sl.y, sl.range * 0.78, sl.angle - sl.arc / 2, sl.angle + sl.arc / 2); ctx.stroke(); }
      else if (sl.type === 'ring') { ctx.strokeStyle = sl.color; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(sl.x, sl.y, sl.r * (0.45 + 0.55 * (1 - alpha)), 0, Math.PI * 2); ctx.stroke(); }
      else if (sl.type === 'thunder') { ctx.globalAlpha = alpha * 0.6; ctx.fillStyle = sl.color; ctx.fillRect(Math.round(sl.x - 2), Math.round(sl.y - 60), 4, 62); }
      else if (sl.type === 'lightning_line') { ctx.strokeStyle = sl.color; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sl.x1, sl.y1); ctx.lineTo(sl.x2, sl.y2); ctx.stroke(); }
      ctx.restore();
    }

    for (const pr of G.projectiles) {
      ctx.save(); ctx.translate(pr.x, pr.y); ctx.rotate(pr.angle || 0);
      ctx.fillStyle = pr.color;
      if (pr.shape === 'sword' || pr.shape === 'arrow') { ctx.fillRect(-6, -1, 12, 2); ctx.fillStyle = '#fff'; ctx.fillRect(-2, -1, 6, 1); }
      else if (pr.shape === 'talisman') { ctx.fillRect(-4, -3, 8, 6); ctx.fillStyle = '#fde047'; ctx.fillRect(-2, -1, 4, 2); }
      else { ctx.beginPath(); ctx.arc(0, 0, 3.5, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    for (const ep of G.enemyProjectiles) {
      ctx.fillStyle = ep.color; ctx.beginPath(); ctx.arc(ep.x, ep.y, ep.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(Math.round(ep.x - 1), Math.round(ep.y - 1), 2, 2);
    }
    for (const pt of G.particles) {
      ctx.save(); ctx.globalAlpha = clamp(pt.life / pt.maxLife, 0, 1);
      ctx.fillStyle = pt.color; ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size); ctx.restore();
    }
    ctx.textAlign = 'center';
    for (const ft of G.floatTexts) {
      ctx.save(); ctx.globalAlpha = clamp(ft.life / ft.maxLife, 0, 1);
      ctx.font = ft.big ? 'bold 10px monospace' : '8px monospace';
      ctx.fillStyle = '#000'; ctx.fillText(ft.text, Math.round(ft.x + 1), Math.round(ft.y + 1));
      ctx.fillStyle = ft.color; ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y)); ctx.restore();
    }
    ctx.restore();

    if (G.awakenFlash > 0) {
      ctx.fillStyle = `rgba(255, 248, 220, ${G.awakenFlash * 0.12})`;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    }
  }

  // ==================== HUD 刷新 ====================
  function updateHud() {
    if (!G) return;
    const p = G.player;
    const pathCfg = Meta.getClassById(p.pathId);

    el.pathTag.textContent = pathCfg.name;
    el.pathTag.className = `tag ${pathCfg.tagClass}`;
    el.realmText.textContent = p.realmIdx === 0 ? '凡胎未入道（升级即入仙途）' : `${REALM_NAMES[Math.min(p.realmIdx, 9)]}${LAYER_CN[p.layer]}`;
    if (el.hudThreat) el.hudThreat.textContent = p.realmIdx === 0 ? '妖潮：未入道' : `妖潮 ${p.layer} 层 · ${G.threatName || '—'}`;
    el.daoGrade.textContent = p.daoGrade; el.daoGrade.classList.toggle('hidden', !p.daoGrade);

    el.barHp.style.width = `${clamp((p.hp / p.maxHp) * 100, 0, 100)}%`;
    el.valHp.textContent = p.shield > 0 ? `${Math.ceil(p.hp)}+${p.shield}/${p.maxHp}` : `${Math.ceil(p.hp)}/${p.maxHp}`;

    if (p.realmIdx === 0) {
      el.barMp.style.width = '0%'; el.valMp.textContent = '未觉醒'; el.valMp.classList.add('locked');
      el.labelXp.textContent = '积气'; el.statQi.textContent = '锁'; el.statSoul.textContent = '锁';
      el.pillQi.classList.add('locked'); el.pillSoul.classList.add('locked');
    } else {
      el.barMp.style.width = `${clamp((p.mp / Math.max(1, p.maxMp)) * 100, 0, 100)}%`;
      el.valMp.textContent = `${Math.floor(p.mp)}/${p.maxMp}`; el.valMp.classList.remove('locked');
      el.labelXp.textContent = p.layer >= 9 ? '极境' : '修为';
      el.statQi.textContent = p.qi; el.statSoul.textContent = p.soul;
      el.pillQi.classList.remove('locked'); el.pillSoul.classList.remove('locked');
    }
    el.statPhy.textContent = p.phy;

    // 显性三系防御
    el.hudPdef.textContent = p.pdef;
    el.hudPdr.textContent = `${Math.round(p.physDR * 100)}%`;
    el.hudQdef.textContent = p.qdef;
    el.hudSdef.textContent = p.sdef;

    // 激活中的辅助增益 Buff 与灰色诅咒标签
    const buffNames = {
      body_armor: '灵罡护体', body_sprint: '神行步', speed: '疾风行', soul_def: '清心诀',
      sword_step: '御风剑步', sword_focus: '剑心凝神', mage_swift: '轻身符', qi_shield: '玄光盾',
      dual_surge: '灵血狂涌', mana_elixir: '零耗灵', calm_elixir: '清心丹', alchemy_burst: '丹气爆发',
      fatian: '法天象地', mage_turret: '聚灵炮台', sword_domain: '青莲剑域', blood_sea: '不灭血海', dual_thunder: '雷罡体', dual_clone: '阴阳双相', free_eye: '破道真眼'
    };
    const activeBuffs = Object.entries(p.buffs).filter(([, v]) => v > 0)
      .map(([k, v]) => `<span class="buff-pill">${buffNames[k] || k} ${v.toFixed(1)}s</span>`);
    if (p.dualEmpowered) activeBuffs.push(`<span class="buff-pill" style="border-color:#d58cff">${p.advFlags.includes('dual_adv') ? '法催体+50%' : '法催体+30%'}</span>`);
    if (p.trialCurse) activeBuffs.push(`<span class="buff-pill curse">灰诅咒：${EXTREME_CLASS_CURSES[p.trialCurse]?.name}（出境即解）</span>`);
    el.hudBuffs.innerHTML = activeBuffs.join('');

    el.barXp.style.width = `${clamp((p.xp / Math.max(1, p.xpNeeded)) * 100, 0, 100)}%`;
    el.valXp.textContent = (p.realmIdx > 0 && p.layer >= 12)
      ? '十二层圆满'
      : (p.realmIdx > 0 && p.layer >= 9 && p.xp >= p.xpNeeded ? '修为已满' : `${Math.floor(p.xp)}/${p.xpNeeded}`);
    el.stones.textContent = p.stones;
    el.kills.textContent = G.totalKills;
    el.time.textContent = `${String(Math.floor(G.time / 60)).padStart(2, '0')}:${String(Math.floor(G.time % 60)).padStart(2, '0')}`;

    el.extremeWrap.classList.toggle('hidden', p.extremeTokens <= 0);
    el.tokens.textContent = p.extremeTokens;
    el.embryoBadge.classList.toggle('hidden', p.embryosInv.length <= 0);
    el.embryosNum.textContent = p.embryosInv.length;

    if (p.realmIdx > 0 && !G.boss && !G.activeRealm) {
      el.btnShop.classList.remove('hidden');
      if (G.shopHasNew) {
        const affordAny = (G.shopItems || []).some((it) => !it.sold && it.price <= p.stones && (it.kind !== 'elixir' || p.elixirs.length < 3));
        el.btnShop.textContent = affordAny ? '🏮 [F] 云游仙坊（已上新 · 可逛！）' : '🏮 [F] 云游仙坊（已上新 · 灵石不足）';
      } else if (p.layer >= 9 || G.mode === 'endless') {
        el.btnShop.textContent = `🏮 [F] 云游仙坊（游商补货 ${Math.ceil(G.shopTimer)}s）`;
      } else {
        const nextMile = SHOP_MILESTONE_LAYERS.find((m) => m > p.layer) || 9;
        el.btnShop.textContent = `🏮 [F] 云游仙坊（下次上新：${LAYER_CN[nextMile]}）`;
      }
    } else el.btnShop.classList.add('hidden');

    if (G.activeRealm) {
      el.realmHud.classList.remove('hidden');
      el.realmHudName.textContent = G.activeRealm.cfg.name;
      el.realmHudTimer.textContent = `剩余 ${Math.ceil(G.activeRealm.timer)}s`;
      el.realmHudObj.textContent = `目标击杀：${G.activeRealm.kills} / ${G.activeRealm.targetKills}`;
      el.realmBarFill.style.width = `${clamp((G.activeRealm.kills / G.activeRealm.targetKills) * 100, 0, 100)}%`;
    } else el.realmHud.classList.add('hidden');

    if (p.realmIdx > 0 && p.layer >= 9 && !G.boss && !G.activeRealm) {
      el.btnBreakthrough.textContent = `⚡ [B] 渡劫突破${REALM_NAMES[Math.min(p.realmIdx + 1, 9)]}（${p.layer}层）`;
      el.btnBreakthrough.classList.remove('hidden');
      // 九层至十一层：每大境界限入1次【登天极境台(13守卫)】+ 机缘(1/3/7)且拉满本层修为方可破极！
      if (p.layer < 12) {
        const nextL = p.layer + 1;
        const needTok = EXTREME_LAYER_COSTS[nextL] || 9;
        const tokReady = p.extremeTokens >= needTok;
        const xpReady = p.xp >= p.xpNeeded;
        el.btnClimbExtreme.classList.remove('hidden');
        el.btnClimbExtreme.disabled = !!p.extremeTrialUsedThisRealm;
        el.btnClimbExtreme.textContent = p.extremeTrialUsedThisRealm
          ? '⛰ 极境试炼（本境已用 · 破大境重置）'
          : '⛰ [G] 登天极境试炼（13守卫 · 本境限1次）';
        el.btnAscendExtreme.classList.remove('hidden');
        if (tokReady && xpReady) {
          el.btnAscendExtreme.textContent = `★ [X] 破限至${LAYER_CN[nextL]}（机缘 ${p.extremeTokens}/${needTok} · 修为已满）`;
        } else if (tokReady) {
          el.btnAscendExtreme.textContent = `★ [X] 破限至${LAYER_CN[nextL]}（机缘已够 · 需满修为 ${Math.floor(p.xp)}/${p.xpNeeded}）`;
        } else {
          el.btnAscendExtreme.textContent = `★ [X] 破限至${LAYER_CN[nextL]}（机缘 ${p.extremeTokens}/${needTok} · 需满修为）`;
        }
        el.btnAscendExtreme.disabled = !(tokReady && xpReady);
      } else {
        el.btnClimbExtreme.classList.add('hidden');
        el.btnAscendExtreme.classList.add('hidden');
      }
    } else {
      el.btnBreakthrough.classList.add('hidden');
      el.btnClimbExtreme.classList.add('hidden');
      el.btnAscendExtreme.classList.add('hidden');
    }

    if (p.realmIdx > 0 && !G.boss) {
      el.btnForge.classList.remove('hidden');
      el.btnForge.textContent = p.embryosInv.length > 0 ? '★ [E] 器阁（可锻造/吞噬黑胚！）' : '⚒ [E] 灵墟器阁（多铭文锻造 / 强化）';
    } else el.btnForge.classList.add('hidden');

    if (G.boss && G.bosses.length > 0) {
      const alive = G.bosses.filter((b) => b.hp > 0);
      const curHp = alive.reduce((s, b) => s + Math.max(0, b.hp), 0);
      el.bossFill.style.width = `${clamp((curHp / Math.max(1, G.bossTotalMaxHp)) * 100, 0, 100)}%`;
      if (G.bosses.length > 1) {
        el.bossName.textContent = `${G.bosses[0].name} + 护法（剩 ${alive.length}/${G.bosses.length} Boss）`;
      }
    }

    // 底部武器 / 丹药 / 大招 / 自动法术
    const w = p.weapon;
    const q = QUALITY_TIERS[w.qualityId] || QUALITY_TIERS.white;
    const mainT = getWeaponMainDmgType(w);
    const tierStr = w.refineLevel > 0 ? ` +${w.refineLevel}` : (w.refineLevel < 0 ? ` ${w.refineLevel}` : '');
    el.slotWeapon.className = `slot weapon-slot clickable card-q-${w.qualityId}`;
    el.weaponQ.textContent = q.short; el.weaponQ.className = `mini-badge q-${w.qualityId}`;
    el.weaponCat.textContent = w.category === 'melee' ? '近战' : '远程';
    el.weaponCat.className = `mini-badge ${w.category === 'melee' ? 'cat-melee' : 'cat-ranged'}`;
    el.weaponDmgType.textContent = DMG_TYPES[mainT].name;
    el.weaponDmgType.className = `mini-badge ${DMG_TYPES[mainT].badgeClass}`;
    el.weaponName.textContent = w.name + tierStr;
    el.weaponStats.textContent = `攻${getWeaponEffectiveBaseDamage(w, p.realmIdx)} · 回灵+${w.mpGain * (p.pathId === 'dual_body_qi' && w.category === 'melee' ? 2 : 1)}`;

    // 快捷丹药槽（v1.5：R 服当前选中，V 切换）
    if (p.elixirs.length > 0) {
      if (!Number.isInteger(p.elixirCursor) || p.elixirCursor < 0 || p.elixirCursor >= p.elixirs.length) p.elixirCursor = 0;
      const nextEl = ELIXIRS[p.elixirs[p.elixirCursor]];
      el.elixirName.textContent = nextEl.name;
      el.elixirName.style.color = nextEl.color;
      el.elixirCount.textContent = `${p.elixirCursor + 1}/${p.elixirs.length}`;
    } else {
      el.elixirName.textContent = '无丹药';
      el.elixirName.style.color = '#64748b';
      el.elixirCount.textContent = '0/3';
    }
    // v1.5：低血边缘警示（不震屏，只做缓慢呼吸的红边）
    if (el.lowHpVignette) el.lowHpVignette.classList.toggle('hidden', !(p.hp > 0 && p.maxHp > 0 && p.hp / p.maxHp < 0.30));

    el.cdDodge.style.width = p.dodgeCd > 0 ? `${clamp((p.dodgeCd / 1.15) * 100, 0, 100)}%` : '0%';
    if (p.realmIdx === 0 || !p.ultId) {
      el.slotUlt.classList.add('locked'); el.slotUlt.classList.remove('ready');
      el.ultName.textContent = '未觉醒'; el.cdUlt.style.width = '0%';
    } else {
      el.slotUlt.classList.remove('locked');
      el.ultName.textContent = `${ULT_BRANCHES[p.ultId].name} Lv.${p.ultLevel}`;
      el.cdUlt.style.width = `${clamp((p.ultCharge / p.ultMax) * 100, 0, 100)}%`;
      el.slotUlt.classList.toggle('ready', p.ultCharge >= p.ultMax);
    }

    // 同步移动端触屏按钮状态
    if (el.tbtnDodge) {
      const cooling = p.dodgeCd > 0;
      el.tbtnDodge.classList.toggle('cooling', cooling);
      el.tbtnDodgeSub.textContent = cooling ? `${p.dodgeCd.toFixed(1)}s` : '就绪';
    }
    if (el.tbtnUlt) {
      if (p.realmIdx === 0 || !p.ultId) {
        el.tbtnUlt.classList.add('locked');
        el.tbtnUlt.classList.remove('ready');
        el.tbtnUltSub.textContent = '未觉醒';
      } else {
        const ready = p.ultCharge >= p.ultMax;
        el.tbtnUlt.classList.remove('locked');
        el.tbtnUlt.classList.toggle('ready', ready);
        el.tbtnUltSub.textContent = ready ? '可释放' : `${Math.floor((p.ultCharge / p.ultMax) * 100)}%`;
      }
    }
    if (el.tbtnElixir) {
      const hasElixir = p.elixirs.length > 0;
      el.tbtnElixir.classList.toggle('empty', !hasElixir);
      if (hasElixir) {
        const curEl = ELIXIRS[p.elixirs[p.elixirCursor]];
        el.tbtnElixirSub.textContent = `${curEl.name.slice(0, 2)} ${p.elixirCursor + 1}/${p.elixirs.length}`;
      } else {
        el.tbtnElixirSub.textContent = '空';
      }
    }
    if (el.tbtnCycleElixir) {
      el.tbtnCycleElixir.classList.toggle('empty', p.elixirs.length < 2);
    }

    if (p.spells.length === 0) {
      el.autoSpells.innerHTML = '<div class="empty-spell-hint">升级引气入体后解锁法术与辅助秘术</div>';
    } else {
      const cdrMult = 1 - p.cdr;
      el.autoSpells.innerHTML = p.spells.map((sp) => {
        const def = SPELLS[sp.id];
        const sq = QUALITY_TIERS[sp.qualityId] || QUALITY_TIERS.white;
        const maxCd = Math.max(0.32, def.baseCd * cdrMult);
        const pct = def.passiveOrbit ? 100 : clamp((1 - sp.timer / maxCd) * 100, 0, 100);
        const cost = p.getSpellMpCost(def.mpCost);
        const noMana = cost > 0 && p.mp < cost;
        return `<div class="spell-chip card-q-${sp.qualityId} ${noMana ? 'no-mana' : ''}"><span style="color:${sq.color}">${getSpellDisplayName(sp)}</span><span class="lvl">Lv.${sp.level}</span><span class="stype">${noMana ? `缺灵(耗${cost})` : (def.kind === 'buff' ? `辅助·耗${cost}` : `耗${cost}·${DMG_TYPES[def.dmgType].name}`)}</span><div class="mini-bar"><div class="mini-fill" style="width:${pct}%"></div></div></div>`;
      }).join('');
    }
  }

  // ==================== 输入与事件绑定 ====================
  function triggerDodge() {
    if (state !== 'playing' || !G) return;
    const p = G.player;
    if (p.dodgeCd > 0) return;
    let dx = 0, dy = 0;
    if (keys['KeyW'] || keys['ArrowUp']) dy -= 1;
    if (keys['KeyS'] || keys['ArrowDown']) dy += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) dx -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) dx += 1;
    if (touchJoy.active && (Math.abs(touchJoy.dx) > 0.08 || Math.abs(touchJoy.dy) > 0.08)) {
      dx += touchJoy.dx;
      dy += touchJoy.dy;
    }
    if (dx === 0 && dy === 0) { dx = Math.cos(p.aimAngle); dy = Math.sin(p.aimAngle); }
    else { const l = Math.hypot(dx, dy); dx /= l; dy /= l; }

    p.dodgeDirX = dx; p.dodgeDirY = dy;
    p.dodgeTimer = 0.16; p.invulnTimer = 0.25;
    const stepBonus = p.buffs.sword_step > 0 ? 0.06 : 0;
    p.perfectWindowTimer = 0.14 + Math.min(0.12, p.soul * 0.0045) + Meta.getLv('divine_sense') * 0.015 + (hasWeaponRune(p.weapon, 'wide_dodge') ? 0.05 : 0) + stepBonus;
    p.perfectTriggeredThisDodge = false;
    const cdFactor = (p.buffs.sword_step > 0 ? 0.70 : 1.0) * (p.buffs.sword_domain > 0 ? 0.60 : 1.0);
    p.dodgeCd = 1.15 * p.dodgeCdMult * cdFactor;

    if (p.dodgeShield) p.shield = Math.min(Math.round(p.maxHp * 0.42), p.shield + Math.round(p.maxHp * 0.14));
    SFX.dodge();
  }

  window.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    if (e.code === 'Space') { e.preventDefault(); triggerDodge(); }
    else if (e.code === 'Tab') { e.preventDefault(); toggleCharModal(); }
    else if (e.code === 'KeyC') toggleCharModal();
    else if (e.code === 'KeyR' && state === 'playing') useElixir();
    else if (e.code === 'KeyV' && state === 'playing') cycleElixir();
    else if (e.code === 'KeyQ' && state === 'playing') triggerUltimate();
    else if (e.code === 'KeyB' && state === 'playing') startBreakthroughTrial();
    else if (e.code === 'KeyG' && state === 'playing' && G && G.player.layer >= 9 && G.player.layer < 12 && !G.boss && !G.activeRealm) enterSecretRealm('extreme_climb');
    else if (e.code === 'KeyX' && state === 'playing') tryAscendExtremeLayer();
    else if (e.code === 'KeyF') {
      if (state === 'playing') openShopModal();
      else if (!el.modalShop.classList.contains('hidden')) closeShopModal();
    } else if (e.code === 'KeyE') {
      if (state === 'playing') openForgeModal();
      else if (!el.modalForge.classList.contains('hidden')) closeForgeModal();
    } else if (e.code === 'Escape') {
      if (!el.modalForge.classList.contains('hidden')) closeForgeModal();
      else if (!el.modalShop.classList.contains('hidden')) closeShopModal();
      else if (!el.modalChar.classList.contains('hidden')) toggleCharModal();
      else if (!el.btnChoiceClose.classList.contains('hidden')) { el.modalChoice.classList.add('hidden'); state = 'playing'; }
    } else if (e.code === 'KeyT') { autoAim = !autoAim; el.btnAim.textContent = autoAim ? '瞄准: 自动' : '瞄准: 手动'; }
    else if (e.code === 'KeyM') { const m = SFX.toggleMute(); el.btnMute.textContent = m ? '音效: 关' : '音效: 开'; }
  });
  window.addEventListener('keyup', (e) => { keys[e.code] = false; });

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    if (forceLandscape) {
      mouse.x = ((e.clientY - rect.top) / rect.height) * VIEW_W;
      mouse.y = ((rect.right - e.clientX) / rect.width) * VIEW_H;
    } else {
      mouse.x = ((e.clientX - rect.left) / rect.width) * VIEW_W;
      mouse.y = ((e.clientY - rect.top) / rect.height) * VIEW_H;
    }
  });
  canvas.addEventListener('mousedown', (e) => { if (e.button === 0) mouse.down = true; if (e.button === 2) triggerDodge(); });
  window.addEventListener('mouseup', (e) => { if (e.button === 0) mouse.down = false; });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  // 按钮绑定
  document.querySelectorAll('.mode-card').forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll('.mode-card').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active'); selectedMode = btn.dataset.mode;
    };
  });

  document.getElementById('btn-start').onclick = () => initRun(selectedMode);
  document.getElementById('btn-open-hall').onclick = () => openReincarnationHall();
  document.getElementById('btn-hall-start').onclick = () => initRun(selectedMode);
  document.getElementById('btn-hall-respec').onclick = () => { Meta.respecAll(); SFX.levelUp(); renderHall(); };
  document.getElementById('btn-goto-hall').onclick = () => openReincarnationHall();
  document.getElementById('btn-quick-restart').onclick = () => initRun(selectedMode);

  document.querySelectorAll('#hall-tabs .tab-btn').forEach((b) => {
    b.onclick = () => { activeHallTab = b.dataset.hall; renderHall(); };
  });
  document.querySelectorAll('#char-tabs .tab-btn').forEach((b) => {
    b.onclick = () => { activeCharTab = b.dataset.ctab; renderCharSheet(); };
  });

  document.getElementById('btn-reroll-path').onclick = () => {
    if (G && G.player.pathRerollsLeft > 0) {
      G.player.pathRerollsLeft -= 1; SFX.pickup(); renderPathChoices();
    }
  };
  el.btnChoiceReroll.onclick = () => {
    if (G && G.player.rerollsLeft > 0 && G.choiceContext === 'minor') {
      G.player.rerollsLeft -= 1; SFX.pickup(); openMinorChoiceModal();
    }
  };
  el.btnChoiceClose.onclick = () => { el.modalChoice.classList.add('hidden'); state = 'playing'; };

  el.btnInspect.onclick = () => toggleCharModal();
  el.slotWeapon.onclick = () => toggleCharModal();
  if (el.slotDodge) el.slotDodge.onclick = () => triggerDodge();
  el.slotElixir.onclick = () => useElixir();
  if (el.slotUlt) el.slotUlt.onclick = () => triggerUltimate();

  // ==================== 移动端触屏摇杆与技能键 ====================
  function resetTouchJoy() {
    touchJoy.active = false;
    touchJoy.id = null;
    touchJoy.dx = 0;
    touchJoy.dy = 0;
    if (el.touchJoyZone) el.touchJoyZone.classList.remove('active');
    if (el.touchJoyBase) {
      el.touchJoyBase.style.left = '';
      el.touchJoyBase.style.top = '';
    }
    if (el.touchJoyKnob) el.touchJoyKnob.style.transform = 'translate(-50%, -50%)';
  }

  function enableTouchModeOnce() {
    if (!document.body.classList.contains('touch-mode')) {
      document.body.classList.add('touch-mode');
      autoAim = true;
      if (el.btnAim) el.btnAim.textContent = '瞄准: 自动';
    }
  }
  window.addEventListener('touchstart', enableTouchModeOnce, { passive: true, once: true });
  window.addEventListener('blur', resetTouchJoy);

  if (el.touchJoyZone) {
    const MAX_R = 44;
    const DEAD_ZONE = 6;
    const updateJoy = (clientX, clientY) => {
      const rawDx = clientX - touchJoy.originX;
      const rawDy = clientY - touchJoy.originY;
      // 顺时针旋转 90° 强制横屏时，物理坐标映射为横屏游戏内坐标
      const dx = forceLandscape ? rawDy : rawDx;
      const dy = forceLandscape ? -rawDx : rawDy;
      const d = Math.hypot(dx, dy);
      const clamped = Math.min(d, MAX_R);
      const angle = Math.atan2(dy, dx);
      const ox = Math.cos(angle) * clamped;
      const oy = Math.sin(angle) * clamped;
      if (el.touchJoyKnob) {
        el.touchJoyKnob.style.transform = `translate(calc(-50% + ${ox}px), calc(-50% + ${oy}px))`;
      }
      if (d <= DEAD_ZONE) {
        touchJoy.dx = 0;
        touchJoy.dy = 0;
      } else {
        const mag = clamp((d - DEAD_ZONE) / (MAX_R - DEAD_ZONE), 0, 1);
        touchJoy.dx = Math.cos(angle) * mag;
        touchJoy.dy = Math.sin(angle) * mag;
      }
    };

    el.touchJoyZone.addEventListener('touchstart', (e) => {
      if (state !== 'playing') return;
      e.preventDefault();
      if (touchJoy.id !== null) return;
      const t = e.changedTouches[0];
      if (!t) return;
      const rect = el.touchJoyZone.getBoundingClientRect();
      touchJoy.active = true;
      touchJoy.id = t.identifier;
      touchJoy.originX = t.clientX;
      touchJoy.originY = t.clientY;
      el.touchJoyZone.classList.add('active');
      if (el.touchJoyBase) {
        const zoneW = el.touchJoyZone.offsetWidth || 180;
        const zoneH = el.touchJoyZone.offsetHeight || 165;
        const rawLx = forceLandscape ? (t.clientY - rect.top) : (t.clientX - rect.left);
        const rawLy = forceLandscape ? (rect.right - t.clientX) : (t.clientY - rect.top);
        const lx = clamp(rawLx, 52, Math.max(52, zoneW - 52));
        const ly = clamp(rawLy, 52, Math.max(52, zoneH - 52));
        el.touchJoyBase.style.left = `${lx}px`;
        el.touchJoyBase.style.top = `${ly}px`;
      }
      updateJoy(t.clientX, t.clientY);
    }, { passive: false });

    el.touchJoyZone.addEventListener('touchmove', (e) => {
      if (!touchJoy.active) return;
      e.preventDefault();
      if (state !== 'playing') { resetTouchJoy(); return; }
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.identifier === touchJoy.id) {
          updateJoy(t.clientX, t.clientY);
          break;
        }
      }
    }, { passive: false });

    const onJoyEnd = (e) => {
      if (touchJoy.id === null) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === touchJoy.id) {
          resetTouchJoy();
          break;
        }
      }
    };
    el.touchJoyZone.addEventListener('touchend', onJoyEnd, { passive: true });
    el.touchJoyZone.addEventListener('touchcancel', onJoyEnd, { passive: true });
  }

  function bindTouchAction(btn, fn) {
    if (!btn) return;
    let lastTouchAt = 0;
    btn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      lastTouchAt = Date.now();
      btn.classList.add('pressed');
      fn();
    }, { passive: false });
    const clearPressed = () => btn.classList.remove('pressed');
    btn.addEventListener('touchend', clearPressed, { passive: true });
    btn.addEventListener('touchcancel', clearPressed, { passive: true });
    btn.addEventListener('click', (e) => {
      if (Date.now() - lastTouchAt < 450) return;
      fn();
    });
  }
  bindTouchAction(el.tbtnDodge, () => triggerDodge());
  bindTouchAction(el.tbtnUlt, () => { if (state === 'playing') triggerUltimate(); });
  bindTouchAction(el.tbtnElixir, () => { if (state === 'playing') useElixir(); });
  bindTouchAction(el.tbtnCycleElixir, () => { if (state === 'playing') cycleElixir(); });
  document.getElementById('btn-close-char').onclick = () => toggleCharModal();
  el.btnShop.onclick = () => openShopModal();
  document.getElementById('btn-close-shop').onclick = () => closeShopModal();
  el.btnShopRefresh.onclick = () => {
    const refCost = getShopRefreshCost();
    if (!G || G.player.stones < refCost) return;
    G.player.stones -= refCost;
    G.shopRefreshCount += 1;
    SFX.pickup(); rollShopStock(); G.shopHasNew = false;
    renderShopModal(`🎲 已消耗 ${refCost} 灵石刷新货架！（下次手动刷新需 ${getShopRefreshCost()} 灵石，破大境后重置）`);
    updateHud();
  };
  el.btnClimbExtreme.onclick = () => { if (G && G.player.layer >= 9 && G.player.layer < 12 && !G.boss && !G.activeRealm) enterSecretRealm('extreme_climb'); };
  el.btnAscendExtreme.onclick = () => tryAscendExtremeLayer();
  el.btnBreakthrough.onclick = () => startBreakthroughTrial();
  el.btnForge.onclick = () => openForgeModal();
  document.getElementById('btn-close-forge').onclick = () => closeForgeModal();
  el.btnSafeUpgrade.onclick = () => doSafeUpgrade();
  el.btnDoForge.onclick = () => doForgeWeapon();
  el.btnRiskRefine.onclick = () => doRiskRefine();
  el.btnFeedBlack.onclick = () => doFeedBlackEmbryo();
  el.btnMeltRelic.onclick = () => doMeltRelic();

  el.btnAim.onclick = () => { autoAim = !autoAim; el.btnAim.textContent = autoAim ? '瞄准: 自动' : '瞄准: 手动'; };
  el.btnMute.onclick = () => { const m = SFX.toggleMute(); el.btnMute.textContent = m ? '音效: 关' : '音效: 开'; };
  el.btnContinueEndless.onclick = () => {
    G.mode = 'endless'; el.modeBadge.textContent = '无尽模式';
    el.modalEnd.classList.add('hidden'); state = 'playing';
  };

  // 仅在 ?test=1 时暴露给 tools/smoke-test.mjs；正常游玩不挂载。
  if (new URLSearchParams(location.search).has('test')) {
    window.__WX_TEST__ = {
      get G() { return G; }, get state() { return state; },
      initRun, gainXp, applyTypedDamage, startBreakthroughTrial, enterSecretRealm,
      tryAscendExtremeLayer, openShopModal, closeShopModal, openForgeModal, closeForgeModal,
      doMeltRelic, endGame, openReincarnationHall, getSpellPowerMult, onBossDefeated,
      rollShopStock, buyShopItem, getShopRelicPrice, getEnemyHpScale, getEnemyDmgScale, spawnEnemy,
      equipRelic, setOutfitSlot, getWeaponAttunement, getForgeQualityForRuneCount, doForgeWeapon, getPlayerSprite, getOutfitProfile, getRelicLayers,
      cycleElixir, useElixir, grantAccessory, grantClassCharm, findRelicById, getWeaponResonance
    };
  }

  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
    lastTs = ts;
    if (touchJoy.active && state !== 'playing') resetTouchJoy();
    update(dt);
    render();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();

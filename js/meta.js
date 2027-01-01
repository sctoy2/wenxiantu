// 轮回殿持久化系统 v1.5：
// 1. 轮回道韵(解锁基础职业+先天天赋+职业三基础加强) / 天道结晶(解锁特殊职业+职业进阶加强) / 极道点(极境殿堂+极道职业融合)
// 2. 闯关掉落【大道词条】永久收藏 + 全职业解锁&基础天赋满级后用极道点开启【太初造道炉】自创全新融合职业！

const META_STORAGE_KEY = 'wenxiantu_meta_v1_1';

const HALL_TALENTS = {
  // 1. 先天道台（全满后满足极道融合天赋前置！）
  root_bone:    { id: 'root_bone',    hall: 'dao_tai', name: '先天根骨', currency: 'daoYun', maxLv: 5, costs: [30, 65, 120, 200, 320], desc: '每级：开局气血 +12、物理防御 +4' },
  spirit_vein:  { id: 'spirit_vein',  hall: 'dao_tai', name: '先天灵脉', currency: 'daoYun', maxLv: 5, costs: [30, 65, 120, 200, 320], desc: '每级：灵力上限 +8、自然回灵 +0.3/秒' },
  divine_sense: { id: 'divine_sense', hall: 'dao_tai', name: '先天神识', currency: 'daoYun', maxLv: 5, costs: [30, 65, 120, 200, 320], desc: '每级：神魂防御 +4、暴击率 +1.5%、闪避窗更宽' },
  fortune:      { id: 'fortune',      hall: 'dao_tai', name: '大道气运', currency: 'daoYun', maxLv: 5, costs: [35, 75, 135, 220, 350], desc: '每级：灵石掉落 +12%，提升高阶品质刷新权重' },
  heritage:     { id: 'heritage',     hall: 'dao_tai', name: '宗门底蕴', currency: 'daoYun', maxLv: 5, costs: [25, 55, 100, 175, 280], desc: '每级：开局自带 +15 灵石' },

  // 2. 万法藏经阁（机制解锁）
  reroll_art:   { id: 'reroll_art',   hall: 'library', name: '逆天改命录', currency: 'daoYun', maxLv: 3, costs: [45, 100, 190], desc: '每级：局内小境界升级增加 +1 次法术重掷机会' },
  elixir_pouch: { id: 'elixir_pouch', hall: 'library', name: '百草丹匣',   currency: 'daoYun', maxLv: 3, costs: [40, 95, 180], desc: '开局自动携带丹药（Lv.1回春 / Lv.2+聚灵 / Lv.3+清心）' },
  extra_path_reroll: { id: 'extra_path_reroll', hall: 'library', name: '问道星盘', currency: 'crystal', maxLv: 2, costs: [1, 3], daoCosts: [60, 140], desc: '每级：开局测灵择道额外 +1 次刷新机会（基础已有 2 次！）' },

  // 3. 太古炼器坊
  steady_flame:  { id: 'steady_flame',  hall: 'forge_hall', name: '稳炉控火诀', currency: 'daoYun',  maxLv: 4, costs: [40, 85, 155, 250], desc: '每级：多铭文锻造成功率 +4%' },
  spirit_temper: { id: 'spirit_temper', hall: 'forge_hall', name: '器道精炼',   currency: 'crystal', maxLv: 3, costs: [1, 3, 5], daoCosts: [50, 110, 200], desc: '每级：新锻造武器基础攻 +2，高品率微升' },

  // 4. 极境殿堂（极道点）
  curse_mastery:   { id: 'curse_mastery',   hall: 'extreme_hall', name: '诅咒驾驭', currency: 'extremePts', maxLv: 3, costs: [1, 2, 4], desc: '每级：进入【登天极境台】试炼时，职业灰诅咒负面代价降低 20%！' },
  chaos_call:      { id: 'chaos_call',      hall: 'extreme_hall', name: '混沌感召', currency: 'extremePts', maxLv: 4, costs: [1, 2, 4, 7], desc: '每级：提升【七彩至宝】与【黑色可成长】掉率' },
  nine_layer_call: { id: 'nine_layer_call', hall: 'extreme_hall', name: '登天极威', currency: 'extremePts', maxLv: 4, costs: [1, 2, 4, 7], desc: '每级：【登天极境台】对极境镇碑将伤害 +12%，且攀登时长 +5 秒！' },
  origin_resonance:{ id: 'origin_resonance',hall: 'extreme_hall', name: '本源共鸣', currency: 'extremePts', maxLv: 3, costs: [2, 4, 7], desc: '每级：吞噬重复黑胚强化额外 +1 成长等级' }
};

const CALAMITIES = [
  { id: 'cal_hp',  name: '妖躯强化', desc: '所有敌人生命 +25%（轮回道韵 +25%）' },
  { id: 'cal_dmg', name: '煞气侵蚀', desc: '所有敌人伤害 +20%（轮回道韵 +25%）' },
  { id: 'cal_spd', name: '疾行兽潮', desc: '所有敌人移速 +15%、刷怪略快（轮回道韵 +25%）' },
  { id: 'cal_mp',  name: '末法灵稀', desc: '自然回灵 -30%（轮回道韵 +25%）' }
];

const CLASS_BASE_UPGRADE_COSTS = [25, 55, 100]; // 单职业三项基础加强阶梯道韵成本（3级满）

const Meta = (() => {
  function defaultSave() {
    return {
      daoYun: 80,
      crystals: 0,
      extremePts: 0,
      talents: {},
      spentDaoYun: 0, spentCrystals: 0, spentExtremePts: 0,
      unlockedClasses: ['sword', 'mage', 'body'], // 6基础职业初始开3个，其余3个用道韵解锁；3特殊职业用结晶解锁
      classUpgrades: {}, // { classId: { b1:0, b2:0, b3:0, adv:0 } }
      ownedAffixes: [],  // 闯关掉落收集的【大道词条 IDs】
      fusionUnlocked: false,
      customClasses: [], // 极道融合自创的新职业对象数组！
      classBestRealm: {}, // v1.4：每个职业达到过的最高大境界（服饰 T2 解锁用）
      outfitPick: {},     // v1.4：每个职业上次穿的服饰 { crown, robe, boots }
      classExtremeClears: {}, // v1.5：每个职业是否打过登天极境台（T3 极境华服解锁）
      calamities: [],
      stats: { runs: 0, victories: 0, bestRealmIdx: 0, bestLayer: 0, totalKills: 0 }
    };
  }

  let data = load();

  function load() {
    try {
      const raw = localStorage.getItem(META_STORAGE_KEY);
      if (!raw) return defaultSave();
      const parsed = JSON.parse(raw);
      const merged = {
        ...defaultSave(), ...parsed,
        talents: { ...(parsed.talents || {}) },
        classUpgrades: { ...(parsed.classUpgrades || {}) },
        unlockedClasses: Array.isArray(parsed.unlockedClasses) ? parsed.unlockedClasses : ['sword', 'mage', 'body'],
        ownedAffixes: Array.isArray(parsed.ownedAffixes) ? parsed.ownedAffixes : [],
        customClasses: Array.isArray(parsed.customClasses) ? parsed.customClasses : [],
        classBestRealm: { ...(parsed.classBestRealm || {}) },
        outfitPick: { ...(parsed.outfitPick || {}) },
        classExtremeClears: { ...(parsed.classExtremeClears || {}) },
        stats: { ...defaultSave().stats, ...(parsed.stats || {}) }
      };
      return merged;
    } catch { return defaultSave(); }
  }

  function save() {
    try { localStorage.setItem(META_STORAGE_KEY, JSON.stringify(data)); } catch { /* ignore */ }
  }

  const getLv = (id) => data.talents[id] || 0;

  function getNextCost(id) {
    const t = HALL_TALENTS[id]; const lv = getLv(id);
    if (!t || lv >= t.maxLv) return null;
    const cost = { daoYun: 0, crystals: 0, extremePts: 0 };
    if (t.currency === 'daoYun') cost.daoYun = t.costs[lv];
    else if (t.currency === 'crystal') { cost.crystals = t.costs[lv]; cost.daoYun = t.daoCosts ? t.daoCosts[lv] : 0; }
    else if (t.currency === 'extremePts') cost.extremePts = t.costs[lv];
    return cost;
  }

  function canAfford(id) {
    const c = getNextCost(id);
    return !!c && data.daoYun >= c.daoYun && data.crystals >= c.crystals && data.extremePts >= c.extremePts;
  }

  function buyTalent(id) {
    if (!canAfford(id)) return false;
    const c = getNextCost(id);
    data.daoYun -= c.daoYun; data.crystals -= c.crystals; data.extremePts -= c.extremePts;
    data.spentDaoYun += c.daoYun; data.spentCrystals += c.crystals; data.spentExtremePts += c.extremePts;
    data.talents[id] = getLv(id) + 1;
    save(); return true;
  }

  // 职业解锁与单职业三基础 + 进阶加强
  function isClassUnlocked(cid) {
    return data.unlockedClasses.includes(cid) || data.customClasses.some((c) => c.id === cid);
  }

  function unlockClass(cid) {
    const cfg = PATHS[cid];
    if (!cfg || isClassUnlocked(cid)) return false;
    const dCost = cfg.unlockType === 'daoYun' ? cfg.unlockCost : (cfg.daoCost || 0);
    const cCost = cfg.unlockType === 'crystal' ? cfg.unlockCost : 0;
    if (data.daoYun < dCost || data.crystals < cCost) return false;
    data.daoYun -= dCost; data.crystals -= cCost;
    data.unlockedClasses.push(cid);
    save(); return true;
  }

  function getClassUpg(cid) {
    if (!data.classUpgrades[cid]) data.classUpgrades[cid] = { b1: 0, b2: 0, b3: 0, adv: 0 };
    return data.classUpgrades[cid];
  }

  function isClassBasesMaxed(cid) {
    const u = getClassUpg(cid);
    return u.b1 >= 3 && u.b2 >= 3 && u.b3 >= 3;
  }

  function upgradeClassBase(cid, key) {
    if (!isClassUnlocked(cid)) return false;
    const u = getClassUpg(cid);
    const lv = u[key] || 0;
    if (lv >= 3) return false;
    const cost = CLASS_BASE_UPGRADE_COSTS[lv];
    if (data.daoYun < cost) return false;
    data.daoYun -= cost; data.spentDaoYun += cost;
    u[key] = lv + 1;
    save(); return true;
  }

  function upgradeClassAdv(cid) {
    if (!isClassUnlocked(cid) || !isClassBasesMaxed(cid)) return false;
    const u = getClassUpg(cid);
    if (u.adv >= 1) return false;
    const adv = CLASS_MASTERY[cid]?.adv;
    if (!adv) return false;
    if (data.crystals < adv.crystalCost || data.daoYun < adv.daoCost) return false;
    data.crystals -= adv.crystalCost; data.daoYun -= adv.daoCost;
    data.spentCrystals += adv.crystalCost; data.spentDaoYun += adv.daoCost;
    u.adv = 1;
    save(); return true;
  }

  // 免费洗点：返还全部通用天赋 + 全部职业加强消耗（保留已解锁的职业与自创职业）
  function respecAll() {
    data.daoYun += data.spentDaoYun;
    data.crystals += data.spentCrystals;
    data.extremePts += data.spentExtremePts;
    data.spentDaoYun = 0; data.spentCrystals = 0; data.spentExtremePts = 0;
    data.talents = {};
    data.classUpgrades = {};
    save();
  }

  // 极道职业融合前置判定：全部 9 官方职业解锁 + 先天道台 5 项基础天赋全部满级！
  function getFusionPrereq() {
    const unlockedCnt = ALL_OFFICIAL_CLASS_IDS.filter((id) => data.unlockedClasses.includes(id)).length;
    const daoTaiIds = Object.values(HALL_TALENTS).filter((t) => t.hall === 'dao_tai');
    const daoTaiCur = daoTaiIds.reduce((s, t) => s + getLv(t.id), 0);
    const daoTaiMax = daoTaiIds.reduce((s, t) => s + t.maxLv, 0);
    return {
      unlockedCnt, totalClasses: ALL_OFFICIAL_CLASS_IDS.length,
      daoTaiCur, daoTaiMax,
      readyToUnlock: unlockedCnt >= ALL_OFFICIAL_CLASS_IDS.length && daoTaiCur >= daoTaiMax
    };
  }

  function unlockFusionFurnace() {
    if (data.fusionUnlocked) return true;
    const pre = getFusionPrereq();
    if (!pre.readyToUnlock || data.extremePts < 3) return false;
    data.extremePts -= 3;
    data.fusionUnlocked = true;
    save(); return true;
  }

  function collectAffix(affixId) {
    if (!data.ownedAffixes.includes(affixId)) {
      data.ownedAffixes.push(affixId);
      save();
      return true;
    }
    return false;
  }

  // 极道职业融合：主职业 + 副职业 + 1~3 词条 + 极道点 → 创造全新自创职业！
  function createFusedClass({ primaryId, secondaryId, affixIds, customName }) {
    if (!data.fusionUnlocked || primaryId === secondaryId || affixIds.length < 1 || affixIds.length > 3) return null;
    const cost = 1 + affixIds.length; // 1词条=2极道点，2词条=3，3词条=4
    if (data.extremePts < cost) return null;

    const p1 = PATHS[primaryId], p2 = PATHS[secondaryId];
    if (!p1 || !p2) return null;
    data.extremePts -= cost;

    const phy = Math.round((p1.phy + p2.phy) * 0.56);
    const qi = Math.round((p1.qi + p2.qi) * 0.56);
    const soul = Math.round((p1.soul + p2.soul) * 0.56);
    const affixNames = affixIds.map((id) => FUSION_AFFIXES.find((a) => a.id === id)?.name || id);
    const finalName = (customName || '').trim() || `${p1.name.slice(0, 1)}${p2.name.slice(0, 1)}极道尊`;

    const newCls = {
      id: `fused_${Date.now()}`,
      name: finalName,
      tagClass: 'fused',
      tier: 'fused',
      isCustomFused: true,
      primaryId, secondaryId, affixIds: [...affixIds],
      phy, qi, soul,
      growth: {
        phy: Math.max(p1.growth.phy, p2.growth.phy),
        qi: Math.max(p1.growth.qi, p2.growth.qi),
        soul: Math.max(p1.growth.soul, p2.growth.soul)
      },
      xpMult: 1.15,
      color: '#f5c85b',
      startWeaponId: p1.startWeaponId,
      startSpell: p1.startSpell,
      secondarySpell: p2.startSpell,
      defaultUlt: p1.defaultUlt,
      desc: `【极道自创职业】融合 ${p1.name} × ${p2.name}，铭刻词条：${affixNames.join('、')}！兼容双职业专属技能池！`,
      pro: `强项：双职业技能池 + 词条法则（${affixNames.join('/')}）`,
      con: `自创极道成长需多维投入（修为需求 +15%）`
    };

    data.customClasses.push(newCls);
    save();
    return newCls;
  }

  function getAllPlayableClasses() {
    const official = data.unlockedClasses.map((id) => PATHS[id]).filter(Boolean);
    return [...official, ...data.customClasses];
  }

  function getClassById(id) {
    return PATHS[id] || data.customClasses.find((c) => c.id === id) || PATHS.mortal;
  }

  // 开发者试玩快捷辅助（方便测试者直接体验全部职业与极道词条融合）
  function grantDevSandboxUnlock() {
    data.daoYun += 600;
    data.crystals += 15;
    data.extremePts += 12;
    data.unlockedClasses = [...ALL_OFFICIAL_CLASS_IDS];
    Object.values(HALL_TALENTS).filter((t) => t.hall === 'dao_tai').forEach((t) => { data.talents[t.id] = t.maxLv; });
    data.ownedAffixes = FUSION_AFFIXES.map((a) => a.id);
    data.fusionUnlocked = true;
    save();
  }

  function toggleCalamity(id) {
    const idx = data.calamities.indexOf(id);
    if (idx >= 0) data.calamities.splice(idx, 1); else data.calamities.push(id);
    save();
  }
  const hasCalamity = (id) => data.calamities.includes(id);

  function settleRun(summary) {
    const baseGuarantee = 10;
    const mobDao = Math.floor(summary.mobKills * 0.4);
    const eliteDao = summary.eliteKills * 8;
    const bossDao = summary.bossKills * 35;
    const stoneDao = Math.floor(summary.stones * 0.25);
    const realmDao = summary.realmIdx * summary.realmIdx * 20 + summary.layer * 4;
    const realmClearDao = summary.secretClears * 18;

    const rawDaoYun = baseGuarantee + mobDao + eliteDao + bossDao + stoneDao + realmDao + realmClearDao;
    const calMult = 1 + data.calamities.length * 0.25;
    const totalDaoYun = Math.floor(rawDaoYun * calMult);
    const totalCrystals = summary.bossKills * 2 + summary.secretClears * 1 + summary.extremeGuardKills * 2;
    const keptUnused = summary.unusedExtremeTokens;
    const keptUsed = Math.floor(summary.usedExtremeTokens * 0.6);
    const totalExtremePts = keptUnused + keptUsed;

    data.daoYun += totalDaoYun;
    data.crystals += totalCrystals;
    data.extremePts += totalExtremePts;
    data.stats.runs += 1;
    if (summary.victory) data.stats.victories += 1;
    data.stats.totalKills += summary.totalKills;
    if (summary.realmIdx > data.stats.bestRealmIdx || (summary.realmIdx === data.stats.bestRealmIdx && summary.layer > data.stats.bestLayer)) {
      data.stats.bestRealmIdx = summary.realmIdx; data.stats.bestLayer = summary.layer;
    }
    save();

    return {
      totalDaoYun, totalCrystals, totalExtremePts, calMult,
      breakdown: [
        { label: '轮回保底', val: `+${baseGuarantee} 道韵` },
        { label: `斩杀小怪 (${summary.mobKills}×0.4)`, val: `+${mobDao} 道韵` },
        { label: `斩杀精英 (${summary.eliteKills}×8)`, val: `+${eliteDao} 道韵` },
        { label: `斩杀破境Boss (${summary.bossKills}×35)`, val: `+${bossDao} 道韵` },
        { label: `剩余灵石折算 (${summary.stones}×0.25)`, val: `+${stoneDao} 道韵` },
        { label: `境界修为 (${REALM_NAMES[Math.min(summary.realmIdx, 9)]}${LAYER_CN[summary.layer]})`, val: `+${realmDao} 道韵` },
        { label: `通关登天极境台 (${summary.secretClears}×18)`, val: `+${realmClearDao} 道韵` },
        { label: `天道劫难倍率 (${data.calamities.length}条)`, val: `×${calMult.toFixed(2)}` },
        { label: `天道结晶 (Boss/极境台/极境守卫)`, val: `+${totalCrystals} 结晶` },
        { label: `极道点 (未用${keptUnused} + 已用${summary.usedExtremeTokens}×60%=${keptUsed})`, val: `+${totalExtremePts} 极道点` }
      ]
    };
  }

  return {
    get data() { return data; },
    getLv, getNextCost, canAfford, buyTalent,
    isClassUnlocked, unlockClass, getClassUpg, isClassBasesMaxed, upgradeClassBase, upgradeClassAdv,
    respecAll, getFusionPrereq, unlockFusionFurnace, collectAffix, createFusedClass,
    getAllPlayableClasses, getClassById, grantDevSandboxUnlock,
    toggleCalamity, hasCalamity, settleRun, save
  };
})();

// 《问仙途》v1.5 全量平衡数据配置
// 六大基础职业(剑/法/体/符/阵/丹) + 三大特殊职业(体法双修/剑符双绝/魂修) + 单职业三基础/进阶加强 + 极道融合词条库

const REALM_NAMES = ['凡人', '炼气', '筑基', '金丹', '元婴', '化神', '炼虚', '合体', '大乘', '真仙'];
const LAYER_CN = ['', '一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层·破极', '十一层·凝势', '十二层·无瑕'];
const REALM_SCALING = [0.70, 1.00, 1.60, 2.50, 3.80, 5.60, 7.80, 10.5, 13.8, 18.0];
// 小怪血量境界跃迁倍率（扎实基础血量，初期不秒怪，需要通过商店叠加与协同构筑一步步变爽！）
const REALM_ENEMY_HP_MULT = [0.85, 1.45, 3.20, 6.20, 11.2, 19.0, 30.0, 46.0, 68.0, 98.0];
// 多项式修为升级曲线（偏慢硬核养成：炼气1→9层约5~6分钟，筑基及后续每大境约7~8分钟！）
const REALM_XP_MULT = [1.0, 1.0, 2.05, 3.55, 5.60, 8.30, 11.8, 16.2, 21.8, 28.5];
function calcLayerXpNeeded(realmIdx, layer, xpMult = 1.0) {
  if (realmIdx === 0) return 55;
  const rMult = REALM_XP_MULT[Math.min(realmIdx, REALM_XP_MULT.length - 1)] || 1.0;
  const base = 85 + 32 * Math.pow(Math.max(1, layer), 1.75);
  const extFactor = layer >= 9 ? 0.78 : 1.0;
  return Math.round(base * rMult * extFactor * xpMult);
}
// 商店节点与递进刷新费用（Brotato式防通胀经济）
const SHOP_MILESTONE_LAYERS = [3, 6, 9];
const SHOP_REFRESH_COSTS = [30, 45, 70, 100, 140, 190];
const SHOP_TIMER_INTERVAL = 90; // 九层滞留 / 无尽模式下每90秒游商定时补货兜底
// 极境破限所需极境机缘阶梯：10层=1个、11层=3个、12层=9个（总计 1+3+9 = 13，恰好对应攀登极境台13只守卫！）
const EXTREME_LAYER_COSTS = { 10: 1, 11: 3, 12: 7 };

// ==================== v1.3 妖潮 / 商店经济常量 ====================
const THREAT_HP_GROWTH = 1.20;   // 每层妖潮：敌人气血 ×1.20（不再用隐藏的时间因子/软适应）
const THREAT_DMG_GROWTH = 1.09;  // 每层妖潮：敌人伤害 ×1.09
const STONE_DROP_MULT = 0.65;    // 击杀掉落灵石的整体系数（商店重做配套）
const SHOP_COPY_PRICE_MULT = 1.5; // 同一可叠法宝每多买一件，价格 ×1.5
const MAX_ENEMIES_CAP = 30;

// 精英妖将词缀（只在课表层由妖潮导演刷出）
const ELITE_AFFIXES = {
  swift:  { id: 'swift',  name: '迅捷', color: '#67e8f9', desc: '移速 +30%' },
  shield: { id: 'shield', name: '玄盾', color: '#f5c85b', desc: '入场自带 35% 最大气血的护盾' },
  frenzy: { id: 'frenzy', name: '狂暴', color: '#ef4444', desc: '伤害 +25%；气血低于 50% 后移速 +25%' },
  regen:  { id: 'regen',  name: '再生', color: '#4ade80', desc: '每秒回复 1.5% 最大气血' }
};

// 妖潮课表：每个小阶段一套主题。weights 为普通刷怪权重（0–100），packs 为定时编队，elite 为本层必出的妖将词缀。
const THREAT_THEMES = {
  1: { name: '狼群试炼', weights: { wolf: 76, boar: 24 },
    packs: [{ name: '两翼狼群', members: [{ kind: 'wolf', ang: -0.9, r: 170 }, { kind: 'wolf', ang: 0.9, r: 170 }] }],
    elite: [] },
  2: { name: '毒蟾入林', weights: { wolf: 50, boar: 15, toad: 35 },
    packs: [{ name: '双蟾齐射', members: [{ kind: 'toad', ang: -0.35, r: 200 }, { kind: 'toad', ang: 0.35, r: 200 }] }],
    elite: [] },
  3: { name: '山将巡山', weights: { wolf: 45, boar: 25, toad: 30 },
    packs: [{ name: '狼群与猪', members: [{ kind: 'wolf', ang: -0.8, r: 170 }, { kind: 'wolf', ang: 0.8, r: 170 }, { kind: 'boar', ang: 0, r: 160 }] }],
    elite: ['swift'] },
  4: { name: '蚀魂夜行', weights: { wolf: 25, boar: 15, toad: 25, wraith: 35 },
    packs: [{ name: '妖灵双影', members: [{ kind: 'wraith', ang: -0.7, r: 180 }, { kind: 'wraith', ang: 0.7, r: 180 }] }],
    elite: [] },
  5: { name: '前后夹击', weights: { wolf: 25, boar: 30, toad: 30, wraith: 15 },
    packs: [{ name: '猪前蟾后', members: [{ kind: 'boar', ang: 0, r: 150 }, { kind: 'toad', ang: 2.80, r: 210 }, { kind: 'toad', ang: 3.48, r: 210 }] }],
    elite: [] },
  6: { name: '狂澜冲阵', weights: { wolf: 25, boar: 40, toad: 20, wraith: 15 },
    packs: [{ name: '双猪夹击', members: [{ kind: 'boar', ang: -0.5, r: 160 }, { kind: 'boar', ang: 0.5, r: 160 }, { kind: 'wolf', ang: 0, r: 190 }] }],
    elite: ['shield'] },
  7: { name: '蚀魂潮', weights: { wolf: 15, boar: 15, toad: 30, wraith: 40 },
    packs: [{ name: '三魂一蟾', members: [{ kind: 'wraith', ang: -0.7, r: 190 }, { kind: 'wraith', ang: 0, r: 210 }, { kind: 'wraith', ang: 0.7, r: 190 }, { kind: 'toad', ang: 0, r: 150 }] }],
    elite: [] },
  8: { name: '双将镇山', weights: { wolf: 25, boar: 25, toad: 25, wraith: 25 },
    packs: [{ name: '四象围攻', members: [{ kind: 'wolf', ang: 0, r: 190 }, { kind: 'boar', ang: 1.57, r: 180 }, { kind: 'toad', ang: 3.14, r: 200 }, { kind: 'wraith', ang: 4.71, r: 180 }] }],
    elite: ['frenzy', 'regen'] },
  9: { name: '九层妖潮', weights: { wolf: 25, boar: 25, toad: 25, wraith: 25 },
    packs: [{ name: '四面楚歌', members: [{ kind: 'wolf', ang: 0.78, r: 190 }, { kind: 'toad', ang: 2.36, r: 200 }, { kind: 'wraith', ang: 3.93, r: 190 }, { kind: 'boar', ang: 5.5, r: 170 }] }],
    elite: ['swift', 'shield'] }
};

// 十阶品质体系（平滑克制倍率，避免抽到高品瞬间数值爆炸！）
const QUALITY_TIERS = {
  white:   { id: 'white',   name: '白·凡品',         short: '白',     color: '#e2e8f0', mult: 1.00, weight: 46.0, growable: false, cursed: false },
  green:   { id: 'green',   name: '绿·灵品',         short: '绿',     color: '#4ade80', mult: 1.08, weight: 26.0, growable: false, cursed: false },
  blue:    { id: 'blue',    name: '蓝·玄品',         short: '蓝',     color: '#38bdf8', mult: 1.16, weight: 14.5, growable: false, cursed: false },
  purple:  { id: 'purple',  name: '紫·地品',         short: '紫',     color: '#c084fc', mult: 1.26, weight: 7.5,  growable: false, cursed: false },
  orange:  { id: 'orange',  name: '橙·天品',         short: '橙',     color: '#fb923c', mult: 1.38, weight: 3.6,  growable: false, cursed: false },
  gold:    { id: 'gold',    name: '金·仙品',         short: '金',     color: '#facc15', mult: 1.52, weight: 1.6,  growable: false, cursed: false },
  red:     { id: 'red',     name: '红·鸿蒙',         short: '红',     color: '#fb7185', mult: 1.68, weight: 0.55, growable: false, cursed: false },
  rainbow: { id: 'rainbow', name: '七彩·道祖至宝',   short: '七彩',   color: '#fef08a', mult: 1.90, weight: 0.15, growable: false, cursed: false },
  black:   { id: 'black',   name: '黑·混沌(可成长)', short: '黑·成长', color: '#fde047', mult: 1.06, weight: 0.10, growable: true,  cursed: false },
  gray:    { id: 'gray',    name: '灰·天道诅咒',     short: '灰·诅咒', color: '#cbd5e1', mult: 1.75, weight: 0,    growable: false, cursed: true }
};

function rollQuality({ allowBlack = true, fortuneLv = 0, chaosLv = 0 } = {}) {
  const entries = Object.values(QUALITY_TIERS).filter((q) => !q.cursed && (allowBlack || !q.growable));
  const weights = entries.map((q) => {
    let w = q.weight;
    if (['blue', 'purple', 'orange', 'gold', 'red'].includes(q.id)) w *= (1 + fortuneLv * 0.10);
    if (q.id === 'rainbow' || q.id === 'black') w *= (1 + chaosLv * 0.25);
    return w;
  });
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < entries.length; i++) { r -= weights[i]; if (r <= 0) return entries[i].id; }
  return 'white';
}

// 极境试炼（登天极境台）进入即施加的【按职业定制·临时灰色天道诅咒】（出极境台立刻解除！）
// v1.4 妖潮主题一句话导读（用于升层横幅；10–12 层复用 9）
const THREAT_INTROS = {
  1: '新：狼群直追，保持距离',
  2: '新：毒蟾远程弹道，走位躲开',
  3: '新：迅捷妖将（移速+30%）',
  4: '新：蚀魂妖灵（魂伤，魂防低的带清心丹）',
  5: '新：猪在前、蟾在后的前后夹击',
  6: '新：玄盾妖将（35% 血盾，先破盾）',
  7: '新：三魂一蟾编队，优先清妖灵',
  8: '新：狂暴+再生双妖将，别拖太久',
  9: '九层大考：双词缀妖将 + 四象围攻'
};

// ==================== v1.4 服饰：9 职业 × 冠/衣/履 × 2 阶 ====================
// 每项为 [属性键, 一阶值, 二阶值]；属性均使用现有加法字段（避免多乘区）。
const OUTFIT_PROFILES = {
  sword:               { names: ['青锋', '太虚'], crown: ['extraCrit', 0.015, 0.03],      robe: ['metaBonusHp', 16, 30],    boots: ['moveSpeedBonus', 0.02, 0.035],  set2: ['extraCrit', 0.015, 0.03], set3: ['critMult', 0.10, 0.18] },
  mage:                { names: ['星罗', '五行'], crown: ['extraCdr', 0.02, 0.035],       robe: ['metaBonusHp', 12, 24],    boots: ['moveSpeedBonus', 0.02, 0.035],  set2: ['extraMpRegen', 0.6, 1.0], set3: ['metaBonusMp', 20, 34] },
  body:                { names: ['玄铁', '不灭'], crown: ['metaBonusPdef', 6, 12],       robe: ['metaBonusHp', 24, 44],    boots: ['moveSpeedBonus', 0.015, 0.03], set2: ['metaBonusPdef', 6, 10], set3: ['metaBonusHp', 30, 50] },
  talisman:            { names: ['朱砂', '紫霄'], crown: ['extraCrit', 0.012, 0.022],     robe: ['metaBonusHp', 12, 24],    boots: ['moveSpeedBonus', 0.02, 0.035],  set2: ['extraCdr', 0.02, 0.03], set3: ['extraCrit', 0.02, 0.035] },
  array:               { names: ['星斗', '周天'], crown: ['metaBonusSdef', 8, 14],       robe: ['metaBonusHp', 12, 24],    boots: ['moveSpeedBonus', 0.02, 0.035],  set2: ['metaBonusSdef', 8, 12], set3: ['extraMpRegen', 0.6, 1.0] },
  alchemy:             { names: ['百草', '九转'], crown: ['extraMpRegen', 0.5, 0.9],     robe: ['metaBonusHp', 16, 30],    boots: ['moveSpeedBonus', 0.02, 0.035],  set2: ['extraCdr', 0.02, 0.03], set3: ['metaBonusHp', 24, 40] },
  dual_body_qi:        { names: ['阴阳', '混沌'], crown: ['phy', 1, 2],                  robe: ['metaBonusHp', 18, 34],    boots: ['moveSpeedBonus', 0.02, 0.035],  set2: ['qi', 2, 3], set3: ['damageMult', 0.04, 0.06] },
  dual_sword_talisman: { names: ['雷纹', '诛仙'], crown: ['extraCrit', 0.015, 0.028],     robe: ['metaBonusHp', 10, 20],    boots: ['moveSpeedBonus', 0.025, 0.04], set2: ['extraCdr', 0.02, 0.03], set3: ['damageMult', 0.04, 0.06] },
  soul_reaper:         { names: ['九幽', '冥河'], crown: ['soul', 1, 2],                 robe: ['metaBonusSdef', 6, 12],   boots: ['moveSpeedBonus', 0.02, 0.035],  set2: ['extraCrit', 0.02, 0.03], set3: ['damageMult', 0.04, 0.06] }
};
const OUTFIT_PIECES = { crown: '冠', robe: '袍', boots: '履' };

const EXTREME_CLASS_CURSES = {
  // v1.4：灰·镇魂裂识咒每 1.2 秒最多扣一次 1.5% 当前气血；离场额外回复 35% 最大气血。

  curse_soul_blood:  { id: 'curse_soul_blood',  name: '灰·镇魂裂识咒', penaltyDesc: '施法扣除 1.5% 当前气血（每 1.2 秒最多触发一次）、神魂防御 -25%（出极境台即解）' },
  curse_mana_burn:   { id: 'curse_mana_burn',   name: '灰·枯脉燃灵咒', penaltyDesc: '法术耗灵 +40%、自然回灵 -30%（出极境台即解）' },
  curse_glass_blade: { id: 'curse_glass_blade', name: '灰·碎骨压体咒', penaltyDesc: '物理防御 -28%、禁止自然回血（出极境台即解）' },
  curse_no_regen:    { id: 'curse_no_regen',    name: '灰·天妒破法咒', penaltyDesc: '物防 -20%、法术耗灵 +25%、禁自然回血（出极境台即解）' }
};
// 职业 → 极境试炼专属诅咒映射（进入极境试炼即触发，直击各职业命门！）
const CLASS_TO_TRIAL_CURSE = {
  sword: 'curse_soul_blood',
  array: 'curse_soul_blood',
  soul_reaper: 'curse_soul_blood',
  mage: 'curse_mana_burn',
  talisman: 'curse_mana_burn',
  alchemy: 'curse_mana_burn',
  body: 'curse_glass_blade',
  dual_body_qi: 'curse_glass_blade',
  dual_sword_talisman: 'curse_no_regen'
};
const GRAY_CURSES = Object.values(EXTREME_CLASS_CURSES);

const DMG_TYPES = {
  phys: { id: 'phys', name: '物理', color: '#ffd18a', badgeClass: 'dmg-phys', statKey: 'phy', resKey: 'physRes' },
  qi:   { id: 'qi',   name: '灵力', color: '#59c8ff', badgeClass: 'dmg-qi',   statKey: 'qi',  resKey: 'qiRes' },
  soul: { id: 'soul', name: '灵魂', color: '#d58cff', badgeClass: 'dmg-soul', statKey: 'soul', resKey: 'soulRes' }
};

const WEAPON_TEMPLATES = {
  mortal_blade:   { id: 'mortal_blade', classIds: ['mortal'], name: '凡铁柴刀',   category: 'melee',  visual: 'blade',       dmgSplit: { phys: 1.0 },                        baseDamage: 8,  cd: 0.46, mpGain: 5, optRange: 36,  maxRange: 40,  arc: 1.3,  maxTargets: 2, kb: 48, color: '#cbd5e1', desc: '凡俗近战柴刀 · 纯物理（命中回灵+5）' },
  iron_saber:     { id: 'iron_saber', classIds: ['body'], name: '重岳玄铁刀', category: 'melee',  visual: 'heavy_blade', dmgSplit: { phys: 0.70, qi: 0.30 },             baseDamage: 13, cd: 0.52, mpGain: 7, optRange: 42,  maxRange: 48,  arc: 1.55, maxTargets: 3, kb: 78, color: '#f5b841', desc: '体修重刃 · 物理70%+罡气灵30%（命中回灵+7）' },
  jade_sword:     { id: 'jade_sword', classIds: ['sword'], name: '青锋灵剑',   category: 'melee',  visual: 'sword',       dmgSplit: { soul: 0.60, qi: 0.40 },             baseDamage: 11, cd: 0.40, mpGain: 6, optRange: 48,  maxRange: 55,  arc: 1.35, maxTargets: 3, kb: 40, color: '#4de3b2', desc: '剑修灵剑 · 魂60%+灵40%（命中回灵+6）' },
  soul_dagger:    { id: 'soul_dagger', classIds: ['soul_reaper'], name: '镇魂骨刺',   category: 'melee',  visual: 'dagger',      dmgSplit: { soul: 0.85, qi: 0.15 },             baseDamage: 11, cd: 0.39, mpGain: 6, optRange: 38,  maxRange: 44,  arc: 1.1,  maxTargets: 2, kb: 34, color: '#d58cff', desc: '魂修冥刃 · 魂85%+灵15%（命中回灵+6）' },
  dual_spear:     { id: 'dual_spear', classIds: ['dual_body_qi'], name: '混元灵枪',   category: 'melee',  visual: 'spear',       dmgSplit: { phys: 0.50, qi: 0.50 },             baseDamage: 12, cd: 0.45, mpGain: 6, optRange: 52,  maxRange: 60,  arc: 1.05, maxTargets: 3, kb: 58, color: '#a78bfa', desc: '双修长兵 · 物理50%+灵力50%（命中回灵+6）' },
  mage_staff:     { id: 'mage_staff', classIds: ['mage'], name: '五行灵法杖', category: 'ranged', visual: 'brush',       dmgSplit: { qi: 0.75, soul: 0.25 },             baseDamage: 9,  cd: 0.46, mpGain: 3, optRange: 112, maxRange: 162, speed: 205, pierce: 0, explodeR: 22, maxTargets: 3, color: '#38bdf8', desc: '法修灵杖 · 灵75%+魂25%远程爆弹（命中回灵+3）' },
  talisman_brush: { id: 'talisman_brush', classIds: ['talisman'], name: '朱砂灵符笔', category: 'ranged', visual: 'brush',       dmgSplit: { qi: 0.55, soul: 0.45 },             baseDamage: 9,  cd: 0.45, mpGain: 3, optRange: 105, maxRange: 155, speed: 200, pierce: 0, explodeR: 22, maxTargets: 3, color: '#ff9248', desc: '符修法器 · 灵55%+魂45%符爆（命中回灵+3）' },
  poison_gourd:   { id: 'poison_gourd', classIds: ['alchemy'], name: '碧毒丹葫芦', category: 'ranged', visual: 'brush',       dmgSplit: { qi: 0.60, phys: 0.40 },             baseDamage: 10, cd: 0.44, mpGain: 4, optRange: 105, maxRange: 155, speed: 196, pierce: 1, explodeR: 0,  maxTargets: 2, color: '#4ade80', desc: '丹修法器 · 灵60%+物理40%药毒弹（命中回灵+4）' },
  wind_bow:       { id: 'wind_bow', classIds: ['all'], name: '御风短弓',   category: 'ranged', visual: 'bow',         dmgSplit: { phys: 1.0 },                        baseDamage: 10, cd: 0.43, mpGain: 3, optRange: 120, maxRange: 175, speed: 250, pierce: 1, maxTargets: 2, color: '#fbbf24', desc: '通用弓矢 · 纯物理穿透（命中回灵+3）' },
  soul_banner:    { id: 'soul_banner', classIds: ['array'], name: '周天阵幡',   category: 'ranged', visual: 'banner',      dmgSplit: { soul: 0.55, qi: 0.45 },             baseDamage: 10, cd: 0.47, mpGain: 4, optRange: 102, maxRange: 150, speed: 182, pierce: 1, maxTargets: 2, color: '#818cf8', desc: '阵修法器 · 魂55%+灵45%星芒（命中回灵+4）' },

  // ===== v1.4 每职业第二器胚（软锁：本命 +15%，跨职 −20%；具体数值为初版） =====
  shadow_sword:   { id: 'shadow_sword', classIds: ['sword'], name: '承影重剑', category: 'melee', visual: 'heavy_blade', dmgSplit: { soul: 0.65, qi: 0.35 }, baseDamage: 16, cd: 0.64, mpGain: 8, optRange: 50, maxRange: 58, arc: 1.70, maxTargets: 4, kb: 80, color: '#7dd3fc', desc: '剑修重剑 · 慢而宽的重斩，魂65%+灵35%' },
  star_orb:       { id: 'star_orb', classIds: ['mage'], name: '星陨灵珠', category: 'ranged', visual: 'brush', dmgSplit: { qi: 0.70, soul: 0.30 }, baseDamage: 12, cd: 0.62, mpGain: 4, optRange: 106, maxRange: 160, speed: 170, pierce: 0, explodeR: 34, maxTargets: 4, color: '#a78bfa', desc: '法修灵珠 · 慢速大爆弹，灵70%+魂30%' },
  titan_gauntlet: { id: 'titan_gauntlet', classIds: ['body'], name: '镇岳拳套', category: 'melee', visual: 'blade', dmgSplit: { phys: 0.85, qi: 0.15 }, baseDamage: 9, cd: 0.33, mpGain: 5, optRange: 34, maxRange: 38, arc: 1.15, maxTargets: 2, kb: 45, color: '#f59e0b', desc: '体修拳套 · 极快短打，物85%+灵15%' },
  thunder_talisman: { id: 'thunder_talisman', classIds: ['talisman'], name: '雷符幡', category: 'ranged', visual: 'brush', dmgSplit: { qi: 0.55, soul: 0.45 }, baseDamage: 10, cd: 0.50, mpGain: 3, optRange: 105, maxRange: 158, speed: 215, pierce: 1, explodeR: 0, maxTargets: 2, color: '#fbbf24', desc: '符修符幡 · 直线穿透符，灵55%+魂45%' },
  star_compass:   { id: 'star_compass', classIds: ['array'], name: '周天星盘', category: 'ranged', visual: 'banner', dmgSplit: { soul: 0.60, qi: 0.40 }, baseDamage: 11, cd: 0.56, mpGain: 4, optRange: 112, maxRange: 170, speed: 190, pierce: 0, explodeR: 26, maxTargets: 3, color: '#818cf8', desc: '阵修星盘 · 更远的大范围星爆，魂60%+灵40%' },
  alchemy_cauldron: { id: 'alchemy_cauldron', classIds: ['alchemy'], name: '九转丹炉', category: 'ranged', visual: 'brush', dmgSplit: { qi: 0.60, phys: 0.40 }, baseDamage: 12, cd: 0.62, mpGain: 4, optRange: 92, maxRange: 135, speed: 160, pierce: 0, explodeR: 36, maxTargets: 4, color: '#22c55e', desc: '丹修丹炉 · 短射程、慢速大爆，灵60%+物40%' },
  soul_lantern:   { id: 'soul_lantern', classIds: ['soul_reaper'], name: '摄魂灯', category: 'ranged', visual: 'banner', dmgSplit: { soul: 0.85, qi: 0.15 }, baseDamage: 10, cd: 0.55, mpGain: 4, optRange: 110, maxRange: 160, speed: 200, pierce: 1, explodeR: 0, maxTargets: 2, color: '#e879f9', desc: '魂修魂灯 · 中距穿透魂弹，魂85%+灵15%' }
};

// 每个职业专属的【黑色·可成长本命胚胎】（基础克制，靠杀敌和吞噬黑胚稳步叠强！）
const GROWABLE_EMBRYOS = [
  { id: 'emb_sword',      forClass: 'sword',               name: '混沌诛仙剑胎',   baseWeaponId: 'jade_sword',     dmgSplit: { soul: 0.60, qi: 0.40 },             baseDamage: 12, desc: '【剑修专属黑胚 · 魂60%/灵40%】神识御剑诛仙胎，杀敌与破境永久成长！' },
  { id: 'emb_mage',       forClass: 'mage',                name: '太初五行法杖胎', baseWeaponId: 'mage_staff',     dmgSplit: { qi: 0.75, soul: 0.25 },             baseDamage: 11, desc: '【法修专属黑胚 · 灵75%/魂25%】远程五行法杖胎，随境界放大元素连爆！' },
  { id: 'emb_body',       forClass: 'body',                name: '玄黄裂岳重刀胎', baseWeaponId: 'iron_saber',     dmgSplit: { phys: 0.70, qi: 0.30 },             baseDamage: 15, desc: '【体修专属黑胚 · 物70%/灵30%】霸道罡气重刀胎，高击退与积怒反震！' },
  { id: 'emb_talisman',   forClass: 'talisman',            name: '太古天雷符笔胎', baseWeaponId: 'talisman_brush', dmgSplit: { qi: 0.55, soul: 0.45 },             baseDamage: 11, desc: '【符修专属黑胚 · 灵55%/魂45%】天雷符笔胚胎，三层叠符引爆灵魂余震！' },
  { id: 'emb_array',      forClass: 'array',               name: '周天星斗阵幡胎', baseWeaponId: 'soul_banner',    dmgSplit: { soul: 0.55, qi: 0.45 },             baseDamage: 11, desc: '【阵修专属黑胚 · 魂55%/灵45%】星斗阵幡胚胎，强化持续阵域控场！' },
  { id: 'emb_alchemy',    forClass: 'alchemy',             name: '九转碧毒灵壶胎', baseWeaponId: 'poison_gourd',   dmgSplit: { qi: 0.60, phys: 0.40 },             baseDamage: 12, desc: '【丹修专属黑胚 · 灵60%/物40%】丹毒宝壶胚胎，剧毒腐蚀与丹气爆发！' },
  { id: 'emb_dual_bq',    forClass: 'dual_body_qi',        name: '阴阳混元神枪胎', baseWeaponId: 'dual_spear',     dmgSplit: { phys: 0.50, qi: 0.50 },             baseDamage: 13, desc: '【体法双修专属黑胚 · 物50%/灵50%】近战双修长枪，体养法效率拉满！' },
  { id: 'emb_dual_st',    forClass: 'dual_sword_talisman', name: '太虚符剑双绝胎', baseWeaponId: 'jade_sword',     dmgSplit: { soul: 0.45, qi: 0.45, phys: 0.10 }, baseDamage: 12, desc: '【剑符双绝专属黑胚 · 魂45%/灵45%/物10%】剑意飞剑携符印互相触发！' },
  { id: 'emb_soul',       forClass: 'soul_reaper',         name: '九幽万魂骨刺胎', baseWeaponId: 'soul_dagger',    dmgSplit: { soul: 0.85, qi: 0.15 },             baseDamage: 13, desc: '【魂修专属黑胚 · 魂85%/灵15%】冥刺胚胎，专克重甲与残血处决！' }
];

// ==================== 六大基础职业 + 三大特殊职业 ====================
// unlockType: 'free'(初始3个) | 'daoYun'(其余3基础职业) | 'crystal'(3特殊稀有职业)
const BASE_CLASS_IDS = ['sword', 'mage', 'body', 'talisman', 'array', 'alchemy'];
const SPECIAL_CLASS_IDS = ['dual_body_qi', 'dual_sword_talisman', 'soul_reaper'];
const ALL_OFFICIAL_CLASS_IDS = [...BASE_CLASS_IDS, ...SPECIAL_CLASS_IDS];

const PATHS = {
  mortal: {
    id: 'mortal', name: '凡人', tagClass: 'mortal', tier: 'mortal',
    phy: 10, qi: 0, soul: 5, xpMult: 1.0, color: '#9fb0c7',
    desc: '凡胎起步，斩妖升级即可从已解锁职业中 3 选 1（含 2 次刷新机会）！',
    pro: '熟悉近战、走位与极限闪避手感', con: '无灵力、无自动法术',
    startWeaponId: 'mortal_blade', startSpell: null, defaultUlt: null
  },
  // === 六大基础职业（起步数值克制平滑，靠仙坊叠加法宝与技能协同逐步成型！） ===
  sword: {
    id: 'sword', name: '剑修', tagClass: 'sword', tier: 'base', unlockType: 'free',
    dmgRatioDesc: '魂 60% + 灵 40%',
    phy: 5, qi: 8, soul: 12, growth: { phy: 1, qi: 1, soul: 2 }, xpMult: 1.0, color: '#4de3b2',
    desc: '【魂主 / 灵辅 · 魂60%+灵40% · 中近距】神识驭飞剑（魂伤）+ 剑气斩击（灵伤）。核心机制【御剑】：每命中 4 次凝 1 道追踪剑意飞剑并缩闪避CD！',
    pro: '主修魂力、辅修灵力 · 追踪单点爆发与剑步身法', con: '短板：体魄偏脆 · 忌站桩硬扛',
    startWeaponId: 'jade_sword', startSpell: 'ex_flying_sword', defaultUlt: 'sword_a'
  },
  mage: {
    id: 'mage', name: '法修', tagClass: 'mage', tier: 'base', unlockType: 'free',
    dmgRatioDesc: '灵 75% + 魂 25%',
    phy: 4, qi: 13, soul: 6, growth: { phy: 1, qi: 2, soul: 1 }, xpMult: 1.0, color: '#38bdf8',
    desc: '【灵主 / 魂辅 · 灵75%+魂25% · 远距】核心机制【元素反应】：火灼烧 + 雷感电引爆「雷火寂灭」，冰系减速增伤，辅以灵盾护身！',
    pro: '主修灵力、辅修魂力 · 远程五行元素轰炸与反应连爆', con: '短板：体魄/物防脆 · 怕贴脸',
    startWeaponId: 'mage_staff', startSpell: 'ex_fireball', defaultUlt: 'mage_a'
  },
  talisman: {
    id: 'talisman', name: '符修', tagClass: 'talisman', tier: 'base', unlockType: 'daoYun', unlockCost: 70,
    dmgRatioDesc: '灵 55% + 魂 45%',
    phy: 5, qi: 11, soul: 8, growth: { phy: 1, qi: 2, soul: 1 }, xpMult: 1.0, color: '#ff9248',
    desc: '【灵主 / 魂辅 · 灵55%+魂45% · 中距】核心机制【符印引爆】：攻击给敌人贴符，叠满 3 层引爆（灵伤爆炸 + 魂伤余震），辅以轻身符拉扯！',
    pro: '灵/魂双高 · 范围叠符炸裂清群 + 高移速风筝', con: '短板：体魄偏脆 · 需游走叠符',
    startWeaponId: 'talisman_brush', startSpell: 'ex_thunder_rune', defaultUlt: 'talisman_a'
  },
  body: {
    id: 'body', name: '体修', tagClass: 'body', tier: 'base', unlockType: 'free',
    dmgRatioDesc: '物 70% + 灵 30%',
    phy: 14, qi: 6, soul: 4, growth: { phy: 2, qi: 1, soul: 1 }, xpMult: 1.0, color: '#f5b841',
    desc: '【体主 / 灵辅 · 物70%+灵30% · 近战】核心机制【积怒反震】：受击或格挡 3 次爆发罡气震波（物70%+灵30%），灵力专供加防/提速/回血秘术！',
    pro: '主修体魄、辅修灵力 · 全游最高血防+罡气反震', con: '短板：魂防极弱 · 怕心魔魂伤',
    startWeaponId: 'iron_saber', startSpell: 'ex_earth_quake', defaultUlt: 'body_a'
  },
  array: {
    id: 'array', name: '阵修', tagClass: 'array', tier: 'base', unlockType: 'daoYun', unlockCost: 90,
    dmgRatioDesc: '魂 55% + 灵 45%',
    phy: 6, qi: 8, soul: 11, growth: { phy: 1, qi: 1, soul: 2 }, xpMult: 1.0, color: '#818cf8',
    desc: '【魂主 / 灵辅 · 魂55%+灵45% · 中距控场】核心机制【持续阵域】：落阵留 4 秒星斗领域，减速并持续魂/灵双伤，辅以回春阵护盾！',
    pro: '主修魂力、辅修灵力 · 持续领域控场+超高魂防', con: '短板：体魄一般 · 瞬间单体爆发慢',
    startWeaponId: 'soul_banner', startSpell: 'ex_array_kill', defaultUlt: 'array_a'
  },
  alchemy: {
    id: 'alchemy', name: '丹修', tagClass: 'alchemy', tier: 'base', unlockType: 'daoYun', unlockCost: 110,
    dmgRatioDesc: '灵 60% + 物 40%',
    phy: 8, qi: 11, soul: 4, growth: { phy: 1, qi: 2, soul: 1 }, xpMult: 1.0, color: '#4ade80',
    desc: '【灵主 / 体辅 · 灵60%+物40% · 中距】核心机制【丹毒+凝丹】：毒伤削抗，杀怪凝丹，服丹触发 8 秒丹气爆发，自产丹药续航第一！',
    pro: '主修灵力、辅修体魄 · 续航强+抗打+丹药爆发', con: '短板：魂防偏弱 · 偏持续磨血',
    startWeaponId: 'poison_gourd', startSpell: 'ex_poison_mist', defaultUlt: 'alchemy_a'
  },

  // === 三大特殊职业（天道结晶解锁） ===
  dual_body_qi: {
    id: 'dual_body_qi', name: '体法双修', tagClass: 'dual', tier: 'special', rare: true, unlockType: 'crystal', unlockCost: 2, daoCost: 80,
    dmgRatioDesc: '物 50% + 灵 50%',
    phy: 10, qi: 10, soul: 4, growth: { phy: 2, qi: 2, soul: 0 }, xpMult: 1.15, color: '#d58cff',
    desc: '【体 = 灵 · 物50%+灵50%】独有【体养法·法催体】：近战双倍回灵叠盾，耗灵施法回血并强化下次重击 +30%！',
    pro: '体/灵双高 · 攻防续航完美内循环', con: '短板：魂防极弱 · 升级修为 +15%',
    startWeaponId: 'dual_spear', startSpell: 'ex_dual_ring', defaultUlt: 'dual_a'
  },
  dual_sword_talisman: {
    id: 'dual_sword_talisman', name: '剑符双绝', tagClass: 'dual', tier: 'special', rare: true, unlockType: 'crystal', unlockCost: 3, daoCost: 110,
    dmgRatioDesc: '魂 45% + 灵 45% + 物 10%',
    phy: 4, qi: 10, soul: 10, growth: { phy: 0, qi: 2, soul: 2 }, xpMult: 1.15, color: '#fb923c',
    desc: '【魂 = 灵 · 魂45%+灵45%+物10%】剑意飞剑命中自动给敌人贴符，符印爆炸又充能剑意，剑与符互相触发！',
    pro: '魂/灵双S · 剑符互触发极致清场', con: '短板：体魄极脆 · 考验身法闪避',
    startWeaponId: 'jade_sword', startSpell: 'ex_flying_sword', defaultUlt: 'sword_a'
  },
  soul_reaper: {
    id: 'soul_reaper', name: '魂修', tagClass: 'soul_reaper', tier: 'special', rare: true, unlockType: 'crystal', unlockCost: 3, daoCost: 110,
    dmgRatioDesc: '魂 85% + 灵 15%',
    phy: 4, qi: 6, soul: 14, growth: { phy: 1, qi: 1, soul: 2 }, xpMult: 1.12, color: '#e879f9',
    desc: '【极魂 / 灵辅 · 魂85%+灵15%】核心机制【蚀魂收割】：对蚀魂且血量 <25% 的非Boss敌人直接处决并回血回灵！',
    pro: '全游最高魂力与暴击 · 专克重甲与残血斩杀', con: '短板：体魄极脆 · 物防最低',
    startWeaponId: 'soul_dagger', startSpell: 'ex_soul_wail', defaultUlt: 'soul_a'
  }
};

// ==================== 每个职业独立的三项基础加强 + 进阶觉醒加强（轮回殿内） ====================
// 3 项基础加强消耗轮回道韵（Lv.1:25 / Lv.2:55 / Lv.3:100）；全部满级后解锁进阶加强（天道结晶+道韵）！
const CLASS_MASTERY = {
  sword: {
    bases: [
      { id: 'b1', name: '剑骨通神', desc: '每级：初始魂力 +2、灵力 +1、暴击率 +2.5%', apply: (p, lv) => { p.soul += lv * 2; p.qi += lv; p.extraCrit += lv * 0.025; } },
      { id: 'b2', name: '青锋御剑', desc: '每级：灵魂与灵力伤害 +5%、攻速 +4%', apply: (p, lv) => { p.soulBonusMult += lv * 0.05; p.qiBonusMult += lv * 0.05; p.atkSpeedMult *= Math.pow(0.96, lv); } },
      { id: 'b3', name: '御风剑步', desc: '每级：移速 +4%、闪避冷却 -5%', apply: (p, lv) => { p.moveSpeedBonus += lv * 0.04; p.dodgeCdMult *= Math.pow(0.95, lv); } }
    ],
    adv: { id: 'adv', name: '【进阶】人剑合一', crystalCost: 2, daoCost: 120, desc: '开局额外获得【剑气护体 Lv.1】，且暴击额外回复 5 灵力并加快御剑飞剑攒层！', apply: (p) => { p.advFlags.push('sword_adv'); } }
  },
  mage: {
    bases: [
      { id: 'b1', name: '五行灵脉', desc: '每级：初始灵力 +2、自然回灵 +0.8/秒', apply: (p, lv) => { p.qi += lv * 2; p.extraMpRegen += lv * 0.8; } },
      { id: 'b2', name: '元素共鸣', desc: '每级：灵力伤害 +6%、法术冷却 -3%', apply: (p, lv) => { p.qiBonusMult += lv * 0.06; p.extraCdr += lv * 0.03; } },
      { id: 'b3', name: '灵光护身', desc: '每级：初始气血 +14、灵力防御 +6', apply: (p, lv) => { p.metaBonusHp += lv * 14; p.extraQdef += lv * 6; } }
    ],
    adv: { id: 'adv', name: '【进阶】五行相生', crystalCost: 2, daoCost: 120, desc: '开局自动额外获得【掌心雷链 Lv.1】，触发「雷火寂灭」时回复 12% 灵力！', apply: (p) => { p.advFlags.push('mage_adv'); } }
  },
  body: {
    bases: [
      { id: 'b1', name: '金刚锻体', desc: '每级：初始体魄 +2、物理防御 +6', apply: (p, lv) => { p.phy += lv * 2; p.metaBonusPdef += lv * 6; } },
      { id: 'b2', name: '霸体劲力', desc: '每级：物理伤害 +6%、吸血 +1.5%', apply: (p, lv) => { p.physBonusMult += lv * 0.06; p.lifeSteal += lv * 0.015; } },
      { id: 'b3', name: '以灵养体', desc: '每级：自然回灵 +0.6/秒、神魂防御 +5', apply: (p, lv) => { p.extraMpRegen += lv * 0.6; p.metaBonusSdef += lv * 5; } }
    ],
    adv: { id: 'adv', name: '【进阶】不坏金身', crystalCost: 2, daoCost: 120, desc: '开局额外自带【神行炼体步 Lv.1】，有护盾存在时全伤害 +18%！', apply: (p) => { p.advFlags.push('body_adv'); } }
  },
  talisman: {
    bases: [
      { id: 'b1', name: '朱砂绘灵', desc: '每级：灵力 +2、魂力 +1、冷却 -3%', apply: (p, lv) => { p.qi += lv * 2; p.soul += lv; p.extraCdr += lv * 0.03; } },
      { id: 'b2', name: '符火连绵', desc: '每级：灵力伤害 +6%、射程 +5%', apply: (p, lv) => { p.qiBonusMult += lv * 0.06; p.rangeMult += lv * 0.05; } },
      { id: 'b3', name: '轻身符韵', desc: '每级：移速 +5%、自然回灵 +0.7/秒', apply: (p, lv) => { p.moveSpeedBonus += lv * 0.05; p.extraMpRegen += lv * 0.7; } }
    ],
    adv: { id: 'adv', name: '【进阶】万符归宗', crystalCost: 2, daoCost: 120, desc: '开局自动额外获得【轻身神行符 Lv.1】，符修法术耗灵 -20%！', apply: (p) => { p.advFlags.push('talisman_adv'); } }
  },
  array: {
    bases: [
      { id: 'b1', name: '阵眼稳固', desc: '每级：魂力 +3、气血 +14', apply: (p, lv) => { p.soul += lv * 3; p.metaBonusHp += lv * 14; } },
      { id: 'b2', name: '八卦镇魂', desc: '每级：灵魂伤害 +7%、阵法范围 +6%', apply: (p, lv) => { p.soulBonusMult += lv * 0.07; p.rangeMult += lv * 0.06; } },
      { id: 'b3', name: '聚灵阵基', desc: '每级：自然回灵 +0.9/秒、魂防 +6', apply: (p, lv) => { p.extraMpRegen += lv * 0.9; p.metaBonusSdef += lv * 6; } }
    ],
    adv: { id: 'adv', name: '【进阶】周天星斗阵', crystalCost: 2, daoCost: 120, desc: '开局自带【灵泉回春阵 Lv.1】，且阵法每命中敌人回复 2 点灵力！', apply: (p) => { p.advFlags.push('array_adv'); } }
  },
  alchemy: {
    bases: [
      { id: 'b1', name: '药体长生', desc: '每级：体魄 +2、气血 +18', apply: (p, lv) => { p.phy += lv * 2; p.metaBonusHp += lv * 18; } },
      { id: 'b2', name: '万毒淬火', desc: '每级：全伤害 +5%、无视抗性 +4%', apply: (p, lv) => { p.damageMult += lv * 0.05; p.resPen += lv * 0.04; } },
      { id: 'b3', name: '妙手凝丹', desc: '每级：自然回灵 +0.7/秒、灵石掉落 +10%', apply: (p, lv) => { p.extraMpRegen += lv * 0.7; p.stoneBonus += lv * 0.1; } }
    ],
    adv: { id: 'adv', name: '【进阶】九转丹尊', crystalCost: 2, daoCost: 120, desc: '开局必带 2 颗随机高阶丹药，且击杀每 18 名妖兽自动凝聚 1 颗快捷丹药！', apply: (p) => { p.advFlags.push('alchemy_adv'); } }
  },
  dual_body_qi: {
    bases: [
      { id: 'b1', name: '体法共鸣', desc: '每级：体魄 +2、灵力 +2', apply: (p, lv) => { p.phy += lv * 2; p.qi += lv * 2; } },
      { id: 'b2', name: '镇魂补缺', desc: '每级：魂力 +2、神魂防御 +7（补双修短板！）', apply: (p, lv) => { p.soul += lv * 2; p.metaBonusSdef += lv * 7; } },
      { id: 'b3', name: '双丹运转', desc: '每级：物理与灵力伤害 +5%、冷却 -3%', apply: (p, lv) => { p.physBonusMult += lv * 0.05; p.qiBonusMult += lv * 0.05; p.extraCdr += lv * 0.03; } }
    ],
    adv: { id: 'adv', name: '【进阶】混沌双修圣体', crystalCost: 3, daoCost: 150, desc: '开局额外自带【炎罡重拳 Lv.1】，且【法催体】近战增伤提升至 +50%！', apply: (p) => { p.advFlags.push('dual_adv'); } }
  },
  dual_sword_talisman: {
    bases: [
      { id: 'b1', name: '剑符同源', desc: '每级：魂力 +2、灵力 +2', apply: (p, lv) => { p.soul += lv * 2; p.qi += lv * 2; } },
      { id: 'b2', name: '御剑破防', desc: '每级：暴击率 +3%、暴击伤害 +10%', apply: (p, lv) => { p.extraCrit += lv * 0.03; p.critMult += lv * 0.10; } },
      { id: 'b3', name: '护身剑符', desc: '每级：气血 +20、物防 +5（补玻璃大炮短板！）', apply: (p, lv) => { p.metaBonusHp += lv * 20; p.metaBonusPdef += lv * 5; } }
    ],
    adv: { id: 'adv', name: '【进阶】诛仙符剑诀', crystalCost: 3, daoCost: 150, desc: '开局自带【引雷符 Lv.1】，暴击有 30% 概率免费引爆短距感电符！', apply: (p) => { p.advFlags.push('sword_tal_adv'); } }
  },
  soul_reaper: {
    bases: [
      { id: 'b1', name: '九幽冥魂', desc: '每级：魂力 +3、魂防 +6', apply: (p, lv) => { p.soul += lv * 3; p.metaBonusSdef += lv * 6; } },
      { id: 'b2', name: '蚀魂断魄', desc: '每级：灵魂伤害 +7%、无视抗性 +5%', apply: (p, lv) => { p.soulBonusMult += lv * 0.07; p.resPen += lv * 0.05; } },
      { id: 'b3', name: '幽影鬼步', desc: '每级：移速 +5%、闪避冷却 -6%', apply: (p, lv) => { p.moveSpeedBonus += lv * 0.05; p.dodgeCdMult *= Math.pow(0.94, lv); } }
    ],
    adv: { id: 'adv', name: '【进阶】万魂噬主', crystalCost: 3, daoCost: 150, desc: '开局自带【斩魂剑芒 Lv.1】，击杀带【蚀魂】的敌人回复 5% 气血与 10 灵力！', apply: (p) => { p.advFlags.push('soul_adv'); } }
  }
};

// ==================== 闯关掉落的【大道词条】（用于极道职业融合！） ====================
const FUSION_AFFIXES = [
  { id: 'aff_sword_thunder', name: '剑意引雷', quality: 'gold',    desc: '所有灵魂与物理暴击 35% 概率附加【感电】并引爆灼烧！', apply: (p) => { p.fusionFlags.push('sword_thunder'); } },
  { id: 'aff_blood_mana',    name: '血气化灵', quality: 'purple',  desc: '最大气血 +20%，自然回灵 +2.5/秒，受击时回复 18 灵力！', apply: (p) => { p.metaBonusHp += 45; p.extraMpRegen += 2.5; p.fusionFlags.push('blood_mana'); } },
  { id: 'aff_soul_melee',    name: '极道重剑', quality: 'orange',  desc: '近战武器伤害额外获得魂力 +20% 增幅，且全三维 +3！', apply: (p) => { p.phy += 3; p.qi += 3; p.soul += 3; p.physBonusMult += 0.20; p.soulBonusMult += 0.15; } },
  { id: 'aff_poison_soul',   name: '毒魂共鸣', quality: 'purple',  desc: '三系无视 18% 抗性，暴击率 +10%，攻击附加【蚀魂】概率！', apply: (p) => { p.resPen += 0.18; p.extraCrit += 0.10; p.fusionFlags.push('poison_soul'); } },
  { id: 'aff_array_swift',   name: '瞬步布阵', quality: 'blue',    desc: '移速 +18%，闪避冷却 -18%，每次闪避自动恢复 10 灵力与 10% 护盾！', apply: (p) => { p.moveSpeedBonus += 0.18; p.dodgeCdMult *= 0.82; p.dodgeShield = true; } },
  { id: 'aff_ice_fire',      name: '冰火双生', quality: 'gold',    desc: '灵力伤害 +25%、冷却 -10%，普攻 25% 概率附加【灼烧】！', apply: (p) => { p.qiBonusMult += 0.25; p.extraCdr += 0.10; p.fusionFlags.push('ice_fire'); } },
  { id: 'aff_immortal_dao',  name: '太初极道', quality: 'rainbow', desc: '【至宝词条】全三维 +5、全伤 +18%、吸血 +5%，开局自带 1 颗回春丹！', apply: (p) => { p.phy += 5; p.qi += 5; p.soul += 5; p.damageMult += 0.18; p.lifeSteal += 0.05; if (p.elixirs.length < 3) p.elixirs.push('heal'); } }
];

// ==================== 大招分支（仅大境界晋升时升级/切换） ====================
const ULT_BRANCHES = {
  sword_a:   { id: 'sword_a',   path: 'sword',               name: '万剑归宗',   branch: '范围爆发流', dmgSplit: { soul: 0.60, qi: 0.40 }, desc: '115px 内倾泻暴雨神识飞剑（魂60%+灵40%）并附加【蚀魂】。' },
  sword_b:   { id: 'sword_b',   path: 'sword',               name: '一剑破万法', branch: '单体破Boss', dmgSplit: { soul: 0.60, qi: 0.40 }, desc: '极速贯通斩击，对 Boss 造成超高倍率魂灵破防真伤！' },
  sword_c:   { id: 'sword_c',   path: 'sword',               name: '青莲剑域',   branch: '持续领域流', dmgSplit: { soul: 0.60, qi: 0.40 }, desc: '展开 6 秒魂灵护身剑域，高频斩杀近敌并缩短闪避冷却 40%。' },

  mage_a:    { id: 'mage_a',    path: 'mage',                name: '九天雷火劫', branch: '雷火引爆流', dmgSplit: { qi: 0.75, soul: 0.25 }, desc: '115px 连降雷火天柱（灵75%+魂25%），直接引爆全场【灼烧】与【感电】！' },
  mage_b:    { id: 'mage_b',    path: 'mage',                name: '太阴玄冰界', branch: '冰封控场流', dmgSplit: { qi: 0.75, soul: 0.25 }, desc: '125px 极寒冰爆强减速，冻结目标承受灵力伤害 +35%！' },
  mage_c:    { id: 'mage_c',    path: 'mage',                name: '周天聚灵阵', branch: '零耗蓝炮台', dmgSplit: { qi: 0.75, soul: 0.25 }, desc: '8 秒内所有法术【零耗灵力 + 冷却减半】并瞬回 50% 灵力！' },

  talisman_a:{ id: 'talisman_a',path: 'talisman',            name: '万符天雷爆', branch: '符印连爆流', dmgSplit: { qi: 0.55, soul: 0.45 }, desc: '引爆 120px 内所有符印并造成灵55%+魂45%连环轰炸！' },
  talisman_b:{ id: 'talisman_b',path: 'talisman',            name: '镇魂封神符', branch: '破Boss蚀魂', dmgSplit: { soul: 0.55, qi: 0.45 }, desc: '贴出巨型镇魂符，对 Boss 造成高额魂灵重创并【蚀魂+感电】！' },
  talisman_c:{ id: 'talisman_c',path: 'talisman',            name: '太乙神符海', branch: '零耗叠符流', dmgSplit: { qi: 0.55, soul: 0.45 }, desc: '8 秒内所有法术零耗灵、冷却减半并瞬回 50% 灵力，疯狂叠符连爆！' },

  body_a:    { id: 'body_a',    path: 'body',                name: '法天象地',   branch: '巨化霸体流', dmgSplit: { phys: 0.70, qi: 0.30 }, desc: '巨化霸体 6 秒，免伤 40%、普攻范围+30% 并爆发物灵罡气震击！' },
  body_b:    { id: 'body_b',    path: 'body',                name: '崩天破岳拳', branch: '单体震杀流', dmgSplit: { phys: 0.70, qi: 0.30 }, desc: '毁天灭地罡气重拳（物70%+灵30%），击碎目标物防并巨额爆发！' },
  body_c:    { id: 'body_c',    path: 'body',                name: '不灭血海',   branch: '吸血反震流', dmgSplit: { phys: 0.70, qi: 0.30 }, desc: '7 秒气血罡气领域，吸血 +18% 并持续震伤周围敌人！' },

  array_a:   { id: 'array_a',   path: 'array',               name: '九宫八卦杀阵', branch: '大阵绞杀流', dmgSplit: { soul: 0.55, qi: 0.45 }, desc: '展开 7 秒魂灵八卦杀阵（魂55%+灵45%），持续绞杀并回复护盾！' },
  array_b:   { id: 'array_b',   path: 'array',               name: '四象封魔阵',   branch: '封魔破抗流', dmgSplit: { soul: 0.55, qi: 0.45 }, desc: '大范围封魔镇压，施加【蚀魂+减速】双重削弱！' },
  array_c:   { id: 'array_c',   path: 'array',               name: '先天回春大阵', branch: '绝对续航流', dmgSplit: { soul: 0.55, qi: 0.45 }, desc: '瞬回 45% 气血与 60% 灵力，6 秒内三防 +40%！' },

  alchemy_a: { id: 'alchemy_a', path: 'alchemy',             name: '万毒焚天炉',   branch: '丹毒爆发流', dmgSplit: { qi: 0.60, phys: 0.40 }, desc: '引爆范围剧毒与药火（灵60%+物40%），同时免费凝聚 1 颗随机快捷丹药！' },
  alchemy_b: { id: 'alchemy_b', path: 'alchemy',             name: '九转还魂丹雨', branch: '不死续航流', dmgSplit: { qi: 0.60, phys: 0.40 }, desc: '瞬间回满 55% 气血、清除减益并在 8 秒内法术零耗蓝！' },
  alchemy_c: { id: 'alchemy_c', path: 'alchemy',             name: '蚀骨化魔烟',   branch: '全抗粉碎流', dmgSplit: { qi: 0.60, phys: 0.40 }, desc: '9 秒内自身破抗 +40%、暴击 +25% 并触发丹气爆发！' },

  dual_a:    { id: 'dual_a',    path: 'dual_body_qi',        name: '体法崩灭',   branch: '双系瞬爆流', dmgSplit: { phys: 0.50, qi: 0.50 }, desc: '物理+灵力双重爆破，瞬回 25% 气血与 40% 灵力！' },
  dual_b:    { id: 'dual_b',    path: 'dual_body_qi',        name: '混沌雷罡体', branch: '雷电霸体流', dmgSplit: { phys: 0.50, qi: 0.50 }, desc: '6 秒雷罡霸体：移速+30%、物防+30%、周身持续落雷！' },
  dual_c:    { id: 'dual_c',    path: 'dual_body_qi',        name: '阴阳双相',   branch: '零耗协同流', dmgSplit: { phys: 0.50, qi: 0.50 }, desc: '8 秒内法术零耗蓝且每次近战触发体法震荡波！' },

  soul_a:    { id: 'soul_a',    path: 'soul_reaper',         name: '百鬼夜行噬', branch: '魂潮爆发流', dmgSplit: { soul: 0.85, qi: 0.15 }, desc: '115px 释放九幽冥魂吞噬群敌（魂85%+灵15%），附加蚀魂并大额回灵！' },
  soul_b:    { id: 'soul_b',    path: 'soul_reaper',         name: '灭神一指',   branch: '单体斩魂流', dmgSplit: { soul: 0.85, qi: 0.15 }, desc: '无视大部分抗性，对单个高血 Boss 造成毁灭灵魂打击！' },
  soul_c:    { id: 'soul_c',    path: 'soul_reaper',         name: '冥域降临',   branch: '暴击真眼流', dmgSplit: { soul: 0.85, qi: 0.15 }, desc: '9 秒内无视 40% 抗性、暴击率 +25%、瞬回 40% 灵力！' }
};

// ==================== 全量扩充技能库（平衡蓝耗，让灵力条真实波动，靠普攻/仙坊回灵法宝续航！） ====================
const SPELLS = {
  // 通用池
  gen_sweep:       { id: 'gen_sweep',       kind: 'attack', universal: true,  paths: ['all'], dmgType: 'phys', status: 'armor_break', mpCost: 6,  evolutions: ['破风横扫','裂空重斩','断岳崩云斩','斩天灭地弧'], baseCd: 2.2,  optRange: 46, maxRange: 50, maxTargets: 3, desc: '[物理·近战·耗6灵] 横扫最近敌（上限3敌）并破甲。', ruleHint: '近距50px | 耗6灵' },
  gen_qi_bolt:     { id: 'gen_qi_bolt',     kind: 'attack', universal: true,  paths: ['all'], dmgType: 'qi',                          mpCost: 6,  evolutions: ['基础灵弹','连珠灵罡弹','太乙星灵矢','九天混元弹'], baseCd: 1.8,  optRange: 105, maxRange: 148, maxTargets: 1, desc: '[灵力·远程·耗6灵] 发射精准灵弹（不抢占高耗法术蓝量）。', ruleHint: '射程148px | 耗6灵' },
  gen_soul_needle: { id: 'gen_soul_needle', kind: 'attack', universal: true,  paths: ['all'], dmgType: 'soul', status: 'soul_rot',    mpCost: 8,  evolutions: ['凝魂针','碎魄神针','九幽诛魂刺','太古灭神钉'], baseCd: 2.0,  optRange: 98, maxRange: 138, maxTargets: 2, desc: '[灵魂·穿透·耗8灵] 专克重甲并附加【蚀魂】。', ruleHint: '射程138px | 耗8灵' },
  gen_haste:       { id: 'gen_haste',       kind: 'buff',   universal: true,  paths: ['all'], dmgType: 'qi',   buffId: 'speed', buffDur: 4.0, mpCost: 11, evolutions: ['疾风行','御风缩地步','咫尺天涯步','缩地成寸诀'], baseCd: 7.0, desc: '[通用辅助·耗11灵] 4秒移速 +22%。', ruleHint: '耗11灵 → 移速+22%' },
  gen_heal:        { id: 'gen_heal',        kind: 'buff',   universal: true,  paths: ['all'], dmgType: 'qi',   buffId: 'heal',  mpCost: 14, evolutions: ['基础吐纳术','生机回春诀','青木长生诀','不死还魂术'], baseCd: 8.0, desc: '[通用辅助·耗14灵] 直接回复 12%~18% 最大气血！', ruleHint: '耗14灵 → 回血' },
  gen_calm:        { id: 'gen_calm',        kind: 'buff',   universal: true,  paths: ['all'], dmgType: 'soul', buffId: 'soul_def', buffDur: 5.0, mpCost: 12, evolutions: ['清心宁神诀','冰心镇魂诀','太上忘情诀','道心不染诀'], baseCd: 7.5, desc: '[通用辅助·耗12灵] 5秒神魂防御 +40%！', ruleHint: '耗12灵 → 魂防+40%' },

  // 法修 / 符修 五行雷冰池 + 辅助
  ex_fireball:        { id: 'ex_fireball',        kind: 'attack', universal: false, paths: ['mage','talisman','dual_body_qi'], dmgType: 'qi', status: 'burn', mpCost: 10, evolutions: ['爆炎火球','三昧赤炎弹','南明离火球','大日金乌球'], baseCd: 1.85, optRange: 105, maxRange: 145, aoeR: 26, maxTargets: 3, desc: '[火系·耗10灵] 命中赤焰爆炸并【灼烧】（遇雷引爆雷火寂灭）。', ruleHint: '火系灼烧 | 耗10灵' },
  ex_thunder_rune:    { id: 'ex_thunder_rune',    kind: 'attack', universal: false, paths: ['talisman','mage','dual_body_qi','dual_sword_talisman'], dmgType: 'qi', status: 'shock', mpCost: 13, evolutions: ['引雷符','紫霄神雷符','都天雷印','混沌灭世雷'], baseCd: 2.2, optRange: 118, maxRange: 140, aoeR: 27, maxTargets: 3, desc: '[雷系·耗13灵] 紫电落雷【感电】并引爆灼烧！', ruleHint: '雷火连爆 | 耗13灵' },
  ex_chain_lightning: { id: 'ex_chain_lightning', kind: 'attack', universal: false, paths: ['mage','talisman'], dmgType: 'qi', status: 'shock', mpCost: 12, evolutions: ['掌心雷链','五雷奔电链','九霄狂雷网','太虚紫电劫'], baseCd: 2.05, optRange: 100, maxRange: 130, maxTargets: 3, desc: '[雷系·耗12灵] 130px内连跳3敌并感电！', ruleHint: '3连跳电弧 | 耗12灵' },
  ex_ice_fan:         { id: 'ex_ice_fan',         kind: 'attack', universal: false, paths: ['mage','talisman'], dmgType: 'qi', mpCost: 10, evolutions: ['玄冰扇符','寒霜裂冰扇','玄冥极寒刺','太阴冰魄雨'], baseCd: 2.05, optRange: 95, maxRange: 135, maxTargets: 3, desc: '[冰系·耗10灵] 扇形3枚减速寒冰锥。', ruleHint: '冰系减速 | 耗10灵' },
  ex_frost_ring:      { id: 'ex_frost_ring',      kind: 'attack', universal: false, paths: ['mage','dual_body_qi'], dmgType: 'qi', mpCost: 12, evolutions: ['寒霜冰环','玄冰拒敌环','极寒冻土域','绝对零度界'], baseCd: 2.8, optRange: 56, maxRange: 56, aoeR: 56, maxTargets: 5, desc: '[冰系近身·耗12灵] 周身56px推开并强减速贴脸敌人！', ruleHint: '防贴脸控场 | 耗12灵' },
  ex_wind_blade:      { id: 'ex_wind_blade',      kind: 'attack', universal: false, paths: ['mage','talisman'], dmgType: 'qi', mpCost: 8, evolutions: ['青冥风刃','裂空罡风刃','九天扶摇刃','混沌风劫斩'], baseCd: 1.65, optRange: 110, maxRange: 155, maxTargets: 2, desc: '[风系·耗8灵] 低耗高频翠风刃。', ruleHint: '风系高频 | 耗8灵' },
  ex_earth_meteor:    { id: 'ex_earth_meteor',    kind: 'attack', universal: false, paths: ['mage'], dmgType: 'qi', status: 'armor_break', mpCost: 15, evolutions: ['厚土陨石','搬山镇岳陨','太古星辰坠','玄黄天倾坠'], baseCd: 2.8, optRange: 105, maxRange: 130, aoeR: 34, maxTargets: 4, desc: '[土系灵法·耗15灵] 砸落岩棕巨石造成灵力震爆与破甲！', ruleHint: '土系灵法 | 耗15灵' },
  ex_metal_spike:     { id: 'ex_metal_spike',     kind: 'attack', universal: false, paths: ['mage'], dmgType: 'qi', mpCost: 9, evolutions: ['庚金锐锋锥','白虎破甲锥','太白庚金枪','先天金煞剑'], baseCd: 1.75, optRange: 105, maxRange: 145, maxTargets: 2, desc: '[金系灵法·耗9灵] 极速亮金灵锥穿透攻击！', ruleHint: '金系灵法 | 耗9灵' },
  ex_mage_swift:      { id: 'ex_mage_swift',      kind: 'buff',   universal: false, paths: ['talisman','mage','dual_sword_talisman'], dmgType: 'qi', buffId: 'mage_swift', buffDur: 4.5, mpCost: 11, evolutions: ['轻身神行符','御风雷步符','缩地灵虚符','一步登仙符'], baseCd: 6.5, desc: '[符/法辅助·耗11灵] 4.5秒移速 +32% 且灵防 +25%！', ruleHint: '耗11灵 → 高速+灵防' },
  ex_mage_shield:     { id: 'ex_mage_shield',     kind: 'buff',   universal: false, paths: ['talisman','mage'], dmgType: 'qi', buffId: 'qi_shield', buffDur: 5.0, mpCost: 14, evolutions: ['玄光灵盾符','太清玉光障','八卦乾坤盾','鸿蒙灵罩符'], baseCd: 7.0, desc: '[符/法辅助·耗14灵] 凝聚厚重灵盾并三防 +15%。', ruleHint: '耗14灵 → 高额灵盾' },

  // 剑修（魂60% + 灵40%！） & 剑符双绝
  ex_flying_sword: { id: 'ex_flying_sword', kind: 'attack', universal: false, paths: ['sword','dual_sword_talisman'], dmgType: 'soul', mpCost: 9, evolutions: ['御剑术','青莲御剑诀','太虚分光剑','诛仙流光阵'], baseCd: 1.75, optRange: 108, maxRange: 150, maxTargets: 2, desc: '[灵魂·追踪·耗9灵] 神识驭飞剑追踪斩杀150px内敌并积攒御剑层数！', ruleHint: '魂伤追踪 | 耗9灵' },
  ex_sword_orbit:  { id: 'ex_sword_orbit',  kind: 'attack', universal: false, paths: ['sword','dual_sword_talisman'], dmgType: 'qi',   passiveOrbit: true, mpCost: 0, evolutions: ['剑气护体','周天剑轮','北斗七星环','太极剑域'], baseCd: 0.1, optRange: 34, maxRange: 34, maxTargets: 2, desc: '[灵力·被动环绕] 贴身34px灵剑气环（0耗灵）。', ruleHint: '灵伤环绕 | 0耗灵' },
  ex_soul_slash:   { id: 'ex_soul_slash',   kind: 'attack', universal: false, paths: ['soul_reaper'], dmgType: 'soul', status: 'soul_rot', mpCost: 12, evolutions: ['斩魂冥芒','灭魄幽虹斩','九幽断魂芒','太古斩神刃'], baseCd: 2.1, optRange: 100, maxRange: 135, maxTargets: 3, desc: '[灵魂·穿透·耗12灵] 魂修专属高暴击冥魂穿透斩并【蚀魂】！', ruleHint: '魂伤蚀魂 | 耗12灵' },
  ex_sword_rain:   { id: 'ex_sword_rain',   kind: 'attack', universal: false, paths: ['sword','dual_sword_talisman'], dmgType: 'qi',   status: 'armor_break', mpCost: 11, evolutions: ['剑雨连刺','暴雨梨花剑','千锋裂空刺','无量破军剑'], baseCd: 1.95, optRange: 95, maxRange: 130, maxTargets: 3, desc: '[灵力·扇形·耗11灵] 扇形3道灵剑气斩击并叠加破甲！', ruleHint: '灵伤剑雨 | 耗11灵' },
  ex_sword_step:   { id: 'ex_sword_step',   kind: 'buff',   universal: false, paths: ['sword','dual_sword_talisman'], dmgType: 'soul', buffId: 'sword_step', buffDur: 4.5, mpCost: 11, evolutions: ['御风剑步','流光踏剑步','御剑逐月步','剑影无踪步'], baseCd: 6.5, desc: '[剑修辅助·耗11灵] 4.5秒移速+25%、闪避CD-30%并扩极限窗！', ruleHint: '耗11灵 → 移速+闪避' },
  ex_sword_focus:  { id: 'ex_sword_focus',  kind: 'buff',   universal: false, paths: ['sword'], dmgType: 'soul', buffId: 'sword_focus', buffDur: 5.0, mpCost: 14, evolutions: ['剑心凝神诀','剑意通明诀','人剑合一诀','无上剑心诀'], baseCd: 8.0, desc: '[剑修辅助·耗14灵] 5秒暴击+20%、攻速+18%、魂防+25%！', ruleHint: '耗14灵 → 暴击+攻速' },

  // 体修（物70%+灵30%罡气！） & 体法双修
  ex_earth_quake: { id: 'ex_earth_quake', kind: 'attack', universal: false, paths: ['body','dual_body_qi'], dmgType: 'phys', dmgSplit: { phys: 0.70, qi: 0.30 }, status: 'armor_break', mpCost: 5, evolutions: ['崩山震','裂岳碎星震','搬山覆海劲','盘古开天震'], baseCd: 2.3, optRange: 52, maxRange: 52, aoeR: 52, maxTargets: 4, desc: '[物70%+灵30%·仅耗5灵] 52px罡气震荡波击退并破甲。', ruleHint: '近距破甲 | 耗5灵' },
  ex_heavy_stomp: { id: 'ex_heavy_stomp', kind: 'attack', universal: false, paths: ['body'], dmgType: 'phys', dmgSplit: { phys: 0.70, qi: 0.30 }, status: 'armor_break', mpCost: 6, evolutions: ['裂地重踏','震岳崩地踏','巨灵碎空踏','镇海翻天踏'], baseCd: 2.5, optRange: 60, maxRange: 60, aoeR: 38, maxTargets: 4, desc: '[物70%+灵30%·耗6灵] 前方罡气重踏高伤破甲。', ruleHint: '前方重击 | 耗6灵' },
  ex_blood_spin:  { id: 'ex_blood_spin',  kind: 'attack', universal: false, paths: ['body'], dmgType: 'phys', dmgSplit: { phys: 0.70, qi: 0.30 }, mpCost: 7, evolutions: ['血煞旋风斩','狂血裂空旋','修罗血刃轮','不灭战神旋'], baseCd: 2.6, optRange: 48, maxRange: 48, aoeR: 48, maxTargets: 4, desc: '[物70%+灵30%·耗7灵] 周身气血旋风命中回血。', ruleHint: '近身带吸血 | 耗7灵' },
  ex_body_armor:  { id: 'ex_body_armor',  kind: 'buff',   universal: false, paths: ['body'], dmgType: 'phys', buffId: 'body_armor', buffDur: 5.5, mpCost: 12, evolutions: ['灵罡护体诀','金刚不坏诀','玄武镇岳甲','混沌圣体诀'], baseCd: 7.0, desc: '[体修辅助·耗12灵] 5.5秒物防+45%、灵防+25%并叠厚重护盾！', ruleHint: '耗12灵 → 大幅加防+盾' },
  ex_body_sprint: { id: 'ex_body_sprint', kind: 'buff',   universal: false, paths: ['body'], dmgType: 'phys', buffId: 'body_sprint', buffDur: 4.5, mpCost: 10, evolutions: ['神行炼体步','缩地蛮牛冲','追风撼岳步','神魔踏天步'], baseCd: 6.5, desc: '[体修辅助·耗10灵] 4.5秒移速+32%且近战伤害+20%！', ruleHint: '耗10灵 → 移速+32%' },
  ex_body_heal:   { id: 'ex_body_heal',   kind: 'buff',   universal: false, paths: ['body'], dmgType: 'phys', buffId: 'body_heal', mpCost: 14, evolutions: ['灵气疗伤诀','血肉重生诀','滴血复元诀','不死真血诀'], baseCd: 7.5, desc: '[体修辅助·耗14灵] 快速回复 22% 最大气血！', ruleHint: '耗14灵 → 回血22%' },
  ex_dual_ring:   { id: 'ex_dual_ring',   kind: 'attack', universal: false, paths: ['dual_body_qi'], dmgType: 'qi', hybridPhys: true, status: 'shock', mpCost: 11, evolutions: ['雷霆炼体诀','阴阳雷罡环','太极体法天轮','混沌双修劫环'], baseCd: 2.15, optRange: 54, maxRange: 54, aoeR: 54, maxTargets: 4, desc: '[物理+灵力·耗11灵] 54px双系雷环附带感电！', ruleHint: '双系感电 | 耗11灵' },
  ex_dual_fist:   { id: 'ex_dual_fist',   kind: 'attack', universal: false, paths: ['dual_body_qi'], dmgType: 'phys', hybridQi: true, status: 'burn', mpCost: 11, evolutions: ['炎罡重拳','离火裂岳拳','焚天真罡拳','混沌赤阳拳'], baseCd: 2.25, optRange: 56, maxRange: 56, aoeR: 34, maxTargets: 3, desc: '[物理+火灵·耗11灵] 爆炎重拳附加灼烧！', ruleHint: '双系灼烧 | 耗11灵' },
  ex_dual_surge:  { id: 'ex_dual_surge',  kind: 'buff',   universal: false, paths: ['dual_body_qi'], dmgType: 'qi', buffId: 'dual_surge', buffDur: 5.5, mpCost: 14, evolutions: ['灵血狂涌诀','阴阳霸体诀','体法归一诀','混沌双修圣诀'], baseCd: 7.5, desc: '[双修辅助·耗14灵] 5.5秒移速+22%、双防+25%并回血14%！', ruleHint: '耗14灵 → 移速+双防+血' },

  // 阵修（魂55%+灵45%）、丹修（灵60%+物40%）、魂修（魂85%+灵15%）
  ex_array_kill:  { id: 'ex_array_kill',  kind: 'attack', universal: false, paths: ['array'], dmgType: 'soul', dmgSplit: { soul: 0.55, qi: 0.45 }, status: 'soul_rot', mpCost: 12, evolutions: ['八卦镇魂阵','九宫噬魂阵','太极两仪魂阵','周天星斗镇魂阵'], baseCd: 2.5, optRange: 100, maxRange: 128, aoeR: 40, maxTargets: 5, desc: '[魂55%+灵45%·持续阵域·耗12灵] 落地生成持续4秒星斗阵域，每秒魂灵绞杀、减速并【蚀魂】！', ruleHint: '持续阵域 | 耗12灵' },
  ex_array_heal:  { id: 'ex_array_heal',  kind: 'buff',   universal: false, paths: ['array'], dmgType: 'soul', buffId: 'body_armor', buffDur: 5.0, mpCost: 13, evolutions: ['灵泉回春阵','青木生灵阵','太乙护道阵','先天不朽阵'], baseCd: 7.2, desc: '[阵修辅助·耗13灵] 护盾+三防提升！', ruleHint: '耗13灵 → 护盾+三防' },
  ex_poison_mist: { id: 'ex_poison_mist', kind: 'attack', universal: false, paths: ['alchemy'], dmgType: 'qi', dmgSplit: { qi: 0.60, phys: 0.40 }, status: 'burn', mpCost: 10, evolutions: ['腐骨丹雾','万毒蚀心烟','碧磷化骨雾','太古瘟毒潮'], baseCd: 2.05, optRange: 95, maxRange: 130, aoeR: 34, maxTargets: 4, desc: '[灵60%+物40%·丹毒·耗10灵] 掷出碧绿丹毒瓶持续腐蚀并削弱抗性！', ruleHint: '丹毒持续伤 | 耗10灵' },
  ex_pill_regen:  { id: 'ex_pill_regen',  kind: 'buff',   universal: false, paths: ['alchemy'], dmgType: 'qi', buffId: 'body_heal', mpCost: 13, evolutions: ['凝丹回春术','九转灵药诀','玉露长生术','不死仙丹诀'], baseCd: 7.2, desc: '[丹修辅助·耗13灵] 耗灵凝药回复 22% 气血！', ruleHint: '耗13灵 → 大额回血' },
  ex_soul_wail:   { id: 'ex_soul_wail',   kind: 'attack', universal: false, paths: ['soul_reaper','array'], dmgType: 'soul', dmgSplit: { soul: 0.85, qi: 0.15 }, status: 'soul_rot', mpCost: 11, evolutions: ['九幽魂啸','百鬼哭魂波','冥河噬魂潮','太古灭魂吟'], baseCd: 2.0, optRange: 64, maxRange: 64, aoeR: 64, maxTargets: 5, desc: '[魂85%+灵15%·耗11灵] 64px冥魂冲击波全体【蚀魂】！', ruleHint: '魂灵AOE | 耗11灵' }
};

const ELIXIRS = {
  heal: { id: 'heal', name: '回春丹', color: '#4ade80', desc: '瞬回 35% 最大气血（可绕过禁自然回血诅咒）' },
  mana: { id: 'mana', name: '聚灵丹', color: '#59c8ff', desc: '瞬回 65% 最大灵力，且 5 秒内法术零耗灵！' },
  calm: { id: 'calm', name: '清心丹', color: '#d58cff', desc: '12 秒内神魂防御 +45%，心魔战救命神丹！' }
};

const STAT_UPGRADES = [
  { id: 'up_phy', name: '洗髓锻骨', badge: '通用·体魄', desc: '体魄 +2（气血 +16、物防 +3.6、物理伤提升），回复 18% 气血。', apply: (p) => { p.phy += 2; p.heal(p.maxHp * 0.18, true); } },
  { id: 'up_qi', name: '纳灵吐息', badge: '通用·灵力', desc: '灵力 +2（灵力上限 +10、灵防 +3、自然回灵与灵伤提升）。', apply: (p) => { p.qi += 2; p.mp = Math.min(p.maxMp, p.mp + 14); } },
  { id: 'up_soul', name: '凝神炼魂', badge: '通用·魂力', desc: '魂力 +2（魂防 +3.6、暴击率、闪避窗口与灵魂伤提升）。', apply: (p) => { p.soul += 2; } },
  { id: 'up_swift', name: '缩地成寸', badge: '通用·身法', desc: '移速 +6%，身法闪避冷却缩短 8%。', apply: (p) => { p.moveSpeedBonus += 0.06; p.dodgeCdMult *= 0.92; } }
];

const EXTREME_REWARDS = {
  10: [
    { id: 'ex10_range', name: '破极·远势贯通', badge: '十层极境', qualityId: 'gold', desc: '有效射程 +18%，超距衰减底线升至 65%！', apply: (p) => { p.rangeMult += 0.18; p.minFalloff = 0.65; } },
    { id: 'ex10_crit', name: '破极·诛心洞察', badge: '十层极境', qualityId: 'gold', desc: '魂力 +6，暴击伤害 +25%。', apply: (p) => { p.soul += 6; p.critMult += 0.25; } },
    { id: 'ex10_titan', name: '破极·霸体真血', badge: '十层极境', qualityId: 'gold', desc: '体魄 +7，吸血 +4%，回复 35% 气血。', apply: (p) => { p.phy += 7; p.lifeSteal += 0.04; p.heal(p.maxHp * 0.35, true); } }
  ],
  11: [
    { id: 'ex11_aura', name: '凝势·护身灵域', badge: '十一层极境', qualityId: 'gold', desc: '开启近身 54px 境界灵域（灵伤+减速），移速 +10%。', apply: (p) => { p.domainLevel += 1; p.moveSpeedBonus += 0.1; } },
    { id: 'ex11_cdr', name: '凝势·灵脉共振', badge: '十一层极境', qualityId: 'gold', desc: '灵力 +7，法术冷却 -12%，自然回灵 +2.5/秒。', apply: (p) => { p.qi += 7; p.extraCdr += 0.12; p.extraMpRegen += 2.5; } },
    { id: 'ex11_shield', name: '凝势·不灭道骨', badge: '十一层极境', qualityId: 'gold', desc: '体魄 +5、魂力 +5，每次闪避获得 14% 生命护盾。', apply: (p) => { p.phy += 5; p.soul += 5; p.dodgeShield = true; } }
  ],
  12: [
    { id: 'ex12_perfect', name: '无瑕极境·天道垂青', badge: '十二层大圆满', qualityId: 'rainbow', desc: '全三维 +6！下一次破大境必结【无瑕极品道果】！', apply: (p) => { p.phy += 6; p.qi += 6; p.soul += 6; p.perfectLayers += 1; p.heal(p.maxHp, true); } },
    { id: 'ex12_pen', name: '无瑕极境·破法真意', badge: '十二层大圆满', qualityId: 'rainbow', desc: '三系无视 18% 抗性，全伤 +15%，铭刻【无瑕道果】！', apply: (p) => { p.resPen += 0.18; p.damageMult += 0.15; p.perfectLayers += 1; p.heal(p.maxHp, true); } },
    { id: 'ex12_soul', name: '无瑕极境·神魂合一', badge: '十二层大圆满', qualityId: 'rainbow', desc: '魂力 +8、体魄 +6，极限闪避反击扩大，铭刻【无瑕道果】！', apply: (p) => { p.soul += 8; p.phy += 6; p.perfectDodgeNova = true; p.perfectLayers += 1; p.heal(p.maxHp, true); } }
  ]
};

// ==================== 天赋神通（职业专属差异化 + 极境突破专属【极道神通】！） ====================
const DIVINE_POWERS = [
  // 职业专属神通（严格对齐 v6 伤害构成，不串职业！）
  { id: 'div_sword_dan',      tier: 'normal', paths: ['sword','dual_sword_talisman'], name: '本命剑丹 · 万剑共鸣', badge: '剑系专属神通', qualityId: 'gold', desc: '每 3 次普攻自动额外迸发 2 道神识追踪子剑（魂伤），且暴击缩短闪避冷却 0.3s、大招威力 +25%！', apply: (p) => { p.divinePowers.push('sword_dan'); p.ultPowerMult += 0.25; p.soul += 6; } },
  { id: 'div_mage_elements',  tier: 'normal', paths: ['mage'],                        name: '五行轮转 · 元素寂灭', badge: '法修专属神通', qualityId: 'gold', desc: '施放任意输出法术时 35% 概率触发免费【雷火连爆】并返还 30% 耗灵，灵力 +8！', apply: (p) => { p.divinePowers.push('mage_elements'); p.qi += 8; p.qiBonusMult += 0.15; } },
  { id: 'div_void_talisman',  tier: 'normal', paths: ['talisman','dual_sword_talisman'], name: '虚空画符 · 步步引爆', badge: '符修专属神通', qualityId: 'gold', desc: '每移动 68px 自动布设 1 枚零耗灵赤炎符阵并给命中敌贴 1 层符印，灵力 +6、魂力 +4！', apply: (p) => { p.divinePowers.push('void_talisman'); p.qi += 6; p.soul += 4; } },
  { id: 'div_immortal_body',  tier: 'normal', paths: ['body','dual_body_qi'],         name: '不灭金身 · 罡气反震', badge: '体修专属神通', qualityId: 'gold', desc: '受击或格挡爆发 64px 罡气反震波（物70%+灵30%）并回复 6% 气血，体魄 +10！', apply: (p) => { p.divinePowers.push('immortal_body'); p.phy += 10; p.physBonusMult += 0.16; p.heal(p.maxHp, true); } },
  { id: 'div_array_star',     tier: 'normal', paths: ['array'],                       name: '周天星斗 · 永续阵域', badge: '阵修专属神通', qualityId: 'gold', desc: '脚下永久展开 72px 星斗阵域：减速 35%、每秒魂55%+灵45%绞杀并持续回灵，魂力 +8！', apply: (p) => { p.divinePowers.push('array_star'); p.soul += 8; p.domainLevel += 2; } },
  { id: 'div_alchemy_toxic',  tier: 'normal', paths: ['alchemy'],                     name: '万毒丹域 · 药尊长生', badge: '丹修专属神通', qualityId: 'gold', desc: '周身 64px 持续散发蚀骨丹毒削弱抗性，且每 14 杀必凝丹、丹气爆发增伤升至 +40%！', apply: (p) => { p.divinePowers.push('alchemy_toxic'); p.qi += 6; p.resPen += 0.15; } },
  { id: 'div_dual_chaos',     tier: 'normal', paths: ['dual_body_qi'],                name: '混沌体法 · 阴阳同爆', badge: '双修专属神通', qualityId: 'gold', desc: '体养法回灵再 +50%，每次触发【法催体】重击引爆 66px 物理+灵力双重冲击波！', apply: (p) => { p.divinePowers.push('dual_chaos'); p.phy += 6; p.qi += 6; } },
  { id: 'div_soul_reap',      tier: 'normal', paths: ['soul_reaper'],                 name: '九幽冥域 · 蚀魂链爆', badge: '魂修专属神通', qualityId: 'gold', desc: '对蚀魂敌人伤害 +40%，击杀带蚀魂的敌人将在其位置引发 58px 灵魂连锁自爆！', apply: (p) => { p.divinePowers.push('soul_reap'); p.soul += 10; p.soulBonusMult += 0.18; } },

  // 通用常规神通
  { id: 'div_res_pen',        tier: 'normal', paths: ['all'], name: '三元归真 · 破抗真诀', badge: '通用大境神通', qualityId: 'purple', desc: '三系无视 20% 抗性，全三维 +4、自然回灵 +2.5/秒！', apply: (p) => { p.divinePowers.push('res_pen'); p.resPen += 0.20; p.phy += 4; p.qi += 4; p.soul += 4; p.extraMpRegen += 2.5; } },
  { id: 'div_shield_guard',   tier: 'normal', paths: ['all'], name: '玄武护道 · 盾锋合一', badge: '通用大境神通', qualityId: 'purple', desc: '每次闪避获得 18% 最大气血护盾，且护盾存在期间全伤 +18%！', apply: (p) => { p.dodgeShield = true; p.divinePowers.push('shield_guard'); p.phy += 4; p.soul += 4; } },

  // ★ 极境（10~12层）突破大境界专属【极道神通】——仅破极境可得，机制与强度质变！
  { id: 'div_ext_annihilate', tier: 'extreme', minLayer: 10, paths: ['all'], name: '★极道·万法寂灭天罚', badge: '极道神通（10层+专属）', qualityId: 'rainbow', desc: '【极境破阶专属】全伤 +35%、暴击率 +15%，每 4 秒自动对最近 3 名敌人降下全系毁灭天罚！', apply: (p) => { p.divinePowers.push('ext_annihilate'); p.damageMult += 0.35; p.extraCrit += 0.15; } },
  { id: 'div_ext_chaos_body', tier: 'extreme', minLayer: 10, paths: ['all'], name: '★极道·太初混沌圣体', badge: '极道神通（10层+专属）', qualityId: 'rainbow', desc: '【极境破阶专属】全三维 +10、吸血 +8%、每 2 秒自动再生护盾，彻底化身不死战神！', apply: (p) => { p.divinePowers.push('ext_chaos_body'); p.phy += 10; p.qi += 10; p.soul += 10; p.lifeSteal += 0.08; p.heal(p.maxHp, true); } },
  { id: 'div_ext_dao_eye',    tier: 'extreme', minLayer: 11, paths: ['all'], name: '★极道·天道斩灵真眸', badge: '极道神通（11层+专属）', qualityId: 'rainbow', desc: '【十一/十二层极道】无视 38% 敌方全抗、冷却 -18%、暴伤 +45%，所有攻击附带【破甲+蚀魂】！', apply: (p) => { p.divinePowers.push('ext_dao_eye'); p.resPen += 0.38; p.extraCdr += 0.18; p.critMult += 0.45; } }
];

const FORGE_DATA = {
  bases: [ WEAPON_TEMPLATES.iron_saber, WEAPON_TEMPLATES.jade_sword, WEAPON_TEMPLATES.soul_dagger, WEAPON_TEMPLATES.dual_spear, WEAPON_TEMPLATES.mage_staff, WEAPON_TEMPLATES.talisman_brush, WEAPON_TEMPLATES.poison_gourd, WEAPON_TEMPLATES.wind_bow, WEAPON_TEMPLATES.soul_banner, WEAPON_TEMPLATES.shadow_sword, WEAPON_TEMPLATES.star_orb, WEAPON_TEMPLATES.titan_gauntlet, WEAPON_TEMPLATES.thunder_talisman, WEAPON_TEMPLATES.star_compass, WEAPON_TEMPLATES.alchemy_cauldron, WEAPON_TEMPLATES.soul_lantern ],
  materials: [
    { id: 'blood_stone', name: '精血玄铁', color: '#f5b841', dmgBonus: 2, addType: 'phys', bonus: { phy: 2 }, desc: '攻+2，体魄+2，混入物理伤与击杀微回血' },
    { id: 'thunder_wood', name: '雷击灵木', color: '#59c8ff', dmgBonus: 2, addType: 'qi', bonus: { qi: 2 }, desc: '攻+2，灵力+2，混入灵力伤与短距电弧' },
    { id: 'star_iron', name: '太虚魂玉', color: '#d58cff', dmgBonus: 2, addType: 'soul', bonus: { soul: 2 }, desc: '攻+2，魂力+2，混入灵魂伤与 +4% 暴击' }
  ],
  baseRunes: [
    { id: 'calm_soul', name: '清心镇魂纹', rare: false, bonus: { soul: 1 }, special: 'anti_demon', desc: '魂力 +1，神魂防御额外 +12' },
    { id: 'gather_qi', name: '周天聚灵纹', rare: false, bonus: { qi: 1 }, special: 'fast_cd', desc: '灵力 +1，法术冷却 -6%、回灵 +0.8/秒' },
    { id: 'wide_dodge', name: '御风轻身纹', rare: false, bonus: { phy: 1 }, special: 'wide_dodge', desc: '体魄 +1，闪避判定更宽且移速 +6%' },
    { id: 'far_sight', name: '贯虹延距纹', rare: false, bonus: { soul: 1 }, special: 'far_sight', desc: '魂力 +1，武器最佳与最大射程 +14%' }
  ],
  rareRunes: [
    { id: 'rare_pen', name: '破甲真意纹', rare: true, quality: 'purple', bonus: { phy: 2, soul: 1 }, special: 'res_pen', desc: '【限次】三系无视 10% 抗性，体魄+2 魂力+1' },
    { id: 'rare_vamp', name: '噬灵嗜血纹', rare: true, quality: 'orange', bonus: { phy: 2 }, special: 'vamp', desc: '【限次】附带 3% 吸血与武器伤害 +9%' },
    { id: 'rare_thunder', name: '九霄雷弧纹', rare: true, quality: 'gold', bonus: { qi: 3 }, special: 'proc_thunder', desc: '【限次】普攻 18% 概率对 110px 内劈落灵雷' },
    { id: 'rare_soul_crit', name: '裂魂诛心纹', rare: true, quality: 'purple', bonus: { soul: 3 }, special: 'soul_crit', desc: '【限次】魂力 +3，暴击率 +6%、暴伤 +15%' },
    { id: 'rare_chaos', name: '太古极意纹', rare: true, quality: 'red', bonus: { phy: 2, qi: 2, soul: 2 }, special: 'chaos_all', desc: '【极稀有】全三维 +2、射程 +10%、全伤 +8%' }
  ],
  relics: [
    { id: 'blood_curse', name: '嗜血残剑器灵', desc: '武器伤害 +10%（每 6 次普攻失去 1 气血）；熔炼时吸血 +5%' },
    { id: 'thunder_core', name: '上古雷珠碎片', desc: '每 4 次普攻对 115px 内最近敌落一道雷（20×境界倍率）' },
    { id: 'soul_mirror', name: '太古照心镜', desc: '熔炼时魂力 +5；暴击时回复 8% 最大灵力并缩短 0.2 秒闪避冷却' }
  ]
};

// 🏮 云游仙坊商店·可叠加法宝饰品池（替代常规探索：攒灵石一步步叠加变强！）
const SHOP_RELICS = [
  // —— 可叠基础件（slot:'stack'，最多 3 件；每多一件价格 ×1.5）——
  { id: 'sr_mp_jade',    name: '聚灵玉佩',   quality: 'green',  slot: 'stack', maxCopies: 3, equipSlot: 'spirit', price: 68,  desc: '自然回灵 +1.0/秒、最大灵力 +12（可叠 3）', apply: (p) => { p.extraMpRegen += 1.0; p.metaBonusMp += 12; } },
  { id: 'sr_iron_heart', name: '玄铁护心镜', quality: 'green',  slot: 'stack', maxCopies: 3, equipSlot: 'talisman', price: 64,  desc: '最大气血 +22、物理防御 +8，并回 22 气血（可叠 3）', apply: (p) => { p.metaBonusHp += 22; p.metaBonusPdef += 8; p.heal(22, false); } },
  { id: 'sr_wind_boot',  name: '御风灵履',   quality: 'green',  slot: 'stack', maxCopies: 3, equipSlot: 'spirit', price: 72,  desc: '移速 +7%、闪避冷却 −6%（可叠 3）', apply: (p) => { p.moveSpeedBonus += 0.07; p.dodgeCdMult *= 0.94; } },
  { id: 'sr_soul_bell',  name: '镇魂古铃',   quality: 'blue',   slot: 'stack', maxCopies: 3, equipSlot: 'talisman', price: 105, desc: '神魂防御 +12、魂力 +2（可叠 3）', apply: (p) => { p.metaBonusSdef += 12; p.soul += 2; } },

  // —— 构筑件（slot:'build'，每件唯一）——
  { id: 'sr_whetstone',  name: '百炼淬锋石', quality: 'blue',   slot: 'build', maxCopies: 1, equipSlot: 'treasure', price: 115, desc: '全系伤害 +7%、攻速 +5%（构筑·唯一）', apply: (p) => { p.damageMult += 0.07; p.atkSpeedMult *= 0.95; } },
  { id: 'sr_crit_gem',   name: '裂魂晶石',   quality: 'blue',   slot: 'build', maxCopies: 1, equipSlot: 'treasure', price: 120, desc: '暴击率 +5%、暴击伤害 +20%（构筑·唯一）', apply: (p) => { p.extraCrit += 0.05; p.critMult += 0.20; } },
  { id: 'sr_gourd_cd',   name: '青冥聚气壶', quality: 'purple', slot: 'build', maxCopies: 1, equipSlot: 'spirit', price: 165, desc: '法术冷却 −8%、最大灵力 +20、回灵 +1.0/秒（构筑·唯一）', apply: (p) => { p.extraCdr += 0.08; p.metaBonusMp += 20; p.extraMpRegen += 1.0; } },
  { id: 'sr_pen_orb',    name: '破法灵珠',   quality: 'purple', slot: 'build', maxCopies: 1, equipSlot: 'treasure', price: 175, desc: '三系破抗 +7%、全伤害 +6%（构筑·唯一）', apply: (p) => { p.resPen += 0.07; p.damageMult += 0.06; } },
  { id: 'sr_blood_ring', name: '噬血玉扳指', quality: 'orange', slot: 'build', maxCopies: 1, equipSlot: 'treasure', price: 210, desc: '攻击吸血 +2.5%、体魄 +2（构筑·唯一）', apply: (p) => { p.lifeSteal += 0.025; p.phy += 2; } },
  { id: 'sr_dao_fruit',  name: '太初灵果',   quality: 'gold',   slot: 'build', maxCopies: 1, equipSlot: 'treasure', price: 260, desc: '全三维 +3、全伤 +10%，立刻回复 35% 气血与灵力（构筑·唯一）', apply: (p) => { p.phy += 3; p.qi += 3; p.soul += 3; p.damageMult += 0.10; p.heal(p.maxHp * 0.35, false); p.mp = Math.min(p.maxMp, p.mp + p.maxMp * 0.35); } },

  // —— v1.3 新构筑件：都带取舍，改变打法而不是只加数值 ——
  { id: 'sr_mana_ring',   name: '逆灵戒',   quality: 'purple', slot: 'build', maxCopies: 1, equipSlot: 'treasure', price: 155, desc: '法术伤害 +30%，但法术耗灵 +25%（构筑·唯一）', apply: (p) => { p.spellPowerMult *= 1.30; p.spellCostMult *= 1.25; } },
  { id: 'sr_blood_pact',  name: '血契符',   quality: 'orange', slot: 'build', maxCopies: 1, equipSlot: 'talisman', price: 205, desc: '吸血 +8%，但最大气血 −15%（构筑·唯一）', apply: (p) => { p.lifeSteal += 0.08; p.maxHpMult *= 0.85; p.hp = Math.min(p.hp, p.maxHp); } },
  { id: 'sr_shield_seal', name: '盾锋令',   quality: 'purple', slot: 'build', maxCopies: 1, equipSlot: 'talisman', price: 160, desc: '有护盾时全伤 +25%；没有护盾时受到的伤害 +10%（构筑·唯一）', apply: (p) => { p.shieldDamageBonus += 0.25; p.unshieldedVulnerability += 0.10; } },
  { id: 'sr_thunder_stone', name: '雷引石', quality: 'orange', slot: 'build', maxCopies: 1, equipSlot: 'treasure', price: 210, desc: '雷火寂灭伤害 +60%，但最大灵力 −15%（构筑·唯一）', apply: (p) => { p.reactionMult *= 1.60; p.maxMpMult *= 0.85; p.mp = Math.min(p.mp, p.maxMp); } },
  { id: 'sr_wealth_seal', name: '聚宝令',   quality: 'blue',   slot: 'build', maxCopies: 1, equipSlot: 'spirit', price: 135, desc: '每持有 100 灵石，全伤 +2%（最多 +20%）；花掉灵石会变弱（构筑·唯一）', apply: (p) => { p.hasWealthSeal = true; } }
];

// ==================== v1.5：掉落佩饰（12 件）、九职业本命佩、器韵、T3 华服名 ====================
// 与云游仙坊法宝共用 法宝/护符/灵佩 三槽；isAccessory 表示来自掉落、只能通过战斗获得。
const ACCESSORY_DROPS = [
  { id: 'acc_ember_ring',  name: '余烬戒',   quality: 'blue',   equipSlot: 'treasure', isAccessory: true, desc: '「雷火寂灭」伤害 +30%' },
  { id: 'acc_storm_ring',  name: '引雷戒',   quality: 'purple', equipSlot: 'treasure', isAccessory: true, desc: '感电传导概率 +20%、传导伤害 +15%' },
  { id: 'acc_hunt_ring',   name: '贪狼戒',   quality: 'blue',   equipSlot: 'treasure', isAccessory: true, desc: '对满血敌人的伤害 +20%' },
  { id: 'acc_blood_ring',  name: '嗜血戒',   quality: 'orange', equipSlot: 'treasure', isAccessory: true, desc: '击杀回复 3% 最大气血与 4 灵力' },
  { id: 'acc_guard_jade',  name: '护心玉佩', quality: 'green',  equipSlot: 'talisman', isAccessory: true, desc: '生命首次降到 40% 以下时获得 12% 气血护盾（20 秒一次）' },
  { id: 'acc_herb_jade',   name: '青囊玉佩', quality: 'blue',   equipSlot: 'talisman', isAccessory: true, desc: '受到的所有治疗 +25%' },
  { id: 'acc_still_jade',  name: '凝神玉佩', quality: 'blue',   equipSlot: 'talisman', isAccessory: true, desc: '受到的灵魂伤害 −12%' },
  { id: 'acc_frost_jade',  name: '霜心玉佩', quality: 'purple', equipSlot: 'talisman', isAccessory: true, desc: '对减速敌人的灵力伤害 +18%' },
  { id: 'acc_wind_bell',   name: '风铃',     quality: 'green',  equipSlot: 'spirit',   isAccessory: true, desc: '闪避冷却 −10%、移速 +4%' },
  { id: 'acc_wealth_bell', name: '聚财铃',   quality: 'green',  equipSlot: 'spirit',   isAccessory: true, desc: '灵石掉落 +20%' },
  { id: 'acc_soul_bell',   name: '引魂铃',   quality: 'purple', equipSlot: 'spirit',   isAccessory: true, desc: '对带「蚀魂」的敌人伤害 +15%；击杀蚀魂敌人回复 2% 气血' },
  { id: 'acc_swift_bell',  name: '疾魂铃',   quality: 'purple', equipSlot: 'spirit',   isAccessory: true, desc: '法术冷却 −8%，但最大气血 −8%' }
];
// 本命佩：首次完成破境（任意大境界）时按职业获得 1 件；共用三槽，只能本职业（或同一主职业的自创融合）使用。
const CLASS_ACCESSORIES = {
  sword:               { id: 'acc_charm_sword',       name: '青莲剑佩',   quality: 'gold', equipSlot: 'treasure', isAccessory: true, desc: '暴击率 +5%、暴击伤害 +20%' },
  mage:                { id: 'acc_charm_mage',        name: '五行灵佩',   quality: 'gold', equipSlot: 'treasure', isAccessory: true, desc: '法术冷却 −8%、最大灵力 +25' },
  body:                { id: 'acc_charm_body',        name: '不灭护心坠', quality: 'gold', equipSlot: 'talisman', isAccessory: true, desc: '最大气血 +40、物防 +12' },
  talisman:            { id: 'acc_charm_talisman',    name: '天师符眼',   quality: 'gold', equipSlot: 'treasure', isAccessory: true, desc: '暴击率 +4%、全伤 +4%' },
  array:               { id: 'acc_charm_array',       name: '周天星核',   quality: 'gold', equipSlot: 'talisman', isAccessory: true, desc: '魂防 +15、回灵 +1.0/秒' },
  alchemy:             { id: 'acc_charm_alchemy',     name: '百草丹囊',   quality: 'gold', equipSlot: 'talisman', isAccessory: true, desc: '受到的治疗 +15%、最大气血 +25' },
  dual_body_qi:        { id: 'acc_charm_dual_bq',     name: '阴阳扣',     quality: 'gold', equipSlot: 'spirit',   isAccessory: true, desc: '体魄 +3、灵力 +3' },
  dual_sword_talisman: { id: 'acc_charm_dual_st',     name: '双生符',     quality: 'gold', equipSlot: 'treasure', isAccessory: true, desc: '暴击率 +4%、冷却缩减 +4%' },
  soul_reaper:         { id: 'acc_charm_soul',        name: '九幽魂灯',   quality: 'gold', equipSlot: 'spirit',   isAccessory: true, desc: '魂力 +4、魂防 +10' }
};

// 武器「器韵」：随武器生效（黑胚继承基础器胚的器韵），只使用加算属性，换武器即更换。
const WEAPON_RESONANCES = {
  iron_saber:      { name: '厚土', text: '物防 +10、全伤 +4%', stats: { metaBonusPdef: 10, damageMult: 0.04 } },
  jade_sword:      { name: '御风', text: '暴击率 +4%、暴击伤害 +12%', stats: { extraCrit: 0.04, critMult: 0.12 } },
  soul_dagger:     { name: '噬魂', text: '暴击率 +5%、吸血 +1.5%', stats: { extraCrit: 0.05, lifeSteal: 0.015 } },
  dual_spear:      { name: '混元', text: '体魄 +2、灵力 +2', stats: { phy: 2, qi: 2 } },
  mage_staff:      { name: '五行', text: '法术冷却 −5%、最大灵力 +15', stats: { extraCdr: 0.05, metaBonusMp: 15 } },
  talisman_brush:  { name: '符心', text: '暴击率 +3%、冷却缩减 +4%', stats: { extraCrit: 0.03, extraCdr: 0.04 } },
  poison_gourd:    { name: '毒韵', text: '吸血 +2%、最大灵力 +10', stats: { lifeSteal: 0.02, metaBonusMp: 10 } },
  wind_bow:        { name: '风行', text: '移速 +5%、冷却缩减 +3%', stats: { moveSpeedBonus: 0.05, extraCdr: 0.03 } },
  soul_banner:     { name: '星阵', text: '魂防 +8、回灵 +0.6/秒', stats: { metaBonusSdef: 8, extraMpRegen: 0.6 } },
  shadow_sword:    { name: '重势', text: '暴击伤害 +18%、全伤 +4%', stats: { critMult: 0.18, damageMult: 0.04 } },
  star_orb:        { name: '星爆', text: '全伤 +5%、暴击伤害 +10%', stats: { damageMult: 0.05, critMult: 0.10 } },
  titan_gauntlet:  { name: '连击', text: '暴击率 +3%、全伤 +3%', stats: { extraCrit: 0.03, damageMult: 0.03 } },
  thunder_talisman:{ name: '引雷', text: '无视三抗 +5%、暴击率 +2%', stats: { resPen: 0.05, extraCrit: 0.02 } },
  star_compass:    { name: '天机', text: '冷却缩减 +5%、魂力 +2', stats: { extraCdr: 0.05, soul: 2 } },
  alchemy_cauldron:{ name: '丹火', text: '全伤 +6%、暴击率 +2%', stats: { damageMult: 0.06, extraCrit: 0.02 } },
  soul_lantern:    { name: '摄魂', text: '魂力 +3、魂防 +6', stats: { soul: 3, metaBonusSdef: 6 } }
};

// T3 极境华服名（首次用该职业打通登天极境台后解锁；数值 = T2 × 1.25）
const OUTFIT_T3_NAMES = {
  sword: '无瑕', mage: '混元', body: '金刚', talisman: '天师', array: '太古',
  alchemy: '太药', dual_body_qi: '太极', dual_sword_talisman: '诛仙', soul_reaper: '冥狱'
};

// 常规探索已移除并改为【云游仙坊商店】；仅保留九层专属【登天极境台（极境试炼）】（每大境界限入1次）！
const SECRET_REALMS = {
  extreme_climb: { id: 'extreme_climb', name: '登天极境台（极境试炼）', portalColor: '#f5c85b', bgColor: '#1d160b', gridColor: '#362914', onlyLayer9Plus: true, isExtremeClimb: true, duration: 60, targetKills: 13, spawnMult: 0, xpMult: 1.5, stoneMult: 1.2, traitName: '每大境界限入1次 · 职业天道诅咒 + 十三镇碑将', desc: '【每大境界仅限进入1次（破大境重置）！入场施加职业临时灰诅咒（出境即解）+ 13只极境守卫！】每斩1只掉1机缘（10/11/12层需1/3/7枚且拉满本层修为方可进阶）！', rewardHint: '限1次·13守卫' }
};

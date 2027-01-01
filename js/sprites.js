// 程序化像素精灵生成器（12x12 ~ 16x16 复古像素矩阵 + 受击闪白缓存）
const Sprites = (() => {
  const cache = {};

  function buildCanvas(grid, palette, scale = 1, forceColor = null) {
    const h = grid.length;
    const w = grid[0].length;
    const c = document.createElement('canvas');
    c.width = w * scale;
    c.height = h * scale;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < h; y++) {
      const row = grid[y];
      for (let x = 0; x < w; x++) {
        const ch = row[x];
        if (ch === '.' || ch === ' ') continue;
        const col = forceColor || palette[ch];
        if (!col) continue;
        ctx.fillStyle = col;
        ctx.fillRect(x * scale, y * scale, scale, scale);
      }
    }
    return c;
  }

  function register(name, grid, palette) {
    cache[name] = {
      normal: buildCanvas(grid, palette, 1, null),
      white: buildCanvas(grid, palette, 1, '#ffffff')
    };
  }

  // 凡人（粗布衣 + 发髻）
  const HUMAN_GRID = [
    '....hhhh....',
    '...hhhhhh...',
    '...hsssss...',
    '...hseesh...',
    '....ssss....',
    '...ccbbcc...',
    '..cccccccc..',
    '..ccbbbbcc..',
    '...cccccc...',
    '...cc..cc...',
    '...dd..dd...',
    '..dd....dd..'
  ];

  // 修仙者（飘逸仙袍 + 灵冠 + 玉带）
  const CULTIVATOR_GRID = [
    '....gggg....',
    '...hghhgh...',
    '...hsssss...',
    '...hseesh...',
    '....ssss....',
    '..accbbcca..',
    '.aaccccccaa.',
    '.a.cggggc.a.',
    '...cccccc...',
    '..cc.cc.cc..',
    '..cc....cc..',
    '..dd....dd..'
  ];

  // 狼妖（野兽）
  const WOLF_GRID = [
    '.a........a.',
    '.aa......aa.',
    '..aaaaaaaa..',
    '..aaea.eaa..',
    '..aaaaaaaa..',
    '...aaaaaa...',
    '..bbbbbbbb..',
    '.bbbbbbbbbb.',
    '..bb....bb..',
    '..bb....bb..',
    '.dd......dd.',
    '............'
  ];

  // 冲锋猪妖（双獠牙 + 厚背）
  const BOAR_GRID = [
    '............',
    '..bbbbbbbb..',
    '.bbbbbbbbbb.',
    'wbbebbbebbw.',
    'wbbbbbbbbbw.',
    '.bbccccccbb.',
    '.bbbbbbbbbb.',
    '..bbbbbbbb..',
    '..bb.bb.bb..',
    '..dd....dd..',
    '............',
    '............'
  ];

  // 毒蛙/灵蟾（远程吐弹）
  const TOAD_GRID = [
    '............',
    '..ee....ee..',
    '.egge..egge.',
    '.gggggggggg.',
    'gggppppppggg',
    'gggggggggggg',
    '.ggbbbbbbgg.',
    '.gggggggggg.',
    '..gg....gg..',
    '.gg......gg.',
    '............',
    '............'
  ];

  // 上古极境守卫（石碑灵将）
  const ELITE_GRID = [
    '....gggg....',
    '...gssssg...',
    '..gssggssg..',
    '..gseggesg..',
    '..gssssssg..',
    '.ggssssssgg.',
    '.g.sggggs.g.',
    '.g.ssssss.g.',
    '...ssggss...',
    '..sss..sss..',
    '..gg....gg..',
    '............'
  ];

  // 心魔 Boss（暗紫邪气镜像）
  const BOSS_DEMON_GRID = [
    '.p....pp....p.',
    '..pp.pppp.pp..',
    '...pppppppp...',
    '..ppprppprpp..',
    '..pppppppppp..',
    '.appddddddppa.',
    'aappdppppdppaa',
    'a.ppddddddpp.a',
    '..pppppppppp..',
    '..ppp.pp.ppp..',
    '.ppp..pp..ppp.',
    '.pp........pp.'
  ];

  // 雷劫天灵 Boss（九霄雷甲）
  const BOSS_THUNDER_GRID = [
    '.....yyyy.....',
    '...yyccccyy...',
    '..yccyyyyccy..',
    '..ycwccccwcy..',
    '..yccccccccy..',
    '.yyccyyyyccyy.',
    'yy.ccywwycc.yy',
    'y..cccccccc..y',
    '...ccyyyycc...',
    '..ccc.yy.ccc..',
    '.yyc......cyy.',
    '.y..........y.'
  ];

  register('mortal', HUMAN_GRID, {
    h: '#2d2a32', s: '#f0c6a0', e: '#1b1d24', c: '#6c7a89', b: '#434b56', d: '#3d342c'
  });
  register('free_dao', CULTIVATOR_GRID, {
    h: '#1e293b', g: '#93c5fd', s: '#f5d0b0', e: '#14202b', c: '#2563eb', a: '#60a5fa', b: '#e0f2fe', d: '#1e3a8a'
  });
  register('sword', CULTIVATOR_GRID, {
    h: '#1f2937', g: '#5efce8', s: '#f5d0b0', e: '#14202b', c: '#1f6f78', a: '#4de3b2', b: '#e2fff9', d: '#143b42'
  });
  register('talisman', CULTIVATOR_GRID, {
    h: '#261c21', g: '#ffd166', s: '#f5d0b0', e: '#1a1419', c: '#9e3b24', a: '#ff9248', b: '#ffe8b6', d: '#4f1e14'
  });
  register('body', CULTIVATOR_GRID, {
    h: '#2b1e16', g: '#f5c85b', s: '#e6b286', e: '#1c140f', c: '#a16207', a: '#f5b841', b: '#fef08a', d: '#4a2e0b'
  });
  register('dual_body_qi', CULTIVATOR_GRID, {
    h: '#231636', g: '#f5c85b', s: '#f3cfb3', e: '#181024', c: '#6d28d9', a: '#d58cff', b: '#fde047', d: '#3b0764'
  });
  register('mage', CULTIVATOR_GRID, {
    h: '#172554', g: '#38bdf8', s: '#f5d0b0', e: '#0f172a', c: '#1d4ed8', a: '#60a5fa', b: '#bae6fd', d: '#1e3a8a'
  });
  register('array', CULTIVATOR_GRID, {
    h: '#1e1b4b', g: '#a78bfa', s: '#f3cfb3', e: '#0f172a', c: '#4338ca', a: '#818cf8', b: '#fef08a', d: '#312e81'
  });
  register('alchemy', CULTIVATOR_GRID, {
    h: '#14532d', g: '#4ade80', s: '#f3cfb3', e: '#052e16', c: '#15803d', a: '#86efac', b: '#fde047', d: '#14532d'
  });
  register('dual_sword_talisman', CULTIVATOR_GRID, {
    h: '#31102f', g: '#fb923c', s: '#f5d0b0', e: '#1a0a1a', c: '#0f766e', a: '#fb923c', b: '#5efce8', d: '#134e4a'
  });
  register('soul_reaper', CULTIVATOR_GRID, {
    h: '#09090b', g: '#e879f9', s: '#e2e8f0', e: '#ef4444', c: '#3b0764', a: '#c084fc', b: '#f5d0fe', d: '#18181b'
  });
  register('custom_fused', CULTIVATOR_GRID, {
    h: '#090a10', g: '#fef08a', s: '#f5d0b0', e: '#38bdf8', c: '#9333ea', a: '#f5c85b', b: '#5efce8', d: '#1e1b4b'
  });

  // v1.4 服饰二阶（T2）外观：同网格换主色与金边，robe 槽达到 2 阶时在场景中显示。
  register('sword_t2', CULTIVATOR_GRID, { h: '#12312f', g: '#fef3c7', s: '#f5d0b0', e: '#0f2a24', c: '#0f766e', a: '#fef08a', b: '#ffffff', d: '#0b3b34' });
  register('mage_t2', CULTIVATOR_GRID, { h: '#1e1b4b', g: '#fde047', s: '#f5d0b0', e: '#0f172a', c: '#4338ca', a: '#a5b4fc', b: '#e0f2fe', d: '#1e1b4b' });
  register('body_t2', CULTIVATOR_GRID, { h: '#3f2a12', g: '#fff7cc', s: '#e6b286', e: '#1c140f', c: '#b45309', a: '#facc15', b: '#fffbeb', d: '#5b2d0b' });
  register('talisman_t2', CULTIVATOR_GRID, { h: '#2a1626', g: '#fde047', s: '#f5d0b0', e: '#1a1419', c: '#b91c1c', a: '#f97316', b: '#fff7cc', d: '#5b1020' });
  register('array_t2', CULTIVATOR_GRID, { h: '#111a3e', g: '#fde68a', s: '#f3cfb3', e: '#0f172a', c: '#3730a3', a: '#a5b4fc', b: '#fef08a', d: '#1e1b4b' });
  register('alchemy_t2', CULTIVATOR_GRID, { h: '#0f3520', g: '#fde047', s: '#f3cfb3', e: '#052e16', c: '#166534', a: '#86efac', b: '#fef9c3', d: '#0d3b20' });
  register('dual_body_qi_t2', CULTIVATOR_GRID, { h: '#1e1b4b', g: '#fde047', s: '#f3cfb3', e: '#140f24', c: '#7c3aed', a: '#f0abfc', b: '#fff7cc', d: '#2e1065' });
  register('dual_sword_talisman_t2', CULTIVATOR_GRID, { h: '#2a0c24', g: '#fef08a', s: '#f5d0b0', e: '#1a0a1a', c: '#0f766e', a: '#5efce8', b: '#fde047', d: '#134e4a' });
  register('soul_reaper_t2', CULTIVATOR_GRID, { h: '#0b0b12', g: '#fde047', s: '#e2e8f0', e: '#ef4444', c: '#581c87', a: '#d8b4fe', b: '#fae8ff', d: '#1f1235' });

  // v1.5 服饰三阶（极境华服）：白金光边，袍达到 3 阶时显示。
  register('sword_t3', CULTIVATOR_GRID, { h: '#0b2b29', g: '#fffbe6', s: '#f5d0b0', e: '#0b2420', c: '#0d9488', a: '#fff3b0', b: '#ffffff', d: '#0b3b34' });
  register('mage_t3', CULTIVATOR_GRID, { h: '#1e1b4b', g: '#fff7cc', s: '#f5d0b0', e: '#0f172a', c: '#6366f1', a: '#e0e7ff', b: '#fffbe6', d: '#312e81' });
  register('body_t3', CULTIVATOR_GRID, { h: '#4a2e0b', g: '#fffbe6', s: '#e6b286', e: '#1c140f', c: '#d97706', a: '#fde68a', b: '#fffbe6', d: '#78350f' });
  register('talisman_t3', CULTIVATOR_GRID, { h: '#2a1626', g: '#fff7cc', s: '#f5d0b0', e: '#1a1419', c: '#dc2626', a: '#fbbf24', b: '#fffbe6', d: '#7f1d1d' });
  register('array_t3', CULTIVATOR_GRID, { h: '#1e1b4b', g: '#fff7cc', s: '#f3cfb3', e: '#0f172a', c: '#4f46e5', a: '#c7d2fe', b: '#fffbe6', d: '#312e81' });
  register('alchemy_t3', CULTIVATOR_GRID, { h: '#0f3520', g: '#fff7cc', s: '#f3cfb3', e: '#052e16', c: '#16a34a', a: '#bbf7d0', b: '#fffbe6', d: '#14532d' });
  register('dual_body_qi_t3', CULTIVATOR_GRID, { h: '#1e1b4b', g: '#fff7cc', s: '#f3cfb3', e: '#140f24', c: '#9333ea', a: '#fbcfe8', b: '#fffbe6', d: '#3b0764' });
  register('dual_sword_talisman_t3', CULTIVATOR_GRID, { h: '#2a0c24', g: '#fffbe6', s: '#f5d0b0', e: '#1a0a1a', c: '#0f766e', a: '#a5f3fc', b: '#fff7cc', d: '#134e4a' });
  register('soul_reaper_t3', CULTIVATOR_GRID, { h: '#0b0b12', g: '#fff7cc', s: '#e2e8f0', e: '#ef4444', c: '#7e22ce', a: '#f5d0fe', b: '#ffffff', d: '#2e1065' });

  // 旧玩法余留素材：残剑剑灵（凌空悬浮残剑）
  const SWORD_SPIRIT_GRID = [
    '.....cc.....',
    '....cccc....',
    '....cwwc....',
    '....cwwc....',
    '...ccwwcc...',
    '..ccggggcc..',
    '...cccccc...',
    '....cggc....',
    '....g..g....',
    '...g....g...',
    '............',
    '............'
  ];

  // 旧玩法余留素材：雷火灵精（漂浮元素核）
  const ELEMENTAL_GRID = [
    '....yyyy....',
    '..yyrrrrry..',
    '.yrrwwwwrry.',
    '.yrweeeewry.',
    '.yrrwwwwrry.',
    '..yrrrrrry..',
    '...yrrrry...',
    '..yy....yy..',
    '.y........y.',
    '............',
    '............',
    '............'
  ];

  // 新增常规神魂怪：蚀魂妖灵（漂浮幽冥鬼面）
  const WRAITH_GRID = [
    '....pppp....',
    '..ppddddpp..',
    '.ppddppddpp.',
    '.pdpeppdepd.',
    '.ppddddddpp.',
    '..ppggggpp..',
    '..pppddppp..',
    '...pp..pp...',
    '..p..pp..p..',
    '....p..p....',
    '............',
    '............'
  ];

  register('wolf', WOLF_GRID, {
    a: '#64748b', b: '#475569', e: '#ff5252', d: '#1e293b'
  });
  register('wraith', WRAITH_GRID, {
    p: '#a855f7', d: '#3b0764', g: '#5efce8', e: '#f43f5e'
  });
  register('boar', BOAR_GRID, {
    b: '#7c4a32', c: '#54301f', w: '#f8fafc', e: '#ff4d4d', d: '#2e1a12'
  });
  register('toad', TOAD_GRID, {
    g: '#3f8f4e', p: '#a855f7', b: '#22543d', e: '#fde047'
  });
  register('field_elite', BOAR_GRID, {
    b: '#991b1b', c: '#450a0a', w: '#fde047', e: '#38bdf8', d: '#1f2937'
  });
  register('ruins_golem', ELITE_GRID, {
    g: '#2dd4bf', s: '#475569', e: '#facc15'
  });
  register('vein_elemental', ELEMENTAL_GRID, {
    y: '#fde047', r: '#ff4d2e', w: '#38bdf8', e: '#111827'
  });
  register('tomb_sword', SWORD_SPIRIT_GRID, {
    c: '#c084fc', w: '#f8fafc', g: '#fde047'
  });
  register('valley_venom', TOAD_GRID, {
    g: '#15803d', p: '#4ade80', b: '#052e16', e: '#ef4444'
  });
  register('mirror_shadow', CULTIVATOR_GRID, {
    h: '#18181b', g: '#e879f9', s: '#3f3f46', e: '#ef4444', c: '#27272a', a: '#a855f7', b: '#d8b4fe', d: '#09090b'
  });
  register('extreme_elite', ELITE_GRID, {
    g: '#f5c85b', s: '#64748b', e: '#38bdf8'
  });
  register('boss_demon', BOSS_DEMON_GRID, {
    p: '#7e22ce', d: '#3b0764', a: '#c084fc', r: '#ff3b5c'
  });
  register('boss_thunder', BOSS_THUNDER_GRID, {
    c: '#38bdf8', y: '#fde047', w: '#ffffff'
  });

  return {
    draw(ctx, name, x, y, scale = 1, flipX = false, flashWhite = false, alpha = 1) {
      const entry = cache[name] || cache.mortal;
      const img = flashWhite ? entry.white : entry.normal;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(Math.round(x), Math.round(y));
      if (flipX) ctx.scale(-1, 1);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();
    }
  };
})();

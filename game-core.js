(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.NengPaoCore = factory();
})(typeof GameGlobal !== 'undefined' ? GameGlobal : (typeof window !== 'undefined' ? window : globalThis), function () {
  'use strict';

  // ===== Palette =====
  const C = {
    bg: '#FFF3D6',
    bg2: '#FFE1AA',
    paper: '#FFFDF6',
    white: '#FFFFFF',
    ink: '#211B35',
    inkSoft: '#3A3350',
    gray: '#7A728C',
    grayLight: '#EDE6D8',
    grayBorder: '#BDB4A4',
    lime: '#C4F53F',
    limeDark: '#8DCB1C',
    limePale: '#ECFFB6',
    coral: '#FF6B5E',
    coralDark: '#D9473B',
    coralPale: '#FFE1DC',
    blue: '#4D6BFF',
    blueDark: '#3047CC',
    bluePale: '#DFE6FF',
    yellow: '#FFD84D',
    yellowDark: '#D9AE1F',
    yellowPale: '#FFF2BF',
    purple: '#8B5CF6',
    purpleDark: '#6438D1',
    purplePale: '#EDE3FF',
    pink: '#FF8FC7',
    mint: '#62E2C8',
    success: '#28B463',
    danger: '#EE4B3C',
    skyTop: '#BFE9FF',
    skyBottom: '#FFF5D9',
    grass: '#B7E36B',
    grassDark: '#8BC33D',
    ground: '#E6D3AC',
    groundDark: '#C7AF80',
    shadow: 'rgba(33,27,53,0.16)',
    darkOverlay: 'rgba(24,19,42,0.64)'
  };

  const FONT = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC",sans-serif';
  const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Twemoji Mozilla",sans-serif';

  const STAT_DEFS = [
    { key: 'power', icon: '⚡', label: '动力', short: '力', color: C.coral },
    { key: 'lift', icon: '🪶', label: '升力', short: '升', color: C.blue },
    { key: 'stability', icon: '🛡️', label: '稳定', short: '稳', color: C.success },
    { key: 'vibe', icon: '🤪', label: '离谱', short: '野', color: C.purple }
  ];
  const STAT_MAP = {};
  STAT_DEFS.forEach(function (s) { STAT_MAP[s.key] = s; });

  // ===== Parts =====
  // unlock = 第几单解锁（1-5）
  const PARTS = [
    { id: 'wheel', name: '轮子', emoji: '🛞', power: 2, lift: 0, stability: 3, vibe: 0, cost: 10, unlock: 1, desc: '能滚就行，稳得像焊死' },
    { id: 'tape', name: '胶带', emoji: '🩹', power: 0, lift: 0, stability: 1, vibe: 0, cost: 2, unlock: 1, desc: '能跑就行本体，便宜好用' },
    { id: 'coffee', name: '冰美式', emoji: '☕', power: 3, lift: 0, stability: 0, vibe: 1, cost: 6, unlock: 1, desc: '打工人燃料，动力 +3' },
    { id: 'rocket', name: '小火箭', emoji: '🚀', power: 4, lift: 1, stability: -1, vibe: 0, cost: 18, unlock: 1, desc: '推力过剩，容易上天' },
    { id: 'wing', name: '纸翅膀', emoji: '🪶', power: 0, lift: 3, stability: -1, vibe: 0, cost: 10, unlock: 2, desc: '轻如鸿毛，一吹就飘' },
    { id: 'horn', name: '大喇叭', emoji: '📢', power: 0, lift: 0, stability: -1, vibe: 3, cost: 5, unlock: 2, desc: '会响就行，离谱 +3' },
    { id: 'umbrella', name: '雨伞', emoji: '☂️', power: 0, lift: 1, stability: 3, vibe: 0, cost: 9, unlock: 3, desc: '防风防雨防甲方' },
    { id: 'balloon', name: '气球', emoji: '🎈', power: 0, lift: 2, stability: -1, vibe: 1, cost: 6, unlock: 3, desc: '便宜能飘，就是不太稳' },
    { id: 'spring', name: '弹簧鞋', emoji: '👟', power: 1, lift: 2, stability: 0, vibe: 1, cost: 7, unlock: 4, desc: '一蹦三尺高' },
    { id: 'fish', name: '咸鱼', emoji: '🐟', power: 0, lift: 1, stability: 1, vibe: 2, cost: 3, unlock: 4, desc: '翻个身还能用，性价比之王' },
    { id: 'stabilizer', name: '稳定器', emoji: '🧲', power: 0, lift: 0, stability: 4, vibe: 0, cost: 12, unlock: 5, desc: '物理外挂，稳如老狗' },
    { id: 'hotpot', name: '火锅底料', emoji: '🌶️', power: 2, lift: 0, stability: 0, vibe: 3, cost: 8, unlock: 5, desc: '红油驱动，越辣越离谱' }
  ];
  const PART_MAP = {};
  PARTS.forEach(function (p) { PART_MAP[p.id] = p; });

  // ===== Levels =====
  // req: 主需求；hidden: 隐藏需求（第一次运行后才揭晓）
  const LEVELS = [
    {
      id: 1, emoji: '🐷', name: '猪猪快跑', scene: 'run',
      request: '让这只猪跑起来！',
      req: { power: 4 }, hidden: { vibe: 1 }, budget: 20, maxParts: 4,
      hint: '甲方嘴上说能跑就行，其实还想要点新意。'
    },
    {
      id: 2, emoji: '🍲', name: '火锅起飞', scene: 'fly',
      request: '让这口火锅飞过 5 米！',
      req: { lift: 3 }, hidden: { vibe: 2 }, budget: 16, maxParts: 4,
      hint: '能飞是基本要求，最好再离谱一点。'
    },
    {
      id: 3, emoji: '🐱', name: '猫猫落地', scene: 'drop',
      request: '让猫猫安全落地，别成猫饼！',
      req: { stability: 3 }, hidden: { lift: 2 }, budget: 18, maxParts: 4,
      hint: '猫猫还想在空中多飘一会儿。'
    },
    {
      id: 4, emoji: '🤖', name: '机器人冲刺', scene: 'run',
      request: '让机器人冲过终点，别散架！',
      req: { power: 5 }, hidden: { stability: 2 }, budget: 24, maxParts: 4,
      hint: '冲得快可以，但不能冲成一地零件。'
    },
    {
      id: 5, emoji: '🧋', name: '奶茶升天', scene: 'fly',
      request: '让奶茶飞上 6 米，越离谱越好！',
      req: { lift: 5 }, hidden: { vibe: 4 }, budget: 28, maxParts: 4,
      hint: '甲方说：越离谱越好，最好能上热搜。'
    },
    {
      id: 6, emoji: '🩴', name: '拖鞋漂移', scene: 'run',
      request: '让拖鞋跑出残影，还不能翻车！',
      req: { power: 8 }, hidden: { stability: 3 }, budget: 36, maxParts: 4,
      hint: '速度要快，但别让拖鞋自己先飞出去。'
    },
    {
      id: 7, emoji: '🍜', name: '泡面升天', scene: 'fly',
      request: '让泡面自己上天，还要够离谱！',
      req: { lift: 6 }, hidden: { vibe: 5 }, budget: 30, maxParts: 4,
      hint: '泡面不仅要上天，还得有节目效果。'
    },
    {
      id: 8, emoji: '🪑', name: '老板的椅子', scene: 'run',
      request: '让老板的椅子自己开到会议室，要稳！',
      req: { power: 6, stability: 5 }, hidden: { vibe: 3 }, budget: 34, maxParts: 4,
      hint: '稳是底线，但老板还想要点排面。'
    },
    {
      id: 9, emoji: '⏰', name: '闹钟起飞', scene: 'fly',
      request: '让闹钟飞过 10 米，还要准时响！',
      req: { lift: 6 }, must: ['horn'], hidden: { stability: 1 }, budget: 32, maxParts: 4,
      hint: '飞得起来还不够，落地别散架。'
    },
    {
      id: 10, emoji: '📦', name: '快递盒冲刺', scene: 'run',
      request: '让快递盒冲过终点，别散架，还要有梗！',
      req: { power: 7, stability: 3 }, hidden: { vibe: 4 }, budget: 26, maxParts: 3,
      hint: '这次零件位只有 3 个，得精打细算。'
    },
    {
      id: 11, emoji: '👑', name: '皇冠排面', scene: 'fly',
      request: '让皇冠飞上王座，还要有排面！',
      req: { lift: 7, vibe: 6 }, hidden: { stability: 2 }, budget: 36, maxParts: 5,
      hint: '排面要够，但也不能飞到一半散架。'
    },
    {
      id: 12, emoji: '🛸', name: '终极需求', scene: 'fly',
      request: '终极需求：飞得高、跑得快、够离谱，\n全都安排！',
      req: { power: 8, lift: 5, vibe: 5 }, hidden: { stability: 2 }, budget: 45, maxParts: 5,
      hint: '甲方终于说出了完整需求：稳一点，别炸。'
    }
  ];

  const RANKS = [
    { min: 36, emoji: '🏆', title: 'Vibe 之神', sub: '建议直接去 TRAE 上班，甲方看了都沉默' },
    { min: 31, emoji: '👑', title: '首席糊弄官', sub: '能跑，而且跑得挺花，甲方很满意' },
    { min: 25, emoji: '🛠️', title: '资深拼装师', sub: '大多数单子都能三星交差，离神只差一点' },
    { min: 19, emoji: '🚀', title: '能跑就行正式工', sub: '已经掌握能跑就行的精髓' },
    { min: 12, emoji: '🐣', title: '试用期实习生', sub: '能交差，但甲方还在偷偷改需求' }
  ];

  // ===== Math / easing =====
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeOutCubic(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function easeInOutCubic(t) { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOutBack(t) {
    t = clamp(t, 0, 1);
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }
  function easeOutBounce(t) {
    t = clamp(t, 0, 1);
    const n1 = 7.5625, d1 = 2.75;
    if (t < 1 / d1) return n1 * t * t;
    if (t < 2 / d1) { t -= 1.5 / d1; return n1 * t * t + 0.75; }
    if (t < 2.5 / d1) { t -= 2.25 / d1; return n1 * t * t + 0.9375; }
    t -= 2.625 / d1; return n1 * t * t + 0.984375;
  }

  // ===== Canvas helpers =====
  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r == null ? 12 : r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function fillRR(ctx, x, y, w, h, r, fill) {
    rr(ctx, x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function strokeRR(ctx, x, y, w, h, r, stroke, lw) {
    rr(ctx, x, y, w, h, r);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw || 2;
    ctx.stroke();
  }
  function ellipsePath(ctx, cx, cy, rx, ry) {
    if (ctx.ellipse) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      return;
    }
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.restore();
  }
  function setDash(ctx, arr) {
    if (ctx.setLineDash) ctx.setLineDash(arr);
  }
  function drawCard(ctx, x, y, w, h, r, fill, shadow) {
    const sh = shadow == null ? 4 : shadow;
    if (sh > 0) fillRR(ctx, x, y + sh, w, h, r, C.ink);
    fillRR(ctx, x, y, w, h, r, fill);
    strokeRR(ctx, x, y, w, h, r, C.ink, 3);
  }
  function setFont(ctx, size, weight) {
    ctx.font = (weight || 800) + ' ' + size + 'px ' + FONT;
  }
  function drawText(ctx, str, x, y, size, color, opts) {
    opts = opts || {};
    ctx.save();
    if (opts.alpha != null) ctx.globalAlpha = opts.alpha;
    setFont(ctx, size, opts.weight || 800);
    ctx.textAlign = opts.align || 'center';
    ctx.textBaseline = opts.baseline || 'middle';
    if (opts.stroke) {
      ctx.lineJoin = 'round';
      ctx.strokeStyle = opts.stroke;
      ctx.lineWidth = opts.strokeW || 4;
      ctx.strokeText(str, x, y);
    }
    ctx.fillStyle = color || C.ink;
    ctx.fillText(str, x, y);
    ctx.restore();
  }
  function wrapLines(ctx, str, maxWidth, size, weight) {
    setFont(ctx, size, weight || 800);
    const lines = [];
    let line = '';
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === '\n') { lines.push(line); line = ''; continue; }
      const test = line + ch;
      if (ctx.measureText(test).width > maxWidth && line.length > 0) {
        lines.push(line);
        line = ch === ' ' ? '' : ch;
      } else {
        line = test;
      }
    }
    if (line.length > 0 || lines.length === 0) lines.push(line);
    return lines;
  }
  function drawWrapped(ctx, str, x, y, maxWidth, lineHeight, size, color, opts) {
    opts = opts || {};
    const lines = wrapLines(ctx, str, maxWidth, size, opts.weight || 800);
    const align = opts.align || 'left';
    for (let i = 0; i < lines.length; i++) {
      drawText(ctx, lines[i], x, y + i * lineHeight, size, color, {
        align: align, weight: opts.weight || 800, baseline: 'middle'
      });
    }
    return lines.length * lineHeight;
  }
  function drawEmoji(ctx, ch, x, y, size) {
    ctx.save();
    ctx.font = size + 'px ' + EMOJI_FONT;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(ch, x, y);
    ctx.restore();
  }
  function starPath(ctx, cx, cy, r) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + i * Math.PI / 5;
      const rad = i % 2 === 0 ? r : r * 0.46;
      const x = cx + Math.cos(ang) * rad;
      const y = cy + Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }
  function drawStar(ctx, cx, cy, r, filled, color, strokeColor) {
    starPath(ctx, cx, cy, r);
    if (filled) {
      ctx.fillStyle = color || C.yellow;
      ctx.fill();
      ctx.strokeStyle = strokeColor || C.ink;
      ctx.lineWidth = Math.max(1.4, r * 0.15);
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.58)';
      ctx.fill();
      ctx.strokeStyle = '#C9C0B1';
      ctx.lineWidth = Math.max(1.2, r * 0.13);
      ctx.stroke();
    }
  }
  function drawPill(ctx, label, x, y, opts) {
    opts = opts || {};
    const size = opts.size || 10;
    const weight = opts.weight || 800;
    const padX = opts.padX == null ? 8 : opts.padX;
    const h = opts.h || 20;
    setFont(ctx, size, weight);
    const tw = ctx.measureText(label).width;
    const w = tw + padX * 2;
    fillRR(ctx, x, y, w, h, h / 2, opts.bg || C.yellow);
    if (opts.stroke) strokeRR(ctx, x, y, w, h, h / 2, opts.stroke, opts.strokeW || 2);
    drawText(ctx, label, x + w / 2, y + h / 2 + 0.5, size, opts.fg || C.ink, { weight: weight });
    return w;
  }
  function measurePill(ctx, label, opts) {
    opts = opts || {};
    setFont(ctx, opts.size || 10, opts.weight || 800);
    return ctx.measureText(label).width + (opts.padX == null ? 8 : opts.padX) * 2;
  }
  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function statSegmentText(part) {
    const segs = [];
    if (part.power) segs.push({ text: '力' + (part.power > 0 ? '+' : '') + part.power, color: C.coral });
    if (part.lift) segs.push({ text: '升' + (part.lift > 0 ? '+' : '') + part.lift, color: C.blue });
    if (part.stability) segs.push({ text: '稳' + (part.stability > 0 ? '+' : '') + part.stability, color: C.success });
    if (part.vibe) segs.push({ text: '野' + (part.vibe > 0 ? '+' : '') + part.vibe, color: C.purple });
    return segs;
  }

  // ===== Audio synth (WebAudio-compatible, works in browser & Douyin if available) =====
  function createSynth(getCtx) {
    let ctx = null;
    let muted = false;
    let noiseBuf = null;
    let failed = false;
    let musicTimer = null;
    let musicWanted = false;
    let musicNext = 0;
    let musicStep = 0;
    const MUSIC_MELODY = [
      72, 76, 79, 76, 72, 74, 76, 79,
      69, 72, 76, 72, 74, 76, 79, 76,
      65, 69, 72, 69, 67, 71, 74, 79,
      72, 76, 79, 84, 83, 79, 76, 74
    ];
    const MUSIC_BASS = [48, 48, 53, 53, 55, 55, 48, 48];

    function midi(n) {
      return 440 * Math.pow(2, (n - 69) / 12);
    }

    function ensure() {
      if (muted || failed) return null;
      if (!ctx) {
        try {
          ctx = getCtx ? getCtx() : null;
        } catch (e) { ctx = null; }
        if (!ctx) { failed = true; return null; }
      }
      if (typeof ctx.createOscillator !== 'function' || typeof ctx.createGain !== 'function' || !ctx.destination) {
        failed = true;
        return null;
      }
      try {
        if (ctx.state === 'suspended' && ctx.resume) {
          const p = ctx.resume();
          if (p && p.catch) p.catch(function () {});
        }
      } catch (e) {}
      return ctx;
    }
    function tone(freq, dur, type, vol, delay, slideTo) {
      const ac = ensure();
      if (!ac) return;
      try {
        const t0 = ac.currentTime + (delay || 0);
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, t0);
        if (slideTo) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
        }
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol || 0.05), t0 + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(g);
        g.connect(ac.destination);
        osc.start(t0);
        osc.stop(t0 + dur + 0.03);
      } catch (e) {}
    }
    function noise(dur, vol, delay) {
      const ac = ensure();
      if (!ac) return;
      try {
        const sr = ac.sampleRate || 44100;
        if (!noiseBuf) {
          noiseBuf = ac.createBuffer(1, Math.floor(sr * 0.6), sr);
          const data = noiseBuf.getChannelData(0);
          for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        }
        const t0 = ac.currentTime + (delay || 0);
        const src = ac.createBufferSource();
        src.buffer = noiseBuf;
        const g = ac.createGain();
        g.gain.setValueAtTime(Math.max(0.0002, vol || 0.06), t0);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        src.connect(g);
        g.connect(ac.destination);
        src.start(t0);
        src.stop(t0 + dur + 0.02);
      } catch (e) {}
    }
    function scheduleMusic() {
      if (!musicWanted || muted) return;
      const ac = ensure();
      if (!ac) return;
      try {
        if (!musicNext || musicNext < ac.currentTime - 0.2) musicNext = ac.currentTime + 0.06;
        while (musicNext < ac.currentTime + 0.35) {
          const step = musicStep % MUSIC_MELODY.length;
          const delay = Math.max(0, musicNext - ac.currentTime);
          tone(midi(MUSIC_MELODY[step]), 0.12, 'triangle', 0.016, delay);
          if (step % 2 === 0) {
            tone(midi(MUSIC_BASS[Math.floor(step / 2) % MUSIC_BASS.length]), 0.2, 'sine', 0.024, delay);
          }
          if (step % 4 === 0) noise(0.035, 0.008, delay);
          musicNext += 0.22;
          musicStep++;
        }
      } catch (e) {}
    }
    function startMusic() {
      musicWanted = true;
      if (muted || musicTimer != null) return;
      if (!ensure()) return;
      if (typeof setInterval !== 'function') return;
      musicNext = 0;
      musicTimer = setInterval(scheduleMusic, 100);
      scheduleMusic();
    }
    function stopMusic() {
      musicWanted = false;
      if (musicTimer != null && typeof clearInterval === 'function') clearInterval(musicTimer);
      musicTimer = null;
    }
    return {
      ensure: ensure,
      setMuted: function (m) {
        muted = !!m;
        if (muted) stopMusic();
      },
      isMuted: function () { return muted; },
      startMusic: startMusic,
      stopMusic: stopMusic,
      play: function (name) {
        if (muted) return;
        try {
          switch (name) {
            case 'click': tone(620, 0.045, 'sine', 0.035); break;
            case 'type': tone(880, 0.022, 'square', 0.018); break;
            case 'attach': tone(520, 0.075, 'triangle', 0.055, 0, 840); break;
            case 'detach': tone(470, 0.07, 'triangle', 0.045, 0, 250); break;
            case 'deny': tone(170, 0.13, 'square', 0.03); break;
            case 'run': tone(260, 0.12, 'sawtooth', 0.032, 0, 760); tone(420, 0.1, 'sine', 0.035, 0.05, 960); break;
            case 'whoosh': noise(0.22, 0.045); break;
            case 'vibeOk': tone(420, 0.09, 'sine', 0.045); break;
            case 'vibeGood': tone(660, 0.08, 'sine', 0.05); tone(880, 0.11, 'sine', 0.05, 0.08); break;
            case 'vibePerfect': tone(660, 0.075, 'sine', 0.055); tone(880, 0.075, 'sine', 0.055, 0.075); tone(1320, 0.15, 'sine', 0.06, 0.15); break;
            case 'star': tone(1046, 0.08, 'sine', 0.05); tone(1318, 0.11, 'sine', 0.045, 0.07); break;
            case 'win': tone(523, 0.12, 'sine', 0.055); tone(659, 0.12, 'sine', 0.055, 0.1); tone(784, 0.12, 'sine', 0.055, 0.2); tone(1047, 0.22, 'sine', 0.06, 0.3); break;
            case 'fail': tone(330, 0.18, 'triangle', 0.05, 0, 220); tone(220, 0.26, 'triangle', 0.05, 0.17, 130); break;
            case 'boom': noise(0.32, 0.11); tone(95, 0.3, 'sine', 0.1, 0, 42); break;
            case 'unlock': tone(523, 0.1, 'sine', 0.05); tone(784, 0.1, 'sine', 0.05, 0.09); tone(1047, 0.16, 'sine', 0.055, 0.18); break;
            case 'pop': tone(700, 0.065, 'triangle', 0.05, 0, 1040); break;
            default: break;
          }
        } catch (e) {}
      }
    };
  }

  // ===== Game =====
  class Game {
    constructor(platform) {
      this.platform = platform;
      this.ctx = platform.ctx;
      this.synth = createSynth(platform.createAudioContext);
      this.save = this.loadSave();
      this.synth.setMuted(!this.save.sound);

      this.W = 390;
      this.H = 844;
      this.scale = 1;
      this.offsetX = 0;
      this.offsetY = 0;
      this.viewW = 390;
      this.viewH = 844;
      this.dpr = 1;
      this.isDesktopFrame = false;

      this.nowMs = 0;
      this.time = 0;
      this.lastNow = 0;
      this.screen = 'home';
      this.modal = null;
      this.phase = 'build';
      this.levelIndex = 0;
      this.selected = [];
      this.hiddenRevealed = false;
      this.outcome = null;
      this.result = null;
      this.resultStart = 0;
      this.lastStarSound = 0;
      this.unlockedNext = false;
      this.vibe = null;
      this.vibeResult = null;
      this.run = null;
      this.reveal = null;
      this.pendingRun = null;
      this.vibeHit = null;

      this.hotspots = [];
      this.pressedId = null;
      this.hoverId = null;
      this.pointer = null;
      this.isPointerDown = false;
      this.downConsumed = false;

      this.screenEnter = 0;
      this.revealFlash = 0;
      this.fx = [];
      this.confetti = [];
      this.floaters = [];
      this.shake = null;
      this.toast = null;
      this.partPop = null;
      this.baseSquish = 0;
      this.cardShake = null;
      this.lastFxSpawn = 0;
      this.lastConfettiSpawn = 0;
      this.layout = null;
      this.audioUnlocked = false;

      this.loop = this.loop.bind(this);
      this.rafId = null;
      this.started = false;

      if (platform.onPointerDown) platform.onPointerDown((x, y) => this.pointerDown(x, y));
      if (platform.onPointerMove) platform.onPointerMove((x, y) => this.pointerMove(x, y));
      if (platform.onPointerUp) platform.onPointerUp((x, y) => this.pointerUp(x, y));
      if (platform.onPointerCancel) platform.onPointerCancel(() => this.pointerCancel());
    }

    start() {
      if (this.started) return;
      this.started = true;
      this.lastNow = this.platform.now();
      this.rafId = this.platform.requestAnimationFrame(this.loop);
    }

    stop() {
      if (this.rafId != null && this.platform.cancelAnimationFrame) {
        this.platform.cancelAnimationFrame(this.rafId);
      }
      this.rafId = null;
      this.started = false;
    }

    resize(viewW, viewH, dpr) {
      this.viewW = viewW;
      this.viewH = viewH;
      this.dpr = clamp(dpr || 1, 1, 2);
      if (this.platform.setCanvasSize) {
        this.platform.setCanvasSize(Math.round(viewW * this.dpr), Math.round(viewH * this.dpr), viewW, viewH);
      }
      const ratio = viewH / Math.max(1, viewW);
      if ((viewW <= 520 || this.platform.forceMobile) && ratio >= 1.7) {
        this.isDesktopFrame = false;
        this.W = 390;
        this.scale = viewW / 390;
        this.H = viewH / this.scale;
        this.offsetX = 0;
        this.offsetY = 0;
      } else {
        this.isDesktopFrame = true;
        this.W = 390;
        this.H = 844;
        this.scale = Math.min((viewH * 0.94) / 844, (viewW * 0.94) / 390, 1.12);
        this.offsetX = (viewW - this.W * this.scale) / 2;
        this.offsetY = (viewH - this.H * this.scale) / 2;
      }
      this.layout = this.computeLayout();
    }

    computeLayout() {
      const padX = 14;
      const small = this.H < 720;
      const headerH = small ? 48 : 54;
      const clientH = small ? 80 : 98;
      const stageH = small ? 140 : clamp(this.H * 0.245, 170, 208);
      const statsH = small ? 46 : 56;
      const budgetH = small ? 24 : 26;
      const actionH = small ? 62 : 74;
      const gap = small ? 5 : 8;
      let y = headerH;
      const client = { x: padX, y: y, w: this.W - padX * 2, h: clientH };
      y += clientH + gap;
      const stage = { x: padX, y: y, w: this.W - padX * 2, h: stageH };
      y += stageH + gap;
      const stats = { x: padX, y: y, w: this.W - padX * 2, h: statsH };
      y += statsH + 6;
      const budget = { x: padX, y: y, w: this.W - padX * 2, h: budgetH };
      y += budgetH + gap;
      const action = { x: 0, y: this.H - actionH, w: this.W, h: actionH };
      const tray = { x: padX, y: y, w: this.W - padX * 2, h: Math.max(120, action.y - gap - y) };
      return { padX: padX, small: small, headerH: headerH, client: client, stage: stage, stats: stats, budget: budget, action: action, tray: tray, gap: gap };
    }

    stageCenterY() {
      const l = this.layout || this.computeLayout();
      return l.stage.y + l.stage.h / 2;
    }

    // ===== Save =====
    loadSave() {
      const def = { unlocked: 1, stars: {}, bestScores: {}, hiddenRevealed: {}, sound: true, completed: false, perfectVibes: 0 };
      try {
        let raw = this.platform.storageGet('nengpao_jiuxing_save_v1');
        if (raw) {
          const s = typeof raw === 'string' ? JSON.parse(raw) : raw;
          if (s && typeof s === 'object') {
            const merged = Object.assign({}, def, s);
            merged.stars = merged.stars || {};
            merged.bestScores = merged.bestScores || {};
            merged.hiddenRevealed = merged.hiddenRevealed || {};
            merged.unlocked = clamp(parseInt(merged.unlocked, 10) || 1, 1, LEVELS.length);
            return merged;
          }
        }
      } catch (e) {}
      return def;
    }
    persist() {
      try { this.platform.storageSet('nengpao_jiuxing_save_v1', JSON.stringify(this.save)); } catch (e) {}
    }

    // ===== Gameplay helpers =====
    getStats(partIds) {
      const s = { power: 0, lift: 0, stability: 0, vibe: 0, cost: 0 };
      for (let i = 0; i < partIds.length; i++) {
        const p = PART_MAP[partIds[i]];
        if (!p) continue;
        s.power += p.power || 0;
        s.lift += p.lift || 0;
        s.stability += p.stability || 0;
        s.vibe += p.vibe || 0;
        s.cost += p.cost || 0;
      }
      return s;
    }
    reqMet(req, stats) {
      if (!req) return true;
      for (const k in req) {
        if ((stats[k] || 0) < req[k]) return false;
      }
      return true;
    }
    mustMet(level, selected) {
      if (!level.must || level.must.length === 0) return true;
      for (let i = 0; i < level.must.length; i++) {
        if (selected.indexOf(level.must[i]) < 0) return false;
      }
      return true;
    }
    totalStars() {
      let n = 0;
      for (let i = 0; i < LEVELS.length; i++) n += (this.save.stars[LEVELS[i].id] || 0);
      return n;
    }
    totalScore() {
      let n = 0;
      for (let i = 0; i < LEVELS.length; i++) n += (this.save.bestScores[LEVELS[i].id] || 0);
      return n;
    }
    deliveredCount() {
      let n = 0;
      for (let i = 0; i < LEVELS.length; i++) if ((this.save.stars[LEVELS[i].id] || 0) >= 1) n++;
      return n;
    }
    currentRank() {
      const stars = this.totalStars();
      for (let i = 0; i < RANKS.length; i++) {
        if (stars >= RANKS[i].min) return RANKS[i];
      }
      return RANKS[RANKS.length - 1];
    }
    computeOutcome(grade) {
      const level = LEVELS[this.levelIndex];
      const stats = this.getStats(this.selected);
      const mainReq = this.reqMet(level.req, stats) && this.mustMet(level, this.selected);
      const budgetOk = stats.cost <= level.budget;
      const hiddenOk = this.reqMet(level.hidden, stats);
      let stars = 0;
      if (mainReq) stars = 1 + (budgetOk ? 1 : 0) + (hiddenOk ? 1 : 0);
      let score = 0;
      const breakdown = [];
      if (mainReq) {
        score += 100; breakdown.push('主需求 +100');
        if (budgetOk) { score += 60; breakdown.push('预算 +60'); }
        if (hiddenOk) { score += 90; breakdown.push('隐藏 +90'); }
        const vibeBonus = grade === 'perfect' ? 60 : grade === 'good' ? 30 : 0;
        if (vibeBonus) {
          score += vibeBonus;
          breakdown.push((grade === 'perfect' ? '完美 VIBE +' : '不错 VIBE +') + vibeBonus);
        }
        const saveBonus = Math.max(0, level.budget - stats.cost) * 2;
        if (saveBonus) { score += saveBonus; breakdown.push('省钱 +' + saveBonus); }
        if (stars === 3) { score += 50; breakdown.push('三星 +50'); }
      }
      let stamp, comment, stampColor;
      if (stars === 3) {
        stamp = '🎉 完美交付！'; stampColor = C.lime;
        comment = '这就是我要的！虽然我也不知道我要什么，但你做到了。';
      } else if (stars === 2) {
        stamp = '😎 能跑，但不多'; stampColor = C.yellow;
        comment = budgetOk ? '能跑，但还差一点意思。甲方的小心思你没猜透。' : '跑是跑起来了，但预算超了。财务已经在提刀来的路上。';
      } else if (stars === 1) {
        stamp = '😅 甲方还在观望'; stampColor = C.coral;
        comment = '跑是跑起来了……你确定这是我要的吗？再改改。';
      } else {
        stamp = '💥 甲方沉默了'; stampColor = C.coral;
        comment = '甲方已退出群聊，并留下一句：再改一版。';
      }
      return {
        level: level, stats: stats, grade: grade || 'ok', mainReq: mainReq, budgetOk: budgetOk, hiddenOk: hiddenOk,
        stars: stars, score: score, breakdown: breakdown, pass: mainReq, stamp: stamp, stampColor: stampColor,
        comment: comment, leftover: Math.max(0, level.budget - stats.cost)
      };
    }

    // ===== Actions =====
    showToast(text, dur) {
      this.toast = { text: text, start: this.time, dur: dur || 1.8 };
    }
    toggleSound() {
      this.save.sound = !this.save.sound;
      this.synth.setMuted(!this.save.sound);
      this.persist();
      if (this.save.sound) {
        this.audioUnlocked = true;
        this.synth.play('click');
        this.synth.startMusic();
      } else {
        this.synth.stopMusic();
      }
    }
    vibrate(type) {
      if (!this.save.sound) return;
      try {
        if (this.platform.vibrateShort) this.platform.vibrateShort(type || 'light');
      } catch (e) {}
    }
    setAudioActive(active) {
      if (!active) {
        this.synth.stopMusic();
      } else if (this.save.sound && this.audioUnlocked) {
        this.synth.startMusic();
      }
    }
    goHome() {
      this.screen = 'home';
      this.modal = null;
      this.phase = 'build';
      this.toast = null;
      this.reveal = null;
      this.pendingRun = null;
      this.vibeHit = null;
      this.screenEnter = this.time;
      this.fx = [];
      this.floaters = [];
      this.synth.play('click');
    }
    openMap() {
      this.screen = 'map';
      this.modal = null;
      this.phase = 'build';
      this.toast = null;
      this.reveal = null;
      this.pendingRun = null;
      this.vibeHit = null;
      this.screenEnter = this.time;
      this.fx = [];
      this.floaters = [];
      this.synth.play('click');
    }
    openHowto() {
      this.modal = 'howto';
      this.synth.play('click');
    }
    closeModal() {
      this.modal = null;
      this.synth.play('click');
    }
    openResetConfirm() {
      this.modal = 'confirmReset';
      this.synth.play('click');
    }
    resetProgress() {
      const sound = this.save.sound;
      this.save = { unlocked: 1, stars: {}, bestScores: {}, hiddenRevealed: {}, sound: sound, completed: false, perfectVibes: 0 };
      this.persist();
      this.modal = null;
      this.screen = 'home';
      this.screenEnter = this.time;
      this.fx = [];
      this.floaters = [];
      this.confetti = [];
      this.showToast('存档已清空，重新开始！', 2);
      this.synth.play('pop');
    }
    startLevel(index, isRetry) {
      if (index < 0) index = 0;
      if (index >= LEVELS.length) index = LEVELS.length - 1;
      if (index >= this.save.unlocked) {
        this.showToast('先完成上一单才能解锁这一单');
        this.synth.play('deny');
        return;
      }
      const level = LEVELS[index];
      this.levelIndex = index;
      this.selected = [];
      this.hiddenRevealed = !!this.save.hiddenRevealed[level.id];
      this.phase = 'build';
      this.screen = 'game';
      this.modal = null;
      this.toast = null;
      this.screenEnter = this.time;
      this.vibe = null;
      this.vibeResult = null;
      this.run = null;
      this.reveal = null;
      this.pendingRun = null;
      this.vibeHit = null;
      this.result = null;
      this.outcome = null;
      this.fx = [];
      this.floaters = [];
      this.confetti = [];
      this.shake = null;
      this.revealFlash = 0;
      this.partPop = null;
      this.baseSquish = 0;
      this.cardShake = null;
      this.hoverId = null;
      this.pressedId = null;
      this.layout = this.computeLayout();
      if (!isRetry) {
        const newParts = PARTS.filter(function (p) { return p.unlock === level.id; });
        if (newParts.length > 0) {
          this.showToast('🆕 新零件解锁：' + newParts.map(function (p) { return p.emoji + p.name; }).join('、'), 2.3);
          this.synth.play('unlock');
        } else {
          this.synth.play('click');
        }
      } else {
        this.synth.play('click');
      }
    }
    retryLevel() {
      this.startLevel(this.levelIndex, true);
    }
    nextLevel() {
      if (this.levelIndex + 1 < LEVELS.length) {
        this.startLevel(this.levelIndex + 1);
      } else {
        this.screen = 'ending';
        this.modal = null;
        this.phase = 'build';
        this.toast = null;
        this.screenEnter = this.time;
        this.fx = [];
        this.floaters = [];
        this.confetti = [];
        this.spawnConfetti(70);
        this.synth.play('win');
      }
    }
    openEnding() {
      if (!this.save.completed) {
        this.showToast('完成全部 12 单才能解锁成绩单');
        this.synth.play('deny');
        return;
      }
      this.screen = 'ending';
      this.modal = null;
      this.toast = null;
      this.screenEnter = this.time;
      this.fx = [];
      this.floaters = [];
      this.confetti = [];
      this.spawnConfetti(60);
      this.synth.play('click');
    }
    togglePart(partId) {
      if (this.phase !== 'build' || this.screen !== 'game') return;
      const level = LEVELS[this.levelIndex];
      const idx = this.selected.indexOf(partId);
      if (idx >= 0) {
        this.selected.splice(idx, 1);
        this.baseSquish = this.time;
        this.synth.play('detach');
        return;
      }
      if (this.selected.length >= level.maxParts) {
        this.showToast('🧩 零件位满了，先卸一个再装');
        this.cardShake = { id: partId, start: this.time };
        this.synth.play('deny');
        return;
      }
      this.selected.push(partId);
      this.partPop = { id: partId, start: this.time };
      this.baseSquish = this.time;
      this.synth.play('attach');
    }
    clearParts() {
      if (this.phase !== 'build' || this.screen !== 'game') return;
      if (this.selected.length === 0) {
        this.showToast('本来就是空的，先装点零件吧');
        return;
      }
      this.selected = [];
      this.baseSquish = this.time;
      this.synth.play('detach');
      this.showToast('已清空零件，重新拼装');
    }
    startVibe() {
      if (this.phase !== 'build' || this.screen !== 'game') return;
      this.toast = null;
      const level = LEVELS[this.levelIndex];
      if (!this.hiddenRevealed) {
        this.hiddenRevealed = true;
        this.save.hiddenRevealed[level.id] = true;
        this.persist();
        this.revealFlash = this.time;
        this.phase = 'reveal';
        this.reveal = {
          start: this.time,
          line: this.revealLine(level),
          lastTick: this.time - 0.08
        };
        this.vibe = null;
        this.vibeResult = null;
        this.pendingRun = null;
        this.vibeHit = null;
        this.synth.play('unlock');
        this.vibrate('light');
        return;
      }
      this.beginVibe();
    }
    revealLine(level) {
      const hidden = level.hidden || {};
      if (hidden.lift) return '等等！再加个会飞的！';
      if (hidden.vibe) return '等等！还要更离谱！';
      if (hidden.stability) return '等等！还得再稳一点！';
      if (hidden.power) return '等等！动力再加点！';
      return '等等！甲方又改需求了！';
    }
    beginVibe() {
      if (this.screen !== 'game') return;
      if (this.phase !== 'build' && this.phase !== 'reveal') return;
      this.phase = 'vibe';
      this.vibe = { start: this.time, pointer: 0 };
      this.vibeResult = null;
      this.reveal = null;
      this.synth.play('run');
    }
    skipReveal() {
      if (this.phase !== 'reveal' || !this.reveal) return;
      if (this.time - this.reveal.start < 0.45) return;
      this.beginVibe();
    }
    vibePointerAt(elapsed) {
      const p = 0.5 - 0.5 * Math.cos((elapsed / 1.1) * Math.PI * 2);
      return clamp(p, 0, 1);
    }
    lockVibe() {
      if (this.phase !== 'vibe' || !this.vibe) return;
      this.toast = null;
      const elapsed = this.time - this.vibe.start;
      const p = this.vibePointerAt(elapsed);
      const dist = Math.abs(p - 0.5);
      let grade = 'ok', bonus = 0;
      if (dist <= 0.09) { grade = 'perfect'; bonus = 60; }
      else if (dist <= 0.22) { grade = 'good'; bonus = 30; }
      this.vibeResult = { grade: grade, bonus: bonus, pointer: p };
      if (grade === 'perfect') {
        this.save.perfectVibes = (this.save.perfectVibes || 0) + 1;
        this.persist();
      }
      this.synth.play(grade === 'perfect' ? 'vibePerfect' : grade === 'good' ? 'vibeGood' : 'vibeOk');
      this.outcome = this.computeOutcome(grade);
      const level = LEVELS[this.levelIndex];
      const dur = this.outcome.pass ? (level.scene === 'drop' ? 1.5 : 1.9) : 1.8;
      this.floaters = [];
      this.fx = [];
      this.lastFxSpawn = -1;
      if (grade === 'perfect') {
        this.phase = 'vibeHit';
        this.pendingRun = { dur: dur, outcome: this.outcome, grade: grade };
        this.vibeHit = { start: this.time, dur: 0.34, grade: grade };
        this.spawnVibeBurst();
        this.shake = { start: this.time, dur: 0.28, strength: 4 };
        this.vibrate('heavy');
        return;
      }
      this.beginRun(dur, this.outcome, grade);
    }
    beginRun(dur, outcome, grade) {
      this.phase = 'run';
      this.run = { start: this.time, dur: dur, outcome: outcome, grade: grade, events: {} };
      this.pendingRun = null;
      this.vibeHit = null;
      this.lastFxSpawn = -1;
      this.synth.play('whoosh');
    }
    spawnVibeBurst() {
      const l = this.layout || this.computeLayout();
      const st = l.stage;
      const cx = st.x + st.w * 0.5;
      const cy = st.y + st.h * 0.5;
      const cols = [C.yellow, '#FFE680', C.lime, '#FFFFFF', C.yellowDark];
      for (let i = 0; i < 34; i++) {
        const ang = Math.random() * Math.PI * 2;
        const sp = 80 + Math.random() * 190;
        this.fx.push({
          x: cx + (Math.random() - 0.5) * 24,
          y: cy + (Math.random() - 0.5) * 24,
          vx: Math.cos(ang) * sp,
          vy: Math.sin(ang) * sp - 25,
          gravity: 170,
          size: 4 + Math.random() * 7,
          color: cols[Math.floor(Math.random() * cols.length)],
          life: 0.55 + Math.random() * 0.35,
          maxLife: 0.9,
          shape: Math.random() < 0.55 ? 'star' : 'circle',
          rot: Math.random() * 6,
          vr: (Math.random() - 0.5) * 10
        });
      }
    }
    finishRun() {
      const out = this.outcome;
      if (!out) return;
      this.phase = 'result';
      this.result = out;
      this.resultStart = this.time;
      this.lastStarSound = 0;
      this.unlockedNext = false;
      if (out.pass) {
        const prev = this.save.stars[out.level.id] || 0;
        this.save.stars[out.level.id] = Math.max(prev, out.stars);
        this.save.bestScores[out.level.id] = Math.max(this.save.bestScores[out.level.id] || 0, out.score);
        if (this.levelIndex + 1 >= this.save.unlocked && this.save.unlocked < LEVELS.length) {
          this.save.unlocked = this.levelIndex + 2;
          this.unlockedNext = true;
        }
        const allDone = LEVELS.every((l) => (this.save.stars[l.id] || 0) >= 1);
        if (allDone) this.save.completed = true;
        this.persist();
        if (out.stars === 3) {
          this.synth.play('win');
          this.vibrate('medium');
        } else {
          this.synth.play('star');
        }
        if (out.stars >= 2) this.spawnConfetti(out.stars === 3 ? 70 : 36);
        if (this.unlockedNext) {
          const next = LEVELS[this.levelIndex + 1];
          this.showToast('🔓 解锁下一单：' + next.name, 2.4);
        }
      } else {
        this.synth.play('fail');
        this.shake = { start: this.time, dur: 0.35, strength: 5 };
        this.spawnExplosion();
      }
    }
    copyReport() {
      const rank = this.currentRank();
      const text = '我在《能跑就行！》里拿到 ' + this.totalStars() + '/36 星，称号【' + rank.title + '】，总分 ' + fmt(this.totalScore()) + '！甲方说能跑就行，你觉得呢？';
      let ok = false;
      try {
        if (this.platform.copyText) ok = this.platform.copyText(text);
      } catch (e) { ok = false; }
      if (ok === false) {
        this.showToast('复制失败，请手动截图保存战绩');
      } else {
        this.showToast('📋 战绩已复制，快去炫耀！', 2.2);
        this.synth.play('pop');
      }
    }

    // ===== Update =====
    update(dt) {
      const now = this.time;
      // fx particles
      for (let i = this.fx.length - 1; i >= 0; i--) {
        const p = this.fx[i];
        p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.gravity || 0) * dt;
        p.rot += (p.vr || 0) * dt;
        p.life -= dt;
        if (p.life <= 0) this.fx.splice(i, 1);
      }
      // confetti
      for (let i = this.confetti.length - 1; i >= 0; i--) {
        const p = this.confetti[i];
        p.x += (p.vx + Math.sin((p.life + p.seed) * 4) * 26) * dt;
        p.y += p.vy * dt; p.vy += 90 * dt; p.rot += p.vr * dt; p.life -= dt;
        if (p.life <= 0 || p.y > this.H + 40) this.confetti.splice(i, 1);
      }
      // floaters
      for (let i = this.floaters.length - 1; i >= 0; i--) {
        const f = this.floaters[i];
        f.y += f.vy * dt; f.vy *= 0.965; f.life -= dt;
        if (f.life <= 0) this.floaters.splice(i, 1);
      }
      // client requirement reveal (freeze + typewriter)
      if (this.phase === 'reveal' && this.reveal) {
        const elapsed = now - this.reveal.start;
        const lineLen = (this.reveal.line || '').length;
        if (elapsed < lineLen / 18 && now - this.reveal.lastTick >= 0.075) {
          this.reveal.lastTick = now;
          this.synth.play('type');
        }
        if (elapsed >= 1.55) this.beginVibe();
      }
      // vibe auto lock
      if (this.phase === 'vibe' && this.vibe) {
        const elapsed = now - this.vibe.start;
        this.vibe.pointer = this.vibePointerAt(elapsed);
        if (elapsed > 2.25) this.lockVibe();
      }
      // perfect VIBE hit-stop
      if (this.phase === 'vibeHit' && this.vibeHit) {
        if (now - this.vibeHit.start >= this.vibeHit.dur) {
          const pending = this.pendingRun;
          this.vibeHit = null;
          this.pendingRun = null;
          if (pending) this.beginRun(pending.dur, pending.outcome, pending.grade);
        }
      }
      // run animation events
      if (this.phase === 'run' && this.run) {
        const elapsed = now - this.run.start;
        const t = clamp(elapsed / this.run.dur, 0, 1);
        if (elapsed - this.lastFxSpawn > 0.055) {
          this.lastFxSpawn = elapsed;
          this.spawnRunTrail(t);
        }
        if (!this.run.events.half && t >= 0.45) {
          this.run.events.half = true;
          const level = LEVELS[this.levelIndex];
          const msg = this.run.outcome.pass ? (level.scene === 'fly' ? '起飞！' : level.scene === 'drop' ? '稳！' : '冲鸭！') : '加油…';
          this.spawnFloater(msg, this.W / 2, this.stageCenterY() - 28, this.run.outcome.pass ? C.lime : C.yellow, 20);
        }
        if (!this.run.events.boom && !this.run.outcome.pass && t >= 0.82) {
          this.run.events.boom = true;
          this.shake = { start: now, dur: 0.35, strength: 5 };
          this.spawnExplosion();
          this.synth.play('boom');
          this.spawnFloater('寄！', this.W / 2, this.stageCenterY() - 10, C.coral, 28);
        }
        if (!this.run.events.done && t >= 1) {
          this.run.events.done = true;
          this.finishRun();
        }
      }
      // result star sounds
      if (this.phase === 'result' && this.result) {
        const elapsed = now - this.resultStart;
        let shown = 0;
        for (let i = 0; i < this.result.stars; i++) {
          if (elapsed >= 0.15 + i * 0.22) shown++;
        }
        if (shown > this.lastStarSound) {
          this.lastStarSound = shown;
          if (this.result.stars < 3) this.synth.play('star');
        }
      }
      // ending ambient confetti
      if (this.screen === 'ending' && now - this.lastConfettiSpawn > 0.22 && this.confetti.length < 90) {
        this.lastConfettiSpawn = now;
        this.spawnConfettiPiece();
      }
      if (this.shake && now - this.shake.start > this.shake.dur) this.shake = null;
    }

    spawnConfettiPiece() {
      const colors = [C.lime, C.coral, C.blue, C.yellow, C.pink, C.purple, C.mint];
      this.confetti.push({
        x: Math.random() * this.W,
        y: -20 - Math.random() * 40,
        vx: (Math.random() - 0.5) * 80,
        vy: 90 + Math.random() * 160,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 10,
        size: 5 + Math.random() * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: Math.random() < 0.72 ? 'rect' : 'circle',
        life: 2.4 + Math.random() * 1.8,
        seed: Math.random() * 10
      });
    }
    spawnConfetti(n) {
      for (let i = 0; i < n; i++) {
        if (this.confetti.length >= 160) break;
        this.spawnConfettiPiece();
      }
    }
    spawnFloater(text, x, y, color, size) {
      this.floaters.push({ text: text, x: x, y: y, vy: -26, life: 1.15, maxLife: 1.15, color: color || C.ink, size: size || 16 });
    }
    spawnRunTrail(t) {
      if (!this.outcome) return;
      const a = this.getActorState(t);
      const level = LEVELS[this.levelIndex];
      const stats = this.outcome.stats;
      const pass = this.outcome.pass;
      const cols = [C.yellow, C.coral, C.blue, C.pink, C.mint, C.purple];
      if (!pass) {
        if (t > 0.55 && Math.random() < 0.8) {
          this.fx.push({ x: a.x + (Math.random() - 0.5) * 26, y: a.y + 10 + Math.random() * 10, vx: (Math.random() - 0.5) * 45, vy: -20 - Math.random() * 30, gravity: -25, size: 5 + Math.random() * 6, color: '#9A93A6', life: 0.55, maxLife: 0.55, shape: 'circle', rot: 0, vr: 0 });
        }
        return;
      }
      if (level.scene === 'fly') {
        for (let i = 0; i < 2; i++) {
          this.fx.push({ x: a.x - 8 + (Math.random() - 0.5) * 18, y: a.y + 8 + (Math.random() - 0.5) * 18, vx: -30 - Math.random() * 45, vy: 10 + Math.random() * 35, gravity: 15, size: 3 + Math.random() * 4, color: cols[Math.floor(Math.random() * cols.length)], life: 0.5, maxLife: 0.5, shape: Math.random() < 0.5 ? 'circle' : 'star', rot: Math.random() * 6, vr: (Math.random() - 0.5) * 5 });
        }
      } else if (level.scene === 'drop') {
        if (t > 0.78) {
          for (let i = 0; i < 2; i++) {
            this.fx.push({ x: a.x + (Math.random() - 0.5) * 50, y: a.groundY - 4, vx: (Math.random() - 0.5) * 110, vy: -30 - Math.random() * 60, gravity: 120, size: 3 + Math.random() * 4, color: cols[Math.floor(Math.random() * cols.length)], life: 0.55, maxLife: 0.55, shape: 'circle', rot: 0, vr: 0 });
          }
        }
      } else {
        if (Math.random() < 0.75) {
          this.fx.push({ x: a.x - 14, y: a.groundY - 4, vx: -25 - Math.random() * 40, vy: -8 - Math.random() * 20, gravity: -10, size: 4 + Math.random() * 5, color: 'rgba(255,255,255,0.85)', life: 0.45, maxLife: 0.45, shape: 'circle', rot: 0, vr: 0 });
        }
        if (stats.power >= 7 && Math.random() < 0.6) {
          this.fx.push({ x: a.x - 28, y: a.y - 8 + Math.random() * 24, vx: -120, vy: 0, size: 2, color: C.inkSoft, life: 0.22, maxLife: 0.22, shape: 'line', rot: 0, vr: 0 });
        }
      }
    }
    spawnExplosion() {
      const l = this.layout || this.computeLayout();
      const st = l.stage;
      const cx = st.x + st.w * 0.55;
      const cy = st.y + st.h * 0.68;
      const cols = [C.coral, C.yellow, '#FFFFFF', C.purple, C.blue];
      for (let i = 0; i < 26; i++) {
        const ang = Math.random() * Math.PI * 2;
        const sp = 45 + Math.random() * 150;
        this.fx.push({
          x: cx + (Math.random() - 0.5) * 20, y: cy + (Math.random() - 0.5) * 20,
          vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 30, gravity: 160,
          size: 4 + Math.random() * 7, color: cols[Math.floor(Math.random() * cols.length)],
          life: 0.45 + Math.random() * 0.45, maxLife: 0.9, shape: Math.random() < 0.35 ? 'star' : 'circle',
          rot: Math.random() * 6, vr: (Math.random() - 0.5) * 8
        });
      }
    }
    getActorState(t) {
      const l = this.layout || this.computeLayout();
      const st = l.stage;
      const groundY = st.y + st.h - 36;
      const startX = st.x + 58;
      const endX = st.x + st.w - 62;
      const level = LEVELS[this.levelIndex];
      const scene = level.scene;
      const out = this.outcome || (this.run && this.run.outcome);
      const pass = out ? out.pass : true;
      const stats = out ? out.stats : this.getStats(this.selected);
      let x = startX, y = groundY - 30, rot = 0, sx = 1, sy = 1;
      if (scene === 'drop') {
        x = st.x + st.w / 2;
        const topY = st.y + 24;
        const landY = groundY - 30;
        if (pass) {
          const e = easeOutBounce(clamp(t / 0.85, 0, 1));
          y = lerp(topY, landY, e);
          rot = Math.sin(t * Math.PI * 5) * 0.08 * (1 - t);
          if (t > 0.85) {
            const b = Math.sin((t - 0.85) * Math.PI * 4) * 0.07;
            sy = 1 + b; sx = 1 - b * 0.7;
          }
        } else {
          const e = easeOutCubic(clamp(t / 0.5, 0, 1));
          y = lerp(topY, landY, e);
          if (t > 0.5) {
            const f = clamp((t - 0.5) / 0.2, 0, 1);
            sy = lerp(1, 0.56, f); sx = lerp(1, 1.32, f);
          }
        }
      } else if (scene === 'fly') {
        const startY = groundY - 30;
        if (pass) {
          const e = easeInOutCubic(t);
          x = lerp(startX, endX, e);
          const arc = st.h * 0.42;
          y = startY - Math.sin(Math.PI * clamp(t * 1.02, 0, 1)) * arc + Math.sin(t * Math.PI * 6) * 3;
          rot = Math.sin(t * Math.PI * 4) * 0.12;
          if (stats.stability < 1) rot += Math.sin(t * Math.PI * 9) * 0.18;
          if (t > 0.92) y = lerp(y, groundY - 30, (t - 0.92) / 0.08);
        } else {
          const e = easeOutCubic(clamp(t / 0.55, 0, 1));
          x = lerp(startX, lerp(startX, endX, 0.58), e);
          const rise = st.h * 0.28;
          if (t < 0.55) y = startY - Math.sin((t / 0.55) * Math.PI * 0.5) * rise;
          else {
            const f = clamp((t - 0.55) / 0.45, 0, 1);
            y = startY - rise + f * f * st.h * 0.95;
          }
          rot = t * 5.5;
        }
      } else {
        const startY = groundY - 30;
        if (pass) {
          const e = easeInOutCubic(t);
          x = lerp(startX, endX, e);
          y = startY - Math.abs(Math.sin(t * Math.PI * 6)) * 7;
          rot = Math.sin(t * Math.PI * 7) * 0.06;
          if (stats.stability < 2) rot += Math.sin(t * Math.PI * 10) * 0.2;
        } else {
          const e = easeOutCubic(clamp(t / 0.55, 0, 1));
          x = lerp(startX, lerp(startX, endX, 0.55), e);
          y = startY - Math.abs(Math.sin(t * Math.PI * 5)) * 5;
          if (t > 0.6) {
            const f = clamp((t - 0.6) / 0.4, 0, 1);
            rot = f * 1.45; y = startY + f * 8; sy = 1 - 0.2 * f; sx = 1 + 0.2 * f;
          } else rot = Math.sin(t * Math.PI * 7) * 0.06;
        }
      }
      return { x: x, y: y, rot: rot, sx: sx, sy: sy, groundY: groundY, startX: startX, endX: endX };
    }

    // ===== Input =====
    toLogical(x, y) {
      return { x: (x - this.offsetX) / this.scale, y: (y - this.offsetY) / this.scale };
    }
    hot(x, y, w, h, id, onTap, opts) {
      opts = opts || {};
      this.hotspots.push({ x: x, y: y, w: w, h: h, id: id, onTap: onTap, onDown: opts.onDown });
    }
    findHotspot(x, y) {
      for (let i = this.hotspots.length - 1; i >= 0; i--) {
        const h = this.hotspots[i];
        if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
      }
      return null;
    }
    pointerDown(x, y) {
      this.synth.ensure();
      this.audioUnlocked = true;
      if (this.save.sound) this.synth.startMusic();
      const p = this.toLogical(x, y);
      if (p.x < 0 || p.y < 0 || p.x > this.W || p.y > this.H) return;
      this.pointer = p;
      this.isPointerDown = true;
      this.downConsumed = false;
      const h = this.findHotspot(p.x, p.y);
      if (h) {
        this.pressedId = h.id;
        if (h.onDown) {
          this.downConsumed = true;
          h.onDown();
        }
      } else {
        this.pressedId = null;
      }
    }
    pointerMove(x, y) {
      const p = this.toLogical(x, y);
      this.pointer = p;
      if (!this.isPointerDown) {
        const h = this.findHotspot(p.x, p.y);
        this.hoverId = h ? h.id : null;
      }
    }
    pointerUp(x, y) {
      if (!this.isPointerDown) return;
      const p = this.toLogical(x, y);
      const h = this.findHotspot(p.x, p.y);
      const pressed = this.pressedId;
      const consumed = this.downConsumed;
      this.isPointerDown = false;
      this.pressedId = null;
      this.downConsumed = false;
      this.pointer = p;
      if (!consumed && h && h.id === pressed && h.onTap) {
        h.onTap();
      } else if (h) {
        this.hoverId = h.id;
      }
    }
    pointerCancel() {
      this.isPointerDown = false;
      this.pressedId = null;
      this.downConsumed = false;
    }
    handleKey(key) {
      if (key === ' ' || key === 'Spacebar' || key === 'Enter') {
        if (this.modal === 'howto' || this.modal === 'confirmReset') { this.closeModal(); return; }
        if (this.screen === 'home') { this.startLevel(Math.min(this.save.unlocked - 1, LEVELS.length - 1)); return; }
        if (this.screen === 'map') { this.startLevel(Math.min(this.save.unlocked - 1, LEVELS.length - 1)); return; }
        if (this.screen === 'game') {
          if (this.phase === 'build') this.startVibe();
          else if (this.phase === 'reveal') this.skipReveal();
          else if (this.phase === 'vibe') this.lockVibe();
          else if (this.phase === 'result') {
            if (this.result && this.result.stars > 0) this.nextLevel();
            else this.retryLevel();
          }
          return;
        }
        if (this.screen === 'ending') { this.openMap(); return; }
      }
      if (key === 'Escape') {
        if (this.modal) { this.closeModal(); return; }
        if (this.screen === 'game' && this.phase === 'build') { this.openMap(); return; }
        if (this.screen === 'map' || this.screen === 'ending') { this.goHome(); return; }
      }
    }

    // ===== Frame loop =====
    loop(now) {
      const ms = typeof now === 'number' ? now : this.platform.now();
      if (!this.lastNow) this.lastNow = ms;
      const dt = Math.min(0.05, Math.max(0, (ms - this.lastNow) / 1000));
      this.lastNow = ms;
      this.nowMs = ms;
      this.time = ms / 1000;
      this.update(dt);
      this.draw();
      this.rafId = this.platform.requestAnimationFrame(this.loop);
    }

    draw() {
      const ctx = this.ctx;
      const dpr = this.dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (this.isDesktopFrame) {
        // dark desk backdrop
        ctx.fillStyle = '#241E3A';
        ctx.fillRect(0, 0, this.viewW, this.viewH);
        ctx.save();
        ctx.globalAlpha = 0.18;
        for (let i = 0; i < 18; i++) {
          const px = ((i * 97) % 100) / 100 * this.viewW;
          const py = ((i * 53) % 100) / 100 * this.viewH;
          drawEmoji(ctx, i % 2 === 0 ? '✨' : '⚙️', px, py, 28);
        }
        ctx.restore();
        // phone shadow
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.45)';
        ctx.shadowBlur = 34;
        ctx.shadowOffsetY = 16;
        fillRR(ctx, this.offsetX, this.offsetY, this.W * this.scale, this.H * this.scale, 34 * this.scale, C.bg);
        ctx.restore();
      } else {
        ctx.fillStyle = C.bg;
        ctx.fillRect(0, 0, this.viewW, this.viewH);
      }

      ctx.save();
      ctx.translate(this.offsetX, this.offsetY);
      ctx.scale(this.scale, this.scale);
      if (this.isDesktopFrame) {
        rr(ctx, 0, 0, this.W, this.H, 34);
        ctx.clip();
      } else {
        rr(ctx, 0, 0, this.W, this.H, 0);
        ctx.clip();
      }

      this.hotspots = [];
      this.drawBackground(ctx);
      if (this.screen === 'home') this.drawHome(ctx);
      else if (this.screen === 'map') this.drawMap(ctx);
      else if (this.screen === 'game') this.drawGame(ctx);
      else if (this.screen === 'ending') this.drawEnding(ctx);

      if (this.modal) {
        this.hotspots = [];
        if (this.modal === 'howto') this.drawHowtoModal(ctx);
        else if (this.modal === 'confirmReset') this.drawResetModal(ctx);
      }
      this.drawToast(ctx);
      ctx.restore();

      if (this.isDesktopFrame) {
        ctx.save();
        ctx.translate(this.offsetX, this.offsetY);
        ctx.scale(this.scale, this.scale);
        strokeRR(ctx, 0, 0, this.W, this.H, 34, C.ink, 4);
        ctx.restore();
      }
    }

    // ===== Drawing helpers =====
    drawBackground(ctx) {
      const W = this.W, H = this.H;
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#FFF9EB');
      g.addColorStop(0.55, '#FFF1CF');
      g.addColorStop(1, '#FFE1AA');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      ctx.save();
      ctx.globalAlpha = 0.34;
      ctx.fillStyle = '#FFD78A';
      ctx.beginPath(); ctx.arc(W * 0.92, H * 0.10, 118, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFE7B2';
      ctx.beginPath(); ctx.arc(W * 0.06, H * 0.55, 132, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#C9F0FF';
      ctx.beginPath(); ctx.arc(W * 0.88, H * 0.88, 104, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.fillStyle = 'rgba(33,27,53,0.055)';
      for (let yy = 26; yy < H; yy += 38) {
        const start = (Math.floor(yy / 38) % 2) ? 10 : 28;
        for (let xx = start; xx < W; xx += 38) {
          ctx.beginPath(); ctx.arc(xx, yy, 1.4, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();

      const motes = ['⚙️', '✨', '🚀', '🧩', '💡', '🎈'];
      const span = Math.max(220, H - 180);
      for (let i = 0; i < motes.length; i++) {
        const x = 26 + ((i * 73) % 330) + Math.sin(this.time * 0.35 + i * 1.7) * 18;
        const y = 86 + ((i * 137) % span) + Math.cos(this.time * 0.28 + i) * 14;
        ctx.save();
        ctx.globalAlpha = 0.10;
        drawEmoji(ctx, motes[i], x, y, 28 + (i % 3) * 7);
        ctx.restore();
      }
    }

    drawToast(ctx) {
      if (!this.toast) return;
      const elapsed = this.time - this.toast.start;
      if (elapsed > this.toast.dur) { this.toast = null; return; }
      let alpha = 1;
      if (elapsed < 0.18) alpha = elapsed / 0.18;
      else if (elapsed > this.toast.dur - 0.3) alpha = (this.toast.dur - elapsed) / 0.3;
      alpha = clamp(alpha, 0, 1);
      setFont(ctx, 12.5, 800);
      const tw = ctx.measureText(this.toast.text).width;
      const w = Math.min(this.W - 24, tw + 32);
      const h = 34;
      const x = (this.W - w) / 2;
      let y = 8;
      if (this.modal) y = 16;
      else if (this.screen === 'home') y = 62;
      else if (this.screen === 'map') y = 84;
      else if (this.screen === 'ending') y = 64;
      ctx.save();
      ctx.globalAlpha = alpha;
      fillRR(ctx, x, y + 3, w, h, 17, C.ink);
      fillRR(ctx, x, y, w, h, 17, C.ink);
      strokeRR(ctx, x, y, w, h, 17, C.paper, 2);
      drawText(ctx, this.toast.text, this.W / 2, y + h / 2 + 1, 12.5, C.paper, { weight: 800 });
      ctx.restore();
    }

    drawIconButton(ctx, cx, cy, r, label, opts) {
      opts = opts || {};
      const id = opts.id;
      const pressed = id && this.pressedId === id && this.isPointerDown;
      const off = pressed ? 2 : 0;
      ctx.save();
      ctx.fillStyle = C.ink;
      ctx.beginPath(); ctx.arc(cx, cy + 3, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = opts.fill || C.paper;
      ctx.beginPath(); ctx.arc(cx, cy + off, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = opts.border || 2.5;
      ctx.stroke();
      if (opts.emoji) drawEmoji(ctx, opts.emoji, cx, cy + off + 0.5, opts.size || r * 1.05);
      else drawText(ctx, label, cx, cy + off + 1, opts.fontSize || r * 1.2, C.ink, { weight: 900 });
      ctx.restore();
      if (id) this.hot(cx - r - 3, cy - r - 3, (r + 3) * 2, (r + 3) * 2 + 3, id, opts.onTap, { onDown: opts.onDown });
    }

    drawButton(ctx, x, y, w, h, label, opts) {
      opts = opts || {};
      const id = opts.id;
      const pressed = id && this.pressedId === id && this.isPointerDown;
      const off = pressed ? 3 : 0;
      const fill = opts.fill || C.lime;
      const r = opts.radius || 16;
      if (!opts.disabled) {
        fillRR(ctx, x, y + 5, w, h, r, C.ink);
        fillRR(ctx, x, y + off, w, h, r, fill);
        strokeRR(ctx, x, y + off, w, h, r, C.ink, opts.border || 3);
        if (!pressed) fillRR(ctx, x + 8, y + off + 5, w - 16, Math.min(9, h * 0.16), 4.5, 'rgba(255,255,255,0.32)');
        drawText(ctx, label, x + w / 2, y + off + h / 2 + 1, opts.size || 18, opts.color || C.ink, { weight: 900 });
      } else {
        fillRR(ctx, x, y + 3, w, h, r, C.grayBorder);
        fillRR(ctx, x, y + off, w, h, r, C.grayLight);
        strokeRR(ctx, x, y + off, w, h, r, C.grayBorder, 2.5);
        drawText(ctx, label, x + w / 2, y + off + h / 2 + 1, opts.size || 18, C.gray, { weight: 900 });
      }
      if (id && !opts.disabled) this.hot(x, y, w, h + 5, id, opts.onTap, { onDown: opts.onDown });
    }

    drawBubble(ctx, text, x, y, w, h, fill, tail) {
      ctx.save();
      fillRR(ctx, x, y + 3, w, h, 12, C.ink);
      fillRR(ctx, x, y, w, h, 12, fill || C.white);
      strokeRR(ctx, x, y, w, h, 12, C.ink, 2.5);
      if (tail === 'left') {
        ctx.beginPath();
        ctx.moveTo(x + 1, y + h * 0.55);
        ctx.lineTo(x - 9, y + h * 0.72);
        ctx.lineTo(x + 1, y + h * 0.78);
        ctx.closePath();
        ctx.fillStyle = fill || C.white; ctx.fill();
        ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.stroke();
      } else if (tail === 'right') {
        ctx.beginPath();
        ctx.moveTo(x + w - 1, y + h * 0.5);
        ctx.lineTo(x + w + 9, y + h * 0.68);
        ctx.lineTo(x + w - 1, y + h * 0.76);
        ctx.closePath();
        ctx.fillStyle = fill || C.white; ctx.fill();
        ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.stroke();
      }
      drawText(ctx, text, x + w / 2, y + h / 2 + 1, 12.5, C.ink, { weight: 900 });
      ctx.restore();
    }

    drawConfetti(ctx) {
      for (let i = 0; i < this.confetti.length; i++) {
        const p = this.confetti[i];
        ctx.save();
        ctx.globalAlpha = clamp(p.life, 0, 1);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === 'circle') {
          ctx.beginPath(); ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size * 0.32, p.size, p.size * 0.64);
        }
        ctx.restore();
      }
    }

    drawLevelStars(ctx, x, y, earned, gap, r) {
      gap = gap || 15; r = r || 5.5;
      for (let k = 0; k < 3; k++) {
        drawStar(ctx, x + (k - 1) * gap, y, r, k < earned, C.yellow);
      }
    }

    // ===== Home =====
    drawHome(ctx) {
      const W = this.W, H = this.H;
      const compact = H < 720;
      const delivered = this.deliveredCount();
      const stars = this.totalStars();

      // top pill
      const badge = 'VIBE CODING 小游戏';
      const bw = measurePill(ctx, badge, { size: 11, padX: 12 }) + 6;
      ctx.save();
      ctx.translate(W / 2, compact ? 42 : 46);
      ctx.rotate(-0.025);
      fillRR(ctx, -bw / 2, -11, bw, 24, 12, C.ink);
      fillRR(ctx, -bw / 2, -13, bw, 24, 12, C.yellow);
      strokeRR(ctx, -bw / 2, -13, bw, 24, 12, C.ink, 2.5);
      drawText(ctx, badge, 0, 0, 11, C.ink, { weight: 900 });
      ctx.restore();

      this.drawIconButton(ctx, W - 30, compact ? 40 : 44, 17, '', {
        emoji: this.save.sound ? '🔊' : '🔇', id: 'soundHome', onTap: () => this.toggleSound()
      });

      // title
      const titleY = compact ? 116 : 136;
      const titleSize = compact ? 52 : 60;
      ctx.save();
      ctx.translate(W / 2, titleY);
      ctx.rotate(-0.03 + Math.sin(this.time * 1.6) * 0.008);
      setFont(ctx, titleSize, 900);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.fillStyle = C.ink;
      ctx.fillText('能跑就行！', 5, 6);
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 12;
      ctx.strokeText('能跑就行！', 0, 0);
      ctx.fillStyle = C.lime;
      ctx.fillText('能跑就行！', 0, 0);
      ctx.restore();

      // subtitle highlight
      const subY = titleY + (compact ? 48 : 58);
      setFont(ctx, 17, 900);
      const sub = '甲方一句话，AI 跑断腿';
      const sw = ctx.measureText(sub).width + 26;
      ctx.save();
      ctx.translate(W / 2, subY);
      ctx.rotate(0.012);
      fillRR(ctx, -sw / 2, -14, sw, 28, 8, C.yellow);
      drawText(ctx, sub, 0, 1, 17, C.ink, { weight: 900 });
      ctx.restore();

      // hero
      const hy = compact ? 300 : 344;
      const hs = compact ? 0.86 : 1;
      const orbitR = 104 * hs;
      const bob = Math.sin(this.time * 2.2) * 5 * hs;

      // dashed orbit
      ctx.save();
      ctx.strokeStyle = 'rgba(33,27,53,0.28)';
      ctx.lineWidth = 2;
      setDash(ctx, [7, 8]);
      ctx.lineDashOffset = -this.time * 12;
      ctx.beginPath(); ctx.arc(W / 2, hy, orbitR, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      // shadow under pig
      ctx.save();
      ctx.fillStyle = 'rgba(33,27,53,0.12)';
      ellipsePath(ctx, W / 2, hy + 62 * hs, 54 * hs, 12 * hs); ctx.fill();
      ctx.restore();

      // pig
      ctx.save();
      ctx.translate(W / 2, hy + bob);
      ctx.rotate(Math.sin(this.time * 1.8) * 0.045);
      drawEmoji(ctx, '🐷', 0, 0, 96 * hs);
      ctx.restore();

      // orbiting parts
      const orbitParts = ['🚀', '🪶', '🎈', '🌶️'];
      for (let i = 0; i < orbitParts.length; i++) {
        const ang = this.time * 0.62 + i * (Math.PI / 2) + 0.4;
        const px = W / 2 + Math.cos(ang) * orbitR;
        const py = hy + Math.sin(ang) * orbitR * 0.72;
        const pr = 19 * hs;
        ctx.save();
        ctx.fillStyle = C.ink;
        ctx.beginPath(); ctx.arc(px, py + 3, pr, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = C.paper;
        ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.stroke();
        drawEmoji(ctx, orbitParts[i], px, py + 0.5, 22 * hs);
        ctx.restore();
      }

      // sparkles
      ctx.save();
      ctx.globalAlpha = 0.75 + 0.25 * Math.sin(this.time * 4);
      drawEmoji(ctx, '✨', W / 2 + 74 * hs, hy - 62 * hs, 24 * hs);
      ctx.restore();

      // client avatar + speech bubble
      const avX = W / 2 - 122 * hs, avY = hy - 74 * hs;
      ctx.save();
      ctx.fillStyle = C.ink;
      ctx.beginPath(); ctx.arc(avX, avY + 3, 22 * hs, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C.yellow;
      ctx.beginPath(); ctx.arc(avX, avY, 22 * hs, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.stroke();
      drawEmoji(ctx, '🤵', avX, avY + 0.5, 26 * hs);
      ctx.restore();
      ctx.save();
      ctx.translate(W / 2 - 92 * hs, hy - 98 * hs);
      ctx.rotate(-0.035);
      this.drawBubble(ctx, '能跑就行！', 0, 0, 104, 34, C.white, 'left');
      ctx.restore();

      // second bubble
      ctx.save();
      ctx.translate(W / 2 + 28 * hs, hy + 46 * hs);
      ctx.rotate(0.025);
      this.drawBubble(ctx, '再加个会飞的！', 0, 0, 124, 34, C.yellow, 'left');
      ctx.restore();

      // progress pill
      const hasProgress = delivered > 0;
      if (hasProgress) {
        const prog = '已交付 ' + delivered + '/12 单 · ⭐ ' + stars + '/36';
        setFont(ctx, 12.5, 800);
        const pw = ctx.measureText(prog).width + 34;
        const py = compact ? 416 : 474;
        fillRR(ctx, W / 2 - pw / 2, py + 3, pw, 30, 15, C.ink);
        fillRR(ctx, W / 2 - pw / 2, py, pw, 30, 15, C.paper);
        strokeRR(ctx, W / 2 - pw / 2, py, pw, 30, 15, C.ink, 2.5);
        drawText(ctx, prog, W / 2, py + 16, 12.5, C.ink, { weight: 800 });
      }

      // CTA
      const ctaY = compact ? 466 : 534;
      if (this.save.completed) {
        this.drawButton(ctx, 42, ctaY, W - 84, compact ? 58 : 62, '🏆 查看成绩单', {
          id: 'homeEnding', fill: C.yellow, size: compact ? 19 : 21, onTap: () => this.openEnding()
        });
        this.drawButton(ctx, 72, ctaY + (compact ? 72 : 78), W - 144, 48, '🗂️ 关卡选择（重玩）', {
          id: 'homeMap', fill: C.paper, size: 16, onTap: () => this.openMap()
        });
      } else {
        const label = hasProgress ? '继续接单 →' : '开始接单 →';
        this.drawButton(ctx, 42, ctaY, W - 84, compact ? 58 : 62, label, {
          id: 'homeStart', fill: C.lime, size: compact ? 20 : 22,
          onTap: () => this.startLevel(Math.min(this.save.unlocked - 1, LEVELS.length - 1))
        });
        this.drawButton(ctx, 72, ctaY + (compact ? 72 : 78), W - 144, 48, '🗂️ 关卡选择', {
          id: 'homeMap', fill: C.paper, size: 16, onTap: () => this.openMap()
        });
      }

      // howto text button
      const howY = ctaY + (compact ? 136 : 146);
      const howLabel = '怎么玩？';
      setFont(ctx, 13, 800);
      const hw = ctx.measureText(howLabel).width;
      drawText(ctx, howLabel, W / 2, howY, 13, C.inkSoft, { weight: 800 });
      ctx.save();
      ctx.strokeStyle = C.inkSoft; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(W / 2 - hw / 2, howY + 9); ctx.lineTo(W / 2 + hw / 2, howY + 9); ctx.stroke();
      ctx.restore();
      this.hot(W / 2 - 40, howY - 16, 80, 34, 'homeHowto', () => this.openHowto());

      // footer
      drawText(ctx, '12 单 · 36 星 · 3 秒上手', W / 2, H - 24, 11, C.gray, { weight: 700 });
    }

    // ===== Level map =====
    drawMap(ctx) {
      const W = this.W, H = this.H;
      this.drawIconButton(ctx, 30, 42, 18, '←', { id: 'mapBack', fontSize: 22, onTap: () => this.goHome() });
      drawText(ctx, '接单大厅', W / 2, 42, 23, C.ink, { weight: 900 });
      this.drawIconButton(ctx, W - 30, 42, 18, '', {
        emoji: this.save.sound ? '🔊' : '🔇', id: 'soundMap', onTap: () => this.toggleSound()
      });
      drawText(ctx, '选一单开工 · 集满 3 星才算真能跑', W / 2, 76, 12, C.gray, { weight: 700 });

      // stars pill
      const starText = '⭐ ' + this.totalStars() + ' / 36';
      setFont(ctx, 12.5, 800);
      const spw = ctx.measureText(starText).width + 30;
      fillRR(ctx, W / 2 - spw / 2, 92, spw, 26, 13, C.yellowPale);
      strokeRR(ctx, W / 2 - spw / 2, 92, spw, 26, 13, C.ink, 2);
      drawText(ctx, starText, W / 2, 106, 12.5, C.ink, { weight: 800 });

      const cols = 3, gap = 10, padX = 18, top = 132;
      const cardW = (W - padX * 2 - gap * 2) / cols;
      const bottomLimit = H - 108;
      const cardH = clamp((bottomLimit - top - gap * 3) / 4, 82, 108);

      for (let i = 0; i < LEVELS.length; i++) {
        const lv = LEVELS[i];
        const col = i % 3, row = Math.floor(i / 3);
        const x = padX + col * (cardW + gap);
        const y = top + row * (cardH + gap);
        const unlocked = i < this.save.unlocked;
        const earned = this.save.stars[lv.id] || 0;
        const current = unlocked && earned === 0 && i === Math.min(this.save.unlocked - 1, LEVELS.length - 1);
        const id = 'lv_' + i;
        const pressed = this.pressedId === id && this.isPointerDown;
        const off = pressed ? 2 : 0;

        fillRR(ctx, x, y + 4, cardW, cardH, 16, C.ink);
        fillRR(ctx, x, y + off, cardW, cardH, 16, unlocked ? (earned > 0 ? '#FFF9E8' : C.paper) : C.grayLight);
        strokeRR(ctx, x, y + off, cardW, cardH, 16, unlocked ? C.ink : C.grayBorder, 3);

        if (current) {
          ctx.save();
          ctx.globalAlpha = 0.45 + 0.25 * Math.sin(this.time * 4);
          strokeRR(ctx, x - 3, y + off - 3, cardW + 6, cardH + 6, 18, C.limeDark, 3);
          ctx.restore();
        }

        drawText(ctx, '第' + lv.id + '单', x + 10, y + off + 16, 10, unlocked ? C.gray : '#9B9384', { align: 'left', weight: 800 });
        drawEmoji(ctx, unlocked ? lv.emoji : '🔒', x + cardW / 2, y + off + cardH * 0.40, unlocked ? 36 : 27);
        drawText(ctx, unlocked ? lv.name : '待解锁', x + cardW / 2, y + off + cardH - 35, 12, unlocked ? C.ink : C.gray, { weight: 900 });
        this.drawLevelStars(ctx, x + cardW / 2, y + off + cardH - 16, earned, 15, 5.5);

        if (current) {
          drawPill(ctx, 'NEW', x + cardW - 39, y + off + 8, { size: 8.5, padX: 6, h: 16, bg: C.coral, fg: C.white, weight: 900 });
        }

        this.hot(x, y, cardW, cardH + 4, id, () => {
          if (i >= this.save.unlocked) {
            this.showToast('🔒 先完成上一单才能解锁');
            this.synth.play('deny');
          } else {
            this.startLevel(i);
          }
        });
      }

      const gridBottom = top + 4 * cardH + 3 * gap;
      if (H >= 780) {
        const tip = '💡 主需求 + 预算 + 隐藏需求 = 3 星';
        const tw = measurePill(ctx, tip, { size: 11.5, padX: 12 });
        const ty = gridBottom + 28;
        fillRR(ctx, W / 2 - tw / 2, ty + 3, tw, 30, 15, C.ink);
        fillRR(ctx, W / 2 - tw / 2, ty, tw, 30, 15, C.paper);
        strokeRR(ctx, W / 2 - tw / 2, ty, tw, 30, 15, C.ink, 2);
        drawText(ctx, tip, W / 2, ty + 16, 11.5, C.ink, { weight: 800 });
        drawText(ctx, '0 星要重做，1 星以上解锁下一单', W / 2, ty + 52, 10.5, C.gray, { weight: 700 });
      }

      if (this.save.completed) {
        this.drawButton(ctx, (W - 236) / 2, H - 90, 236, 48, '🏆 查看成绩单', {
          id: 'mapEnding', fill: C.yellow, size: 17, onTap: () => this.openEnding()
        });
      } else {
        drawText(ctx, '完成全部 12 单即可解锁成绩单', W / 2, H - 66, 12, C.gray, { weight: 700 });
      }

      // reset link
      const resetLabel = '重置存档';
      setFont(ctx, 10.5, 700);
      const rw = ctx.measureText(resetLabel).width;
      drawText(ctx, resetLabel, W / 2, H - 26, 10.5, C.gray, { weight: 700 });
      ctx.save();
      ctx.strokeStyle = C.gray; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(W / 2 - rw / 2, H - 21); ctx.lineTo(W / 2 + rw / 2, H - 21); ctx.stroke();
      ctx.restore();
      this.hot(W / 2 - 38, H - 42, 76, 32, 'mapReset', () => this.openResetConfirm());
    }

    // ===== Modals =====
    drawHowtoModal(ctx) {
      const W = this.W, H = this.H;
      ctx.fillStyle = C.darkOverlay;
      ctx.fillRect(0, 0, W, H);
      const cardW = W - 44;
      const cardH = Math.min(H - 56, 500);
      const x = 22, y = (H - cardH) / 2;
      fillRR(ctx, x, y + 6, cardW, cardH, 22, C.ink);
      fillRR(ctx, x, y, cardW, cardH, 22, C.paper);
      strokeRR(ctx, x, y, cardW, cardH, 22, C.ink, 4);

      drawText(ctx, '怎么玩？', x + cardW / 2, y + 36, 25, C.ink, { weight: 900 });
      drawText(ctx, '3 秒上手，3 星交差', x + cardW / 2, y + 64, 12, C.gray, { weight: 700 });

      const rows = [
        { icon: '📋', title: '看需求', desc: '甲方给一句话 + 预算；第一次运行会弹出改需求定格，揭晓隐藏条件。' },
        { icon: '🧩', title: '拼零件', desc: '点零件装上/卸下，凑够属性，别超预算和零件位。' },
        { icon: '✨', title: 'VIBE 一下', desc: '指针滑到黄区时点按钮；完美 VIBE 会定格爆金色彩带，然后看机器运行。' },
        { icon: '⭐', title: '拿三星', desc: '主需求、预算、隐藏需求各 1 星；0 星重做，1 星以上解锁下一单。' }
      ];
      let ry = y + 84;
      for (let i = 0; i < rows.length; i++) {
        const r = rows[i];
        ctx.save();
        ctx.fillStyle = C.yellowPale;
        ctx.beginPath(); ctx.arc(x + 36, ry + 22, 18, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
        drawEmoji(ctx, r.icon, x + 36, ry + 22.5, 20);
        drawText(ctx, r.title, x + 64, ry + 11, 15, C.ink, { align: 'left', weight: 900 });
        drawWrapped(ctx, r.desc, x + 64, ry + 33, cardW - 88, 16, 11.2, C.inkSoft, { weight: 700 });
        ry += 72;
      }

      // legend
      const legend = [
        { t: '⚡ 动力', bg: C.coralPale },
        { t: '🪶 升力', bg: C.bluePale },
        { t: '🛡️ 稳定', bg: '#DDF7E8' },
        { t: '🤪 离谱', bg: C.purplePale }
      ];
      setFont(ctx, 10.5, 800);
      const widths = legend.map((l) => ctx.measureText(l.t).width + 16);
      const totalW = widths.reduce((a, b) => a + b, 0) + 6 * (legend.length - 1);
      let lx = x + (cardW - totalW) / 2;
      const ly = y + cardH - 108;
      for (let i = 0; i < legend.length; i++) {
        fillRR(ctx, lx, ly, widths[i], 24, 12, legend[i].bg);
        strokeRR(ctx, lx, ly, widths[i], 24, 12, C.ink, 1.5);
        drawText(ctx, legend[i].t, lx + widths[i] / 2, ly + 12.5, 10.5, C.ink, { weight: 800 });
        lx += widths[i] + 6;
      }
      drawText(ctx, '零件卡上的「力 / 升 / 稳 / 野」就是这四项属性', x + cardW / 2, ly + 36, 10, C.gray, { weight: 700 });

      this.drawButton(ctx, x + 26, y + cardH - 62, cardW - 52, 46, '学会了，开干！', {
        id: 'howtoClose', fill: C.lime, size: 17, onTap: () => this.closeModal()
      });
    }

    drawResetModal(ctx) {
      const W = this.W, H = this.H;
      ctx.fillStyle = C.darkOverlay;
      ctx.fillRect(0, 0, W, H);
      const w = W - 88, h = 214, x = 44, y = (H - h) / 2;
      fillRR(ctx, x, y + 6, w, h, 20, C.ink);
      fillRR(ctx, x, y, w, h, 20, C.paper);
      strokeRR(ctx, x, y, w, h, 20, C.ink, 4);
      drawText(ctx, '清空存档？', x + w / 2, y + 42, 22, C.ink, { weight: 900 });
      drawWrapped(ctx, '所有星星和进度都会消失，确定要重来吗？', x + w / 2, y + 84, w - 36, 18, 11.5, C.gray, { weight: 700, align: 'center' });
      this.drawButton(ctx, x + 20, y + h - 64, 116, 42, '再想想', {
        id: 'resetCancel', fill: C.paper, size: 15, radius: 14, onTap: () => this.closeModal()
      });
      this.drawButton(ctx, x + w - 136, y + h - 64, 116, 42, '确认清空', {
        id: 'resetConfirm', fill: C.coral, color: C.white, size: 15, radius: 14, onTap: () => this.resetProgress()
      });
    }

    // ===== Game screen =====
    reqText(req, short) {
      const keys = Object.keys(req || {});
      return keys.map((k) => {
        const s = STAT_MAP[k];
        return short ? s.icon + s.short + '≥' + req[k] : s.icon + s.label + '≥' + req[k];
      }).join(short ? ' ' : ' · ');
    }
    reqDetail(req, stats) {
      const keys = Object.keys(req || {});
      return keys.map((k) => STAT_MAP[k].label + ' ' + (stats[k] || 0) + '/' + req[k]).join(' · ');
    }
    drawCloud(ctx, x, y, s) {
      ctx.save();
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.beginPath();
      ctx.arc(x, y, 13 * s, 0, Math.PI * 2);
      ctx.arc(x + 15 * s, y - 6 * s, 17 * s, 0, Math.PI * 2);
      ctx.arc(x + 34 * s, y, 14 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    drawChips(ctx, chips, x, y, maxW) {
      let cx = x, cy = y;
      for (let i = 0; i < chips.length; i++) {
        const c = chips[i];
        const w = measurePill(ctx, c.text, { size: 10, padX: 7 });
        if (cx + w > x + maxW && cx > x) {
          cx = x; cy += 23;
        }
        drawPill(ctx, c.text, cx, cy, {
          size: 10, padX: 7, h: 20, bg: c.bg, fg: c.fg, stroke: c.stroke || C.ink, strokeW: 1.5
        });
        cx += w + 5;
      }
      return cy + 20;
    }
    drawGame(ctx) {
      const l = this.computeLayout();
      this.layout = l;
      const W = this.W, H = this.H;
      const level = LEVELS[this.levelIndex];
      const stats = this.getStats(this.selected);

      // header
      this.drawIconButton(ctx, 28, l.headerH / 2, 17, '←', {
        id: 'gameBack', fontSize: 21,
        onTap: () => {
          if (this.phase === 'run' || this.phase === 'vibe' || this.phase === 'reveal' || this.phase === 'vibeHit') {
            this.showToast('等这一单跑完再走嘛');
            return;
          }
          this.openMap();
        }
      });
      const title = '第 ' + level.id + ' 单 · ' + level.name;
      const tw = measurePill(ctx, title, { size: 13, padX: 14 });
      fillRR(ctx, W / 2 - tw / 2, l.headerH / 2 - 15, tw, 30, 15, C.paper);
      strokeRR(ctx, W / 2 - tw / 2, l.headerH / 2 - 15, tw, 30, 15, C.ink, 2.5);
      drawText(ctx, title, W / 2, l.headerH / 2 + 1, 13, C.ink, { weight: 900 });
      this.drawIconButton(ctx, W - 28, l.headerH / 2, 17, '', {
        emoji: this.save.sound ? '🔊' : '🔇', id: 'soundGame', onTap: () => this.toggleSound()
      });

      this.drawClientCard(ctx, l.client, level, stats);
      this.drawStage(ctx, l.stage, level, stats);
      this.drawStatsRow(ctx, l.stats, level, stats);
      this.drawBudgetRow(ctx, l.budget, level, stats);
      this.drawPartsTray(ctx, l.tray, level);
      this.drawActionBar(ctx, l.action, level);

      if (this.phase === 'reveal' && this.reveal) {
        this.hotspots = [];
        this.drawReveal(ctx);
      } else if (this.phase === 'vibeHit' && this.vibeHit) {
        this.hotspots = [];
        this.drawVibeHit(ctx);
      }
      if (this.phase === 'result' && this.result) {
        this.hotspots = [];
        this.drawResult(ctx);
      }
    }

    drawClientCard(ctx, r, level, stats) {
      drawCard(ctx, r.x, r.y, r.w, r.h, 18, C.paper, 4);
      // avatar
      const ax = r.x + 33, ay = r.y + r.h / 2;
      ctx.save();
      ctx.fillStyle = C.ink;
      ctx.beginPath(); ctx.arc(ax, ay + 3, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C.yellow;
      ctx.beginPath(); ctx.arc(ax, ay, 22, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.stroke();
      drawEmoji(ctx, '🤵', ax, ay + 0.5, 26);
      ctx.restore();

      drawText(ctx, '甲方需求', r.x + 64, r.y + 13, 9.5, C.coralDark, { align: 'left', weight: 900 });
      const reqSize = this.W < 380 ? 13.5 : (this.layout.small ? 14 : 15.5);
      drawWrapped(ctx, level.request, r.x + 64, r.y + (this.layout.small ? 29 : 32), r.w - 80, this.layout.small ? 17 : 19, reqSize, C.ink, { weight: 900, align: 'left' });

      const chips = [];
      chips.push({ text: '💰≤' + level.budget, bg: C.yellowPale, fg: C.ink });
      Object.keys(level.req || {}).forEach((k) => {
        chips.push({ text: STAT_MAP[k].icon + STAT_MAP[k].short + '≥' + level.req[k], bg: C.coralPale, fg: C.ink });
      });
      if (level.must && level.must.length > 0) {
        const mustNames = level.must.map((id) => PART_MAP[id].emoji + PART_MAP[id].name).join('');
        chips.push({ text: '必带' + mustNames, bg: C.bluePale, fg: C.ink });
      }
      if (this.hiddenRevealed) {
        const hiddenKeys = Object.keys(level.hidden || {});
        const hText = hiddenKeys.map((k) => STAT_MAP[k].short + '≥' + level.hidden[k]).join(' ');
        chips.push({ text: '🤫 ' + hText, bg: C.purple, fg: C.white, stroke: C.purpleDark });
      } else {
        const pulse = 0.65 + 0.35 * Math.sin(this.time * 5);
        chips.push({ text: '❓ 隐藏', bg: C.purplePale, fg: C.purpleDark, stroke: C.purple, pulse: pulse });
      }
      const chipsY = r.y + r.h - 28;
      // custom chips with optional pulse
      const chipSize = this.W < 380 ? 9.2 : 10;
      const chipPad = this.W < 380 ? 5 : 7;
      const chipGap = this.W < 380 ? 4 : 5;
      const freshHidden = this.hiddenRevealed && this.revealFlash && (this.time - this.revealFlash) < 2.2;
      let cx = r.x + 64, cy = chipsY;
      for (let i = 0; i < chips.length; i++) {
        const c = chips[i];
        const w = measurePill(ctx, c.text, { size: chipSize, padX: chipPad });
        if (cx + w > r.x + r.w - 8 && cx > r.x + 64) { cx = r.x + 64; cy += 23; }
        ctx.save();
        if (c.pulse != null) ctx.globalAlpha = c.pulse;
        if (freshHidden && this.hiddenRevealed && i === chips.length - 1) {
          const pulse = 1 + 0.07 * Math.sin((this.time - this.revealFlash) * 18);
          ctx.translate(cx + w / 2, cy + 10);
          ctx.scale(pulse, pulse);
          ctx.translate(-(cx + w / 2), -(cy + 10));
        }
        drawPill(ctx, c.text, cx, cy, { size: chipSize, padX: chipPad, h: 20, bg: c.bg, fg: c.fg, stroke: c.stroke || C.ink, strokeW: 1.5 });
        ctx.restore();
        cx += w + chipGap;
      }
    }

    drawStatsRow(ctx, r, level, stats) {
      const gap = 6;
      const cw = (r.w - gap * 3) / 4;
      for (let i = 0; i < STAT_DEFS.length; i++) {
        const def = STAT_DEFS[i];
        const x = r.x + i * (cw + gap), y = r.y;
        const val = stats[def.key] || 0;
        const req = level.req ? level.req[def.key] : null;
        const met = req == null || val >= req;
        fillRR(ctx, x, y + 3, cw, r.h, 14, C.ink);
        fillRR(ctx, x, y, cw, r.h, 14, req != null ? (met ? '#F2FFE0' : '#FFF0ED') : C.paper);
        strokeRR(ctx, x, y, cw, r.h, 14, C.ink, 2.5);

        drawEmoji(ctx, def.icon, x + 14, y + 15, 12);
        drawText(ctx, def.label, x + 24, y + 15, 10.5, C.gray, { align: 'left', weight: 800 });
        drawText(ctx, String(val), x + 9, y + (r.h < 52 ? 31 : 35), 22, val < 0 ? C.danger : (req != null && !met ? C.danger : C.ink), { align: 'left', weight: 900 });
        if (req != null) {
          drawText(ctx, '需≥' + req, x + cw - 7, y + (r.h < 52 ? 30 : 34), 9.2, met ? C.success : C.danger, { align: 'right', weight: 900 });
        }
        const barX = x + 8, barY = y + r.h - 8, barW = cw - 16, barH = 4;
        fillRR(ctx, barX, barY, barW, barH, 2, 'rgba(33,27,53,0.12)');
        const ratio = clamp(val / 10, 0, 1);
        if (ratio > 0) fillRR(ctx, barX, barY, Math.max(2, barW * ratio), barH, 2, def.color);
        if (req != null) {
          const tx = barX + barW * clamp(req / 10, 0, 1);
          ctx.save();
          ctx.strokeStyle = C.ink; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(tx, barY - 2); ctx.lineTo(tx, barY + barH + 2); ctx.stroke();
          ctx.restore();
        }
      }
    }

    drawBudgetRow(ctx, r, level, stats) {
      const over = stats.cost > level.budget;
      drawText(ctx, '💰 预算 ¥' + stats.cost + ' / ' + level.budget, r.x + 2, r.y + 9, 12, over ? C.danger : C.ink, { align: 'left', weight: 800 });
      const full = this.selected.length >= level.maxParts;
      drawText(ctx, '🧩 零件 ' + this.selected.length + ' / ' + level.maxParts, r.x + r.w - 2, r.y + 9, 12, full ? C.purpleDark : C.ink, { align: 'right', weight: 800 });
      const barY = r.y + 19, barW = r.w, barH = 5;
      fillRR(ctx, r.x, barY, barW, barH, 2.5, 'rgba(33,27,53,0.12)');
      const ratio = clamp(stats.cost / level.budget, 0, 1);
      fillRR(ctx, r.x, barY, Math.max(2, barW * ratio), barH, 2.5, over ? C.danger : C.success);
    }

    drawPartsTray(ctx, r, level) {
      const unlocked = PARTS.filter((p) => p.unlock <= this.save.unlocked);
      const cols = 4, gap = 6;
      const rows = Math.ceil(unlocked.length / cols);
      const cardW = (r.w - gap * (cols - 1)) / cols;
      const maxH = rows === 1 ? 112 : rows === 2 ? 102 : 92;
      const cardH = Math.min(maxH, (r.h - (rows - 1) * gap) / rows);
      const gridH = rows * cardH + (rows - 1) * gap;
      const startY = r.y + Math.min(10, Math.max(0, (r.h - gridH) / 2));

      for (let i = 0; i < unlocked.length; i++) {
        const part = unlocked[i];
        const col = i % cols, row = Math.floor(i / cols);
        let x = r.x + col * (cardW + gap);
        const y = startY + row * (cardH + gap);
        const selected = this.selected.indexOf(part.id) >= 0;
        const id = 'part_' + part.id;
        const pressed = this.pressedId === id && this.isPointerDown;
        const hovered = this.hoverId === id;
        const off = pressed ? 2 : 0;
        let dx = 0;
        if (this.cardShake && this.cardShake.id === part.id) {
          const el = this.time - this.cardShake.start;
          if (el < 0.35) dx = Math.sin(el * 55) * 4 * (1 - el / 0.35);
        }
        x += dx;

        fillRR(ctx, x, y + 3, cardW, cardH, 14, C.ink);
        fillRR(ctx, x, y + off, cardW, cardH, 14, selected ? C.limePale : (hovered ? '#FFFFFF' : C.paper));
        strokeRR(ctx, x, y + off, cardW, cardH, 14, selected ? C.ink : C.inkSoft, selected ? 3 : 2.5);

        // cost pill
        const costLabel = '¥' + part.cost;
        drawPill(ctx, costLabel, x + 5, y + off + 4, {
          size: 8.5, padX: 4, h: 14, weight: 900,
          bg: selected ? C.ink : C.yellow, fg: selected ? C.lime : C.ink
        });

        // selected check
        if (selected) {
          ctx.save();
          ctx.fillStyle = C.success;
          ctx.beginPath(); ctx.arc(x + cardW - 11, y + off + 11, 8, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.stroke();
          drawText(ctx, '✓', x + cardW - 11, y + off + 11.5, 10, C.white, { weight: 900 });
          ctx.restore();
        }

        // emoji
        const emojiSize = cardH >= 84 ? 30 : cardH >= 72 ? 26 : 21;
        drawEmoji(ctx, part.emoji, x + cardW / 2, y + off + cardH * 0.40, emojiSize);

        // name
        const nameY = y + off + cardH - (cardH >= 74 ? 24 : 19);
        drawText(ctx, part.name, x + cardW / 2, nameY, cardH >= 72 ? 11 : 10, C.ink, { weight: 900 });

        // stats line
        const segs = statSegmentText(part);
        setFont(ctx, 8.2, 800);
        let totalW = 0;
        const segWidths = [];
        for (let s = 0; s < segs.length; s++) {
          const sw = ctx.measureText(segs[s].text).width;
          segWidths.push(sw);
          totalW += sw + (s > 0 ? 4 : 0);
        }
        let sx = x + cardW / 2 - totalW / 2;
        const statsY = y + off + cardH - 9;
        for (let s = 0; s < segs.length; s++) {
          drawText(ctx, segs[s].text, sx, statsY, 8.2, segs[s].color, { align: 'left', weight: 800 });
          sx += segWidths[s] + 4;
        }

        this.hot(r.x + col * (cardW + gap), startY + row * (cardH + gap), cardW, cardH + 3, id, () => this.togglePart(part.id));
      }
    }

    drawStage(ctx, r, level, stats) {
      fillRR(ctx, r.x, r.y + 4, r.w, r.h, 20, C.ink);
      ctx.save();
      rr(ctx, r.x, r.y, r.w, r.h, 20);
      ctx.clip();

      // sky
      const g = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
      g.addColorStop(0, C.skyTop);
      g.addColorStop(1, C.skyBottom);
      ctx.fillStyle = g;
      ctx.fillRect(r.x, r.y, r.w, r.h);

      // sun + clouds
      ctx.save();
      ctx.fillStyle = C.yellow;
      ctx.beginPath(); ctx.arc(r.x + r.w - 48, r.y + 38, 21, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.restore();
      this.drawCloud(ctx, r.x + 50 + Math.sin(this.time * 0.25) * 10, r.y + 34, 0.72);
      this.drawCloud(ctx, r.x + r.w - 150 + Math.sin(this.time * 0.2 + 1) * 14, r.y + 58, 0.55);

      // shake offset
      let shx = 0, shy = 0;
      if (this.shake) {
        const el = this.time - this.shake.start;
        if (el < this.shake.dur) {
          const k = 1 - el / this.shake.dur;
          shx = Math.sin(this.time * 95) * this.shake.strength * k;
          shy = Math.cos(this.time * 120) * this.shake.strength * k;
        }
      }
      ctx.save();
      ctx.translate(shx, shy);

      const groundY = r.y + r.h - 36;
      const scene = level.scene;
      const isBuild = this.phase === 'build' || this.phase === 'vibe' || this.phase === 'reveal';

      // scene ground
      if (isBuild) {
        // simple ground strip for workbench
        ctx.fillStyle = C.ground;
        ctx.fillRect(r.x, groundY, r.w, 40);
        ctx.fillStyle = C.grass;
        ctx.fillRect(r.x, groundY, r.w, 9);
        ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(r.x, groundY); ctx.lineTo(r.x + r.w, groundY); ctx.stroke();
      } else if (scene === 'fly') {
        // left and right platforms, gap in middle
        const gapL = r.x + r.w * 0.37, gapR = r.x + r.w * 0.64;
        ctx.fillStyle = C.ground;
        ctx.fillRect(r.x, groundY, gapL - r.x, 40);
        ctx.fillRect(gapR, groundY, r.x + r.w - gapR, 40);
        ctx.fillStyle = C.grass;
        ctx.fillRect(r.x, groundY, gapL - r.x, 9);
        ctx.fillRect(gapR, groundY, r.x + r.w - gapR, 9);
        ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(r.x, groundY); ctx.lineTo(gapL, groundY); ctx.moveTo(gapR, groundY); ctx.lineTo(r.x + r.w, groundY); ctx.stroke();
        // gap water / void
        ctx.fillStyle = 'rgba(77,107,255,0.16)';
        ctx.fillRect(gapL, groundY + 2, gapR - gapL, 40);
        // dashed arc
        ctx.save();
        ctx.strokeStyle = 'rgba(33,27,53,0.22)';
        ctx.lineWidth = 2;
        setDash(ctx, [5, 6]);
        ctx.beginPath();
        ctx.moveTo(r.x + 58, groundY - 28);
        ctx.quadraticCurveTo(r.x + r.w / 2, r.y + 8, r.x + r.w - 62, groundY - 28);
        ctx.stroke();
        ctx.restore();
      } else if (scene === 'drop') {
        ctx.fillStyle = C.ground;
        ctx.fillRect(r.x, groundY, r.w, 40);
        ctx.fillStyle = C.grass;
        ctx.fillRect(r.x, groundY, r.w, 9);
        ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(r.x, groundY); ctx.lineTo(r.x + r.w, groundY); ctx.stroke();
        // trampoline / target pad
        const padX = r.x + r.w / 2;
        ctx.save();
        fillRR(ctx, padX - 60, groundY - 12, 120, 16, 8, C.pink);
        strokeRR(ctx, padX - 60, groundY - 12, 120, 16, 8, C.ink, 2.5);
        ctx.fillStyle = C.blue; ctx.fillRect(padX - 46, groundY + 4, 7, 12);
        ctx.fillStyle = C.blue; ctx.fillRect(padX + 39, groundY + 4, 7, 12);
        ctx.restore();
      } else {
        ctx.fillStyle = C.ground;
        ctx.fillRect(r.x, groundY, r.w, 40);
        ctx.fillStyle = C.grass;
        ctx.fillRect(r.x, groundY, r.w, 9);
        ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(r.x, groundY); ctx.lineTo(r.x + r.w, groundY); ctx.stroke();
      }

      // finish flag for run / fly
      if (!isBuild && scene !== 'drop') {
        const fx = r.x + r.w - 48, fy = groundY;
        ctx.save();
        ctx.strokeStyle = C.ink; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, fy - 50); ctx.stroke();
        ctx.fillStyle = C.coral;
        ctx.beginPath(); ctx.moveTo(fx, fy - 50); ctx.lineTo(fx + 26, fy - 42); ctx.lineTo(fx, fy - 33); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
      }

      if (isBuild) {
        // workbench label
        drawPill(ctx, '🔧 拼装台', r.x + 10, r.y + 10, { size: 10, padX: 8, h: 21, bg: 'rgba(255,253,246,0.9)', fg: C.ink, stroke: C.ink, strokeW: 1.5 });

        // build center & slots
        const compact = r.h < 170;
        const cx = r.x + r.w / 2;
        const cy = r.y + r.h * (compact ? 0.46 : 0.49);
        const slotScale = compact ? 0.62 : 1;
        const slotR = compact ? 16 : 19;
        const baseSize = compact ? 46 : 62;
        const n = level.maxParts;
        let offsets;
        if (n === 3) offsets = [[-64, -28], [64, -28], [0, 44]];
        else if (n === 5) offsets = [[-72, -40], [0, -54], [72, -40], [-56, 44], [56, 44]];
        else offsets = [[-66, -38], [66, -38], [-66, 42], [66, 42]];

        // soft shadow
        ctx.save();
        ctx.fillStyle = 'rgba(33,27,53,0.12)';
        ellipsePath(ctx, cx, cy + (compact ? 36 : 46), compact ? 34 : 44, compact ? 7 : 9); ctx.fill();
        ctx.restore();

        // base emoji with bob + squish
        const bob = Math.sin(this.time * 2.6) * (compact ? 3 : 4);
        let sq = 0;
        const sqEl = this.time - this.baseSquish;
        if (sqEl >= 0 && sqEl < 0.26) sq = Math.sin((sqEl / 0.26) * Math.PI) * 0.12;
        ctx.save();
        ctx.translate(cx, cy + bob);
        ctx.rotate(Math.sin(this.time * 1.8) * 0.025);
        ctx.scale(1 + sq * 0.7, 1 - sq);
        drawEmoji(ctx, level.emoji, 0, 0, baseSize);
        ctx.restore();

        // slots
        for (let i = 0; i < n; i++) {
          const sx = cx + offsets[i][0] * slotScale;
          const sy = cy + offsets[i][1] * slotScale;
          const partId = i < this.selected.length ? this.selected[i] : null;
          if (partId) {
            const part = PART_MAP[partId];
            let scale = 1;
            if (this.partPop && this.partPop.id === partId) {
              const el = this.time - this.partPop.start;
              if (el >= 0 && el < 0.3) scale = 0.4 + 0.6 * easeOutBack(el / 0.3);
            }
            ctx.save();
            ctx.translate(sx, sy);
            ctx.scale(scale, scale);
            ctx.fillStyle = C.ink;
            ctx.beginPath(); ctx.arc(0, 3, slotR, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = C.paper;
            ctx.beginPath(); ctx.arc(0, 0, slotR, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.stroke();
            drawEmoji(ctx, part.emoji, 0, 0.5, slotR * 1.08);
            // remove badge
            ctx.fillStyle = C.coral;
            ctx.beginPath(); ctx.arc(slotR * 0.72, slotR * 0.72, compact ? 6 : 7, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.stroke();
            drawText(ctx, '×', slotR * 0.72, slotR * 0.72 + 0.5, compact ? 8 : 9.5, C.white, { weight: 900 });
            ctx.restore();
            this.hot(sx - slotR - 4, sy - slotR - 4, (slotR + 4) * 2, (slotR + 4) * 2, 'slot_' + partId, () => this.togglePart(partId));
          } else {
            ctx.save();
            ctx.fillStyle = 'rgba(255,255,255,0.72)';
            ctx.beginPath(); ctx.arc(sx, sy, slotR, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(33,27,53,0.42)';
            ctx.lineWidth = 2;
            setDash(ctx, [4, 4]);
            ctx.stroke();
            setDash(ctx, []);
            drawText(ctx, '+', sx, sy + 0.5, slotR * 1.1, 'rgba(33,27,53,0.42)', { weight: 900 });
            ctx.restore();
          }
        }

        // hint pill
        if (this.phase === 'build' && this.selected.length === 0) {
          const hint = '从下面挑零件装上 👇';
          const hw = measurePill(ctx, hint, { size: 10.5, padX: 9 });
          drawPill(ctx, hint, cx - hw / 2, r.y + r.h - 27, { size: 10.5, padX: 9, h: 20, bg: 'rgba(255,253,246,0.86)', fg: C.inkSoft, stroke: C.ink, strokeW: 1.5 });
        }

        // vibe overlay
        if (this.phase === 'vibe' && this.vibe) {
          ctx.fillStyle = 'rgba(33,27,53,0.16)';
          ctx.fillRect(r.x, r.y, r.w, r.h);
          const px = r.x + 14, py = r.y + r.h - 58, pw = r.w - 28, ph = 46;
          fillRR(ctx, px, py + 2, pw, ph, 12, 'rgba(0,0,0,0.3)');
          fillRR(ctx, px, py, pw, ph, 12, 'rgba(33,27,53,0.92)');
          strokeRR(ctx, px, py, pw, ph, 12, 'rgba(255,255,255,0.55)', 1.5);
          drawText(ctx, '🎯 VIBE 时机：指针到黄区点按钮！', px + pw / 2, py + 13, 10, C.white, { weight: 800 });
          const tx = px + 14, ty = py + 27, tw = pw - 28, th = 10;
          fillRR(ctx, tx, ty, tw, th, 5, 'rgba(255,255,255,0.22)');
          fillRR(ctx, tx + tw * 0.28, ty, tw * 0.44, th, 5, 'rgba(255,216,77,0.38)');
          fillRR(ctx, tx + tw * 0.41, ty, tw * 0.18, th, 5, C.yellow);
          const p = this.vibe.pointer || 0;
          const pointerX = tx + tw * p;
          ctx.save();
          ctx.fillStyle = '#FFFFFF';
          ctx.shadowColor = C.yellow; ctx.shadowBlur = 8;
          fillRR(ctx, pointerX - 2.5, ty - 5, 5, th + 10, 2.5, '#FFFFFF');
          ctx.restore();
          this.hot(px, py, pw, ph, 'vibePanel', null, { onDown: () => this.lockVibe() });
        }
      } else if ((this.phase === 'run' && this.run) || (this.phase === 'vibeHit' && this.pendingRun)) {
        const isHit = this.phase === 'vibeHit';
        const elapsed = isHit ? 0 : this.time - this.run.start;
        const t = isHit ? 0 : clamp(elapsed / this.run.dur, 0, 1);
        const a = this.getActorState(t);

        // status pill
        drawPill(ctx, isHit ? '✨ 完美 VIBE!' : '🚀 运行中…', r.x + 10, r.y + 10, {
          size: 10, padX: 8, h: 21, bg: isHit ? C.yellow : 'rgba(255,253,246,0.9)', fg: C.ink, stroke: C.ink, strokeW: 1.5
        });

        // fx behind actor
        this.drawFx(ctx);

        // actor shadow
        if (a.y > a.groundY - 70) {
          ctx.save();
          ctx.fillStyle = 'rgba(33,27,53,0.14)';
          ellipsePath(ctx, a.x, a.groundY + 2, 24, 6); ctx.fill();
          ctx.restore();
        }

        // actor + attached parts
        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.rot || 0);
        ctx.scale(a.sx || 1, a.sy || 1);
        drawEmoji(ctx, level.emoji, 0, 0, 50);
        ctx.restore();

        for (let i = 0; i < this.selected.length; i++) {
          const part = PART_MAP[this.selected[i]];
          const ang = this.time * 2.4 + i * (Math.PI * 2 / Math.max(1, this.selected.length));
          const rad = this.selected.length > 3 ? 34 : 30;
          drawEmoji(ctx, part.emoji, a.x + Math.cos(ang) * rad, a.y + Math.sin(ang) * rad * 0.8, 15);
        }

        // floaters
        for (let i = 0; i < this.floaters.length; i++) {
          const f = this.floaters[i];
          const al = clamp(f.life / f.maxLife, 0, 1);
          ctx.save();
          ctx.globalAlpha = al;
          drawText(ctx, f.text, f.x, f.y, f.size, f.color, { weight: 900, stroke: C.ink, strokeW: 5 });
          ctx.restore();
        }

        // vibe badge
        if (!isHit && this.vibeResult && elapsed < 1.25) {
          const g = this.vibeResult.grade;
          const badge = g === 'perfect' ? '✨ 完美 VIBE! +60' : g === 'good' ? '👍 不错 VIBE +30' : '😅 凑合 VIBE';
          const bg = g === 'perfect' ? C.lime : g === 'good' ? C.yellow : C.paper;
          const bw = measurePill(ctx, badge, { size: 12, padX: 12 });
          const p = clamp(elapsed / 0.25, 0, 1);
          const sc = 0.7 + 0.3 * easeOutBack(p);
          const badgeY = r.y + 24;
          ctx.save();
          ctx.translate(r.x + r.w / 2, badgeY);
          ctx.scale(sc, sc);
          fillRR(ctx, -bw / 2, -13, bw, 26, 13, C.ink);
          fillRR(ctx, -bw / 2, -15, bw, 26, 13, bg);
          strokeRR(ctx, -bw / 2, -15, bw, 26, 13, C.ink, 2);
          drawText(ctx, badge, 0, -2, 12, C.ink, { weight: 900 });
          ctx.restore();
        }
      }

      ctx.restore(); // shake
      ctx.restore(); // clip
      strokeRR(ctx, r.x, r.y, r.w, r.h, 20, C.ink, 3);
    }

    drawFx(ctx) {
      for (let i = 0; i < this.fx.length; i++) {
        const p = this.fx[i];
        const al = clamp(p.life / (p.maxLife || 0.6), 0, 1);
        ctx.save();
        ctx.globalAlpha = al;
        if (p.shape === 'line') {
          ctx.strokeStyle = p.color; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + 18, p.y); ctx.stroke();
        } else if (p.shape === 'star') {
          drawStar(ctx, p.x, p.y, p.size, true, p.color, p.color);
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }

    drawReveal(ctx) {
      if (!this.reveal) return;
      const W = this.W, H = this.H;
      const level = LEVELS[this.levelIndex];
      const elapsed = Math.max(0, this.time - this.reveal.start);
      const line = this.reveal.line || '';
      const chars = Math.min(line.length, Math.floor(elapsed * 18));
      const shown = line.slice(0, chars);
      const typing = chars < line.length;
      const cursor = typing && Math.floor(elapsed * 8) % 2 === 0 ? '▌' : '';
      const cw = W - 32;
      const ch = this.layout.small ? 224 : 248;
      const cx = 16;
      const cy = Math.max(70, Math.min(H - ch - 86, this.stageCenterY() - ch / 2 + 4));

      ctx.save();
      ctx.fillStyle = 'rgba(24,19,42,0.58)';
      ctx.fillRect(0, 0, W, H);

      fillRR(ctx, cx, cy + 6, cw, ch, 24, C.ink);
      fillRR(ctx, cx, cy, cw, ch, 24, C.paper);
      strokeRR(ctx, cx, cy, cw, ch, 24, C.ink, 4);

      const ribbon = '📢 甲方突然改需求！';
      const rw = measurePill(ctx, ribbon, { size: 13, padX: 15 });
      drawPill(ctx, ribbon, W / 2 - rw / 2, cy - 15, {
        size: 13, padX: 15, h: 32, bg: C.purple, fg: C.white, stroke: C.ink, strokeW: 2.5
      });

      const pop = 0.68 + 0.32 * easeOutBack(clamp(elapsed / 0.22, 0, 1));
      ctx.save();
      ctx.translate(cx + 52, cy + 76);
      ctx.scale(pop, pop);
      ctx.fillStyle = C.ink;
      ctx.beginPath(); ctx.arc(0, 4, 27, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C.yellow;
      ctx.beginPath(); ctx.arc(0, 0, 27, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.stroke();
      drawEmoji(ctx, '🤵', 0, 1, 34);
      ctx.restore();

      const bx = cx + 94, by = cy + 34, bw = cw - 114, bh = 84;
      fillRR(ctx, bx, by + 3, bw, bh, 16, C.ink);
      fillRR(ctx, bx, by, bw, bh, 16, '#FFF4DC');
      strokeRR(ctx, bx, by, bw, bh, 16, C.ink, 2.5);
      drawText(ctx, shown + cursor, bx + 16, by + bh / 2 + 1, 17, C.ink, { align: 'left', weight: 900 });

      const flip = clamp((elapsed - 0.5) / 0.24, 0, 1);
      const chipScale = 0.72 + 0.28 * easeOutBack(flip);
      const reqLabel = '新需求：' + this.reqText(level.hidden, false);
      const chipW = measurePill(ctx, reqLabel, { size: 13, padX: 14 });
      ctx.save();
      ctx.translate(W / 2, cy + ch - 74);
      ctx.scale(chipScale, chipScale);
      ctx.globalAlpha = 0.4 + 0.6 * flip;
      drawPill(ctx, reqLabel, -chipW / 2, -15, {
        size: 13, padX: 14, h: 30, bg: C.purple, fg: C.white, stroke: C.ink, strokeW: 2.5
      });
      ctx.restore();

      drawText(ctx, '点击任意处跳过', W / 2, cy + ch - 24, 10, C.gray, { weight: 700 });
      ctx.restore();
      this.hot(0, 0, W, H, 'revealSkip', () => this.skipReveal());
    }

    drawVibeHit(ctx) {
      if (!this.vibeHit) return;
      const W = this.W, H = this.H;
      const elapsed = Math.max(0, this.time - this.vibeHit.start);
      const p = clamp(elapsed / this.vibeHit.dur, 0, 1);
      const cy = this.stageCenterY();

      ctx.save();
      ctx.fillStyle = 'rgba(255,216,77,' + (0.16 * (1 - p)).toFixed(3) + ')';
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.translate(W / 2, cy);
      ctx.rotate(this.time * 2.4);
      for (let i = 0; i < 12; i++) {
        ctx.rotate(Math.PI / 6);
        ctx.fillStyle = i % 2 === 0
          ? 'rgba(255,216,77,' + (0.72 * (1 - p)).toFixed(3) + ')'
          : 'rgba(255,255,255,' + (0.72 * (1 - p)).toFixed(3) + ')';
        ctx.beginPath();
        ctx.moveTo(24, -5);
        ctx.lineTo(130 * (1 - p * 0.25), -11);
        ctx.lineTo(130 * (1 - p * 0.25), 11);
        ctx.lineTo(24, 5);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      const sc = 0.72 + 0.28 * easeOutBack(clamp(elapsed / 0.14, 0, 1));
      const label = '✨ 完美 VIBE!';
      const w = measurePill(ctx, label, { size: 20, padX: 18 });
      ctx.save();
      ctx.translate(W / 2, cy);
      ctx.scale(sc, sc);
      fillRR(ctx, -w / 2, -20, w, 42, 21, C.ink);
      fillRR(ctx, -w / 2, -24, w, 42, 21, C.yellow);
      strokeRR(ctx, -w / 2, -24, w, 42, 21, C.ink, 3);
      drawText(ctx, label, 0, -3, 20, C.ink, { weight: 900 });
      ctx.restore();
      ctx.restore();
    }

    drawActionBar(ctx, r, level) {
      const W = this.W, H = this.H;
      ctx.save();
      ctx.fillStyle = 'rgba(255,248,232,0.97)';
      ctx.fillRect(0, r.y, W, r.h + 4);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(0, r.y); ctx.lineTo(W, r.y); ctx.stroke();
      ctx.restore();

      const cy = r.y + r.h / 2;
      const canBuild = this.phase === 'build';
      this.drawIconButton(ctx, 36, cy, 20, '', {
        emoji: '🧹', id: canBuild ? 'clearBtn' : null, fill: canBuild ? C.paper : C.grayLight,
        onTap: canBuild ? () => this.clearParts() : null
      });
      this.drawIconButton(ctx, W - 36, cy, 20, '?', {
        id: canBuild ? 'gameHowto' : null, fontSize: 21, fill: canBuild ? C.paper : C.grayLight,
        onTap: canBuild ? () => this.openHowto() : null
      });

      const bx = 66, bw = W - 132, by = r.y + 10, bh = r.h - 20;
      if (this.phase === 'build') {
        this.drawButton(ctx, bx, by, bw, bh, '🚀 运行一下', {
          id: 'runBtn', fill: C.lime, size: this.layout.small ? 18 : 20,
          onTap: () => this.startVibe()
        });
      } else if (this.phase === 'reveal') {
        this.drawButton(ctx, bx, by, bw, bh, '📢 甲方改需求中…', {
          id: 'revealDisabled', fill: C.purplePale, size: this.layout.small ? 15 : 17, disabled: true
        });
      } else if (this.phase === 'vibe') {
        const pulse = (Math.sin(this.time * 11) + 1) / 2;
        ctx.save();
        ctx.globalAlpha = 0.28 + 0.25 * (1 - pulse);
        strokeRR(ctx, bx - 4 - pulse * 5, by - 4 - pulse * 5, bw + 8 + pulse * 10, bh + 8 + pulse * 10, 20 + pulse * 5, C.yellowDark, 3);
        ctx.restore();
        this.drawButton(ctx, bx, by, bw, bh, '✨ VIBE!', {
          id: 'vibeBtn', fill: C.yellow, size: this.layout.small ? 20 : 22,
          onDown: () => this.lockVibe()
        });
      } else if (this.phase === 'vibeHit') {
        this.drawButton(ctx, bx, by, bw, bh, '✨ 完美 VIBE!', {
          id: 'vibeHitDisabled', fill: C.yellow, size: this.layout.small ? 17 : 19, disabled: true
        });
      } else if (this.phase === 'run') {
        this.drawButton(ctx, bx, by, bw, bh, '运行中…', { id: 'runDisabled', fill: C.grayLight, size: 18, disabled: true });
      } else {
        this.drawButton(ctx, bx, by, bw, bh, '已交付', { id: 'runDone', fill: C.grayLight, size: 18, disabled: true });
      }
    }

    // ===== Result overlay =====
    drawResult(ctx) {
      const W = this.W, H = this.H;
      const res = this.result;
      const level = res.level;
      ctx.fillStyle = C.darkOverlay;
      ctx.fillRect(0, 0, W, H);
      this.drawConfetti(ctx);

      const cardW = W - 36;
      const cardH = Math.min(H - 80, 548);
      const cx = 18, cy = (H - cardH) / 2;
      fillRR(ctx, cx, cy + 6, cardW, cardH, 24, C.ink);
      fillRR(ctx, cx, cy, cardW, cardH, 24, C.paper);
      strokeRR(ctx, cx, cy, cardW, cardH, 24, C.ink, 4);

      // top ribbon
      const rw = cardW - 56, rh = 48, rx = cx + 28, ry = cy - 22;
      fillRR(ctx, rx, ry + 4, rw, rh, 16, C.ink);
      fillRR(ctx, rx, ry, rw, rh, 16, res.stampColor);
      strokeRR(ctx, rx, ry, rw, rh, 16, C.ink, 3);
      drawText(ctx, res.stamp, W / 2, ry + rh / 2 + 1, 21, C.ink, { weight: 900 });

      // close
      this.drawIconButton(ctx, cx + cardW - 22, cy + 38, 13, '×', {
        id: 'resClose', fontSize: 19, fill: C.paper, onTap: () => this.openMap()
      });

      // stars
      const starsY = cy + 68;
      const elapsed = this.time - this.resultStart;
      for (let i = 0; i < 3; i++) {
        const sx = W / 2 + (i - 1) * 56;
        drawStar(ctx, sx, starsY, 22, false);
        if (i < res.stars) {
          const p = clamp((elapsed - (0.12 + i * 0.22)) / 0.22, 0, 1);
          if (p > 0) {
            const sc = p < 1 ? 0.4 + 0.6 * easeOutBack(p) : 1;
            drawStar(ctx, sx, starsY, 22 * sc, true, C.yellow);
          }
        }
      }

      // client comment
      const comX = cx + 72, comY = cy + 102, comW = cardW - 96, comH = 48;
      ctx.save();
      ctx.fillStyle = C.ink;
      ctx.beginPath(); ctx.arc(cx + 44, comY + comH / 2 + 3, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C.yellow;
      ctx.beginPath(); ctx.arc(cx + 44, comY + comH / 2, 20, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.stroke();
      drawEmoji(ctx, '🤵', cx + 44, comY + comH / 2 + 0.5, 24);
      ctx.restore();
      fillRR(ctx, comX, comY + 3, comW, comH, 14, C.ink);
      fillRR(ctx, comX, comY, comW, comH, 14, '#FFF4DC');
      strokeRR(ctx, comX, comY, comW, comH, 14, C.ink, 2.5);
      const lines = wrapLines(ctx, res.comment, comW - 22, 12, 700);
      const lineH = 17;
      const startY = comY + comH / 2 - (lines.length - 1) * lineH / 2;
      for (let i = 0; i < lines.length; i++) {
        drawText(ctx, lines[i], comX + comW / 2, startY + i * lineH, 12, C.ink, { weight: 700 });
      }

      // objectives
      const objX = cx + 24, objW = cardW - 48;
      const objY = cy + 168;
      const rowH = 46, rowGap = 6;
      const rows = [
        {
          ok: res.mainReq, label: '主需求',
          detail: this.reqDetail(level.req, res.stats) + (level.must && level.must.length ? ' · 📢必带' + (this.mustMet(level, this.selected) ? '✓' : '✗') : '')
        },
        { ok: res.budgetOk, label: '预算控制', detail: '¥' + res.stats.cost + ' / 预算 ≤' + level.budget + (res.leftover > 0 ? ' · 省 ¥' + res.leftover : '') },
        { ok: res.hiddenOk, label: '隐藏需求', detail: this.reqDetail(level.hidden, res.stats) }
      ];
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const y = objY + i * (rowH + rowGap);
        const counted = res.mainReq;
        const neutral = !counted && row.ok;
        fillRR(ctx, objX, y, objW, rowH, 12, neutral ? '#F7F2E8' : (row.ok ? '#F1FFE0' : '#FFEFEA'));
        strokeRR(ctx, objX, y, objW, rowH, 12, neutral ? '#D8D0C0' : (row.ok ? '#9CD86A' : '#F3A49A'), 1.5);
        ctx.save();
        ctx.fillStyle = neutral ? C.gray : (row.ok ? C.success : C.danger);
        ctx.beginPath(); ctx.arc(objX + 22, y + rowH / 2, 12, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.stroke();
        drawText(ctx, neutral ? '–' : (row.ok ? '✓' : '✕'), objX + 22, y + rowH / 2 + 1, 13, C.white, { weight: 900 });
        ctx.restore();
        drawText(ctx, row.label, objX + 42, y + 15, 12.5, C.ink, { align: 'left', weight: 900 });
        drawText(ctx, row.detail, objX + 42, y + 32, 10.2, C.inkSoft, { align: 'left', weight: 700 });
        const tag = row.ok ? (counted ? '+1⭐' : '未计入') : '0⭐';
        drawText(ctx, tag, objX + objW - 10, y + rowH / 2 + 1, 10.5, neutral ? C.gray : (row.ok ? C.success : C.danger), { align: 'right', weight: 900 });
      }

      // score block
      const scoreY = objY + 3 * rowH + 2 * rowGap + 14;
      ctx.save();
      ctx.strokeStyle = 'rgba(33,27,53,0.16)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(objX, scoreY - 6); ctx.lineTo(objX + objW, scoreY - 6); ctx.stroke();
      ctx.restore();
      drawText(ctx, '本单得分', objX + 4, scoreY + 8, 11, C.gray, { align: 'left', weight: 800 });
      drawText(ctx, res.pass ? '+' + fmt(res.score) : '0', objX + 4, scoreY + 34, 28, res.pass ? C.ink : C.danger, { align: 'left', weight: 900 });
      const best = Math.max(this.save.bestScores[level.id] || 0, res.pass ? res.score : 0);
      drawText(ctx, '历史最佳 ' + fmt(best), objX + objW - 4, scoreY + 12, 10.5, C.gray, { align: 'right', weight: 800 });
      drawText(ctx, '⭐ ' + res.stars + ' / 3', objX + objW - 4, scoreY + 34, 18, res.stars === 3 ? C.limeDark : C.ink, { align: 'right', weight: 900 });
      const bd = res.pass ? res.breakdown.join(' + ') : '主需求未达成，本单 0 分。先让机器跑起来！';
      drawWrapped(ctx, bd, objX + objW / 2, scoreY + 56, objW - 8, 14, 9.8, C.gray, { weight: 700, align: 'center' });

      // note line
      const noteY = scoreY + 86;
      if (this.unlockedNext) {
        const nt = '🔓 已解锁下一单：' + LEVELS[this.levelIndex + 1].name;
        const nw = measurePill(ctx, nt, { size: 10.5, padX: 10 });
        drawPill(ctx, nt, W / 2 - nw / 2, noteY - 11, { size: 10.5, padX: 10, h: 22, bg: C.limePale, fg: C.ink, stroke: C.ink, strokeW: 1.5 });
      } else if (res.stars === 3) {
        drawText(ctx, '✨ 完美交差，下一单更离谱！', W / 2, noteY, 10.5, C.gray, { weight: 700 });
      } else if (res.pass) {
        drawText(ctx, '还能再抠一星：检查预算或隐藏需求', W / 2, noteY, 10.5, C.gray, { weight: 700 });
      } else {
        drawText(ctx, '再改一版，把主需求凑齐就能交差', W / 2, noteY, 10.5, C.coralDark, { weight: 700 });
      }

      // buttons
      const by = cy + cardH - 64, bh = 46;
      const innerX = cx + 24, innerW = cardW - 48, gap = 10;
      if (res.stars === 0) {
        this.drawButton(ctx, innerX, by, 100, bh, '返回大厅', {
          id: 'resMap', fill: C.paper, size: 14, radius: 14, onTap: () => this.openMap()
        });
        this.drawButton(ctx, innerX + 110, by, innerW - 110, bh, '🔧 再改一版', {
          id: 'resRetry', fill: C.lime, size: 16, radius: 14, onTap: () => this.retryLevel()
        });
      } else {
        const leftW = 126;
        this.drawButton(ctx, innerX, by, leftW, bh, '🔧 再改一版', {
          id: 'resRetry', fill: C.paper, size: 14, radius: 14, onTap: () => this.retryLevel()
        });
        const isLast = this.levelIndex >= LEVELS.length - 1;
        this.drawButton(ctx, innerX + leftW + gap, by, innerW - leftW - gap, bh, isLast ? '🏆 看成绩单' : '下一单 →', {
          id: 'resNext', fill: C.lime, size: 16, radius: 14, onTap: () => this.nextLevel()
        });
      }
    }

    // ===== Ending =====
    drawEnding(ctx) {
      const W = this.W, H = this.H;
      const rank = this.currentRank();
      const stars = this.totalStars();
      const score = this.totalScore();

      this.drawConfetti(ctx);
      this.drawIconButton(ctx, 30, 40, 18, '←', { id: 'endBack', fontSize: 22, onTap: () => this.openMap() });
      drawText(ctx, 'VIBE 工程师认证', W / 2, 40, 22, C.ink, { weight: 900 });
      this.drawIconButton(ctx, W - 30, 40, 18, '', {
        emoji: this.save.sound ? '🔊' : '🔇', id: 'soundEnd', onTap: () => this.toggleSound()
      });

      const cardX = 20, cardY = H < 720 ? 86 : 112;
      const cardW = W - 40, cardH = H - cardY - (H < 720 ? 66 : 86);
      fillRR(ctx, cardX, cardY + 6, cardW, cardH, 24, C.ink);
      fillRR(ctx, cardX, cardY, cardW, cardH, 24, C.paper);
      strokeRR(ctx, cardX, cardY, cardW, cardH, 24, C.ink, 4);

      // ribbon pill
      const ribbon = 'TRAE × 抖音小游戏创作小赛';
      const rw = measurePill(ctx, ribbon, { size: 10.5, padX: 12 });
      drawPill(ctx, ribbon, W / 2 - rw / 2, cardY + 18, { size: 10.5, padX: 12, h: 22, bg: C.yellow, fg: C.ink, stroke: C.ink, strokeW: 2 });

      // rank
      const bob = Math.sin(this.time * 2.2) * 4;
      drawEmoji(ctx, rank.emoji, W / 2, cardY + 86 + bob, 58);
      drawText(ctx, rank.title, W / 2, cardY + 134, 29, C.ink, { weight: 900 });
      drawWrapped(ctx, rank.sub, W / 2, cardY + 166, cardW - 48, 16, 12, C.gray, { weight: 700, align: 'center' });

      // stats boxes
      const innerX = cardX + 20, innerW = cardW - 40;
      const gap = 8, boxW = (innerW - gap * 2) / 3, boxY = cardY + 200, boxH = 72;
      const boxes = [
        { val: stars + '/36', label: '总星数', bg: C.yellowPale },
        { val: fmt(score), label: '总分', bg: C.bluePale },
        { val: (this.save.perfectVibes || 0) + ' 次', label: '完美 VIBE', bg: C.purplePale }
      ];
      for (let i = 0; i < 3; i++) {
        const bx = innerX + i * (boxW + gap);
        fillRR(ctx, bx, boxY + 3, boxW, boxH, 14, C.ink);
        fillRR(ctx, bx, boxY, boxW, boxH, 14, boxes[i].bg);
        strokeRR(ctx, bx, boxY, boxW, boxH, 14, C.ink, 2.5);
        drawText(ctx, boxes[i].val, bx + boxW / 2, boxY + 27, 21, C.ink, { weight: 900 });
        drawText(ctx, boxes[i].label, bx + boxW / 2, boxY + 52, 10.5, C.gray, { weight: 800 });
      }

      // mini levels grid 6 x 2
      const miniTop = cardY + 292;
      const miniGap = 5;
      const miniW = (innerW - miniGap * 5) / 6;
      const miniH = 46;
      for (let i = 0; i < LEVELS.length; i++) {
        const lv = LEVELS[i];
        const earned = this.save.stars[lv.id] || 0;
        const col = i % 6, row = Math.floor(i / 6);
        const mx = innerX + col * (miniW + miniGap);
        const my = miniTop + row * (miniH + miniGap);
        fillRR(ctx, mx, my, miniW, miniH, 10, earned > 0 ? '#FFF9E8' : C.grayLight);
        strokeRR(ctx, mx, my, miniW, miniH, 10, C.ink, 1.8);
        drawEmoji(ctx, lv.emoji, mx + miniW / 2, my + 17, 19);
        for (let k = 0; k < 3; k++) {
          drawStar(ctx, mx + miniW / 2 + (k - 1) * 8, my + 35, 3.2, k < earned, C.yellow);
        }
      }

      const noteY = miniTop + 2 * miniH + miniGap + 22;
      if (stars >= 36) {
        const nt = '🏆 全三星达成！你就是 Vibe 之神';
        const nw = measurePill(ctx, nt, { size: 11, padX: 12 });
        drawPill(ctx, nt, W / 2 - nw / 2, noteY - 12, { size: 11, padX: 12, h: 24, bg: C.limePale, fg: C.ink, stroke: C.ink, strokeW: 1.5 });
      } else {
        drawText(ctx, '全三星还差 ' + (36 - stars) + ' 颗星，回大厅继续抠星！', W / 2, noteY, 11, C.gray, { weight: 700 });
      }

      if (cardH > 580) {
        const quoteY = noteY + 42;
        ctx.save();
        ctx.strokeStyle = 'rgba(33,27,53,0.16)';
        ctx.lineWidth = 1.5;
        setDash(ctx, [4, 5]);
        ctx.beginPath();
        ctx.moveTo(innerX + 26, quoteY - 14);
        ctx.lineTo(innerX + innerW - 26, quoteY - 14);
        ctx.stroke();
        ctx.restore();
        drawText(ctx, '「能跑就行，跑起来再说。」', W / 2, quoteY + 10, 13, C.inkSoft, { weight: 800 });
        drawText(ctx, '—— 甲方（已读不回）', W / 2, quoteY + 32, 10.5, C.gray, { weight: 700 });
      }

      // buttons
      const by = cardY + cardH - 62, bh = 46;
      const btnGap = 10;
      const bw = (innerW - btnGap) / 2;
      this.drawButton(ctx, innerX, by, bw, bh, '📋 复制战绩', {
        id: 'endCopy', fill: C.blue, color: C.white, size: 16, radius: 14, onTap: () => this.copyReport()
      });
      this.drawButton(ctx, innerX + bw + btnGap, by, bw, bh, '返回大厅', {
        id: 'endHome', fill: C.lime, size: 16, radius: 14, onTap: () => this.goHome()
      });
    }
  }

  return {
    createGame: function (platform) { return new Game(platform); },
    PARTS: PARTS,
    LEVELS: LEVELS,
    RANKS: RANKS,
    COLORS: C
  };
});

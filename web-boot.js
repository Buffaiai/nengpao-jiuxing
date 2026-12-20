(function () {
  'use strict';

  var canvas = document.getElementById('game');
  var ctx = canvas.getContext('2d');
  var audioCtx = null;
  var game = null;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var DEBUG = /[?&]debug=1/.test(window.location.search);

  function getCanvasPos(e) {
    var rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function copyText(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) return true;
    } catch (e) {}
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(function () {});
        return true;
      }
    } catch (e2) {}
    return false;
  }

  var platform = {
    ctx: ctx,
    setCanvasSize: function (pixelW, pixelH, cssW, cssH) {
      canvas.width = pixelW;
      canvas.height = pixelH;
      canvas.style.width = cssW + 'px';
      canvas.style.height = cssH + 'px';
    },
    onPointerDown: function (cb) {
      canvas.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
        var p = getCanvasPos(e);
        if (DEBUG) console.log('NP_PD', Math.round(p.x), Math.round(p.y), e.pointerType || '');
        cb(p.x, p.y);
      }, { passive: false });
    },
    onPointerMove: function (cb) {
      canvas.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'mouse') {
          var p = getCanvasPos(e);
          if (DEBUG) console.log('NP_PM', Math.round(p.x), Math.round(p.y));
          cb(p.x, p.y);
        }
      }, { passive: true });
    },
    onPointerUp: function (cb) {
      window.addEventListener('pointerup', function (e) {
        var p = getCanvasPos(e);
        if (DEBUG) console.log('NP_PU', Math.round(p.x), Math.round(p.y), e.pointerType || '');
        cb(p.x, p.y);
      }, { passive: true });
    },
    onPointerCancel: function (cb) {
      window.addEventListener('pointercancel', function () { cb(); }, { passive: true });
      window.addEventListener('blur', function () { cb(); });
    },
    storageGet: function (key) {
      try { return window.localStorage.getItem(key); } catch (e) { return null; }
    },
    storageSet: function (key, val) {
      try { window.localStorage.setItem(key, val); } catch (e) {}
    },
    createAudioContext: function () {
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      return audioCtx;
    },
    requestAnimationFrame: function (cb) {
      return window.requestAnimationFrame(cb);
    },
    cancelAnimationFrame: function (id) {
      window.cancelAnimationFrame(id);
    },
    now: function () {
      return (window.performance && performance.now) ? performance.now() : Date.now();
    },
    copyText: copyText,
    vibrateShort: function (type) {
      try {
        if (navigator.vibrate && navigator.maxTouchPoints > 0) {
          navigator.vibrate(type === 'heavy' ? 35 : (type === 'medium' ? 25 : 15));
        }
      } catch (e) {}
    }
  };

  if (DEBUG && /[?&]mobile=1/.test(window.location.search)) {
    platform.forceMobile = true;
  }

  game = window.NengPaoCore.createGame(platform);
  window.__nengpaoGame = game;
  game.resize(window.innerWidth, window.innerHeight, dpr);
  game.start();

  if (DEBUG) {
    if (/[?&]fresh=1/.test(window.location.search)) {
      game.save = { unlocked: 1, stars: {}, bestScores: {}, hiddenRevealed: {}, sound: true, completed: false, perfectVibes: 0 };
      game.persist();
    }
    if (/[?&]demo=1/.test(window.location.search)) {
      game.save = {
        unlocked: 4,
        stars: { 1: 3, 2: 3, 3: 2 },
        bestScores: { 1: 368, 2: 0, 3: 342 },
        hiddenRevealed: { 1: true },
        sound: true,
        completed: false,
        perfectVibes: 2
      };
      game.persist();
    }
    if (/[?&]allstars=1/.test(window.location.search)) {
      game.save.unlocked = 12;
      game.save.stars = {};
      game.save.bestScores = {};
      game.save.hiddenRevealed = {};
      var lvls = window.NengPaoCore.LEVELS;
      for (var i = 0; i < lvls.length; i++) {
        game.save.stars[lvls[i].id] = 3;
        game.save.bestScores[lvls[i].id] = 500 + i * 37;
        game.save.hiddenRevealed[lvls[i].id] = true;
      }
      game.save.completed = true;
      game.save.perfectVibes = 6;
      game.persist();
    } else if (/[?&]unlock=all/.test(window.location.search)) {
      game.save.unlocked = 12;
      game.persist();
    }
    var lm = window.location.search.match(/[?&]level=(\d+)/);
    if (lm) {
      var idx = Math.min(11, Math.max(0, parseInt(lm[1], 10) - 1));
      game.save.unlocked = Math.max(game.save.unlocked, idx + 1);
      game.persist();
      game.startLevel(idx, true);
    }
  }

  window.addEventListener('resize', function () {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    game.resize(window.innerWidth, window.innerHeight, dpr);
  });

  document.addEventListener('visibilitychange', function () {
    game.setAudioActive(!document.hidden);
  });

  window.addEventListener('keydown', function (e) {
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') {
      e.preventDefault();
      game.handleKey(e.key);
    }
  });

  if (DEBUG) {
    setInterval(function () {
      document.title = '[NP ' + game.screen + '/' + game.phase + '/L' + (game.levelIndex + 1) + '] 能跑就行！';
    }, 120);
    window.addEventListener('keydown', function (e) {
      if (e.key === 'd' || e.key === 'D') {
        console.log('NP_STATE ' + JSON.stringify({
          screen: game.screen, phase: game.phase, levelIndex: game.levelIndex,
          selected: game.selected, hiddenRevealed: game.hiddenRevealed,
          unlocked: game.save.unlocked, completed: game.save.completed, stars: game.save.stars,
          scale: game.scale, ox: game.offsetX, oy: game.offsetY, W: game.W, H: game.H,
          hotspots: game.hotspots.map(function (h) {
            return { id: h.id, x: Math.round(h.x), y: Math.round(h.y), w: Math.round(h.w), h: Math.round(h.h) };
          })
        }));
      }
    });
    console.log('NP_DEBUG_READY ' + window.innerWidth + 'x' + window.innerHeight + ' dpr=' + dpr);
  }

  // Prevent context menu / double-tap zoom on mobile
  canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  document.addEventListener('gesturestart', function (e) { e.preventDefault(); }, { passive: false });
})();

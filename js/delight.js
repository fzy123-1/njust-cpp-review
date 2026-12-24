/**
 * 智慧树风格 · 南理工 C++ 期末复习工作台
 * js/delight.js — 克制趣味反馈与仪式感系统（零依赖）
 * - Web Audio 轻机械 / 清脆合成音效
 * - 6 阶南理工 C++ 段位与 10 枚成就（含隐藏彩蛋成就）
 * - 轻量可交互 Canvas 微光粒子背景（鼠标柔和引力连线 + 点击波纹）
 * - 莫兰迪礼花 & 纯客户端高清 PNG 战绩卡片生成器
 */
(function (global) {
  'use strict';

  var STORAGE = function () { return global.ZHS_STORAGE; };
  var BANK = function () { return global.ZHS_BANK || { papers: [], questions: [], TOPICS: [] }; };

  function isReducedMotion() {
    return Boolean(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function getPrefs() {
    var st = STORAGE();
    if (st && typeof st.getPrefs === 'function') {
      return st.getPrefs();
    }
    return { sound: true, particles: true, tilt: true };
  }

  function getGamify() {
    var st = STORAGE();
    if (st && typeof st.getGamify === 'function') {
      return st.getGamify();
    }
    return {
      xp: 0,
      currentStreak: 0,
      bestStreak: 0,
      lineTraceCount: 0,
      dailyActivity: {},
      unlockedAchievements: {}
    };
  }

  // ==================== 1. Web Audio 合成音效 ====================

  var audioCtx = null;

  function ensureAudio() {
    if (!getPrefs().sound) return null;
    try {
      var Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) {
        audioCtx = new Ctx();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(function () {});
      }
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function playTone(ctx, freqStart, freqEnd, durationSec, type, volume, delaySec) {
    try {
      var t0 = ctx.currentTime + (delaySec || 0);
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freqStart, t0);
      if (freqEnd && freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + durationSec);
      }
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(volume || 0.05, t0 + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + durationSec);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + durationSec + 0.02);
    } catch (e) {}
  }

  var sfx = {
    click: function () {
      var ctx = ensureAudio();
      if (!ctx) return;
      playTone(ctx, 520, 320, 0.022, 'triangle', 0.036, 0);
    },
    turn: function () {
      var ctx = ensureAudio();
      if (!ctx) return;
      try {
        var len = Math.floor(ctx.sampleRate * 0.045);
        var buf = ctx.createBuffer(1, len, ctx.sampleRate);
        var data = buf.getChannelData(0);
        for (var i = 0; i < len; i += 1) {
          var env = Math.sin((i / len) * Math.PI);
          data[i] = (Math.random() * 2 - 1) * env;
        }
        var src = ctx.createBufferSource();
        src.buffer = buf;
        var filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1400;
        filter.Q.value = 1.6;
        var gain = ctx.createGain();
        gain.gain.value = 0.026;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start();
      } catch (e) {}
    },
    correct: function (combo) {
      var ctx = ensureAudio();
      if (!ctx) return;
      var steps = Math.min(Math.max(0, (Number(combo) || 1) - 1), 5);
      var mul = Math.pow(2, steps / 12);
      var c5 = 523.25 * mul;
      var e5 = 659.25 * mul;
      var g5 = 783.99 * mul;
      playTone(ctx, c5, c5, 0.16, 'sine', 0.065, 0);
      playTone(ctx, e5, e5, 0.2, 'sine', 0.065, 0.055);
      if (combo === 3 || combo === 5 || combo === 10 || (combo > 10 && combo % 5 === 0)) {
        playTone(ctx, g5, g5, 0.28, 'triangle', 0.052, 0.11);
      }
    },
    wrong: function () {
      var ctx = ensureAudio();
      if (!ctx) return;
      playTone(ctx, 210, 165, 0.12, 'triangle', 0.05, 0);
    },
    achievement: function () {
      var ctx = ensureAudio();
      if (!ctx) return;
      playTone(ctx, 659.25, 659.25, 0.16, 'sine', 0.06, 0);
      playTone(ctx, 830.61, 830.61, 0.18, 'sine', 0.06, 0.085);
      playTone(ctx, 987.77, 987.77, 0.28, 'triangle', 0.06, 0.17);
    },
    celebrate: function () {
      var ctx = ensureAudio();
      if (!ctx) return;
      var notes = [523.25, 659.25, 783.99, 987.77];
      notes.forEach(function (freq, idx) {
        playTone(ctx, freq, freq, 0.32, 'sine', 0.055, idx * 0.055);
      });
    }
  };

  // ==================== 2. 段位与成就系统 ====================

  var RANKS = [
    { level: 1, title: 'Hello World 萌新', minXp: 0 },
    { level: 2, title: '语法架构学徒', minXp: 80 },
    { level: 3, title: '指针驯兽师', minXp: 220 },
    { level: 4, title: '内存安全守护者', minXp: 450 },
    { level: 5, title: '链表与递归宗师', minXp: 800 },
    { level: 6, title: '南理工 C++ 满绩候选', minXp: 1250 }
  ];

  function getRankInfo(xpVal) {
    var xp = Math.max(0, Number(xpVal) || 0);
    var curIdx = 0;
    for (var i = 0; i < RANKS.length; i += 1) {
      if (xp >= RANKS[i].minXp) curIdx = i;
    }
    var cur = RANKS[curIdx];
    var next = RANKS[curIdx + 1] || null;
    var pct = 100;
    if (next) {
      var span = Math.max(1, next.minXp - cur.minXp);
      pct = Math.max(0, Math.min(100, Math.round(((xp - cur.minXp) / span) * 100)));
    }
    return {
      level: cur.level,
      title: cur.title,
      xp: xp,
      currentMin: cur.minXp,
      nextMin: next ? next.minXp : cur.minXp,
      nextTitle: next ? next.title : '',
      pct: pct,
      isMax: !next
    };
  }

  var ACHIEVEMENTS = [
    {
      id: 'first_blood',
      title: '初次编译通过',
      desc: '完成第 1 道题目作答',
      tag: '入门',
      hidden: false
    },
    {
      id: 'streak_3',
      title: '手感升温',
      desc: '达成 3 题连续答对',
      tag: '连击',
      hidden: false
    },
    {
      id: 'streak_5',
      title: '势如破竹',
      desc: '达成 5 题连续答对',
      tag: '连击',
      hidden: false
    },
    {
      id: 'streak_10',
      title: '十全十美',
      desc: '达成 10 题连续答对',
      tag: '连击',
      hidden: false
    },
    {
      id: 'night_owl',
      title: '南理工深夜卷王',
      desc: '在 22:00 – 04:59 之间完成一次作答',
      tag: '彩蛋',
      hidden: true
    },
    {
      id: 'early_bird',
      title: '紫金山晨读人',
      desc: '在 05:00 – 08:30 之间完成一次作答',
      tag: '彩蛋',
      hidden: true
    },
    {
      id: 'pointer_slayer',
      title: '指针无畏者',
      desc: '指针相关题目累计答对 5 次',
      tag: '专项',
      hidden: false
    },
    {
      id: 'line_tracer',
      title: '人肉单步调试器',
      desc: '点击代码行号标记追踪累计 3 次',
      tag: '彩蛋',
      hidden: true
    },
    {
      id: 'exam_finisher',
      title: '全真模考历练',
      desc: '完成并提交至少 1 次模拟考',
      tag: '模考',
      hidden: false
    },
    {
      id: 'high_scorer',
      title: '九十分俱乐部门票',
      desc: '任意一次模拟考得分率达到 85% 及以上',
      tag: '荣耀',
      hidden: false
    }
  ];

  function getAchToastRoot() {
    var root = document.getElementById('zhs-ach-toast-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'zhs-ach-toast-root';
      root.className = 'zhs-ach-toast-root';
      document.body.appendChild(root);
    }
    return root;
  }

  function showAchievementToast(ach) {
    if (!ach) return;
    var root = getAchToastRoot();
    var card = document.createElement('div');
    card.className = 'zhs-ach-toast';
    card.innerHTML =
      '<div class="zhs-ach-toast-ico" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>' +
          '<path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>' +
          '<path d="M4 22h16"/>' +
          '<path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>' +
          '<path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>' +
          '<path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>' +
        '</svg>' +
      '</div>' +
      '<div class="zhs-ach-toast-body">' +
        '<div class="zhs-ach-toast-kicker">解锁成就 · ' + escSimple(ach.tag) + '</div>' +
        '<div class="zhs-ach-toast-title">' + escSimple(ach.title) + '</div>' +
        '<div class="zhs-ach-toast-desc">' + escSimple(ach.desc) + '</div>' +
      '</div>';
    root.appendChild(card);
    setTimeout(function () {
      card.classList.add('is-leaving');
      setTimeout(function () {
        if (card.parentNode) card.parentNode.removeChild(card);
      }, 320);
    }, 3600);
  }

  function escSimple(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function countPointerCorrect() {
    var st = STORAGE();
    var bank = BANK();
    if (!st || !bank.questions) return 0;
    var state = st.getState ? st.getState() : { stats: {} };
    var stats = state.stats || {};
    var sum = 0;
    bank.questions.forEach(function (q) {
      if ((q.topic || '').indexOf('指针') !== -1) {
        var qs = stats[q.id];
        if (qs && qs.correctCount) sum += qs.correctCount;
      }
    });
    return sum;
  }

  function evaluateAchievements(ctx) {
    var st = STORAGE();
    if (!st || typeof st.unlockAchievement !== 'function') return [];
    var opt = ctx || {};
    var gamify = getGamify();
    var bank = BANK();
    var summary = st.getSummary ? st.getSummary(bank.questions || []) : { attemptedCount: 0 };
    var sessions = st.getSessions ? st.getSessions() : [];
    var unlocked = gamify.unlockedAchievements || {};

    var now = new Date();
    var hour = now.getHours();
    var minute = now.getMinutes();
    var isNightOwl = Boolean(opt.fromAnswer) && (hour >= 22 || hour < 5);
    var isEarlyBird = Boolean(opt.fromAnswer) && (hour >= 5 && (hour < 8 || (hour === 8 && minute <= 30)));
    var pointerOk = countPointerCorrect() >= 5;
    var lineTraceOk = (Number(gamify.lineTraceCount) || 0) >= 3 || (Number(opt.lineTraceCount) || 0) >= 3;
    var hasHighExam = sessions.some(function (s) {
      return s && s.maxScore > 0 && (s.score / s.maxScore) >= 0.85;
    });

    var checks = {
      first_blood: summary.attemptedCount >= 1 || Boolean(opt.fromAnswer),
      streak_3: gamify.bestStreak >= 3,
      streak_5: gamify.bestStreak >= 5,
      streak_10: gamify.bestStreak >= 10,
      night_owl: isNightOwl,
      early_bird: isEarlyBird,
      pointer_slayer: pointerOk,
      line_tracer: lineTraceOk,
      exam_finisher: sessions.length >= 1,
      high_scorer: hasHighExam
    };

    var newlyUnlocked = [];
    ACHIEVEMENTS.forEach(function (ach) {
      if (!unlocked[ach.id] && checks[ach.id]) {
        if (st.unlockAchievement(ach.id)) {
          newlyUnlocked.push(ach);
        }
      }
    });

    if (newlyUnlocked.length > 0 && !opt.silent) {
      sfx.achievement();
      newlyUnlocked.forEach(function (ach, i) {
        setTimeout(function () {
          showAchievementToast(ach);
        }, i * 320);
      });
    }
    return newlyUnlocked;
  }

  // ==================== 3. 轻量可交互 Canvas 微光粒子背景 ====================

  var pState = {
    canvas: null,
    ctx: null,
    rafId: null,
    width: 0,
    height: 0,
    dpr: 1,
    dots: [],
    pulses: [],
    mouse: { x: -9999, y: -9999, active: false },
    running: false,
    initialized: false,
    themeLight: false
  };

  function updateParticleTheme() {
    pState.themeLight = document.documentElement.getAttribute('data-theme') === 'light';
  }

  function resizeParticleCanvas() {
    if (!pState.canvas) return;
    pState.dpr = Math.min(global.devicePixelRatio || 1, 2);
    pState.width = global.innerWidth;
    pState.height = global.innerHeight;
    pState.canvas.width = Math.floor(pState.width * pState.dpr);
    pState.canvas.height = Math.floor(pState.height * pState.dpr);
    pState.canvas.style.width = pState.width + 'px';
    pState.canvas.style.height = pState.height + 'px';
    if (pState.ctx) {
      pState.ctx.setTransform(pState.dpr, 0, 0, pState.dpr, 0, 0);
    }
  }

  function seedDots() {
    var isMobile = (global.innerWidth <= 768) || Boolean(global.matchMedia && global.matchMedia('(pointer: coarse)').matches);
    var count = isMobile ? 20 : 40;
    pState.dots = [];
    for (var i = 0; i < count; i += 1) {
      pState.dots.push({
        x: Math.random() * (pState.width || 1440),
        y: Math.random() * (pState.height || 900),
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.24,
        r: 1.1 + Math.random() * 1.0,
        a: 0.25 + Math.random() * 0.35
      });
    }
  }

  function drawParticleFrame() {
    if (!pState.running || !pState.ctx) return;
    var ctx = pState.ctx;
    var w = pState.width;
    var h = pState.height;
    ctx.clearRect(0, 0, w, h);

    var rgb = pState.themeLight ? '55, 94, 140' : '127, 166, 214';
    var dots = pState.dots;
    var mouse = pState.mouse;

    // Move dots gently + subtle mouse attraction
    for (var i = 0; i < dots.length; i += 1) {
      var d = dots[i];
      if (mouse.active) {
        var mdx = mouse.x - d.x;
        var mdy = mouse.y - d.y;
        var mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist > 8 && mdist < 160) {
          var force = (1 - mdist / 160) * 0.014;
          d.vx += (mdx / mdist) * force;
          d.vy += (mdy / mdist) * force;
        }
      }
      d.vx *= 0.992;
      d.vy *= 0.992;
      // Keep gentle drift floor
      if (Math.abs(d.vx) < 0.05) d.vx += (Math.random() - 0.5) * 0.02;
      if (Math.abs(d.vy) < 0.05) d.vy += (Math.random() - 0.5) * 0.02;
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < -12) d.x = w + 12;
      if (d.x > w + 12) d.x = -12;
      if (d.y < -12) d.y = h + 12;
      if (d.y > h + 12) d.y = -12;
    }

    // Connecting lines
    ctx.lineWidth = 0.8;
    for (var a = 0; a < dots.length; a += 1) {
      var d1 = dots[a];
      for (var b = a + 1; b < dots.length; b += 1) {
        var d2 = dots[b];
        var dx = d1.x - d2.x;
        var dy = d1.y - d2.y;
        var distSq = dx * dx + dy * dy;
        if (distSq < 125 * 125) {
          var alpha = (1 - Math.sqrt(distSq) / 125) * (pState.themeLight ? 0.07 : 0.085);
          ctx.strokeStyle = 'rgba(' + rgb + ',' + alpha.toFixed(3) + ')';
          ctx.beginPath();
          ctx.moveTo(d1.x, d1.y);
          ctx.lineTo(d2.x, d2.y);
          ctx.stroke();
        }
      }
      if (mouse.active) {
        var ex = d1.x - mouse.x;
        var ey = d1.y - mouse.y;
        var edist = Math.sqrt(ex * ex + ey * ey);
        if (edist < 160) {
          var mAlpha = (1 - edist / 160) * (pState.themeLight ? 0.13 : 0.16);
          ctx.strokeStyle = 'rgba(' + rgb + ',' + mAlpha.toFixed(3) + ')';
          ctx.beginPath();
          ctx.moveTo(d1.x, d1.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    // Draw dots
    for (var k = 0; k < dots.length; k += 1) {
      var pt = dots[k];
      var dotAlpha = pState.themeLight ? pt.a * 0.65 : pt.a;
      ctx.fillStyle = 'rgba(' + rgb + ',' + dotAlpha.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw subtle click ripples
    for (var r = pState.pulses.length - 1; r >= 0; r -= 1) {
      var pl = pState.pulses[r];
      pl.radius += 2.1;
      pl.alpha *= 0.945;
      if (pl.alpha < 0.01) {
        pState.pulses.splice(r, 1);
        continue;
      }
      ctx.strokeStyle = 'rgba(' + rgb + ',' + pl.alpha.toFixed(3) + ')';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(pl.x, pl.y, pl.radius, 0, Math.PI * 2);
      ctx.stroke();
    }

    pState.rafId = global.requestAnimationFrame(drawParticleFrame);
  }

  var particles = {
    init: function () {
      if (pState.initialized) return;
      pState.canvas = document.getElementById('zhs-bg-canvas');
      if (!pState.canvas || !pState.canvas.getContext) return;
      pState.ctx = pState.canvas.getContext('2d');
      pState.initialized = true;
      updateParticleTheme();
      resizeParticleCanvas();
      seedDots();

      global.addEventListener('resize', function () {
        resizeParticleCanvas();
      });
      global.addEventListener('mousemove', function (e) {
        pState.mouse.x = e.clientX;
        pState.mouse.y = e.clientY;
        pState.mouse.active = true;
      }, { passive: true });
      global.addEventListener('mouseleave', function () {
        pState.mouse.active = false;
      });
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
          particles._stopLoop();
        } else if (getPrefs().particles && !isReducedMotion()) {
          particles._startLoop();
        }
      });

      this.setEnabled(Boolean(getPrefs().particles));
    },
    _startLoop: function () {
      if (pState.running || isReducedMotion() || !pState.ctx) return;
      pState.running = true;
      pState.rafId = global.requestAnimationFrame(drawParticleFrame);
    },
    _stopLoop: function () {
      pState.running = false;
      if (pState.rafId !== null) {
        global.cancelAnimationFrame(pState.rafId);
        pState.rafId = null;
      }
    },
    setEnabled: function (enabled) {
      if (!pState.initialized && enabled) {
        this.init();
      }
      if (!pState.canvas || !pState.ctx) return;
      if (enabled && !isReducedMotion()) {
        pState.canvas.style.opacity = '1';
        this._startLoop();
      } else {
        this._stopLoop();
        pState.pulses = [];
        pState.ctx.clearRect(0, 0, pState.width, pState.height);
        pState.canvas.style.opacity = '0';
      }
    },
    pulse: function (x, y) {
      if (!pState.running || isReducedMotion() || !getPrefs().particles) return;
      if (pState.pulses.length > 6) pState.pulses.shift();
      pState.pulses.push({ x: x, y: y, radius: 6, alpha: pState.themeLight ? 0.2 : 0.26 });
    },
    onThemeChange: function () {
      updateParticleTheme();
    }
  };

  // ==================== 4. 莫兰迪礼花 ====================

  function launchConfetti(intensity) {
    if (isReducedMotion()) return;
    var count = intensity === 'grand' ? 105 : 55;
    var colors = ['#7FA6D6', '#5EA884', '#C99D5C', '#E6EBF2', '#9CC0EC'];
    var canvas = document.createElement('canvas');
    canvas.className = 'zhs-confetti-canvas';
    var dpr = Math.min(global.devicePixelRatio || 1, 2);
    var w = global.innerWidth;
    var h = global.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    document.body.appendChild(canvas);

    var ctx = canvas.getContext('2d');
    if (!ctx) {
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      return;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var pieces = [];
    for (var i = 0; i < count; i += 1) {
      var fromLeft = i % 2 === 0;
      pieces.push({
        x: fromLeft ? w * (0.08 + Math.random() * 0.22) : w * (0.7 + Math.random() * 0.22),
        y: -12 - Math.random() * 60,
        vx: (fromLeft ? 1 : -1) * (1.5 + Math.random() * 4.2) + (Math.random() - 0.5) * 1.4,
        vy: 1.8 + Math.random() * 3.2,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.16,
        color: colors[i % colors.length],
        alpha: 0.92
      });
    }

    var startTime = performance.now();
    var duration = 2800;

    function tick(now) {
      var elapsed = now - startTime;
      var fade = elapsed > duration - 700 ? Math.max(0, (duration - elapsed) / 700) : 1;
      ctx.clearRect(0, 0, w, h);

      pieces.forEach(function (p) {
        p.vy += 0.09;
        p.vx *= 0.992;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.alpha * fade);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      if (elapsed < duration) {
        global.requestAnimationFrame(tick);
      } else if (canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    }
    global.requestAnimationFrame(tick);
  }

  // ==================== 5. 高清 PNG 战绩卡片生成器 ====================

  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function renderPosterDataUrl(payload) {
    var data = payload || {};
    var W = 1080;
    var H = 700;
    var canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');
    if (!ctx) return '';

    var fontSans = '"Plus Jakarta Sans", "Noto Sans SC", "MiSans", "PingFang SC", system-ui, sans-serif';
    var fontMono = '"JetBrains Mono", "Cascadia Mono", Consolas, monospace';

    // Background gradient (Calm Morandi Graphite)
    var bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0D1017');
    bg.addColorStop(0.55, '#131722');
    bg.addColorStop(1, '#0F131B');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle mist-blue ambient glow
    var glow1 = ctx.createRadialGradient(220, 120, 20, 220, 120, 460);
    glow1.addColorStop(0, 'rgba(127, 166, 214, 0.20)');
    glow1.addColorStop(1, 'rgba(127, 166, 214, 0)');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, W, H);

    var glow2 = ctx.createRadialGradient(880, 560, 20, 880, 560, 420);
    glow2.addColorStop(0, 'rgba(94, 168, 132, 0.12)');
    glow2.addColorStop(1, 'rgba(94, 168, 132, 0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);

    // Outer inner frame
    drawRoundRect(ctx, 32, 32, W - 64, H - 64, 28);
    ctx.fillStyle = 'rgba(21, 24, 33, 0.72)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Header badge
    drawRoundRect(ctx, 68, 68, 226, 36, 18);
    ctx.fillStyle = 'rgba(127, 166, 214, 0.14)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(127, 166, 214, 0.34)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#9CC0EC';
    ctx.font = '600 15px ' + fontSans;
    ctx.fillText(data.mode === 'report' ? '模拟考成绩战绩卡' : '个人复习成长战绩卡', 94, 92);

    var rank = data.rank || getRankInfo(getGamify().xp);
    ctx.fillStyle = '#8F9BB2';
    ctx.font = '500 15px ' + fontMono;
    ctx.textAlign = 'right';
    ctx.fillText('Lv.' + rank.level + ' · ' + rank.title, W - 68, 92);
    ctx.textAlign = 'left';

    var now = new Date();
    var dateStr = now.getFullYear() + '-' +
      String(now.getMonth() + 1).padStart(2, '0') + '-' +
      String(now.getDate()).padStart(2, '0');

    if (data.mode === 'report') {
      ctx.fillStyle = '#E6EBF2';
      ctx.font = '700 34px ' + fontSans;
      ctx.fillText(String(data.title || '模拟考').slice(0, 26), 68, 166);

      // Score hero
      ctx.fillStyle = '#7FA6D6';
      ctx.font = '700 84px ' + fontMono;
      ctx.fillText(String(data.score !== undefined ? data.score : 0), 68, 272);
      var scoreWidth = ctx.measureText(String(data.score !== undefined ? data.score : 0)).width;
      ctx.fillStyle = '#768096';
      ctx.font = '600 28px ' + fontMono;
      ctx.fillText('/ ' + String(data.maxScore || 100) + ' 分', 68 + scoreWidth + 16, 266);

      var acc = Number(data.acc) || 0;
      var slogan = acc >= 90 ? '满绩稳了！保持这个状态冲刺期末。'
        : (acc >= 80 ? '状态很稳，把错题扫清就能冲击高分。'
          : (acc >= 60 ? '稳步推进中，复盘薄弱考点提升最快。'
            : '每一次模考都在提前排雷，加油！'));
      ctx.fillStyle = '#A6B0C2';
      ctx.font = '400 19px ' + fontSans;
      ctx.fillText(slogan, 68, 316);

      // Stat boxes (3)
      var stats = [
        { label: '得分率', val: acc + '%', color: acc >= 80 ? '#5EA884' : '#7FA6D6' },
        { label: '全对题数', val: (data.correctCount || 0) + ' / ' + (data.totalCount || 0), color: '#E6EBF2' },
        { label: '考试用时', val: String(data.durationText || '00:00'), color: '#C99D5C' }
      ];
      stats.forEach(function (s, idx) {
        var bx = 68 + idx * 176;
        drawRoundRect(ctx, bx, 354, 160, 96, 16);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
        ctx.stroke();
        ctx.fillStyle = s.color;
        ctx.font = '700 28px ' + fontMono;
        ctx.fillText(s.val, bx + 20, 404);
        ctx.fillStyle = '#828DA4';
        ctx.font = '400 14px ' + fontSans;
        ctx.fillText(s.label, bx + 20, 432);
      });

      // Right side: Top 6 topic bars
      var topics = Array.isArray(data.topics) ? data.topics.slice(0, 6) : [];
      drawRoundRect(ctx, 616, 146, 396, 420, 20);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.065)';
      ctx.stroke();

      ctx.fillStyle = '#E6EBF2';
      ctx.font = '600 18px ' + fontSans;
      ctx.fillText('知识点得分分布', 646, 188);

      if (topics.length === 0) {
        ctx.fillStyle = '#768096';
        ctx.font = '400 15px ' + fontSans;
        ctx.fillText('暂无知识点统计', 646, 240);
      } else {
        topics.forEach(function (tp, idx) {
          var y = 228 + idx * 54;
          ctx.fillStyle = '#B8C3D6';
          ctx.font = '500 15px ' + fontSans;
          ctx.fillText(String(tp.name || '').slice(0, 14), 646, y);
          ctx.textAlign = 'right';
          ctx.fillStyle = '#9CC0EC';
          ctx.font = '600 14px ' + fontMono;
          ctx.fillText((tp.pct || 0) + '%', 982, y);
          ctx.textAlign = 'left';

          drawRoundRect(ctx, 646, y + 12, 336, 10, 5);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
          ctx.fill();
          var fillW = Math.max(0, Math.round((Math.min(100, tp.pct || 0) / 100) * 336));
          if (fillW > 0) {
            drawRoundRect(ctx, 646, y + 12, fillW, 10, 5);
            ctx.fillStyle = tp.pct >= 80 ? '#5EA884' : '#7FA6D6';
            ctx.fill();
          }
        });
      }
    } else {
      // Profile poster
      ctx.fillStyle = '#E6EBF2';
      ctx.font = '700 38px ' + fontSans;
      ctx.fillText('C++ 期末备考 · 复习档案', 68, 168);

      ctx.fillStyle = '#A6B0C2';
      ctx.font = '400 18px ' + fontSans;
      ctx.fillText('保持节奏，稳步把每一道真题变成考场上的确定分数。', 68, 212);

      // Progress ring-like stat cards
      var pStats = [
        { label: '累计刷题进度', val: (data.attempted || 0) + ' / ' + (data.total || 111), color: '#7FA6D6' },
        { label: '综合正确率', val: (data.accuracy || 0) + '%', color: '#5EA884' },
        { label: '历史最高连击', val: '×' + (data.bestStreak || 0), color: '#C99D5C' },
        { label: '已解锁成就', val: (data.unlockedCount || 0) + ' / ' + ACHIEVEMENTS.length, color: '#E6EBF2' }
      ];
      pStats.forEach(function (s, idx) {
        var col = idx % 2;
        var row = Math.floor(idx / 2);
        var bx = 68 + col * 260;
        var by = 258 + row * 126;
        drawRoundRect(ctx, bx, by, 240, 108, 18);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.075)';
        ctx.stroke();
        ctx.fillStyle = s.color;
        ctx.font = '700 34px ' + fontMono;
        ctx.fillText(s.val, bx + 24, by + 56);
        ctx.fillStyle = '#8A96AC';
        ctx.font = '400 15px ' + fontSans;
        ctx.fillText(s.label, bx + 24, by + 86);
      });

      // Right side: 42-day mini heatmap
      drawRoundRect(ctx, 616, 152, 396, 404, 20);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.065)';
      ctx.stroke();

      ctx.fillStyle = '#E6EBF2';
      ctx.font = '600 18px ' + fontSans;
      ctx.fillText('近 42 天刷题热力打卡', 648, 198);

      ctx.fillStyle = '#8A96AC';
      ctx.font = '400 14px ' + fontSans;
      ctx.fillText('总经验 ' + (rank.xp || 0) + ' XP · 连续打卡 ' + (data.activeDays || 0) + ' 天', 648, 226);

      var cells = Array.isArray(data.heatmap) ? data.heatmap : [];
      var cellSize = 40;
      var gap = 10;
      var colors = [
        'rgba(255, 255, 255, 0.06)',
        'rgba(127, 166, 214, 0.25)',
        'rgba(127, 166, 214, 0.45)',
        'rgba(127, 166, 214, 0.70)',
        '#7FA6D6'
      ];
      for (var c = 0; c < 42; c += 1) {
        var rIdx = Math.floor(c / 7);
        var cIdx = c % 7;
        var lv = cells[c] ? Math.min(4, Math.max(0, cells[c].level || 0)) : 0;
        drawRoundRect(ctx, 648 + cIdx * (cellSize + gap), 258 + rIdx * (cellSize + gap), cellSize, cellSize, 9);
        ctx.fillStyle = colors[lv];
        ctx.fill();
      }
    }

    // Bottom footer bar
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(68, H - 96);
    ctx.lineTo(W - 68, H - 96);
    ctx.stroke();

    ctx.fillStyle = '#A6B0C2';
    ctx.font = '500 15px ' + fontSans;
    ctx.fillText('南京理工大学 · 程序设计基础 (I) C++ 期末刷题工作台', 68, H - 62);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#768096';
    ctx.font = '500 15px ' + fontMono;
    ctx.fillText(dateStr, W - 68, H - 62);
    ctx.textAlign = 'left';

    try {
      return canvas.toDataURL('image/png');
    } catch (e) {
      return '';
    }
  }

  global.ZHS_DELIGHT = {
    sfx: sfx,
    RANKS: RANKS,
    ACHIEVEMENTS: ACHIEVEMENTS,
    getRankInfo: getRankInfo,
    evaluateAchievements: evaluateAchievements,
    showAchievementToast: showAchievementToast,
    particles: particles,
    launchConfetti: launchConfetti,
    renderPosterDataUrl: renderPosterDataUrl
  };
})(window);

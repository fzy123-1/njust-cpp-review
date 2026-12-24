/**
 * 智慧树风格 · 南理工 C++ 期末复习刷题网站
 * js/app.js — 零依赖 Vanilla ES6 单页应用（SPA）
 */
(function () {
  'use strict';

  var BANK = window.ZHS_BANK || { papers: [], questions: [], cheatsheet: [], TOPICS: [] };
  var HL = window.ZHS_HIGHLIGHT || {
    escapeHtml: function (s) {
      return String(s === null || s === undefined ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },
    highlightCpp: function (c) {
      return '<div class="zhs-code-block"><pre>' + this.escapeHtml(c) + '</pre></div>';
    }
  };
  var STORAGE = window.ZHS_STORAGE;
  var GRADER = window.ZHS_GRADER;

  var TYPE_LABELS = {
    single: '单选题',
    fill: '填空题',
    reading: '读程题',
    complete: '填程题',
    coding: '编程题'
  };

  var ICONS = {
    spark: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></svg>',
    moon: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    sun: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4l1.4-1.4"/></svg>',
    book: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    target: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/></svg>',
    shuffle: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
    alert: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 9v4m0 4h.01"/><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>',
    clock: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    file: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
    award: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="5"/><path d="M8.5 13L7 21l5-2.8L17 21l-1.5-8"/></svg>',
    star: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5l2.9 5.9 6.6 1-4.8 4.6 1.1 6.5L12 17.4 6.2 20.5l1.1-6.5L2.5 9.4l6.6-1L12 2.5z"/></svg>',
    starFill: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M12 2.5l2.9 5.9 6.6 1-4.8 4.6 1.1 6.5L12 17.4 6.2 20.5l1.1-6.5L2.5 9.4l6.6-1L12 2.5z"/></svg>',
    flag: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4m0 0h11l-1.5 4L16 12H5"/></svg>',
    flagFill: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M5 21V4m0 0h11l-1.5 4L16 12H5"/></svg>',
    arrowRight: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6l6 6-6 6"/></svg>',
    arrowLeft: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m6-6l-6 6 6 6"/></svg>',
    volumeOn: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.8a9 9 0 0 1 0 12.4"/></svg>',
    volumeOff: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6m0-6l6 6"/></svg>',
    stars: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z"/><path d="M19 15l.7 2L21.5 18l-1.8.7L19 20.5l-.7-1.8L16.5 18l1.8-1 .7-2z"/></svg>',
    starsOff: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z" opacity="0.45"/><path d="M4 4l16 16"/></svg>',
    trophy: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>',
    flame: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22c4.2 0 7-2.8 7-6.8 0-3.2-2-6.2-4.6-8.3-.2 2-1.4 3.4-2.6 4.2.1-3-1.4-6-3.7-8.1-.1 3.3-1.9 5.9-3.2 8.2C4.3 12.6 4 13.9 4 15.2 4 19.2 7.2 22 12 22z"/></svg>',
    download: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>',
    upload: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/></svg>',
    sliders: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>',
    image: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',
    lock: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    check: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
    note: '<svg class="zhs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>'
  };

  var PAPER_ORDER = {
    'exam-2025': 1,
    'exam-2024': 2,
    'exam-2023': 3,
    'ppt-1': 4,
    'ppt-2': 5
  };

  var DOM = {
    topbar: document.getElementById('zhs-topbar'),
    main: document.getElementById('zhs-main'),
    modalRoot: document.getElementById('zhs-modal-root'),
    toastRoot: document.getElementById('zhs-toast-root')
  };

  var appState = {
    view: 'hub', // 'hub' | 'practice' | 'exam' | 'report' | 'drill' | 'wrong' | 'cheatsheet'
    // Active session (practice / exam / review)
    session: null,
    // Current report session object
    activeReport: null,
    // Drill filters
    drill: {
      topics: [],
      types: [],
      paperId: 'all',
      difficulty: 'all',
      status: 'all',
      shuffle: false
    },
    // Wrong book / bookmarks
    wrongTab: 'wrong', // 'wrong' | 'bookmarks'
    wrongFilterTopic: 'all',
    wrongFilterType: 'all',
    wrongSearch: '',
    // Cheatsheet
    cheatSearch: '',
    cheatSection: 'all',
    // Active coding ref tab & expand state (per qid)
    refOpenMap: {},
    refTabMap: {},
    // One-shot animation cues (cleared right after render)
    pageTurnDir: '',
    turnTimerId: null,
    justGradedId: null,
    justPoppedAction: '',
    justSwitchedView: true,
    // Track question shown inside explanation modal (for AI Tutor context)
    modalQuestionId: null,
    // Timer handle
    timerId: null,
    noteSaveTimer: null,
    draftSaveTimer: null
  };

  // ==================== Helpers ====================

  function esc(str) {
    return HL.escapeHtml(str);
  }

  function formatInlineText(str) {
    if (str === null || str === undefined) return '';
    // 先完整转义 HTML，再安全渲染 **加粗**、`行内代码`、{{BLANK_n}} 和换行
    var s = esc(String(str).replace(/\r\n/g, '\n'));
    // 保留字面 `code` 中的 {{BLANK_n}} 不被误转，先处理反引号代码片段
    var codeTokens = [];
    s = s.replace(/`([^`\n]+)`/g, function (_, inner) {
      var token = '\u0000CODE' + codeTokens.length + '\u0000';
      codeTokens.push('<code class="zhs-inline-code">' + inner + '</code>');
      return token;
    });
    s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\{\{BLANK_(\d+)\}\}/g, function (_, n) {
      return '<span class="zhs-inline-blank" data-blank-index="' + n + '" role="button" tabindex="0" title="点击定位到填空 ' + n + '">[ 填空 ' + n + ' ]</span>';
    });
    s = s.replace(/\n/g, '<br>');
    s = s.replace(/\u0000CODE(\d+)\u0000/g, function (_, idx) {
      return codeTokens[Number(idx)] || '';
    });
    return s;
  }

  function formatScore(n) {
    var v = Math.round((Number(n) || 0) * 100) / 100;
    return Number.isInteger(v) ? String(v) : String(v);
  }

  function formatDuration(sec) {
    var s = Math.max(0, Math.floor(Number(sec) || 0));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var r = s % 60;
    function pad(x) { return x < 10 ? '0' + x : String(x); }
    if (h > 0) return pad(h) + ':' + pad(m) + ':' + pad(r);
    return pad(m) + ':' + pad(r);
  }

  function formatRelativeTime(ts) {
    if (!ts) return '';
    var diff = Math.max(0, Date.now() - ts);
    var min = Math.floor(diff / 60000);
    if (min < 1) return '刚刚';
    if (min < 60) return min + ' 分钟前';
    var h = Math.floor(min / 60);
    if (h < 24) return h + ' 小时前';
    var d = new Date(ts);
    return (d.getMonth() + 1) + '/' + d.getDate() + ' ' +
      (d.getHours() < 10 ? '0' : '') + d.getHours() + ':' +
      (d.getMinutes() < 10 ? '0' : '') + d.getMinutes();
  }

  function getSortedPapers() {
    return BANK.papers.slice().sort(function (a, b) {
      var oa = PAPER_ORDER[a.id] || 99;
      var ob = PAPER_ORDER[b.id] || 99;
      if (oa !== ob) return oa - ob;
      return (b.year || 0) - (a.year || 0);
    });
  }

  function getQuestionById(qid) {
    for (var i = 0; i < BANK.questions.length; i += 1) {
      if (BANK.questions[i].id === qid) return BANK.questions[i];
    }
    return null;
  }

  function getPaperById(pid) {
    for (var i = 0; i < BANK.papers.length; i += 1) {
      if (BANK.papers[i].id === pid) return BANK.papers[i];
    }
    return null;
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function diffClass(diff) {
    if (diff === '基础') return 'is-easy';
    if (diff === '拔高') return 'is-hard';
    return 'is-mid';
  }

  function getDraftKey(mode, paperId) {
    if (!paperId) return null;
    return mode + ':' + paperId;
  }

  // ==================== Toast & Theme ====================

  function showToast(message, type) {
    var toast = document.createElement('div');
    toast.className = 'zhs-toast ' + (type === 'success' ? 'is-success' : (type === 'error' ? 'is-error' : 'is-info'));
    toast.textContent = message;
    DOM.toastRoot.appendChild(toast);
    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 280);
    }, 2600);
  }

  function applyTheme(theme) {
    var t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    var metaColor = document.getElementById('zhs-theme-color');
    if (metaColor) {
      metaColor.setAttribute('content', t === 'dark' ? '#0D0F14' : '#F2F4F8');
    }
    STORAGE.setTheme(t);
    if (window.ZHS_DELIGHT && window.ZHS_DELIGHT.particles) {
      window.ZHS_DELIGHT.particles.onThemeChange();
    }
  }

  function toggleTheme() {
    var cur = STORAGE.getTheme();
    var next = cur === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    renderTopbar();
    showToast(next === 'dark' ? '已切换至深色模式' : '已切换至浅色模式', 'info');
  }

  // ==================== Timer & Draft Persistence ====================

  function stopTimer() {
    if (appState.timerId !== null) {
      clearInterval(appState.timerId);
      appState.timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    var sess = appState.session;
    if (!sess) return;
    if (sess.mode !== 'exam' || sess.readOnlyReview) return;

    appState.timerId = setInterval(function () {
      var cur = appState.session;
      if (!cur || cur.mode !== 'exam' || cur.readOnlyReview) {
        stopTimer();
        return;
      }
      cur.elapsedSec += 1;
      if (typeof cur.remainingSec === 'number') {
        cur.remainingSec = Math.max(0, cur.remainingSec - 1);
        updateTimerPill();
        if (cur.remainingSec % 5 === 0) {
          saveCurrentDraft();
        }
        if (cur.remainingSec === 300) {
          showToast('注意：距离自动交卷还剩 5 分钟！', 'error');
        }
        if (cur.remainingSec <= 0) {
          stopTimer();
          showToast('考试时间已到，系统正在自动交卷…', 'info');
          finalizeExamSession(true);
        }
      }
    }, 1000);
  }

  function updateTimerPill() {
    var pill = document.getElementById('zhs-exam-timer');
    if (!pill || !appState.session || typeof appState.session.remainingSec !== 'number') return;
    var rem = appState.session.remainingSec;
    pill.textContent = '⏱ ' + formatDuration(rem);
    if (rem <= 300) {
      pill.classList.add('is-warn');
    } else {
      pill.classList.remove('is-warn');
    }
  }

  function saveCurrentDraft() {
    var sess = appState.session;
    if (!sess || sess.readOnlyReview || !sess.draftKey) return;
    STORAGE.saveDraft(sess.draftKey, {
      mode: sess.mode,
      title: sess.title,
      paperId: sess.paperId,
      questionIds: sess.questions.map(function (q) { return q.id; }),
      answers: sess.answers,
      submitted: sess.submitted,
      flags: sess.flags,
      currentIndex: sess.currentIndex,
      remainingSec: sess.remainingSec,
      elapsedSec: sess.elapsedSec
    });
  }

  function scheduleDraftSave() {
    clearTimeout(appState.draftSaveTimer);
    appState.draftSaveTimer = setTimeout(saveCurrentDraft, 250);
  }

  // ==================== Session Management ====================

  function createSession(options) {
    var questions = (options.questions || []).filter(Boolean);
    if (questions.length === 0) {
      showToast('没有符合条件的题目', 'error');
      return;
    }

    var mode = options.mode || 'practice';
    var paper = options.paperId ? getPaperById(options.paperId) : null;
    var durationSec = options.durationSec !== undefined
      ? options.durationSec
      : (mode === 'exam' && paper ? (paper.durationMinutes || 120) * 60 : null);

    var draft = options.draft || null;
    var answers = {};
    var submitted = {};
    var flags = {};
    var results = {};
    var currentIndex = 0;
    var remainingSec = durationSec;
    var elapsedSec = 0;

    if (draft) {
      answers = Object.assign({}, draft.answers || {});
      submitted = Object.assign({}, draft.submitted || {});
      flags = Object.assign({}, draft.flags || {});
      currentIndex = Math.min(questions.length - 1, Math.max(0, Number(draft.currentIndex) || 0));
      if (mode === 'exam' && typeof draft.remainingSec === 'number') {
        remainingSec = draft.remainingSec;
      }
      elapsedSec = Number(draft.elapsedSec) || 0;

      // 重算已提交题目的判题结果（practice 模式）
      if (mode === 'practice') {
        questions.forEach(function (q) {
          if (submitted[q.id]) {
            var st = STORAGE.getQuestionStat(q.id);
            var codingSt = q.type === 'coding' && st ? st.lastStatus : '';
            results[q.id] = GRADER.gradeQuestion(q, answers[q.id], codingSt);
          }
        });
      }
    } else if (options.initialResults) {
      results = Object.assign({}, options.initialResults);
      answers = Object.assign({}, options.initialAnswers || {});
      Object.keys(results).forEach(function (qid) { submitted[qid] = true; });
    }

    // 为编程题初始化默认 starterCode（若无草稿答案）
    questions.forEach(function (q) {
      if (q.type === 'coding' && answers[q.id] === undefined && q.starterCode) {
        answers[q.id] = q.starterCode;
      }
    });

    appState.session = {
      id: 'sess_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      mode: mode,
      readOnlyReview: Boolean(options.readOnlyReview),
      title: options.title || (paper ? paper.title : '专项练习'),
      paperId: options.paperId || null,
      draftKey: options.draftKey !== undefined ? options.draftKey : (options.readOnlyReview ? null : getDraftKey(mode, options.paperId)),
      questions: questions,
      currentIndex: currentIndex,
      answers: answers,
      submitted: submitted,
      flags: flags,
      results: results,
      remainingSec: remainingSec,
      elapsedSec: elapsedSec,
      startedAt: Date.now(),
      returnReport: options.returnReport || null
    };

    appState.view = mode === 'exam' && !options.readOnlyReview ? 'exam' : 'practice';
    appState.justSwitchedView = true;
    appState.pageTurnDir = 'jump';
    if (mode === 'exam' && !options.readOnlyReview) {
      startTimer();
    } else {
      stopTimer();
    }
    closeModal();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function startPaperSession(paperId, mode, useDraft) {
    var paper = getPaperById(paperId);
    if (!paper) {
      showToast('未找到对应试卷', 'error');
      return;
    }
    var qs = BANK.questions.filter(function (q) { return q.paperId === paperId; });
    var draftKey = getDraftKey(mode, paperId);
    var draft = useDraft ? STORAGE.getDraft(draftKey) : null;
    if (!useDraft && draftKey) {
      STORAGE.deleteDraft(draftKey);
    }
    createSession({
      mode: mode,
      paperId: paperId,
      title: paper.title,
      questions: qs,
      draft: draft,
      draftKey: draftKey
    });
  }

  function isQuestionAnswered(q, val) {
    if (q.type === 'single') return typeof val === 'string' && val.length > 0;
    if (q.type === 'fill' || q.type === 'reading' || q.type === 'complete') {
      return Array.isArray(val) && val.some(function (v) { return String(v || '').trim().length > 0; });
    }
    if (q.type === 'coding') {
      var st = STORAGE.getQuestionStat(q.id);
      if (appState.session && appState.session.codingSelf && appState.session.codingSelf[q.id]) return true;
      var starter = (q.starterCode || '').trim();
      var cur = typeof val === 'string' ? val.trim() : '';
      return (cur.length > 0 && cur !== starter) || Boolean(st && st.lastStatus === 'mastered');
    }
    return false;
  }

  function finalizeExamSession(autoTriggered) {
    var sess = appState.session;
    if (!sess) return;
    stopTimer();

    var results = {};
    var totalScore = 0;
    var maxScore = 0;
    var correctCount = 0;

    sess.questions.forEach(function (q) {
      var codingSt = '';
      if (q.type === 'coding') {
        if (sess.codingSelf && sess.codingSelf[q.id]) {
          codingSt = sess.codingSelf[q.id];
        } else {
          var st = STORAGE.getQuestionStat(q.id);
          if (st && (st.lastStatus === 'mastered' || st.lastStatus === 'partial' || st.lastStatus === 'review')) {
            codingSt = st.lastStatus;
          }
        }
      }
      var res = GRADER.gradeQuestion(q, sess.answers[q.id], codingSt);
      results[q.id] = res;
      totalScore += res.earnedScore;
      maxScore += res.maxScore;
      if (res.isCorrect) correctCount += 1;

      // 写入单题统计
      if (q.type !== 'coding' && res.answered) {
        STORAGE.recordAttempt(q.id, res.isCorrect, sess.answers[q.id], res.status === 'partial' ? 'partial' : undefined);
      } else if (q.type !== 'coding' && !res.answered) {
        // 未作答在模考中也记为错题以便复习
        STORAGE.recordAttempt(q.id, false, sess.answers[q.id] || '', 'wrong');
      } else if (q.type === 'coding' && codingSt) {
        STORAGE.setCodingStatus(q.id, codingSt, sess.answers[q.id] || '');
      }
    });

    totalScore = Math.round(totalScore * 100) / 100;
    maxScore = Math.round(maxScore * 100) / 100;

    var record = {
      id: sess.id,
      mode: 'exam',
      title: sess.title,
      paperId: sess.paperId,
      score: totalScore,
      maxScore: maxScore,
      correctCount: correctCount,
      totalCount: sess.questions.length,
      durationSec: Math.max(1, sess.elapsedSec || Math.floor((Date.now() - sess.startedAt) / 1000)),
      timestamp: Date.now(),
      questionIds: sess.questions.map(function (q) { return q.id; }),
      answers: Object.assign({}, sess.answers),
      results: results
    };

    STORAGE.addSession(record);
    if (sess.draftKey) {
      STORAGE.deleteDraft(sess.draftKey);
    }

    var examAcc = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
    if (STORAGE.recordGamifyExam) {
      STORAGE.recordGamifyExam(examAcc);
    }

    appState.activeReport = record;
    appState.session = null;
    appState.view = 'report';
    closeModal();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'auto' });
    showToast(autoTriggered ? '已自动交卷，成绩报告已生成！' : '交卷成功，查看成绩报告！', 'success');

    if (window.ZHS_DELIGHT) {
      if (examAcc >= 60) {
        window.ZHS_DELIGHT.launchConfetti(examAcc >= 85 ? 'grand' : 'normal');
        window.ZHS_DELIGHT.sfx.celebrate();
      }
      window.ZHS_DELIGHT.evaluateAchievements({ fromExam: true });
    }
  }

  // ==================== Navigation & Topbar ====================

  function navigateTo(view) {
    if (appState.view === 'exam' && appState.session && !appState.session.readOnlyReview) {
      saveCurrentDraft();
      stopTimer();
    } else if (appState.view === 'practice' && appState.session && !appState.session.readOnlyReview) {
      saveCurrentDraft();
    }
    appState.view = view;
    appState.justSwitchedView = true;
    closeModal();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function renderTopbar() {
    var summary = STORAGE.getSummary(BANK.questions);
    var isDark = STORAGE.getTheme() === 'dark';
    var inExam = appState.view === 'exam' && appState.session && !appState.session.readOnlyReview;
    var activeNav = appState.view;
    if (activeNav === 'practice' || activeNav === 'exam' || activeNav === 'report') activeNav = 'hub';

    var timerHtml = '';
    if (inExam && typeof appState.session.remainingSec === 'number') {
      var warnCls = appState.session.remainingSec <= 300 ? ' is-warn' : '';
      timerHtml = '<div id="zhs-exam-timer" class="zhs-timer-pill' + warnCls + '">' + ICONS.clock + ' ' + formatDuration(appState.session.remainingSec) + '</div>';
    }

    var wrongBadge = summary.wrongBookCount > 0
      ? ' <span class="zhs-badge-pill">' + summary.wrongBookCount + '</span>'
      : '';

    var prefs = STORAGE.getPrefs ? STORAGE.getPrefs() : { sound: true, particles: true, tilt: true };
    var ambientOn = Boolean(prefs.particles || prefs.tilt);

    DOM.topbar.innerHTML =
      '<div class="zhs-topbar-inner">' +
        '<div class="zhs-brand" data-action="nav" data-view="hub" role="button" tabindex="0">' +
          '<div class="zhs-brand-logo">C++</div>' +
          '<div>' +
            '<div class="zhs-brand-title">智慧树 · 南理工 C++ 期末刷题</div>' +
            '<div class="zhs-brand-sub">程序设计基础 (I) · 真题 / PPT / 考点速查</div>' +
          '</div>' +
        '</div>' +
        '<nav class="zhs-nav" aria-label="主导航">' +
          '<button class="zhs-nav-btn' + (activeNav === 'hub' ? ' is-active' : '') + '" data-action="nav" data-view="hub">试卷大厅</button>' +
          '<button class="zhs-nav-btn' + (activeNav === 'drill' ? ' is-active' : '') + '" data-action="nav" data-view="drill">专项突破</button>' +
          '<button class="zhs-nav-btn' + (activeNav === 'wrong' ? ' is-active' : '') + '" data-action="nav" data-view="wrong">错题本' + wrongBadge + '</button>' +
          '<button class="zhs-nav-btn' + (activeNav === 'cheatsheet' ? ' is-active' : '') + '" data-action="nav" data-view="cheatsheet">考点速查</button>' +
        '</nav>' +
        '<div class="zhs-topbar-actions">' +
          timerHtml +
          '<button class="zhs-btn zhs-btn-outline zhs-btn-sm zhs-ai-top-btn" data-action="toggle-ai-tutor" title="打开划词 AI 解答助教">' + ICONS.spark + '<span>AI 助教</span></button>' +
          '<button class="zhs-icon-btn' + (prefs.sound ? ' is-on' : '') + '" data-action="toggle-sound" aria-label="切换音效" title="' + (prefs.sound ? '静音合成音效' : '开启合成音效') + '">' +
            (prefs.sound ? ICONS.volumeOn : ICONS.volumeOff) +
          '</button>' +
          '<button class="zhs-icon-btn' + (ambientOn ? ' is-on' : '') + '" data-action="toggle-ambient" aria-label="切换氛围动效" title="' + (ambientOn ? '关闭粒子与 3D 微倾' : '开启粒子与 3D 微倾') + '">' +
            (ambientOn ? ICONS.stars : ICONS.starsOff) +
          '</button>' +
          '<button class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-action="toggle-theme" title="切换浅色/深色主题">' +
            (isDark ? (ICONS.sun + '<span>浅色</span>') : (ICONS.moon + '<span>深色</span>')) +
          '</button>' +
          '<button class="zhs-btn zhs-btn-outline zhs-btn-sm" data-action="open-backup" title="备份或偏好设置">备份</button>' +
        '</div>' +
      '</div>';
  }

  // ==================== View: Hub ====================

  function buildHeatmapData() {
    var gamify = STORAGE.getGamify ? STORAGE.getGamify() : { dailyActivity: {} };
    var daily = gamify.dailyActivity || {};
    var cells = [];
    var now = new Date();
    var todayKey = STORAGE.getLocalDateKey ? STORAGE.getLocalDateKey(now.getTime()) : '';
    var todayCount = Number(daily[todayKey]) || 0;
    var activeDays = 0;

    for (var i = 41; i >= 0; i -= 1) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      var key = STORAGE.getLocalDateKey ? STORAGE.getLocalDateKey(d.getTime()) : '';
      var count = Number(daily[key]) || 0;
      if (count > 0) activeDays += 1;
      var level = count >= 16 ? 4 : (count >= 9 ? 3 : (count >= 4 ? 2 : (count >= 1 ? 1 : 0)));
      cells.push({
        key: key,
        count: count,
        level: level,
        isToday: i === 0
      });
    }

    var streakDays = 0;
    for (var j = 0; j < 42; j += 1) {
      var dk = cells[41 - j];
      if (dk && dk.count > 0) {
        streakDays += 1;
      } else if (j === 0) {
        // 允许今天还没开始刷题时继续看昨天连续天数
        continue;
      } else {
        break;
      }
    }

    return {
      cells: cells,
      todayCount: todayCount,
      activeDays: activeDays,
      streakDays: streakDays
    };
  }

  function renderHub() {
    var summary = STORAGE.getSummary(BANK.questions);
    var papers = getSortedPapers();
    var sessions = STORAGE.getSessions().slice(0, 5);
    var gamify = STORAGE.getGamify ? STORAGE.getGamify() : { xp: 0, bestStreak: 0, unlockedAchievements: {} };
    var rank = window.ZHS_DELIGHT ? window.ZHS_DELIGHT.getRankInfo(gamify.xp) : { level: 1, title: 'Hello World 萌新', xp: 0, nextMin: 80, pct: 0, isMax: false };
    var achTotal = window.ZHS_DELIGHT ? window.ZHS_DELIGHT.ACHIEVEMENTS.length : 10;
    var achUnlocked = Object.keys(gamify.unlockedAchievements || {}).length;
    var heatmap = buildHeatmapData();

    var storageWarn = !STORAGE.isPersistent()
      ? '<div class="zhs-pitfall-box" style="margin-bottom:16px;">当前环境限制了 localStorage，进度仅暂存于本次会话。建议关闭前在右上角「备份」导出 JSON 保存。</div>'
      : '';

    var heatmapCellsHtml = heatmap.cells.map(function (c) {
      var tip = c.key + ' · 作答 ' + c.count + ' 题';
      return '<span class="zhs-hm-cell is-l' + c.level + (c.isToday ? ' is-today' : '') + '" title="' + esc(tip) + '" aria-label="' + esc(tip) + '"></span>';
    }).join('');

    var paperCardsHtml = papers.map(function (p) {
      var prog = STORAGE.getPaperProgress(p.id, BANK.questions);
      var practiceDraft = STORAGE.getDraft(getDraftKey('practice', p.id));
      var examDraft = STORAGE.getDraft(getDraftKey('exam', p.id));
      var isPpt = p.category === 'ppt_review';

      var resumeBtns = '';
      if (examDraft) {
        resumeBtns += '<button class="zhs-btn zhs-btn-outline zhs-btn-sm" data-action="resume-paper" data-paper="' + esc(p.id) + '" data-mode="exam">继续模考 (' + (examDraft.currentIndex + 1) + '/' + prog.total + ')</button>';
      } else if (practiceDraft) {
        resumeBtns += '<button class="zhs-btn zhs-btn-outline zhs-btn-sm" data-action="resume-paper" data-paper="' + esc(p.id) + '" data-mode="practice">继续练习 (' + (practiceDraft.currentIndex + 1) + '/' + prog.total + ')</button>';
      }

      var watermark = p.id === 'ppt-1' ? 'I' : (p.id === 'ppt-2' ? 'II' : String(p.year || ''));

      return (
        '<article class="zhs-paper-card' + (isPpt ? ' is-ppt' : '') + '">' +
          '<span class="zhs-paper-watermark" aria-hidden="true">' + esc(watermark) + '</span>' +
          '<div class="zhs-paper-head">' +
            '<span class="zhs-paper-badge' + (isPpt ? ' is-ppt' : '') + '">' + esc(p.badge || (isPpt ? 'PPT 复习' : '期末真题')) + '</span>' +
            '<h3>' + esc(p.title) + '</h3>' +
            '<div class="zhs-muted zhs-paper-sub">' + esc(p.subtitle || '') + '</div>' +
          '</div>' +
          '<div class="zhs-paper-meta">' +
            '<span>' + ICONS.file + ' ' + prog.total + ' 题</span>' +
            '<span>' + ICONS.award + ' 满分 ' + formatScore(p.totalScore) + ' 分</span>' +
            '<span>' + ICONS.clock + ' ' + (p.durationMinutes || 120) + ' 分钟</span>' +
          '</div>' +
          (p.note ? '<div class="zhs-paper-note">' + esc(p.note) + '</div>' : '') +
          '<div class="zhs-paper-progress">' +
            '<div class="zhs-progress-row">' +
              '<span class="zhs-muted">已刷 ' + prog.attempted + ' / ' + prog.total + ' 题 · 掌握 ' + prog.mastered + ' 题</span>' +
              '<strong>' + prog.pct + '%</strong>' +
            '</div>' +
            '<div class="zhs-progress-bar"><div class="zhs-progress-fill" style="width:' + prog.pct + '%"></div></div>' +
          '</div>' +
          '<div class="zhs-paper-actions">' +
            '<button class="zhs-btn zhs-btn-primary zhs-btn-sm" data-action="start-paper" data-paper="' + esc(p.id) + '" data-mode="practice">练题模式</button>' +
            '<button class="zhs-btn zhs-btn-outline zhs-btn-sm" data-action="start-paper" data-paper="' + esc(p.id) + '" data-mode="exam">模拟考模式</button>' +
            resumeBtns +
          '</div>' +
        '</article>'
      );
    }).join('');

    var historyHtml = '';
    if (sessions.length > 0) {
      historyHtml =
        '<h2 class="zhs-section-heading"><span class="zhs-sec-num">03</span>最近模拟考记录</h2>' +
        '<div class="zhs-list-grid">' +
          sessions.map(function (s) {
            var acc = s.maxScore > 0 ? Math.round((s.score / s.maxScore) * 100) : 0;
            return (
              '<div class="zhs-wrong-card" style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">' +
                '<div>' +
                  '<div style="font-weight:700;font-size:15px;">' + esc(s.title) + '</div>' +
                  '<div class="zhs-muted" style="margin-top:4px;font-size:13px;">' +
                    '得分 <strong>' + formatScore(s.score) + ' / ' + formatScore(s.maxScore) + '</strong> · ' +
                    '得分率 ' + acc + '% · ' +
                    '全对 ' + s.correctCount + '/' + s.totalCount + ' 题 · ' +
                    '用时 ' + formatDuration(s.durationSec) + ' · ' +
                    formatRelativeTime(s.timestamp) +
                  '</div>' +
                '</div>' +
                '<button class="zhs-btn zhs-btn-outline zhs-btn-sm" data-action="open-history-report" data-session-id="' + esc(s.id) + '">查看报告</button>' +
              '</div>'
            );
          }).join('') +
        '</div>';
    }

    var shouldAnimateHub = appState.justSwitchedView;

    DOM.main.innerHTML =
      '<div class="zhs-container' + (shouldAnimateHub ? ' zhs-view-enter' : '') + '">' +
        storageWarn +
        '<section class="zhs-masthead">' +
          '<div class="zhs-masthead-main">' +
            '<div class="zhs-masthead-kicker"><span class="zhs-seal">南京理工大学 · 程序设计基础 (I)</span><span>大纲 06131501</span></div>' +
            '<h1 class="zhs-masthead-title">C++ 期末复习<span class="zhs-masthead-accent">刷题工作台</span></h1>' +
            '<p class="zhs-masthead-desc">收录 2023–2025 南京理工大学期末真题与陆建峰老师复习 PPT 共 <strong>' + summary.totalQuestions + '</strong> 题。支持活页翻题、逐行代码追踪、智能判题归一化、限时全真模考与划词 AI 助教。</p>' +
            '<div class="zhs-hero-actions">' +
              '<button class="zhs-btn zhs-btn-primary" data-action="start-paper" data-paper="exam-2025" data-mode="practice">开启 2025 最新真题 ' + ICONS.arrowRight + '</button>' +
              '<button class="zhs-btn zhs-btn-outline" data-action="quick-random">' + ICONS.shuffle + ' 随机 15 题速刷</button>' +
              '<button class="zhs-btn zhs-btn-ghost" data-action="nav" data-view="cheatsheet">' + ICONS.book + ' 考前考点速查</button>' +
            '</div>' +
          '</div>' +
          '<aside class="zhs-ledger" aria-label="复习进度总览">' +
            '<div class="zhs-ledger-item">' +
              '<div class="zhs-stat-value"><span class="zhs-count" data-count-to="' + summary.attemptedCount + '">' + summary.attemptedCount + '</span><span class="zhs-ledger-denom">/ ' + summary.totalQuestions + '</span></div>' +
              '<div class="zhs-stat-label">累计作答题数</div>' +
            '</div>' +
            '<div class="zhs-ledger-item">' +
              '<div class="zhs-stat-value"><span class="zhs-count" data-count-to="' + summary.accuracy + '">' + summary.accuracy + '</span><span class="zhs-ledger-unit">%</span></div>' +
              '<div class="zhs-stat-label">综合正确率（' + summary.totalAttempts + ' 次）</div>' +
            '</div>' +
            '<div class="zhs-ledger-item">' +
              '<div class="zhs-stat-value is-danger"><span class="zhs-count" data-count-to="' + summary.wrongBookCount + '">' + summary.wrongBookCount + '</span></div>' +
              '<div class="zhs-stat-label">待清错题</div>' +
            '</div>' +
            '<div class="zhs-ledger-item">' +
              '<div class="zhs-stat-value is-success"><span class="zhs-count" data-count-to="' + summary.masteredCount + '">' + summary.masteredCount + '</span></div>' +
              '<div class="zhs-stat-label">已掌握题数</div>' +
            '</div>' +
          '</aside>' +
        '</section>' +
        '<section class="zhs-rhythm-card" aria-label="备考段位与刷题热力图">' +
          '<div class="zhs-rhythm-rank">' +
            '<div class="zhs-rhythm-top">' +
              '<span class="zhs-rank-pill">' + ICONS.trophy + ' Lv.' + rank.level + ' · ' + esc(rank.title) + '</span>' +
              '<span class="zhs-rhythm-meta">' + (gamify.bestStreak > 0 ? (ICONS.flame + ' 最高连击 ×' + gamify.bestStreak) : '开始连答积累连击') + '</span>' +
            '</div>' +
            '<div class="zhs-xp-row">' +
              '<span class="zhs-muted">当前经验 <strong>' + rank.xp + ' XP</strong>' + (rank.isMax ? '（已达最高段位）' : (' · 距下一段位还差 ' + Math.max(0, rank.nextMin - rank.xp) + ' XP')) + '</span>' +
              '<span class="zhs-muted">' + rank.pct + '%</span>' +
            '</div>' +
            '<div class="zhs-xp-bar"><div class="zhs-xp-fill" style="width:' + rank.pct + '%"></div></div>' +
            '<div class="zhs-rhythm-actions">' +
              '<button class="zhs-btn zhs-btn-outline zhs-btn-sm" data-action="open-achievements">' + ICONS.trophy + ' 成就图鉴 (' + achUnlocked + '/' + achTotal + ')</button>' +
              '<button class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-action="open-profile-poster">' + ICONS.image + ' 战绩卡片</button>' +
            '</div>' +
          '</div>' +
          '<div class="zhs-rhythm-heat">' +
            '<div class="zhs-heat-head">' +
              '<span class="zhs-heat-title">近 42 天刷题热力图</span>' +
              '<span class="zhs-muted">今日 <strong>' + heatmap.todayCount + '</strong> 题 · 连续打卡 <strong>' + heatmap.streakDays + '</strong> 天</span>' +
            '</div>' +
            '<div class="zhs-heatmap-grid">' + heatmapCellsHtml + '</div>' +
            '<div class="zhs-heat-legend"><span>少</span><span class="zhs-hm-cell is-l0"></span><span class="zhs-hm-cell is-l1"></span><span class="zhs-hm-cell is-l2"></span><span class="zhs-hm-cell is-l3"></span><span class="zhs-hm-cell is-l4"></span><span>多</span></div>' +
          '</div>' +
        '</section>' +
        '<section class="zhs-index-strip" aria-label="快捷入口">' +
          '<div class="zhs-index-item" data-action="quick-wrong" role="button" tabindex="0">' +
            '<div class="zhs-index-top"><span class="zhs-index-num">01</span>' + ICONS.alert + '</div>' +
            '<div class="zhs-index-title">错题重练</div>' +
            '<div class="zhs-muted zhs-index-desc">待清 ' + summary.wrongBookCount + ' 题，集中攻克薄弱点</div>' +
            '<span class="zhs-index-arrow">' + ICONS.arrowRight + '</span>' +
          '</div>' +
          '<div class="zhs-index-item" data-action="quick-random" role="button" tabindex="0">' +
            '<div class="zhs-index-top"><span class="zhs-index-num">02</span>' + ICONS.shuffle + '</div>' +
            '<div class="zhs-index-title">随机 15 题速刷</div>' +
            '<div class="zhs-muted zhs-index-desc">跨卷抽取客观与读程题快速热身</div>' +
            '<span class="zhs-index-arrow">' + ICONS.arrowRight + '</span>' +
          '</div>' +
          '<div class="zhs-index-item" data-action="nav" data-view="drill" role="button" tabindex="0">' +
            '<div class="zhs-index-top"><span class="zhs-index-num">03</span>' + ICONS.target + '</div>' +
            '<div class="zhs-index-title">专项突破</div>' +
            '<div class="zhs-muted zhs-index-desc">按 8 大考点、题型、难度精准组卷</div>' +
            '<span class="zhs-index-arrow">' + ICONS.arrowRight + '</span>' +
          '</div>' +
          '<div class="zhs-index-item" data-action="nav" data-view="cheatsheet" role="button" tabindex="0">' +
            '<div class="zhs-index-top"><span class="zhs-index-num">04</span>' + ICONS.book + '</div>' +
            '<div class="zhs-index-title">考点速查手册</div>' +
            '<div class="zhs-muted zhs-index-desc">高频语法、指针公式与考前陷阱</div>' +
            '<span class="zhs-index-arrow">' + ICONS.arrowRight + '</span>' +
          '</div>' +
        '</section>' +
        '<h2 class="zhs-section-heading"><span class="zhs-sec-num">01</span>全部试卷与复习资料</h2>' +
        '<section class="zhs-paper-grid">' +
          paperCardsHtml +
        '</section>' +
        historyHtml +
      '</div>';

    if (shouldAnimateHub) {
      animateCounters();
    }
  }

  // ==================== View: Practice / Exam Workspace ====================

  function buildSheetGroups(session) {
    var paper = session.paperId ? getPaperById(session.paperId) : null;
    if (paper && Array.isArray(paper.sections) && paper.sections.length > 0) {
      var groups = [];
      var used = {};
      paper.sections.forEach(function (sec) {
        var items = [];
        session.questions.forEach(function (q, idx) {
          if (q.sectionKey === sec.key) {
            items.push({ q: q, idx: idx });
            used[q.id] = true;
          }
        });
        if (items.length > 0) {
          groups.push({ title: sec.title, items: items });
        }
      });
      var leftovers = [];
      session.questions.forEach(function (q, idx) {
        if (!used[q.id]) leftovers.push({ q: q, idx: idx });
      });
      if (leftovers.length > 0) {
        groups.push({ title: '其他题目', items: leftovers });
      }
      return groups;
    }

    // 按题型分组（专项/错题/随机）
    var byType = {};
    var order = ['single', 'fill', 'reading', 'complete', 'coding'];
    session.questions.forEach(function (q, idx) {
      if (!byType[q.type]) byType[q.type] = [];
      byType[q.type].push({ q: q, idx: idx });
    });
    var result = [];
    order.forEach(function (t) {
      if (byType[t] && byType[t].length > 0) {
        result.push({ title: TYPE_LABELS[t] || t, items: byType[t] });
      }
    });
    return result;
  }

  function renderQuestionWidget(q, sess, showFeedback) {
    var userVal = sess.answers[q.id];
    var res = sess.results[q.id] || null;
    var readOnly = sess.readOnlyReview;

    if (q.type === 'single') {
      var chosen = typeof userVal === 'string' ? userVal : '';
      var justGraded = appState.justGradedId === q.id;
      return (
        '<div class="zhs-options-list">' +
          (q.options || []).map(function (opt) {
            var cls = 'zhs-option-item';
            if (showFeedback && res) {
              if (opt.key === q.answer) {
                cls += ' is-correct';
                if (justGraded && chosen === q.answer) cls += ' is-just-graded';
              } else if (opt.key === chosen && opt.key !== q.answer) {
                cls += ' is-wrong';
                if (justGraded) cls += ' is-just-graded';
              }
            } else if (opt.key === chosen) {
              cls += ' is-selected';
            }
            var contentHtml = opt.isCode
              ? '<code class="zhs-option-code">' + esc(opt.text) + '</code>'
              : '<span class="zhs-option-text">' + formatInlineText(opt.text) + '</span>';
            var sparksHtml = (justGraded && opt.key === q.answer && chosen === q.answer)
              ? '<span class="zhs-sparks" aria-hidden="true">' +
                  '<i class="zhs-spark"></i><i class="zhs-spark"></i><i class="zhs-spark"></i>' +
                  '<i class="zhs-spark"></i><i class="zhs-spark"></i><i class="zhs-spark"></i>' +
                '</span>'
              : '';
            return (
              '<div class="' + cls + '" data-action="select-option" data-key="' + esc(opt.key) + '" role="button" tabindex="0">' +
                '<div class="zhs-option-circle">' + esc(opt.key) + sparksHtml + '</div>' +
                contentHtml +
              '</div>'
            );
          }).join('') +
        '</div>'
      );
    }

    if (q.type === 'fill' || q.type === 'reading' || q.type === 'complete') {
      var blanks = Array.isArray(q.blanks) ? q.blanks : [];
      var arr = Array.isArray(userVal) ? userVal : [];
      return (
        '<div class="zhs-blanks-grid">' +
          blanks.map(function (b, idx) {
            var bRes = showFeedback && res && res.blankResults ? res.blankResults[idx] : null;
            var inputCls = 'zhs-blank-input';
            var statusHtml = '';
            if (bRes) {
              if (bRes.isCorrect) {
                inputCls += ' is-correct';
                statusHtml = '<div class="zhs-blank-status" style="color:var(--zhs-success,#10B981);">✓ 回答正确</div>';
              } else {
                inputCls += ' is-wrong';
                var altText = bRes.accepted && bRes.accepted.length > 1
                  ? '（亦接受：' + esc(bRes.accepted.slice(1, 3).join(' / ')) + '）'
                  : '';
                statusHtml = '<div class="zhs-blank-status" style="color:var(--zhs-danger,#EF4444);">✗ 参考答案：<code>' + esc(bRes.expected) + '</code> ' + altText + '</div>';
              }
            }
            var modeHint = b.mode === 'number' ? '数值' : (b.mode === 'exact_trim' ? '精确输出' : 'C++表达式');
            return (
              '<div class="zhs-blank-row">' +
                '<label class="zhs-blank-label" for="zhs-blank-input-' + (idx + 1) + '">' +
                  esc(b.label || ('填空 ' + (idx + 1))) +
                  ' <span class="zhs-muted" style="font-weight:400;font-size:12px;">[' + modeHint + ']</span>' +
                '</label>' +
                '<input id="zhs-blank-input-' + (idx + 1) + '" type="text" class="' + inputCls + '" ' +
                  'data-blank-idx="' + idx + '" value="' + esc(arr[idx] || '') + '" ' +
                  'placeholder="请输入第 ' + (idx + 1) + ' 空答案…" autocomplete="off" spellcheck="false"' +
                  (readOnly ? ' disabled' : '') + '>' +
                statusHtml +
              '</div>'
            );
          }).join('') +
        '</div>'
      );
    }

    if (q.type === 'coding') {
      var st = STORAGE.getQuestionStat(q.id);
      var codeText = typeof userVal === 'string' ? userVal : (q.starterCode || '');
      var rubric = Array.isArray(q.rubric) ? q.rubric : [];
      var checked = (st && Array.isArray(st.codingChecked)) ? st.codingChecked : [];
      var selfStatus = (sess.codingSelf && sess.codingSelf[q.id]) || (st ? st.lastStatus : '');
      var refs = Array.isArray(q.referenceAnswers) ? q.referenceAnswers : [];
      var refOpen = sess.mode !== 'exam'
        ? Boolean(appState.refOpenMap[q.id])
        : (showFeedback || Boolean(appState.refOpenMap[q.id]));
      var activeRefIdx = appState.refTabMap[q.id] || 0;
      if (activeRefIdx >= refs.length) activeRefIdx = 0;

      var ioHtml = '';
      if (q.inputFormat || q.outputFormat) {
        ioHtml =
          '<div class="zhs-sample-grid">' +
            (q.inputFormat ? '<div class="zhs-sample-box"><div class="zhs-sample-title">输入格式</div><div class="zhs-muted">' + formatInlineText(q.inputFormat) + '</div></div>' : '') +
            (q.outputFormat ? '<div class="zhs-sample-box"><div class="zhs-sample-title">输出格式</div><div class="zhs-muted">' + formatInlineText(q.outputFormat) + '</div></div>' : '') +
          '</div>';
      }

      var samplesHtml = '';
      if (Array.isArray(q.samples) && q.samples.length > 0) {
        samplesHtml = q.samples.map(function (sp, sIdx) {
          return (
            '<div class="zhs-sample-grid" style="margin-top:8px;">' +
              '<div class="zhs-sample-box">' +
                '<div class="zhs-sample-title" style="display:flex;justify-content:space-between;align-items:center;">' +
                  '<span>样例 ' + (sIdx + 1) + ' 输入</span>' +
                  '<button class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-action="copy-text" data-text="' + esc(sp.input || '') + '">复制</button>' +
                '</div>' +
                '<pre class="zhs-sample-pre">' + esc(sp.input || '') + '</pre>' +
              '</div>' +
              '<div class="zhs-sample-box">' +
                '<div class="zhs-sample-title">样例 ' + (sIdx + 1) + ' 输出</div>' +
                '<pre class="zhs-sample-pre">' + esc(sp.output || '') + '</pre>' +
                (sp.hint ? '<div class="zhs-muted" style="font-size:12px;margin-top:6px;">💡 ' + esc(sp.hint) + '</div>' : '') +
              '</div>' +
            '</div>'
          );
        }).join('');
      }

      var refHtml = '';
      if (refs.length > 0) {
        var tabBtns = refs.length > 1
          ? '<div class="zhs-chip-row" style="margin-bottom:10px;">' +
              refs.map(function (r, rIdx) {
                return '<button class="zhs-chip' + (rIdx === activeRefIdx ? ' is-active' : '') + '" data-action="switch-ref-tab" data-idx="' + rIdx + '">' + esc(r.title || ('参考解法 ' + (rIdx + 1))) + '</button>';
              }).join('') +
            '</div>'
          : (refs[0].title ? '<div style="font-weight:600;margin-bottom:8px;">' + esc(refs[0].title) + '</div>' : '');

        var warnText = sess.mode === 'exam' && !showFeedback ? '（模考中建议独立完成后再展开）' : '';
        refHtml =
          '<div class="zhs-ref-answer">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
              '<button class="zhs-btn zhs-btn-outline zhs-btn-sm" data-action="toggle-ref-answer">' +
                (refOpen ? '收起参考代码' : '👁 查看参考代码') + warnText +
              '</button>' +
              (refOpen && refs[activeRefIdx] ? '<button class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-action="copy-text" data-text="' + esc(refs[activeRefIdx].code || '') + '">复制参考代码</button>' : '') +
            '</div>' +
            (refOpen && refs[activeRefIdx] ? '<div style="margin-top:12px;">' + tabBtns + HL.highlightCpp(refs[activeRefIdx].code || '') + '</div>' : '') +
          '</div>';
      }

      var rubricHtml = '';
      if (rubric.length > 0) {
        rubricHtml =
          '<div class="zhs-rubric-list">' +
            '<div style="font-weight:700;font-size:14px;margin-bottom:6px;">自评得分点（勾选检查）</div>' +
            rubric.map(function (item, rIdx) {
              return (
                '<label class="zhs-rubric-item">' +
                  '<input type="checkbox" data-action="toggle-rubric" data-idx="' + rIdx + '"' + (checked[rIdx] ? ' checked' : '') + '> ' +
                  '<span>' + formatInlineText(item) + '</span>' +
                '</label>'
              );
            }).join('') +
          '</div>';
      }

      var selfBtnGroup =
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px;">' +
          '<button class="zhs-btn zhs-btn-sm ' + (selfStatus === 'mastered' ? 'zhs-btn-primary' : 'zhs-btn-outline') + '" data-action="mark-coding" data-status="mastered">✓ 标记已掌握（满分）</button>' +
          '<button class="zhs-btn zhs-btn-sm ' + (selfStatus === 'partial' ? 'zhs-btn-primary' : 'zhs-btn-outline') + '" data-action="mark-coding" data-status="partial">◐ 部分掌握（50%）</button>' +
          '<button class="zhs-btn zhs-btn-sm ' + (selfStatus === 'review' ? 'zhs-btn-danger' : 'zhs-btn-outline') + '" data-action="mark-coding" data-status="review">↻ 标记需复习</button>' +
        '</div>';

      return (
        '<div class="zhs-coding-workspace">' +
          ioHtml +
          samplesHtml +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;margin-bottom:6px;">' +
            '<span style="font-weight:600;font-size:13px;">代码草稿编辑器（支持 Tab 缩进 4 空格，自动保存）</span>' +
            (!readOnly ? '<button class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-action="reset-starter">重置为模板代码</button>' : '') +
          '</div>' +
          '<textarea id="zhs-code-editor" class="zhs-code-editor" spellcheck="false" placeholder="在此编写你的 C++ 代码…"' + (readOnly ? ' disabled' : '') + '>' + esc(codeText) + '</textarea>' +
          rubricHtml +
          selfBtnGroup +
          refHtml +
        '</div>'
      );
    }

    return '';
  }

  function renderFeedbackHtml(q, res, st, justGraded) {
    var boxCls = 'is-info';
    var titleText = '解析与参考答案';
    if (res) {
      if (res.status === 'correct' || res.status === 'mastered') {
        boxCls = 'is-correct';
        titleText = '✓ 回答正确 · 得分 ' + formatScore(res.earnedScore) + ' / ' + formatScore(res.maxScore);
      } else if (res.status === 'partial') {
        boxCls = 'is-info';
        titleText = '◐ 部分正确（' + res.correctBlanks + '/' + res.totalBlanks + ' 空）· 得分 ' + formatScore(res.earnedScore) + ' / ' + formatScore(res.maxScore);
      } else {
        boxCls = 'is-wrong';
        titleText = '✗ 回答有误 · 得分 ' + formatScore(res.earnedScore) + ' / ' + formatScore(res.maxScore) +
          (q.type === 'single' ? ' · 正确答案：' + esc(q.answer) : '');
      }
    }

    var gradAnimCls = justGraded ? ' is-just-graded' : '';
    var pitfallHtml = q.pitfall
      ? '<div class="zhs-pitfall-box' + gradAnimCls + '"><strong>⚠ 易错陷阱：</strong>' + formatInlineText(q.pitfall) + '</div>'
      : '';

    var noteText = st && st.note ? st.note : '';

    return (
      '<div class="zhs-explanation-box ' + boxCls + gradAnimCls + '">' +
        '<div class="zhs-explanation-title">' + titleText + '</div>' +
        '<div>' + formatInlineText(q.explanation || '暂无详细解析。') + '</div>' +
      '</div>' +
      pitfallHtml +
      '<div style="margin-top:14px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
          '<label for="zhs-note-input" style="font-size:13px;font-weight:600;">📝 学习笔记（自动保存）</label>' +
          '<span id="zhs-note-saved-tip" class="zhs-muted" style="font-size:12px;"></span>' +
        '</div>' +
        '<textarea id="zhs-note-input" class="zhs-note-area" placeholder="记下这道题的卡点、口诀或易混淆点…">' + esc(noteText) + '</textarea>' +
      '</div>'
    );
  }

  function renderWorkspace() {
    var sess = appState.session;
    if (!sess || !sess.questions || sess.questions.length === 0) {
      navigateTo('hub');
      return;
    }

    var idx = Math.min(sess.questions.length - 1, Math.max(0, sess.currentIndex));
    sess.currentIndex = idx;
    var q = sess.questions[idx];
    var st = STORAGE.getQuestionStat(q.id);
    var isBookmarked = Boolean(st && st.bookmarked);
    var isFlagged = Boolean(sess.flags[q.id]);
    var isExam = sess.mode === 'exam' && !sess.readOnlyReview;
    var isSubmitted = Boolean(sess.submitted[q.id]);
    var showFeedback = sess.readOnlyReview || (!isExam && (isSubmitted || q.type === 'coding'));
    var res = sess.results[q.id] || null;

    // 统计答题卡完成数
    var answeredCount = 0;
    sess.questions.forEach(function (item) {
      if (isQuestionAnswered(item, sess.answers[item.id])) answeredCount += 1;
    });

    var tagsHtml = (Array.isArray(q.tags) ? q.tags : []).map(function (t) {
      return '<span class="zhs-q-tag">' + esc(t) + '</span>';
    }).join('');

    var codeHtml = q.code ? HL.highlightCpp(q.code) : '';

    var sheetGroups = buildSheetGroups(sess);
    var sheetHtml = sheetGroups.map(function (g) {
      return (
        '<div class="zhs-sheet-section">' +
          '<div class="zhs-sheet-section-title">' + esc(g.title) + '</div>' +
          '<div class="zhs-sheet-grid">' +
            g.items.map(function (item) {
              var cls = 'zhs-sheet-num';
              var qItem = item.q;
              var qRes = sess.results[qItem.id];
              if (item.idx === idx) cls += ' is-current';
              if ((sess.readOnlyReview || (!isExam && sess.submitted[qItem.id])) && qRes) {
                if (qRes.isCorrect || qRes.status === 'mastered') cls += ' is-correct';
                else if (qRes.status === 'wrong' || qRes.status === 'review' || qRes.status === 'partial') cls += ' is-wrong';
              } else if (isQuestionAnswered(qItem, sess.answers[qItem.id])) {
                cls += ' is-answered';
              }
              if (sess.flags[qItem.id]) cls += ' is-flagged';
              return '<button class="' + cls + '" data-action="jump-q" data-idx="' + item.idx + '" title="第 ' + (item.idx + 1) + ' 题">' + (item.idx + 1) + '</button>';
            }).join('') +
          '</div>' +
        '</div>'
      );
    }).join('');

    var modeLabel = sess.readOnlyReview ? '解析复盘' : (isExam ? '全真模拟考' : '练题模式');
    var exitLabel = sess.returnReport ? '返回成绩报告' : (isExam ? '暂存退出' : '保存并返回');

    var centerBtnHtml = '';
    if (!sess.readOnlyReview && !isExam) {
      if (q.type === 'fill' || q.type === 'reading' || q.type === 'complete' || q.type === 'single') {
        if (!isSubmitted) {
          centerBtnHtml = '<button class="zhs-btn zhs-btn-primary" data-action="submit-current">提交本题</button>';
        } else {
          centerBtnHtml = '<button class="zhs-btn zhs-btn-outline" data-action="retry-current">重做本题</button>';
        }
      }
    } else if (isExam) {
      centerBtnHtml = '<button class="zhs-btn zhs-btn-primary" data-action="open-submit-modal">交卷并评分</button>';
    }

    var sidebarActionHtml = isExam
      ? '<button class="zhs-btn zhs-btn-primary" style="width:100%;margin-top:14px;" data-action="open-submit-modal">交卷并查看成绩</button>'
      : (sess.returnReport
          ? '<button class="zhs-btn zhs-btn-outline" style="width:100%;margin-top:14px;" data-action="back-to-report">返回成绩报告</button>'
          : '<button class="zhs-btn zhs-btn-outline" style="width:100%;margin-top:14px;" data-action="exit-session">结束并返回大厅</button>');

    var turnCls = appState.pageTurnDir === 'next'
      ? ' is-turn-next'
      : (appState.pageTurnDir === 'prev' ? ' is-turn-prev' : (appState.pageTurnDir === 'jump' ? ' is-turn-jump' : ''));
    var justGraded = appState.justGradedId === q.id;
    var scoreBurstHtml = (justGraded && res && res.earnedScore > 0 && (res.isCorrect || res.status === 'partial'))
      ? '<span class="zhs-score-burst">+' + formatScore(res.earnedScore) + ' 分</span>'
      : '';
    var progressPct = sess.questions.length > 0 ? Math.round((answeredCount / sess.questions.length) * 100) : 0;
    var bmPopCls = appState.justPoppedAction === 'bookmark' ? ' is-pop' : '';
    var flagPopCls = appState.justPoppedAction === 'flag' ? ' is-pop' : '';

    var qNumDisplay = (idx + 1 < 10 ? '0' : '') + (idx + 1);
    var curGamify = STORAGE.getGamify ? STORAGE.getGamify() : { currentStreak: 0 };
    var comboHtml = (!isExam && curGamify.currentStreak >= 2)
      ? '<span class="zhs-combo-pill' + (curGamify.currentStreak >= 5 ? ' is-hot' : '') + '">' + ICONS.flame + ' Combo ×' + curGamify.currentStreak + '</span>'
      : '';
    DOM.main.innerHTML =
      '<div class="zhs-container' + (appState.justSwitchedView ? ' zhs-view-enter' : '') + '">' +
        '<div class="zhs-exam-toolbar">' +
          '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">' +
            '<span class="zhs-paper-badge">' + esc(modeLabel) + '</span>' +
            '<strong class="zhs-toolbar-title">' + esc(sess.title) + '</strong>' +
            '<span class="zhs-muted">第 ' + (idx + 1) + ' / ' + sess.questions.length + ' 题 · 已答 ' + answeredCount + ' 题</span>' +
            comboHtml +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<button class="zhs-btn zhs-btn-outline zhs-btn-sm zhs-mobile-sheet-btn" data-action="toggle-mobile-sheet">答题卡 (' + answeredCount + '/' + sess.questions.length + ')</button>' +
            '<button class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-action="exit-session">' + ICONS.arrowLeft + ' ' + exitLabel + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="zhs-exam-layout">' +
          '<div class="zhs-exam-main">' +
            '<div class="zhs-question-card' + turnCls + '">' +
              '<div class="zhs-session-progress" title="当前作答进度 ' + progressPct + '%"><div class="zhs-session-progress-fill" style="width:' + progressPct + '%"></div></div>' +
              '<div class="zhs-q-header">' +
                '<div class="zhs-q-header-left">' +
                  '<span class="zhs-q-num-serif">' + qNumDisplay + '</span>' +
                  '<span class="zhs-q-type">' + esc(TYPE_LABELS[q.type] || q.type) + '</span>' +
                  '<span class="zhs-q-score">' + formatScore(q.score) + ' 分</span>' +
                  '<span class="zhs-diff-chip ' + diffClass(q.difficulty) + '">' + esc(q.difficulty || '中等') + '</span>' +
                  (q.sourceCodeId ? '<span class="zhs-q-source">题源 ' + esc(q.sourceCodeId) + '</span>' : '') +
                  scoreBurstHtml +
                '</div>' +
                '<div class="zhs-q-header-right">' +
                  '<button class="zhs-btn zhs-btn-outline zhs-btn-sm" data-action="ask-ai-current" title="就本题向 AI 助教提问">' + ICONS.spark + '<span>问助教</span></button>' +
                  '<button class="zhs-btn zhs-btn-ghost zhs-btn-sm' + bmPopCls + '" data-action="toggle-bookmark" style="color:' + (isBookmarked ? 'var(--zhs-warn)' : 'inherit') + ';">' +
                    (isBookmarked ? (ICONS.starFill + '<span>已收藏</span>') : (ICONS.star + '<span>收藏</span>')) +
                  '</button>' +
                  '<button class="zhs-btn zhs-btn-ghost zhs-btn-sm' + flagPopCls + '" data-action="toggle-flag" style="color:' + (isFlagged ? 'var(--zhs-njust)' : 'inherit') + ';">' +
                    (isFlagged ? (ICONS.flagFill + '<span>已存疑</span>') : (ICONS.flag + '<span>存疑</span>')) +
                  '</button>' +
                '</div>' +
              '</div>' +
              '<div class="zhs-q-body">' +
                '<div class="zhs-q-tags" style="margin-bottom:12px;">' +
                  '<span class="zhs-q-tag" style="font-weight:600;">' + esc(q.topic || '') + '</span>' +
                  tagsHtml +
                '</div>' +
                '<div class="zhs-q-prompt">' + formatInlineText(q.prompt) + '</div>' +
                codeHtml +
                renderQuestionWidget(q, sess, showFeedback) +
                (showFeedback ? renderFeedbackHtml(q, res, st, justGraded) : '') +
              '</div>' +
              '<div class="zhs-q-footer">' +
                '<div class="zhs-q-nav-group">' +
                  '<button class="zhs-btn zhs-btn-outline" data-action="prev-q"' + (idx === 0 ? ' disabled' : '') + '>← 上一题</button>' +
                  '<button class="zhs-btn zhs-btn-outline" data-action="next-q"' + (idx === sess.questions.length - 1 ? ' disabled' : '') + '>下一题 →</button>' +
                '</div>' +
                '<div class="zhs-q-action-group">' +
                  centerBtnHtml +
                '</div>' +
              '</div>' +
              '<div class="zhs-shortcuts-hint">快捷键：← / → 切换上下题 · 单选题按 A-D 或 1-4 选择 · Enter 提交本题</div>' +
            '</div>' +
          '</div>' +
          '<div class="zhs-sheet-backdrop" data-action="close-mobile-sheet" aria-hidden="true"></div>' +
          '<aside class="zhs-sheet-sidebar">' +
            '<div class="zhs-sheet-card">' +
              '<div class="zhs-sheet-head">' +
                '<span>答题卡</span>' +
                '<div style="display:flex;align-items:center;gap:8px;">' +
                  '<span class="zhs-muted">' + answeredCount + ' / ' + sess.questions.length + '</span>' +
                  '<button class="zhs-btn zhs-btn-ghost zhs-btn-sm zhs-sheet-close-btn" data-action="close-mobile-sheet" aria-label="收起答题卡">✕</button>' +
                '</div>' +
              '</div>' +
              sheetHtml +
              '<div class="zhs-sheet-legend">' +
                '<span class="zhs-legend-item"><span class="zhs-legend-dot is-current"></span>当前</span>' +
                '<span class="zhs-legend-item"><span class="zhs-legend-dot is-answered"></span>已答</span>' +
                '<span class="zhs-legend-item"><span class="zhs-legend-dot is-correct"></span>正确</span>' +
                '<span class="zhs-legend-item"><span class="zhs-legend-dot is-wrong"></span>错题</span>' +
                '<span class="zhs-legend-item"><span class="zhs-legend-dot is-flagged"></span>存疑</span>' +
              '</div>' +
              sidebarActionHtml +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</div>';

    // 绑定输入事件（实时同步草稿状态）
    bindWorkspaceInputs(q, sess);
    appState.pageTurnDir = '';
    appState.justGradedId = null;
    appState.justPoppedAction = '';
  }

  function bindWorkspaceInputs(q, sess) {
    // 填空输入框
    var blankInputs = DOM.main.querySelectorAll('.zhs-blank-input');
    blankInputs.forEach(function (inp) {
      inp.addEventListener('input', function () {
        var bIdx = Number(inp.getAttribute('data-blank-idx'));
        if (!Array.isArray(sess.answers[q.id])) {
          sess.answers[q.id] = new Array((q.blanks || []).length).fill('');
        }
        sess.answers[q.id][bIdx] = inp.value;
        scheduleDraftSave();
      });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && sess.mode === 'practice' && !sess.readOnlyReview) {
          e.preventDefault();
          submitCurrentQuestion();
        }
      });
    });

    // 代码编辑器：Tab 键插入 4 个空格
    var editor = document.getElementById('zhs-code-editor');
    if (editor) {
      editor.addEventListener('input', function () {
        sess.answers[q.id] = editor.value;
        scheduleDraftSave();
      });
      editor.addEventListener('keydown', function (e) {
        if (e.key === 'Tab') {
          e.preventDefault();
          var start = editor.selectionStart;
          var end = editor.selectionEnd;
          var val = editor.value;
          editor.value = val.slice(0, start) + '    ' + val.slice(end);
          editor.selectionStart = editor.selectionEnd = start + 4;
          sess.answers[q.id] = editor.value;
          scheduleDraftSave();
        }
      });
    }

    // 笔记文本框自动保存
    var noteInput = document.getElementById('zhs-note-input');
    if (noteInput) {
      noteInput.addEventListener('input', function () {
        var tip = document.getElementById('zhs-note-saved-tip');
        if (tip) tip.textContent = '保存中…';
        clearTimeout(appState.noteSaveTimer);
        appState.noteSaveTimer = setTimeout(function () {
          STORAGE.saveNote(q.id, noteInput.value);
          var tipNow = document.getElementById('zhs-note-saved-tip');
          if (tipNow) tipNow.textContent = '已自动保存';
        }, 350);
      });
    }
  }

  function submitCurrentQuestion() {
    var sess = appState.session;
    if (!sess || sess.readOnlyReview) return;
    var q = sess.questions[sess.currentIndex];
    if (!q || q.type === 'coding') return;

    var val = sess.answers[q.id];
    var res = GRADER.gradeQuestion(q, val);
    if (!res.answered) {
      showToast('请先作答再提交本题', 'info');
      return;
    }

    sess.results[q.id] = res;
    sess.submitted[q.id] = true;
    appState.justGradedId = q.id;
    STORAGE.recordAttempt(q.id, res.isCorrect, val, res.status === 'partial' ? 'partial' : undefined);
    var gRes = STORAGE.recordGamifyAnswer
      ? STORAGE.recordGamifyAnswer({ isCorrect: Boolean(res.isCorrect), partial: res.status === 'partial' })
      : { currentStreak: 0 };
    saveCurrentDraft();
    renderAll();

    if (window.ZHS_DELIGHT) {
      if (res.isCorrect) {
        window.ZHS_DELIGHT.sfx.correct(gRes.currentStreak);
        var host = DOM.main.querySelector('.zhs-score-burst') || DOM.main.querySelector('.zhs-q-num-serif');
        if (host) spawnMicroSparks(host);
      } else if (res.status === 'partial') {
        window.ZHS_DELIGHT.sfx.correct(1);
      } else {
        window.ZHS_DELIGHT.sfx.wrong();
      }
      window.ZHS_DELIGHT.evaluateAchievements({ fromAnswer: true });
    }
  }

  function spawnMicroSparks(anchorEl) {
    if (!anchorEl || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    var rect = anchorEl.getBoundingClientRect();
    var wrap = document.createElement('div');
    wrap.className = 'zhs-sparks';
    wrap.style.left = (rect.left + rect.width / 2) + 'px';
    wrap.style.top = (rect.top + rect.height / 2) + 'px';
    var palette = ['#7FA6D6', '#5EA884', '#C99D5C'];
    for (var i = 0; i < 6; i += 1) {
      var angle = (Math.PI * 2 * i) / 6 + (Math.random() * 0.35);
      var dist = 24 + Math.random() * 18;
      var sp = document.createElement('span');
      sp.className = 'zhs-spark';
      sp.style.setProperty('--dx', Math.round(Math.cos(angle) * dist) + 'px');
      sp.style.setProperty('--dy', Math.round(Math.sin(angle) * dist) + 'px');
      sp.style.background = palette[i % palette.length];
      wrap.appendChild(sp);
    }
    document.body.appendChild(wrap);
    setTimeout(function () {
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    }, 620);
  }

  // ==================== View: Score Report ====================

  function renderReport() {
    var rep = appState.activeReport;
    if (!rep) {
      navigateTo('hub');
      return;
    }
    var qs = (rep.questionIds || []).map(getQuestionById).filter(Boolean);
    var acc = rep.maxScore > 0 ? Math.round((rep.score / rep.maxScore) * 100) : 0;
    var wrongCount = 0;
    var partialCount = 0;
    var pendingCount = 0;

    var topicMap = {};
    var sectionMap = {};
    var paper = rep.paperId ? getPaperById(rep.paperId) : null;

    qs.forEach(function (q) {
      var r = rep.results[q.id] || { isCorrect: false, earnedScore: 0, maxScore: q.score, status: 'unanswered' };
      if (r.status === 'partial') partialCount += 1;
      else if (r.status === 'pending') pendingCount += 1;
      else if (!r.isCorrect) wrongCount += 1;

      var tKey = q.topic || '其他';
      if (!topicMap[tKey]) topicMap[tKey] = { earned: 0, max: 0, count: 0, correct: 0 };
      topicMap[tKey].earned += r.earnedScore;
      topicMap[tKey].max += r.maxScore;
      topicMap[tKey].count += 1;
      if (r.isCorrect) topicMap[tKey].correct += 1;

      var sTitle = TYPE_LABELS[q.type] || q.type;
      if (paper && Array.isArray(paper.sections)) {
        for (var i = 0; i < paper.sections.length; i += 1) {
          if (paper.sections[i].key === q.sectionKey) {
            sTitle = paper.sections[i].title;
            break;
          }
        }
      }
      if (!sectionMap[sTitle]) sectionMap[sTitle] = { earned: 0, max: 0, count: 0, correct: 0 };
      sectionMap[sTitle].earned += r.earnedScore;
      sectionMap[sTitle].max += r.maxScore;
      sectionMap[sTitle].count += 1;
      if (r.isCorrect) sectionMap[sTitle].correct += 1;
    });

    var sectionRows = Object.keys(sectionMap).map(function (title) {
      var s = sectionMap[title];
      var pct = s.max > 0 ? Math.round((s.earned / s.max) * 100) : 0;
      return (
        '<tr>' +
          '<td>' + esc(title) + '</td>' +
          '<td>' + s.correct + ' / ' + s.count + '</td>' +
          '<td><strong>' + formatScore(s.earned) + '</strong> / ' + formatScore(s.max) + '</td>' +
          '<td>' + pct + '%</td>' +
        '</tr>'
      );
    }).join('');

    var topicBars = Object.keys(topicMap).map(function (tKey) {
      var t = topicMap[tKey];
      var pct = t.max > 0 ? Math.round((t.earned / t.max) * 100) : 0;
      return (
        '<div class="zhs-topic-bar-row">' +
          '<div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px;">' +
            '<span>' + esc(tKey) + ' <span class="zhs-muted">(' + t.correct + '/' + t.count + ' 题全对)</span></span>' +
            '<strong>' + pct + '%</strong>' +
          '</div>' +
          '<div class="zhs-progress-bar"><div class="zhs-progress-fill" style="width:' + pct + '%"></div></div>' +
        '</div>'
      );
    }).join('');

    DOM.main.innerHTML =
      '<div class="zhs-container">' +
        '<div class="zhs-report-card">' +
          '<div class="zhs-report-hero">' +
            '<span class="zhs-paper-badge">模拟考成绩报告</span>' +
            '<h1 style="margin:10px 0 6px;">' + esc(rep.title) + '</h1>' +
            '<div class="zhs-report-score">' + formatScore(rep.score) + ' <span>/ ' + formatScore(rep.maxScore) + ' 分</span></div>' +
            '<div class="zhs-muted">得分率 ' + acc + '% · 用时 ' + formatDuration(rep.durationSec) + '</div>' +
            '<div class="zhs-report-stats">' +
              '<div class="zhs-stat-card"><div class="zhs-stat-value" style="color:var(--zhs-success,#10B981);">' + rep.correctCount + '</div><div class="zhs-stat-label">完全正确</div></div>' +
              '<div class="zhs-stat-card"><div class="zhs-stat-value" style="color:#F59E0B;">' + partialCount + '</div><div class="zhs-stat-label">部分得分</div></div>' +
              '<div class="zhs-stat-card"><div class="zhs-stat-value" style="color:var(--zhs-danger,#EF4444);">' + wrongCount + '</div><div class="zhs-stat-label">答错/未答</div></div>' +
              '<div class="zhs-stat-card"><div class="zhs-stat-value">' + pendingCount + '</div><div class="zhs-stat-label">编程待自评</div></div>' +
            '</div>' +
            '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:20px;">' +
              '<button class="zhs-btn zhs-btn-primary" data-action="report-review">逐题解析复盘</button>' +
              '<button class="zhs-btn zhs-btn-outline" data-action="open-report-poster">' + ICONS.image + ' 保存战绩卡片</button>' +
              (acc >= 60 ? '<button class="zhs-btn zhs-btn-ghost" data-action="replay-confetti">' + ICONS.stars + ' 再放一次礼花</button>' : '') +
              (wrongCount + partialCount > 0 ? '<button class="zhs-btn zhs-btn-outline" data-action="report-retry-wrong">一键重做错题</button>' : '') +
              (rep.paperId ? '<button class="zhs-btn zhs-btn-outline" data-action="start-paper" data-paper="' + esc(rep.paperId) + '" data-mode="exam">重考本卷</button>' : '') +
              '<button class="zhs-btn zhs-btn-ghost" data-action="nav" data-view="hub">返回大厅</button>' +
            '</div>' +
          '</div>' +
          '<h3 class="zhs-section-heading">分题型得分明细</h3>' +
          '<div style="overflow-x:auto;">' +
            '<table class="zhs-report-table">' +
              '<thead><tr><th>题型/大题</th><th>全对题数</th><th>得分</th><th>得分率</th></tr></thead>' +
              '<tbody>' + sectionRows + '</tbody>' +
            '</table>' +
          '</div>' +
          '<h3 class="zhs-section-heading">按知识点掌握度</h3>' +
          '<div class="zhs-topic-bars">' + topicBars + '</div>' +
        '</div>' +
      '</div>';
  }

  // ==================== View: Topic Drill ====================

  function getDrillMatches() {
    var d = appState.drill;
    return BANK.questions.filter(function (q) {
      if (d.topics.length > 0 && d.topics.indexOf(q.topic) === -1) return false;
      if (d.types.length > 0 && d.types.indexOf(q.type) === -1) return false;
      if (d.paperId !== 'all' && q.paperId !== d.paperId) return false;
      if (d.difficulty !== 'all' && q.difficulty !== d.difficulty) return false;
      var st = STORAGE.getQuestionStat(q.id);
      if (d.status === 'todo' && st && st.attempts > 0) return false;
      if (d.status === 'wrong' && (!st || !st.inWrongBook)) return false;
      if (d.status === 'bookmark' && (!st || !st.bookmarked)) return false;
      return true;
    });
  }

  function renderDrill() {
    var d = appState.drill;
    var matches = getDrillMatches();
    var papers = getSortedPapers();
    var allTypes = ['single', 'fill', 'reading', 'complete', 'coding'];

    var topicChips = BANK.TOPICS.map(function (t) {
      var active = d.topics.indexOf(t) !== -1;
      return '<button class="zhs-chip' + (active ? ' is-active' : '') + '" data-action="drill-topic" data-val="' + esc(t) + '">' + esc(t) + '</button>';
    }).join('');

    var typeChips = allTypes.map(function (t) {
      var active = d.types.indexOf(t) !== -1;
      return '<button class="zhs-chip' + (active ? ' is-active' : '') + '" data-action="drill-type" data-val="' + esc(t) + '">' + esc(TYPE_LABELS[t]) + '</button>';
    }).join('');

    var paperOpts = '<option value="all"' + (d.paperId === 'all' ? ' selected' : '') + '>全部试卷</option>' +
      papers.map(function (p) {
        return '<option value="' + esc(p.id) + '"' + (d.paperId === p.id ? ' selected' : '') + '>' + esc(p.title) + '</option>';
      }).join('');

    var diffOpts = ['all', '基础', '中等', '拔高'].map(function (df) {
      var label = df === 'all' ? '全部难度' : df;
      return '<option value="' + esc(df) + '"' + (d.difficulty === df ? ' selected' : '') + '>' + esc(label) + '</option>';
    }).join('');

    var statusChips = [
      { k: 'all', l: '全部' },
      { k: 'todo', l: '未做' },
      { k: 'wrong', l: '错题' },
      { k: 'bookmark', l: '收藏' }
    ].map(function (s) {
      return '<button class="zhs-chip' + (d.status === s.k ? ' is-active' : '') + '" data-action="drill-status" data-val="' + s.k + '">' + s.l + '</button>';
    }).join('');

    DOM.main.innerHTML =
      '<div class="zhs-container">' +
        '<h1 class="zhs-section-heading" style="margin-top:0;">' + ICONS.target + ' 专项突破组卷</h1>' +
        '<div class="zhs-filter-bar">' +
          '<div class="zhs-filter-group">' +
            '<div class="zhs-filter-label">知识点（可多选，不选为全部）</div>' +
            '<div class="zhs-chip-row">' + topicChips + '</div>' +
          '</div>' +
          '<div class="zhs-filter-group">' +
            '<div class="zhs-filter-label">题型（可多选，不选为全部）</div>' +
            '<div class="zhs-chip-row">' + typeChips + '</div>' +
          '</div>' +
          '<div class="zhs-filter-group">' +
            '<div class="zhs-filter-label">来源试卷与难度</div>' +
            '<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;">' +
              '<select id="zhs-drill-paper" class="zhs-select">' + paperOpts + '</select>' +
              '<select id="zhs-drill-diff" class="zhs-select">' + diffOpts + '</select>' +
              '<label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:14px;">' +
                '<input id="zhs-drill-shuffle" type="checkbox"' + (d.shuffle ? ' checked' : '') + '> 随机打乱顺序' +
              '</label>' +
            '</div>' +
          '</div>' +
          '<div class="zhs-filter-group">' +
            '<div class="zhs-filter-label">做题状态</div>' +
            '<div class="zhs-chip-row">' + statusChips + '</div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-top:12px;border-top:1px solid var(--zhs-border,#E5E9F2);">' +
            '<div style="font-size:15px;">当前匹配到 <strong style="color:var(--zhs-primary,#3D84FF);font-size:20px;">' + matches.length + '</strong> 道题目</div>' +
            '<div style="display:flex;gap:10px;">' +
              '<button class="zhs-btn zhs-btn-ghost" data-action="drill-reset">重置筛选</button>' +
              '<button class="zhs-btn zhs-btn-primary" data-action="drill-start"' + (matches.length === 0 ? ' disabled' : '') + '>开始专项刷题</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var paperSel = document.getElementById('zhs-drill-paper');
    if (paperSel) paperSel.addEventListener('change', function () { appState.drill.paperId = paperSel.value; renderDrill(); });
    var diffSel = document.getElementById('zhs-drill-diff');
    if (diffSel) diffSel.addEventListener('change', function () { appState.drill.difficulty = diffSel.value; renderDrill(); });
    var shuf = document.getElementById('zhs-drill-shuffle');
    if (shuf) shuf.addEventListener('change', function () { appState.drill.shuffle = shuf.checked; });
  }

  // ==================== View: Wrong Book & Bookmarks ====================

  function getFilteredWrongList() {
    var kw = appState.wrongSearch.trim().toLowerCase();
    return BANK.questions.filter(function (q) {
      var st = STORAGE.getQuestionStat(q.id);
      if (appState.wrongTab === 'wrong') {
        if (!st || !st.inWrongBook) return false;
      } else {
        if (!st || !st.bookmarked) return false;
      }
      if (appState.wrongFilterTopic !== 'all' && q.topic !== appState.wrongFilterTopic) return false;
      if (appState.wrongFilterType !== 'all' && q.type !== appState.wrongFilterType) return false;
      if (kw) {
        var hay = ((q.prompt || '') + ' ' + (q.code || '') + ' ' + (q.topic || '') + ' ' + (st && st.note ? st.note : '')).toLowerCase();
        if (hay.indexOf(kw) === -1) return false;
      }
      return true;
    });
  }

  function renderWrongBook() {
    var summary = STORAGE.getSummary(BANK.questions);
    var list = getFilteredWrongList();

    var topicOpts = '<option value="all"' + (appState.wrongFilterTopic === 'all' ? ' selected' : '') + '>全部知识点</option>' +
      BANK.TOPICS.map(function (t) {
        return '<option value="' + esc(t) + '"' + (appState.wrongFilterTopic === t ? ' selected' : '') + '>' + esc(t) + '</option>';
      }).join('');

    var typeOpts = '<option value="all"' + (appState.wrongFilterType === 'all' ? ' selected' : '') + '>全部题型</option>' +
      Object.keys(TYPE_LABELS).map(function (t) {
        return '<option value="' + esc(t) + '"' + (appState.wrongFilterType === t ? ' selected' : '') + '>' + esc(TYPE_LABELS[t]) + '</option>';
      }).join('');

    var bodyHtml = '';
    if (list.length === 0) {
      bodyHtml =
        '<div class="zhs-empty-state">' +
          '<div style="margin-bottom:10px;color:var(--zhs-primary);">' + (appState.wrongTab === 'wrong' ? ICONS.check : ICONS.star) + '</div>' +
          '<div style="font-weight:600;margin-bottom:6px;">' + (appState.wrongTab === 'wrong' ? '当前没有待清错题' : '还没有收藏题目') + '</div>' +
          '<div class="zhs-muted">去试卷大厅刷题时，答错会自动收入错题本，也可以点击右上角收藏重点题。</div>' +
        '</div>';
    } else {
      bodyHtml = '<div class="zhs-list-grid">' +
        list.map(function (q) {
          var st = STORAGE.getQuestionStat(q.id) || {};
          var paper = getPaperById(q.paperId);
          var snippet = (q.prompt || '').replace(/\s+/g, ' ').slice(0, 120);
          return (
            '<div class="zhs-wrong-card">' +
              '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:8px;">' +
                '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
                  '<span class="zhs-q-type">' + esc(TYPE_LABELS[q.type] || q.type) + '</span>' +
                  '<span class="zhs-q-tag">' + esc(q.topic || '') + '</span>' +
                  (paper ? '<span class="zhs-muted" style="font-size:12px;">' + esc(paper.title) + '</span>' : '') +
                '</div>' +
                '<div class="zhs-muted" style="font-size:12px;">' +
                  (appState.wrongTab === 'wrong' ? '错 ' + (st.wrongCount || 1) + ' 次 · ' : '') +
                  (st.lastTime ? formatRelativeTime(st.lastTime) : '') +
                '</div>' +
              '</div>' +
              '<div style="font-size:14px;line-height:1.6;margin-bottom:8px;">' + esc(snippet) + (q.prompt && q.prompt.length > 120 ? '…' : '') + '</div>' +
              (st.note ? '<div class="zhs-paper-note" style="margin-bottom:10px;">' + ICONS.note + ' 笔记：' + esc(st.note) + '</div>' : '') +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
                '<button class="zhs-btn zhs-btn-outline zhs-btn-sm" data-action="view-wrong-exp" data-qid="' + esc(q.id) + '">查看解析</button>' +
                '<button class="zhs-btn zhs-btn-primary zhs-btn-sm" data-action="retry-single-wrong" data-qid="' + esc(q.id) + '">单题重练</button>' +
                (appState.wrongTab === 'wrong'
                  ? '<button class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-action="remove-wrong" data-qid="' + esc(q.id) + '">✓ 移出错题本 (已掌握)</button>'
                  : '<button class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-action="unbookmark" data-qid="' + esc(q.id) + '">取消收藏</button>') +
              '</div>' +
            '</div>'
          );
        }).join('') +
      '</div>';
    }

    DOM.main.innerHTML =
      '<div class="zhs-container">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">' +
          '<div class="zhs-chip-row">' +
            '<button class="zhs-chip' + (appState.wrongTab === 'wrong' ? ' is-active' : '') + '" data-action="wrong-tab" data-tab="wrong">📕 错题本 (' + summary.wrongBookCount + ')</button>' +
            '<button class="zhs-chip' + (appState.wrongTab === 'bookmarks' ? ' is-active' : '') + '" data-action="wrong-tab" data-tab="bookmarks">⭐ 收藏夹 (' + summary.bookmarkedCount + ')</button>' +
          '</div>' +
          (list.length > 0 ? '<button class="zhs-btn zhs-btn-primary zhs-btn-sm" data-action="retry-all-wrong">一键重练全部 (' + list.length + ' 题)</button>' : '') +
        '</div>' +
        '<div class="zhs-filter-bar" style="margin-bottom:16px;">' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">' +
            '<input id="zhs-wrong-search" type="text" class="zhs-search-input" style="flex:1;min-width:200px;" placeholder="搜索题干、代码或笔记关键词…" value="' + esc(appState.wrongSearch) + '">' +
            '<select id="zhs-wrong-topic" class="zhs-select">' + topicOpts + '</select>' +
            '<select id="zhs-wrong-type" class="zhs-select">' + typeOpts + '</select>' +
          '</div>' +
        '</div>' +
        bodyHtml +
      '</div>';

    var srch = document.getElementById('zhs-wrong-search');
    if (srch) {
      var applyWrongSearch = function () {
        var pos = srch.selectionStart;
        appState.wrongSearch = srch.value;
        renderWrongBook();
        var next = document.getElementById('zhs-wrong-search');
        if (next) { next.focus(); if (typeof pos === 'number') next.setSelectionRange(pos, pos); }
      };
      srch.addEventListener('input', function (e) {
        if (e.isComposing) return;
        applyWrongSearch();
      });
      srch.addEventListener('compositionend', applyWrongSearch);
    }
    var tp = document.getElementById('zhs-wrong-topic');
    if (tp) tp.addEventListener('change', function () { appState.wrongFilterTopic = tp.value; renderWrongBook(); });
    var ty = document.getElementById('zhs-wrong-type');
    if (ty) ty.addEventListener('change', function () { appState.wrongFilterType = ty.value; renderWrongBook(); });
  }

  // ==================== View: Cheat Sheet ====================

  function renderCheatsheet() {
    var sections = BANK.cheatsheet || [];
    var kw = appState.cheatSearch.trim().toLowerCase();

    var chipsHtml = '<button class="zhs-chip' + (appState.cheatSection === 'all' ? ' is-active' : '') + '" data-action="cheat-sec" data-val="all">全部章节</button>' +
      sections.map(function (s) {
        return '<button class="zhs-chip' + (appState.cheatSection === s.id ? ' is-active' : '') + '" data-action="cheat-sec" data-val="' + esc(s.id) + '">' + esc(s.title) + '</button>';
      }).join('');

    var filtered = sections.filter(function (s) {
      return appState.cheatSection === 'all' || s.id === appState.cheatSection;
    }).map(function (s) {
      if (!kw) return s;
      var matchedItems = (s.items || []).filter(function (it) {
        var hay = ((it.title || '') + ' ' + (it.summary || '') + ' ' + (it.code || '') + ' ' + ((it.traps || []).join(' '))).toLowerCase();
        return hay.indexOf(kw) !== -1;
      });
      if (matchedItems.length === 0) return null;
      return Object.assign({}, s, { items: matchedItems });
    }).filter(Boolean);

    var cardsHtml = filtered.length === 0
      ? '<div class="zhs-empty-state"><div style="font-size:32px;margin-bottom:6px;">🔍</div><div>未找到匹配的考点，请尝试其他关键词。</div></div>'
      : '<div class="zhs-cheatsheet-grid">' +
          filtered.map(function (s) {
            return (
              '<div class="zhs-cheat-card">' +
                '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px;">' +
                  '<div>' +
                    '<h3 style="margin:0 0 4px;">' + esc(s.title) + '</h3>' +
                    (s.subtitle ? '<div class="zhs-muted" style="font-size:13px;">' + esc(s.subtitle) + '</div>' : '') +
                  '</div>' +
                  (s.badge ? '<span class="zhs-paper-badge">' + esc(s.badge) + '</span>' : '') +
                '</div>' +
                (s.items || []).map(function (it) {
                  var trapsHtml = Array.isArray(it.traps) && it.traps.length > 0
                    ? '<div class="zhs-cheat-trap">' +
                        it.traps.map(function (tr) { return '<div>⚠ ' + formatInlineText(tr) + '</div>'; }).join('') +
                      '</div>'
                    : '';
                  return (
                    '<div class="zhs-cheat-item">' +
                      '<div style="font-weight:700;font-size:14px;margin-bottom:4px;">' + esc(it.title) + '</div>' +
                      '<div style="font-size:13.5px;line-height:1.65;">' + formatInlineText(it.summary) + '</div>' +
                      (it.code ? HL.highlightCpp(it.code, { showLineNumbers: false }) : '') +
                      trapsHtml +
                    '</div>'
                  );
                }).join('') +
              '</div>'
            );
          }).join('') +
        '</div>';

    DOM.main.innerHTML =
      '<div class="zhs-container">' +
        '<h1 class="zhs-section-heading" style="margin-top:0;">📖 南理工 C++ 考前考点速查</h1>' +
        '<div class="zhs-filter-bar" style="margin-bottom:16px;">' +
          '<input id="zhs-cheat-search" type="text" class="zhs-search-input" style="width:100%;margin-bottom:12px;" placeholder="实时搜索考点关键词（如：短路、sizeof、宏、链表、const、static…）" value="' + esc(appState.cheatSearch) + '">' +
          '<div class="zhs-chip-row">' + chipsHtml + '</div>' +
        '</div>' +
        cardsHtml +
      '</div>';

    var inp = document.getElementById('zhs-cheat-search');
    if (inp) {
      var applyCheatSearch = function () {
        var pos = inp.selectionStart;
        appState.cheatSearch = inp.value;
        renderCheatsheet();
        var next = document.getElementById('zhs-cheat-search');
        if (next) { next.focus(); if (typeof pos === 'number') next.setSelectionRange(pos, pos); }
      };
      inp.addEventListener('input', function (e) {
        if (e.isComposing) return;
        applyCheatSearch();
      });
      inp.addEventListener('compositionend', applyCheatSearch);
    }
  }

  // ==================== Modals ====================

  function closeModal() {
    appState.modalQuestionId = null;
    DOM.modalRoot.innerHTML = '';
    if (window.ZHS_AI_TUTOR && typeof window.ZHS_AI_TUTOR.onContextChange === 'function') {
      window.ZHS_AI_TUTOR.onContextChange();
    }
  }

  function openBackupModal() {
    var summary = STORAGE.getSummary(BANK.questions);
    var prefs = STORAGE.getPrefs ? STORAGE.getPrefs() : { sound: true, particles: true, tilt: true };
    DOM.modalRoot.innerHTML =
      '<div class="zhs-modal-backdrop" data-action="close-modal-bg">' +
        '<div class="zhs-modal" role="dialog" aria-modal="true">' +
          '<div class="zhs-modal-head">' +
            '<span>学习进度备份与偏好设置</span>' +
            '<button class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-action="close-modal">✕</button>' +
          '</div>' +
          '<div class="zhs-modal-body">' +
            '<div class="zhs-pref-section">' +
              '<div class="zhs-pref-title">' + ICONS.sliders + ' 氛围与交互偏好</div>' +
              '<div class="zhs-pref-grid">' +
                '<button type="button" class="zhs-toggle-pill' + (prefs.sound ? ' is-on' : '') + '" data-action="toggle-pref" data-pref="sound">' +
                  '<span>' + (prefs.sound ? ICONS.volumeOn : ICONS.volumeOff) + ' 合成音效</span>' +
                  '<span class="zhs-toggle-state">' + (prefs.sound ? '已开启' : '已静音') + '</span>' +
                '</button>' +
                '<button type="button" class="zhs-toggle-pill' + (prefs.particles ? ' is-on' : '') + '" data-action="toggle-pref" data-pref="particles">' +
                  '<span>' + (prefs.particles ? ICONS.stars : ICONS.starsOff) + ' 微光粒子背景</span>' +
                  '<span class="zhs-toggle-state">' + (prefs.particles ? '已开启' : '已关闭') + '</span>' +
                '</button>' +
                '<button type="button" class="zhs-toggle-pill' + (prefs.tilt ? ' is-on' : '') + '" data-action="toggle-pref" data-pref="tilt">' +
                  '<span>' + ICONS.spark + ' 卡片 3D 微倾</span>' +
                  '<span class="zhs-toggle-state">' + (prefs.tilt ? '已开启' : '已关闭') + '</span>' +
                '</button>' +
              '</div>' +
            '</div>' +
            '<div class="zhs-muted" style="margin-bottom:12px;">' +
              '当前已保存：' + summary.attemptedCount + ' 题练习记录 · ' + summary.wrongBookCount + ' 道错题 · ' + summary.bookmarkedCount + ' 个收藏 · ' + summary.noteCount + ' 条笔记。' +
              (STORAGE.isPersistent() ? '（localStorage 正常）' : '（当前为内存降级模式）') +
            '</div>' +
            '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;">' +
              '<button class="zhs-btn zhs-btn-primary zhs-btn-sm" data-action="export-json">' + ICONS.download + ' 导出 JSON 备份</button>' +
              '<label class="zhs-btn zhs-btn-outline zhs-btn-sm" style="cursor:pointer;">' +
                ICONS.upload + ' 选择 JSON 文件导入' +
                '<input id="zhs-import-file" type="file" accept=".json,application/json" style="display:none;">' +
              '</label>' +
            '</div>' +
            '<div style="margin-bottom:10px;">' +
              '<div style="font-size:13px;font-weight:600;margin-bottom:6px;">或直接粘贴 JSON 备份内容：</div>' +
              '<textarea id="zhs-import-text" class="zhs-note-area" style="min-height:90px;font-family:monospace;font-size:12px;" placeholder=\'{"app":"zhs_njust_cpp_v1", ...}\'></textarea>' +
              '<div style="display:flex;gap:12px;align-items:center;margin-top:8px;flex-wrap:wrap;">' +
                '<label style="font-size:13px;cursor:pointer;"><input type="radio" name="zhs-imp-mode" value="merge" checked> 合并现有记录</label>' +
                '<label style="font-size:13px;cursor:pointer;"><input type="radio" name="zhs-imp-mode" value="replace"> 覆盖现有记录</label>' +
                '<button class="zhs-btn zhs-btn-outline zhs-btn-sm" data-action="import-json-paste">执行导入</button>' +
              '</div>' +
            '</div>' +
            '<div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--zhs-border,#E5E9F2);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">' +
              '<span class="zhs-muted" style="font-size:13px;">清空全部作答记录、错题、收藏与草稿（保留主题设置）</span>' +
              '<button class="zhs-btn zhs-btn-danger zhs-btn-sm" data-action="confirm-reset">重置全部进度</button>' +
            '</div>' +
          '</div>' +
          '<div class="zhs-modal-foot">' +
            '<button class="zhs-btn zhs-btn-outline" data-action="close-modal">关闭</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    var fileInp = document.getElementById('zhs-import-file');
    if (fileInp) {
      fileInp.addEventListener('change', function () {
        var f = fileInp.files && fileInp.files[0];
        if (!f) return;
        var reader = new FileReader();
        reader.onload = function () {
          var modeEl = document.querySelector('input[name="zhs-imp-mode"]:checked');
          var mode = modeEl ? modeEl.value : 'merge';
          var res = STORAGE.importJSON(String(reader.result || ''), mode);
          if (res.ok) {
            showToast('导入成功：已读取 ' + res.statCount + ' 条题目记录', 'success');
            closeModal();
            renderAll();
          } else {
            showToast('导入失败：' + res.error, 'error');
          }
        };
        reader.readAsText(f, 'utf-8');
      });
    }
  }

  function openSubmitConfirmModal() {
    var sess = appState.session;
    if (!sess) return;
    var total = sess.questions.length;
    var answered = 0;
    var firstUnansweredIdx = -1;
    var flagged = 0;
    sess.questions.forEach(function (q, i) {
      if (isQuestionAnswered(q, sess.answers[q.id])) answered += 1;
      else if (firstUnansweredIdx === -1) firstUnansweredIdx = i;
      if (sess.flags[q.id]) flagged += 1;
    });
    var unanswered = total - answered;

    DOM.modalRoot.innerHTML =
      '<div class="zhs-modal-backdrop" data-action="close-modal-bg">' +
        '<div class="zhs-modal" role="dialog" aria-modal="true">' +
          '<div class="zhs-modal-head">' +
            '<span>确认交卷</span>' +
            '<button class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-action="close-modal">✕</button>' +
          '</div>' +
          '<div class="zhs-modal-body">' +
            '<p style="margin-top:0;font-size:15px;">当前已作答 <strong>' + answered + ' / ' + total + '</strong> 题' +
              (unanswered > 0 ? '，仍有 <strong style="color:var(--zhs-danger,#EF4444);">' + unanswered + '</strong> 题未作答' : '，全部题目已完成！') +
              (flagged > 0 ? '，标记存疑 <strong>' + flagged + '</strong> 题。' : '。') +
            '</p>' +
            '<p class="zhs-muted" style="font-size:13px;margin-bottom:0;">交卷后将自动批改客观题、读程题与填空/填程题，并生成完整成绩报告与逐题解析。</p>' +
          '</div>' +
          '<div class="zhs-modal-foot">' +
            (firstUnansweredIdx >= 0
              ? '<button class="zhs-btn zhs-btn-outline" data-action="jump-first-unanswered" data-idx="' + firstUnansweredIdx + '">去答未做题</button>'
              : '') +
            '<button class="zhs-btn zhs-btn-outline" data-action="close-modal">继续答题</button>' +
            '<button class="zhs-btn zhs-btn-primary" data-action="do-submit-exam">确认交卷</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function openQuestionExpModal(qid) {
    var q = getQuestionById(qid);
    if (!q) return;
    appState.modalQuestionId = qid;
    if (window.ZHS_AI_TUTOR && typeof window.ZHS_AI_TUTOR.onContextChange === 'function') {
      window.ZHS_AI_TUTOR.onContextChange();
    }
    var st = STORAGE.getQuestionStat(qid) || {};
    var ansSummary = '';
    if (q.type === 'single') {
      ansSummary = '正确答案：<strong>' + esc(q.answer) + '</strong>';
    } else if (Array.isArray(q.blanks)) {
      ansSummary = '参考答案：' + q.blanks.map(function (b, i) {
        return '<span class="zhs-q-tag">空' + (i + 1) + ': ' + esc((b.accepted || [])[0] || '') + '</span>';
      }).join(' ');
    } else if (q.type === 'coding' && Array.isArray(q.referenceAnswers) && q.referenceAnswers[0]) {
      ansSummary = '参考解法：' + esc(q.referenceAnswers[0].title || '标准代码');
    }

    DOM.modalRoot.innerHTML =
      '<div class="zhs-modal-backdrop" data-action="close-modal-bg">' +
        '<div class="zhs-modal" style="max-width:780px;" role="dialog" aria-modal="true">' +
          '<div class="zhs-modal-head">' +
            '<span>' + esc(TYPE_LABELS[q.type] || q.type) + ' · ' + esc(q.topic || '') + '</span>' +
            '<button class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-action="close-modal">✕</button>' +
          '</div>' +
          '<div class="zhs-modal-body" style="max-height:70vh;overflow-y:auto;">' +
            '<div class="zhs-q-prompt" style="margin-bottom:12px;">' + formatInlineText(q.prompt) + '</div>' +
            (q.code ? HL.highlightCpp(q.code) : '') +
            '<div style="margin:12px 0;font-size:14px;">' + ansSummary + '</div>' +
            (q.type === 'coding' && q.referenceAnswers && q.referenceAnswers[0]
              ? HL.highlightCpp(q.referenceAnswers[0].code || '')
              : '') +
            '<div class="zhs-explanation-box is-info">' +
              '<div class="zhs-explanation-title">解析</div>' +
              '<div>' + formatInlineText(q.explanation || '') + '</div>' +
            '</div>' +
            (q.pitfall ? '<div class="zhs-pitfall-box"><strong>易错陷阱：</strong>' + formatInlineText(q.pitfall) + '</div>' : '') +
            '<div style="margin-top:12px;">' +
              '<label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px;">' + ICONS.note + ' 学习笔记</label>' +
              '<textarea id="zhs-modal-note" class="zhs-note-area" placeholder="添加学习笔记…">' + esc(st.note || '') + '</textarea>' +
            '</div>' +
          '</div>' +
          '<div class="zhs-modal-foot">' +
            '<button class="zhs-btn zhs-btn-primary zhs-btn-sm" data-action="save-modal-note" data-qid="' + esc(qid) + '">保存笔记</button>' +
            '<button class="zhs-btn zhs-btn-outline zhs-btn-sm" data-action="close-modal">关闭</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function openPosterModal(mode) {
    if (!window.ZHS_DELIGHT) return;
    var gamify = STORAGE.getGamify ? STORAGE.getGamify() : { xp: 0, bestStreak: 0, unlockedAchievements: {} };
    var rank = window.ZHS_DELIGHT.getRankInfo(gamify.xp);
    var summary = STORAGE.getSummary(BANK.questions);
    var heatmap = buildHeatmapData();
    var payload;
    var fileName;

    if (mode === 'report' && appState.activeReport) {
      var rep = appState.activeReport;
      var acc = rep.maxScore > 0 ? Math.round((rep.score / rep.maxScore) * 100) : 0;
      var tMap = {};
      (rep.questionIds || []).map(getQuestionById).filter(Boolean).forEach(function (q) {
        var r = rep.results[q.id] || { earnedScore: 0, maxScore: q.score };
        var k = q.topic || '其他';
        if (!tMap[k]) tMap[k] = { earned: 0, max: 0 };
        tMap[k].earned += r.earnedScore;
        tMap[k].max += r.maxScore;
      });
      var topics = Object.keys(tMap).map(function (k) {
        return { name: k, pct: tMap[k].max > 0 ? Math.round((tMap[k].earned / tMap[k].max) * 100) : 0 };
      });
      payload = {
        mode: 'report',
        title: rep.title,
        score: formatScore(rep.score),
        maxScore: formatScore(rep.maxScore),
        acc: acc,
        correctCount: rep.correctCount,
        totalCount: rep.totalCount,
        durationText: formatDuration(rep.durationSec),
        topics: topics,
        rank: rank
      };
      fileName = 'njust-cpp-report-' + new Date().toISOString().slice(0, 10) + '.png';
    } else {
      payload = {
        mode: 'profile',
        attempted: summary.attemptedCount,
        total: summary.totalQuestions,
        accuracy: summary.accuracy,
        bestStreak: gamify.bestStreak || 0,
        unlockedCount: Object.keys(gamify.unlockedAchievements || {}).length,
        activeDays: heatmap.activeDays,
        heatmap: heatmap.cells,
        rank: rank
      };
      fileName = 'njust-cpp-profile-' + new Date().toISOString().slice(0, 10) + '.png';
    }

    var dataUrl = window.ZHS_DELIGHT.renderPosterDataUrl(payload);
    DOM.modalRoot.innerHTML =
      '<div class="zhs-modal-backdrop" data-action="close-modal-bg">' +
        '<div class="zhs-modal" style="max-width:780px;" role="dialog" aria-modal="true">' +
          '<div class="zhs-modal-head">' +
            '<span>' + ICONS.image + ' ' + (mode === 'report' ? '模拟考战绩卡片预览' : '个人复习战绩卡片预览') + '</span>' +
            '<button class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-action="close-modal">✕</button>' +
          '</div>' +
          '<div class="zhs-modal-body" style="text-align:center;">' +
            (dataUrl
              ? '<img class="zhs-poster-preview" src="' + dataUrl + '" alt="战绩卡片预览">'
              : '<div class="zhs-empty-state">当前环境无法生成图片预览</div>') +
            '<div class="zhs-muted" style="font-size:12.5px;margin-top:10px;">纯本地 Canvas 渲染，高清 1080×700 PNG，不上传任何数据。</div>' +
          '</div>' +
          '<div class="zhs-modal-foot">' +
            (dataUrl ? '<a class="zhs-btn zhs-btn-primary" href="' + dataUrl + '" download="' + esc(fileName) + '">' + ICONS.download + ' 下载高清 PNG</a>' : '') +
            '<button class="zhs-btn zhs-btn-outline" data-action="close-modal">关闭</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function openAchievementsModal() {
    var gamify = STORAGE.getGamify ? STORAGE.getGamify() : { xp: 0, bestStreak: 0, unlockedAchievements: {} };
    var unlocked = gamify.unlockedAchievements || {};
    var unlockedCount = Object.keys(unlocked).length;
    var rank = window.ZHS_DELIGHT ? window.ZHS_DELIGHT.getRankInfo(gamify.xp) : { level: 1, title: 'Hello World 萌新', xp: 0, nextMin: 80, pct: 0, isMax: false };
    var achList = window.ZHS_DELIGHT ? window.ZHS_DELIGHT.ACHIEVEMENTS : [];
    DOM.modalRoot.innerHTML =
      '<div class="zhs-modal-backdrop" data-action="close-modal-bg">' +
        '<div class="zhs-modal" style="max-width:740px;" role="dialog" aria-modal="true">' +
          '<div class="zhs-modal-head">' +
            '<span>' + ICONS.trophy + ' 段位与成就图鉴</span>' +
            '<button class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-action="close-modal">✕</button>' +
          '</div>' +
          '<div class="zhs-modal-body">' +
            '<div class="zhs-ach-hero">' +
              '<div>' +
                '<span class="zhs-rank-pill">Lv.' + rank.level + ' · ' + esc(rank.title) + '</span>' +
                '<div class="zhs-muted" style="margin-top:8px;font-size:13px;">' +
                  '当前经验 <strong>' + rank.xp + ' XP</strong> · 最高连击 <strong>×' + (gamify.bestStreak || 0) + '</strong> · 已解锁 <strong>' + unlockedCount + ' / ' + achList.length + '</strong>' +
                '</div>' +
              '</div>' +
              '<button class="zhs-btn zhs-btn-primary zhs-btn-sm" data-action="open-profile-poster">' + ICONS.image + ' 生成复习战绩卡</button>' +
            '</div>' +
            '<div class="zhs-xp-bar" style="margin-bottom:18px;"><div class="zhs-xp-fill" style="width:' + rank.pct + '%"></div></div>' +
            '<div class="zhs-ach-grid">' +
              achList.map(function (a) {
                var ts = unlocked[a.id];
                var isUnlocked = Boolean(ts);
                var hideDesc = a.hidden && !isUnlocked;
                return (
                  '<div class="zhs-ach-card' + (isUnlocked ? ' is-unlocked' : '') + '">' +
                    '<div class="zhs-ach-card-top">' +
                      '<span class="zhs-ach-badge">' + esc(a.tag) + '</span>' +
                      '<span class="zhs-ach-state">' + (isUnlocked ? ICONS.check : ICONS.lock) + '</span>' +
                    '</div>' +
                    '<div class="zhs-ach-title">' + esc(hideDesc ? '隐藏成就' : a.title) + '</div>' +
                    '<div class="zhs-ach-desc">' + esc(hideDesc ? '隐藏成就 · 刷题中探索解锁' : a.desc) + '</div>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="zhs-modal-foot">' +
            '<button class="zhs-btn zhs-btn-outline" data-action="close-modal">关闭</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // ==================== Master Render ====================

  function renderAll() {
    renderTopbar();
    switch (appState.view) {
      case 'practice':
      case 'exam':
        renderWorkspace();
        break;
      case 'report':
        renderReport();
        break;
      case 'drill':
        renderDrill();
        break;
      case 'wrong':
        renderWrongBook();
        break;
      case 'cheatsheet':
        renderCheatsheet();
        break;
      case 'hub':
      default:
        renderHub();
        break;
    }
    appState.justSwitchedView = false;
    if (window.ZHS_AI_TUTOR && typeof window.ZHS_AI_TUTOR.onContextChange === 'function') {
      window.ZHS_AI_TUTOR.onContextChange();
    }
  }

  function animateCounters() {
    var els = DOM.main.querySelectorAll('.zhs-count[data-count-to]');
    if (!els.length) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var duration = 420;
    var start = performance.now();
    function step(now) {
      var t = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      els.forEach(function (el) {
        var target = Number(el.getAttribute('data-count-to')) || 0;
        el.textContent = String(Math.round(target * eased));
      });
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function spawnRipple(target, e) {
    if (!target || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    var rect = target.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    var size = Math.max(rect.width, rect.height) * 1.1;
    var ripple = document.createElement('span');
    ripple.className = 'zhs-ripple';
    ripple.style.width = size + 'px';
    ripple.style.height = size + 'px';
    ripple.style.left = ((e && e.clientX ? e.clientX - rect.left : rect.width / 2) - size / 2) + 'px';
    ripple.style.top = ((e && e.clientY ? e.clientY - rect.top : rect.height / 2) - size / 2) + 'px';
    target.appendChild(ripple);
    setTimeout(function () {
      if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
    }, 420);
  }

  function turnQuestionPage(nextIdx, forcedDir) {
    var sess = appState.session;
    if (!sess) return;
    if (nextIdx < 0 || nextIdx >= sess.questions.length || nextIdx === sess.currentIndex) return;
    var dir = forcedDir || (nextIdx > sess.currentIndex ? 'next' : 'prev');

    // 若上一段翻页还在进行，立即取消并直接切换，确保快速连按不卡死
    if (appState.turnTimerId !== null) {
      clearTimeout(appState.turnTimerId);
      appState.turnTimerId = null;
      sess.currentIndex = nextIdx;
      appState.pageTurnDir = dir;
      saveCurrentDraft();
      renderAll();
      return;
    }

    var card = DOM.main.querySelector('.zhs-question-card');
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!card || reduced) {
      sess.currentIndex = nextIdx;
      appState.pageTurnDir = dir;
      saveCurrentDraft();
      renderAll();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (window.ZHS_DELIGHT) {
      window.ZHS_DELIGHT.sfx.turn();
    }

    // 立即更新答题卡高亮反馈
    var oldCur = DOM.main.querySelector('.zhs-sheet-num.is-current');
    if (oldCur) oldCur.classList.remove('is-current');
    var nextCur = DOM.main.querySelector('.zhs-sheet-num[data-idx="' + nextIdx + '"]');
    if (nextCur) nextCur.classList.add('is-current');

    card.classList.remove('is-turn-next', 'is-turn-prev', 'is-turn-jump');
    card.classList.add(dir === 'prev' ? 'is-leaving-prev' : 'is-leaving-next');

    appState.turnTimerId = setTimeout(function () {
      appState.turnTimerId = null;
      sess.currentIndex = nextIdx;
      appState.pageTurnDir = dir;
      saveCurrentDraft();
      renderAll();
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 135);
  }

  // ==================== Event Delegation ====================

  document.addEventListener('click', function (e) {
    // 0a. 复制代码块按钮
    var copyCodeBtn = e.target.closest('[data-action="copy-code-block"]');
    if (copyCodeBtn) {
      var block = copyCodeBtn.closest('.zhs-code-block');
      if (block) {
        var textLines = [];
        block.querySelectorAll('.zhs-code-text').forEach(function (t) {
          textLines.push(t.textContent || '');
        });
        var fullCode = textLines.join('\n');
        var markCopied = function () {
          var prev = copyCodeBtn.textContent;
          copyCodeBtn.textContent = '已复制';
          copyCodeBtn.classList.add('is-copied');
          setTimeout(function () {
            copyCodeBtn.textContent = prev || '复制';
            copyCodeBtn.classList.remove('is-copied');
          }, 1400);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(fullCode).then(markCopied).catch(function () {
            showToast('复制失败，请手动选中复制', 'error');
          });
        } else {
          var ta = document.createElement('textarea');
          ta.value = fullCode;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); markCopied(); } catch (err) {}
          document.body.removeChild(ta);
        }
      }
      return;
    }

    // 0b. 极克制点击水波涟漪反馈（选项与主按钮）
    var rippleHost = e.target.closest('.zhs-option-item, .zhs-btn-primary');
    if (rippleHost && !rippleHost.disabled) {
      spawnRipple(rippleHost, e);
    }

    // 0c. 点击代码行号高亮追踪当前行（方便人工追踪 C++ 变量变化）
    var lnEl = e.target.closest('.zhs-code-ln');
    if (lnEl) {
      var lineRow = lnEl.closest('.zhs-code-line');
      if (lineRow) {
        lineRow.classList.toggle('is-line-focused');
      }
      if (window.ZHS_DELIGHT) window.ZHS_DELIGHT.sfx.click();
      if (STORAGE.incrementLineTrace) {
        var traceCnt = STORAGE.incrementLineTrace();
        if (window.ZHS_DELIGHT) {
          window.ZHS_DELIGHT.evaluateAchievements({ lineTraceCount: traceCnt });
        }
      }
      return;
    }

    // 0d. 背景微光粒子点击波纹（仅非输入控件）
    var tagName = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
    if (window.ZHS_DELIGHT && tagName !== 'INPUT' && tagName !== 'TEXTAREA' && tagName !== 'SELECT') {
      window.ZHS_DELIGHT.particles.pulse(e.clientX, e.clientY);
    }

    // 1. 点击代码或题干中的 [ 填空 n ] 自动定位到对应输入框
    var blankBadge = e.target.closest('.zhs-inline-blank');
    if (blankBadge) {
      var n = blankBadge.getAttribute('data-blank-index');
      var targetInp = document.getElementById('zhs-blank-input-' + n);
      if (targetInp) {
        targetInp.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetInp.focus();
      }
      return;
    }

    var el = e.target.closest('[data-action]');
    if (!el) return;
    var action = el.getAttribute('data-action');
    var sess = appState.session;

    if (action === 'close-modal-bg') {
      if (e.target === el) closeModal();
      return;
    }
    if (action === 'close-modal') {
      closeModal();
      return;
    }
    if (action === 'nav') {
      navigateTo(el.getAttribute('data-view') || 'hub');
      return;
    }
    if (action === 'toggle-theme') {
      toggleTheme();
      return;
    }
    if (action === 'toggle-sound') {
      var curPrefs = STORAGE.getPrefs();
      var nextSound = !curPrefs.sound;
      STORAGE.setPref('sound', nextSound);
      renderTopbar();
      if (nextSound && window.ZHS_DELIGHT) window.ZHS_DELIGHT.sfx.click();
      showToast(nextSound ? '已开启轻柔合成音效' : '已静音', 'info');
      return;
    }
    if (action === 'toggle-ambient') {
      var pNow = STORAGE.getPrefs();
      var nextAmb = !(pNow.particles || pNow.tilt);
      STORAGE.setPref('particles', nextAmb);
      STORAGE.setPref('tilt', nextAmb);
      if (window.ZHS_DELIGHT) window.ZHS_DELIGHT.particles.setEnabled(nextAmb);
      renderTopbar();
      showToast(nextAmb ? '已开启粒子与 3D 微倾氛围' : '已关闭氛围动效', 'info');
      return;
    }
    if (action === 'toggle-pref') {
      var prefKey = el.getAttribute('data-pref');
      var pf = STORAGE.getPrefs();
      if (prefKey === 'sound' || prefKey === 'particles' || prefKey === 'tilt') {
        var nextVal = !pf[prefKey];
        STORAGE.setPref(prefKey, nextVal);
        if (prefKey === 'particles' && window.ZHS_DELIGHT) {
          window.ZHS_DELIGHT.particles.setEnabled(nextVal);
        }
        if (prefKey === 'sound' && nextVal && window.ZHS_DELIGHT) {
          window.ZHS_DELIGHT.sfx.click();
        }
        renderTopbar();
        openBackupModal();
      }
      return;
    }
    if (action === 'open-achievements') {
      openAchievementsModal();
      return;
    }
    if (action === 'open-profile-poster') {
      openPosterModal('profile');
      return;
    }
    if (action === 'open-report-poster') {
      openPosterModal('report');
      return;
    }
    if (action === 'replay-confetti') {
      if (window.ZHS_DELIGHT) {
        var repCur = appState.activeReport;
        var repAcc = repCur && repCur.maxScore > 0 ? Math.round((repCur.score / repCur.maxScore) * 100) : 70;
        window.ZHS_DELIGHT.launchConfetti(repAcc >= 85 ? 'grand' : 'normal');
        window.ZHS_DELIGHT.sfx.celebrate();
      }
      return;
    }
    if (action === 'open-backup') {
      openBackupModal();
      return;
    }
    if (action === 'export-json') {
      var raw = STORAGE.exportJSON();
      var blob = new Blob([raw], { type: 'application/json;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      var stamp = new Date().toISOString().slice(0, 10);
      a.download = 'njust-cpp-review-backup-' + stamp + '.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('已导出 JSON 备份文件', 'success');
      return;
    }
    if (action === 'import-json-paste') {
      var txt = document.getElementById('zhs-import-text');
      var modeEl = document.querySelector('input[name="zhs-imp-mode"]:checked');
      var mode = modeEl ? modeEl.value : 'merge';
      var impRes = STORAGE.importJSON(txt ? txt.value : '', mode);
      if (impRes.ok) {
        showToast('导入成功：' + impRes.statCount + ' 条题目记录', 'success');
        closeModal();
        renderAll();
      } else {
        showToast('导入失败：' + impRes.error, 'error');
      }
      return;
    }
    if (action === 'confirm-reset') {
      if (!el.getAttribute('data-armed')) {
        el.setAttribute('data-armed', '1');
        el.textContent = '再次点击确认清空';
        return;
      }
      STORAGE.resetAll();
      appState.session = null;
      appState.activeReport = null;
      closeModal();
      appState.view = 'hub';
      renderAll();
      showToast('已重置全部学习进度', 'info');
      return;
    }
    if (action === 'start-paper') {
      startPaperSession(el.getAttribute('data-paper'), el.getAttribute('data-mode') || 'practice', false);
      return;
    }
    if (action === 'resume-paper') {
      startPaperSession(el.getAttribute('data-paper'), el.getAttribute('data-mode') || 'practice', true);
      return;
    }
    if (action === 'quick-random') {
      var pool = shuffleArray(BANK.questions.filter(function (q) { return q.type !== 'coding'; }));
      var picked = pool.slice(0, Math.min(15, pool.length));
      createSession({ mode: 'practice', title: '随机 15 题速刷', questions: picked, draftKey: null });
      return;
    }
    if (action === 'quick-wrong') {
      var wrongQs = BANK.questions.filter(function (q) {
        var st = STORAGE.getQuestionStat(q.id);
        return Boolean(st && st.inWrongBook);
      });
      if (wrongQs.length === 0) {
        showToast('目前没有待清错题，先去刷一套试卷吧！', 'info');
        return;
      }
      createSession({ mode: 'practice', title: '错题本重练', questions: wrongQs, draftKey: null });
      return;
    }
    if (action === 'open-history-report') {
      var sid = el.getAttribute('data-session-id');
      var allS = STORAGE.getSessions();
      for (var i = 0; i < allS.length; i += 1) {
        if (allS[i].id === sid) {
          appState.activeReport = allS[i];
          appState.view = 'report';
          renderAll();
          window.scrollTo({ top: 0, behavior: 'auto' });
          break;
        }
      }
      return;
    }

    // Workspace actions
    if (action === 'select-option' && sess && !sess.readOnlyReview) {
      var qOpt = sess.questions[sess.currentIndex];
      var key = el.getAttribute('data-key');
      if (!qOpt || qOpt.type !== 'single') return;
      if (sess.mode === 'practice' && sess.submitted[qOpt.id]) return;
      sess.answers[qOpt.id] = key;
      if (sess.mode === 'practice') {
        submitCurrentQuestion();
      } else {
        saveCurrentDraft();
        renderAll();
      }
      return;
    }
    if (action === 'submit-current') {
      submitCurrentQuestion();
      return;
    }
    if (action === 'retry-current' && sess) {
      var qR = sess.questions[sess.currentIndex];
      if (!qR) return;
      delete sess.submitted[qR.id];
      delete sess.results[qR.id];
      if (qR.type === 'single') sess.answers[qR.id] = '';
      saveCurrentDraft();
      renderAll();
      return;
    }
    if (action === 'prev-q' && sess && sess.currentIndex > 0) {
      turnQuestionPage(sess.currentIndex - 1, 'prev');
      return;
    }
    if (action === 'next-q' && sess && sess.currentIndex < sess.questions.length - 1) {
      turnQuestionPage(sess.currentIndex + 1, 'next');
      return;
    }
    if (action === 'toggle-mobile-sheet') {
      var sb = DOM.main.querySelector('.zhs-sheet-sidebar');
      var bd = DOM.main.querySelector('.zhs-sheet-backdrop');
      if (sb) {
        var openNext = !sb.classList.contains('is-mobile-open');
        sb.classList.toggle('is-mobile-open', openNext);
        if (bd) bd.classList.toggle('is-mobile-open', openNext);
      }
      return;
    }
    if (action === 'close-mobile-sheet') {
      var sbC = DOM.main.querySelector('.zhs-sheet-sidebar');
      var bdC = DOM.main.querySelector('.zhs-sheet-backdrop');
      if (sbC) sbC.classList.remove('is-mobile-open');
      if (bdC) bdC.classList.remove('is-mobile-open');
      return;
    }
    if (action === 'jump-q' && sess) {
      var jIdx = Number(el.getAttribute('data-idx'));
      var sbJ = DOM.main.querySelector('.zhs-sheet-sidebar');
      var bdJ = DOM.main.querySelector('.zhs-sheet-backdrop');
      if (sbJ) sbJ.classList.remove('is-mobile-open');
      if (bdJ) bdJ.classList.remove('is-mobile-open');
      if (jIdx >= 0 && jIdx < sess.questions.length && jIdx !== sess.currentIndex) {
        turnQuestionPage(jIdx, jIdx > sess.currentIndex ? 'next' : 'prev');
      }
      return;
    }
    if (action === 'toggle-bookmark' && sess) {
      var qB = sess.questions[sess.currentIndex];
      var bm = STORAGE.toggleBookmark(qB.id);
      appState.justPoppedAction = 'bookmark';
      showToast(bm ? '已加入收藏夹' : '已取消收藏', 'info');
      renderAll();
      return;
    }
    if (action === 'toggle-flag' && sess) {
      var qF = sess.questions[sess.currentIndex];
      sess.flags[qF.id] = !sess.flags[qF.id];
      appState.justPoppedAction = 'flag';
      saveCurrentDraft();
      renderAll();
      return;
    }
    if (action === 'toggle-rubric' && sess) {
      var qRub = sess.questions[sess.currentIndex];
      var rIdx = Number(el.getAttribute('data-idx'));
      var stRub = STORAGE.getQuestionStat(qRub.id);
      var arrRub = (stRub && Array.isArray(stRub.codingChecked)) ? stRub.codingChecked.slice() : new Array((qRub.rubric || []).length).fill(false);
      arrRub[rIdx] = el.checked;
      STORAGE.setCodingStatus(qRub.id, '', sess.answers[qRub.id] || '', arrRub);
      return;
    }
    if (action === 'mark-coding' && sess) {
      var qCod = sess.questions[sess.currentIndex];
      var stVal = el.getAttribute('data-status');
      if (!sess.codingSelf) sess.codingSelf = {};
      sess.codingSelf[qCod.id] = stVal;
      STORAGE.setCodingStatus(qCod.id, stVal, sess.answers[qCod.id] || '');
      if (STORAGE.recordGamifyAnswer) {
        STORAGE.recordGamifyAnswer({
          isCodingMastered: stVal === 'mastered',
          partial: stVal === 'partial',
          isCorrect: stVal === 'mastered'
        });
      }
      if (window.ZHS_DELIGHT) {
        if (stVal === 'mastered') window.ZHS_DELIGHT.sfx.correct(3);
        window.ZHS_DELIGHT.evaluateAchievements({ fromAnswer: true });
      }
      showToast(stVal === 'mastered' ? '已标记为掌握' : (stVal === 'partial' ? '已标记为部分掌握' : '已标记为需复习并加入错题本'), 'success');
      renderAll();
      return;
    }
    if (action === 'reset-starter' && sess) {
      var qSt = sess.questions[sess.currentIndex];
      sess.answers[qSt.id] = qSt.starterCode || '';
      saveCurrentDraft();
      renderAll();
      showToast('已重置为模板代码', 'info');
      return;
    }
    if (action === 'toggle-ref-answer' && sess) {
      var qRef = sess.questions[sess.currentIndex];
      appState.refOpenMap[qRef.id] = !appState.refOpenMap[qRef.id];
      renderAll();
      return;
    }
    if (action === 'switch-ref-tab' && sess) {
      var qTab = sess.questions[sess.currentIndex];
      appState.refTabMap[qTab.id] = Number(el.getAttribute('data-idx')) || 0;
      renderAll();
      return;
    }
    if (action === 'copy-text') {
      var copyTxt = el.getAttribute('data-text') || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(copyTxt).then(function () {
          showToast('已复制到剪贴板', 'success');
        }).catch(function () {
          showToast('复制失败，请手动选择复制', 'error');
        });
      } else {
        var tmp = document.createElement('textarea');
        tmp.value = copyTxt;
        document.body.appendChild(tmp);
        tmp.select();
        try { document.execCommand('copy'); showToast('已复制到剪贴板', 'success'); }
        catch (err) { showToast('复制失败，请手动选择复制', 'error'); }
        document.body.removeChild(tmp);
      }
      return;
    }
    if (action === 'open-submit-modal') {
      openSubmitConfirmModal();
      return;
    }
    if (action === 'jump-first-unanswered' && sess) {
      var uIdx = Number(el.getAttribute('data-idx')) || 0;
      appState.pageTurnDir = uIdx === sess.currentIndex ? '' : (uIdx > sess.currentIndex ? 'next' : 'prev');
      sess.currentIndex = uIdx;
      closeModal();
      renderAll();
      return;
    }
    if (action === 'do-submit-exam') {
      finalizeExamSession(false);
      return;
    }
    if (action === 'exit-session') {
      if (sess && sess.returnReport) {
        appState.activeReport = sess.returnReport;
        appState.session = null;
        stopTimer();
        appState.view = 'report';
        renderAll();
      } else {
        navigateTo('hub');
      }
      return;
    }
    if (action === 'back-to-report' && sess && sess.returnReport) {
      appState.activeReport = sess.returnReport;
      appState.session = null;
      appState.view = 'report';
      renderAll();
      return;
    }

    // Report actions
    if (action === 'report-review' && appState.activeReport) {
      var rep = appState.activeReport;
      var rQs = (rep.questionIds || []).map(getQuestionById).filter(Boolean);
      createSession({
        mode: 'practice',
        readOnlyReview: true,
        title: rep.title + ' · 逐题解析',
        paperId: rep.paperId,
        questions: rQs,
        initialAnswers: rep.answers,
        initialResults: rep.results,
        draftKey: null,
        returnReport: rep
      });
      return;
    }
    if (action === 'report-retry-wrong' && appState.activeReport) {
      var repW = appState.activeReport;
      var wQs = (repW.questionIds || []).map(getQuestionById).filter(function (q) {
        if (!q) return false;
        var rr = repW.results[q.id];
        return rr && !rr.isCorrect && rr.status !== 'pending';
      });
      if (wQs.length === 0) {
        showToast('本次模考没有需要重做的错题！', 'info');
        return;
      }
      createSession({
        mode: 'practice',
        title: repW.title + ' · 错题重做',
        questions: wQs,
        draftKey: null
      });
      return;
    }

    // Drill actions
    if (action === 'drill-topic') {
      var tVal = el.getAttribute('data-val');
      var tIdx = appState.drill.topics.indexOf(tVal);
      if (tIdx === -1) appState.drill.topics.push(tVal);
      else appState.drill.topics.splice(tIdx, 1);
      renderDrill();
      return;
    }
    if (action === 'drill-type') {
      var yVal = el.getAttribute('data-val');
      var yIdx = appState.drill.types.indexOf(yVal);
      if (yIdx === -1) appState.drill.types.push(yVal);
      else appState.drill.types.splice(yIdx, 1);
      renderDrill();
      return;
    }
    if (action === 'drill-status') {
      appState.drill.status = el.getAttribute('data-val') || 'all';
      renderDrill();
      return;
    }
    if (action === 'drill-reset') {
      appState.drill = { topics: [], types: [], paperId: 'all', difficulty: 'all', status: 'all', shuffle: false };
      renderDrill();
      return;
    }
    if (action === 'drill-start') {
      var list = getDrillMatches();
      if (appState.drill.shuffle) list = shuffleArray(list);
      createSession({
        mode: 'practice',
        title: '专项突破（' + list.length + ' 题）',
        questions: list,
        draftKey: null
      });
      return;
    }

    // Wrong book actions
    if (action === 'wrong-tab') {
      appState.wrongTab = el.getAttribute('data-tab') || 'wrong';
      renderWrongBook();
      return;
    }
    if (action === 'view-wrong-exp') {
      openQuestionExpModal(el.getAttribute('data-qid'));
      return;
    }
    if (action === 'save-modal-note') {
      var qidNote = el.getAttribute('data-qid');
      var noteEl = document.getElementById('zhs-modal-note');
      STORAGE.saveNote(qidNote, noteEl ? noteEl.value : '');
      showToast('笔记已保存', 'success');
      if (appState.view === 'wrong') renderWrongBook();
      return;
    }
    if (action === 'retry-single-wrong') {
      var qSingle = getQuestionById(el.getAttribute('data-qid'));
      if (qSingle) {
        createSession({ mode: 'practice', title: '错题单题重练', questions: [qSingle], draftKey: null });
      }
      return;
    }
    if (action === 'retry-all-wrong') {
      var allList = getFilteredWrongList();
      createSession({
        mode: 'practice',
        title: (appState.wrongTab === 'wrong' ? '错题本重练' : '收藏夹练习') + '（' + allList.length + ' 题）',
        questions: allList,
        draftKey: null
      });
      return;
    }
    if (action === 'remove-wrong') {
      STORAGE.removeFromWrongBook(el.getAttribute('data-qid'));
      showToast('已移出错题本并标记为掌握', 'success');
      renderAll();
      return;
    }
    if (action === 'unbookmark') {
      STORAGE.toggleBookmark(el.getAttribute('data-qid'));
      showToast('已取消收藏', 'info');
      renderAll();
      return;
    }

    // Cheatsheet actions
    if (action === 'cheat-sec') {
      appState.cheatSection = el.getAttribute('data-val') || 'all';
      renderCheatsheet();
      return;
    }

    // AI Tutor actions
    if (action === 'toggle-ai-tutor') {
      if (window.ZHS_AI_TUTOR && typeof window.ZHS_AI_TUTOR.toggleDrawer === 'function') {
        window.ZHS_AI_TUTOR.toggleDrawer();
      }
      return;
    }
    if (action === 'ask-ai-current') {
      if (window.ZHS_AI_TUTOR && typeof window.ZHS_AI_TUTOR.openDrawer === 'function') {
        window.ZHS_AI_TUTOR.openDrawer();
      }
      return;
    }
  });

  // 键盘快捷键（在输入框/文本域内自动禁用）
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (window.ZHS_AI_TUTOR && typeof window.ZHS_AI_TUTOR.handleEscape === 'function' && window.ZHS_AI_TUTOR.isOpen()) {
        if (window.ZHS_AI_TUTOR.handleEscape()) return;
      }
      if (DOM.modalRoot.innerHTML) {
        closeModal();
        return;
      }
    }
    var tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) {
      return;
    }
    if (DOM.modalRoot.innerHTML) return;

    var sess = appState.session;
    if (!sess || (appState.view !== 'practice' && appState.view !== 'exam')) return;

    if (e.key === 'ArrowLeft') {
      if (sess.currentIndex > 0) {
        e.preventDefault();
        turnQuestionPage(sess.currentIndex - 1, 'prev');
      }
      return;
    }
    if (e.key === 'ArrowRight') {
      if (sess.currentIndex < sess.questions.length - 1) {
        e.preventDefault();
        turnQuestionPage(sess.currentIndex + 1, 'next');
      }
      return;
    }

    var q = sess.questions[sess.currentIndex];
    if (!q || sess.readOnlyReview) return;

    if (q.type === 'single' && !(sess.mode === 'practice' && sess.submitted[q.id])) {
      var upper = e.key.toUpperCase();
      var mapNum = { '1': 'A', '2': 'B', '3': 'C', '4': 'D' };
      var chosen = mapNum[upper] || (['A', 'B', 'C', 'D'].indexOf(upper) !== -1 ? upper : '');
      if (chosen) {
        e.preventDefault();
        sess.answers[q.id] = chosen;
        if (sess.mode === 'practice') {
          submitCurrentQuestion();
        } else {
          saveCurrentDraft();
          renderAll();
        }
        return;
      }
    }

    if (e.key === 'Enter' && sess.mode === 'practice' && !sess.submitted[q.id] && q.type !== 'coding') {
      e.preventDefault();
      submitCurrentQuestion();
    }
  });

  // ==================== AI Tutor Context Bridge ====================

  function getCurrentContext() {
    if (appState.modalQuestionId) {
      var mq = getQuestionById(appState.modalQuestionId);
      if (mq) {
        var mst = STORAGE.getQuestionStat(mq.id);
        return {
          view: 'modal',
          mode: 'review',
          readOnlyReview: true,
          question: mq,
          userAnswer: mst ? mst.lastAnswer : '',
          result: null
        };
      }
    }
    var sess = appState.session;
    if (sess && (appState.view === 'practice' || appState.view === 'exam')) {
      var q = sess.questions[sess.currentIndex] || null;
      return {
        view: appState.view,
        mode: sess.mode,
        readOnlyReview: Boolean(sess.readOnlyReview),
        question: q,
        userAnswer: q ? sess.answers[q.id] : '',
        result: q ? (sess.results[q.id] || null) : null
      };
    }
    return {
      view: appState.view,
      mode: appState.view,
      readOnlyReview: false,
      question: null,
      userAnswer: '',
      result: null
    };
  }

  function refreshNoteField(qid, mergedNote) {
    var sess = appState.session;
    if (sess && sess.questions && sess.questions[sess.currentIndex] && sess.questions[sess.currentIndex].id === qid) {
      var ta = document.getElementById('zhs-note-input');
      if (ta) ta.value = mergedNote;
    }
    if (appState.modalQuestionId === qid) {
      var mta = document.getElementById('zhs-modal-note');
      if (mta) mta.value = mergedNote;
    }
  }

  window.ZHS_APP_CONTEXT = {
    getCurrentContext: getCurrentContext,
    showToast: showToast,
    refreshNoteField: refreshNoteField
  };

  // 轻量聚光灯追踪 + 首页卡片极克制 3D 微倾视差（不对做题卡片倾斜）
  var activeTiltCard = null;
  if (DOM.main) {
    DOM.main.addEventListener('mousemove', function (e) {
      var target = e.target && e.target.closest ? e.target.closest('.zhs-paper-card, .zhs-index-item') : null;
      if (activeTiltCard && activeTiltCard !== target) {
        activeTiltCard.style.transform = '';
        activeTiltCard = null;
      }
      if (!target) return;
      var rect = target.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      target.style.setProperty('--mx', x.toFixed(1) + 'px');
      target.style.setProperty('--my', y.toFixed(1) + 'px');

      var prefs = STORAGE.getPrefs ? STORAGE.getPrefs() : { tilt: true };
      var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var isCoarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      if (prefs.tilt && !reduced && !isCoarse && rect.width > 0 && rect.height > 0) {
        var px = (x / rect.width) - 0.5;
        var py = (y / rect.height) - 0.5;
        var rotY = (px * 6).toFixed(2);
        var rotX = (-py * 6).toFixed(2);
        target.style.transform = 'perspective(900px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateY(-2px)';
        activeTiltCard = target;
      }
    });
    DOM.main.addEventListener('mouseleave', function () {
      if (activeTiltCard) {
        activeTiltCard.style.transform = '';
        activeTiltCard = null;
      }
    });
  }

  // iPhone 左右滑屏切题手势（避开代码块横向滚动、输入控件与文字选中）
  if (DOM.main) {
    var swipeStart = null;
    DOM.main.addEventListener('touchstart', function (e) {
      if (!e.touches || e.touches.length !== 1) { swipeStart = null; return; }
      var sess = appState.session;
      if (!sess || (appState.view !== 'practice' && appState.view !== 'exam')) { swipeStart = null; return; }
      var t = e.target;
      if (!t || !t.closest || !t.closest('.zhs-question-card')) { swipeStart = null; return; }
      if (t.closest('.zhs-code-body, input, textarea, select, .zhs-code-editor')) { swipeStart = null; return; }
      swipeStart = { x: e.touches[0].clientX, y: e.touches[0].clientY, time: Date.now() };
    }, { passive: true });
    DOM.main.addEventListener('touchend', function (e) {
      if (!swipeStart || !e.changedTouches || e.changedTouches.length !== 1) { swipeStart = null; return; }
      var sel = window.getSelection ? window.getSelection() : null;
      if (sel && !sel.isCollapsed && String(sel.toString() || '').trim().length > 0) {
        swipeStart = null;
        return;
      }
      var dx = e.changedTouches[0].clientX - swipeStart.x;
      var dy = e.changedTouches[0].clientY - swipeStart.y;
      var dt = Date.now() - swipeStart.time;
      swipeStart = null;
      if (dt > 700 || Math.abs(dx) < 64 || Math.abs(dx) < Math.abs(dy) * 1.8) return;
      var sess = appState.session;
      if (!sess) return;
      if (dx < 0 && sess.currentIndex < sess.questions.length - 1) {
        turnQuestionPage(sess.currentIndex + 1, 'next');
      } else if (dx > 0 && sess.currentIndex > 0) {
        turnQuestionPage(sess.currentIndex - 1, 'prev');
      }
    }, { passive: true });
  }

  // ==================== Boot ====================

  function init() {
    applyTheme(STORAGE.getTheme());
    renderAll();
    if (window.ZHS_DELIGHT && window.ZHS_DELIGHT.particles) {
      window.ZHS_DELIGHT.particles.init();
    }
  }

  init();
})();

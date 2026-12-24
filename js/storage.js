/**
 * 智慧树风格 · 南理工 C++ 期末复习刷题网站
 * js/storage.js — 安全 localStorage 持久化（含内存降级、导入导出校验）
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'zhs_njust_cpp_v1';
  var SCHEMA_VERSION = 1;
  var MAX_SESSIONS = 50;

  var memoryFallback = null;
  var cachedState = null;

  function createDefaultPrefs() {
    return {
      sound: true,
      particles: true,
      tilt: true
    };
  }

  function createDefaultGamify() {
    return {
      xp: 0,
      currentStreak: 0,
      bestStreak: 0,
      lineTraceCount: 0,
      dailyActivity: {},
      unlockedAchievements: {}
    };
  }

  function getLocalDateKey(ts) {
    var d = ts ? new Date(ts) : new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function createDefaultState() {
    return {
      version: SCHEMA_VERSION,
      themeVersion: 2,
      theme: 'dark',
      prefs: createDefaultPrefs(),
      gamify: createDefaultGamify(),
      stats: {},
      sessions: [],
      drafts: {}
    };
  }

  function isPlainObject(val) {
    return val !== null && typeof val === 'object' && !Array.isArray(val);
  }

  function canUseLocalStorage() {
    try {
      var testKey = '__zhs_ls_test__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      return false;
    }
  }

  var lsAvailable = canUseLocalStorage();

  function sanitizeStat(raw) {
    if (!isPlainObject(raw)) return null;
    var validStatuses = {
      correct: true,
      wrong: true,
      mastered: true,
      review: true,
      partial: true
    };
    var cleaned = {
      attempts: Math.max(0, Number(raw.attempts) || 0),
      correctCount: Math.max(0, Number(raw.correctCount) || 0),
      wrongCount: Math.max(0, Number(raw.wrongCount) || 0),
      lastStatus: validStatuses[raw.lastStatus] ? raw.lastStatus : '',
      lastAnswer: raw.lastAnswer !== undefined ? raw.lastAnswer : '',
      lastTime: Number(raw.lastTime) || 0,
      bookmarked: Boolean(raw.bookmarked),
      note: typeof raw.note === 'string' ? raw.note : '',
      inWrongBook: Boolean(raw.inWrongBook)
    };
    if (Array.isArray(raw.codingChecked)) {
      cleaned.codingChecked = raw.codingChecked.map(Boolean);
    }
    return cleaned;
  }

  function sanitizeSession(raw) {
    if (!isPlainObject(raw) || !raw.id) return null;
    return {
      id: String(raw.id),
      mode: typeof raw.mode === 'string' ? raw.mode : 'exam',
      title: typeof raw.title === 'string' ? raw.title : '练习记录',
      paperId: raw.paperId ? String(raw.paperId) : null,
      score: Number(raw.score) || 0,
      maxScore: Number(raw.maxScore) || 0,
      correctCount: Math.max(0, Number(raw.correctCount) || 0),
      totalCount: Math.max(0, Number(raw.totalCount) || 0),
      durationSec: Math.max(0, Number(raw.durationSec) || 0),
      timestamp: Number(raw.timestamp) || Date.now(),
      questionIds: Array.isArray(raw.questionIds) ? raw.questionIds.map(String) : [],
      answers: isPlainObject(raw.answers) ? raw.answers : {},
      results: isPlainObject(raw.results) ? raw.results : {}
    };
  }

  function sanitizeDraft(raw) {
    if (!isPlainObject(raw)) return null;
    return {
      mode: typeof raw.mode === 'string' ? raw.mode : 'practice',
      title: typeof raw.title === 'string' ? raw.title : '',
      paperId: raw.paperId ? String(raw.paperId) : null,
      questionIds: Array.isArray(raw.questionIds) ? raw.questionIds.map(String) : [],
      answers: isPlainObject(raw.answers) ? raw.answers : {},
      submitted: isPlainObject(raw.submitted) ? raw.submitted : {},
      flags: isPlainObject(raw.flags) ? raw.flags : {},
      currentIndex: Math.max(0, Number(raw.currentIndex) || 0),
      remainingSec: typeof raw.remainingSec === 'number' ? raw.remainingSec : null,
      elapsedSec: Math.max(0, Number(raw.elapsedSec) || 0),
      updatedAt: Number(raw.updatedAt) || Date.now()
    };
  }

  function sanitizeState(raw) {
    var base = createDefaultState();
    if (!isPlainObject(raw)) return base;

    if (raw.themeVersion !== 2) {
      base.theme = 'dark';
      base.themeVersion = 2;
    } else {
      base.theme = raw.theme === 'light' ? 'light' : 'dark';
      base.themeVersion = 2;
    }

    if (isPlainObject(raw.prefs)) {
      base.prefs = {
        sound: raw.prefs.sound !== false,
        particles: raw.prefs.particles !== false,
        tilt: raw.prefs.tilt !== false
      };
    }

    if (isPlainObject(raw.gamify)) {
      var g = raw.gamify;
      var cleanedDaily = {};
      if (isPlainObject(g.dailyActivity)) {
        Object.keys(g.dailyActivity).forEach(function (k) {
          var v = Math.max(0, Number(g.dailyActivity[k]) || 0);
          if (v > 0 && /^\d{4}-\d{2}-\d{2}$/.test(k)) {
            cleanedDaily[k] = v;
          }
        });
      }
      var cleanedAch = {};
      if (isPlainObject(g.unlockedAchievements)) {
        Object.keys(g.unlockedAchievements).forEach(function (id) {
          if (g.unlockedAchievements[id]) {
            cleanedAch[id] = Number(g.unlockedAchievements[id]) || Date.now();
          }
        });
      }
      base.gamify = {
        xp: Math.max(0, Number(g.xp) || 0),
        currentStreak: Math.max(0, Number(g.currentStreak) || 0),
        bestStreak: Math.max(0, Number(g.bestStreak) || 0),
        lineTraceCount: Math.max(0, Number(g.lineTraceCount) || 0),
        dailyActivity: cleanedDaily,
        unlockedAchievements: cleanedAch
      };
    }

    if (isPlainObject(raw.stats)) {
      Object.keys(raw.stats).forEach(function (qid) {
        var st = sanitizeStat(raw.stats[qid]);
        if (st) base.stats[qid] = st;
      });
    }

    if (Array.isArray(raw.sessions)) {
      raw.sessions.forEach(function (s) {
        var cs = sanitizeSession(s);
        if (cs) base.sessions.push(cs);
      });
      if (base.sessions.length > MAX_SESSIONS) {
        base.sessions = base.sessions.slice(0, MAX_SESSIONS);
      }
    }

    if (isPlainObject(raw.drafts)) {
      Object.keys(raw.drafts).forEach(function (key) {
        var cd = sanitizeDraft(raw.drafts[key]);
        if (cd) base.drafts[key] = cd;
      });
    }

    return base;
  }

  function load() {
    var rawText = null;
    if (lsAvailable) {
      try {
        rawText = window.localStorage.getItem(STORAGE_KEY);
      } catch (e) {
        lsAvailable = false;
      }
    }
    if (rawText === null && memoryFallback !== null) {
      rawText = memoryFallback;
    }
    if (!rawText) {
      cachedState = createDefaultState();
      return cachedState;
    }
    try {
      var parsed = JSON.parse(rawText);
      cachedState = sanitizeState(parsed);
    } catch (e) {
      cachedState = createDefaultState();
    }
    return cachedState;
  }

  function save(nextState) {
    if (nextState) {
      cachedState = nextState;
    } else if (!cachedState) {
      cachedState = createDefaultState();
    }
    var serialized = JSON.stringify(cachedState);
    if (lsAvailable) {
      try {
        window.localStorage.setItem(STORAGE_KEY, serialized);
        return true;
      } catch (e) {
        // Storage quota exceeded or blocked — fallback to memory
        lsAvailable = false;
      }
    }
    memoryFallback = serialized;
    return false;
  }

  function getState() {
    if (!cachedState) return load();
    return cachedState;
  }

  function ensureStat(qid) {
    var state = getState();
    if (!state.stats[qid]) {
      state.stats[qid] = {
        attempts: 0,
        correctCount: 0,
        wrongCount: 0,
        lastStatus: '',
        lastAnswer: '',
        lastTime: 0,
        bookmarked: false,
        note: '',
        inWrongBook: false
      };
    }
    return state.stats[qid];
  }

  function getQuestionStat(qid) {
    var state = getState();
    return state.stats[qid] || null;
  }

  function getTheme() {
    return getState().theme === 'light' ? 'light' : 'dark';
  }

  function setTheme(theme) {
    var state = getState();
    state.themeVersion = 2;
    state.theme = theme === 'light' ? 'light' : 'dark';
    save(state);
    return state.theme;
  }

  function ensureGamify() {
    var state = getState();
    if (!isPlainObject(state.gamify)) {
      state.gamify = createDefaultGamify();
    }
    if (!isPlainObject(state.gamify.dailyActivity)) state.gamify.dailyActivity = {};
    if (!isPlainObject(state.gamify.unlockedAchievements)) state.gamify.unlockedAchievements = {};
    return state.gamify;
  }

  function getPrefs() {
    var state = getState();
    if (!isPlainObject(state.prefs)) {
      state.prefs = createDefaultPrefs();
    }
    return {
      sound: state.prefs.sound !== false,
      particles: state.prefs.particles !== false,
      tilt: state.prefs.tilt !== false
    };
  }

  function setPref(key, val) {
    if (key !== 'sound' && key !== 'particles' && key !== 'tilt') return getPrefs();
    var state = getState();
    if (!isPlainObject(state.prefs)) state.prefs = createDefaultPrefs();
    state.prefs[key] = Boolean(val);
    save(state);
    return getPrefs();
  }

  function getGamify() {
    return ensureGamify();
  }

  function bumpDailyActivity() {
    var g = ensureGamify();
    var key = getLocalDateKey();
    g.dailyActivity[key] = (Number(g.dailyActivity[key]) || 0) + 1;
  }

  function recordGamifyAnswer(opts) {
    var o = opts || {};
    var g = ensureGamify();
    var gained = 0;
    if (o.isCodingMastered) {
      g.currentStreak += 1;
      g.bestStreak = Math.max(g.bestStreak, g.currentStreak);
      gained = 25;
    } else if (o.isCorrect) {
      g.currentStreak += 1;
      g.bestStreak = Math.max(g.bestStreak, g.currentStreak);
      gained = 12 + Math.min(g.currentStreak, 10) * 2;
    } else if (o.partial) {
      gained = 6;
    } else {
      g.currentStreak = 0;
      gained = 2;
    }
    g.xp += gained;
    save();
    return { gainedXp: gained, currentStreak: g.currentStreak, bestStreak: g.bestStreak, xp: g.xp };
  }

  function recordGamifyExam(scorePct) {
    var g = ensureGamify();
    var bonus = (Number(scorePct) || 0) >= 85 ? 20 : 0;
    var gained = 30 + bonus;
    g.xp += gained;
    save();
    return { gainedXp: gained, xp: g.xp };
  }

  function incrementLineTrace() {
    var g = ensureGamify();
    g.lineTraceCount = (Number(g.lineTraceCount) || 0) + 1;
    save();
    return g.lineTraceCount;
  }

  function unlockAchievement(id) {
    if (!id) return false;
    var g = ensureGamify();
    if (g.unlockedAchievements[id]) return false;
    g.unlockedAchievements[id] = Date.now();
    save();
    return true;
  }

  function recordAttempt(qid, isCorrect, answer, statusOverride) {
    if (!qid) return null;
    var st = ensureStat(qid);
    st.attempts += 1;
    st.lastTime = Date.now();
    st.lastAnswer = answer;

    if (isCorrect) {
      st.correctCount += 1;
      st.lastStatus = statusOverride || 'correct';
    } else {
      st.wrongCount += 1;
      st.lastStatus = statusOverride || 'wrong';
      st.inWrongBook = true;
    }

    bumpDailyActivity();
    save();
    return st;
  }

  function setCodingStatus(qid, status, code, checkedRubric) {
    if (!qid) return null;
    var st = ensureStat(qid);
    if (Array.isArray(checkedRubric)) {
      st.codingChecked = checkedRubric.map(Boolean);
    }
    if (typeof code === 'string') {
      st.lastAnswer = code;
    }
    if (status === 'mastered' || status === 'review' || status === 'partial') {
      if (st.lastStatus !== status) {
        st.attempts += 1;
        if (status === 'mastered') {
          st.correctCount += 1;
          st.inWrongBook = false;
        } else {
          st.wrongCount += 1;
          st.inWrongBook = true;
        }
        bumpDailyActivity();
      }
      st.lastStatus = status;
      st.lastTime = Date.now();
    }
    save();
    return st;
  }

  function toggleBookmark(qid) {
    if (!qid) return false;
    var st = ensureStat(qid);
    st.bookmarked = !st.bookmarked;
    save();
    return st.bookmarked;
  }

  function removeFromWrongBook(qid) {
    if (!qid) return null;
    var st = ensureStat(qid);
    st.inWrongBook = false;
    if (st.lastStatus === 'wrong' || st.lastStatus === 'review') {
      st.lastStatus = 'mastered';
    }
    st.lastTime = Date.now();
    save();
    return st;
  }

  function addToWrongBook(qid) {
    if (!qid) return null;
    var st = ensureStat(qid);
    st.inWrongBook = true;
    save();
    return st;
  }

  function saveNote(qid, note) {
    if (!qid) return null;
    var st = ensureStat(qid);
    st.note = typeof note === 'string' ? note : '';
    st.lastTime = st.lastTime || Date.now();
    save();
    return st;
  }

  function saveDraft(sessionKey, draft) {
    if (!sessionKey || !isPlainObject(draft)) return null;
    var state = getState();
    var cleaned = sanitizeDraft(Object.assign({}, draft, { updatedAt: Date.now() }));
    if (cleaned) {
      state.drafts[sessionKey] = cleaned;
      save(state);
    }
    return cleaned;
  }

  function getDraft(sessionKey) {
    var state = getState();
    return state.drafts[sessionKey] || null;
  }

  function deleteDraft(sessionKey) {
    var state = getState();
    if (state.drafts[sessionKey]) {
      delete state.drafts[sessionKey];
      save(state);
    }
  }

  function addSession(session) {
    var cleaned = sanitizeSession(session);
    if (!cleaned) return null;
    var state = getState();
    state.sessions.unshift(cleaned);
    if (state.sessions.length > MAX_SESSIONS) {
      state.sessions = state.sessions.slice(0, MAX_SESSIONS);
    }
    save(state);
    return cleaned;
  }

  function getSessions() {
    return getState().sessions.slice();
  }

  function getSummary(allQuestions) {
    var list = Array.isArray(allQuestions) ? allQuestions : [];
    var stats = getState().stats;
    var attemptedCount = 0;
    var totalAttempts = 0;
    var totalCorrect = 0;
    var totalWrong = 0;
    var wrongBookCount = 0;
    var masteredCount = 0;
    var bookmarkedCount = 0;
    var noteCount = 0;

    list.forEach(function (q) {
      var st = stats[q.id];
      if (!st) return;
      if (st.attempts > 0 || st.lastStatus) attemptedCount += 1;
      totalAttempts += st.attempts || 0;
      totalCorrect += st.correctCount || 0;
      totalWrong += st.wrongCount || 0;
      if (st.inWrongBook) wrongBookCount += 1;
      if (st.lastStatus === 'correct' || st.lastStatus === 'mastered') masteredCount += 1;
      if (st.bookmarked) bookmarkedCount += 1;
      if (st.note && st.note.trim().length > 0) noteCount += 1;
    });

    var accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

    return {
      totalQuestions: list.length,
      attemptedCount: attemptedCount,
      totalAttempts: totalAttempts,
      totalCorrect: totalCorrect,
      totalWrong: totalWrong,
      accuracy: accuracy,
      wrongBookCount: wrongBookCount,
      masteredCount: masteredCount,
      bookmarkedCount: bookmarkedCount,
      noteCount: noteCount
    };
  }

  function getPaperProgress(paperId, allQuestions) {
    var stats = getState().stats;
    var qs = (Array.isArray(allQuestions) ? allQuestions : []).filter(function (q) {
      return q.paperId === paperId;
    });
    var attempted = 0;
    var mastered = 0;
    var wrong = 0;

    qs.forEach(function (q) {
      var st = stats[q.id];
      if (!st) return;
      if (st.attempts > 0 || st.lastStatus) attempted += 1;
      if (st.lastStatus === 'correct' || st.lastStatus === 'mastered') mastered += 1;
      if (st.inWrongBook) wrong += 1;
    });

    var total = qs.length;
    var pct = total > 0 ? Math.round((attempted / total) * 100) : 0;
    return {
      total: total,
      attempted: attempted,
      mastered: mastered,
      wrong: wrong,
      pct: pct
    };
  }

  function exportJSON() {
    var payload = {
      app: STORAGE_KEY,
      version: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      data: getState()
    };
    return JSON.stringify(payload, null, 2);
  }

  function importJSON(raw, mode) {
    var parsed;
    if (typeof raw === 'string') {
      try {
        parsed = JSON.parse(raw);
      } catch (e) {
        return { ok: false, error: 'JSON 格式错误，无法解析。' };
      }
    } else if (isPlainObject(raw)) {
      parsed = raw;
    } else {
      return { ok: false, error: '导入内容为空或格式无效。' };
    }

    var candidate = parsed;
    if (isPlainObject(parsed.data) && parsed.app === STORAGE_KEY) {
      candidate = parsed.data;
    } else if (isPlainObject(parsed.data) && (isPlainObject(parsed.data.stats) || Array.isArray(parsed.data.sessions))) {
      candidate = parsed.data;
    }

    if (!isPlainObject(candidate)) {
      return { ok: false, error: '数据结构不符合要求。' };
    }
    if (
      !isPlainObject(candidate.stats) &&
      !Array.isArray(candidate.sessions) &&
      !isPlainObject(candidate.drafts)
    ) {
      return { ok: false, error: '未找到有效的学习记录字段（stats / sessions / drafts）。' };
    }

    var incoming = sanitizeState(candidate);

    if (mode === 'replace') {
      cachedState = incoming;
      save(cachedState);
    } else {
      var current = getState();
      // Merge stats: keep higher attempts / latest timestamp, union bookmark/notes
      Object.keys(incoming.stats).forEach(function (qid) {
        var inc = incoming.stats[qid];
        var cur = current.stats[qid];
        if (!cur) {
          current.stats[qid] = inc;
          return;
        }
        var useInc = (inc.lastTime || 0) >= (cur.lastTime || 0);
        current.stats[qid] = {
          attempts: Math.max(cur.attempts, inc.attempts),
          correctCount: Math.max(cur.correctCount, inc.correctCount),
          wrongCount: Math.max(cur.wrongCount, inc.wrongCount),
          lastStatus: useInc ? (inc.lastStatus || cur.lastStatus) : (cur.lastStatus || inc.lastStatus),
          lastAnswer: useInc ? (inc.lastAnswer !== '' ? inc.lastAnswer : cur.lastAnswer) : (cur.lastAnswer !== '' ? cur.lastAnswer : inc.lastAnswer),
          lastTime: Math.max(cur.lastTime, inc.lastTime),
          bookmarked: cur.bookmarked || inc.bookmarked,
          note: (useInc ? inc.note : cur.note) || cur.note || inc.note,
          inWrongBook: useInc ? inc.inWrongBook : cur.inWrongBook,
          codingChecked: useInc ? (inc.codingChecked || cur.codingChecked) : (cur.codingChecked || inc.codingChecked)
        };
      });

      // Merge sessions by id
      var seenIds = {};
      current.sessions.forEach(function (s) { seenIds[s.id] = true; });
      incoming.sessions.forEach(function (s) {
        if (!seenIds[s.id]) {
          current.sessions.push(s);
          seenIds[s.id] = true;
        }
      });
      current.sessions.sort(function (a, b) { return (b.timestamp || 0) - (a.timestamp || 0); });
      if (current.sessions.length > MAX_SESSIONS) {
        current.sessions = current.sessions.slice(0, MAX_SESSIONS);
      }

      // Merge drafts by updatedAt
      Object.keys(incoming.drafts).forEach(function (key) {
        var incD = incoming.drafts[key];
        var curD = current.drafts[key];
        if (!curD || (incD.updatedAt || 0) > (curD.updatedAt || 0)) {
          current.drafts[key] = incD;
        }
      });

      // Merge gamify progress safely
      if (!isPlainObject(current.gamify)) current.gamify = createDefaultGamify();
      var incG = incoming.gamify || createDefaultGamify();
      current.gamify.xp = Math.max(Number(current.gamify.xp) || 0, Number(incG.xp) || 0);
      current.gamify.bestStreak = Math.max(Number(current.gamify.bestStreak) || 0, Number(incG.bestStreak) || 0);
      current.gamify.lineTraceCount = Math.max(Number(current.gamify.lineTraceCount) || 0, Number(incG.lineTraceCount) || 0);
      if (isPlainObject(incG.dailyActivity)) {
        if (!isPlainObject(current.gamify.dailyActivity)) current.gamify.dailyActivity = {};
        Object.keys(incG.dailyActivity).forEach(function (dk) {
          current.gamify.dailyActivity[dk] = Math.max(
            Number(current.gamify.dailyActivity[dk]) || 0,
            Number(incG.dailyActivity[dk]) || 0
          );
        });
      }
      if (isPlainObject(incG.unlockedAchievements)) {
        if (!isPlainObject(current.gamify.unlockedAchievements)) current.gamify.unlockedAchievements = {};
        Object.keys(incG.unlockedAchievements).forEach(function (aid) {
          if (!current.gamify.unlockedAchievements[aid]) {
            current.gamify.unlockedAchievements[aid] = incG.unlockedAchievements[aid];
          }
        });
      }

      save(current);
    }

    return {
      ok: true,
      mode: mode === 'replace' ? 'replace' : 'merge',
      statCount: Object.keys(incoming.stats).length,
      sessionCount: incoming.sessions.length
    };
  }

  function resetAll() {
    var theme = getTheme();
    var prefs = getPrefs();
    cachedState = createDefaultState();
    cachedState.theme = theme;
    cachedState.prefs = prefs;
    save(cachedState);
    return cachedState;
  }

  function isPersistent() {
    return lsAvailable;
  }

  load();

  window.ZHS_STORAGE = {
    STORAGE_KEY: STORAGE_KEY,
    load: load,
    save: save,
    getState: getState,
    getTheme: getTheme,
    setTheme: setTheme,
    getPrefs: getPrefs,
    setPref: setPref,
    getGamify: getGamify,
    getLocalDateKey: getLocalDateKey,
    recordGamifyAnswer: recordGamifyAnswer,
    recordGamifyExam: recordGamifyExam,
    incrementLineTrace: incrementLineTrace,
    unlockAchievement: unlockAchievement,
    getQuestionStat: getQuestionStat,
    recordAttempt: recordAttempt,
    setCodingStatus: setCodingStatus,
    toggleBookmark: toggleBookmark,
    removeFromWrongBook: removeFromWrongBook,
    addToWrongBook: addToWrongBook,
    saveNote: saveNote,
    saveDraft: saveDraft,
    getDraft: getDraft,
    deleteDraft: deleteDraft,
    addSession: addSession,
    getSessions: getSessions,
    getSummary: getSummary,
    getPaperProgress: getPaperProgress,
    exportJSON: exportJSON,
    importJSON: importJSON,
    resetAll: resetAll,
    isPersistent: isPersistent
  };
})();

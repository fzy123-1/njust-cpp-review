/**
 * 智慧树风格 · 南理工 C++ 期末复习刷题网站
 * js/ai-tutor.js — 划词即问 AI 解答助教（默认适配 Google Gemini OpenAI 兼容端点）
 *
 * 隐私说明：API Key 仅保存在独立的 localStorage key（zhs_njust_cpp_ai_cfg_v1），
 * 不会写入 ZHS_STORAGE 学习进度，导出备份 JSON 时绝不包含 API Key。
 */
(function () {
  'use strict';

  var CFG_KEY = 'zhs_njust_cpp_ai_cfg_v1';

  var PRESETS = {
    gemini: {
      id: 'gemini',
      name: 'Google Gemini（推荐）',
      baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai/',
      model: 'gemini-4-hydrogen',
      models: ['gemini-4-hydrogen', 'gemini-3.5-flash-lite', 'gemini-3.8-flash'],
      needsKey: true,
      tip: '可在 Google AI Studio 免费申请 AIza... 密钥，或设置环境变量 GEMINI_API_KEY。'
    },
    deepseek: {
      id: 'deepseek',
      name: 'DeepSeek',
      baseUrl: 'https://api.deepseek.com/v1',
      model: 'deepseek-chat',
      models: ['deepseek-chat', 'deepseek-reasoner'],
      needsKey: true,
      tip: '使用 DeepSeek 开放平台 API Key，夜间与周末通常有半价优惠。'
    },
    dashscope: {
      id: 'dashscope',
      name: '阿里云百炼 (Qwen)',
      baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
      model: 'qwen-plus',
      models: ['qwen-plus', 'qwen-turbo', 'qwen-max'],
      needsKey: true,
      tip: '使用阿里云百炼 DashScope 兼容模式 API Key。'
    },
    ollama: {
      id: 'ollama',
      name: '本地 Ollama',
      baseUrl: 'http://127.0.0.1:11434/v1',
      model: 'qwen2.5-coder:7b',
      models: ['qwen2.5-coder:7b', 'qwen2.5:7b'],
      needsKey: false,
      tip: '本地离线模型无需 API Key；请确保 Ollama 服务已启动。'
    },
    custom: {
      id: 'custom',
      name: '自定义 OpenAI 兼容',
      baseUrl: '',
      model: '',
      models: [],
      needsKey: true,
      tip: '填入任意兼容 /chat/completions 的接口 Base URL、模型名与密钥。'
    }
  };

  var QUICK_PROMPTS = [
    { label: '逐行追踪变量', text: '请逐行追踪这道题代码的执行过程，列出每一步关键变量（或指针指向）的变化。' },
    { label: '为什么我选错了', text: '请结合我当前的作答，指出我错在哪一步逻辑或概念上，以及正确的判断方法。' },
    { label: '拆解指针/语法', text: '请用通俗直观的方式拆解这道题里最关键的 C++ 指针/语法规则，避免跳步。' },
    { label: '出道同考点变式题', text: '请围绕这道题的同一核心考点，出一道难度相当的南理工期末风格变式题（先不给答案）。' }
  ];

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

  var state = {
    open: false,
    settingsOpen: false,
    config: loadConfig(),
    proxyAvailable: false,
    proxyVersion: 0,
    proxyStreaming: false,
    hasEnvGeminiKey: false,
    proxyChecked: false,
    dismissedModelTip: false,
    // 按题目隔离的会话记录：{ [ctxKey]: [{ role, content, quote?, meta?, error?, needsConfig?, streaming?, statusText? }] }
    chatsByContextKey: {},
    currentCtxKey: 'global',
    quotedText: '',
    inputDraft: '',
    isLoading: false,
    loadingTimerId: null,
    loadingStartedAt: 0,
    abortCtrl: null,
    abortReason: '',
    // 浮动划词按钮当前选中的文本
    pendingSelection: ''
  };

  var rootEl = null;
  var floatEl = null;
  var drawerEl = null;
  var backdropEl = null;
  var settingsModalEl = null;

  // ==================== Config Storage ====================

  function createDefaultConfig() {
    return {
      provider: 'gemini',
      baseUrl: PRESETS.gemini.baseUrl,
      model: PRESETS.gemini.model,
      apiKey: '',
      tutorMode: false,
      attachContext: true,
      autoFallback: true,
      reasoningEffort: 'low'
    };
  }

  function loadConfig() {
    var def = createDefaultConfig();
    try {
      var raw = window.localStorage.getItem(CFG_KEY);
      if (!raw) return def;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return def;
      var provider = PRESETS[parsed.provider] ? parsed.provider : 'gemini';
      var eff = parsed.reasoningEffort;
      if (eff !== 'low' && eff !== 'medium' && eff !== 'high') eff = 'low';
      return {
        provider: provider,
        baseUrl: typeof parsed.baseUrl === 'string' ? parsed.baseUrl : PRESETS[provider].baseUrl,
        model: typeof parsed.model === 'string' ? parsed.model : PRESETS[provider].model,
        apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey : '',
        tutorMode: Boolean(parsed.tutorMode),
        attachContext: parsed.attachContext !== false,
        autoFallback: parsed.autoFallback !== false,
        reasoningEffort: eff
      };
    } catch (e) {
      return def;
    }
  }

  function saveConfig(next) {
    state.config = Object.assign({}, state.config, next || {});
    try {
      window.localStorage.setItem(CFG_KEY, JSON.stringify(state.config));
    } catch (e) {
      // Ignore storage failures
    }
  }

  // ==================== Utilities ====================

  function esc(str) {
    return HL.escapeHtml(str);
  }

  function toast(msg, type) {
    if (window.ZHS_APP_CONTEXT && typeof window.ZHS_APP_CONTEXT.showToast === 'function') {
      window.ZHS_APP_CONTEXT.showToast(msg, type || 'info');
    }
  }

  function getAppContext() {
    if (window.ZHS_APP_CONTEXT && typeof window.ZHS_APP_CONTEXT.getCurrentContext === 'function') {
      return window.ZHS_APP_CONTEXT.getCurrentContext() || { view: 'hub', mode: 'hub', readOnlyReview: false, question: null };
    }
    return { view: 'hub', mode: 'hub', readOnlyReview: false, question: null };
  }

  function getContextKey(ctx) {
    if (ctx && ctx.question && ctx.question.id) {
      return 'q:' + ctx.question.id;
    }
    return 'global';
  }

  function getMessages(ctxKey) {
    var k = ctxKey || state.currentCtxKey;
    if (!state.chatsByContextKey[k]) {
      state.chatsByContextKey[k] = [];
    }
    return state.chatsByContextKey[k];
  }

  function buildChatEndpoint(baseUrl) {
    var u = String(baseUrl || '').trim().replace(/\/+$/, '');
    if (!u) return '';
    return /\/chat\/completions$/i.test(u) ? u : (u + '/chat/completions');
  }

  function isGeminiBaseUrl(url) {
    return /generativelanguage\.googleapis\.com/i.test(String(url || ''));
  }

  function hasEffectiveKey() {
    var preset = PRESETS[state.config.provider];
    if (preset && preset.needsKey === false) return true;
    if (state.config.apiKey && state.config.apiKey.trim().length > 0) return true;
    if (state.proxyAvailable && state.hasEnvGeminiKey && isGeminiBaseUrl(state.config.baseUrl)) return true;
    return false;
  }

  function isStaticOnlineSite() {
    if (!window.location) return false;
    var proto = window.location.protocol;
    var host = window.location.hostname || '';
    return proto === 'https:' && !/^(localhost|127\.0\.0\.1)$/i.test(host);
  }

  function checkProxyHealth() {
    if ((window.location && window.location.protocol === 'file:') || isStaticOnlineSite()) {
      state.proxyAvailable = false;
      state.proxyVersion = 0;
      state.proxyStreaming = false;
      state.hasEnvGeminiKey = false;
      state.proxyChecked = true;
      updateSettingsProxyBadge();
      if (state.open && !state.isLoading) {
        renderDrawer();
      }
      return Promise.resolve(false);
    }
    return fetch('/api/health', { method: 'GET', cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('status ' + r.status);
        return r.json();
      })
      .then(function (data) {
        state.proxyAvailable = Boolean(data && data.proxy);
        state.proxyVersion = Number(data && data.version) || 0;
        state.proxyStreaming = Boolean(data && data.streaming);
        state.hasEnvGeminiKey = Boolean(data && data.hasEnvGeminiKey);
        state.proxyChecked = true;
        updateSettingsProxyBadge();
        if (state.open && !state.isLoading) {
          renderDrawer();
        }
        return state.proxyAvailable;
      })
      .catch(function () {
        state.proxyAvailable = false;
        state.proxyVersion = 0;
        state.proxyStreaming = false;
        state.hasEnvGeminiKey = false;
        state.proxyChecked = true;
        updateSettingsProxyBadge();
        return false;
      });
  }

  // ==================== Markdown Renderer (Safe) ====================

  function formatInlineMd(rawText) {
    var escaped = esc(rawText);
    var tokens = [];
    escaped = escaped.replace(/`([^`\n]+)`/g, function (_, code) {
      var tok = '\u0000IC' + tokens.length + '\u0000';
      tokens.push('<code class="zhs-inline-code">' + code + '</code>');
      return tok;
    });
    escaped = escaped.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    escaped = escaped.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
    escaped = escaped.replace(/\u0000IC(\d+)\u0000/g, function (_, idx) {
      return tokens[Number(idx)] || '';
    });
    return escaped;
  }

  function renderAiMarkdown(md) {
    if (!md) return '';
    var src = String(md).replace(/\r\n/g, '\n');
    var codeBlocks = [];
    // 提取围栏代码块
    src = src.replace(/```([a-zA-Z0-9_+\-]*)\n?([\s\S]*?)```/g, function (_, lang, code) {
      var normLang = (lang || '').toLowerCase();
      var cleaned = code.replace(/\n$/, '');
      var html;
      if (!normLang || normLang === 'cpp' || normLang === 'c++' || normLang === 'c' || normLang === 'cc' || normLang === 'cxx' || normLang === 'h') {
        html = HL.highlightCpp(cleaned);
      } else {
        html = '<pre class="zhs-ai-pre"><code>' + esc(cleaned) + '</code></pre>';
      }
      var token = '\u0000CB' + codeBlocks.length + '\u0000';
      codeBlocks.push(html);
      return '\n' + token + '\n';
    });

    var lines = src.split('\n');
    var out = [];
    var inUl = false;
    var inOl = false;

    function closeLists() {
      if (inUl) { out.push('</ul>'); inUl = false; }
      if (inOl) { out.push('</ol>'); inOl = false; }
    }

    for (var i = 0; i < lines.length; i += 1) {
      var line = lines[i];
      var trimmed = line.trim();

      if (!trimmed) {
        closeLists();
        continue;
      }

      var cbMatch = /^\u0000CB(\d+)\u0000$/.exec(trimmed);
      if (cbMatch) {
        closeLists();
        out.push(codeBlocks[Number(cbMatch[1])] || '');
        continue;
      }

      var hMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed);
      if (hMatch) {
        closeLists();
        var level = Math.min(4, Math.max(2, hMatch[1].length + 1));
        out.push('<h' + level + ' class="zhs-ai-h">' + formatInlineMd(hMatch[2]) + '</h' + level + '>');
        continue;
      }

      var ulMatch = /^[-*•]\s+(.+)$/.exec(trimmed);
      if (ulMatch) {
        if (inOl) { out.push('</ol>'); inOl = false; }
        if (!inUl) { out.push('<ul class="zhs-ai-list">'); inUl = true; }
        out.push('<li>' + formatInlineMd(ulMatch[1]) + '</li>');
        continue;
      }

      var olMatch = /^\d+[.)、]\s+(.+)$/.exec(trimmed);
      if (olMatch) {
        if (inUl) { out.push('</ul>'); inUl = false; }
        if (!inOl) { out.push('<ol class="zhs-ai-list">'); inOl = true; }
        out.push('<li>' + formatInlineMd(olMatch[1]) + '</li>');
        continue;
      }

      var bqMatch = /^>\s*(.+)$/.exec(trimmed);
      if (bqMatch) {
        closeLists();
        out.push('<blockquote class="zhs-ai-quote">' + formatInlineMd(bqMatch[1]) + '</blockquote>');
        continue;
      }

      closeLists();
      out.push('<p class="zhs-ai-p">' + formatInlineMd(line) + '</p>');
    }
    closeLists();

    var joined = out.join('');
    joined = joined.replace(/\u0000CB(\d+)\u0000/g, function (_, idx) {
      return codeBlocks[Number(idx)] || '';
    });
    return joined;
  }

  // ==================== Prompt Construction ====================

  function formatUserAnswer(q, userAns) {
    if (!q) return '（无）';
    if (q.type === 'single') {
      return userAns ? String(userAns) : '（未作答）';
    }
    if (q.type === 'fill' || q.type === 'reading' || q.type === 'complete') {
      if (!Array.isArray(userAns) || userAns.every(function (v) { return !String(v || '').trim(); })) {
        return '（未作答）';
      }
      return userAns.map(function (v, i) {
        return '填空' + (i + 1) + ': ' + (String(v || '').trim() || '(空)');
      }).join(' | ');
    }
    if (q.type === 'coding') {
      return (typeof userAns === 'string' && userAns.trim()) ? ('```cpp\n' + userAns.trim() + '\n```') : '（未作答）';
    }
    return String(userAns || '（未作答）');
  }

  function formatOfficialAnswer(q) {
    if (!q) return '';
    if (q.type === 'single') return q.answer || '';
    if (q.type === 'fill' || q.type === 'reading' || q.type === 'complete') {
      return (q.blanks || []).map(function (b, i) {
        return '填空' + (i + 1) + ': ' + (b.accepted ? b.accepted[0] : '');
      }).join(' | ');
    }
    if (q.type === 'coding' && Array.isArray(q.referenceAnswers) && q.referenceAnswers[0]) {
      return q.referenceAnswers[0].title + '\n```cpp\n' + q.referenceAnswers[0].code + '\n```';
    }
    return '';
  }

  function buildSystemPrompt(ctx) {
    var inMockExam = Boolean(ctx && ctx.mode === 'exam' && !ctx.readOnlyReview);
    var lines = [
      '你是南京理工大学大一《程序设计基础(I) C++》期末复习助教。',
      '回答要求：',
      '1. 全程使用简洁清晰的中文，直击重点，不要客套或堆砌空话。',
      '2. 严格限定在大一 C++ 已学范围内讲解（基本类型与溢出、运算符与短路、流程控制、宏预处理、函数与递归、数组与 C 字符串、指针与动态内存、结构体/枚举与单向链表），避免引入超纲高级特性。',
      '3. 涉及代码执行、指针运算或表达式求值时，务必先在心里逐行验算准确再输出；使用 Markdown 代码块（```cpp）展示关键片段。'
    ];

    if (state.config.tutorMode) {
      lines.push('4. 【导师模式已开启】：不要直接剧透最终答案或整段完整解答！先肯定或指出用户思路/选中片段的关键点，再给出 1~2 个分层提示或引导问题，帮助用户自己推出结论（仅当用户明确要求“直接给完整答案”时再完整展开）。');
    } else {
      lines.push('4. 直接讲清原理、关键步骤和期末易错陷阱。');
    }

    if (inMockExam) {
      lines.push('5. 【当前为全真模拟考模式】：严禁直接剧透本题的最终选项、填空答案或完整代码！只允许解释 C++ 通用语法规则、运算符优先级或解题思路方向。');
    }

    if (state.config.attachContext && ctx && ctx.question) {
      var q = ctx.question;
      var typeNames = {
        single: '单选题',
        fill: '填空题',
        reading: '读程题',
        complete: '填程题',
        coding: '编程题'
      };
      lines.push('');
      lines.push('--- 当前题目上下文 ---');
      lines.push('题型：' + (typeNames[q.type] || q.type) + ' | 分值：' + q.score + '分 | 知识点：' + (q.topic || '综合'));
      if (q.prompt) lines.push('题干：\n' + q.prompt);
      if (q.code) lines.push('题目代码：\n```cpp\n' + q.code + '\n```');
      if (q.type === 'single' && Array.isArray(q.options)) {
        lines.push('选项：\n' + q.options.map(function (o) { return o.key + '. ' + o.text; }).join('\n'));
      }
      if (q.type === 'coding') {
        if (q.inputFormat) lines.push('输入格式：' + q.inputFormat);
        if (q.outputFormat) lines.push('输出格式：' + q.outputFormat);
      }
      lines.push('用户当前作答：' + formatUserAnswer(q, ctx.userAnswer));
      if (ctx.result) {
        lines.push('判题结果：' + (ctx.result.isCorrect ? '正确' : (ctx.result.status === 'partial' ? '部分正确' : '有误')) +
          '（得分 ' + ctx.result.earnedScore + '/' + ctx.result.maxScore + '）');
      }

      if (!inMockExam) {
        lines.push('');
        lines.push('[后台核验参考，用于确保推导准确]');
        var ans = formatOfficialAnswer(q);
        if (ans) lines.push('参考答案：' + ans);
        if (q.explanation) lines.push('官方解析：' + q.explanation);
        if (q.pitfall) lines.push('易错陷阱：' + q.pitfall);
      }
    }

    return lines.join('\n');
  }

  // ==================== API Client ====================

  function callChatApi(messages, signal, overrideCfg) {
    var cfg = overrideCfg || state.config;
    var baseUrl = String(cfg.baseUrl || '').trim();
    var model = String(cfg.model || '').trim();
    var apiKey = String(cfg.apiKey || '').trim();

    if (!baseUrl) {
      return Promise.resolve({ ok: false, error: '请先在设置中填写 Base URL' });
    }
    if (!model) {
      return Promise.resolve({ ok: false, error: '请先在设置中填写模型名称' });
    }

    if (state.proxyAvailable) {
      return fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: signal,
        body: JSON.stringify({
          baseUrl: baseUrl,
          apiKey: apiKey,
          model: model,
          messages: messages,
          temperature: 0.3,
          autoFallback: cfg.autoFallback !== false,
          reasoningEffort: cfg.reasoningEffort || 'low'
        })
      })
        .then(function (r) { return r.json(); })
        .catch(function (err) {
          if (err && err.name === 'AbortError') {
            if (state.abortReason === 'timeout') {
              return { ok: false, status: 0, error: '请求超过 45 秒未响应，已自动停止。建议点击重试或切换更快模型。' };
            }
            return { ok: false, aborted: true, error: '已停止生成' };
          }
          return { ok: false, status: 0, error: '本地代理请求失败：' + (err ? err.message : '未知错误') };
        });
    }

    // 回退：未启动 server.py 时尝试浏览器直连
    var endpoint = buildChatEndpoint(baseUrl);
    var headers = { 'Content-Type': 'application/json' };
    if (apiKey) headers['Authorization'] = 'Bearer ' + apiKey;

    return fetch(endpoint, {
      method: 'POST',
      headers: headers,
      signal: signal,
      body: JSON.stringify({
        model: model,
        messages: messages,
        temperature: 0.3
      })
    })
      .then(function (r) {
        return r.text().then(function (txt) {
          var data = null;
          try { data = JSON.parse(txt); } catch (e) { data = null; }
          if (!r.ok) {
            var msg = (data && data.error && (data.error.message || data.error)) || ('HTTP ' + r.status);
            return { ok: false, status: r.status, error: '接口返回错误（' + r.status + '）：' + msg };
          }
          var content = '';
          if (data && data.choices && data.choices[0] && data.choices[0].message) {
            var c = data.choices[0].message.content;
            if (typeof c === 'string') content = c;
            else if (Array.isArray(c)) content = c.map(function (p) { return (p && p.text) || ''; }).join('');
          }
          if (!content) {
            return { ok: false, error: '接口返回内容为空，请检查模型名和端点' };
          }
          return { ok: true, content: content, model: (data && data.model) || model };
        });
      })
      .catch(function (err) {
        if (err && err.name === 'AbortError') {
          return { ok: false, aborted: true, error: '已停止生成' };
        }
        return {
          ok: false,
          error: '浏览器直连失败（可能被 CORS 跨域拦截）。请双击 start_review.bat 通过本地代理启动网站。',
          detail: err ? err.message : ''
        };
      });
  }

  function callChatStream(messages, signal, handlers, overrideCfg) {
    var cfg = overrideCfg || state.config;
    var baseUrl = String(cfg.baseUrl || '').trim();
    var model = String(cfg.model || '').trim();
    var apiKey = String(cfg.apiKey || '').trim();
    var cb = handlers || {};

    return fetch('/api/chat/stream', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: signal,
      body: JSON.stringify({
        baseUrl: baseUrl,
        apiKey: apiKey,
        model: model,
        messages: messages,
        temperature: 0.3,
        autoFallback: cfg.autoFallback !== false,
        reasoningEffort: cfg.reasoningEffort || 'low'
      })
    }).then(function (res) {
      if (!res.ok) {
        return res.json().catch(function () { return { ok: false, status: res.status, error: '流式请求失败（HTTP ' + res.status + '）' }; }).then(function (errObj) {
          if (cb.onError) cb.onError(errObj);
        });
      }
      if (!res.body || typeof res.body.getReader !== 'function') {
        if (cb.onError) cb.onError({ ok: false, status: 0, error: '当前浏览器不支持流式读取' });
        return;
      }

      var reader = res.body.getReader();
      var decoder = new TextDecoder('utf-8');
      var buffer = '';
      var finished = false;

      function processBlock(block) {
        var lines = block.split(/\r?\n/);
        var eventName = 'message';
        var dataLines = [];
        for (var i = 0; i < lines.length; i += 1) {
          var ln = lines[i];
          if (!ln || ln.charAt(0) === ':') continue;
          if (ln.indexOf('event:') === 0) {
            eventName = ln.slice(6).trim();
          } else if (ln.indexOf('data:') === 0) {
            dataLines.push(ln.slice(5).trim());
          }
        }
        if (dataLines.length === 0) return;
        var parsed = null;
        try { parsed = JSON.parse(dataLines.join('\n')); } catch (e) { return; }
        if (eventName === 'status' && cb.onStatus) {
          cb.onStatus(parsed);
        } else if (eventName === 'delta' && cb.onDelta) {
          cb.onDelta(parsed);
        } else if (eventName === 'done') {
          finished = true;
          if (cb.onDone) cb.onDone(parsed);
        } else if (eventName === 'error') {
          finished = true;
          if (cb.onError) cb.onError(parsed);
        }
      }

      function pump() {
        return reader.read().then(function (step) {
          if (step.done) {
            if (buffer.trim()) {
              processBlock(buffer);
              buffer = '';
            }
            if (!finished && cb.onError) {
              cb.onError({ ok: false, status: 0, error: '流式连接意外中断，请点击重试' });
            }
            return;
          }
          buffer += decoder.decode(step.value, { stream: true });
          var sepIdx = buffer.indexOf('\n\n');
          while (sepIdx !== -1) {
            var block = buffer.slice(0, sepIdx);
            buffer = buffer.slice(sepIdx + 2);
            if (block.trim()) processBlock(block);
            sepIdx = buffer.indexOf('\n\n');
          }
          return pump();
        });
      }

      return pump();
    }).catch(function (err) {
      if (err && err.name === 'AbortError') {
        if (cb.onAbort) cb.onAbort();
        return;
      }
      if (cb.onError) {
        cb.onError({ ok: false, status: 0, error: '本地流式代理连接失败：' + (err ? err.message : '网络异常') });
      }
    });
  }

  function clearLoadingTimer() {
    if (state.loadingTimerId !== null) {
      clearInterval(state.loadingTimerId);
      state.loadingTimerId = null;
    }
  }

  function updateStreamDomStatus(text) {
    if (!drawerEl) return;
    var el = drawerEl.querySelector('.zhs-ai-stream-status');
    if (el) el.textContent = text;
  }

  function updateStreamDomBody(content) {
    if (!drawerEl) return;
    var el = drawerEl.querySelector('.zhs-ai-stream-body');
    if (el) {
      el.innerHTML = renderAiMarkdown(content) + '<span class="zhs-ai-stream-cursor" aria-hidden="true"></span>';
      scrollMessagesToBottom();
    }
  }

  // ==================== Sending Messages ====================

  var directCooldown = {};
  var DIRECT_COOLDOWN_MS = 180000;

  function markDirectUnhealthy(model) {
    if (model) directCooldown[model] = Date.now() + DIRECT_COOLDOWN_MS;
  }

  function markDirectHealthy(model) {
    if (model && directCooldown[model]) delete directCooldown[model];
  }

  function isDirectCooling(model) {
    var exp = directCooldown[model];
    if (!exp) return false;
    if (exp <= Date.now()) {
      delete directCooldown[model];
      return false;
    }
    return true;
  }

  function buildDirectModelPlan(requestedModel, isGemini, autoFallback) {
    if (!isGemini || !autoFallback) return [requestedModel];
    var list = [requestedModel];
    (PRESETS.gemini.models || []).forEach(function (m) {
      if (list.indexOf(m) === -1) list.push(m);
    });
    var healthy = list.filter(function (m) { return !isDirectCooling(m); });
    var cooling = list.filter(function (m) { return isDirectCooling(m); });
    return healthy.length > 0 ? healthy.concat(cooling) : list;
  }

  function buildModelsEndpoint(baseUrl) {
    var u = String(baseUrl || '').trim().replace(/\/+$/, '');
    u = u.replace(/\/chat\/completions$/i, '').replace(/\/+$/, '');
    return u ? (u + '/models') : '';
  }

  function callDirectChatStream(messages, userSignal, handlers, overrideCfg) {
    var cfg = overrideCfg || state.config;
    var baseUrl = String(cfg.baseUrl || '').trim();
    var model = String(cfg.model || '').trim();
    var apiKey = String(cfg.apiKey || '').trim();
    var endpoint = buildChatEndpoint(baseUrl);
    var isGemini = isGeminiBaseUrl(baseUrl);
    var plan = buildDirectModelPlan(model, isGemini, cfg.autoFallback !== false);
    var cb = handlers || {};

    var triedModels = [];
    var totalAttempts = 0;
    var lastStatus = 0;
    var lastDetail = '';
    var reqStart = Date.now();

    function tryIndex(idx, stripEffort) {
      if (userSignal && userSignal.aborted) {
        if (cb.onAbort) cb.onAbort();
        return Promise.resolve();
      }
      if (idx >= plan.length) {
        if (cb.onError) {
          cb.onError({
            ok: false,
            status: lastStatus,
            error: lastStatus === 0
              ? '直连超时或网络受阻（若使用 Gemini 请确认当前网络可访问 Google，或切换 DeepSeek / 百炼）'
              : ('直连请求失败（HTTP ' + lastStatus + '）'),
            detail: lastDetail,
            triedModels: triedModels,
            attempts: totalAttempts
          });
        }
        return Promise.resolve();
      }

      var candidate = plan[idx];
      totalAttempts += 1;
      if (cb.onStatus) {
        cb.onStatus({
          stage: idx > 0 ? 'switching' : 'connecting',
          model: candidate,
          requestedModel: model,
          attempt: totalAttempts,
          switched: candidate !== model
        });
      }

      var payload = {
        model: candidate,
        messages: messages,
        temperature: 0.3,
        stream: true
      };
      var useEffort = isGemini && !stripEffort && cfg.reasoningEffort && cfg.reasoningEffort !== 'default';
      if (useEffort) {
        payload.reasoning_effort = cfg.reasoningEffort;
      }

      var headers = { 'Content-Type': 'application/json' };
      if (apiKey) headers['Authorization'] = 'Bearer ' + apiKey;

      var localCtrl = new AbortController();
      var timedOut = false;
      var abortedByUser = false;
      function onUserAbort() {
        abortedByUser = true;
        try { localCtrl.abort(); } catch (e) {}
      }
      if (userSignal) userSignal.addEventListener('abort', onUserAbort, { once: true });

      var t0 = Date.now();
      var firstTokenMs = 0;
      var emittedAny = false;
      var actualModel = candidate;

      var headTimer = setTimeout(function () {
        if (!emittedAny) {
          timedOut = true;
          try { localCtrl.abort(); } catch (e) {}
        }
      }, 25000);

      function cleanup() {
        clearTimeout(headTimer);
        if (userSignal) userSignal.removeEventListener('abort', onUserAbort);
      }

      return fetch(endpoint, {
        method: 'POST',
        headers: headers,
        signal: localCtrl.signal,
        body: JSON.stringify(payload)
      }).then(function (res) {
        if (!res.ok) {
          return res.text().then(function (txt) {
            cleanup();
            var parsed = null;
            try { parsed = JSON.parse(txt); } catch (e) {}
            var detail = (parsed && parsed.error && (parsed.error.message || parsed.error.status || parsed.error)) || txt.slice(0, 300);
            lastStatus = res.status;
            lastDetail = String(detail || '');
            var lowD = lastDetail.toLowerCase();
            if (res.status === 400 && useEffort && !stripEffort && (lowD.indexOf('reasoning_effort') !== -1 || lowD.indexOf('unknown field') !== -1)) {
              return tryIndex(idx, true);
            }
            triedModels.push({ model: candidate, status: res.status, upstreamStatus: '', attempts: 1 });
            if (res.status === 500 || res.status === 502 || res.status === 503 || res.status === 504 || res.status === 429) {
              markDirectUnhealthy(candidate);
              return tryIndex(idx + 1, false);
            }
            return tryIndex(plan.length, false);
          });
        }

        if (!res.body || typeof res.body.getReader !== 'function') {
          cleanup();
          lastStatus = 0;
          lastDetail = '浏览器不支持流式读取';
          return tryIndex(plan.length, false);
        }

        var reader = res.body.getReader();
        var decoder = new TextDecoder('utf-8');
        var buf = '';

        function handleLine(rawLine) {
          var line = rawLine.trim();
          if (!line || line.charAt(0) === ':' || line.indexOf('data:') !== 0) return;
          var dStr = line.slice(5).trim();
          if (!dStr || dStr === '[DONE]') return;
          var chunk = null;
          try { chunk = JSON.parse(dStr); } catch (e) { return; }
          if (chunk && chunk.model) actualModel = String(chunk.model);
          var choices = (chunk && chunk.choices) || [];
          var delta = (choices[0] && choices[0].delta) || {};
          var piece = '';
          if (typeof delta.content === 'string') piece = delta.content;
          else if (Array.isArray(delta.content)) {
            piece = delta.content.map(function (p) { return (p && p.text) || ''; }).join('');
          }
          if (piece) {
            if (!emittedAny) {
              emittedAny = true;
              firstTokenMs = Date.now() - t0;
              clearTimeout(headTimer);
            }
            if (cb.onDelta) cb.onDelta({ text: piece, model: actualModel });
          }
        }

        function pump() {
          return reader.read().then(function (step) {
            if (step.done) {
              if (buf.trim()) buf.split(/\r?\n/).forEach(handleLine);
              cleanup();
              if (emittedAny) {
                markDirectHealthy(candidate);
                if (cb.onDone) {
                  cb.onDone({
                    ok: true,
                    model: actualModel,
                    requestedModel: model,
                    fallbackFrom: candidate !== model ? model : null,
                    attempts: totalAttempts,
                    firstTokenMs: firstTokenMs || (Date.now() - t0),
                    totalMs: Date.now() - reqStart
                  });
                }
                return;
              }
              lastStatus = 502;
              lastDetail = '上游流式未返回有效内容';
              triedModels.push({ model: candidate, status: 502, upstreamStatus: 'EMPTY', attempts: 1 });
              return tryIndex(idx + 1, false);
            }
            buf += decoder.decode(step.value, { stream: true });
            var nl = buf.lastIndexOf('\n');
            if (nl !== -1) {
              var ready = buf.slice(0, nl);
              buf = buf.slice(nl + 1);
              ready.split(/\r?\n/).forEach(handleLine);
            }
            return pump();
          });
        }

        return pump();
      }).catch(function (err) {
        cleanup();
        if (abortedByUser) {
          if (cb.onAbort) cb.onAbort();
          return;
        }
        if (emittedAny) {
          if (cb.onDone) {
            cb.onDone({
              ok: true,
              partial: true,
              model: actualModel,
              requestedModel: model,
              fallbackFrom: candidate !== model ? model : null,
              attempts: totalAttempts,
              firstTokenMs: firstTokenMs || (Date.now() - t0),
              totalMs: Date.now() - reqStart
            });
          }
          return;
        }
        lastStatus = 0;
        lastDetail = timedOut ? '首包超过 25s 未响应' : (err ? err.message : '网络异常');
        markDirectUnhealthy(candidate);
        triedModels.push({ model: candidate, status: 0, upstreamStatus: timedOut ? 'TIMEOUT' : 'NETWORK', attempts: 1 });
        return tryIndex(idx + 1, false);
      });
    }

    return tryIndex(0, false);
  }

  function runDirectDiagnose(diagCfg) {
    var baseUrl = String(diagCfg.baseUrl || '').trim();
    var apiKey = String(diagCfg.apiKey || '').trim();
    var isGemini = isGeminiBaseUrl(baseUrl);
    var candidates = isGemini
      ? (PRESETS.gemini.models || []).slice()
      : (diagCfg.model ? [diagCfg.model] : []);
    var headers = { Accept: 'application/json' };
    if (apiKey) headers['Authorization'] = 'Bearer ' + apiKey;

    var modelsUrl = buildModelsEndpoint(baseUrl);
    var lmPromise = fetch(modelsUrl, { method: 'GET', headers: headers })
      .then(function (r) {
        return r.text().then(function (txt) {
          var count = 0;
          var errMsg = '';
          if (r.ok) {
            try {
              var parsed = JSON.parse(txt);
              var arr = (parsed && (parsed.data || parsed.models)) || [];
              count = arr.length;
            } catch (e) {}
          } else {
            errMsg = txt.slice(0, 140);
          }
          return { http: r.status, count: count, error: errMsg };
        });
      })
      .catch(function (err) {
        return { http: 0, count: 0, error: err ? err.message : '网络错误' };
      });

    var chatUrl = buildChatEndpoint(baseUrl);
    var probePromises = candidates.map(function (candidate) {
      var ctrl = new AbortController();
      var timer = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 18000);
      var t0 = Date.now();
      var bodyObj = {
        model: candidate,
        messages: [{ role: 'user', content: '只回复 OK' }],
        temperature: 0.0
      };
      if (isGemini) bodyObj.reasoning_effort = 'low';
      var postHeaders = Object.assign({ 'Content-Type': 'application/json' }, headers);
      return fetch(chatUrl, {
        method: 'POST',
        headers: postHeaders,
        signal: ctrl.signal,
        body: JSON.stringify(bodyObj)
      }).then(function (r) {
        return r.text().then(function (txt) {
          clearTimeout(timer);
          var ms = Date.now() - t0;
          var parsed = null;
          try { parsed = JSON.parse(txt); } catch (e) {}
          if (r.ok && parsed && parsed.choices && parsed.choices[0] && parsed.choices[0].message) {
            var reply = String(parsed.choices[0].message.content || '').slice(0, 20);
            markDirectHealthy(candidate);
            return { model: candidate, ok: true, http: r.status, upstreamStatus: 'OK', latencyMs: ms, message: '', reply: reply };
          }
          var msg = (parsed && parsed.error && (parsed.error.message || parsed.error.status)) || txt.slice(0, 160);
          if (r.status === 503 || r.status === 500 || r.status === 504) markDirectUnhealthy(candidate);
          return { model: candidate, ok: false, http: r.status, upstreamStatus: '', latencyMs: ms, message: String(msg || ''), reply: '' };
        });
      }).catch(function (err) {
        clearTimeout(timer);
        markDirectUnhealthy(candidate);
        return {
          model: candidate,
          ok: false,
          http: 0,
          upstreamStatus: 'TIMEOUT',
          latencyMs: Date.now() - t0,
          message: err ? err.message : '请求超时或网络受阻',
          reply: ''
        };
      });
    });

    return Promise.all([lmPromise, Promise.all(probePromises)]).then(function (pair) {
      var lm = pair[0];
      var probes = pair[1];
      var okProbes = probes.filter(function (p) { return p.ok; });
      var rec = '';
      if (okProbes.length > 0) {
        okProbes.sort(function (a, b) { return a.latencyMs - b.latencyMs; });
        rec = okProbes[0].model;
      }
      var summary = okProbes.length === probes.length && probes.length > 0
        ? ('全部可用！最快可用：' + rec)
        : (rec ? ('部分模型可用，推荐切换至最快的 ' + rec) : '直连探测失败，请检查密钥、Base URL 或当前网络环境。');
      return { ok: true, listModels: lm, probes: probes, recommendedModel: rec, summary: summary };
    });
  }

  function sendUserMessage(text, quoteOverride) {
    if (state.isLoading) return;
    var cleanText = String(text || '').trim();
    var quote = quoteOverride !== undefined ? String(quoteOverride || '').trim() : state.quotedText;
    if (!cleanText && !quote) return;

    var finalQuestion = cleanText || '请解释我选中的这段内容在当前题目中的作用与执行结果。';
    var ctx = getAppContext();
    var ctxKey = getContextKey(ctx);
    state.currentCtxKey = ctxKey;
    var msgs = getMessages(ctxKey);

    if (!hasEffectiveKey()) {
      msgs.push({ role: 'user', content: finalQuestion, quote: quote });
      msgs.push({
        role: 'assistant',
        content: '还没有配置可用的 API Key。请点击下方按钮打开 **AI 助教设置**，填入你的 Google Gemini（推荐，免费层可用）或其他 OpenAI 兼容密钥后即可直接提问。',
        error: true,
        needsConfig: true
      });
      state.quotedText = '';
      state.inputDraft = '';
      renderDrawer();
      return;
    }

    msgs.push({ role: 'user', content: finalQuestion, quote: quote });
    state.quotedText = '';
    state.inputDraft = '';
    state.isLoading = true;
    state.abortReason = '';

    // 构造发送给模型的历史（保留最近 10 条有效消息控制 Token 消耗）
    var apiMessages = [{ role: 'system', content: buildSystemPrompt(ctx) }];
    var history = msgs.filter(function (m) { return !m.error && !m.streaming; }).slice(-10);
    history.forEach(function (m) {
      var content = m.content;
      if (m.role === 'user' && m.quote) {
        content = '我选中的题目/代码片段如下：\n```\n' + m.quote + '\n```\n\n我的问题：' + m.content;
      }
      apiMessages.push({ role: m.role, content: content });
    });

    var ctrl = new AbortController();
    state.abortCtrl = ctrl;

    // 优先走流式（本地 v3 代理 或 在线/直连浏览器 SSE 流式）
    if (true) {
      var useProxyStream = state.proxyAvailable && state.proxyStreaming;
      var baseStatus = '正在连接 ' + (state.config.model || '模型');
      var assistantMsg = {
        role: 'assistant',
        content: '',
        meta: '',
        streaming: true,
        statusText: baseStatus + '…'
      };
      msgs.push(assistantMsg);
      state.loadingStartedAt = Date.now();
      clearLoadingTimer();
      state.loadingTimerId = setInterval(function () {
        if (!state.isLoading || assistantMsg.content) {
          clearLoadingTimer();
          return;
        }
        var sec = Math.max(1, Math.floor((Date.now() - state.loadingStartedAt) / 1000));
        assistantMsg.statusText = baseStatus + '（' + sec + 's）…';
        updateStreamDomStatus(assistantMsg.statusText);
      }, 1000);

      var renderTimer = null;
      function scheduleStreamPaint() {
        if (renderTimer !== null) return;
        renderTimer = setTimeout(function () {
          renderTimer = null;
          updateStreamDomBody(assistantMsg.content);
        }, 50);
      }

      renderDrawer();
      scrollMessagesToBottom();

      var streamRunner = useProxyStream ? callChatStream : callDirectChatStream;
      streamRunner(apiMessages, ctrl.signal, {
        onStatus: function (ev) {
          if (ev && ev.switched) {
            baseStatus = (ev.requestedModel || '主模型') + ' 繁忙，正切换至 ' + (ev.model || '备用模型');
          } else if (ev && ev.model) {
            baseStatus = '正在连接 ' + ev.model;
          }
          var sec = Math.max(0, Math.floor((Date.now() - state.loadingStartedAt) / 1000));
          assistantMsg.statusText = baseStatus + (sec > 0 ? '（' + sec + 's）…' : '…');
          updateStreamDomStatus(assistantMsg.statusText);
        },
        onDelta: function (ev) {
          if (ev && ev.text) {
            if (!assistantMsg.content) {
              clearLoadingTimer();
            }
            assistantMsg.content += ev.text;
            scheduleStreamPaint();
          }
        },
        onDone: function (ev) {
          clearLoadingTimer();
          if (renderTimer !== null) {
            clearTimeout(renderTimer);
            renderTimer = null;
          }
          if (state.abortCtrl === ctrl) state.abortCtrl = null;
          state.isLoading = false;
          assistantMsg.streaming = false;

          var metaParts = [(ev && ev.model) || state.config.model];
          if (ev && ev.fallbackFrom) metaParts.push('已自动切换');
          if (ev && ev.firstTokenMs) metaParts.push('首字 ' + (ev.firstTokenMs / 1000).toFixed(1) + 's');
          if (ev && ev.partial) {
            assistantMsg.content += '\n\n> （连接中途断开，已保留已生成内容）';
            metaParts.push('部分内容');
          }
          assistantMsg.meta = metaParts.join(' · ');
          if (state.open) {
            renderDrawer();
            scrollMessagesToBottom();
          }
        },
        onAbort: function () {
          clearLoadingTimer();
          if (renderTimer !== null) {
            clearTimeout(renderTimer);
            renderTimer = null;
          }
          if (state.abortCtrl === ctrl) state.abortCtrl = null;
          state.isLoading = false;
          assistantMsg.streaming = false;
          if (!assistantMsg.content) {
            assistantMsg.content = '（已手动停止生成）';
            assistantMsg.error = true;
          } else {
            assistantMsg.meta = '已手动停止';
          }
          if (state.open) {
            renderDrawer();
            scrollMessagesToBottom();
          }
        },
        onError: function (res) {
          clearLoadingTimer();
          if (renderTimer !== null) {
            clearTimeout(renderTimer);
            renderTimer = null;
          }
          if (state.abortCtrl === ctrl) state.abortCtrl = null;
          state.isLoading = false;
          assistantMsg.streaming = false;

          if (assistantMsg.content) {
            assistantMsg.content += '\n\n> （流式中断，已保留已生成内容）';
            assistantMsg.meta = '部分内容';
          } else {
            var statusCode = res && res.status !== undefined ? Number(res.status) : 0;
            var isTransient = statusCode === 0 || statusCode === 503 || statusCode === 429 || statusCode === 500 || statusCode === 502 || statusCode === 504;
            var errMsg = (res && res.error) || '请求失败，请稍后重试。';
            if (res && res.detail) {
              errMsg += '\n\n> 详情：' + String(res.detail).slice(0, 300);
            }
            if (res && Array.isArray(res.triedModels) && res.triedModels.length > 0) {
              errMsg += '\n\n**已尝试模型：**\n' + res.triedModels.map(function (tm) {
                return '- `' + tm.model + '`：HTTP ' + tm.status + (tm.upstreamStatus ? ' ' + tm.upstreamStatus : '') + '，尝试 ' + tm.attempts + ' 次';
              }).join('\n');
            }
            assistantMsg.content = errMsg;
            assistantMsg.error = true;
            assistantMsg.canRetry = isTransient;
            assistantMsg.needsConfig = isTransient ? false : Boolean(res && (statusCode === 401 || statusCode === 403 || statusCode === 404));
          }
          if (state.open) {
            renderDrawer();
            scrollMessagesToBottom();
          }
        }
      });
      return;
    }

    // 回退路径：非流式 + 45s 客户端超时保护
    var fallbackTimeout = setTimeout(function () {
      if (state.abortCtrl === ctrl) {
        state.abortReason = 'timeout';
        try { ctrl.abort(); } catch (e) {}
      }
    }, 45000);

    renderDrawer();
    scrollMessagesToBottom();

    callChatApi(apiMessages, ctrl.signal).then(function (res) {
      clearTimeout(fallbackTimeout);
      if (state.abortCtrl === ctrl) {
        state.abortCtrl = null;
      }
      state.isLoading = false;

      if (res && res.ok) {
        var metaText = res.model || state.config.model;
        if (res.fallbackFrom) {
          metaText += '（' + res.fallbackFrom + ' 繁忙，已自动切换）';
        }
        if (res.attempts && res.attempts > 1) {
          metaText += ' · 重试 ' + res.attempts + ' 次';
        }
        msgs.push({
          role: 'assistant',
          content: res.content,
          meta: metaText
        });
      } else if (res && res.aborted) {
        msgs.push({
          role: 'assistant',
          content: '（已手动停止生成）',
          error: true
        });
      } else {
        var statusCode = res && res.status !== undefined ? Number(res.status) : 0;
        var isTransient = statusCode === 0 || statusCode === 503 || statusCode === 429 || statusCode === 500 || statusCode === 502 || statusCode === 504;
        var errMsg = (res && res.error) || '请求失败，请稍后重试。';
        if (res && res.detail) {
          errMsg += '\n\n> 详情：' + String(res.detail).slice(0, 300);
        }
        if (res && Array.isArray(res.triedModels) && res.triedModels.length > 0) {
          errMsg += '\n\n**已尝试模型：**\n' + res.triedModels.map(function (tm) {
            return '- `' + tm.model + '`：HTTP ' + tm.status + (tm.upstreamStatus ? ' ' + tm.upstreamStatus : '') + '，尝试 ' + tm.attempts + ' 次';
          }).join('\n');
        }
        msgs.push({
          role: 'assistant',
          content: errMsg,
          error: true,
          canRetry: isTransient,
          needsConfig: isTransient ? false : Boolean(res && (statusCode === 401 || statusCode === 403 || statusCode === 404))
        });
      }

      if (state.open) {
        renderDrawer();
        scrollMessagesToBottom();
      }
    });
  }

  function stopGeneration() {
    clearLoadingTimer();
    if (state.abortCtrl) {
      state.abortReason = 'user';
      try { state.abortCtrl.abort(); } catch (e) {}
      state.abortCtrl = null;
    }
    state.isLoading = false;
    renderDrawer();
  }

  function scrollMessagesToBottom() {
    if (!drawerEl) return;
    var box = drawerEl.querySelector('.zhs-ai-messages');
    if (box) {
      box.scrollTop = box.scrollHeight;
    }
  }

  // ==================== DOM Mounting & Rendering ====================

  function ensureRoot() {
    if (rootEl) return;
    rootEl = document.getElementById('zhs-ai-root');
    if (!rootEl) {
      rootEl = document.createElement('div');
      rootEl.id = 'zhs-ai-root';
      document.body.appendChild(rootEl);
    }

    rootEl.innerHTML =
      '<div id="zhs-ai-float-btn" class="zhs-ai-float" hidden role="toolbar" aria-label="划词 AI 提问">' +
        '<button type="button" class="zhs-ai-float-btn is-primary" data-ai-action="float-explain">解释选中</button>' +
        '<span class="zhs-ai-float-sep"></span>' +
        '<button type="button" class="zhs-ai-float-btn" data-ai-action="float-quote">引用追问</button>' +
      '</div>' +
      '<div id="zhs-ai-backdrop" class="zhs-ai-backdrop" hidden></div>' +
      '<aside id="zhs-ai-drawer" class="zhs-ai-drawer" aria-label="AI 解答助教" aria-hidden="true"></aside>' +
      '<div id="zhs-ai-settings-root"></div>';

    floatEl = document.getElementById('zhs-ai-float-btn');
    backdropEl = document.getElementById('zhs-ai-backdrop');
    drawerEl = document.getElementById('zhs-ai-drawer');
    settingsModalEl = document.getElementById('zhs-ai-settings-root');

    bindGlobalEvents();
  }

  function renderDrawer() {
    ensureRoot();
    if (!drawerEl) return;

    drawerEl.classList.toggle('is-open', state.open);
    drawerEl.setAttribute('aria-hidden', state.open ? 'false' : 'true');
    if (backdropEl) {
      backdropEl.hidden = !state.open;
    }
    if (!state.open) return;

    var ctx = getAppContext();
    var ctxKey = getContextKey(ctx);
    state.currentCtxKey = ctxKey;
    var msgs = getMessages(ctxKey);
    var inMockExam = Boolean(ctx.mode === 'exam' && !ctx.readOnlyReview);

    var ctxStripHtml = '';
    if (ctx.question) {
      var q = ctx.question;
      ctxStripHtml =
        '<div class="zhs-ai-context-strip">' +
          '<div class="zhs-ai-context-info">' +
            '<span class="zhs-q-tag">' + esc(q.topic || '当前题目') + '</span>' +
            '<span class="zhs-ai-context-title">' + esc((q.prompt || '').replace(/\s+/g, ' ').slice(0, 38)) + '</span>' +
          '</div>' +
          '<label class="zhs-ai-mini-toggle" title="关闭后仅发送你的问题，不附带题目上下文">' +
            '<input type="checkbox" id="zhs-ai-attach-ctx"' + (state.config.attachContext ? ' checked' : '') + '>' +
            '<span>带入题境</span>' +
          '</label>' +
        '</div>' +
        (inMockExam ? '<div class="zhs-ai-exam-guard">模拟考防剧透已开启：AI 仅提示语法与思路，不透露最终答案。</div>' : '');
    } else {
      ctxStripHtml =
        '<div class="zhs-ai-context-strip">' +
          '<span class="zhs-muted" style="font-size:12.5px;">打开任意题目或划选考点速查文字即可带入上下文提问</span>' +
        '</div>';
    }

    var configWarnHtml = '';
    if (!hasEffectiveKey()) {
      configWarnHtml =
        '<div class="zhs-ai-warn-bar">' +
          '<span>尚未配置 API Key（当前：' + esc(PRESETS[state.config.provider] ? PRESETS[state.config.provider].name : '自定义') + '）</span>' +
          '<button type="button" class="zhs-btn zhs-btn-primary zhs-btn-sm" data-ai-action="open-settings">去配置</button>' +
        '</div>';
    } else if (state.proxyChecked && !state.proxyAvailable && !isStaticOnlineSite() && state.config.provider !== 'custom') {
      configWarnHtml =
        '<div class="zhs-ai-tip-bar">' +
          '<span>当前为浏览器直连模式（支持流式输出）；若无法直连外网可运行 <code>start_review.bat</code>。</span>' +
        '</div>';
    } else if (state.proxyChecked && state.proxyAvailable && state.proxyVersion < 3) {
      configWarnHtml =
        '<div class="zhs-ai-tip-bar">' +
          '<span>当前运行的是旧版 <code>server.py</code>，请重新双击 <code>start_review.bat</code> 以启用流式加速与防超时修复。</span>' +
        '</div>';
    } else if (!state.dismissedModelTip && isGeminiBaseUrl(state.config.baseUrl) && state.config.model === 'gemini-3.8-flash') {
      configWarnHtml =
        '<div class="zhs-ai-tip-bar">' +
          '<span>当前 <code>gemini-3.8-flash</code> 近期较易拥堵超时，建议切换至更快的 <code>gemini-4-hydrogen</code>。</span>' +
          '<div class="zhs-ai-tip-bar-actions">' +
            '<button type="button" class="zhs-btn zhs-btn-primary zhs-btn-sm" data-ai-action="switch-fast-model">一键切换</button>' +
            '<button type="button" class="zhs-ai-quote-clear" data-ai-action="dismiss-model-tip" title="忽略提示">✕</button>' +
          '</div>' +
        '</div>';
    }

    var messagesHtml = '';
    if (msgs.length === 0) {
      messagesHtml =
        '<div class="zhs-ai-welcome">' +
          '<div class="zhs-ai-welcome-mark">C++</div>' +
          '<div style="font-weight:700;font-size:16px;margin-bottom:8px;font-family:var(--font-serif);">南理工 C++ 期末助教</div>' +
          '<div class="zhs-muted" style="font-size:13px;line-height:1.7;">' +
            '直接在左侧<strong>划选代码或题干</strong>点击「解释选中」，或点下方快捷按钮一键追问。<br>' +
            '当前模型：<code>' + esc(state.config.model || '未设置') + '</code>' +
          '</div>' +
        '</div>';
    } else {
      messagesHtml = msgs.map(function (m, i) {
        if (m.role === 'user') {
          var quoteHtml = m.quote
            ? '<div class="zhs-ai-msg-quote"><pre>' + esc(m.quote.slice(0, 500)) + (m.quote.length > 500 ? '…' : '') + '</pre></div>'
            : '';
          return (
            '<div class="zhs-ai-msg is-user">' +
              '<div class="zhs-ai-bubble">' +
                quoteHtml +
                '<div>' + esc(m.content).replace(/\n/g, '<br>') + '</div>' +
              '</div>' +
            '</div>'
          );
        }

        if (m.streaming) {
          return (
            '<div class="zhs-ai-msg is-assistant">' +
              '<div class="zhs-ai-bubble">' +
                (m.content
                  ? '<div class="zhs-ai-md zhs-ai-stream-body">' + renderAiMarkdown(m.content) + '<span class="zhs-ai-stream-cursor" aria-hidden="true"></span></div>'
                  : '<div class="zhs-ai-loading"><span class="zhs-ai-dot"></span><span class="zhs-ai-dot"></span><span class="zhs-ai-dot"></span><span class="zhs-ai-stream-status" style="margin-left:6px;">' + esc(m.statusText || '正在连接模型…') + '</span></div>') +
              '</div>' +
            '</div>'
          );
        }

        var actionBtns = '';
        if (m.canRetry) {
          actionBtns += '<button type="button" class="zhs-btn zhs-btn-outline zhs-btn-sm" data-ai-action="retry-last">重试</button>';
        }
        if (m.needsConfig) {
          actionBtns += '<button type="button" class="zhs-btn zhs-btn-primary zhs-btn-sm" data-ai-action="open-settings">打开 API 设置</button>';
        }
        if (!m.error) {
          actionBtns +=
            '<button type="button" class="zhs-ai-msg-act" data-ai-action="copy-msg" data-idx="' + i + '">复制</button>' +
            (ctx.question ? '<button type="button" class="zhs-ai-msg-act" data-ai-action="save-note-msg" data-idx="' + i + '">存入本题笔记</button>' : '');
        }
        return (
          '<div class="zhs-ai-msg is-assistant' + (m.error ? ' is-error' : '') + '">' +
            '<div class="zhs-ai-bubble">' +
              '<div class="zhs-ai-md">' + renderAiMarkdown(m.content) + '</div>' +
              '<div class="zhs-ai-msg-foot">' +
                '<span class="zhs-ai-msg-meta">' + esc(m.meta || (m.error ? '提示' : '')) + '</span>' +
                '<div class="zhs-ai-msg-actions">' + actionBtns + '</div>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      if (state.isLoading && !(msgs.length > 0 && msgs[msgs.length - 1].streaming)) {
        messagesHtml +=
          '<div class="zhs-ai-msg is-assistant">' +
            '<div class="zhs-ai-bubble zhs-ai-loading">' +
              '<span class="zhs-ai-dot"></span><span class="zhs-ai-dot"></span><span class="zhs-ai-dot"></span>' +
              '<span style="margin-left:6px;">正在思考并验算 C++ 逻辑…（服务繁忙时会自动重试/切换备用模型）</span>' +
            '</div>' +
          '</div>';
      }
    }

    var quickChipsHtml = QUICK_PROMPTS.map(function (qp, i) {
      return '<button type="button" class="zhs-chip zhs-ai-quick-chip" data-ai-action="quick-prompt" data-idx="' + i + '"' + (state.isLoading ? ' disabled' : '') + '>' + esc(qp.label) + '</button>';
    }).join('');

    var quoteChipHtml = state.quotedText
      ? '<div class="zhs-ai-quote-chip">' +
          '<span class="zhs-ai-quote-chip-text" title="' + esc(state.quotedText) + '">引用：' + esc(state.quotedText.replace(/\s+/g, ' ').slice(0, 72)) + (state.quotedText.length > 72 ? '…' : '') + '</span>' +
          '<button type="button" class="zhs-ai-quote-clear" data-ai-action="clear-quote" title="取消引用">✕</button>' +
        '</div>'
      : '';

    drawerEl.innerHTML =
      '<div class="zhs-ai-head">' +
        '<div class="zhs-ai-head-left">' +
          '<span class="zhs-ai-title">AI 解答助教</span>' +
          '<span class="zhs-ai-model-pill" title="当前模型">' + esc(state.config.model || '未配置') + '</span>' +
        '</div>' +
        '<div class="zhs-ai-head-actions">' +
          '<button type="button" class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-ai-action="open-settings" title="API 设置">设置</button>' +
          '<button type="button" class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-ai-action="clear-chat" title="清空当前题对话">清空</button>' +
          '<button type="button" class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-ai-action="close-drawer" title="关闭（Esc）">✕</button>' +
        '</div>' +
      '</div>' +
      ctxStripHtml +
      configWarnHtml +
      '<div class="zhs-ai-messages">' + messagesHtml + '</div>' +
      '<div class="zhs-ai-composer">' +
        '<div class="zhs-ai-quick-row">' + quickChipsHtml + '</div>' +
        quoteChipHtml +
        '<div class="zhs-ai-input-wrap">' +
          '<textarea id="zhs-ai-input" class="zhs-ai-input" rows="2" placeholder="输入你的疑问（Enter 发送，Shift+Enter 换行）…">' + esc(state.inputDraft) + '</textarea>' +
        '</div>' +
        '<div class="zhs-ai-composer-foot">' +
          '<label class="zhs-ai-tutor-toggle" title="开启后先引导提示、不直接剧透最终答案">' +
            '<input type="checkbox" id="zhs-ai-tutor-mode"' + (state.config.tutorMode ? ' checked' : '') + '>' +
            '<span>导师模式（不剧透）</span>' +
          '</label>' +
          '<div style="display:flex;gap:8px;">' +
            (state.isLoading
              ? '<button type="button" class="zhs-btn zhs-btn-danger zhs-btn-sm" data-ai-action="stop-gen">停止生成</button>'
              : '<button type="button" class="zhs-btn zhs-btn-primary zhs-btn-sm" data-ai-action="send">发送提问</button>') +
          '</div>' +
        '</div>' +
      '</div>';

    var inputEl = document.getElementById('zhs-ai-input');
    if (inputEl) {
      inputEl.addEventListener('input', function () {
        state.inputDraft = inputEl.value;
      });
      inputEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
          e.preventDefault();
          sendUserMessage(inputEl.value);
        }
      });
    }

    var attachEl = document.getElementById('zhs-ai-attach-ctx');
    if (attachEl) {
      attachEl.addEventListener('change', function () {
        saveConfig({ attachContext: attachEl.checked });
      });
    }

    var tutorEl = document.getElementById('zhs-ai-tutor-mode');
    if (tutorEl) {
      tutorEl.addEventListener('change', function () {
        saveConfig({ tutorMode: tutorEl.checked });
        toast(tutorEl.checked ? '已开启导师模式：先给提示不直接剧透' : '已关闭导师模式：直接给出完整解析', 'info');
      });
    }
  }

  // ==================== Settings Modal ====================

  function getProxyBadgeHtml() {
    if (!state.proxyChecked) {
      return '<span class="zhs-ai-proxy-badge">正在检测本地代理…</span>';
    }
    if (state.proxyAvailable) {
      var envTip = state.hasEnvGeminiKey ? '（已检测到环境变量 GEMINI_API_KEY，留空也可直接用）' : '';
      return '<span class="zhs-ai-proxy-badge is-ok">已连接本地无跨域代理 server.py ' + esc(envTip) + '</span>';
    }
    if (isStaticOnlineSite()) {
      return '<span class="zhs-ai-proxy-badge is-ok">在线直连模式（支持流式输出 · 密钥仅存本机）</span>';
    }
    return '<span class="zhs-ai-proxy-badge is-ok">浏览器直连模式（支持流式输出 · 密钥仅存本机）</span>';
  }

  function updateSettingsProxyBadge() {
    var el = document.getElementById('zhs-ai-proxy-status');
    if (el) {
      el.innerHTML = getProxyBadgeHtml();
    }
  }

  function openSettingsModal() {
    ensureRoot();
    state.settingsOpen = true;
    renderSettingsModal(state.config);
    checkProxyHealth();
  }

  function closeSettingsModal() {
    state.settingsOpen = false;
    if (settingsModalEl) settingsModalEl.innerHTML = '';
  }

  function renderSettingsModal(draft) {
    if (!settingsModalEl) return;
    var providerId = PRESETS[draft.provider] ? draft.provider : 'gemini';
    var preset = PRESETS[providerId];

    var presetChips = Object.keys(PRESETS).map(function (id) {
      var p = PRESETS[id];
      return '<button type="button" class="zhs-chip' + (id === providerId ? ' is-active' : '') + '" data-ai-preset="' + esc(id) + '">' + esc(p.name) + '</button>';
    }).join('');

    var modelChips = (preset.models || []).map(function (m) {
      return '<button type="button" class="zhs-chip' + (m === draft.model ? ' is-active' : '') + '" data-ai-model-pick="' + esc(m) + '">' + esc(m) + '</button>';
    }).join('');

    var effVal = draft.reasoningEffort || 'low';
    var effortChips = [
      { id: 'low', label: '快速响应（推荐）' },
      { id: 'medium', label: '均衡' },
      { id: 'high', label: '深度推理' }
    ].map(function (ef) {
      return '<button type="button" class="zhs-chip' + (ef.id === effVal ? ' is-active' : '') + '" data-ai-effort-pick="' + ef.id + '">' + ef.label + '</button>';
    }).join('');

    settingsModalEl.innerHTML =
      '<div class="zhs-modal-backdrop" id="zhs-ai-settings-backdrop">' +
        '<div class="zhs-modal" role="dialog" aria-modal="true" aria-label="AI 助教设置" style="max-width:580px;">' +
          '<div class="zhs-modal-head">' +
            '<h3 style="margin:0;font-size:17px;">AI 助教 API 设置</h3>' +
            '<button type="button" class="zhs-btn zhs-btn-ghost zhs-btn-sm" data-ai-action="close-settings">✕</button>' +
          '</div>' +
          '<div class="zhs-modal-body">' +
            '<div id="zhs-ai-proxy-status" style="margin-bottom:12px;">' + getProxyBadgeHtml() + '</div>' +
            '<div class="zhs-ai-field">' +
              '<label class="zhs-ai-label">服务商预设</label>' +
              '<div class="zhs-chip-row">' + presetChips + '</div>' +
              (preset.tip ? '<div class="zhs-muted" style="font-size:12px;margin-top:6px;">' + esc(preset.tip) + '</div>' : '') +
            '</div>' +
            '<div class="zhs-ai-field">' +
              '<label class="zhs-ai-label" for="zhs-ai-cfg-url">Base URL（OpenAI 兼容接口地址）</label>' +
              '<input id="zhs-ai-cfg-url" class="zhs-search-input" style="width:100%;" type="text" value="' + esc(draft.baseUrl) + '" placeholder="https://generativelanguage.googleapis.com/v1beta/openai/">' +
            '</div>' +
            '<div class="zhs-ai-field">' +
              '<label class="zhs-ai-label" for="zhs-ai-cfg-model">模型名称</label>' +
              '<input id="zhs-ai-cfg-model" class="zhs-search-input" style="width:100%;" type="text" value="' + esc(draft.model) + '" placeholder="gemini-4-hydrogen">' +
              (modelChips ? '<div class="zhs-chip-row" style="margin-top:8px;">' + modelChips + '</div>' : '') +
            '</div>' +
            '<div class="zhs-ai-field">' +
              '<label class="zhs-ai-label" for="zhs-ai-cfg-key">API Key' + (preset.needsKey === false ? '（本地 Ollama 可留空）' : '') + '</label>' +
              '<div style="display:flex;gap:8px;">' +
                '<input id="zhs-ai-cfg-key" class="zhs-search-input" style="flex:1;" type="password" autocomplete="off" value="' + esc(draft.apiKey) + '" placeholder="' + (preset.needsKey === false ? '可留空' : '粘贴你的 API Key（仅保存在本机浏览器）') + '">' +
                '<button type="button" class="zhs-btn zhs-btn-outline zhs-btn-sm" data-ai-action="toggle-key-vis">显示</button>' +
              '</div>' +
              '<div class="zhs-muted" style="font-size:12px;margin-top:6px;">密钥独立存于 <code>localStorage</code>，导出刷题进度 JSON 时不会包含密钥。</div>' +
            '</div>' +
            '<div class="zhs-ai-field">' +
              '<label class="zhs-ai-label">推理速度（Gemini 思考深度）</label>' +
              '<div class="zhs-chip-row">' + effortChips + '</div>' +
            '</div>' +
            '<div class="zhs-ai-field">' +
              '<label class="zhs-ai-tutor-toggle" style="font-size:13px;color:var(--zhs-text);">' +
                '<input type="checkbox" id="zhs-ai-cfg-fallback"' + (draft.autoFallback !== false ? ' checked' : '') + '>' +
                '<span>服务繁忙时自动切换备用模型（推荐）</span>' +
              '</label>' +
            '</div>' +
            '<div id="zhs-ai-test-result"></div>' +
          '</div>' +
          '<div class="zhs-modal-foot">' +
            '<button type="button" class="zhs-btn zhs-btn-outline" data-ai-action="test-settings">测试连接</button>' +
            '<button type="button" class="zhs-btn zhs-btn-outline" data-ai-action="diagnose-settings">一键诊断</button>' +
            '<div style="flex:1;"></div>' +
            '<button type="button" class="zhs-btn zhs-btn-ghost" data-ai-action="close-settings">取消</button>' +
            '<button type="button" class="zhs-btn zhs-btn-primary" data-ai-action="save-settings">保存配置</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    var currentDraft = Object.assign({}, draft);

    settingsModalEl.querySelectorAll('[data-ai-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-ai-preset');
        var p = PRESETS[pid];
        if (!p) return;
        currentDraft.provider = pid;
        currentDraft.baseUrl = p.baseUrl;
        currentDraft.model = p.model;
        // 切换服务商时保留当前输入的 Key 仅当未切换？为避免误用旧 Key，清空给用户重填更安全（若同 provider 不变）
        var keyInp = document.getElementById('zhs-ai-cfg-key');
        if (pid === state.config.provider) {
          currentDraft.apiKey = state.config.apiKey;
        } else if (keyInp) {
          currentDraft.apiKey = pid === 'ollama' ? '' : keyInp.value;
        }
        renderSettingsModal(currentDraft);
      });
    });

    settingsModalEl.querySelectorAll('[data-ai-model-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-ai-model-pick');
        var inp = document.getElementById('zhs-ai-cfg-model');
        if (inp) inp.value = m;
        currentDraft.model = m;
        settingsModalEl.querySelectorAll('[data-ai-model-pick]').forEach(function (x) {
          x.classList.toggle('is-active', x.getAttribute('data-ai-model-pick') === m);
        });
      });
    });

    settingsModalEl.querySelectorAll('[data-ai-effort-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var ef = btn.getAttribute('data-ai-effort-pick');
        currentDraft.reasoningEffort = ef;
        settingsModalEl.querySelectorAll('[data-ai-effort-pick]').forEach(function (x) {
          x.classList.toggle('is-active', x.getAttribute('data-ai-effort-pick') === ef);
        });
      });
    });

    var backdrop = document.getElementById('zhs-ai-settings-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closeSettingsModal();
      });
    }

    settingsModalEl._getDraft = function () {
      var u = document.getElementById('zhs-ai-cfg-url');
      var m = document.getElementById('zhs-ai-cfg-model');
      var k = document.getElementById('zhs-ai-cfg-key');
      var f = document.getElementById('zhs-ai-cfg-fallback');
      return {
        provider: currentDraft.provider,
        baseUrl: u ? u.value.trim() : currentDraft.baseUrl,
        model: m ? m.value.trim() : currentDraft.model,
        apiKey: k ? k.value.trim() : currentDraft.apiKey,
        autoFallback: f ? Boolean(f.checked) : (currentDraft.autoFallback !== false),
        reasoningEffort: currentDraft.reasoningEffort || 'low'
      };
    };
  }

  // ==================== Selection-to-Ask Popover ====================

  function hideFloat() {
    state.pendingSelection = '';
    if (floatEl) floatEl.hidden = true;
  }

  function isInsideAllowedSelectionArea(node) {
    var el = node && node.nodeType === 1 ? node : (node ? node.parentElement : null);
    if (!el) return false;
    if (el.closest('#zhs-ai-drawer') || el.closest('#zhs-ai-float-btn') || el.closest('#zhs-ai-settings-root')) {
      return false;
    }
    if (el.closest('input, textarea, select, button')) {
      return false;
    }
    return Boolean(
      el.closest('.zhs-question-card') ||
      el.closest('.zhs-cheat-card') ||
      el.closest('.zhs-wrong-card') ||
      el.closest('.zhs-modal-body')
    );
  }

  var selDebounceTimer = null;

  function evaluateSelectionPopover() {
    if (!floatEl) return;
    var sel = window.getSelection ? window.getSelection() : null;
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
      hideFloat();
      return;
    }
    var text = String(sel.toString() || '').trim();
    if (text.length < 2 || text.length > 1500) {
      hideFloat();
      return;
    }
    var range = sel.getRangeAt(0);
    if (!isInsideAllowedSelectionArea(range.commonAncestorContainer)) {
      hideFloat();
      return;
    }
    var rect = range.getBoundingClientRect();
    if (!rect || (rect.width === 0 && rect.height === 0)) {
      hideFloat();
      return;
    }

    state.pendingSelection = text;
    floatEl.hidden = false;

    if (window.innerWidth <= 720) {
      // iPhone 窄屏：吸附底部居中安全区上方，避开 iOS 原生黑色拷贝菜单
      floatEl.classList.add('is-mobile-dock');
      floatEl.style.left = '';
      floatEl.style.top = '';
      return;
    }

    floatEl.classList.remove('is-mobile-dock');
    var popW = floatEl.offsetWidth || 210;
    var popH = floatEl.offsetHeight || 36;
    var left = rect.left + (rect.width / 2) - (popW / 2);
    left = Math.max(10, Math.min(window.innerWidth - popW - 10, left));
    var top = rect.top - popH - 10;
    if (top < 64) {
      top = Math.min(window.innerHeight - popH - 10, rect.bottom + 10);
    }
    floatEl.style.left = Math.round(left) + 'px';
    floatEl.style.top = Math.round(top) + 'px';
  }

  function handleSelectionMouseUp() {
    setTimeout(evaluateSelectionPopover, 20);
  }

  function handleSelectionChange() {
    if (selDebounceTimer !== null) clearTimeout(selDebounceTimer);
    selDebounceTimer = setTimeout(evaluateSelectionPopover, 180);
  }

  // ==================== Event Binding ====================

  function bindGlobalEvents() {
    document.addEventListener('mouseup', handleSelectionMouseUp);
    document.addEventListener('touchend', function () {
      setTimeout(evaluateSelectionPopover, 160);
    }, { passive: true });
    document.addEventListener('selectionchange', handleSelectionChange);

    document.addEventListener('mousedown', function (e) {
      if (floatEl && !floatEl.hidden && !floatEl.contains(e.target)) {
        // 允许鼠标开始新的划选，不立刻阻止默认事件
        var sel = window.getSelection ? window.getSelection() : null;
        if (sel && sel.isCollapsed) hideFloat();
      }
    });

    window.addEventListener('scroll', function () {
      if (floatEl && !floatEl.hidden) hideFloat();
    }, true);

    if (backdropEl) {
      backdropEl.addEventListener('click', function () {
        closeDrawer();
      });
    }

    rootEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-ai-action]');
      if (!btn) return;
      var action = btn.getAttribute('data-ai-action');

      if (action === 'float-explain') {
        var txtExp = state.pendingSelection;
        hideFloat();
        if (txtExp) {
          openDrawer();
          sendUserMessage('请结合当前题目，详细解释我选中的这段内容。', txtExp);
        }
        return;
      }
      if (action === 'float-quote') {
        var txtQ = state.pendingSelection;
        hideFloat();
        if (txtQ) {
          state.quotedText = txtQ;
          openDrawer();
          setTimeout(function () {
            var inp = document.getElementById('zhs-ai-input');
            if (inp) inp.focus();
          }, 50);
        }
        return;
      }
      if (action === 'close-drawer') {
        closeDrawer();
        return;
      }
      if (action === 'clear-chat') {
        state.chatsByContextKey[state.currentCtxKey] = [];
        renderDrawer();
        toast('已清空当前对话', 'info');
        return;
      }
      if (action === 'clear-quote') {
        state.quotedText = '';
        renderDrawer();
        return;
      }
      if (action === 'quick-prompt') {
        var qp = QUICK_PROMPTS[Number(btn.getAttribute('data-idx'))];
        if (qp) sendUserMessage(qp.text);
        return;
      }
      if (action === 'send') {
        var inpSend = document.getElementById('zhs-ai-input');
        sendUserMessage(inpSend ? inpSend.value : state.inputDraft);
        return;
      }
      if (action === 'stop-gen') {
        stopGeneration();
        return;
      }
      if (action === 'retry-last') {
        var curMsgs = getMessages();
        if (curMsgs.length > 0 && curMsgs[curMsgs.length - 1].error) {
          curMsgs.pop();
        }
        var lastUser = null;
        if (curMsgs.length > 0 && curMsgs[curMsgs.length - 1].role === 'user') {
          lastUser = curMsgs.pop();
        }
        if (lastUser) {
          sendUserMessage(lastUser.content, lastUser.quote || '');
        } else {
          renderDrawer();
        }
        return;
      }
      if (action === 'copy-msg') {
        var msgC = getMessages()[Number(btn.getAttribute('data-idx'))];
        if (msgC && msgC.content) copyText(msgC.content);
        return;
      }
      if (action === 'save-note-msg') {
        var msgN = getMessages()[Number(btn.getAttribute('data-idx'))];
        var ctxN = getAppContext();
        if (msgN && ctxN && ctxN.question && window.ZHS_STORAGE) {
          var qid = ctxN.question.id;
          var st = window.ZHS_STORAGE.getQuestionStat(qid);
          var existing = (st && st.note) ? st.note.trim() : '';
          var snippet = '【AI 助教】\n' + msgN.content.trim();
          var merged = existing ? (existing + '\n\n' + snippet) : snippet;
          window.ZHS_STORAGE.saveNote(qid, merged);
          if (window.ZHS_APP_CONTEXT && typeof window.ZHS_APP_CONTEXT.refreshNoteField === 'function') {
            window.ZHS_APP_CONTEXT.refreshNoteField(qid, merged);
          }
          toast('已追加到本题学习笔记', 'success');
        }
        return;
      }
      if (action === 'open-settings') {
        openSettingsModal();
        return;
      }
      if (action === 'close-settings') {
        closeSettingsModal();
        return;
      }
      if (action === 'toggle-key-vis') {
        var keyEl = document.getElementById('zhs-ai-cfg-key');
        if (keyEl) {
          var show = keyEl.type === 'password';
          keyEl.type = show ? 'text' : 'password';
          btn.textContent = show ? '隐藏' : '显示';
        }
        return;
      }
      if (action === 'save-settings') {
        if (!settingsModalEl || !settingsModalEl._getDraft) return;
        var nextCfg = settingsModalEl._getDraft();
        if (!nextCfg.baseUrl) {
          toast('请填写 Base URL', 'error');
          return;
        }
        if (!nextCfg.model) {
          toast('请填写模型名称', 'error');
          return;
        }
        saveConfig(nextCfg);
        closeSettingsModal();
        renderDrawer();
        toast('AI 助教配置已保存（仅存本机）', 'success');
        return;
      }
      if (action === 'switch-fast-model') {
        saveConfig({ model: 'gemini-4-hydrogen' });
        state.dismissedModelTip = false;
        renderDrawer();
        toast('已切换至更快的 gemini-4-hydrogen', 'success');
        return;
      }
      if (action === 'dismiss-model-tip') {
        state.dismissedModelTip = true;
        renderDrawer();
        return;
      }
      if (action === 'apply-recommended-model') {
        var recModel = btn.getAttribute('data-model');
        if (recModel) {
          saveConfig({ model: recModel });
          var mInp = document.getElementById('zhs-ai-cfg-model');
          if (mInp) mInp.value = recModel;
          renderDrawer();
          toast('已切换并保存最快可用模型：' + recModel, 'success');
        }
        return;
      }
      if (action === 'test-settings') {
        if (!settingsModalEl || !settingsModalEl._getDraft) return;
        var testCfg = Object.assign({}, settingsModalEl._getDraft(), { reasoningEffort: 'low' });
        var resBox = document.getElementById('zhs-ai-test-result');
        if (resBox) {
          resBox.innerHTML = '<div class="zhs-ai-test-msg">⏳ 正在测试连接 <code>' + esc(testCfg.model || '') + '</code>…</div>';
        }
        btn.disabled = true;
        callChatApi(
          [{ role: 'user', content: '请只回复 OK 两个字母。' }],
          null,
          testCfg
        ).then(function (r) {
          btn.disabled = false;
          if (!resBox) return;
          if (r && r.ok) {
            var fbNote = r.fallbackFrom ? '（' + r.fallbackFrom + ' 繁忙，已自动切换）' : '';
            resBox.innerHTML = '<div class="zhs-ai-test-msg is-ok">✅ 连接成功！模型 <code>' + esc(r.model || testCfg.model) + '</code>' + esc(fbNote) + ' 回复：' + esc(String(r.content || '').slice(0, 40)) + '</div>';
          } else {
            resBox.innerHTML = '<div class="zhs-ai-test-msg is-err">❌ 连接失败：' + esc((r && r.error) || '未知错误') + (r && r.detail ? '<div style="margin-top:4px;font-size:12px;opacity:0.85;">' + esc(String(r.detail).slice(0, 260)) + '</div>' : '') + '</div>';
          }
        });
        return;
      }
      if (action === 'diagnose-settings') {
        if (!settingsModalEl || !settingsModalEl._getDraft) return;
        var diagCfg = settingsModalEl._getDraft();
        var diagBox = document.getElementById('zhs-ai-test-result');
        if (diagBox) {
          diagBox.innerHTML = '<div class="zhs-ai-test-msg">正在并行诊断模型列表与各模型可用性，请稍候…</div>';
        }
        btn.disabled = true;
        var diagPromise;
        if (state.proxyAvailable) {
          var diagPayload = {
            baseUrl: diagCfg.baseUrl,
            apiKey: diagCfg.apiKey
          };
          if (!isGeminiBaseUrl(diagCfg.baseUrl) && diagCfg.model) {
            diagPayload.models = [diagCfg.model];
          }
          diagPromise = fetch('/api/diagnose', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(diagPayload)
          }).then(function (r) { return r.json(); });
        } else {
          diagPromise = runDirectDiagnose(diagCfg);
        }
        diagPromise
          .then(function (data) {
            btn.disabled = false;
            if (!diagBox) return;
            if (!data || !data.ok) {
              diagBox.innerHTML = '<div class="zhs-ai-test-msg is-err">❌ 诊断失败：' + esc((data && data.error) || '未知错误') + '</div>';
              return;
            }
            var lm = data.listModels || {};
            var probes = Array.isArray(data.probes) ? data.probes : [];
            var summary = String(data.summary || '');
            var rowsHtml = probes.map(function (p) {
              var infoText = p.ok ? ('回复：' + (p.reply || 'OK')) : (p.message || '');
              return (
                '<tr>' +
                  '<td><code>' + esc(p.model || '') + '</code></td>' +
                  '<td style="text-align:center;">' + (p.ok ? '✅' : '❌') + '</td>' +
                  '<td>' + esc(String(p.http)) + '</td>' +
                  '<td>' + esc(p.upstreamStatus || '-') + '</td>' +
                  '<td>' + esc(String(p.latencyMs)) + 'ms</td>' +
                  '<td>' + esc(infoText) + '</td>' +
                '</tr>'
              );
            }).join('');
            var listLine = '模型列表接口：HTTP ' + String(lm.http || 0) + '，共 ' + String(lm.count || 0) + ' 个模型' + (lm.error ? '（' + lm.error + '）' : '');
            var reportLines = [
              '【ZHS AI 助教诊断报告】',
              'Base URL: ' + diagCfg.baseUrl,
              '结论: ' + summary,
              listLine
            ];
            probes.forEach(function (p) {
              reportLines.push(
                '- ' + p.model + ' | ' + (p.ok ? 'OK' : 'FAIL') +
                ' | HTTP ' + p.http +
                ' | ' + (p.upstreamStatus || '-') +
                ' | ' + p.latencyMs + 'ms | ' +
                (p.ok ? (p.reply || 'OK') : (p.message || ''))
              );
            });
            settingsModalEl._lastDiagText = reportLines.join('\n');

            var allOk = probes.length > 0 && probes.every(function (p) { return p.ok; });
            var recModel = data.recommendedModel || '';
            var recBtnHtml = (recModel && recModel !== diagCfg.model)
              ? '<button type="button" class="zhs-btn zhs-btn-primary zhs-btn-sm" data-ai-action="apply-recommended-model" data-model="' + esc(recModel) + '">切换为最快可用模型 ' + esc(recModel) + ' 并保存</button>'
              : '';
            diagBox.innerHTML =
              '<div class="zhs-ai-test-msg ' + (allOk ? 'is-ok' : '') + '">' +
                '<div style="font-weight:700;margin-bottom:8px;">' + esc(summary) + '</div>' +
                (rowsHtml
                  ? '<div class="zhs-ai-diag-wrap"><table class="zhs-ai-diag-table">' +
                      '<thead><tr><th>模型</th><th>结果</th><th>HTTP</th><th>上游状态</th><th>耗时</th><th>信息</th></tr></thead>' +
                      '<tbody>' + rowsHtml + '</tbody>' +
                    '</table></div>'
                  : '') +
                '<div class="zhs-muted" style="font-size:12px;margin-top:8px;">' + esc(listLine) + '</div>' +
                '<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;">' +
                  recBtnHtml +
                  '<button type="button" class="zhs-btn zhs-btn-outline zhs-btn-sm" data-ai-action="copy-diag">复制诊断结果</button>' +
                '</div>' +
              '</div>';
          })
          .catch(function (err) {
            btn.disabled = false;
            if (diagBox) {
              diagBox.innerHTML = '<div class="zhs-ai-test-msg is-err">❌ 诊断请求失败：' + esc(err ? err.message : '网络错误') + '</div>';
            }
          });
        return;
      }
      if (action === 'copy-diag') {
        if (settingsModalEl && settingsModalEl._lastDiagText) {
          copyText(settingsModalEl._lastDiagText);
        }
        return;
      }
    });
  }

  function copyText(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () {
        toast('已复制到剪贴板', 'success');
      }).catch(function () {
        fallbackCopy(txt);
      });
    } else {
      fallbackCopy(txt);
    }
  }

  function fallbackCopy(txt) {
    var ta = document.createElement('textarea');
    ta.value = txt;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      toast('已复制到剪贴板', 'success');
    } catch (e) {
      toast('复制失败，请手动选中复制', 'error');
    }
    document.body.removeChild(ta);
  }

  // ==================== Public API ====================

  function openDrawer(quoteText) {
    ensureRoot();
    if (quoteText) state.quotedText = String(quoteText);
    state.open = true;
    hideFloat();
    renderDrawer();
    if (!state.proxyChecked) checkProxyHealth();
  }

  function closeDrawer() {
    state.open = false;
    hideFloat();
    if (drawerEl) {
      drawerEl.classList.remove('is-open');
      drawerEl.setAttribute('aria-hidden', 'true');
    }
    if (backdropEl) backdropEl.hidden = true;
  }

  function toggleDrawer() {
    if (state.open) closeDrawer();
    else openDrawer();
  }

  function onContextChange() {
    var ctx = getAppContext();
    var nextKey = getContextKey(ctx);
    if (nextKey !== state.currentCtxKey) {
      state.currentCtxKey = nextKey;
      state.quotedText = '';
    }
    if (state.open) {
      renderDrawer();
    }
  }

  function isOpen() {
    return state.open || state.settingsOpen;
  }

  function handleEscape() {
    if (state.settingsOpen) {
      closeSettingsModal();
      return true;
    }
    if (state.open) {
      closeDrawer();
      return true;
    }
    return false;
  }

  ensureRoot();
  checkProxyHealth();

  window.ZHS_AI_TUTOR = {
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    toggleDrawer: toggleDrawer,
    openSettings: openSettingsModal,
    onContextChange: onContextChange,
    isOpen: isOpen,
    handleEscape: handleEscape,
    getConfigSummary: function () {
      return {
        provider: state.config.provider,
        baseUrl: state.config.baseUrl,
        model: state.config.model,
        hasKey: Boolean(state.config.apiKey),
        tutorMode: state.config.tutorMode
      };
    }
  };
})();

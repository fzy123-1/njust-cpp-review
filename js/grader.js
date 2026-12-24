/**
 * 智慧树风格 · 南理工 C++ 期末复习刷题网站
 * js/grader.js — 智能判题引擎（支持 C++ 表达式归一化、数值等值、精准文本、编程题自评）
 */
(function () {
  'use strict';

  var FULLWIDTH_MAP = {
    '＝': '=',
    '；': ';',
    '，': ',',
    '（': '(',
    '）': ')',
    '［': '[',
    '］': ']',
    '｛': '{',
    '｝': '}',
    '＆': '&',
    '｜': '|',
    '＜': '<',
    '＞': '>',
    '！': '!',
    '＋': '+',
    '－': '-',
    '＊': '*',
    '／': '/',
    '％': '%',
    '：': ':',
    '？': '?',
    '　': ' ',
    '“': '"',
    '”': '"',
    '‘': "'",
    '’': "'"
  };

  var FULLWIDTH_DIGIT_MAP = {
    '０': '0', '１': '1', '２': '2', '３': '3', '４': '4',
    '５': '5', '６': '6', '７': '7', '８': '8', '９': '9',
    '．': '.', '－': '-', '＋': '+', 'ｅ': 'e', 'Ｅ': 'E'
  };

  function isPunctOrOp(ch) {
    return '=;,()[]{}&|<>!+-*/%:?.'.indexOf(ch) !== -1;
  }

  function isIdentChar(ch) {
    if (!ch) return false;
    var code = ch.charCodeAt(0);
    return (
      (code >= 48 && code <= 57) ||
      (code >= 65 && code <= 90) ||
      (code >= 97 && code <= 122) ||
      ch === '_'
    );
  }

  /**
   * 归一化 C++ 表达式：
   * - 保留字符串字面量 "..." 和字符字面量 '...' 内部空格与转义
   * - 将全角标点转为 ASCII
   * - 折叠操作符与标点周围的多余空格（不破坏标识符/关键字之间的空格，如 `return false`）
   * - 忽略末尾单个分号 `;`
   */
  function normalizeCppExpr(str) {
    if (str === null || str === undefined) return '';
    var input = String(str).trim();
    if (!input) return '';

    // 1. 按字面量切分，仅对字面量外部做全角转换和空白规范化
    var parts = [];
    var i = 0;
    var len = input.length;
    var buf = '';

    while (i < len) {
      var ch = input[i];
      if (ch === '"' || ch === "'" || ch === '“' || ch === '”' || ch === '‘' || ch === '’') {
        if (buf) {
          parts.push({ type: 'code', text: buf });
          buf = '';
        }
        var quote = (ch === '“' || ch === '”') ? '"' : ((ch === '‘' || ch === '’') ? "'" : ch);
        var lit = quote;
        i += 1;
        while (i < len) {
          var c = input[i];
          if (c === '\\' && i + 1 < len) {
            lit += c + input[i + 1];
            i += 2;
            continue;
          }
          if (
            c === quote ||
            (quote === '"' && (c === '“' || c === '”')) ||
            (quote === "'" && (c === '‘' || c === '’'))
          ) {
            lit += quote;
            i += 1;
            break;
          }
          lit += c;
          i += 1;
        }
        parts.push({ type: 'literal', text: lit });
      } else {
        buf += Object.prototype.hasOwnProperty.call(FULLWIDTH_MAP, ch) ? FULLWIDTH_MAP[ch] : ch;
        i += 1;
      }
    }
    if (buf) {
      parts.push({ type: 'code', text: buf });
    }

    // 2. 规范化每个 code 片段的空白
    var normalized = '';
    for (var p = 0; p < parts.length; p += 1) {
      var part = parts[p];
      if (part.type === 'literal') {
        normalized += part.text;
        continue;
      }
      var text = part.text.replace(/\s+/g, ' ');
      var out = '';
      for (var k = 0; k < text.length; k += 1) {
        var cur = text[k];
        if (cur === ' ') {
          var prev = out.length > 0 ? out[out.length - 1] : (normalized.length > 0 ? normalized[normalized.length - 1] : '');
          var next = k + 1 < text.length ? text[k + 1] : (p + 1 < parts.length ? parts[p + 1].text[0] : '');
          if (!prev || !next) continue;
          // 仅当两侧均为标识符/关键字字符时保留单个空格（如 `return false` / `delete p1` / `int x`）
          if (isIdentChar(prev) && isIdentChar(next)) {
            out += ' ';
          } else if (isPunctOrOp(prev) || isPunctOrOp(next)) {
            // 特殊保护：避免 `a + + b` 变成 `a++b`，或 `a - - b` 变成 `a--b`
            if ((prev === '+' && next === '+') || (prev === '-' && next === '-')) {
              out += ' ';
            }
            // 否则去除空格
          } else {
            out += ' ';
          }
        } else {
          out += cur;
        }
      }
      normalized += out;
    }

    normalized = normalized.trim();
    // 3. 去除单个末尾分号（两侧都去，兼容 `a=1` 与 `a=1;`）
    if (normalized.length > 1 && normalized[normalized.length - 1] === ';') {
      // 保留多语句里非末尾分号，仅剥离最末尾一个分号
      normalized = normalized.slice(0, -1).trim();
    }
    return normalized;
  }

  function normalizeExact(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .split('\n')
      .map(function (line) { return line.replace(/[ \t]+$/g, ''); })
      .join('\n')
      .trim();
  }

  function normalizeNumberStr(str) {
    if (str === null || str === undefined) return '';
    var s = String(str).trim();
    var out = '';
    for (var i = 0; i < s.length; i += 1) {
      var ch = s[i];
      out += Object.prototype.hasOwnProperty.call(FULLWIDTH_DIGIT_MAP, ch) ? FULLWIDTH_DIGIT_MAP[ch] : ch;
    }
    return out.trim();
  }

  function parseStrictNumber(str) {
    var s = normalizeNumberStr(str);
    if (!s) return null;
    if (!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(s)) return null;
    var n = Number(s);
    return Number.isFinite(n) ? n : null;
  }

  function roundScore(val) {
    return Math.round(val * 100) / 100;
  }

  function gradeBlank(userVal, blankDef) {
    var rawUser = userVal === null || userVal === undefined ? '' : String(userVal);
    var accepted = blankDef && Array.isArray(blankDef.accepted) ? blankDef.accepted : [];
    var mode = (blankDef && blankDef.mode) || 'cpp_expr';
    var primaryExpected = accepted.length > 0 ? String(accepted[0]) : '';
    var isCorrect = false;

    if (mode === 'number') {
      var uNum = parseStrictNumber(rawUser);
      if (uNum !== null) {
        isCorrect = accepted.some(function (cand) {
          var cNum = parseStrictNumber(cand);
          if (cNum !== null) {
            var tol = 1e-9 * Math.max(1, Math.abs(cNum));
            return Math.abs(uNum - cNum) <= tol;
          }
          return normalizeExact(rawUser) === normalizeExact(cand);
        });
      } else {
        var uTrim = normalizeExact(rawUser);
        isCorrect = uTrim.length > 0 && accepted.some(function (cand) {
          return uTrim === normalizeExact(cand);
        });
      }
    } else if (mode === 'exact_trim') {
      var uExact = normalizeExact(rawUser);
      isCorrect = accepted.some(function (cand) {
        return uExact === normalizeExact(cand);
      });
    } else {
      // default: cpp_expr
      var uExpr = normalizeCppExpr(rawUser);
      isCorrect = uExpr.length > 0 && accepted.some(function (cand) {
        return uExpr === normalizeCppExpr(cand);
      });
    }

    return {
      isCorrect: isCorrect,
      expected: primaryExpected,
      accepted: accepted,
      user: rawUser.trim(),
      mode: mode
    };
  }

  function gradeQuestion(question, userAnswer, codingStatus) {
    if (!question) {
      return {
        isCorrect: false,
        earnedScore: 0,
        maxScore: 0,
        answered: false,
        status: 'unanswered'
      };
    }

    var maxScore = Number(question.score) || 0;
    var type = question.type;

    if (type === 'single') {
      var chosen = typeof userAnswer === 'string' ? userAnswer.trim().toUpperCase() : '';
      var answered = chosen.length > 0;
      var expected = String(question.answer || '').trim().toUpperCase();
      var correct = answered && chosen === expected;
      return {
        isCorrect: correct,
        earnedScore: correct ? maxScore : 0,
        maxScore: maxScore,
        answered: answered,
        userAnswer: chosen,
        expected: expected,
        status: !answered ? 'unanswered' : (correct ? 'correct' : 'wrong'),
        detail: correct ? '回答正确' : (answered ? ('正确答案：' + expected) : '未作答')
      };
    }

    if (type === 'fill' || type === 'reading' || type === 'complete') {
      var blanks = Array.isArray(question.blanks) ? question.blanks : [];
      var arr = Array.isArray(userAnswer) ? userAnswer : [];
      var blankResults = blanks.map(function (b, idx) {
        return gradeBlank(arr[idx] !== undefined ? arr[idx] : '', b);
      });
      var anyAnswered = arr.some(function (v) {
        return String(v === undefined || v === null ? '' : v).trim().length > 0;
      });
      var correctBlanks = blankResults.filter(function (r) { return r.isCorrect; }).length;
      var totalBlanks = blanks.length;
      var allCorrect = totalBlanks > 0 && correctBlanks === totalBlanks;
      var earned = totalBlanks > 0 ? roundScore((correctBlanks / totalBlanks) * maxScore) : 0;
      var status = !anyAnswered ? 'unanswered' : (allCorrect ? 'correct' : (correctBlanks > 0 ? 'partial' : 'wrong'));
      return {
        isCorrect: allCorrect,
        earnedScore: earned,
        maxScore: maxScore,
        answered: anyAnswered,
        correctBlanks: correctBlanks,
        totalBlanks: totalBlanks,
        blankResults: blankResults,
        status: status,
        detail: anyAnswered
          ? ('答对 ' + correctBlanks + ' / ' + totalBlanks + ' 空')
          : '未作答'
      };
    }

    if (type === 'coding') {
      var codeText = '';
      var selfSt = codingStatus || '';
      if (userAnswer && typeof userAnswer === 'object' && !Array.isArray(userAnswer)) {
        codeText = typeof userAnswer.code === 'string' ? userAnswer.code : '';
        if (!selfSt && typeof userAnswer.selfStatus === 'string') {
          selfSt = userAnswer.selfStatus;
        }
      } else if (typeof userAnswer === 'string') {
        codeText = userAnswer;
      }

      var starter = typeof question.starterCode === 'string' ? question.starterCode.trim() : '';
      var hasCustomCode = codeText.trim().length > 0 && codeText.trim() !== starter;
      var isAnswered = hasCustomCode || selfSt === 'mastered' || selfSt === 'partial' || selfSt === 'review';

      if (selfSt === 'mastered') {
        return {
          isCorrect: true,
          earnedScore: maxScore,
          maxScore: maxScore,
          answered: true,
          selfStatus: 'mastered',
          status: 'mastered',
          detail: '自评：已掌握'
        };
      }
      if (selfSt === 'partial') {
        return {
          isCorrect: false,
          earnedScore: roundScore(maxScore * 0.5),
          maxScore: maxScore,
          answered: true,
          selfStatus: 'partial',
          status: 'partial',
          detail: '自评：部分掌握（按 50% 计分）'
        };
      }
      if (selfSt === 'review') {
        return {
          isCorrect: false,
          earnedScore: 0,
          maxScore: maxScore,
          answered: true,
          selfStatus: 'review',
          status: 'review',
          detail: '自评：需复习'
        };
      }
      return {
        isCorrect: false,
        earnedScore: 0,
        maxScore: maxScore,
        answered: isAnswered,
        selfStatus: '',
        status: isAnswered ? 'pending' : 'unanswered',
        detail: isAnswered ? '已编写代码，待自评' : '未作答'
      };
    }

    return {
      isCorrect: false,
      earnedScore: 0,
      maxScore: maxScore,
      answered: false,
      status: 'unanswered'
    };
  }

  window.ZHS_GRADER = {
    normalizeCppExpr: normalizeCppExpr,
    normalizeExact: normalizeExact,
    gradeBlank: gradeBlank,
    gradeQuestion: gradeQuestion
  };
})();

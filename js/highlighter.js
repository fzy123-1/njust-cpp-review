(function (global) {
  'use strict';

  const KEYWORDS = new Set([
    'int', 'char', 'double', 'float', 'void', 'bool', 'long', 'short',
    'signed', 'unsigned', 'struct', 'class', 'enum', 'union', 'static',
    'const', 'return', 'if', 'else', 'for', 'while', 'do', 'switch',
    'case', 'default', 'break', 'continue', 'new', 'delete', 'sizeof',
    'typedef', 'using', 'namespace', 'nullptr', 'true', 'false', 'auto',
    'NULL', 'inline', 'extern', 'public', 'private', 'protected',
    'template', 'typename', 'operator', 'this', 'volatile', 'goto',
    'try', 'catch', 'throw'
  ]);

  const PREPROCESSOR_RE = /^#[ \t]*(?:include|define|ifndef|ifdef|undef|endif|elif|if|else|pragma)\b/;

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function appendMultilineToken(lines, tokenClass, text) {
    const parts = text.split('\n');
    for (let i = 0; i < parts.length; i++) {
      if (i > 0) lines.push('');
      if (parts[i].length > 0) {
        const escaped = escapeHtml(parts[i]);
        if (tokenClass) {
          lines[lines.length - 1] += '<span class="' + tokenClass + '">' + escaped + '</span>';
        } else {
          lines[lines.length - 1] += escaped;
        }
      }
    }
  }

  function isIdentStart(ch) {
    return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || ch === '_';
  }

  function isIdentPart(ch) {
    return isIdentStart(ch) || (ch >= '0' && ch <= '9');
  }

  function isDigit(ch) {
    return ch >= '0' && ch <= '9';
  }

  function isHexDigit(ch) {
    return isDigit(ch) || (ch >= 'a' && ch <= 'f') || (ch >= 'A' && ch <= 'F');
  }

  function highlightCpp(code, options) {
    const opts = options || {};
    const showLineNumbers = opts.showLineNumbers !== false;
    const startLine = Number.isFinite(opts.startLine) ? opts.startLine : 1;
    const extraClass = opts.className ? ' ' + escapeHtml(opts.className) : '';

    const src = String(code === null || code === undefined ? '' : code)
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n');

    const lines = [''];
    const len = src.length;
    let i = 0;
    let atLineStart = true;
    let afterInclude = false;

    while (i < len) {
      const ch = src[i];
      const next = i + 1 < len ? src[i + 1] : '';

      // 1. Newline
      if (ch === '\n') {
        lines.push('');
        i += 1;
        atLineStart = true;
        afterInclude = false;
        continue;
      }

      // 2. Horizontal whitespace
      if (ch === ' ' || ch === '\t') {
        let j = i + 1;
        while (j < len && (src[j] === ' ' || src[j] === '\t')) j++;
        lines[lines.length - 1] += src.slice(i, j);
        i = j;
        continue;
      }

      // 3. Single-line comment //...
      if (ch === '/' && next === '/') {
        let j = i + 2;
        while (j < len && src[j] !== '\n') j++;
        appendMultilineToken(lines, 'zhs-tok-com', src.slice(i, j));
        i = j;
        atLineStart = false;
        afterInclude = false;
        continue;
      }

      // 4. Multi-line comment /* ... */
      if (ch === '/' && next === '*') {
        let j = i + 2;
        while (j < len && !(src[j] === '*' && j + 1 < len && src[j + 1] === '/')) {
          j++;
        }
        if (j < len) j += 2;
        appendMultilineToken(lines, 'zhs-tok-com', src.slice(i, j));
        i = j;
        atLineStart = false;
        afterInclude = false;
        continue;
      }

      // 5. Blank placeholder {{BLANK_n}}
      if (ch === '{' && next === '{') {
        const blankMatch = /^\{\{BLANK_(\d+)\}\}/.exec(src.slice(i));
        if (blankMatch) {
          const idx = blankMatch[1];
          lines[lines.length - 1] +=
            '<span class="zhs-inline-blank" data-blank-index="' + idx +
            '" role="button" tabindex="0" title="点击定位到填空 ' + idx +
            '">[ 填空 ' + idx + ' ]</span>';
          i += blankMatch[0].length;
          atLineStart = false;
          afterInclude = false;
          continue;
        }
      }

      // 6. Header name after #include <...>
      if (afterInclude && ch === '<') {
        let j = i + 1;
        while (j < len && src[j] !== '>' && src[j] !== '\n') j++;
        if (j < len && src[j] === '>') {
          j += 1;
          appendMultilineToken(lines, 'zhs-tok-str', src.slice(i, j));
          i = j;
          atLineStart = false;
          afterInclude = false;
          continue;
        }
      }

      // 7. Preprocessor directive at start of line
      if (atLineStart && ch === '#') {
        const preMatch = PREPROCESSOR_RE.exec(src.slice(i));
        if (preMatch) {
          const directive = preMatch[0];
          appendMultilineToken(lines, 'zhs-tok-pre', directive);
          afterInclude = /^#[ \t]*include\b/.test(directive);
          i += directive.length;
          atLineStart = false;
          continue;
        }
      }

      // 8. String literal "..."
      if (ch === '"') {
        let j = i + 1;
        while (j < len) {
          if (src[j] === '\\' && j + 1 < len) {
            j += 2;
            continue;
          }
          if (src[j] === '"') {
            j += 1;
            break;
          }
          if (src[j] === '\n') {
            break;
          }
          j += 1;
        }
        appendMultilineToken(lines, 'zhs-tok-str', src.slice(i, j));
        i = j;
        atLineStart = false;
        afterInclude = false;
        continue;
      }

      // 9. Character literal '...'
      if (ch === '\'') {
        let j = i + 1;
        while (j < len) {
          if (src[j] === '\\' && j + 1 < len) {
            j += 2;
            continue;
          }
          if (src[j] === '\'') {
            j += 1;
            break;
          }
          if (src[j] === '\n') {
            break;
          }
          j += 1;
        }
        appendMultilineToken(lines, 'zhs-tok-str', src.slice(i, j));
        i = j;
        atLineStart = false;
        afterInclude = false;
        continue;
      }

      // 10. Numbers (hex, bin, float/scientific, int)
      if (isDigit(ch) || (ch === '.' && isDigit(next))) {
        let j = i;
        if (ch === '0' && (next === 'x' || next === 'X')) {
          j += 2;
          while (j < len && isHexDigit(src[j])) j++;
        } else if (ch === '0' && (next === 'b' || next === 'B')) {
          j += 2;
          while (j < len && (src[j] === '0' || src[j] === '1')) j++;
        } else {
          let seenDot = false;
          if (ch === '.') {
            seenDot = true;
            j += 1;
          }
          while (j < len && isDigit(src[j])) j++;
          if (!seenDot && j < len && src[j] === '.') {
            j += 1;
            while (j < len && isDigit(src[j])) j++;
          }
          if (j < len && (src[j] === 'e' || src[j] === 'E')) {
            let k = j + 1;
            if (k < len && (src[k] === '+' || src[k] === '-')) k++;
            if (k < len && isDigit(src[k])) {
              j = k;
              while (j < len && isDigit(src[j])) j++;
            }
          }
        }
        while (j < len && (src[j] === 'u' || src[j] === 'U' || src[j] === 'l' || src[j] === 'L' || src[j] === 'f' || src[j] === 'F')) {
          j++;
        }
        appendMultilineToken(lines, 'zhs-tok-num', src.slice(i, j));
        i = j;
        atLineStart = false;
        afterInclude = false;
        continue;
      }

      // 11. Identifiers and C++ keywords
      if (isIdentStart(ch)) {
        let j = i + 1;
        while (j < len && isIdentPart(src[j])) j++;
        const word = src.slice(i, j);
        if (KEYWORDS.has(word)) {
          appendMultilineToken(lines, 'zhs-tok-kw', word);
        } else {
          lines[lines.length - 1] += escapeHtml(word);
        }
        i = j;
        atLineStart = false;
        afterInclude = false;
        continue;
      }

      // 12. Any other single character (operators, punctuation, unicode)
      lines[lines.length - 1] += escapeHtml(ch);
      i += 1;
      atLineStart = false;
      afterInclude = false;
    }

    const htmlLines = lines.map(function (lineHtml, idx) {
      const content = lineHtml.length > 0 ? lineHtml : ' ';
      if (showLineNumbers) {
        return (
          '<div class="zhs-code-line">' +
          '<span class="zhs-code-ln" aria-hidden="true">' + (startLine + idx) + '</span>' +
          '<span class="zhs-code-text">' + content + '</span>' +
          '</div>'
        );
      }
      return (
        '<div class="zhs-code-line">' +
        '<span class="zhs-code-text">' + content + '</span>' +
        '</div>'
      );
    });

    const compact = Boolean(opts.compact);
    const headerHtml = compact
      ? ''
      : (
        '<div class="zhs-code-head" aria-hidden="true">' +
          '<span class="zhs-code-lang">C++14 · 点击行号标记追踪</span>' +
          '<button type="button" class="zhs-code-copy-btn" data-action="copy-code-block" title="复制代码">复制</button>' +
        '</div>'
      );

    return '<div class="zhs-code-block' + extraClass + '">' + headerHtml + '<div class="zhs-code-body">' + htmlLines.join('') + '</div></div>';
  }

  global.ZHS_HIGHLIGHT = {
    escapeHtml: escapeHtml,
    highlightCpp: highlightCpp
  };
})(window);

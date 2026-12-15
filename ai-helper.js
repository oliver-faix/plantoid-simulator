/**
 * Plantoid AI Helper:
 * - Builds compact prompts for any AI assistant (Copy/Paste) or OpenRouter Free
 * - Compiles compact Plantoid JSON (or raw Blockly XML) into valid Blockly XML
 * - Manages OpenRouter OAuth 2.0 PKCE authentication in the browser (no backend, no secret keys)
 */
(function (root) {
  'use strict';

  const OPENROUTER_KEY_STORAGE = 'plantoid_openrouter_key';
  const OPENROUTER_VERIFIER_STORAGE = 'plantoid_or_pkce_verifier';

  function escapeXml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function sanitizeVarName(raw) {
    const clean = String(raw || 'x').trim().replace(/[^a-zA-Z0-9_$]/g, '_');
    return clean || 'x';
  }

  function normalizeHexColor(val) {
    if (typeof val !== 'string') return null;
    const trimmed = val.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) {
      return trimmed.toLowerCase();
    }
    if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
      const r = trimmed[1];
      const g = trimmed[2];
      const b = trimmed[3];
      return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
    }
    return null;
  }

  /**
   * Extracts balanced JSON ({...} or [...]) or fenced code block from an AI reply.
   */
  function extractCodeCandidate(rawText) {
    const text = String(rawText || '').trim();
    if (!text) {
      throw new Error('Paste or generate an AI response first.');
    }

    // 1. Check for raw Blockly XML
    const xmlMatch = text.match(/<xml[\s>][\s\S]*<\/xml>/i);
    if (xmlMatch) {
      return { kind: 'xml', content: xmlMatch[0].trim() };
    }

    // 2. Check for fenced code block (```json ... ``` or ``` ... ```)
    const fenceRegex = /```(?:json|xml)?\s*([\s\S]*?)```/gi;
    let match;
    while ((match = fenceRegex.exec(text)) !== null) {
      const inner = match[1].trim();
      if (inner.startsWith('<xml')) {
        return { kind: 'xml', content: inner };
      }
      if (inner.startsWith('{') || inner.startsWith('[')) {
        return { kind: 'json', content: inner };
      }
    }

    // 3. Find first balanced JSON object or array in prose
    const firstObj = text.indexOf('{');
    const firstArr = text.indexOf('[');
    let start = -1;
    if (firstObj !== -1 && (firstArr === -1 || firstObj < firstArr)) {
      start = firstObj;
    } else if (firstArr !== -1) {
      start = firstArr;
    }
    if (start !== -1) {
      const openChar = text[start];
      const closeChar = openChar === '{' ? '}' : ']';
      let depth = 0;
      let inString = false;
      let escaped = false;
      for (let i = start; i < text.length; i++) {
        const ch = text[i];
        if (escaped) {
          escaped = false;
          continue;
        }
        if (ch === '\\' && inString) {
          escaped = true;
          continue;
        }
        if (ch === '"') {
          inString = !inString;
          continue;
        }
        if (!inString) {
          if (ch === openChar) depth++;
          else if (ch === closeChar) {
            depth--;
            if (depth === 0) {
              return { kind: 'json', content: text.slice(start, i + 1) };
            }
          }
        }
      }
    }

    throw new Error('Could not find valid Plantoid JSON or <xml> blocks in the AI reply.');
  }

  /**
   * Compiles a compact Plantoid JSON program or raw Blockly XML into validated Blockly XML.
   * Returns { name: string | null, xml: string }.
   */
  function compileAiOutputToXml(rawText) {
    const candidate = extractCodeCandidate(rawText);

    if (candidate.kind === 'xml') {
      if (typeof DOMParser !== 'undefined') {
        const doc = new DOMParser().parseFromString(candidate.content, 'text/xml');
        if (doc.querySelector('parsererror')) {
          throw new Error('The pasted XML has a syntax error and could not be parsed.');
        }
        if (typeof Blockly !== 'undefined' && Blockly.Blocks) {
          const blocks = doc.querySelectorAll('block, shadow');
          if (blocks.length === 0) {
            throw new Error('The XML contains no Blockly blocks.');
          }
          for (const el of blocks) {
            const type = el.getAttribute('type');
            if (!type || !Blockly.Blocks[type]) {
              throw new Error(`Unsupported Blockly block type: "${type || '(missing)'}".`);
            }
          }
        }
      }
      return { name: null, xml: candidate.content };
    }

    let parsed;
    try {
      parsed = JSON.parse(candidate.content);
    } catch (err) {
      throw new Error(`Invalid JSON in AI reply: ${err.message}`);
    }

    let suggestedName = null;
    let rootBlocks = null;
    if (Array.isArray(parsed)) {
      rootBlocks = parsed;
    } else if (parsed && typeof parsed === 'object') {
      if (typeof parsed.name === 'string' && parsed.name.trim()) {
        suggestedName = parsed.name.trim().slice(0, 48);
      }
      rootBlocks = Array.isArray(parsed.blocks) ? parsed.blocks : null;
    }

    if (!rootBlocks || rootBlocks.length === 0) {
      throw new Error('JSON must contain a non-empty "blocks" array.');
    }

    const usedVars = new Map(); // cleanName -> varId

    function registerVar(rawName) {
      const clean = sanitizeVarName(rawName);
      if (!usedVars.has(clean)) {
        usedVars.set(clean, `var_${clean}`);
      }
      return { name: clean, id: usedVars.get(clean) };
    }

    function compileNumber(expr, fallback = 0) {
      if (expr === undefined || expr === null) {
        return `<shadow type="plantoid_number"><field name="NUM">${fallback}</field></shadow>`;
      }
      if (typeof expr === 'number') {
        if (!Number.isFinite(expr)) {
          throw new Error('Number expression cannot be Infinity or NaN.');
        }
        return `<shadow type="plantoid_number"><field name="NUM">${expr}</field></shadow>`;
      }
      if (typeof expr === 'string') {
        const trimmed = expr.trim();
        if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
          return `<shadow type="plantoid_number"><field name="NUM">${trimmed}</field></shadow>`;
        }
        const v = registerVar(trimmed);
        return `<block type="plantoid_var_get"><field name="VAR" id="${escapeXml(v.id)}">${escapeXml(v.name)}</field></block>`;
      }
      if (typeof expr === 'object') {
        if (Array.isArray(expr.rand) && expr.rand.length >= 2) {
          return (
            `<block type="plantoid_random_int">` +
            `<value name="FROM">${compileNumber(expr.rand[0], 0)}</value>` +
            `<value name="TO">${compileNumber(expr.rand[1], 21)}</value>` +
            `</block>`
          );
        }
        const t = String(expr.t || expr.type || '').toLowerCase();
        if (t === 'rand' || t === 'random' || t === 'random_int' || t === 'plantoid_random_int') {
          return (
            `<block type="plantoid_random_int">` +
            `<value name="FROM">${compileNumber(expr.from ?? expr.a, 0)}</value>` +
            `<value name="TO">${compileNumber(expr.to ?? expr.b, 21)}</value>` +
            `</block>`
          );
        }
        if (t === 'var' || typeof expr.var === 'string') {
          const v = registerVar(expr.var || expr.name);
          return `<block type="plantoid_var_get"><field name="VAR" id="${escapeXml(v.id)}">${escapeXml(v.name)}</field></block>`;
        }
        if (expr.op !== undefined) {
          const opRaw = String(expr.op).trim().toUpperCase();
          const opMap = {
            '+': 'ADD',
            ADD: 'ADD',
            '-': 'MINUS',
            MINUS: 'MINUS',
            '*': 'MULTIPLY',
            '×': 'MULTIPLY',
            MUL: 'MULTIPLY',
            MULTIPLY: 'MULTIPLY',
            '/': 'DIVIDE',
            '÷': 'DIVIDE',
            DIV: 'DIVIDE',
            DIVIDE: 'DIVIDE',
            '^': 'POWER',
            '**': 'POWER',
            POW: 'POWER',
            POWER: 'POWER'
          };
          const opCode = opMap[opRaw];
          if (!opCode) {
            throw new Error(`Unsupported math operator "${expr.op}". Use +, -, *, /, or ^.`);
          }
          return (
            `<block type="plantoid_arithmetic">` +
            `<field name="OP">${opCode}</field>` +
            `<value name="A">${compileNumber(expr.a ?? expr.left, 0)}</value>` +
            `<value name="B">${compileNumber(expr.b ?? expr.right, 1)}</value>` +
            `</block>`
          );
        }
      }
      throw new Error(`Invalid number expression: ${JSON.stringify(expr)}`);
    }

    function compileColor(expr) {
      if (expr === undefined || expr === null) {
        return `<shadow type="plantoid_colour_picker"><field name="COLOUR">#ff0000</field></shadow>`;
      }
      if (typeof expr === 'string') {
        if (expr.trim().toLowerCase() === 'random') {
          return `<block type="plantoid_random_colour"></block>`;
        }
        const hex = normalizeHexColor(expr);
        if (hex) {
          return `<shadow type="plantoid_colour_picker"><field name="COLOUR">${hex}</field></shadow>`;
        }
        throw new Error(`Unsupported color string "${expr}". Use "#rrggbb", "random", or {"hsl":[h,s,l]}.`);
      }
      if (typeof expr === 'object') {
        const t = String(expr.t || expr.type || '').toLowerCase();
        if (expr.randomColor === true || expr.random === true || t === 'random' || t === 'random_color' || t === 'plantoid_random_colour') {
          return `<block type="plantoid_random_colour"></block>`;
        }
        if (Array.isArray(expr.hsl)) {
          const [h, s, l] = expr.hsl;
          return (
            `<block type="plantoid_hsl_color">` +
            `<value name="HUE">${compileNumber(h, 0)}</value>` +
            `<value name="SAT">${compileNumber(s, 100)}</value>` +
            `<value name="LIGHT">${compileNumber(l, 50)}</value>` +
            `</block>`
          );
        }
        if (expr.h !== undefined || expr.hue !== undefined || t === 'hsl' || t === 'plantoid_hsl_color') {
          return (
            `<block type="plantoid_hsl_color">` +
            `<value name="HUE">${compileNumber(expr.h ?? expr.hue, 0)}</value>` +
            `<value name="SAT">${compileNumber(expr.s ?? expr.sat ?? 100, 100)}</value>` +
            `<value name="LIGHT">${compileNumber(expr.l ?? expr.light ?? 50, 50)}</value>` +
            `</block>`
          );
        }
      }
      throw new Error(`Invalid color expression: ${JSON.stringify(expr)}`);
    }

    function compileCompare(cond) {
      if (!cond || typeof cond !== 'object') {
        throw new Error('Loop/if condition must be an object like {"cmp":"<","a":"y","b":28}.');
      }
      const rawOp = String(cond.cmp ?? cond.op ?? '==').trim().toUpperCase();
      const cmpMap = {
        '=': 'EQ',
        '==': 'EQ',
        '===': 'EQ',
        EQ: 'EQ',
        '!=': 'NEQ',
        '!==': 'NEQ',
        '≠': 'NEQ',
        NEQ: 'NEQ',
        '<': 'LT',
        LT: 'LT',
        '<=': 'LTE',
        '≤': 'LTE',
        LTE: 'LTE',
        '>': 'GT',
        GT: 'GT',
        '>=': 'GTE',
        '≥': 'GTE',
        GTE: 'GTE'
      };
      const opCode = cmpMap[rawOp];
      if (!opCode) {
        throw new Error(`Unsupported comparison operator "${rawOp}". Use ==, !=, <, <=, >, or >=.`);
      }
      return (
        `<block type="plantoid_compare">` +
        `<field name="OP">${opCode}</field>` +
        `<value name="A">${compileNumber(cond.a ?? cond.left, 0)}</value>` +
        `<value name="B">${compileNumber(cond.b ?? cond.right, 0)}</value>` +
        `</block>`
      );
    }

    function compileStatementNode(node, isRootBlock) {
      if (!node || typeof node !== 'object') {
        throw new Error('Each block entry must be an object with a "t" (type) property.');
      }
      const rawType = String(node.t || node.type || '').trim().toLowerCase();
      const posAttr = isRootBlock ? ' x="40" y="20"' : '';

      switch (rawType) {
        case 'color_all':
        case 'plantoid_color_all':
          return {
            type: 'plantoid_color_all',
            attrs: posAttr,
            inner: `<value name="COLOR">${compileColor(node.color)}</value>`
          };

        case 'display':
        case 'plantoid_display':
          return {
            type: 'plantoid_display',
            attrs: posAttr,
            inner: ''
          };

        case 'set_branch':
        case 'plantoid_set_branch':
          return {
            type: 'plantoid_set_branch',
            attrs: posAttr,
            inner:
              `<value name="BRANCH">${compileNumber(node.branch, 0)}</value>` +
              `<value name="COLOR">${compileColor(node.color)}</value>`
          };

        case 'set_branches':
        case 'set_branches_range':
        case 'plantoid_set_branches_range':
          return {
            type: 'plantoid_set_branches_range',
            attrs: posAttr,
            inner:
              `<value name="FROM">${compileNumber(node.from ?? node.bFrom, 0)}</value>` +
              `<value name="TO">${compileNumber(node.to ?? node.bTo, 21)}</value>` +
              `<value name="COLOR">${compileColor(node.color)}</value>`
          };

        case 'set_rect':
        case 'set_pixels_branches':
        case 'plantoid_set_pixels_branches':
          return {
            type: 'plantoid_set_pixels_branches',
            attrs: posAttr,
            inner:
              `<value name="P_FROM">${compileNumber(node.pFrom ?? node.yFrom ?? 0, 0)}</value>` +
              `<value name="P_TO">${compileNumber(node.pTo ?? node.yTo ?? 27, 27)}</value>` +
              `<value name="B_FROM">${compileNumber(node.bFrom ?? node.xFrom ?? 0, 0)}</value>` +
              `<value name="B_TO">${compileNumber(node.bTo ?? node.xTo ?? 21, 21)}</value>` +
              `<value name="COLOR">${compileColor(node.color)}</value>`
          };

        case 'set_pixel':
        case 'plantoid_set_pixel':
          return {
            type: 'plantoid_set_pixel',
            attrs: posAttr,
            inner:
              `<value name="PIXEL">${compileNumber(node.pixel, 0)}</value>` +
              `<value name="COLOR">${compileColor(node.color)}</value>`
          };

        case 'set_xy':
        case 'set_pixel_xy':
        case 'plantoid_set_pixel_xy':
          return {
            type: 'plantoid_set_pixel_xy',
            attrs: posAttr,
            inner:
              `<value name="X">${compileNumber(node.x, 0)}</value>` +
              `<value name="Y">${compileNumber(node.y, 0)}</value>` +
              `<value name="COLOR">${compileColor(node.color)}</value>`
          };

        case 'wait':
        case 'plantoid_wait':
          return {
            type: 'plantoid_wait',
            attrs: posAttr,
            inner: `<value name="SECONDS">${compileNumber(node.sec ?? node.seconds ?? 0.1, 0.1)}</value>`
          };

        case 'forever':
        case 'plantoid_forever': {
          const doXml = compileStatementList(node.do || node.body || [], false);
          return {
            type: 'plantoid_forever',
            attrs: posAttr,
            inner: doXml ? `<statement name="DO">${doXml}</statement>` : ''
          };
        }

        case 'repeat':
        case 'plantoid_repeat': {
          const doXml = compileStatementList(node.do || node.body || [], false);
          return {
            type: 'plantoid_repeat',
            attrs: posAttr,
            inner:
              `<value name="TIMES">${compileNumber(node.times ?? 10, 10)}</value>` +
              (doXml ? `<statement name="DO">${doXml}</statement>` : '')
          };
        }

        case 'while':
        case 'plantoid_while': {
          const doXml = compileStatementList(node.do || node.body || [], false);
          return {
            type: 'plantoid_while',
            attrs: posAttr,
            inner:
              `<value name="COND">${compileCompare(node.cond)}</value>` +
              (doXml ? `<statement name="DO">${doXml}</statement>` : '')
          };
        }

        case 'if':
        case 'if_else':
        case 'plantoid_if_else': {
          const doXml = compileStatementList(node.do || node.then || [], false);
          const elseXml = Array.isArray(node.else) && node.else.length > 0
            ? compileStatementList(node.else, false)
            : '';
          return {
            type: 'plantoid_if_else',
            attrs: posAttr,
            inner:
              `<value name="COND">${compileCompare(node.cond)}</value>` +
              (doXml ? `<statement name="DO">${doXml}</statement>` : '') +
              (elseXml ? `<statement name="ELSE">${elseXml}</statement>` : '')
          };
        }

        case 'set':
        case 'var_set':
        case 'plantoid_var_set': {
          const v = registerVar(node.var);
          return {
            type: 'plantoid_var_set',
            attrs: posAttr,
            inner:
              `<field name="VAR" id="${escapeXml(v.id)}">${escapeXml(v.name)}</field>` +
              `<value name="VALUE">${compileNumber(node.val ?? node.value ?? 0, 0)}</value>`
          };
        }

        case 'change':
        case 'var_change':
        case 'plantoid_var_change': {
          const v = registerVar(node.var);
          return {
            type: 'plantoid_var_change',
            attrs: posAttr,
            inner:
              `<field name="VAR" id="${escapeXml(v.id)}">${escapeXml(v.name)}</field>` +
              `<value name="DELTA">${compileNumber(node.by ?? node.delta ?? 1, 1)}</value>`
          };
        }

        default:
          throw new Error(`Unknown block type "${rawType}".`);
      }
    }

    function compileStatementList(list, isTopLevel) {
      if (!Array.isArray(list) || list.length === 0) return '';
      const compiled = list.map((node, idx) => compileStatementNode(node, isTopLevel && idx === 0));
      let xml = '';
      for (let i = compiled.length - 1; i >= 0; i--) {
        const item = compiled[i];
        const nextTag = xml ? `<next>${xml}</next>` : '';
        xml = `<block type="${item.type}"${item.attrs}>${item.inner}${nextTag}</block>`;
      }
      return xml;
    }

    const bodyXml = compileStatementList(rootBlocks, true);

    // Ensure default x, y, z exist cleanly along with any custom variables
    registerVar('x');
    registerVar('y');
    registerVar('z');

    let varsXml = '<variables>';
    for (const [name, id] of usedVars.entries()) {
      varsXml += `<variable id="${escapeXml(id)}">${escapeXml(name)}</variable>`;
    }
    varsXml += '</variables>';

    return {
      name: suggestedName,
      xml: `<xml>${varsXml}${bodyXml}</xml>`
    };
  }

  function buildAiPrompt(userDescription, currentJsCodeOrNull) {
    const desc = String(userDescription || '').trim() || 'Create an impressive colorful light animation.';
    const parts = [
      'Create a program for the Plantoid virtual LED tree (22 branches x=0..21 left-to-right, height y=0..27 bottom-to-top, branch fork near y=12).',
      'Return ONLY valid JSON inside a ```json code block with {"name":"Short Title","blocks":[...]}. No extra commentary.',
      '',
      'Supported block objects in "blocks":',
      '- {"t":"set","var":"x","val":<num>} | {"t":"change","var":"x","by":<num>}',
      '- {"t":"forever","do":[...]} | {"t":"repeat","times":<num>,"do":[...]}',
      '- {"t":"while","cond":{"cmp":"<","a":"y","b":28},"do":[...]}',
      '- {"t":"if","cond":{"cmp":">=","a":"x","b":22},"do":[...],"else":[...]}  (cmp: ==, !=, <, <=, >, >=)',
      '- {"t":"color_all","color":<color>} | {"t":"set_branch","branch":<num>,"color":<color>}',
      '- {"t":"set_branches","from":<num>,"to":<num>,"color":<color>}',
      '- {"t":"set_rect","pFrom":<num>,"pTo":<num>,"bFrom":<num>,"bTo":<num>,"color":<color>}',
      '- {"t":"set_pixel","pixel":<num>,"color":<color>}  (pixel 0..475)',
      '- {"t":"set_xy","x":<num>,"y":<num>,"color":<color>}',
      '- {"t":"display"}  (required inside animation loops to render frame, ~60fps)',
      '- {"t":"wait","sec":<num>}  (delay in seconds, e.g. 0.05)',
      '',
      'Expressions:',
      '- <num>: number (e.g. 10), variable string (e.g. "x"), {"op":"+|-|*|/|^","a":<num>,"b":<num>}, or {"rand":[from,to]}',
      '- <color>: "#rrggbb", "random", or {"hsl":[<num_hue>,<num_sat_0_100>,<num_light_0_100>]}',
      'Rules: Never divide by zero. Always call {"t":"display"} at the end of each animation frame.',
      '',
      'Example:',
      '```json',
      '{"name":"Ocean Wave","blocks":[{"t":"set","var":"x","val":0},{"t":"set","var":"y","val":0},{"t":"set","var":"z","val":0},{"t":"forever","do":[{"t":"repeat","times":28,"do":[{"t":"repeat","times":22,"do":[{"t":"set_xy","x":"x","y":"y","color":{"hsl":[{"op":"+","a":{"op":"*","a":"y","b":10},"b":"z"},100,50]}},{"t":"change","var":"x","by":1}]},{"t":"set","var":"x","val":0},{"t":"change","var":"y","by":1}]},{"t":"set","var":"y","val":0},{"t":"change","var":"z","by":4},{"t":"display"}]}]}',
      '```'
    ];

    if (currentJsCodeOrNull && currentJsCodeOrNull.trim()) {
      parts.push(
        '',
        'Current workspace program (JS equivalent) to modify:',
        '```js',
        currentJsCodeOrNull.trim(),
        '```'
      );
    }

    parts.push('', `User request: ${desc}`);
    return parts.join('\n');
  }

  function buildFixPrompt(previousRawOutput, errorMessage) {
    const snippet = String(previousRawOutput || '').trim().slice(0, 1500);
    return [
      'Your previous Plantoid JSON could not be loaded:',
      `Error: ${errorMessage}`,
      '',
      'Please fix it and return ONLY valid JSON inside a ```json code block matching the Plantoid schema ({"name":"...","blocks":[...]}).',
      snippet ? `\nPrevious output:\n${snippet}` : ''
    ].join('\n');
  }

  // ----------------- OpenRouter OAuth 2.0 PKCE -----------------

  function toBase64Url(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function getOpenRouterKey() {
    try {
      return localStorage.getItem(OPENROUTER_KEY_STORAGE) || '';
    } catch {
      return '';
    }
  }

  function isOpenRouterConnected() {
    return Boolean(getOpenRouterKey());
  }

  function disconnectOpenRouter() {
    try {
      localStorage.removeItem(OPENROUTER_KEY_STORAGE);
      sessionStorage.removeItem(OPENROUTER_VERIFIER_STORAGE);
    } catch {
      // ignore storage errors
    }
  }

  async function startOpenRouterAuth() {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error('OpenRouter OAuth requires http://localhost or https:// (cannot run from file://). Use Copy / Paste instead.');
    }
    const bytes = new Uint8Array(32);
    window.crypto.getRandomValues(bytes);
    const codeVerifier = toBase64Url(bytes);
    sessionStorage.setItem(OPENROUTER_VERIFIER_STORAGE, codeVerifier);

    const data = new TextEncoder().encode(codeVerifier);
    const digest = await window.crypto.subtle.digest('SHA-256', data);
    const codeChallenge = toBase64Url(new Uint8Array(digest));

    const callbackUrl = window.location.origin + window.location.pathname;
    const authUrl =
      `https://openrouter.ai/auth?callback_url=${encodeURIComponent(callbackUrl)}` +
      `&code_challenge=${encodeURIComponent(codeChallenge)}` +
      `&code_challenge_method=S256`;
    window.location.assign(authUrl);
  }

  async function handleOpenRouterCallback() {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    let verifier = '';
    try {
      verifier = sessionStorage.getItem(OPENROUTER_VERIFIER_STORAGE) || '';
    } catch {
      verifier = '';
    }
    if (!code || !verifier) {
      return { connected: false, justConnected: false };
    }

    // Clean OAuth code from the URL immediately
    window.history.replaceState({}, document.title, window.location.pathname);
    try {
      sessionStorage.removeItem(OPENROUTER_VERIFIER_STORAGE);
    } catch {
      // ignore
    }

    try {
      const response = await fetch('https://openrouter.ai/api/v1/auth/keys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          code_verifier: verifier,
          code_challenge_method: 'S256'
        })
      });
      const payload = await response.json();
      if (!response.ok || !payload.key) {
        return {
          connected: false,
          justConnected: false,
          error: payload?.error?.message || 'OpenRouter login failed. Please try connecting again.'
        };
      }
      localStorage.setItem(OPENROUTER_KEY_STORAGE, payload.key);
      return { connected: true, justConnected: true };
    } catch (err) {
      return {
        connected: false,
        justConnected: false,
        error: `Could not complete OpenRouter login: ${err.message}`
      };
    }
  }

  async function generateWithOpenRouter(promptText) {
    const apiKey = getOpenRouterKey();
    if (!apiKey) {
      throw new Error('Not connected to OpenRouter yet. Click "Connect OpenRouter (Free)" first.');
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'HTTP-Referer': window.location.origin,
        'X-Title': 'Plantoid Virtual Simulator',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'openrouter/free',
        messages: [{ role: 'user', content: promptText }],
        temperature: 0.7
      })
    });

    if (!response.ok) {
      let msg = `OpenRouter error (HTTP ${response.status}).`;
      try {
        const errData = await response.json();
        if (errData?.error?.message) msg = errData.error.message;
      } catch {
        // ignore JSON parse errors
      }
      if (response.status === 401 || response.status === 403) {
        disconnectOpenRouter();
        throw new Error(`OpenRouter authorization expired or invalid (${msg}). Please reconnect.`);
      }
      if (response.status === 429) {
        throw new Error(`Free model rate limit reached (${msg}). Wait a moment or use Copy / Paste.`);
      }
      throw new Error(msg);
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;
    if (!content || typeof content !== 'string') {
      throw new Error('OpenRouter returned an empty response. Try again or use Copy / Paste.');
    }
    return content;
  }

  const api = {
    compileAiOutputToXml,
    buildAiPrompt,
    buildFixPrompt,
    startOpenRouterAuth,
    handleOpenRouterCallback,
    isOpenRouterConnected,
    disconnectOpenRouter,
    generateWithOpenRouter
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.PlantoidAI = api;
  }
})(typeof window !== 'undefined' ? window : null);

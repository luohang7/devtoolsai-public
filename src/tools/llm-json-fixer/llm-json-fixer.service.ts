import type { RepairError, RepairLogEntry, RepairOptions, RepairResult } from './llm-json-fixer.models';

interface ScanState {
  inString: boolean
  quote: '"' | '\'' | null
  escaped: boolean
}

function createScanState(): ScanState {
  return { inString: false, quote: null, escaped: false };
}

function advanceScan(state: ScanState, char: string): void {
  if (!state.inString) {
    if (char === '"' || char === '\'') {
      state.inString = true;
      state.quote = char;
      state.escaped = false;
    }
    return;
  }

  if (state.escaped) {
    state.escaped = false;
    return;
  }

  if (char === '\\') {
    state.escaped = true;
    return;
  }

  if (char === state.quote) {
    state.inString = false;
    state.quote = null;
  }
}

export function extractJsonCandidate(raw: string): { text: string; extracted: boolean } {
  const fenced = raw.match(/```(?:json|javascript|js|python)?\s*([\s\S]*?)```/i);
  if (fenced?.[1]) {
    return { text: fenced[1].trim(), extracted: true };
  }

  const startObject = raw.indexOf('{');
  const startArray = raw.indexOf('[');
  const starts = [startObject, startArray].filter(index => index >= 0);
  if (starts.length === 0) {
    return { text: raw.trim(), extracted: false };
  }

  const start = Math.min(...starts);
  const sliced = raw.slice(start).trim();
  return { text: sliced, extracted: start > 0 || sliced !== raw.trim() };
}

export function stripComments(input: string): { text: string; changed: boolean } {
  const state = createScanState();
  let output = '';
  let changed = false;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];
    const next = input[i + 1];

    if (!state.inString && char === '/' && next === '/') {
      changed = true;
      i += 2;
      while (i < input.length && input[i] !== '\n') {
        i += 1;
      }
      if (i < input.length) {
        output += '\n';
      }
      continue;
    }

    if (!state.inString && char === '/' && next === '*') {
      changed = true;
      i += 2;
      while (i < input.length && !(input[i] === '*' && input[i + 1] === '/')) {
        if (input[i] === '\n') {
          output += '\n';
        }
        i += 1;
      }
      i += 1;
      continue;
    }

    output += char;
    advanceScan(state, char);
  }

  return { text: output, changed };
}

export function convertSingleQuotedStrings(input: string): { text: string; changed: boolean } {
  let output = '';
  let changed = false;
  let inDouble = false;
  let inSingle = false;
  let escaped = false;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];

    if (inDouble) {
      output += char;
      if (escaped) {
        escaped = false;
      }
      else if (char === '\\') {
        escaped = true;
      }
      else if (char === '"') {
        inDouble = false;
      }
      continue;
    }

    if (inSingle) {
      if (escaped) {
        output += char === '\'' ? '\'' : `\\${char}`;
        escaped = false;
        continue;
      }
      if (char === '\\') {
        escaped = true;
        continue;
      }
      if (char === '\'') {
        output += '"';
        inSingle = false;
        continue;
      }
      if (char === '"') {
        output += '\\"';
        continue;
      }
      output += char;
      continue;
    }

    if (char === '"') {
      inDouble = true;
      output += char;
      continue;
    }

    if (char === '\'') {
      inSingle = true;
      changed = true;
      output += '"';
      continue;
    }

    output += char;
  }

  if (inSingle) {
    output += '"';
  }

  return { text: output, changed };
}

export function quoteUnquotedKeys(input: string): { text: string; changed: boolean } {
  const state = createScanState();
  let output = '';
  let changed = false;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];
    output += char;
    advanceScan(state, char);

    if (state.inString) {
      continue;
    }

    if (char !== '{' && char !== ',') {
      continue;
    }

    let j = i + 1;
    while (j < input.length && /\s/.test(input[j])) {
      output += input[j];
      j += 1;
    }

    const keyMatch = input.slice(j).match(/^([A-Za-z_$][\w$]*)\s*:/);
    if (!keyMatch) {
      i = j - 1;
      continue;
    }

    output += `"${keyMatch[1]}"`;
    changed = true;
    j += keyMatch[1].length;
    while (j < input.length && /\s/.test(input[j])) {
      output += input[j];
      j += 1;
    }
    i = j - 1;
  }

  return { text: output, changed };
}

export function removeTrailingCommas(input: string): { text: string; changed: boolean } {
  const state = createScanState();
  let output = '';
  let changed = false;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];
    if (!state.inString && char === ',') {
      let j = i + 1;
      while (j < input.length && /\s/.test(input[j])) {
        j += 1;
      }
      if (input[j] === '}' || input[j] === ']') {
        changed = true;
        continue;
      }
    }
    output += char;
    advanceScan(state, char);
  }

  return { text: output, changed };
}

export function replacePythonLiterals(input: string): { text: string; changed: boolean } {
  const state = createScanState();
  let output = '';
  let changed = false;

  for (let i = 0; i < input.length; i += 1) {
    if (!state.inString) {
      const rest = input.slice(i);
      const match = rest.match(/^(True|False|None)\b/);
      if (match) {
        const replacement = match[1] === 'True' ? 'true' : match[1] === 'False' ? 'false' : 'null';
        output += replacement;
        changed = true;
        i += match[1].length - 1;
        continue;
      }
    }

    output += input[i];
    advanceScan(state, input[i]);
  }

  return { text: output, changed };
}

export function autoCloseTruncatedJson(input: string): { text: string; changed: boolean; notes: string[] } {
  const stack: Array<'}' | ']'> = [];
  const notes: string[] = [];
  let inString = false;
  let escaped = false;
  let changed = false;
  let output = input;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];
    if (inString) {
      if (escaped) {
        escaped = false;
        continue;
      }
      if (char === '\\') {
        escaped = true;
        continue;
      }
      if (char === '"') {
        inString = false;
      }
      continue;
    }

    if (char === '"') {
      inString = true;
      continue;
    }
    if (char === '{') {
      stack.push('}');
    }
    else if (char === '[') {
      stack.push(']');
    }
    else if (char === '}' || char === ']') {
      if (stack[stack.length - 1] === char) {
        stack.pop();
      }
    }
  }

  if (inString) {
    output += '"';
    changed = true;
    notes.push('Closed an unterminated string.');
  }

  const trimmed = output.replace(/\s+$/, '');
  if (/[,:]$/.test(trimmed)) {
    output = `${trimmed}null`;
    changed = true;
    notes.push('Inserted null after a dangling comma or colon.');
  }

  while (stack.length > 0) {
    output += stack.pop();
    changed = true;
  }
  if (changed && notes.every(note => !note.includes('bracket'))) {
    notes.push('Closed truncated arrays or objects.');
  }

  return { text: output, changed, notes };
}

export function locateJsonError(source: string, error: unknown): RepairError {
  const message = error instanceof Error ? error.message : 'Invalid JSON';
  const positionMatch = message.match(/position\s+(\d+)/i);
  const position = positionMatch ? Number(positionMatch[1]) : 0;
  const sliced = source.slice(0, Math.max(0, position));
  const lines = sliced.split('\n');
  return {
    message,
    line: lines.length,
    column: (lines[lines.length - 1]?.length ?? 0) + 1,
  };
}

function formatOutput(value: unknown, indent: RepairOptions['indent']): string {
  if (indent === 'minify') {
    return JSON.stringify(value);
  }
  return JSON.stringify(value, null, indent);
}

function pushLog(log: RepairLogEntry[], code: string, detail: string, changed: boolean) {
  if (changed) {
    log.push({ code, detail });
  }
}

export function repairLlmJson(raw: string, options: RepairOptions): RepairResult {
  const log: RepairLogEntry[] = [];
  if (raw.trim() === '') {
    return { ok: false, output: '', parsed: null, log, error: null };
  }

  const extracted = extractJsonCandidate(raw);
  pushLog(log, 'extract', 'Extracted JSON from Markdown fences or surrounding prose.', extracted.extracted);

  let current = extracted.text;
  const comments = stripComments(current);
  current = comments.text;
  pushLog(log, 'comments', 'Removed single-line and block comments outside of strings.', comments.changed);

  const singles = convertSingleQuotedStrings(current);
  current = singles.text;
  pushLog(log, 'quotes', 'Converted single-quoted keys and strings to double quotes.', singles.changed);

  const keys = quoteUnquotedKeys(current);
  current = keys.text;
  pushLog(log, 'keys', 'Quoted unquoted object keys.', keys.changed);

  const commas = removeTrailingCommas(current);
  current = commas.text;
  pushLog(log, 'commas', 'Removed trailing commas before } or ].', commas.changed);

  const literals = replacePythonLiterals(current);
  current = literals.text;
  pushLog(log, 'python', 'Replaced Python True, False, and None literals.', literals.changed);

  if (options.autoClose) {
    const closed = autoCloseTruncatedJson(current);
    current = closed.text;
    if (closed.changed) {
      log.push({ code: 'autoclose', detail: closed.notes.join(' ') });
    }
  }

  try {
    const parsed = JSON.parse(current) as unknown;
    if (log.length === 0) {
      log.push({ code: 'valid', detail: 'Input was already valid JSON. Pretty-printed the document.' });
    }
    return {
      ok: true,
      output: formatOutput(parsed, options.indent),
      parsed,
      log,
      error: null,
    };
  }
  catch (error) {
    return {
      ok: false,
      output: current,
      parsed: null,
      log,
      error: locateJsonError(current, error),
    };
  }
}

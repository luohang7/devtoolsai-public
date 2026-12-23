import type { CurlConvertResult, CurlTarget, ParsedCurl } from './curl-to-code.models';

export function convertCurl(command: string, target: CurlTarget): CurlConvertResult {
  const parsed = parseCurl(command);
  if (parsed.error || !parsed.parsed) {
    return { output: '', error: parsed.error, parsed: null };
  }

  return {
    output: renderTarget(parsed.parsed, target),
    error: null,
    parsed: parsed.parsed,
  };
}

export function parseCurl(command: string): { parsed: ParsedCurl | null; error: string | null } {
  const trimmed = command.trim();
  if (trimmed === '') {
    return { parsed: null, error: null };
  }

  try {
    const tokens = tokenizeCurl(trimmed);
    if (tokens.length === 0) {
      return { parsed: null, error: 'No curl command found.' };
    }

    let index = 0;
    if (tokens[0] === 'curl') {
      index = 1;
    }

    let method = '';
    let url = '';
    const headers: Record<string, string> = {};
    const dataParts: string[] = [];
    const form: Array<{ name: string; value: string }> = [];
    let auth: ParsedCurl['auth'] = null;
    let useGet = false;
    let asJson = false;

    while (index < tokens.length) {
      const token = tokens[index];

      if (token === '-X' || token === '--request') {
        method = (tokens[index + 1] ?? '').toUpperCase();
        index += 2;
        continue;
      }

      if (token.startsWith('-X') && token.length > 2) {
        method = token.slice(2).toUpperCase();
        index += 1;
        continue;
      }

      if (token === '-H' || token === '--header') {
        addHeader(headers, tokens[index + 1] ?? '');
        index += 2;
        continue;
      }

      if (token === '-d' || token === '--data' || token === '--data-raw' || token === '--data-binary' || token === '--data-ascii' || token === '--data-urlencode') {
        dataParts.push(tokens[index + 1] ?? '');
        index += 2;
        continue;
      }

      if (token === '--json') {
        dataParts.push(tokens[index + 1] ?? '');
        asJson = true;
        index += 2;
        continue;
      }

      if (token === '-F' || token === '--form') {
        const field = tokens[index + 1] ?? '';
        const separator = field.indexOf('=');
        if (separator === -1) {
          form.push({ name: field, value: '' });
        }
        else {
          form.push({ name: field.slice(0, separator), value: field.slice(separator + 1) });
        }
        index += 2;
        continue;
      }

      if (token === '-u' || token === '--user') {
        const credentials = tokens[index + 1] ?? '';
        const separator = credentials.indexOf(':');
        auth = separator === -1
          ? { username: credentials, password: '' }
          : { username: credentials.slice(0, separator), password: credentials.slice(separator + 1) };
        index += 2;
        continue;
      }

      if (token === '-G' || token === '--get') {
        useGet = true;
        index += 1;
        continue;
      }

      if (token === '-I' || token === '--head') {
        method = method || 'HEAD';
        index += 1;
        continue;
      }

      if (token === '-A' || token === '--user-agent') {
        headers['User-Agent'] = tokens[index + 1] ?? '';
        index += 2;
        continue;
      }

      if (token === '-e' || token === '--referer') {
        headers.Referer = tokens[index + 1] ?? '';
        index += 2;
        continue;
      }

      if (token === '-b' || token === '--cookie') {
        headers.Cookie = tokens[index + 1] ?? '';
        index += 2;
        continue;
      }

      if (token === '--url') {
        url = tokens[index + 1] ?? '';
        index += 2;
        continue;
      }

      if (token === '--compressed' || token === '-s' || token === '--silent' || token === '-L' || token === '--location' || token === '-k' || token === '--insecure' || token === '-i' || token === '--include' || token === '-v' || token === '--verbose') {
        index += 1;
        continue;
      }

      if (token.startsWith('-')) {
        if (index + 1 < tokens.length && !tokens[index + 1].startsWith('-') && !looksLikeUrl(tokens[index + 1])) {
          index += 2;
        }
        else {
          index += 1;
        }
        continue;
      }

      if (!url) {
        url = token;
      }
      index += 1;
    }

    if (!url) {
      return { parsed: null, error: 'Could not find a URL in the curl command.' };
    }

    if (asJson) {
      headers['Content-Type'] = headers['Content-Type'] ?? 'application/json';
      headers.Accept = headers.Accept ?? 'application/json';
    }

    let body: string | null = dataParts.length > 0 ? dataParts.join('&') : null;
    if (useGet && body) {
      url = appendQuery(url, body);
      body = null;
      method = method || 'GET';
    }

    if (!method) {
      method = body || form.length > 0 ? 'POST' : 'GET';
    }

    if (auth && !headers.Authorization) {
      headers.Authorization = `Basic ${encodeBasicAuth(auth.username, auth.password)}`;
    }

    return {
      parsed: {
        method,
        url,
        headers,
        body,
        form: form.length > 0 ? form : null,
        auth,
      },
      error: null,
    };
  }
  catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to parse curl command';
    return { parsed: null, error: message };
  }
}

export function tokenizeCurl(command: string): string[] {
  const normalized = command.replace(/\\\r?\n/g, ' ').trim();
  const tokens: string[] = [];
  let current = '';
  let quote: '"' | '\'' | null = null;

  for (let i = 0; i < normalized.length; i += 1) {
    const char = normalized[i];

    if (quote) {
      if (char === '\\' && quote === '"' && i + 1 < normalized.length) {
        current += normalized[i + 1];
        i += 1;
        continue;
      }
      if (char === quote) {
        quote = null;
        continue;
      }
      current += char;
      continue;
    }

    if (char === '"' || char === '\'') {
      quote = char;
      continue;
    }

    if (/\s/.test(char)) {
      if (current !== '') {
        tokens.push(current);
        current = '';
      }
      continue;
    }

    current += char;
  }

  if (quote) {
    throw new Error('Unclosed quote in curl command.');
  }

  if (current !== '') {
    tokens.push(current);
  }

  return tokens;
}

function renderTarget(parsed: ParsedCurl, target: CurlTarget): string {
  if (target === 'fetch') {
    return renderFetch(parsed);
  }
  if (target === 'axios') {
    return renderAxios(parsed);
  }
  return renderPython(parsed);
}

function renderFetch(parsed: ParsedCurl): string {
  const lines = [`const response = await fetch(${JSON.stringify(parsed.url)}, {`];
  lines.push(`  method: ${JSON.stringify(parsed.method)},`);

  if (Object.keys(parsed.headers).length > 0) {
    lines.push('  headers: {');
    for (const [key, value] of Object.entries(parsed.headers)) {
      lines.push(`    ${JSON.stringify(key)}: ${JSON.stringify(value)},`);
    }
    lines.push('  },');
  }

  const body = renderJsBody(parsed);
  if (body) {
    lines.push(`  body: ${body},`);
  }

  lines.push('});');
  lines.push('');
  lines.push('if (!response.ok) {');
  lines.push('  throw new Error("Request failed: " + response.status);');
  lines.push('}');
  lines.push('');
  lines.push('const data = await response.json();');
  lines.push('console.log(data);');
  return lines.join('\n');
}

function renderAxios(parsed: ParsedCurl): string {
  const lines = ['import axios from \'axios\';', '', 'const response = await axios({'];
  lines.push(`  method: ${JSON.stringify(parsed.method.toLowerCase())},`);
  lines.push(`  url: ${JSON.stringify(parsed.url)},`);

  if (Object.keys(parsed.headers).length > 0) {
    lines.push('  headers: {');
    for (const [key, value] of Object.entries(parsed.headers)) {
      lines.push(`    ${JSON.stringify(key)}: ${JSON.stringify(value)},`);
    }
    lines.push('  },');
  }

  if (parsed.form) {
    lines.push('  data: {');
    for (const field of parsed.form) {
      lines.push(`    ${JSON.stringify(field.name)}: ${JSON.stringify(field.value)},`);
    }
    lines.push('  },');
  }
  else if (parsed.body) {
    lines.push(`  data: ${renderJsLiteral(parsed.body)},`);
  }

  lines.push('});');
  lines.push('');
  lines.push('console.log(response.data);');
  return lines.join('\n');
}

function renderPython(parsed: ParsedCurl): string {
  const lines = ['import requests', ''];
  lines.push(`url = ${pythonString(parsed.url)}`);

  if (Object.keys(parsed.headers).length > 0) {
    lines.push('headers = {');
    for (const [key, value] of Object.entries(parsed.headers)) {
      lines.push(`    ${pythonString(key)}: ${pythonString(value)},`);
    }
    lines.push('}');
  }

  if (parsed.form) {
    lines.push('files = {');
    for (const field of parsed.form) {
      lines.push(`    ${pythonString(field.name)}: ${pythonString(field.value)},`);
    }
    lines.push('}');
  }
  else if (parsed.body) {
    const jsonLiteral = tryParseJson(parsed.body);
    if (jsonLiteral !== undefined) {
      lines.push(`payload = ${pythonLiteral(jsonLiteral)}`);
    }
    else {
      lines.push(`payload = ${pythonString(parsed.body)}`);
    }
  }

  const args = ['url'];
  if (Object.keys(parsed.headers).length > 0) {
    args.push('headers=headers');
  }
  if (parsed.form) {
    args.push('files=files');
  }
  else if (parsed.body) {
    args.push(tryParseJson(parsed.body) !== undefined ? 'json=payload' : 'data=payload');
  }

  lines.push('');
  lines.push(`response = requests.${parsed.method.toLowerCase()}(${args.join(', ')})`);
  lines.push('response.raise_for_status()');
  lines.push('print(response.json())');
  return lines.join('\n');
}

function renderJsBody(parsed: ParsedCurl): string | null {
  if (parsed.form) {
    const entries = parsed.form.map(field => `formData.append(${JSON.stringify(field.name)}, ${JSON.stringify(field.value)});`);
    return `(() => { const formData = new FormData(); ${entries.join(' ')} return formData; })()`;
  }
  if (!parsed.body) {
    return null;
  }
  if (tryParseJson(parsed.body) !== undefined) {
    return `JSON.stringify(${parsed.body.trim()})`;
  }
  return JSON.stringify(parsed.body);
}

function renderJsLiteral(body: string): string {
  const parsed = tryParseJson(body);
  if (parsed !== undefined) {
    return JSON.stringify(parsed, null, 2).replace(/\n/g, '\n  ');
  }
  return JSON.stringify(body);
}

function addHeader(headers: Record<string, string>, raw: string) {
  const separator = raw.indexOf(':');
  if (separator === -1) {
    return;
  }
  const key = raw.slice(0, separator).trim();
  const value = raw.slice(separator + 1).trim();
  if (key) {
    headers[key] = value;
  }
}

function appendQuery(url: string, query: string): string {
  return url.includes('?') ? `${url}&${query}` : `${url}?${query}`;
}

function looksLikeUrl(value: string): boolean {
  return /^https?:\/\//i.test(value) || value.startsWith('/');
}

function encodeBasicAuth(username: string, password: string): string {
  return btoa(`${username}:${password}`);
}

function tryParseJson(value: string): unknown {
  try {
    return JSON.parse(value);
  }
  catch {
    return undefined;
  }
}

function pythonString(value: string): string {
  return JSON.stringify(value);
}

function pythonLiteral(value: unknown): string {
  if (value === null) {
    return 'None';
  }
  if (typeof value === 'boolean') {
    return value ? 'True' : 'False';
  }
  if (typeof value === 'number') {
    return String(value);
  }
  if (typeof value === 'string') {
    return pythonString(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map(item => pythonLiteral(item)).join(', ')}]`;
  }
  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>)
      .map(([key, item]) => `${pythonString(key)}: ${pythonLiteral(item)}`);
    return `{${entries.join(', ')}}`;
  }
  return 'None';
}

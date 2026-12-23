import type { McpIssue, McpServerDraft, McpServerSummary, McpTransport, McpValidationResult } from './mcp-config-validator.models';

const SECRET_PATTERNS = [
  /\bsk-[A-Za-z0-9]{8,}\b/,
  /\bghp_[A-Za-z0-9]{8,}\b/,
  /\bBearer\s+(?!\$\{)[A-Za-z0-9._\-]+/i,
  /\bxox[baprs]-[A-Za-z0-9-]{8,}\b/,
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function looksLikeSecret(value: string): boolean {
  if (/^\$\{[A-Z0-9_]+\}$/.test(value.trim())) {
    return false;
  }
  return SECRET_PATTERNS.some(pattern => pattern.test(value));
}

function detectTransport(server: Record<string, unknown>): McpTransport {
  if (typeof server.command === 'string') {
    return 'stdio';
  }
  if (typeof server.url === 'string') {
    const url = server.url.toLowerCase();
    if (url.includes('/sse') || server.transport === 'sse' || server.type === 'sse') {
      return 'sse';
    }
    return 'http';
  }
  return 'unknown';
}

function validateUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  }
  catch {
    return false;
  }
}

function inspectSecretMap(issues: McpIssue[], path: string, value: unknown) {
  if (!isRecord(value)) {
    issues.push({ level: 'error', path, message: `${path} must be an object of string values.` });
    return;
  }
  for (const [key, entry] of Object.entries(value)) {
    if (typeof entry !== 'string') {
      issues.push({ level: 'error', path: `${path}.${key}`, message: `${path}.${key} must be a string.` });
      continue;
    }
    if (looksLikeSecret(entry)) {
      issues.push({
        level: 'warning',
        path: `${path}.${key}`,
        message: `${path}.${key} looks like a hardcoded secret. Prefer an environment placeholder such as \${ENV_VAR}.`,
      });
    }
  }
}

export function validateMcpConfig(raw: string): McpValidationResult {
  const issues: McpIssue[] = [];
  const servers: McpServerSummary[] = [];

  if (!raw.trim()) {
    return { ok: false, formatted: '', issues: [{ level: 'error', path: '$', message: 'Config is empty.' }], servers };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw) as unknown;
  }
  catch (error) {
    const message = error instanceof Error ? error.message : 'Invalid JSON';
    return { ok: false, formatted: '', issues: [{ level: 'error', path: '$', message }], servers };
  }

  if (!isRecord(parsed)) {
    return { ok: false, formatted: JSON.stringify(parsed, null, 2), issues: [{ level: 'error', path: '$', message: 'Top-level value must be an object.' }], servers };
  }

  if (!isRecord(parsed.mcpServers)) {
    issues.push({ level: 'error', path: 'mcpServers', message: 'Top-level mcpServers object is required.' });
    return {
      ok: false,
      formatted: JSON.stringify(parsed, null, 2),
      issues,
      servers,
    };
  }

  for (const [name, value] of Object.entries(parsed.mcpServers)) {
    const path = `mcpServers.${name}`;
    if (!isRecord(value)) {
      issues.push({ level: 'error', path, message: `${path} must be an object.` });
      continue;
    }

    const transport = detectTransport(value);
    servers.push({ name, transport });

    if (transport === 'unknown') {
      issues.push({ level: 'error', path, message: `${path} needs either command (stdio) or url (http/sse).` });
    }

    if (transport === 'stdio') {
      if (typeof value.command !== 'string' || value.command.trim() === '') {
        issues.push({ level: 'error', path: `${path}.command`, message: `${path}.command must be a non-empty string.` });
      }
      if (value.args !== undefined) {
        if (!Array.isArray(value.args) || value.args.some(item => typeof item !== 'string')) {
          issues.push({ level: 'error', path: `${path}.args`, message: `${path}.args must be an array of strings.` });
        }
      }
    }

    if (transport === 'http' || transport === 'sse') {
      if (typeof value.url !== 'string' || !validateUrl(value.url)) {
        issues.push({ level: 'error', path: `${path}.url`, message: `${path}.url must be a valid http or https URL.` });
      }
    }

    if (value.env !== undefined) {
      inspectSecretMap(issues, `${path}.env`, value.env);
    }
    if (value.headers !== undefined) {
      inspectSecretMap(issues, `${path}.headers`, value.headers);
    }
  }

  return {
    ok: issues.every(issue => issue.level !== 'error'),
    formatted: JSON.stringify(parsed, null, 2),
    issues,
    servers,
  };
}

export function mergeServerIntoConfig(raw: string, draft: McpServerDraft): { output: string; error: string | null } {
  let parsed: Record<string, unknown> = { mcpServers: {} };
  if (raw.trim()) {
    try {
      const value = JSON.parse(raw) as unknown;
      if (!isRecord(value)) {
        return { output: raw, error: 'Existing config must be a JSON object.' };
      }
      parsed = value;
    }
    catch (error) {
      const message = error instanceof Error ? error.message : 'Invalid JSON';
      return { output: raw, error: message };
    }
  }

  const mcpServers = isRecord(parsed.mcpServers) ? { ...parsed.mcpServers } : {};
  const name = draft.name.trim();
  if (!name) {
    return { output: raw, error: 'Server name is required.' };
  }

  if (draft.transport === 'stdio') {
    const args = draft.args.split(/\s+/).map(item => item.trim()).filter(Boolean);
    const server: Record<string, unknown> = {
      command: draft.command.trim(),
      args,
    };
    if (draft.env.trim()) {
      try {
        server.env = JSON.parse(draft.env) as unknown;
      }
      catch {
        return { output: raw, error: 'env must be valid JSON.' };
      }
    }
    mcpServers[name] = server;
  }
  else {
    mcpServers[name] = { url: draft.url.trim() };
  }

  parsed.mcpServers = mcpServers;
  return { output: JSON.stringify(parsed, null, 2), error: null };
}

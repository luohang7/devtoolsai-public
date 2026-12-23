import { describe, expect, it } from 'vitest';
import { TEMPLATE_CURSOR, TEMPLATE_REMOTE_HTTP } from './mcp-config-validator.models';
import { mergeServerIntoConfig, validateMcpConfig } from './mcp-config-validator.service';

describe('mcp-config-validator service', () => {
  it('accepts a valid Cursor stdio config', () => {
    const result = validateMcpConfig(TEMPLATE_CURSOR);
    expect(result.ok).toBe(true);
    expect(result.servers[0]).toEqual({ name: 'filesystem', transport: 'stdio' });
  });

  it('accepts a remote HTTP config with placeholder headers', () => {
    const result = validateMcpConfig(TEMPLATE_REMOTE_HTTP);
    expect(result.ok).toBe(true);
    expect(result.servers[0]?.transport).toBe('http');
    expect(result.issues).toHaveLength(0);
  });

  it('requires a top-level mcpServers object', () => {
    const result = validateMcpConfig('{ "servers": {} }');
    expect(result.ok).toBe(false);
    expect(result.issues[0]?.path).toBe('mcpServers');
  });

  it('flags invalid args, env types, and URL protocols', () => {
    const result = validateMcpConfig(JSON.stringify({
      mcpServers: {
        badStdio: { command: 'npx', args: '-y server' },
        badEnv: { command: 'uvx', args: ['tool'], env: { TOKEN: 1 } },
        badUrl: { url: 'ftp://example.com/mcp' },
      },
    }));
    expect(result.ok).toBe(false);
    expect(result.issues.map(issue => issue.path)).toEqual(expect.arrayContaining([
      'mcpServers.badStdio.args',
      'mcpServers.badEnv.env.TOKEN',
      'mcpServers.badUrl.url',
    ]));
  });

  it('warns about hardcoded secrets', () => {
    const result = validateMcpConfig(JSON.stringify({
      mcpServers: {
        leaky: {
          command: 'npx',
          args: ['server'],
          env: { OPENAI_API_KEY: 'sk-abcdefghijklmnopqrstuvwxyz' },
        },
      },
    }));
    expect(result.ok).toBe(true);
    expect(result.issues.some(issue => issue.level === 'warning')).toBe(true);
  });

  it('merges a new stdio server into an existing config', () => {
    const merged = mergeServerIntoConfig(TEMPLATE_CURSOR, {
      name: 'fetch',
      transport: 'stdio',
      command: 'uvx',
      args: 'mcp-server-fetch',
      url: '',
      env: '',
    });
    expect(merged.error).toBeNull();
    const parsed = JSON.parse(merged.output);
    expect(parsed.mcpServers.fetch.command).toBe('uvx');
    expect(parsed.mcpServers.filesystem).toBeDefined();
  });
});

export type McpTransport = 'stdio' | 'http' | 'sse' | 'unknown';

export interface McpIssue {
  level: 'error' | 'warning'
  path: string
  message: string
}

export interface McpServerSummary {
  name: string
  transport: McpTransport
}

export interface McpValidationResult {
  ok: boolean
  formatted: string
  issues: McpIssue[]
  servers: McpServerSummary[]
}

export interface McpServerDraft {
  name: string
  transport: 'stdio' | 'http'
  command: string
  args: string
  url: string
  env: string
}

export const TEMPLATE_CURSOR = `{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/tmp"]
    }
  }
}`;

export const TEMPLATE_CLAUDE_DESKTOP = `{
  "mcpServers": {
    "memory": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-memory"],
      "env": {
        "MEMORY_FILE_PATH": "\${HOME}/mcp-memory.json"
      }
    }
  }
}`;

export const TEMPLATE_STDIO_UVX = `{
  "mcpServers": {
    "fetch": {
      "command": "uvx",
      "args": ["mcp-server-fetch"]
    }
  }
}`;

export const TEMPLATE_REMOTE_HTTP = `{
  "mcpServers": {
    "remote-docs": {
      "url": "https://mcp.example.com/mcp",
      "headers": {
        "Authorization": "Bearer \${MCP_TOKEN}"
      }
    }
  }
}`;

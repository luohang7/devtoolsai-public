export interface SseFrame {
  index: number
  event: string
  id: string
  data: string
  retry: number | null
  parsed: unknown
}

export interface ToolCallAssembly {
  id: string
  name: string
  arguments: string
  parsedArguments: unknown
}

export interface StreamParseResult {
  frames: SseFrame[]
  text: string
  reasoning: string
  toolCalls: ToolCallAssembly[]
  usage: Record<string, unknown> | null
  done: boolean
  protocol: string
  stats: {
    frames: number
    dataFrames: number
    textChars: number
  }
}

export const SAMPLE_OPENAI_STREAM = `data: {"id":"chatcmpl-1","choices":[{"delta":{"role":"assistant","content":"Hello"},"index":0}]}

data: {"id":"chatcmpl-1","choices":[{"delta":{"content":" world"},"index":0}]}

data: {"id":"chatcmpl-1","choices":[{"delta":{"tool_calls":[{"index":0,"id":"call_1","function":{"name":"get_weather","arguments":"{\\"city\\":"}}]},"index":0}]}

data: {"id":"chatcmpl-1","choices":[{"delta":{"tool_calls":[{"index":0,"function":{"arguments":"\\"Shanghai\\"}"}}]},"index":0}]}

data: {"id":"chatcmpl-1","choices":[{"delta":{},"finish_reason":"tool_calls","index":0}],"usage":{"prompt_tokens":12,"completion_tokens":8,"total_tokens":20}}

data: [DONE]
`;

export const SAMPLE_ANTHROPIC_STREAM = `event: message_start
data: {"type":"message_start","message":{"id":"msg_1","role":"assistant"}}

event: content_block_start
data: {"type":"content_block_start","index":0,"content_block":{"type":"text","text":""}}

event: content_block_delta
data: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"Ticket "}}

event: content_block_delta
data: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"classified."}}

event: content_block_stop
data: {"type":"content_block_stop","index":0}

event: message_delta
data: {"type":"message_delta","delta":{"stop_reason":"end_turn"},"usage":{"output_tokens":4}}

event: message_stop
data: {"type":"message_stop"}
`;

export const SAMPLE_GENERIC_SSE = `event: ping
id: 1
data: {"ok":true}

event: notice
id: 2
data: {"message":"hello"}
data: {"message":"world"}

: this is a comment
retry: 1500
`;

import type { SseFrame, StreamParseResult, ToolCallAssembly } from './sse-stream-parser.models';

function tryParseJson(value: string): unknown {
  const trimmed = value.trim();
  if (!trimmed || trimmed === '[DONE]') {
    return trimmed;
  }
  try {
    return JSON.parse(trimmed) as unknown;
  }
  catch {
    return trimmed;
  }
}

export function parseSseFrames(raw: string): SseFrame[] {
  const frames: SseFrame[] = [];
  const blocks = raw.replace(/\r\n/g, '\n').split(/\n\n+/);

  for (const block of blocks) {
    const lines = block.split('\n');
    let event = 'message';
    let id = '';
    let retry: number | null = null;
    const dataLines: string[] = [];
    let hasField = false;

    for (const line of lines) {
      if (!line || line.startsWith(':')) {
        continue;
      }
      const separator = line.indexOf(':');
      const field = separator === -1 ? line : line.slice(0, separator);
      let value = separator === -1 ? '' : line.slice(separator + 1);
      if (value.startsWith(' ')) {
        value = value.slice(1);
      }

      if (field === 'event') {
        event = value || 'message';
        hasField = true;
      }
      else if (field === 'id') {
        id = value;
        hasField = true;
      }
      else if (field === 'retry') {
        const parsedRetry = Number(value);
        retry = Number.isFinite(parsedRetry) ? parsedRetry : null;
        hasField = true;
      }
      else if (field === 'data') {
        dataLines.push(value);
        hasField = true;
      }
    }

    if (!hasField) {
      continue;
    }

    const data = dataLines.join('\n');
    frames.push({
      index: frames.length,
      event,
      id,
      data,
      retry,
      parsed: tryParseJson(data),
    });
  }

  return frames;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null;
}

function appendToolCall(target: Map<string, ToolCallAssembly>, key: string, patch: Partial<ToolCallAssembly>) {
  const current = target.get(key) ?? { id: key, name: '', arguments: '', parsedArguments: null };
  const next: ToolCallAssembly = {
    id: patch.id || current.id,
    name: patch.name || current.name,
    arguments: `${current.arguments}${patch.arguments ?? ''}`,
    parsedArguments: null,
  };
  next.parsedArguments = tryParseJson(next.arguments);
  target.set(key, next);
}

export function reconstructStream(raw: string): StreamParseResult {
  const frames = parseSseFrames(raw);
  let text = '';
  let reasoning = '';
  let usage: Record<string, unknown> | null = null;
  let done = false;
  let protocol = 'generic-sse';
  const toolCalls = new Map<string, ToolCallAssembly>();

  for (const frame of frames) {
    if (frame.data.trim() === '[DONE]') {
      done = true;
      protocol = protocol === 'generic-sse' ? 'openai-chat' : protocol;
      continue;
    }

    const payload = asRecord(frame.parsed);
    if (!payload) {
      continue;
    }

    const type = typeof payload.type === 'string' ? payload.type : frame.event;

    if (Array.isArray(payload.choices)) {
      protocol = 'openai-chat';
      for (const choice of payload.choices) {
        const choiceRecord = asRecord(choice);
        const delta = asRecord(choiceRecord?.delta);
        if (!delta) {
          continue;
        }
        if (typeof delta.content === 'string') {
          text += delta.content;
        }
        if (typeof delta.reasoning_content === 'string') {
          reasoning += delta.reasoning_content;
        }
        if (Array.isArray(delta.tool_calls)) {
          for (const call of delta.tool_calls) {
            const callRecord = asRecord(call);
            if (!callRecord) {
              continue;
            }
            const index = typeof callRecord.index === 'number' ? String(callRecord.index) : String(toolCalls.size);
            const fn = asRecord(callRecord.function);
            appendToolCall(toolCalls, index, {
              id: typeof callRecord.id === 'string' ? callRecord.id : undefined,
              name: typeof fn?.name === 'string' ? fn.name : undefined,
              arguments: typeof fn?.arguments === 'string' ? fn.arguments : '',
            });
          }
        }
      }
      if (asRecord(payload.usage)) {
        usage = asRecord(payload.usage);
      }
      continue;
    }

    if (typeof type === 'string' && type.startsWith('response.')) {
      protocol = 'openai-responses';
      if (type === 'response.output_text.delta' && typeof payload.delta === 'string') {
        text += payload.delta;
      }
      if (type.includes('reasoning') && typeof payload.delta === 'string') {
        reasoning += payload.delta;
      }
      continue;
    }

    if (
      typeof payload.type === 'string'
        && (
          payload.type.startsWith('content_block')
          || payload.type === 'message_delta'
          || payload.type === 'message_stop'
          || payload.type === 'message_start'
        )
    ) {
      protocol = 'anthropic-messages';
      if (payload.type === 'content_block_start') {
        const block = asRecord(payload.content_block);
        if (block?.type === 'tool_use') {
          const key = typeof block.id === 'string' ? block.id : String(payload.index ?? toolCalls.size);
          appendToolCall(toolCalls, key, {
            id: typeof block.id === 'string' ? block.id : key,
            name: typeof block.name === 'string' ? block.name : '',
            arguments: '',
          });
        }
      }
      if (payload.type === 'content_block_delta') {
        const delta = asRecord(payload.delta);
        if (delta?.type === 'text_delta' && typeof delta.text === 'string') {
          text += delta.text;
        }
        if (delta?.type === 'thinking_delta' && typeof delta.thinking === 'string') {
          reasoning += delta.thinking;
        }
        if (delta?.type === 'input_json_delta' && typeof delta.partial_json === 'string') {
          const key = String(payload.index ?? [...toolCalls.keys()][toolCalls.size - 1] ?? '0');
          const existingKey = [...toolCalls.keys()][Number(payload.index)] ?? key;
          appendToolCall(toolCalls, existingKey, { arguments: delta.partial_json });
        }
      }
      if (payload.type === 'message_delta' && asRecord(payload.usage)) {
        usage = asRecord(payload.usage);
      }
      if (payload.type === 'message_stop') {
        done = true;
      }
    }
  }

  const assembled = [...toolCalls.values()].map(call => ({
    ...call,
    parsedArguments: tryParseJson(call.arguments),
  }));

  return {
    frames,
    text,
    reasoning,
    toolCalls: assembled,
    usage,
    done,
    protocol,
    stats: {
      frames: frames.length,
      dataFrames: frames.filter(frame => frame.data.length > 0).length,
      textChars: text.length,
    },
  };
}

export function formatReconstructedOutput(result: StreamParseResult): string {
  const parts = [
    `Protocol: ${result.protocol}`,
    `Done: ${result.done ? 'yes' : 'no'}`,
    `Frames: ${result.stats.frames}`,
    '',
    'Assistant text:',
    result.text || '(empty)',
  ];
  if (result.reasoning) {
    parts.push('', 'Reasoning:', result.reasoning);
  }
  if (result.toolCalls.length > 0) {
    parts.push('', 'Tool calls:');
    for (const call of result.toolCalls) {
      parts.push(`- ${call.name || '(unnamed)'} [${call.id}]`);
      parts.push(typeof call.parsedArguments === 'string' ? call.arguments : JSON.stringify(call.parsedArguments, null, 2));
    }
  }
  if (result.usage) {
    parts.push('', 'Usage:', JSON.stringify(result.usage, null, 2));
  }
  return parts.join('\n');
}

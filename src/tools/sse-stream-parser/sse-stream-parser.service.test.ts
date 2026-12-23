import { describe, expect, it } from 'vitest';
import { SAMPLE_ANTHROPIC_STREAM, SAMPLE_GENERIC_SSE, SAMPLE_OPENAI_STREAM } from './sse-stream-parser.models';
import { formatReconstructedOutput, parseSseFrames, reconstructStream } from './sse-stream-parser.service';

describe('sse-stream-parser service', () => {
  it('parses generic SSE fields including comments and multi-line data', () => {
    const frames = parseSseFrames(SAMPLE_GENERIC_SSE);
    expect(frames).toHaveLength(3);
    expect(frames[0].event).toBe('ping');
    expect(frames[0].id).toBe('1');
    expect(frames[1].data).toContain('hello');
    expect(frames[1].data).toContain('world');
    expect(frames[2].retry).toBe(1500);
  });

  it('reconstructs OpenAI chat content, tool calls, usage, and DONE', () => {
    const result = reconstructStream(SAMPLE_OPENAI_STREAM);
    expect(result.protocol).toBe('openai-chat');
    expect(result.text).toBe('Hello world');
    expect(result.done).toBe(true);
    expect(result.toolCalls[0]?.name).toBe('get_weather');
    expect(result.toolCalls[0]?.parsedArguments).toEqual({ city: 'Shanghai' });
    expect(result.usage).toMatchObject({ total_tokens: 20 });
  });

  it('reconstructs Anthropic text deltas and stop events', () => {
    const result = reconstructStream(SAMPLE_ANTHROPIC_STREAM);
    expect(result.protocol).toBe('anthropic-messages');
    expect(result.text).toBe('Ticket classified.');
    expect(result.done).toBe(true);
    expect(result.usage).toMatchObject({ output_tokens: 4 });
  });

  it('reconstructs OpenAI Responses API text deltas', () => {
    const raw = `event: response.output_text.delta
data: {"type":"response.output_text.delta","delta":"Hi"}

event: response.output_text.delta
data: {"type":"response.output_text.delta","delta":"!"}
`;
    const result = reconstructStream(raw);
    expect(result.protocol).toBe('openai-responses');
    expect(result.text).toBe('Hi!');
  });

  it('formats a readable reconstruction summary', () => {
    const summary = formatReconstructedOutput(reconstructStream(SAMPLE_OPENAI_STREAM));
    expect(summary).toContain('Hello world');
    expect(summary).toContain('get_weather');
  });
});

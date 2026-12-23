import { describe, expect, it } from 'vitest';
import { SAMPLE_LEAD_JSON, SAMPLE_TICKET_JSON, SAMPLE_WEATHER_JSON } from './llm-schema-generator.models';
import { generateLlmSchemas } from './llm-schema-generator.service';

const baseOptions = {
  name: 'lead_extraction',
  description: 'Extract a sales lead',
  allRequired: true,
  strictAdditionalProperties: true,
  allowNullable: false,
};

describe('llm-schema-generator service', () => {
  it('generates OpenAI structured output wrappers', () => {
    const result = generateLlmSchemas(SAMPLE_LEAD_JSON, 'openai', baseOptions);
    expect(result.error).toBeNull();
    const parsed = JSON.parse(result.output);
    expect(parsed.type).toBe('json_schema');
    expect(parsed.json_schema.strict).toBe(true);
    expect(parsed.json_schema.schema.additionalProperties).toBe(false);
    expect(parsed.json_schema.schema.required).toEqual(expect.arrayContaining(['fullName', 'email', 'company']));
    expect(parsed.json_schema.schema.properties.score.type).toBe('integer');
  });

  it('generates Anthropic tool schemas', () => {
    const result = generateLlmSchemas(SAMPLE_TICKET_JSON, 'anthropic', {
      ...baseOptions,
      name: 'classify_ticket',
    });
    const parsed = JSON.parse(result.output);
    expect(parsed.name).toBe('classify_ticket');
    expect(parsed.input_schema.type).toBe('object');
    expect(parsed.input_schema.properties.needsHuman.type).toBe('boolean');
  });

  it('generates Gemini uppercase types', () => {
    const result = generateLlmSchemas(SAMPLE_WEATHER_JSON, 'gemini', baseOptions);
    const parsed = JSON.parse(result.output);
    expect(parsed.type).toBe('OBJECT');
    expect(parsed.properties.city.type).toBe('STRING');
    expect(parsed.properties.includeForecast.type).toBe('BOOLEAN');
    expect(parsed.required).toEqual(expect.arrayContaining(['city', 'units']));
  });

  it('generates Draft 2020-12 JSON Schema', () => {
    const result = generateLlmSchemas(SAMPLE_LEAD_JSON, 'jsonschema', baseOptions);
    const parsed = JSON.parse(result.output);
    expect(parsed.$schema).toContain('2020-12');
    expect(parsed.properties.tags.type).toBe('array');
    expect(parsed.additionalProperties).toBe(false);
  });

  it('can mark fields nullable', () => {
    const result = generateLlmSchemas('{ "name": "Ada" }', 'jsonschema', {
      ...baseOptions,
      allowNullable: true,
    });
    const parsed = JSON.parse(result.output);
    expect(parsed.properties.name.type).toEqual(['string', 'null']);
  });

  it('returns a validation error for invalid JSON', () => {
    const result = generateLlmSchemas('{', 'openai', baseOptions);
    expect(result.error).toMatch(/Invalid JSON/);
    expect(result.output).toBe('');
  });
});

import { describe, expect, it } from 'vitest';
import { SAMPLE_JSON_ARRAY, SAMPLE_JSON_OBJECT } from './json-to-types.models';
import { convertJsonToTypes, parseJsonInput, sanitizeTypeName, toSnakeCase } from './json-to-types.service';

const baseOptions = {
  rootName: 'User',
  target: 'typescript' as const,
  typescriptStyle: 'interface' as const,
  optionalFields: true,
  nullableFields: true,
  extractNested: true,
};

describe('json-to-types service', () => {
  it('returns a clear error for invalid JSON', () => {
    expect(parseJsonInput('{').error).toMatch(/Invalid JSON/);
    expect(convertJsonToTypes('{', baseOptions).error).toMatch(/Invalid JSON/);
    expect(convertJsonToTypes('', baseOptions)).toEqual({ output: '', error: null });
  });

  it('generates TypeScript interfaces for nested objects', () => {
    const result = convertJsonToTypes(SAMPLE_JSON_OBJECT, baseOptions);
    expect(result.error).toBeNull();
    expect(result.output).toContain('export interface User');
    expect(result.output).toContain('name: string');
    expect(result.output).toMatch(/website.*null/);
  });

  it('supports TypeScript type aliases', () => {
    const result = convertJsonToTypes('{"id":1}', { ...baseOptions, typescriptStyle: 'type' });
    expect(result.output).toContain('export type User');
  });

  it('marks missing array fields as optional', () => {
    const result = convertJsonToTypes(SAMPLE_JSON_ARRAY, baseOptions);
    expect(result.output).toMatch(/note\?/);
  });

  it('generates Go structs with json tags', () => {
    const result = convertJsonToTypes('{"user_id":1,"name":"Ada"}', { ...baseOptions, target: 'go' });
    expect(result.output).toContain('type User struct');
    expect(result.output).toContain('`json:"user_id"`');
    expect(result.output).toContain('UserId');
  });

  it('generates Pydantic v2 models', () => {
    const result = convertJsonToTypes('{"firstName":"Ada","age":36}', { ...baseOptions, target: 'pydantic' });
    expect(result.output).toContain('from pydantic import BaseModel');
    expect(result.output).toContain('class User(BaseModel):');
    expect(result.output).toContain('first_name: str');
  });

  it('generates Zod schemas', () => {
    const result = convertJsonToTypes('{"ok":true,"tags":["a"]}', { ...baseOptions, target: 'zod' });
    expect(result.output).toContain('z.object');
    expect(result.output).toContain('z.boolean()');
    expect(result.output).toContain('z.array(z.string())');
  });

  it('handles primitive roots and empty arrays', () => {
    expect(convertJsonToTypes('"hello"', baseOptions).output).toContain('string');
    expect(convertJsonToTypes('[]', baseOptions).output).toContain('unknown[]');
  });

  it('sanitizes type names', () => {
    expect(sanitizeTypeName('user profile')).toBe('UserProfile');
    expect(toSnakeCase('firstName')).toBe('first_name');
  });
});

import type { SchemaFormat, SchemaGeneratorOptions, SchemaGeneratorResult } from './llm-schema-generator.models';

type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue };

interface JsonSchema {
  $schema?: string
  type?: string | string[]
  properties?: Record<string, JsonSchema>
  required?: string[]
  additionalProperties?: boolean
  items?: JsonSchema
  nullable?: boolean
  description?: string
}

function uniqueTypes(types: string[]): string | string[] {
  const unique = [...new Set(types)];
  return unique.length === 1 ? unique[0] : unique;
}

function inferType(value: JsonValue, options: SchemaGeneratorOptions): JsonSchema {
  if (value === null) {
    return options.allowNullable ? { type: 'null' } : { type: 'string', nullable: true };
  }
  if (typeof value === 'boolean') {
    return { type: 'boolean' };
  }
  if (typeof value === 'number') {
    return { type: Number.isInteger(value) ? 'integer' : 'number' };
  }
  if (typeof value === 'string') {
    return { type: 'string' };
  }
  if (Array.isArray(value)) {
    return {
      type: 'array',
      items: value.length === 0 ? { type: 'string' } : mergeSchemas(value.map(item => inferType(item, options)), options),
    };
  }

  const properties: Record<string, JsonSchema> = {};
  const keys = Object.keys(value);
  for (const key of keys) {
    properties[key] = inferType(value[key], options);
  }

  const schema: JsonSchema = {
    type: 'object',
    properties,
    required: options.allRequired ? keys : keys.filter(key => value[key] !== undefined),
  };
  if (options.strictAdditionalProperties) {
    schema.additionalProperties = false;
  }
  return schema;
}

function mergeSchemas(schemas: JsonSchema[], options: SchemaGeneratorOptions): JsonSchema {
  if (schemas.length === 1) {
    return schemas[0];
  }

  const objectSchemas = schemas.filter(schema => schema.type === 'object' || (Array.isArray(schema.type) && schema.type.includes('object')));
  if (objectSchemas.length === schemas.length) {
    const properties: Record<string, JsonSchema> = {};
    const requiredSets = objectSchemas.map(schema => new Set(schema.required ?? []));
    for (const schema of objectSchemas) {
      for (const [key, value] of Object.entries(schema.properties ?? {})) {
        properties[key] = properties[key] ? mergeSchemas([properties[key], value], options) : value;
      }
    }
    const keys = Object.keys(properties);
    const required = options.allRequired
      ? keys
      : keys.filter(key => requiredSets.every(set => set.has(key)));
    const merged: JsonSchema = { type: 'object', properties, required };
    if (options.strictAdditionalProperties) {
      merged.additionalProperties = false;
    }
    return merged;
  }

  const types = schemas.flatMap((schema) => {
    if (!schema.type) {
      return [];
    }
    return Array.isArray(schema.type) ? schema.type : [schema.type];
  });
  if (options.allowNullable && schemas.some(schema => schema.type === 'null' || schema.nullable)) {
    types.push('null');
  }
  return { type: uniqueTypes(types.filter(type => type !== 'null' || options.allowNullable)) };
}

function applyNullable(schema: JsonSchema, allowNullable: boolean): JsonSchema {
  if (!allowNullable) {
    const next: JsonSchema = { ...schema };
    if (next.properties) {
      next.properties = Object.fromEntries(
        Object.entries(next.properties).map(([key, value]) => [key, applyNullable(value, allowNullable)]),
      );
    }
    if (next.items) {
      next.items = applyNullable(next.items, allowNullable);
    }
    return next;
  }

  const next: JsonSchema = { ...schema };
  if (typeof next.type === 'string' && next.type !== 'null') {
    next.type = [next.type, 'null'];
  }
  if (next.properties) {
    next.properties = Object.fromEntries(
      Object.entries(next.properties).map(([key, value]) => [key, applyNullable(value, allowNullable)]),
    );
  }
  if (next.items) {
    next.items = applyNullable(next.items, allowNullable);
  }
  return next;
}

function toGeminiSchema(schema: JsonSchema): Record<string, unknown> {
  const mapType = (type: string | string[] | undefined): string | string[] | undefined => {
    if (!type) {
      return undefined;
    }
    const convert = (value: string) => value.toUpperCase();
    return Array.isArray(type) ? type.map(convert) : convert(type);
  };

  const result: Record<string, unknown> = {};
  if (schema.type) {
    result.type = mapType(schema.type);
  }
  if (schema.properties) {
    result.properties = Object.fromEntries(
      Object.entries(schema.properties).map(([key, value]) => [key, toGeminiSchema(value)]),
    );
  }
  if (schema.required) {
    result.required = schema.required;
  }
  if (schema.items) {
    result.items = toGeminiSchema(schema.items);
  }
  if (schema.description) {
    result.description = schema.description;
  }
  return result;
}

function forceStrictObjects(schema: JsonSchema): JsonSchema {
  const next: JsonSchema = { ...schema };
  const types = Array.isArray(next.type) ? next.type : next.type ? [next.type] : [];
  if (types.includes('object') || next.properties) {
    next.additionalProperties = false;
    const keys = Object.keys(next.properties ?? {});
    next.required = keys;
    if (next.properties) {
      next.properties = Object.fromEntries(
        Object.entries(next.properties).map(([key, value]) => [key, forceStrictObjects(value)]),
      );
    }
  }
  if (next.items) {
    next.items = forceStrictObjects(next.items);
  }
  return next;
}

export function parseSampleJson(raw: string): { value: JsonValue | null; error: string | null } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, error: null };
  }
  try {
    return { value: JSON.parse(trimmed) as JsonValue, error: null };
  }
  catch (error) {
    const message = error instanceof Error ? error.message : 'Invalid JSON';
    return { value: null, error: `Invalid JSON: ${message}` };
  }
}

export function buildStandardSchema(value: JsonValue, options: SchemaGeneratorOptions): JsonSchema {
  let schema = inferType(value, options);
  schema = applyNullable(schema, options.allowNullable);
  if (options.strictAdditionalProperties) {
    schema = forceStrictObjects(schema);
  }
  return {
    $schema: 'https://json-schema.org/draft/2020-12/schema',
    ...schema,
  };
}

export function formatSchema(schema: JsonSchema, format: SchemaFormat, options: SchemaGeneratorOptions): string {
  const name = options.name.trim() || 'structured_output';
  const description = options.description.trim() || 'Structured output generated from sample JSON.';

  if (format === 'openai') {
    const strictSchema = forceStrictObjects({ ...schema });
    delete strictSchema.$schema;
    return JSON.stringify({
      type: 'json_schema',
      json_schema: {
        name,
        strict: true,
        schema: strictSchema,
      },
    }, null, 2);
  }

  if (format === 'anthropic') {
    const inputSchema = { ...schema };
    delete inputSchema.$schema;
    return JSON.stringify({
      name,
      description,
      input_schema: inputSchema,
    }, null, 2);
  }

  if (format === 'gemini') {
    const gemini = toGeminiSchema(schema);
    delete gemini.$schema;
    return JSON.stringify(gemini, null, 2);
  }

  return JSON.stringify(schema, null, 2);
}

export function generateLlmSchemas(raw: string, format: SchemaFormat, options: SchemaGeneratorOptions): SchemaGeneratorResult {
  const parsed = parseSampleJson(raw);
  if (parsed.error) {
    return { output: '', error: parsed.error };
  }
  if (parsed.value === null && raw.trim() === '') {
    return { output: '', error: null };
  }
  if (parsed.value === null) {
    return { output: '', error: 'Sample JSON must be an object or array for schema generation.' };
  }

  const schema = buildStandardSchema(parsed.value, options);
  return { output: formatSchema(schema, format, options), error: null };
}

import type { JsonToTypesOptions, JsonToTypesResult, TypeTarget } from './json-to-types.models';

type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue };

interface TypeRef {
  name: string
  optional: boolean
  nullable: boolean
}

interface ObjectField {
  key: string
  type: TypeRef
}

interface ObjectType {
  name: string
  fields: ObjectField[]
}

interface InferContext {
  extractNested: boolean
  optionalFields: boolean
  nullableFields: boolean
  usedNames: Set<string>
  objects: ObjectType[]
}

const IDENTIFIER_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;

export function parseJsonInput(raw: string): { value: JsonValue | null; error: string | null } {
  const trimmed = raw.trim();
  if (trimmed === '') {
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

export function convertJsonToTypes(raw: string, options: JsonToTypesOptions): JsonToTypesResult {
  const parsed = parseJsonInput(raw);
  if (parsed.error) {
    return { output: '', error: parsed.error };
  }
  if (parsed.value === null && raw.trim() === '') {
    return { output: '', error: null };
  }

  const rootName = sanitizeTypeName(options.rootName || 'Root');
  const context: InferContext = {
    extractNested: options.extractNested,
    optionalFields: options.optionalFields,
    nullableFields: options.nullableFields,
    usedNames: new Set<string>(),
    objects: [],
  };

  const rootType = inferType(parsed.value as JsonValue, rootName, context, true);
  const output = renderTarget(options.target, rootName, rootType, context.objects, options);

  return { output, error: null };
}

function inferType(value: JsonValue, hint: string, context: InferContext, isRoot = false): TypeRef {
  if (value === null) {
    return { name: 'null', optional: false, nullable: context.nullableFields };
  }

  if (typeof value === 'boolean') {
    return { name: 'boolean', optional: false, nullable: false };
  }

  if (typeof value === 'number') {
    return { name: Number.isInteger(value) ? 'integer' : 'number', optional: false, nullable: false };
  }

  if (typeof value === 'string') {
    return { name: 'string', optional: false, nullable: false };
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return { name: 'unknown[]', optional: false, nullable: false };
    }

    const itemTypes = value.map(item => inferType(item, singularize(hint), context));
    const merged = mergeTypes(itemTypes, context);
    return { name: `${wrapArrayItem(merged.name)}[]`, optional: false, nullable: false };
  }

  const objectName = context.extractNested || isRoot
    ? allocateName(hint, context)
    : 'inline-object';

  const objectType = buildObjectType(value, objectName === 'inline-object' ? hint : objectName, context);

  if (!context.extractNested && !isRoot) {
    return { name: renderInlineObject(objectType, context), optional: false, nullable: false };
  }

  context.objects.push(objectType);
  return { name: objectType.name, optional: false, nullable: false };
}

function buildObjectType(value: { [key: string]: JsonValue }, name: string, context: InferContext): ObjectType {
  const fields = Object.keys(value).map((key) => {
    const fieldType = inferType(value[key], `${name}${toPascalCase(key)}`, context);
    return {
      key,
      type: {
        ...fieldType,
        nullable: fieldType.nullable || (context.nullableFields && value[key] === null),
      },
    };
  });

  return { name, fields };
}

function mergeTypes(types: TypeRef[], context: InferContext): TypeRef {
  if (types.length === 0) {
    return { name: 'unknown', optional: false, nullable: false };
  }

  const objectTypes = types.filter(type => context.objects.some(objectType => objectType.name === type.name));
  if (objectTypes.length === types.length && objectTypes.length > 0) {
    return mergeObjectTypes(objectTypes, context);
  }

  const names = unique(types.map(type => normalizeUnionName(type.name)));
  const nullable = types.some(type => type.nullable || type.name === 'null');
  const filtered = names.filter(name => name !== 'null');

  if (filtered.length === 0) {
    return { name: 'null', optional: false, nullable: context.nullableFields };
  }

  if (filtered.includes('integer') && filtered.includes('number')) {
    const withoutInteger = filtered.filter(name => name !== 'integer');
    return {
      name: withoutInteger.length === 1 ? withoutInteger[0] : withoutInteger.join(' | '),
      optional: false,
      nullable,
    };
  }

  return {
    name: filtered.length === 1 ? filtered[0] : filtered.join(' | '),
    optional: false,
    nullable,
  };
}

function mergeObjectTypes(types: TypeRef[], context: InferContext): TypeRef {
  const objects = types
    .map(type => context.objects.find(objectType => objectType.name === type.name))
    .filter((objectType): objectType is ObjectType => objectType !== undefined);

  if (objects.length === 0) {
    return types[0];
  }

  const mergedName = objects[0].name.replace(/Item$/, '') || objects[0].name;
  const keys = unique(objects.flatMap(objectType => objectType.fields.map(field => field.key)));
  const fields: ObjectField[] = keys.map((key) => {
    const present = objects
      .map(objectType => objectType.fields.find(field => field.key === key))
      .filter((field): field is ObjectField => field !== undefined);
    const merged = mergeTypes(present.map(field => field.type), context);
    const missing = present.length < objects.length;

    return {
      key,
      type: {
        ...merged,
        optional: context.optionalFields && missing,
        nullable: merged.nullable || present.some(field => field.type.nullable),
      },
    };
  });

  for (const objectType of objects) {
    const index = context.objects.findIndex(item => item.name === objectType.name);
    if (index >= 0) {
      context.objects.splice(index, 1);
    }
  }

  const allocated = allocateName(mergedName, context);
  context.objects.push({ name: allocated, fields });
  return { name: allocated, optional: false, nullable: types.some(type => type.nullable) };
}

function renderTarget(
  target: TypeTarget,
  rootName: string,
  rootType: TypeRef,
  objects: ObjectType[],
  options: JsonToTypesOptions,
): string {
  const ordered = orderObjects(objects, rootType.name);

  if (target === 'typescript') {
    return renderTypeScript(rootName, rootType, ordered, options);
  }
  if (target === 'go') {
    return renderGo(rootName, rootType, ordered, options);
  }
  if (target === 'pydantic') {
    return renderPydantic(rootName, rootType, ordered, options);
  }
  return renderZod(rootName, rootType, ordered, options);
}

function renderTypeScript(rootName: string, rootType: TypeRef, objects: ObjectType[], options: JsonToTypesOptions): string {
  const blocks = objects.map((objectType) => {
    const body = objectType.fields.map((field) => {
      const optional = field.type.optional ? '?' : '';
      return `  ${safeTsKey(field.key)}${optional}: ${toTsType(field.type)};`;
    }).join('\n');

    if (options.typescriptStyle === 'type') {
      return `export type ${objectType.name} = {\n${body}\n};`;
    }
    return `export interface ${objectType.name} {\n${body}\n}`;
  });

  if (blocks.length === 0) {
    if (options.typescriptStyle === 'type') {
      return `export type ${rootName} = ${toTsType(rootType)};`;
    }
    return `export type ${rootName} = ${toTsType(rootType)};`;
  }

  return blocks.join('\n\n');
}

function renderGo(rootName: string, rootType: TypeRef, objects: ObjectType[], options: JsonToTypesOptions): string {
  if (objects.length === 0) {
    return `type ${rootName} ${toGoType(rootType, options)}`;
  }

  return objects.map((objectType) => {
    const fields = objectType.fields.map((field) => {
      const goName = toPascalCase(field.key) || 'Field';
      return `\t${goName} ${toGoType(field.type, options)} \`json:"${field.key}${field.type.optional ? ',omitempty' : ''}"\``;
    }).join('\n');
    return `type ${objectType.name} struct {\n${fields}\n}`;
  }).join('\n\n');
}

function renderPydantic(rootName: string, rootType: TypeRef, objects: ObjectType[], options: JsonToTypesOptions): string {
  const header = 'from typing import Optional\n\nfrom pydantic import BaseModel, Field';
  if (objects.length === 0) {
    return `${header}\n\n${rootName} = ${toPydanticType(rootType, options)}`;
  }

  const models = objects.map((objectType) => {
    const fields = objectType.fields.map((field) => {
      const pyName = toSnakeCase(field.key);
      const annotation = toPydanticType(field.type, options);
      const alias = pyName === field.key ? '' : ` = Field(alias="${field.key}")`;
      if (field.type.optional && alias === '') {
        return `    ${pyName}: ${annotation} = None`;
      }
      return `    ${pyName}: ${annotation}${alias}`;
    }).join('\n') || '    pass';

    return `class ${objectType.name}(BaseModel):\n${fields}`;
  });

  return `${header}\n\n${models.join('\n\n')}`;
}

function renderZod(rootName: string, rootType: TypeRef, objects: ObjectType[], options: JsonToTypesOptions): string {
  const header = 'import { z } from \'zod\';';
  if (objects.length === 0) {
    return `${header}\n\nexport const ${rootName}Schema = ${toZodType(rootType, options)};\nexport type ${rootName} = z.infer<typeof ${rootName}Schema>;`;
  }

  const schemas = objects.map((objectType) => {
    const fields = objectType.fields.map((field) => {
      return `  ${safeTsKey(field.key)}: ${toZodType(field.type, options)},`;
    }).join('\n');
    return `export const ${objectType.name}Schema = z.object({\n${fields}\n});\nexport type ${objectType.name} = z.infer<typeof ${objectType.name}Schema>;`;
  });

  return `${header}\n\n${schemas.join('\n\n')}`;
}

function toTsType(type: TypeRef): string {
  let name = type.name
    .replace(/\binteger\b/g, 'number')
    .replace(/\bboolean\b/g, 'boolean');

  if (name.includes(' | ') && name.endsWith('[]')) {
    name = `(${name.slice(0, -2)})[]`;
  }

  if (type.nullable && !name.includes('null')) {
    name = `${name} | null`;
  }
  return name;
}

function toGoType(type: TypeRef, options: JsonToTypesOptions): string {
  const base = mapGoBase(type.name);
  if ((type.nullable || type.optional) && options.nullableFields) {
    return `*${base.replace(/^\*/, '')}`;
  }
  return base;
}

function mapGoBase(name: string): string {
  if (name.endsWith('[]')) {
    return `[]${mapGoBase(name.slice(0, -2).replace(/^\(|\)$/g, ''))}`;
  }
  if (name.includes(' | ')) {
    return 'any';
  }
  switch (name) {
    case 'string':
      return 'string';
    case 'boolean':
      return 'bool';
    case 'integer':
      return 'int';
    case 'number':
      return 'float64';
    case 'null':
      return 'any';
    case 'unknown':
    case 'unknown[]':
      return name === 'unknown[]' ? '[]any' : 'any';
    default:
      return name;
  }
}

function toPydanticType(type: TypeRef, options: JsonToTypesOptions): string {
  let name = mapPydanticBase(type.name);
  if (type.nullable || (type.optional && options.optionalFields)) {
    name = `Optional[${name}]`;
  }
  return name;
}

function mapPydanticBase(name: string): string {
  if (name.endsWith('[]')) {
    return `list[${mapPydanticBase(name.slice(0, -2).replace(/^\(|\)$/g, ''))}]`;
  }
  if (name.includes(' | ')) {
    return name.split(' | ').map(part => mapPydanticBase(part.trim())).join(' | ');
  }
  switch (name) {
    case 'string':
      return 'str';
    case 'boolean':
      return 'bool';
    case 'integer':
      return 'int';
    case 'number':
      return 'float';
    case 'null':
      return 'None';
    case 'unknown':
      return 'object';
    default:
      return name;
  }
}

function toZodType(type: TypeRef, options: JsonToTypesOptions): string {
  let schema = mapZodBase(type.name);
  if (type.nullable) {
    schema = `${schema}.nullable()`;
  }
  if (type.optional && options.optionalFields) {
    schema = `${schema}.optional()`;
  }
  return schema;
}

function mapZodBase(name: string): string {
  if (name.endsWith('[]')) {
    return `z.array(${mapZodBase(name.slice(0, -2).replace(/^\(|\)$/g, ''))})`;
  }
  if (name.includes(' | ')) {
    return `z.union([${name.split(' | ').map(part => mapZodBase(part.trim())).join(', ')}])`;
  }
  switch (name) {
    case 'string':
      return 'z.string()';
    case 'boolean':
      return 'z.boolean()';
    case 'integer':
      return 'z.number().int()';
    case 'number':
      return 'z.number()';
    case 'null':
      return 'z.null()';
    case 'unknown':
      return 'z.unknown()';
    default:
      return `${name}Schema`;
  }
}

function renderInlineObject(objectType: ObjectType, _context: InferContext): string {
  const fields = objectType.fields.map((field) => {
    const optional = field.type.optional ? '?' : '';
    return `${safeTsKey(field.key)}${optional}: ${toTsType(field.type)}`;
  }).join('; ');
  return `{ ${fields} }`;
}

function orderObjects(objects: ObjectType[], rootName: string): ObjectType[] {
  const nested = objects.filter(objectType => objectType.name !== rootName);
  const root = objects.filter(objectType => objectType.name === rootName);
  return [...nested, ...root];
}

function allocateName(hint: string, context: InferContext): string {
  const base = sanitizeTypeName(hint);
  let name = base;
  let index = 2;
  while (context.usedNames.has(name)) {
    name = `${base}${index}`;
    index += 1;
  }
  context.usedNames.add(name);
  return name;
}

export function sanitizeTypeName(value: string): string {
  const pascal = toPascalCase(value) || 'Root';
  return /^[A-Za-z_]/.test(pascal) ? pascal : `Type${pascal}`;
}

export function toPascalCase(value: string): string {
  return value
    .replace(/[^A-Za-z0-9]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

export function toSnakeCase(value: string): string {
  const snake = value
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/[^A-Za-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .toLowerCase();
  return snake || 'field';
}

function safeTsKey(key: string): string {
  return IDENTIFIER_RE.test(key) ? key : JSON.stringify(key);
}

function singularize(value: string): string {
  return value.endsWith('s') && value.length > 1 ? value.slice(0, -1) : `${value}Item`;
}

function wrapArrayItem(name: string): string {
  return name.includes(' | ') ? `(${name})` : name;
}

function unique(values: string[]): string[] {
  return [...new Set(values)];
}

function normalizeUnionName(name: string): string {
  return name;
}

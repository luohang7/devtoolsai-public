export type TypeTarget = 'typescript' | 'go' | 'pydantic' | 'zod';
export type TypeScriptStyle = 'interface' | 'type';

export interface JsonToTypesOptions {
  rootName: string
  target: TypeTarget
  typescriptStyle: TypeScriptStyle
  optionalFields: boolean
  nullableFields: boolean
  extractNested: boolean
}

export interface JsonToTypesResult {
  output: string
  error: string | null
}

export const SAMPLE_JSON_OBJECT = `{
  "id": 42,
  "name": "Ada Lovelace",
  "active": true,
  "score": 19.5,
  "tags": ["math", "computing"],
  "profile": {
    "city": "London",
    "website": null
  },
  "projects": [
    { "title": "Analytical Engine", "year": 1837 },
    { "title": "Notes", "year": 1843, "published": true }
  ]
}`;

export const SAMPLE_JSON_ARRAY = `[
  { "sku": "A-1", "qty": 2, "price": 9.5 },
  { "sku": "B-2", "qty": 1, "price": 4, "note": "rush" }
]`;

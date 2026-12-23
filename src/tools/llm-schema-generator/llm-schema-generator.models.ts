export type SchemaFormat = 'openai' | 'anthropic' | 'gemini' | 'jsonschema';

export interface SchemaGeneratorOptions {
  name: string
  description: string
  allRequired: boolean
  strictAdditionalProperties: boolean
  allowNullable: boolean
}

export interface SchemaGeneratorResult {
  output: string
  error: string | null
}

export const SAMPLE_LEAD_JSON = `{
  "fullName": "Ada Lovelace",
  "email": "ada@example.com",
  "company": "Analytical Engines",
  "score": 92,
  "tags": ["vip", "research"]
}`;

export const SAMPLE_TICKET_JSON = `{
  "ticketId": "T-1042",
  "priority": "high",
  "category": "billing",
  "needsHuman": false,
  "summary": "Customer cannot download an invoice"
}`;

export const SAMPLE_WEATHER_JSON = `{
  "city": "Shanghai",
  "units": "metric",
  "includeForecast": true
}`;

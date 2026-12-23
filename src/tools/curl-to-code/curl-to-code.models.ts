export type CurlTarget = 'fetch' | 'axios' | 'python';

export interface ParsedCurl {
  method: string
  url: string
  headers: Record<string, string>
  body: string | null
  form: Array<{ name: string; value: string }> | null
  auth: { username: string; password: string } | null
}

export interface CurlConvertResult {
  output: string
  error: string | null
  parsed: ParsedCurl | null
}

export const SAMPLE_CURL_GET = `curl -X GET 'https://api.example.com/v1/users?limit=10' \\
  -H 'Accept: application/json' \\
  -H 'Authorization: Bearer demo-token'`;

export const SAMPLE_CURL_POST = `curl -X POST 'https://api.example.com/v1/orders' \\
  -H 'Content-Type: application/json' \\
  -H 'Authorization: Bearer demo-token' \\
  -d '{"sku":"A-1","qty":2}'`;

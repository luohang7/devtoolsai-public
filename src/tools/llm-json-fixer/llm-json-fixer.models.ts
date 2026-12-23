export type RepairIndent = 2 | 4 | 'minify';

export interface RepairOptions {
  autoClose: boolean
  indent: RepairIndent
}

export interface RepairLogEntry {
  code: string
  detail: string
}

export interface RepairError {
  message: string
  line: number
  column: number
}

export interface RepairResult {
  ok: boolean
  output: string
  parsed: unknown
  log: RepairLogEntry[]
  error: RepairError | null
}

export const SAMPLE_FENCED_JSON = `Here is the extracted payload:

\`\`\`json
{
  // model comment
  "name": "Ada Lovelace",
  "skills": ["math", "computing",],
  "profile": {
    "city": "London",
    "site": "https://example.com/path", /* keep URL */
  },
}
\`\`\`

Use this object in the next step.`;

export const SAMPLE_PYTHON_DICT = '{\'user\': \'grace\', \'active\': True, \'score\': None, \'tags\': [\'ai\', \'ops\'], \'meta\': {\'retries\': False}}';

export const SAMPLE_TRUNCATED_JSON = `{
  "id": "chatcmpl-42",
  "choices": [
    {
      "message": {
        "role": "assistant",
        "content": "Partial stream`;

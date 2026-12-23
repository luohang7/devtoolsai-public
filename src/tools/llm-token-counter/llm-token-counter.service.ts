import type { CostBreakdown, LlmModelPricing, TokenEstimate } from './llm-token-counter.models';
import { TOKEN_ESTIMATION_METHOD } from './llm-token-counter.models';

const TOKEN_PIECE_SIZE = 4;

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (trimmed === '') {
    return 0;
  }
  return trimmed.split(/\s+/).length;
}

export function countLines(text: string): number {
  if (text === '') {
    return 0;
  }
  return text.split(/\r\n|\r|\n/).length;
}

export function estimateTokenCount(text: string): number {
  if (text === '') {
    return 0;
  }

  const pieces = text.match(/[A-Za-z0-9]+(?:'[A-Za-z]+)?|[^\sA-Za-z0-9]/g) ?? [];
  let tokens = 0;

  for (const piece of pieces) {
    if (/^[A-Za-z0-9]/.test(piece)) {
      tokens += Math.max(1, Math.ceil(piece.length / TOKEN_PIECE_SIZE));
    }
    else {
      tokens += 1;
    }
  }

  const whitespaceRuns = text.match(/\s+/g)?.length ?? 0;
  if (whitespaceRuns > 0 && tokens === 0) {
    return 1;
  }

  return tokens;
}

export function analyzeText(text: string): TokenEstimate {
  return {
    characters: text.length,
    charactersNoSpaces: text.replace(/\s/g, '').length,
    words: countWords(text),
    lines: countLines(text),
    tokens: estimateTokenCount(text),
    method: TOKEN_ESTIMATION_METHOD,
  };
}

export function resolveTokenCounts({
  prompt,
  expectedOutputTokens,
  outputMultiplier,
  usePromptEstimateForOutput,
}: {
  prompt: string
  expectedOutputTokens: number
  outputMultiplier: number
  usePromptEstimateForOutput: boolean
}): { inputTokens: number; outputTokens: number; promptEstimate: TokenEstimate } {
  const promptEstimate = analyzeText(prompt);
  const inputTokens = promptEstimate.tokens;
  const outputTokens = usePromptEstimateForOutput
    ? Math.max(0, Math.round(inputTokens * Math.max(0, outputMultiplier)))
    : Math.max(0, Math.round(expectedOutputTokens));

  return { inputTokens, outputTokens, promptEstimate };
}

export function calculateCost({
  model,
  inputTokens,
  outputTokens,
}: {
  model: LlmModelPricing
  inputTokens: number
  outputTokens: number
}): CostBreakdown {
  const inputCost = (inputTokens / 1_000_000) * model.inputPerMillion;
  const outputCost = (outputTokens / 1_000_000) * model.outputPerMillion;
  const totalCost = inputCost + outputCost;

  return {
    model,
    inputTokens,
    outputTokens,
    inputCost,
    outputCost,
    totalCost,
    costPerThousand: totalCost * 1000,
  };
}

export function compareModelCosts({
  models,
  inputTokens,
  outputTokens,
}: {
  models: LlmModelPricing[]
  inputTokens: number
  outputTokens: number
}): CostBreakdown[] {
  return models.map(model => calculateCost({ model, inputTokens, outputTokens }));
}

export function applyCustomRates({
  models,
  customInputPerMillion,
  customOutputPerMillion,
}: {
  models: LlmModelPricing[]
  customInputPerMillion: number | null
  customOutputPerMillion: number | null
}): LlmModelPricing[] {
  if (customInputPerMillion === null && customOutputPerMillion === null) {
    return models;
  }

  return [
    ...models,
    {
      id: 'custom',
      provider: 'Custom',
      name: 'Custom rates',
      inputPerMillion: customInputPerMillion ?? 0,
      outputPerMillion: customOutputPerMillion ?? 0,
    },
  ];
}

export function formatModelLabel(model: Pick<LlmModelPricing, 'provider' | 'name'>): string {
  const provider = model.provider.trim();
  const name = model.name.trim();
  if (name.toLowerCase().startsWith(provider.toLowerCase())) {
    return name;
  }
  return `${provider} ${name}`;
}

export function formatUsd(amount: number): string {
  if (amount === 0) {
    return '$0.00';
  }
  if (amount > 0 && amount < 0.000001) {
    return '<$0.000001';
  }
  if (amount < 0.01) {
    return `$${amount.toFixed(6)}`;
  }
  if (amount < 1) {
    return `$${amount.toFixed(4)}`;
  }
  return `$${amount.toFixed(2)}`;
}

export function buildCostSummary({
  promptEstimate,
  inputTokens,
  outputTokens,
  rows,
  pricingDate,
}: {
  promptEstimate: TokenEstimate
  inputTokens: number
  outputTokens: number
  rows: CostBreakdown[]
  pricingDate: string
}): string {
  const lines = [
    'LLM token and cost estimate',
    `Characters: ${promptEstimate.characters}`,
    `Words: ${promptEstimate.words}`,
    `Lines: ${promptEstimate.lines}`,
    `Estimated input tokens: ${inputTokens}`,
    `Expected output tokens: ${outputTokens}`,
    `Token method: ${promptEstimate.method}`,
    `Pricing reference date: ${pricingDate}`,
    '',
    'Model | Input cost | Output cost | Total / request | Cost / 1,000 requests',
    ...rows.map(row => [
      formatModelLabel(row.model),
      formatUsd(row.inputCost),
      formatUsd(row.outputCost),
      formatUsd(row.totalCost),
      formatUsd(row.costPerThousand),
    ].join(' | ')),
  ];

  return lines.join('\n');
}

import { describe, expect, it } from 'vitest';
import { DEFAULT_MODELS } from './llm-token-counter.models';
import {
  analyzeText,
  applyCustomRates,
  buildCostSummary,
  calculateCost,
  compareModelCosts,
  countLines,
  countWords,
  estimateTokenCount,
  formatModelLabel,
  formatUsd,
  resolveTokenCounts,
} from './llm-token-counter.service';

describe('llm-token-counter service', () => {
  it('counts words, lines, and characters', () => {
    const text = 'Hello world\nSecond line';
    const stats = analyzeText(text);
    expect(stats.characters).toBe(text.length);
    expect(stats.words).toBe(4);
    expect(stats.lines).toBe(2);
    expect(countWords('')).toBe(0);
    expect(countLines('')).toBe(0);
  });

  it('estimates more tokens for longer subwords and punctuation', () => {
    expect(estimateTokenCount('')).toBe(0);
    expect(estimateTokenCount('Hi')).toBeGreaterThan(0);
    expect(estimateTokenCount('internationalization')).toBeGreaterThan(estimateTokenCount('token'));
    expect(estimateTokenCount('Hello, world!')).toBeGreaterThan(estimateTokenCount('Hello world'));
  });

  it('uses explicit output tokens or a multiplier', () => {
    const prompt = 'Summarize this paragraph for a developer audience.';
    const explicit = resolveTokenCounts({
      prompt,
      expectedOutputTokens: 40,
      outputMultiplier: 2,
      usePromptEstimateForOutput: false,
    });
    expect(explicit.outputTokens).toBe(40);

    const multiplied = resolveTokenCounts({
      prompt,
      expectedOutputTokens: 40,
      outputMultiplier: 2,
      usePromptEstimateForOutput: true,
    });
    expect(multiplied.outputTokens).toBe(multiplied.inputTokens * 2);
  });

  it('calculates request and 1,000-request costs from $/1M rates', () => {
    const model = DEFAULT_MODELS[0];
    const cost = calculateCost({ model, inputTokens: 1_000_000, outputTokens: 1_000_000 });
    expect(cost.inputCost).toBe(model.inputPerMillion);
    expect(cost.outputCost).toBe(model.outputPerMillion);
    expect(cost.totalCost).toBe(model.inputPerMillion + model.outputPerMillion);
    expect(cost.costPerThousand).toBe(cost.totalCost * 1000);
  });

  it('compares every default model and can append custom rates', () => {
    const rows = compareModelCosts({ models: DEFAULT_MODELS, inputTokens: 100, outputTokens: 50 });
    expect(rows).toHaveLength(DEFAULT_MODELS.length);
    expect(rows.every(row => row.totalCost >= 0)).toBe(true);

    const withCustom = applyCustomRates({
      models: DEFAULT_MODELS,
      customInputPerMillion: 1,
      customOutputPerMillion: 2,
    });
    expect(withCustom.at(-1)?.id).toBe('custom');
    expect(applyCustomRates({ models: DEFAULT_MODELS, customInputPerMillion: null, customOutputPerMillion: null })).toHaveLength(DEFAULT_MODELS.length);
  });

  it('formats currency without scientific notation', () => {
    expect(formatUsd(0)).toBe('$0.00');
    expect(formatUsd(1.234)).toBe('$1.23');
    expect(formatUsd(0.0000138)).toBe('$0.000014');
    expect(formatUsd(0.0000004)).toBe('<$0.000001');
    for (const amount of [0.0000138, 0.0000004, 1.38e-5, 4e-7, 0.009999]) {
      expect(formatUsd(amount)).not.toMatch(/e[-+]/i);
    }
  });

  it('builds a copyable summary for the current default models', () => {
    const stats = analyzeText('Hello');
    const rows = compareModelCosts({ models: DEFAULT_MODELS, inputTokens: 10, outputTokens: 5 });
    const summary = buildCostSummary({
      promptEstimate: stats,
      inputTokens: 10,
      outputTokens: 5,
      rows,
      pricingDate: '2026-12-23',
    });
    expect(summary).toContain('Estimated input tokens: 10');
    expect(summary).toContain('GPT-6.3 Astra');
    expect(summary).toContain('Claude Sonnet 5.6');
    expect(summary).toContain('Grok 4.7');
    expect(summary).toContain('DeepSeek-V4-Pro');
    expect(summary).not.toContain('DeepSeek DeepSeek-V4-Pro');
    expect(DEFAULT_MODELS).toHaveLength(11);
  });

  it('does not repeat the provider when the model name already starts with it', () => {
    expect(formatModelLabel({ provider: 'DeepSeek', name: 'DeepSeek-V4-Pro' })).toBe('DeepSeek-V4-Pro');
    expect(formatModelLabel({ provider: 'DeepSeek', name: 'DeepSeek-V4.1-Flash' })).toBe('DeepSeek-V4.1-Flash');
    expect(formatModelLabel({ provider: 'OpenAI', name: 'GPT-6.3 Astra' })).toBe('OpenAI GPT-6.3 Astra');
  });
});

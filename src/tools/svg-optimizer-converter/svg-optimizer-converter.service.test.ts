import { describe, expect, it } from 'vitest';
import { DEFAULT_OPTIMIZE_OPTIONS, SAMPLE_SVG } from './svg-optimizer-converter.models';
import { optimizeSvg, svgToDataUri, svgToJsx } from './svg-optimizer-converter.service';

describe('svg-optimizer-converter service', () => {
  it('strips comments, XML declarations, and metadata', () => {
    const result = optimizeSvg(SAMPLE_SVG, DEFAULT_OPTIMIZE_OPTIONS);
    expect(result.error).toBeNull();
    expect(result.optimized).toContain('<svg');
    expect(result.optimized).not.toContain('<!--');
    expect(result.optimized).not.toContain('<?xml');
    expect(result.optimized).not.toContain('<metadata');
    expect(result.optimizedBytes).toBeLessThan(result.originalBytes);
    expect(result.savedPercent).toBeGreaterThan(0);
  });

  it('rejects invalid SVG', () => {
    expect(optimizeSvg('<div></div>', DEFAULT_OPTIMIZE_OPTIONS).error).toMatch(/svg/i);
    expect(optimizeSvg('<svg><', DEFAULT_OPTIMIZE_OPTIONS).error).toBeTruthy();
  });

  it('converts optimized SVG to JSX with camelCase attributes', () => {
    const optimized = optimizeSvg(SAMPLE_SVG, DEFAULT_OPTIMIZE_OPTIONS).optimized;
    const jsx = svgToJsx(optimized, { typescript: true, componentName: 'check icon' });
    expect(jsx).toContain('export function CheckIcon');
    expect(jsx).toContain('SVGProps<SVGSVGElement>');
    expect(jsx).toContain('strokeWidth');
    expect(jsx).toContain('{...props}');
  });

  it('builds URL-encoded and Base64 data URIs plus a CSS snippet', () => {
    const data = svgToDataUri('<svg xmlns="http://www.w3.org/2000/svg"></svg>');
    expect(data.urlEncoded.startsWith('data:image/svg+xml')).toBe(true);
    expect(data.base64.startsWith('data:image/svg+xml;base64,')).toBe(true);
    expect(data.cssBackground).toContain('background-image');
  });
});

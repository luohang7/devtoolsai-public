export type SvgOutputMode = 'optimized' | 'jsx' | 'data-uri';
export type SvgPreviewBackground = 'light' | 'dark' | 'checkerboard';

export interface SvgOptimizeOptions {
  stripComments: boolean
  stripXmlDeclaration: boolean
  stripMetadata: boolean
  stripEditorAttributes: boolean
  collapseWhitespace: boolean
  convertSizeToViewBox: boolean
}

export interface SvgOptimizeResult {
  optimized: string
  originalBytes: number
  optimizedBytes: number
  savedBytes: number
  savedPercent: number
  error: string | null
}

export const DEFAULT_OPTIMIZE_OPTIONS: SvgOptimizeOptions = {
  stripComments: true,
  stripXmlDeclaration: true,
  stripMetadata: true,
  stripEditorAttributes: true,
  collapseWhitespace: true,
  convertSizeToViewBox: true,
};

export const SAMPLE_SVG = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Created with a vector editor -->
<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <metadata>Example icon</metadata>
  <g id="icon" fill="none" stroke="#18a058" stroke-width="4" stroke-linecap="round">
    <circle cx="32" cy="32" r="20" />
    <path d="M22 33 L29 40 L43 24" />
  </g>
</svg>`;

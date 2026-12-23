import type { SvgOptimizeOptions, SvgOptimizeResult } from './svg-optimizer-converter.models';

const EDITOR_ATTR_PREFIXES = ['inkscape:', 'sodipodi:', 'sketch:', 'figma:', 'serif:', 'adobe:'];
const EDITOR_ATTRS = new Set([
  'xmlns:inkscape',
  'xmlns:sodipodi',
  'xmlns:sketch',
  'xmlns:figma',
  'xmlns:serif',
  'inkscape:version',
  'sodipodi:docname',
  'xml:space',
]);
const METADATA_TAGS = new Set(['metadata', 'title', 'desc', 'sodipodi:namedview']);

const JSX_ATTR_MAP: Record<string, string> = {
  'class': 'className',
  'for': 'htmlFor',
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset',
  'stroke-miterlimit': 'strokeMiterlimit',
  'stroke-opacity': 'strokeOpacity',
  'fill-rule': 'fillRule',
  'fill-opacity': 'fillOpacity',
  'clip-path': 'clipPath',
  'clip-rule': 'clipRule',
  'font-family': 'fontFamily',
  'font-size': 'fontSize',
  'font-weight': 'fontWeight',
  'text-anchor': 'textAnchor',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  'flood-color': 'floodColor',
  'flood-opacity': 'floodOpacity',
  'color-interpolation': 'colorInterpolation',
  'color-interpolation-filters': 'colorInterpolationFilters',
  'xlink:href': 'xlinkHref',
  'xml:space': 'xmlSpace',
  'xmlns:xlink': 'xmlnsXlink',
};

export function optimizeSvg(raw: string, options: SvgOptimizeOptions): SvgOptimizeResult {
  const originalBytes = byteLength(raw);
  const trimmed = raw.trim();

  if (trimmed === '') {
    return emptyResult(originalBytes);
  }

  try {
    let svg = trimmed;

    if (options.stripXmlDeclaration) {
      svg = svg.replace(/<\?xml[\s\S]*?\?>/gi, '');
    }
    if (options.stripComments) {
      svg = svg.replace(/<!--[\s\S]*?-->/g, '');
    }

    const parser = new DOMParser();
    const document = parser.parseFromString(svg, 'image/svg+xml');
    const parserError = document.querySelector('parsererror');
    if (parserError) {
      return {
        ...emptyResult(originalBytes),
        error: 'Invalid SVG markup.',
      };
    }

    const root = document.documentElement;
    if (!root || root.tagName.toLowerCase() !== 'svg') {
      return {
        ...emptyResult(originalBytes),
        error: 'Root element must be <svg>.',
      };
    }

    cleanElement(root, options);

    if (options.convertSizeToViewBox) {
      convertSizeToViewBox(root);
    }

    let optimized = serializeSvg(root);
    if (options.collapseWhitespace) {
      optimized = optimized.replace(/>\s+</g, '><').trim();
    }

    const optimizedBytes = byteLength(optimized);
    const savedBytes = Math.max(0, originalBytes - optimizedBytes);
    const savedPercent = originalBytes === 0 ? 0 : (savedBytes / originalBytes) * 100;

    return {
      optimized,
      originalBytes,
      optimizedBytes,
      savedBytes,
      savedPercent,
      error: null,
    };
  }
  catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to optimize SVG.';
    return {
      ...emptyResult(originalBytes),
      error: message,
    };
  }
}

export function svgToJsx(svg: string, { typescript, componentName }: { typescript: boolean; componentName: string }): string {
  const converted = convertMarkupToJsx(svg);
  const name = sanitizeComponentName(componentName);

  if (typescript) {
    return `import type { SVGProps } from 'react';

export function ${name}(props: SVGProps<SVGSVGElement>) {
  return (
    ${converted.replace('<svg', '<svg {...props}')}
  );
}
`;
  }

  return `export function ${name}(props) {
  return (
    ${converted.replace('<svg', '<svg {...props}')}
  );
}
`;
}

export function svgToDataUri(svg: string): { urlEncoded: string; base64: string; cssBackground: string } {
  const urlEncoded = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  const base64 = `data:image/svg+xml;base64,${encodeBase64(svg)}`;
  const cssBackground = `background-image: url("${urlEncoded}");`;
  return { urlEncoded, base64, cssBackground };
}

export function byteLength(value: string): number {
  return new TextEncoder().encode(value).length;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  return `${(bytes / 1024).toFixed(2)} KB`;
}

function cleanElement(element: Element, options: SvgOptimizeOptions) {
  const children = [...element.childNodes];
  for (const child of children) {
    if (child.nodeType === 8 && options.stripComments) {
      child.parentNode?.removeChild(child);
      continue;
    }

    if (child.nodeType === 1) {
      const childElement = child as Element;
      const tag = childElement.tagName.toLowerCase();
      if (options.stripMetadata && METADATA_TAGS.has(tag)) {
        childElement.parentNode?.removeChild(childElement);
        continue;
      }
      cleanElement(childElement, options);
    }
  }

  if (!options.stripEditorAttributes) {
    return;
  }

  for (const attr of [...element.attributes]) {
    const name = attr.name;
    if (EDITOR_ATTRS.has(name) || EDITOR_ATTR_PREFIXES.some(prefix => name.startsWith(prefix))) {
      element.removeAttribute(name);
    }
  }
}

function convertSizeToViewBox(svg: Element) {
  const width = svg.getAttribute('width');
  const height = svg.getAttribute('height');
  const viewBox = svg.getAttribute('viewBox');

  if (!viewBox && width && height && isNumericSize(width) && isNumericSize(height)) {
    svg.setAttribute('viewBox', `0 0 ${stripUnit(width)} ${stripUnit(height)}`);
  }

  if (svg.getAttribute('viewBox')) {
    svg.removeAttribute('width');
    svg.removeAttribute('height');
  }
}

function serializeSvg(element: Element): string {
  return new XMLSerializer().serializeToString(element)
    .replace(/ xmlns="http:\/\/www.w3.org\/1999\/xhtml"/g, '');
}

function convertMarkupToJsx(svg: string): string {
  return svg.replace(/([:@A-Za-z_][:@A-Za-z0-9_.-]*)(=)/g, (match, attr: string) => {
    const mapped = JSX_ATTR_MAP[attr] ?? (attr.includes('-') ? hyphenToCamel(attr) : attr);
    return `${mapped}=`;
  }).replace(/\sstyle="([^"]*)"/g, (_match, style: string) => {
    return ` style={${styleToJsxObject(style)}}`;
  });
}

function hyphenToCamel(value: string): string {
  return value.replace(/-([a-z])/g, (_match, letter: string) => letter.toUpperCase());
}

function styleToJsxObject(style: string): string {
  const entries = style.split(';').map(part => part.trim()).filter(Boolean).map((part) => {
    const separator = part.indexOf(':');
    if (separator === -1) {
      return null;
    }
    const key = hyphenToCamel(part.slice(0, separator).trim());
    const value = part.slice(separator + 1).trim();
    return `${key}: '${value.replace(/'/g, '\\\'')}'`;
  }).filter(Boolean);

  return `{{ ${entries.join(', ')} }}`;
}

function sanitizeComponentName(value: string): string {
  const cleaned = value.replace(/[^A-Za-z0-9]/g, ' ').split(' ').filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
  return cleaned || 'Icon';
}

function encodeBase64(value: string): string {
  return btoa(unescape(encodeURIComponent(value)));
}

function isNumericSize(value: string): boolean {
  return /^\d+(\.\d+)?(px)?$/.test(value.trim());
}

function stripUnit(value: string): string {
  return value.trim().replace(/px$/, '');
}

function emptyResult(originalBytes: number): SvgOptimizeResult {
  return {
    optimized: '',
    originalBytes,
    optimizedBytes: 0,
    savedBytes: 0,
    savedPercent: 0,
    error: null,
  };
}

import { createHash } from 'node:crypto';

const HCAPTCHA = ['https://hcaptcha.com', 'https://*.hcaptcha.com'];
const SCRIPT_TAG = /<script\b([^>]*)>([\s\S]*?)<\/script>/g;
const EXECUTABLE_TYPES = new Set(['', 'text/javascript', 'module']);

const scriptType = (attributes: string) =>
  attributes.match(/\btype=["']?([^"'\s>]+)/i)?.[1]?.toLowerCase() ?? '';

export function inlineScriptHashes(html: string) {
  const hashes = new Set<string>();
  for (const [, attributes = '', body = ''] of html.matchAll(SCRIPT_TAG)) {
    if (
      /\bsrc=/i.test(attributes) ||
      !EXECUTABLE_TYPES.has(scriptType(attributes))
    ) {
      continue;
    }
    hashes.add(
      `'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`
    );
  }
  return [...hashes].sort();
}

export function contentSecurityPolicy(scriptHashes: string[]) {
  return [
    "default-src 'self'",
    ["script-src 'self'", ...scriptHashes, ...HCAPTCHA].join(' '),
    ["style-src 'self' 'unsafe-inline'", ...HCAPTCHA].join(' '),
    ["frame-src 'self'", ...HCAPTCHA].join(' '),
    ["connect-src 'self'", ...HCAPTCHA].join(' '),
    "img-src 'self' data:",
    "font-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
    'upgrade-insecure-requests'
  ].join('; ');
}

export function pathsForPage(file: string) {
  const page = file.replace(/\\/g, '/').replace(/\.html$/, '');
  if (page === 'index') {
    return ['/', '/index.html'];
  }
  return [`/${page}`, `/${page}/`, `/${page}.html`];
}

export function headersFile(pages: { file: string; html: string }[]) {
  return pages
    .flatMap(({ file, html }) => {
      const policy = contentSecurityPolicy(inlineScriptHashes(html));
      return pathsForPage(file).map(
        path => `${path}\n  Content-Security-Policy: ${policy}\n`
      );
    })
    .join('\n');
}

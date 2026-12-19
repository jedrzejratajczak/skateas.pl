import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

export function render(element: ReactElement) {
  return renderToStaticMarkup(element);
}

export function count(html: string, pattern: RegExp) {
  return [...html.matchAll(new RegExp(pattern, 'g'))].length;
}

export function attribute(html: string, tag: string, name: string) {
  const match = html.match(new RegExp(`<${tag}[^>]*\\s${name}="([^"]*)"`));
  return match?.[1];
}

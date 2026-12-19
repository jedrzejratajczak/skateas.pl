import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

export function render(element: ReactElement) {
  return renderToStaticMarkup(element);
}

export function tags(html: string, tag: string) {
  return html.match(new RegExp(`<${tag}(?=[\\s/>])[^>]*>`, 'g')) ?? [];
}

export function tagWith(html: string, tag: string, attributes: string) {
  return tags(html, tag).find(element => element.includes(attributes));
}

export function attribute(html: string, tag: string, name: string) {
  for (const element of tags(html, tag)) {
    const value = element.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
    if (value !== undefined) {
      return value;
    }
  }
  return undefined;
}

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { SectionHeading } from '@/components/ui/section-heading';

import { render } from '../../support/render';

describe('SectionHeading', () => {
  it('renders both lines inside one heading of the requested level', () => {
    const html = render(
      <SectionHeading level="h1" title="Zajęcia" subtitle="grupowe" />
    );
    assert.match(
      html,
      /<h1[^>]*><span[^>]*>Zajęcia<\/span><span[^>]*>grupowe<\/span><\/h1>/
    );
  });

  it('defaults to h2 in yellow', () => {
    const html = render(<SectionHeading title="Cennik" />);
    assert.match(
      html,
      /<h2[^>]*><span data-fx="line-a" class="[^"]*text-brand-yellow/
    );
  });

  it('colours the first line with the tone', () => {
    const html = render(<SectionHeading title="Wyjazdy" tone="blue" />);
    assert.ok(html.includes('text-brand-blue'));
    assert.ok(!html.includes('text-brand-yellow'));
  });

  it('renders the intro as a paragraph under the heading', () => {
    const html = render(
      <SectionHeading title="A">Krótki opis.</SectionHeading>
    );
    assert.match(html, /<\/h2><p[^>]*>Krótki opis\.<\/p>/);
  });
});

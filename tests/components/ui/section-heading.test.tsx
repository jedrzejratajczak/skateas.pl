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
    assert.match(html, /<h2[^>]*><span class="[^"]*text-brand-yellow/);
  });

  it('colours the first line with the tone', () => {
    const html = render(<SectionHeading title="Wyjazdy" tone="blue" />);
    assert.ok(html.includes('text-brand-blue'));
    assert.ok(!html.includes('text-brand-yellow'));
  });

  it('marks itself for the scroll reveal unless told not to', () => {
    assert.ok(render(<SectionHeading title="A" />).includes('data-reveal=""'));
    assert.ok(
      !render(<SectionHeading title="A" reveal={false} />).includes(
        'data-reveal'
      )
    );
  });

  it('renders the intro as a paragraph under the heading', () => {
    const html = render(
      <SectionHeading title="A">Krótki opis.</SectionHeading>
    );
    assert.match(html, /<\/h2><p[^>]*>Krótki opis\.<\/p>/);
  });
});

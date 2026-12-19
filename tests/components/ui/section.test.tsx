import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { Section } from '@/components/ui/section';

import { render } from '../../support/render';

describe('Section', () => {
  it('renders a section with the shared width, spacing and extra classes', () => {
    const html = render(
      <Section id="oferta" className="flex">
        x
      </Section>
    );
    assert.match(
      html,
      /^<section id="oferta" class="[^"]*max-w-page[^"]*flex"/
    );
  });

  it('can be labelled by its heading', () => {
    const html = render(<Section labelledBy="tytul">x</Section>);
    assert.match(html, /aria-labelledby="tytul"/);
  });
});

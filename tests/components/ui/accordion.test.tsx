import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { AccordionItem } from '@/components/ui/accordion';

import { attribute, render } from '../../support/render';

describe('AccordionItem', () => {
  const html = render(
    <AccordionItem title="Czy to bezpieczne?">
      Tak, zawsze w kasku.
    </AccordionItem>
  );

  it('puts the toggle inside a heading', () => {
    assert.match(html, /^<div[^>]*><h3><button/);
  });

  it('starts collapsed and links the toggle to its panel', () => {
    assert.equal(attribute(html, 'button', 'aria-expanded'), 'false');
    const controls = attribute(html, 'button', 'aria-controls');
    assert.ok(controls);
    assert.match(
      html,
      new RegExp(`id="${controls}" inert="" data-open="false"`)
    );
  });

  it('keeps the answer in the page for search engines', () => {
    assert.ok(html.includes('Tak, zawsze w kasku.'));
  });
});

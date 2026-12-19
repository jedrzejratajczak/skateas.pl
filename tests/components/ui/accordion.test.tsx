import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { Accordion } from '@/components/ui/accordion';

import { attribute, render } from '../../support/render';

describe('Accordion', () => {
  const html = render(
    <Accordion title="Pytanie?" text="Odpowiedź." tone="blue" />
  );

  it('starts collapsed', () => {
    assert.equal(attribute(html, 'button', 'aria-expanded'), 'false');
  });

  it('points the toggle at its panel', () => {
    const panel = attribute(html, 'button', 'aria-controls');
    assert.ok(panel);
    assert.match(html, new RegExp(`<div id="${panel}"[^>]*inert=""`));
  });

  it('keeps the question inside a heading for navigation', () => {
    assert.match(html, /<h3><button/);
  });
});

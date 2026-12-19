import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { Button } from '@/components/ui/button';

import { attribute, render, tags } from '../../support/render';

describe('Button as an action', () => {
  it('is a plain button unless told to submit', () => {
    assert.equal(
      attribute(render(<Button>Ok</Button>), 'button', 'type'),
      'button'
    );
    assert.equal(
      attribute(render(<Button type="submit">Ok</Button>), 'button', 'type'),
      'submit'
    );
  });

  it('is the yellow primary action by default', () => {
    const html = render(<Button className="m-auto">Ok</Button>);
    assert.ok(html.includes('bg-brand-yellow'));
    assert.ok(html.includes('text-ink'));
    assert.ok(html.includes('m-auto'));
  });

  it('draws the secondary and tone variants without the primary fill', () => {
    const secondary = render(<Button variant="secondary">Ok</Button>);
    assert.ok(!secondary.includes('bg-brand-yellow'));
    const mint = render(
      <Button variant="tone" tone="mint">
        Ok
      </Button>
    );
    assert.ok(mint.includes('bg-brand-mint'));
  });

  it('meets the 44px touch target in every size', () => {
    for (const size of ['sm', 'md', 'lg'] as const) {
      const html = render(<Button size={size}>Ok</Button>);
      assert.match(html, /min-h-(11|12|13)/, size);
    }
  });

  it('stays focusable while busy and announces it', () => {
    const html = render(<Button busy>Ok</Button>);
    assert.equal(attribute(html, 'button', 'aria-busy'), 'true');
    assert.equal(attribute(html, 'button', 'aria-disabled'), 'true');
    assert.equal(attribute(html, 'button', 'disabled'), undefined);
  });

  it('hides the decorative arrow icon from screen readers', () => {
    const html = render(<Button arrow>Zapisz</Button>);
    assert.equal(attribute(html, 'svg', 'aria-hidden'), 'true');
  });
});

describe('Button as a link', () => {
  it('uses a client link for pages', () => {
    const html = render(<Button href="/oferta/cennik">Cennik</Button>);
    assert.equal(attribute(html, 'a', 'href'), '/oferta/cennik');
    assert.equal(attribute(html, 'a', 'target'), undefined);
  });

  it('keeps in-page anchors in the same tab', () => {
    const html = render(<Button href="#kontakt">Napisz</Button>);
    assert.equal(attribute(html, 'a', 'target'), undefined);
  });

  it('opens documents and other sites in a new tab', () => {
    for (const href of ['/home/docs/regulamin.pdf', 'https://example.com']) {
      const [link] = tags(render(<Button href={href}>X</Button>), 'a');
      assert.match(link ?? '', /target="_blank"/, href);
      assert.match(link ?? '', /rel="noreferrer noopener"/, href);
    }
  });
});

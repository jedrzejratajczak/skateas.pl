import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { Button } from '@/components/ui/button';

import { attribute, render } from '../../support/render';

describe('Button as an action', () => {
  it('is a plain button unless told to submit', () => {
    assert.equal(
      attribute(render(<Button tone="yellow">Ok</Button>), 'button', 'type'),
      'button'
    );
    assert.equal(
      attribute(
        render(
          <Button tone="yellow" type="submit">
            Ok
          </Button>
        ),
        'button',
        'type'
      ),
      'submit'
    );
  });

  it('applies the tone and extra classes', () => {
    const html = render(
      <Button tone="mint" className="m-auto">
        Ok
      </Button>
    );
    assert.ok(html.includes('bg-brand-mint'));
    assert.ok(html.includes('m-auto'));
    assert.ok(!html.includes('bg-brand-yellow'));
  });

  it('stays focusable when inactive or busy', () => {
    const inactive = render(
      <Button tone="lilac" inactive>
        Ok
      </Button>
    );
    assert.equal(attribute(inactive, 'button', 'aria-disabled'), 'true');
    assert.equal(attribute(inactive, 'button', 'disabled'), undefined);
    assert.equal(attribute(inactive, 'button', 'aria-busy'), undefined);

    const busy = render(
      <Button tone="lilac" busy>
        Ok
      </Button>
    );
    assert.equal(attribute(busy, 'button', 'aria-disabled'), 'true');
    assert.equal(attribute(busy, 'button', 'aria-busy'), 'true');
    assert.equal(attribute(busy, 'button', 'disabled'), undefined);
  });

  it('hides the decorative arrow from screen readers', () => {
    const html = render(
      <Button tone="blue" arrow>
        Zapisz
      </Button>
    );
    assert.ok(html.includes('Zapisz <span aria-hidden="true">&gt;&gt;</span>'));
  });
});

describe('Button as a link', () => {
  it('opens files and other sites in a new tab safely', () => {
    for (const href of [
      '/home/docs/regulamin.pdf',
      'https://maps.app.goo.gl/x'
    ]) {
      const html = render(
        <Button tone="blue" href={href}>
          Otwórz
        </Button>
      );
      assert.equal(attribute(html, 'a', 'target'), '_blank');
      assert.equal(attribute(html, 'a', 'rel'), 'noreferrer noopener');
    }
  });

  it('keeps pages and anchors in the same tab', () => {
    for (const href of ['/oferta/cennik', '#terminy']) {
      const html = render(
        <Button tone="blue" href={href}>
          Dalej
        </Button>
      );
      assert.equal(attribute(html, 'a', 'href'), href);
      assert.equal(attribute(html, 'a', 'target'), undefined);
    }
  });
});

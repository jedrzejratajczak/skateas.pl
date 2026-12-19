import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { Button, ButtonLink } from '@/components/ui/button';

import { attribute, render } from '../../support/render';

describe('Button', () => {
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
    assert.match(html, /bg-brand-mint/);
    assert.match(html, /m-auto/);
    assert.doesNotMatch(html, /bg-brand-yellow/);
  });

  it('can be disabled', () => {
    assert.match(
      render(
        <Button tone="lilac" disabled>
          Ok
        </Button>
      ),
      /disabled=""/
    );
  });
});

describe('ButtonLink', () => {
  it('opens files and other sites in a new tab safely', () => {
    for (const href of [
      '/home/docs/regulamin.pdf',
      'https://maps.app.goo.gl/x'
    ]) {
      const html = render(
        <ButtonLink tone="blue" href={href}>
          Otwórz
        </ButtonLink>
      );
      assert.equal(attribute(html, 'a', 'target'), '_blank');
      assert.equal(attribute(html, 'a', 'rel'), 'noreferrer noopener');
    }
  });

  it('keeps internal pages in the same tab', () => {
    const html = render(
      <ButtonLink tone="blue" href="/oferta/cennik">
        Cennik
      </ButtonLink>
    );
    assert.equal(attribute(html, 'a', 'href'), '/oferta/cennik');
    assert.equal(attribute(html, 'a', 'target'), undefined);
  });
});

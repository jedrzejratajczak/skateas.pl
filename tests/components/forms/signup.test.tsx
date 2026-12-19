import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { SignupButton, SignupProvider } from '@/components/forms/signup';
import { forms } from '@/lib/forms/schemas';

import { render, tags, tagWith } from '../../support/render';

describe('SignupProvider', () => {
  const html = render(
    <SignupProvider>
      <SignupButton kind="individual">Zapisz</SignupButton>
    </SignupProvider>
  );

  it('renders one signup form with a field for every field of the schema', () => {
    for (const field of Object.keys(forms.lesson)) {
      assert.ok(html.includes(`name="${field}"`), field);
    }
  });

  it('lets the parent choose the lesson kind and starts with group lessons', () => {
    const kinds = tags(html, 'input').filter(tag =>
      tag.includes('name="kind"')
    );
    assert.equal(kinds.length, 2);
    assert.match(tagWith(html, 'input', 'value="group"') ?? '', /checked=""/);
  });

  it('validates in script instead of the browser bubbles', () => {
    assert.match(html, /<form[^>]*novalidate=""/i);
  });

  it('does not load the captcha until the dialog opens', () => {
    assert.ok(!html.includes('min-h-[76px]'));
  });

  it('renders the trigger as a plain button', () => {
    assert.ok(tagWith(html, 'button', 'type="button"'));
    assert.match(html, />Zapisz</);
  });
});

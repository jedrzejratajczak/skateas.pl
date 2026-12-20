import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { SignupForm } from '@/components/forms/signup-form';
import {
  kindFromQuery,
  SignupLink,
  signupHref
} from '@/components/forms/signup-link';
import { forms } from '@/lib/forms/schemas';

import { render, tags, tagWith } from '../../support/render';

describe('SignupForm', () => {
  const html = render(<SignupForm />);

  it('renders a field for every field of the schema', () => {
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

  it('names the form for assistive technology', () => {
    assert.match(html, /<form[^>]*aria-label="Formularz zapisu na zajęcia"/);
  });
});

describe('SignupLink', () => {
  it('links to the signup page and preselects individual lessons by query', () => {
    assert.equal(signupHref(), '/zapisy');
    assert.equal(signupHref('group'), '/zapisy');
    assert.equal(signupHref('individual'), '/zapisy?rodzaj=indywidualne');
    const html = render(<SignupLink kind="individual">Zapisz</SignupLink>);
    assert.ok(tagWith(html, 'a', 'href="/zapisy?rodzaj=indywidualne"'));
    assert.match(html, />Zapisz</);
  });

  it('reads the lesson kind back from the query', () => {
    assert.equal(kindFromQuery('indywidualne'), 'individual');
    assert.equal(kindFromQuery(null), 'group');
    assert.equal(kindFromQuery('cokolwiek'), 'group');
  });
});

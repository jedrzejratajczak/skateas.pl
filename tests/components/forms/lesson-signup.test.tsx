import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { LessonSignup } from '@/components/forms/lesson-signup';
import { forms } from '@/lib/forms/schemas';

import { render, tagWith } from '../../support/render';

describe('lesson signup form', () => {
  const html = render(
    <LessonSignup kind="individual" tone="yellow">
      Zapisz się
    </LessonSignup>
  );

  it('renders a field for every field of its schema', () => {
    for (const field of Object.keys(forms.lesson)) {
      assert.ok(html.includes(`name="${field}"`), field);
    }
  });

  it('validates in script instead of the browser bubbles', () => {
    assert.match(html, /<form[^>]*novalidate=""/i);
  });

  it('sends the lesson kind it was opened for', () => {
    assert.ok(
      tagWith(html, 'input', 'name="kind"')?.includes('value="individual"')
    );
  });
});

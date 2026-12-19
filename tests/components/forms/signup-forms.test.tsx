import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  CampSignupButton,
  CampSignupProvider
} from '@/components/forms/camp-signup';
import { LessonSignup } from '@/components/forms/lesson-signup';
import { forms } from '@/lib/forms/schemas';

import { render, tagWith } from '../../support/render';

const signups = [
  {
    name: 'lesson',
    schema: forms.lesson,
    html: render(
      <LessonSignup kind="individual" tone="yellow">
        Zapisz się
      </LessonSignup>
    )
  },
  {
    name: 'camp',
    schema: forms.camp,
    html: render(
      <CampSignupProvider>
        <CampSignupButton>Zapisz się</CampSignupButton>
      </CampSignupProvider>
    )
  }
] as const;

for (const { name, schema, html } of signups) {
  describe(`${name} signup form`, () => {
    it('renders a field for every field of its schema', () => {
      for (const field of Object.keys(schema)) {
        assert.ok(html.includes(`name="${field}"`), field);
      }
    });

    it('validates in script instead of the browser bubbles', () => {
      assert.match(html, /<form[^>]*novalidate=""/i);
    });
  });
}

describe('lesson signup form', () => {
  it('sends the lesson kind it was opened for', () => {
    const html = signups[0].html;
    assert.ok(
      tagWith(html, 'input', 'name="kind"')?.includes('value="individual"')
    );
  });
});

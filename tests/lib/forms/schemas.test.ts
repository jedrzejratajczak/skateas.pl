import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { validate } from '@/lib/forms/rules';
import { forms, isFormName } from '@/lib/forms/schemas';

import {
  campValues,
  contactValues,
  lessonValues
} from '../../support/fixtures';

describe('form schemas', () => {
  it('accept complete submissions', () => {
    assert.deepEqual(validate(forms.contact, contactValues), {});
    assert.deepEqual(validate(forms.lesson, lessonValues), {});
    assert.deepEqual(validate(forms.camp, campValues), {});
  });

  it('require consent on every form', () => {
    for (const [schema, values] of [
      [forms.contact, contactValues],
      [forms.lesson, lessonValues],
      [forms.camp, campValues]
    ] as const) {
      assert.ok(validate(schema, { ...values, consent: '' }).consent);
    }
  });

  it('report every missing required field of the contact form', () => {
    assert.deepEqual(Object.keys(validate(forms.contact, {})).sort(), [
      'consent',
      'email',
      'message',
      'name'
    ]);
  });

  it('report every missing required field of the signup forms', () => {
    assert.deepEqual(Object.keys(validate(forms.lesson, {})).sort(), [
      'age',
      'childName',
      'consent',
      'email',
      'kind',
      'name',
      'phone',
      'skills'
    ]);
    assert.deepEqual(Object.keys(validate(forms.camp, {})).sort(), [
      'age',
      'childName',
      'consent',
      'email',
      'month',
      'name',
      'phone',
      'skills',
      'week'
    ]);
  });

  it('leave the extra message optional for signups', () => {
    assert.equal(
      validate(forms.lesson, { ...lessonValues, message: '' }).message,
      undefined
    );
  });

  it('reject answers that are not one of the offered options', () => {
    assert.ok(
      validate(forms.lesson, { ...lessonValues, skills: 'Mistrz świata' })
        .skills
    );
    assert.ok(validate(forms.camp, { ...campValues, month: 'Grudzień' }).month);
    assert.ok(validate(forms.lesson, { ...lessonValues, kind: 'vip' }).kind);
  });

  it('reject a phone number that is not nine digits', () => {
    assert.ok(
      validate(forms.lesson, { ...lessonValues, phone: '600 700 80' }).phone
    );
  });
});

describe('isFormName', () => {
  it('recognises only defined forms', () => {
    assert.equal(isFormName('contact'), true);
    assert.equal(isFormName('camp'), true);
    assert.equal(isFormName('toString'), false);
    assert.equal(isFormName('__proto__'), false);
    assert.equal(isFormName(undefined), false);
  });
});

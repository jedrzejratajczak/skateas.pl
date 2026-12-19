import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  ConsentField,
  RadioGroupField,
  TextField
} from '@/components/forms/fields';
import { site } from '@/content/site';

import { attribute, render, tagWith } from '../../support/render';

describe('TextField', () => {
  it('labels the input it renders', () => {
    const html = render(
      <TextField name="email" label="E-mail" type="email" required />
    );
    const id = attribute(html, 'input', 'id');
    assert.ok(id);
    assert.equal(attribute(html, 'label', 'for'), id);
    assert.equal(attribute(html, 'input', 'type'), 'email');
    assert.equal(attribute(html, 'input', 'name'), 'email');
    assert.match(html, /E-mail<span aria-hidden="true"[^>]*> \*<\/span>/);
    assert.equal(attribute(html, 'input', 'aria-required'), 'true');
  });

  it('describes an error and marks the input invalid', () => {
    const html = render(
      <TextField name="name" label="Imię" error="Wymagane" />
    );
    const id = attribute(html, 'input', 'id');
    assert.equal(attribute(html, 'input', 'aria-invalid'), 'true');
    assert.equal(attribute(html, 'input', 'aria-describedby'), `${id}-error`);
    assert.match(
      html,
      new RegExp(`<span id="${id}-error"[^>]*>Wymagane</span>`)
    );
  });

  it('stays valid without an error', () => {
    const html = render(<TextField name="name" label="Imię" />);
    assert.equal(attribute(html, 'input', 'aria-invalid'), 'false');
    assert.equal(attribute(html, 'input', 'aria-describedby'), undefined);
  });
});

describe('RadioGroupField', () => {
  it('groups the options in a fieldset named by its legend', () => {
    const html = render(
      <RadioGroupField
        name="month"
        label="Miesiąc"
        options={['Lipiec', 'Sierpień']}
      />
    );
    assert.match(html, /^<fieldset[^>]*><legend[^>]*>Miesiąc/);
    assert.equal(
      [...html.matchAll(/<input type="radio"[^>]*name="month"/g)].length,
      2
    );
  });

  it('describes an error on the whole group', () => {
    const html = render(
      <RadioGroupField
        name="month"
        label="Miesiąc"
        options={['Lipiec']}
        error="Wybierz miesiąc"
      />
    );
    const group = tagWith(html, 'fieldset', 'aria-describedby') ?? '';
    const describedBy = group.match(/aria-describedby="([^"]+)"/)?.[1];
    assert.ok(describedBy);
    assert.match(html, new RegExp(`id="${describedBy}"[^>]*>Wybierz miesiąc`));
  });
});

describe('RadioGroupField with labelled options', () => {
  it('submits the value and shows the label', () => {
    const html = render(
      <RadioGroupField
        name="kind"
        label="Rodzaj zajęć"
        options={[{ value: 'group', label: 'Zajęcia grupowe' }]}
        value="group"
        onChange={() => undefined}
      />
    );
    assert.equal(attribute(html, 'input', 'value'), 'group');
    assert.match(tagWith(html, 'input', 'value="group"') ?? '', /checked=""/);
    assert.match(html, /Zajęcia grupowe/);
  });
});

describe('ConsentField', () => {
  it('submits as "consent" and links the privacy policy in a new tab', () => {
    const html = render(<ConsentField />);
    assert.equal(attribute(html, 'input', 'name'), 'consent');
    assert.equal(attribute(html, 'a', 'href'), site.documents.privacyPolicy);
    assert.equal(attribute(html, 'a', 'target'), '_blank');
    assert.equal(attribute(html, 'a', 'rel'), 'noreferrer noopener');
  });

  it('describes an error and marks the checkbox invalid', () => {
    const html = render(<ConsentField error="Zgoda jest wymagana" />);
    const id = attribute(html, 'input', 'id');
    assert.equal(attribute(html, 'input', 'aria-invalid'), 'true');
    assert.equal(attribute(html, 'input', 'aria-describedby'), `${id}-error`);
    assert.match(html, new RegExp(`id="${id}-error"[^>]*>Zgoda jest wymagana`));
  });
});

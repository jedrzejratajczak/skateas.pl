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
    assert.match(html, /E-mail \*/);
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
  it('groups the options under one accessible label', () => {
    const html = render(
      <RadioGroupField
        name="month"
        label="Miesiąc"
        options={['Lipiec', 'Sierpień']}
      />
    );
    const group = tagWith(html, 'div', 'role="radiogroup"') ?? '';
    const labelledBy = group.match(/aria-labelledby="([^"]+)"/)?.[1];
    assert.ok(labelledBy);
    assert.match(html, new RegExp(`<p id="${labelledBy}"[^>]*>Miesiąc`));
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
    const group = tagWith(html, 'div', 'role="radiogroup"') ?? '';
    const describedBy = group.match(/aria-describedby="([^"]+)"/)?.[1];
    assert.ok(describedBy);
    assert.match(html, new RegExp(`id="${describedBy}"[^>]*>Wybierz miesiąc`));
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

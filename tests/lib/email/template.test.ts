import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { describeLessons, escapeHtml, renderEmail } from '@/lib/email/template';

import {
  campValues,
  contactValues,
  lessonValues
} from '../../support/fixtures';

describe('escapeHtml', () => {
  it('escapes every HTML-significant character', () => {
    assert.equal(
      escapeHtml(`<a href="x" onclick='y'>&</a>`),
      '&lt;a href=&quot;x&quot; onclick=&#39;y&#39;&gt;&amp;&lt;/a&gt;'
    );
  });
});

describe('describeLessons', () => {
  it('names the chosen group', () => {
    assert.equal(
      describeLessons('lesson', lessonValues),
      'Zajęcia grupowe Grupa od podstaw, Wtorek 16:30'
    );
  });

  it('falls back to a generic group label', () => {
    assert.equal(
      describeLessons('lesson', { ...lessonValues, group: '' }),
      'Zajęcia grupowe'
    );
  });

  it('labels individual lessons', () => {
    assert.equal(
      describeLessons('lesson', { ...lessonValues, kind: 'individual' }),
      'Zajęcia indywidualne'
    );
  });

  it('combines the camp month and week', () => {
    assert.equal(
      describeLessons('camp', campValues),
      'Skate Trip Camp 2026 (Lipiec - 06-10.07)'
    );
  });
});

describe('renderEmail', () => {
  it('renders the contact form with its title', () => {
    const html = renderEmail('contact', contactValues);
    assert.match(html, /<p>Formularz kontaktowy<\/p>/);
    assert.match(html, /<p>Email: jan@example\.com<\/p>/);
    assert.match(html, /<p>Wiadomość: Dzień dobry<\/p>/);
  });

  it('renders every signup field in a fixed order', () => {
    const html = renderEmail('camp', campValues);
    const labels = [...html.matchAll(/<p>([^:<]+):/g)].map(match => match[1]);
    assert.deepEqual(labels, [
      'Opiekun',
      'Email',
      'Telefon',
      'Dziecko',
      'Wiek dziecka',
      'Umiejętności dziecka',
      'Wybrane zajęcia',
      'Wiadomość dodatkowa'
    ]);
  });

  it('neutralises HTML injected through form fields', () => {
    const html = renderEmail('contact', {
      ...contactValues,
      message: '<a href="https://phish.example">Kliknij</a>'
    });
    assert.doesNotMatch(html, /<a /);
    assert.match(html, /&lt;a href=&quot;https:\/\/phish\.example&quot;&gt;/);
  });
});

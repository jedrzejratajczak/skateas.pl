import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  describeLessons,
  escapeHtml,
  renderEmail,
  subjectFor
} from '@/lib/email/template';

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
  it('labels group lessons', () => {
    assert.equal(describeLessons('lesson', lessonValues), 'Zajęcia grupowe');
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

describe('subjectFor', () => {
  it('names the form and the sender so threads do not merge', () => {
    assert.equal(
      subjectFor('contact', contactValues),
      'Formularz skateas.pl: Wiadomość ze strony (Jan Kowalski)'
    );
    assert.equal(
      subjectFor('camp', campValues),
      'Formularz skateas.pl: Zapis na Skate Trip Camp (Anna Nowak)'
    );
  });

  it('strips line breaks from the sender name', () => {
    assert.ok(
      !subjectFor('contact', {
        ...contactValues,
        name: 'Jan\r\nBcc: x@y.pl'
      }).includes('\n')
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

  it('keeps line breaks of a multiline message', () => {
    const html = renderEmail('contact', {
      ...contactValues,
      message: 'Pierwsza linia\nDruga linia'
    });
    assert.ok(html.includes('Pierwsza linia<br>Druga linia'));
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

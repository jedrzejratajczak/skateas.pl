import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  accepted,
  age,
  email,
  MAX_LENGTH,
  matches,
  oneOf,
  phone,
  readValues,
  required,
  validate
} from '@/lib/forms/rules';

describe('required', () => {
  const rule = required('missing');

  it('rejects empty and whitespace-only values', () => {
    assert.equal(rule(''), 'missing');
    assert.equal(rule('   '), 'missing');
  });

  it('accepts any non-blank value', () => {
    assert.equal(rule('x'), undefined);
  });
});

describe('matches', () => {
  const rule = matches(/^\d+$/, 'digits only');

  it('leaves empty values to the required rule', () => {
    assert.equal(rule(''), undefined);
  });

  it('checks non-empty values against the pattern', () => {
    assert.equal(rule('123'), undefined);
    assert.equal(rule('12a'), 'digits only');
  });
});

describe('email', () => {
  const rule = email('bad email');

  for (const valid of ['jan@example.com', 'a.b+c@sub.domain.pl']) {
    it(`accepts ${valid}`, () => assert.equal(rule(valid), undefined));
  }

  for (const invalid of [
    'jan',
    'jan@',
    '@example.com',
    'jan@example',
    'a b@c.pl',
    'a<b@c.pl',
    'a,b@c.pl',
    '"a"@c.pl',
    'a\u0001b@c.pl',
    `${'a'.repeat(250)}@c.pl`
  ]) {
    it(`rejects ${JSON.stringify(invalid).slice(0, 40)}`, () =>
      assert.equal(rule(invalid), 'bad email'));
  }
});

describe('phone', () => {
  const rule = phone('bad phone');

  it('accepts nine digits written in common ways', () => {
    for (const value of [
      '732427072',
      '732 427 072',
      '732-427-072',
      '+48732427072',
      '+48 732 427 072'
    ]) {
      assert.equal(rule(value), undefined, value);
    }
  });

  it('rejects other lengths and letters', () => {
    for (const value of [
      '73242707',
      '7324270721',
      '73242707a',
      '+49732427072'
    ]) {
      assert.equal(rule(value), 'bad phone', value);
    }
  });
});

describe('age', () => {
  const rule = age('bad age');

  it('accepts a number of years with an optional word', () => {
    for (const value of ['9', '12', '9 lat', '12 lata', '1 rok']) {
      assert.equal(rule(value), undefined, value);
    }
  });

  it('rejects anything that is not an age', () => {
    for (const value of ['dziewięć', '123', '9-12', 'lat 9']) {
      assert.equal(rule(value), 'bad age', value);
    }
  });
});

describe('oneOf', () => {
  const rule = oneOf(['a', 'b'], 'unknown');

  it('accepts listed values and empty values', () => {
    assert.equal(rule('a'), undefined);
    assert.equal(rule(''), undefined);
  });

  it('rejects values outside the list', () => {
    assert.equal(rule('c'), 'unknown');
  });
});

describe('accepted', () => {
  it('accepts only a checked checkbox value', () => {
    const rule = accepted('consent');
    assert.equal(rule('on'), undefined);
    assert.equal(rule(''), 'consent');
    assert.equal(rule('true'), 'consent');
  });
});

describe('validate', () => {
  const schema = {
    name: [required('name required')],
    email: [required('email required'), email('email invalid')]
  };

  it('returns no errors for valid values', () => {
    assert.deepEqual(
      validate(schema, { name: 'Jan', email: 'jan@example.com' }),
      {}
    );
  });

  it('reports the first failing rule of each field', () => {
    assert.deepEqual(validate(schema, { name: '', email: '' }), {
      name: 'name required',
      email: 'email required'
    });
    assert.deepEqual(validate(schema, { name: 'Jan', email: 'jan' }), {
      email: 'email invalid'
    });
  });

  it('treats missing fields as empty', () => {
    assert.deepEqual(validate(schema, {}), {
      name: 'name required',
      email: 'email required'
    });
  });

  it('rejects values longer than the global limit', () => {
    const errors = validate(schema, {
      name: 'x'.repeat(MAX_LENGTH + 1),
      email: 'jan@example.com'
    });
    assert.ok(errors.name);
  });
});

describe('readValues', () => {
  it('keeps only the listed string fields', () => {
    assert.deepEqual(
      readValues({ name: 'Jan', age: 9, extra: 'x' }, ['name', 'age', 'email']),
      { name: 'Jan', age: '', email: '' }
    );
  });

  it('trims surrounding whitespace', () => {
    assert.deepEqual(readValues({ email: '  jan@example.com\n' }, ['email']), {
      email: 'jan@example.com'
    });
  });

  it('handles non-object input', () => {
    assert.deepEqual(readValues(null, ['name']), { name: '' });
    assert.deepEqual(readValues('text', ['name']), { name: '' });
  });
});

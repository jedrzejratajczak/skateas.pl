import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { cn } from '@/lib/cn';

describe('cn', () => {
  it('joins truthy class names with single spaces', () => {
    assert.equal(cn('a', 'b c'), 'a b c');
  });

  it('skips false, null, undefined and empty values', () => {
    assert.equal(cn('a', false, null, undefined, '', 'b'), 'a b');
  });

  it('returns an empty string when nothing is truthy', () => {
    assert.equal(cn(false, undefined), '');
  });
});

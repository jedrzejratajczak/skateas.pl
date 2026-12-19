import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { seasonOf } from '@/lib/season';

describe('seasonOf', () => {
  it('announces a fresh season from January to April', () => {
    assert.deepEqual(seasonOf(new Date(2027, 0, 1)), {
      year: 2027,
      justStarted: true
    });
    assert.deepEqual(seasonOf(new Date(2027, 3, 30)), {
      year: 2027,
      justStarted: true
    });
  });

  it('describes the season as ongoing from May', () => {
    assert.deepEqual(seasonOf(new Date(2027, 4, 1)), {
      year: 2027,
      justStarted: false
    });
    assert.deepEqual(seasonOf(new Date(2026, 11, 31)), {
      year: 2026,
      justStarted: false
    });
  });
});

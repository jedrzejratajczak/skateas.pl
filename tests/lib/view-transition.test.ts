import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { offerCards } from '@/content/offers';
import { photoTransitionName } from '@/lib/view-transition';

describe('photoTransitionName', () => {
  it('names a photo after its file', () => {
    assert.equal(
      photoTransitionName('/home/offers/offer1.webp'),
      'photo-offer1'
    );
  });

  it('gives the same photo the same name wherever it is used', () => {
    assert.equal(
      photoTransitionName('/home/offers/offer3.webp'),
      photoTransitionName('/home/offers/offer3.webp')
    );
  });

  it('always returns a valid CSS identifier', () => {
    for (const src of ['/a/zdjęcie 1.webp', '/a/b.c.webp', 'plain']) {
      assert.match(photoTransitionName(src), /^[a-z][a-z0-9-]*$/i, src);
    }
  });

  it('keeps the offer photos apart', () => {
    const names = offerCards.map(offer => photoTransitionName(offer.image));
    assert.equal(new Set(names).size, offerCards.length);
  });
});

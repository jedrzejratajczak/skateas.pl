import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { Locations } from '@/components/sections/locations';
import { locations } from '@/content/locations';

import { render } from '../../support/render';

describe('Locations', () => {
  it('lists every location with a map link opening in a new tab', () => {
    const html = render(<Locations />);
    assert.equal([...html.matchAll(/<li /g)].length, locations.length);
    for (const location of locations) {
      assert.ok(
        html.includes(
          `href="${location.mapUrl.replaceAll('&', '&amp;')}" target="_blank"`
        ),
        location.mapUrl
      );
    }
  });
});

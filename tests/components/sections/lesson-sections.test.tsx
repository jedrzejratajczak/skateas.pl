import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  BenefitList,
  ItemCards,
  LocationsSection
} from '@/components/sections/lesson-sections';
import { locations } from '@/content/locations';

import { render } from '../../support/render';

describe('LocationsSection', () => {
  const html = render(<LocationsSection />);

  it('links every location to its map in a new tab', () => {
    for (const location of locations) {
      assert.ok(
        html.includes(
          `href="${location.mapUrl.replaceAll('&', '&amp;')}" target="_blank" rel="noreferrer noopener"`
        ),
        location.mapUrl
      );
      assert.ok(html.includes(location.name));
    }
  });
});

describe('ItemCards', () => {
  it('renders one card per item with its title as a heading', () => {
    const html = render(
      <ItemCards
        title="Grupa"
        tone="yellow"
        items={[
          { title: 'Podstawowa', text: 'a' },
          { title: 'Zaawansowana', text: 'b' }
        ]}
      />
    );
    assert.equal([...html.matchAll(/<h3/g)].length, 2);
  });
});

describe('BenefitList', () => {
  it('lists every benefit', () => {
    const html = render(
      <BenefitList
        title="Co zyskuje"
        items={[{ title: 'Pewność siebie', text: 'x' }]}
      />
    );
    assert.match(html, /Pewność siebie/);
  });
});

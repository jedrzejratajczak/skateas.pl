import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { site } from '@/content/site';
import {
  breadcrumbs,
  faqPage,
  service,
  siteGraph
} from '@/lib/structured-data';

describe('siteGraph', () => {
  const graph = siteGraph();
  const text = JSON.stringify(graph);

  it('describes the website and the school', () => {
    const types = graph['@graph'].map(node => node['@type']);
    assert.deepEqual(types, ['WebSite', 'SportsActivityLocation']);
  });

  it('never publishes the phone number', () => {
    assert.ok(!text.includes('telephone'));
    assert.ok(!text.includes(site.phone.href.replace(/\D/g, '')));
  });

  it('claims no star rating, which Google ignores for own reviews', () => {
    assert.ok(!text.includes('aggregateRating'));
  });
});

describe('breadcrumbs', () => {
  it('leads from the home page to the current page', () => {
    const list = breadcrumbs('/oferta/cennik', 'Cennik');
    assert.deepEqual(
      list.itemListElement.map(item => [item.position, item.name, item.item]),
      [
        [1, 'Strona główna', site.url],
        [2, 'Cennik', `${site.url}/oferta/cennik`]
      ]
    );
  });
});

describe('faqPage', () => {
  it('turns every question into a question with an accepted answer', () => {
    const page = faqPage([{ title: 'Czy?', answer: 'Tak.' }]);
    assert.deepEqual(page.mainEntity, [
      {
        '@type': 'Question',
        name: 'Czy?',
        acceptedAnswer: { '@type': 'Answer', text: 'Tak.' }
      }
    ]);
  });
});

describe('service', () => {
  it('lists every price in złoty with its unit', () => {
    const data = service({
      name: 'Zajęcia',
      description: 'Opis',
      path: '/oferta/indywidualne',
      prices: [
        { price: '120', unitText: 'za lekcję' },
        { price: '100', unitText: 'od osoby' }
      ]
    });
    assert.deepEqual(
      data.offers?.map(offer => [
        offer.price,
        offer.priceCurrency,
        offer.priceSpecification.unitText
      ]),
      [
        ['120', 'PLN', 'za lekcję'],
        ['100', 'PLN', 'od osoby']
      ]
    );
  });

  it('leaves the offers out when there is no fixed price', () => {
    const data = service({
      name: 'Warsztaty',
      description: 'Opis',
      path: '/oferta/warsztaty'
    });
    assert.equal('offers' in data, false);
  });

  it('serves Wrocław and Rawicz', () => {
    const data = service({ name: 'A', description: 'B', path: '/x' });
    assert.deepEqual(
      data.areaServed.map(area => area.name),
      ['Wrocław', 'Rawicz']
    );
  });
});

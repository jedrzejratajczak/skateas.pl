import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { Title } from '@/components/ui/title';

import { render } from '../../support/render';

describe('Title', () => {
  it('renders a second-level heading by default', () => {
    const html = render(<Title title="Galeria" />);
    assert.match(html, /<h2><span[^>]*>Galeria<\/span><\/h2>/);
  });

  it('renders the page heading when asked', () => {
    assert.match(render(<Title level="h1" title="Kontakt" />), /<h1>/);
  });

  it('puts the subtitle inside the same heading', () => {
    const html = render(<Title title="Zajęcia" subtitle="grupowe" />);
    assert.match(
      html,
      /<h2><span[^>]*>Zajęcia<\/span><span[^>]*>grupowe<\/span><\/h2>/
    );
  });

  it('exposes an anchor that clears the fixed navigation', () => {
    const html = render(<Title id="opinie" title="Opinie" />);
    assert.match(html, /id="opinie"/);
    assert.match(html, /scroll-mt-\[100px\]/);
  });

  it('hides decorative marks from assistive technology', () => {
    const html = render(<Title title="FAQ" decoration="questions" />);
    assert.equal([...html.matchAll(/aria-hidden="true"/g)].length, 6);
  });
});

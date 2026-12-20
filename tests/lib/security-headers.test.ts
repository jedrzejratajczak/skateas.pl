import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { describe, it } from 'node:test';

import {
  contentSecurityPolicy,
  headersFile,
  inlineScriptHashes,
  pathsForPage
} from '@/lib/security-headers';

const sha = (text: string) =>
  `'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`;

const directive = (policy: string, name: string) =>
  policy.split('; ').find(part => part.startsWith(`${name} `)) ?? '';

describe('inlineScriptHashes', () => {
  it('hashes every executable inline script once', () => {
    const html =
      '<script>a()</script><script id="x">b()</script><script type="module">c()</script><script>a()</script>';
    assert.deepEqual(
      inlineScriptHashes(html),
      [sha('a()'), sha('b()'), sha('c()')].sort()
    );
  });

  it('skips external scripts and data blocks', () => {
    const html =
      '<script src="/app.js"></script><script type="application/ld+json">{"a":1}</script>';
    assert.deepEqual(inlineScriptHashes(html), []);
  });

  it('hashes multi-byte text as UTF-8', () => {
    assert.deepEqual(inlineScriptHashes('<script>"żółw"</script>'), [
      sha('"żółw"')
    ]);
  });
});

describe('contentSecurityPolicy', () => {
  const policy = contentSecurityPolicy([sha('a()')]);

  it('allows inline scripts only by hash', () => {
    const scripts = directive(policy, 'script-src');
    assert.ok(scripts.includes(sha('a()')));
    assert.ok(!scripts.includes('unsafe-inline'));
    assert.ok(!policy.includes('unsafe-eval'));
  });

  it('lets hCaptcha load and frame itself', () => {
    for (const name of ['script-src', 'frame-src', 'connect-src']) {
      assert.ok(
        directive(policy, name).includes('https://*.hcaptcha.com'),
        name
      );
    }
  });

  it('blocks plugins, base hijacking, foreign forms and framing by others', () => {
    for (const part of [
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'"
    ]) {
      assert.ok(policy.includes(part), part);
    }
  });
});

describe('pathsForPage', () => {
  it('maps exported files to the addresses they are served at', () => {
    assert.deepEqual(pathsForPage('index.html'), ['/', '/index.html']);
    assert.deepEqual(pathsForPage('oferta/cennik.html'), [
      '/oferta/cennik',
      '/oferta/cennik/',
      '/oferta/cennik.html'
    ]);
  });
});

describe('headersFile', () => {
  it('writes one policy per address with that page hashes', () => {
    const file = headersFile([
      { file: 'index.html', html: '<script>home()</script>' },
      { file: 'zapisy.html', html: '<script>signup()</script>' }
    ]);
    const rules = file.split('\n\n');
    assert.equal(rules.length, 5);
    const signup = rules.find(rule => rule.startsWith('/zapisy\n')) ?? '';
    assert.ok(signup.includes(sha('signup()')));
    assert.ok(!signup.includes(sha('home()')));
  });
});

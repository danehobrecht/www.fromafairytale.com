import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { graph } from '../src/lib/structured-data.js';

const site = JSON.parse(readFileSync(new URL('../src/data/site.json', import.meta.url)));
const images = { photo: 'https://example.com/photo.webp', logo: 'https://example.com/logo.png' };
const [website, business] = graph(site, images)['@graph'];
const INTERNATIONAL = /^\+1\d{10}$/u;

test('every package is offered at its listed price', () => {
  const offers = business.hasOfferCatalog.itemListElement;
  assert.deepEqual(
    offers.map((o) => [o.itemOffered.name, o.price]),
    site.packages.map((p) => [p.name, String(p.price)]),
  );
});

test('the business links to every social profile', () => {
  assert.deepEqual(
    business.sameAs,
    site.social.map((s) => s.url),
  );
});

test('the business gives its phone number in international form', () => {
  assert.match(business.telephone, INTERNATIONAL);
});

test('the website and the business point at each other by @id', () => {
  assert.equal(website.publisher['@id'], business['@id']);
});

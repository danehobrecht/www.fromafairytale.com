// The JSON-LD graph for search engines, built from the facts file so the page
// and the structured data never disagree.

import { tel } from './phone.js';

function offer(pkg) {
  return {
    '@type': 'Offer',
    price: String(pkg.price),
    priceCurrency: 'USD',
    itemOffered: { '@type': 'Service', name: pkg.name, description: pkg.summary },
  };
}

// graph returns the page's @graph. images holds absolute URLs for the
// business's photo and logo.
export function graph(site, images) {
  const business = `${site.url}/#business`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { '@id': business },
      },
      {
        '@type': 'EntertainmentBusiness',
        '@id': business,
        name: site.name,
        url: site.url,
        description: site.description,
        slogan: site.slogan,
        image: images.photo,
        logo: images.logo,
        telephone: tel(site.phone),
        email: site.email,
        priceRange: '$$',
        areaServed: { '@type': 'AdministrativeArea', name: site.area },
        address: {
          '@type': 'PostalAddress',
          addressLocality: site.address.locality,
          addressRegion: site.address.region,
          addressCountry: site.address.country,
        },
        founder: { '@type': 'Person', name: site.founder.name, familyName: site.founder.familyName },
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Party packages', itemListElement: site.packages.map(offer) },
        sameAs: site.social.map((link) => link.url),
      },
    ],
  };
}

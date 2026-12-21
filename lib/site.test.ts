import { describe, expect, it } from 'vitest';
import { localBusinessJsonLd } from './site';

describe('localBusinessJsonLd', () => {
  const data = JSON.parse(localBusinessJsonLd());

  it('states only facts shown on the page', () => {
    expect(data).toEqual({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'LMV Liverpool Mobile Valeting',
      url: 'https://lmvliverpool.onrender.com/',
      telephone: '+447956494838',
      areaServed: 'Liverpool and surrounding areas',
      sameAs: ['https://www.instagram.com/liverpoolmobilevaleting'],
    });
  });

  it('cannot close the script tag it is written into', () => {
    expect(localBusinessJsonLd()).not.toContain('<');
  });
});

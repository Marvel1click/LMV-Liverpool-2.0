/** Facts about the site and business used for metadata, structured data and links. */

export const SITE_URL = 'https://lmvliverpool.onrender.com';
export const SITE_NAME = 'LMV Liverpool Mobile Valeting';
export const INSTAGRAM_URL = 'https://www.instagram.com/liverpoolmobilevaleting';

export function localBusinessJsonLd(): string {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    telephone: '+447956494838',
    areaServed: 'Liverpool and surrounding areas',
    sameAs: [INSTAGRAM_URL],
  };

  // Escaped so the value can never end the surrounding <script> element.
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

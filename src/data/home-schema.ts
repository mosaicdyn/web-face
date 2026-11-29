import { site, socialLinks } from './site';

export const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${site.url}/#org`,
      name: site.name,
      legalName: site.legalName,
      url: `${site.url}/`,
      logo: `${site.url}/assets/img/logo.webp`,
      email: site.supportEmail,
      sameAs: socialLinks.map((link) => link.url),
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      publisher: {
        '@id': `${site.url}/#org`,
      },
    },
    {
      '@type': 'MobileApplication',
      name: 'RushB - CS2 Guide',
      operatingSystem: 'iOS, Android',
      applicationCategory: 'GameApplication',
      description:
        'CS2 companion app with grenade lineups, tactics, solo and duo setups, binds, console commands and an AI coach.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      installUrl: [site.storeUrls.ios, site.storeUrls.android],
      publisher: {
        '@id': `${site.url}/#org`,
      },
    },
  ],
};

export const site = {
  url: 'https://therushb.com',
  name: 'RushB',
  legalName: 'Mosaic Dynamics LTD',
  supportEmail: 'support@therushb.com',
  formEndpoint: 'https://formspree.io/f/mjkvkvlk',
  storeUrls: {
    ios: 'https://apps.apple.com/app/id6738445061',
    android: 'https://play.google.com/store/apps/details?id=guide.pro.rush.b',
  },
  description:
    'Our platform combines data, visuals, and experience from the competitive scene to help you truly understand CS2. Train smarter, master every map, and bring pro-level thinking into your daily matches.',
} as const;

// Keep the listing URLs in structured data independent of website campaigns.
const playReferrer =
  'utm_source=therushb.com&utm_medium=referral&utm_campaign=WebSite';
export const downloadUrls = {
  ios: 'https://apps.apple.com/app/apple-store/id6738445061?pt=127454210&ct=WebSite&mt=8',
  android: `${site.storeUrls.android}&referrer=${encodeURIComponent(playReferrer)}`,
} as const;

export const socialLinks = [
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@rushb.guide',
    svg: '<path transform="translate(11.25 11.25) scale(.5625)" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>',
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@rushb_guide',
    svg: '<path d="M25.98 13.96a2.1 2.1 0 00-1.47-1.48C23.21 12.13 18 12.13 18 12.13s-5.21 0-6.51.35a2.1 2.1 0 00-1.47 1.48c-.35 1.31-.35 4.04-.35 4.04s0 2.73.35 4.04c.19.72.76 1.29 1.47 1.48 1.3.35 6.51.35 6.51.35s5.21 0 6.51-.35a2.1 2.1 0 001.47-1.48c.35-1.31.35-4.04.35-4.04s0-2.73-.35-4.04zM16.3 20.48v-4.96l4.35 2.48-4.35 2.48z"/>',
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/rushb.guide/',
    svg: '<path d="M21.75 10.5h-7.5a3.75 3.75 0 00-3.75 3.75v7.5a3.75 3.75 0 003.75 3.75h7.5a3.75 3.75 0 003.75-3.75v-7.5a3.75 3.75 0 00-3.75-3.75zM18 21.75a3.75 3.75 0 110-7.5 3.75 3.75 0 010 7.5zm4.01-7.04a.75.75 0 110-1.5.75.75 0 010 1.5z"/><circle cx="18" cy="18" r="2.25"/>',
  },
] as const;

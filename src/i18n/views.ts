import type { Locale } from './routes';

const en = {
  home: {
    title: 'RushB - CS2 Guide - Nades Lineups, Tactics, Setups & AI Coach',
    description:
      'RushB is a CS2 companion app: grenade lineups for every map, tactics, solo and duo setups, binds and console commands, plus an AI coach. Free on iPhone and Android.',
    ogTitle: 'RushB – Your CS2 companion for every round',
    ogDescription:
      'Grenade lineups, tactics, solo and duo setups, binds and an AI coach for CS2 — in one app.',
    appDescription:
      'CS2 companion app with grenade lineups, tactics, solo and duo setups, binds, console commands and an AI coach.',
  },
  contact: {
    title: 'Contact Us',
    heading: 'Contact us',
    lead: 'Questions, feedback or a partnership idea? Send us a message.',
  },
  download: {
    title: 'Download RushB for iPhone and Android',
    description:
      'Get RushB, the CS2 companion app with grenade lineups, tactics, setups, binds and an AI coach. Download on the App Store or Google Play.',
    ogTitle: 'Download RushB — your CS2 companion',
    ogDescription:
      'Grenade lineups, tactics, setups, binds and an AI coach for CS2.',
    heading: 'Get',
    lead: 'Grenade lineups, tactics, solo and duo setups, binds and an AI coach — your CS2 companion for every round.',
    hint: 'Scan with your phone camera',
    back: '← Back to therushb.com',
  },
};
const pl: typeof en = {
  home: {
    title: 'RushB — poradnik CS2: rzuty granatów, taktyki i trener AI',
    description:
      'Rozwijaj swoje umiejętności w CS2 z RushB: rzuty granatów na każdą mapę, taktyki, ustawienia solo i w duecie, bindy oraz trener AI. Pobierz bezpłatnie na iPhone’a lub Androida.',
    ogTitle: 'RushB — wsparcie w każdej rundzie CS2',
    ogDescription:
      'Rzuty granatów, taktyki, ustawienia solo i w duecie, bindy oraz trener AI do CS2 — w jednej aplikacji.',
    appDescription:
      'Aplikacja do CS2: rzuty granatów, taktyki, ustawienia solo i w duecie, bindy, polecenia konsoli oraz trener AI.',
  },
  contact: {
    title: 'Kontakt',
    heading: 'Skontaktuj się z nami',
    lead: 'Masz pytanie, opinię lub pomysł na współpracę? Napisz do nas.',
  },
  download: {
    title: 'Pobierz RushB na iPhone’a i Androida',
    description:
      'Pobierz RushB: rzuty granatów, taktyki, ustawienia, bindy i trener AI do CS2. Aplikacja jest dostępna w App Store i Google Play.',
    ogTitle: 'Pobierz RushB — Twoje wsparcie w CS2',
    ogDescription:
      'Rzuty granatów, taktyki, ustawienia, bindy i trener AI do CS2.',
    heading: 'Pobierz',
    lead: 'Rzuty granatów, taktyki, ustawienia solo i w duecie, bindy oraz trener AI — wsparcie w każdej rundzie CS2.',
    hint: 'Zeskanuj aparatem w telefonie',
    back: 'Wróć na therushb.com',
  },
};
const catalogs: Record<Locale, typeof en> = { en, pl };
export const getViewCopy = (locale: Locale) => catalogs[locale];

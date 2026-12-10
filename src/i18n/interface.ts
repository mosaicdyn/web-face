import type { Locale } from './routes';

/** Reviewed interface copy. Every supported language implements the same shape. */
const en = {
  homeLabel: 'RushB home',
  mainNavigation: 'Main',
  siteNavigation: 'Site',
  legalNavigation: 'Legal',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  menu: 'Main menu',
  download: 'Download App',
  navigation: {
    Home: 'Home',
    Nades: 'Nades',
    Tactics: 'Tactics',
    Setups: 'Setups',
    'AI Coach': 'AI Coach',
    Binds: 'Binds',
    Updates: 'Updates',
    Contact: 'Contact',
    Smokes: 'Smokes',
    Flashes: 'Flashes',
    'HE grenades': 'HE grenades',
    Molotovs: 'Molotovs',
    Guides: 'Guides',
    'CS2 updates': 'CS2 updates',
    FAQ: 'FAQ',
    About: 'About',
    Download: 'Download',
  },
  privacy: 'Privacy Policy',
  terms: 'Terms of Use',
  copyright: '© 2026 Mosaic Dynamics LTD. All rights reserved.',
  social: 'RushB on social media',
  socialOn: 'RushB on',
  qrAlt: 'QR code to download RushB',
  appleSmall: 'Download on the',
  androidSmall: 'Get it on',
  heroTitle: 'Your <span class="accent">CS2 companion</span> for every round',
  heroLead:
    'Learn better lineups, smarter setups, and winning tactics<br class="br-desktop" /> all in one CS2 app.',
  scanTitle: 'Scan QR-code to Download',
  scanDescription:
    'Get RushB on your phone and take your CS2 knowledge with you.',
  reviews: '(512 reviews)',
  featuresTitle: 'We have already been chosen by more than 100,000+ players',
  description:
    'Our platform combines data, visuals, and experience from the competitive scene to help you truly understand CS2. Train smarter, master every map, and bring pro-level thinking into your daily matches.',
  featureCopy: [
    {
      title: '<span class="accent">2000+</span> Nades',
      text: 'A large database of single and combo grenades on all maps. From the most standard to professional.',
    },
    {
      title: '<span class="accent">100+</span> Tactics',
      text: 'Collected tactics for players of different skill levels. Includes standard and professional.',
    },
    {
      title: '<span class="accent">200+</span> Setups',
      text: 'Only playing in 2? No problem, duet sets open up more opportunities to improve your duet game.',
    },
    {
      title: '<span class="accent">AI</span> CS Coach',
      text: "Get access to our AI coach, get more information that's just right for you, and be the first to know about new things!",
    },
  ],
  trustedTitle:
    'Trusted by pro FACEIT players who have <span class="accent">4000+&nbsp;ELO</span>',
  players: 'Players using RushB',
  playersFirst: 'FACEIT players, first group',
  playersSecond: 'FACEIT players, second group',
  numbers: 'RushB in numbers',
  thousands: 'k',
  numbersPlayers:
    'Over 100,000 players from all over the world have already trusted our platform to improve their game. From beginners to pros, we have helped countless players improve their performance.',
  numbersResources:
    'Our platform offers a vast collection of training resources — from standard grenade lineups to professional esports strategies and advanced mechanics.',
  numbersFeedback:
    '98% positive feedback on our platform. Players love the simplicity, clarity, and real-world results of our training. We listen, adapt, and continue to improve because your progress is our goal.',
  webTitle:
    '<span class="accent">Web app</span> will be available <span class="accent">very soon</span>!',
  webLead:
    'RushB brings pro-level Counter-Strike insights right to your pocket.<br class="br-desktop" /> From grenade lineups to team tactics — everything you need to play smarter, not harder.',
  webPreview: 'Preview of the upcoming RushB web app — coming soon',
  ribbon: 'Explore, learn, and master every skill — all inside the app',
  contactTitle:
    'Let’s <span class="accent">collaborate</span><br /> or get in touch',
  contactLead:
    'Want to become a partner, collaborate, promote RushB, or if you have any questions, suggestions - fill out the form below with a detailed description.',
  fullName: 'Full Name',
  namePlaceholder: 'Enter your Full Name',
  email: 'Email',
  emailPlaceholder: 'Enter your Email',
  yourMessage: 'Your Message',
  message: 'Message',
  messagePlaceholder: 'Enter Message',
  issuePlaceholder: 'Please describe your issue or suggestion in detail',
  sendMessage: 'Send Message',
  send: 'Send',
  emailFallback: 'You can also email',
  ctaTitle: 'Get <span class="accent">RushB</span> on your phone',
  ctaText:
    'Lineups, tactics, setups, binds and an AI coach — free to download on iPhone and Android.',
  footerArtworkAlt: 'RushB graffiti logo on a wall lit by a lamp',
};

const pl: typeof en = {
  homeLabel: 'RushB — strona główna',
  mainNavigation: 'Menu główne',
  siteNavigation: 'Nawigacja w witrynie',
  legalNavigation: 'Informacje prawne',
  menuOpen: 'Otwórz menu',
  menuClose: 'Zamknij menu',
  menu: 'Menu główne',
  download: 'Pobierz aplikację',
  navigation: {
    Home: 'Główna',
    Nades: 'Granaty',
    Tactics: 'Taktyki',
    Setups: 'Ustawienia',
    'AI Coach': 'Trener AI',
    Binds: 'Bindy',
    Updates: 'Aktualizacje',
    Contact: 'Kontakt',
    Smokes: 'Granaty dymne',
    Flashes: 'Granaty błyskowe',
    'HE grenades': 'Granaty odłamkowe',
    Molotovs: 'Mołotowy',
    Guides: 'Poradniki',
    'CS2 updates': 'Aktualizacje CS2',
    FAQ: 'FAQ',
    About: 'O RushB',
    Download: 'Pobierz',
  },
  privacy: 'Polityka prywatności (po angielsku)',
  terms: 'Warunki korzystania (po angielsku)',
  copyright: '© 2026 Mosaic Dynamics LTD. Wszelkie prawa zastrzeżone.',
  social: 'RushB w mediach społecznościowych',
  socialOn: 'RushB na',
  qrAlt: 'Kod QR do pobrania RushB',
  appleSmall: 'Pobierz w',
  androidSmall: 'Pobierz z',
  heroTitle:
    'Twój <span class="accent">przewodnik po CS2</span> na każdą rundę',
  heroLead:
    'Poznaj skuteczne rzuty granatów, przemyślane ustawienia i zwycięskie taktyki.<br class="br-desktop" /> Wszystko w jednej aplikacji do CS2.',
  scanTitle: 'Zeskanuj kod QR i pobierz aplikację',
  scanDescription: 'Miej RushB i swoją wiedzę o CS2 zawsze pod ręką.',
  reviews: '(512 opinii)',
  featuresTitle: 'Wybrało nas już ponad 100 000 graczy',
  description:
    'Łączymy wiedzę, materiały wizualne i doświadczenie ze sceny turniejowej, aby pomóc Ci lepiej zrozumieć CS2. Trenuj skuteczniej, poznawaj mapy i podejmuj przemyślane decyzje w każdym meczu.',
  featureCopy: [
    {
      title: '<span class="accent">2000+</span> rzutów granatów',
      text: 'Rozbudowana baza pojedynczych rzutów i zestawów granatów na wszystkich mapach — od podstawowych po te stosowane przez profesjonalistów.',
    },
    {
      title: '<span class="accent">100+</span> taktyk',
      text: 'Taktyki dla graczy na różnym poziomie: od sprawdzonych podstaw po zagrania z profesjonalnej sceny.',
    },
    {
      title: '<span class="accent">200+</span> ustawień',
      text: 'Gracie we dwóch? Poznaj ustawienia i wspólne zagrania, dzięki którym lepiej wykorzystacie współpracę w duecie.',
    },
    {
      title: '<span class="accent">AI</span> — trener CS2',
      text: 'Zapytaj trenera AI o to, co chcesz poprawić. Otrzymuj wskazówki dopasowane do swoich pytań i poznawaj nowe sposoby gry.',
    },
  ],
  trustedTitle:
    'Korzystają z nas zawodowi gracze FACEIT z wynikiem <span class="accent">4000+&nbsp;ELO</span>',
  players: 'Gracze korzystający z RushB',
  playersFirst: 'Gracze FACEIT — pierwsza grupa',
  playersSecond: 'Gracze FACEIT — druga grupa',
  numbers: 'RushB w liczbach',
  thousands: ' tys.',
  numbersPlayers:
    'Ponad 100 000 graczy z całego świata zaufało już naszej platformie. Pomagamy rozwijać umiejętności zarówno początkującym, jak i doświadczonym zawodnikom.',
  numbersResources:
    'Znajdziesz tu bogaty zbiór materiałów treningowych: od podstawowych rzutów granatów po profesjonalne strategie esportowe i zaawansowane techniki gry.',
  numbersFeedback:
    '98% opinii o naszej platformie jest pozytywnych. Gracze cenią prostotę, przejrzystość i praktyczne efekty treningu. Słuchamy Waszych uwag i stale rozwijamy RushB, bo zależy nam na Waszych postępach.',
  webTitle:
    '<span class="accent">Wersja przeglądarkowa</span> już <span class="accent">wkrótce</span>!',
  webLead:
    'RushB daje Ci dostęp do wiedzy ze sceny Counter-Strike’a na telefonie.<br class="br-desktop" /> Od rzutów granatów po taktyki drużynowe — wszystko, czego potrzebujesz, by grać mądrzej.',
  webPreview: 'Podgląd nadchodzącej wersji przeglądarkowej RushB',
  ribbon: 'Odkrywaj, ucz się i rozwijaj umiejętności — wszystko w aplikacji',
  contactTitle:
    'Porozmawiajmy o <span class="accent">współpracy</span><br /> lub po prostu napisz',
  contactLead:
    'Chcesz nawiązać współpracę, promować RushB albo podzielić się pytaniem lub pomysłem? Wypełnij formularz i opisz, w czym możemy pomóc.',
  fullName: 'Imię i nazwisko',
  namePlaceholder: 'Wpisz imię i nazwisko',
  email: 'Adres e-mail',
  emailPlaceholder: 'Wpisz adres e-mail',
  yourMessage: 'Twoja wiadomość',
  message: 'Wiadomość',
  messagePlaceholder: 'Napisz wiadomość',
  issuePlaceholder: 'Opisz dokładnie problem lub swoją propozycję',
  sendMessage: 'Wyślij wiadomość',
  send: 'Wyślij',
  emailFallback: 'Możesz też napisać na',
  ctaTitle: 'Pobierz <span class="accent">RushB</span> na telefon',
  ctaText:
    'Rzuty granatów, taktyki, ustawienia, bindy i trener AI — pobierz bezpłatnie na iPhone’a lub Androida.',
  footerArtworkAlt: 'Logo RushB namalowane na ścianie oświetlonej lampą',
};

const catalogs: Record<Locale, typeof en> = { en, pl };
export function getInterfaceCopy(locale: Locale) {
  return catalogs[locale];
}
export type NavigationLabel = keyof typeof en.navigation;

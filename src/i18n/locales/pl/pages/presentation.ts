import { createPageTranslator } from '../../../content/page-copy';

const screenshotAlts = {
  'screen-nades-single.webp':
    'Aplikacja RushB: pojedyncze rzuty granatów na radarze mapy',
  'screen-nades-combo.webp':
    'Aplikacja RushB: zestawy granatów na radarze Mirage',
  'screen-lineup-single.webp':
    'Aplikacja RushB: rzut granatu dymnego na B ze sposobem wykonania i zrzutami ekranu',
  'screen-lineup-combo.webp':
    'Aplikacja RushB: zestaw dymów i flasha do wejścia na bombsite B',
  'screen-nade-filters.webp':
    'Aplikacja RushB: filtry rzutów do odbicia, błyskawicznych dymów i dymów one-way',
  'screen-tactics-list.webp':
    'Aplikacja RushB: taktyki na Mirage z filtrami rund z pełnym zakupem, pistoletowych, eco i force',
  'screen-triple.webp':
    'Aplikacja RushB: wejścia w trójkę na bombsite A, środek i bombsite B',
  'screen-solo-page.webp':
    'Aplikacja RushB: ustawienie 200 IQ Pistol z opisem i filmem',
  'screen-solo.webp':
    'Aplikacja RushB: ustawienia solo na bombsite A, środek i bombsite B',
  'screen-duo.webp':
    'Aplikacja RushB: ustawienia w duecie na bombsite A, środek i bombsite B',
  'screen-ai-coach.webp':
    'Aplikacja RushB: rozmowa z trenerem AI i przykładowe pytania',
  'screen-binds.webp':
    'Aplikacja RushB: sekcja bindów z komendami do skopiowania',
};

export const applyPageCopy = createPageTranslator('pl', {
  screenshotAlts,
  faqTitle: 'Pytania i odpowiedzi',
});

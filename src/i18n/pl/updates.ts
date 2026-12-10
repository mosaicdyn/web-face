import { updatesPages } from '../../data/pages/updates';
import { updates } from '../../data/updates';
import { applyPolishCopy } from './page-copy';

const latestDate = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
}).format(new Date(`${updates[0]!.date}T00:00:00Z`));

export const polishUpdatesPages = updatesPages.map((page) => {
  if (page.slug !== 'updates/')
    throw new Error(`Missing Polish update-page translation: ${page.slug}`);
  return applyPolishCopy(page, {
    title: 'Aktualizacje CS2: ostatnie 50 zmian i patch notes | RushB',
    description:
      'Ostatnie aktualizacje Counter-Strike 2 prostym językiem. Zmiany map, granatów i rozgrywki, ich wpływ na grę oraz odnośniki do oficjalnych opisów Valve.',
    crumb: 'Aktualizacje CS2',
    h1: '<span class="accent">Aktualizacje CS2</span> i opisy zmian',
    lead: 'Ostatnie 50 aktualizacji Counter-Strike 2 od Valve prostym językiem: co się zmieniło i jak wpływa to na Twoją grę. Od najnowszych, z odnośnikami do oficjalnych opisów.',
    statsLabels: ['ostatnich aktualizacji', 'dotyczy granatów', 'zmienia mapy'],
    faq: [
      [
        'Kiedy była ostatnia aktualizacja CS2?',
        `<p>Najnowsza aktualizacja w tym zestawieniu pochodzi z ${latestDate}. Nowe wpisy dodajemy na górze strony.</p>`,
      ],
      [
        'Jakie mapy należą do puli Active Duty w CS2?',
        '<p>Od startu piątego sezonu Premier, 8 lipca 2026 roku: Ancient, Anubis, Cache, Dust II, Inferno, Mirage i Nuke. W tej aktualizacji Cache zastąpił Overpass.</p>',
      ],
      [
        'Czy aktualizacja CS2 może zmienić moje rzuty granatów?',
        '<p>Tak. Zmiany kolizji, geometrii lub wysokości gracza mogą wpłynąć na miejsce upadku granatu. W 2026 roku Valve ostrzegało o możliwych zmianach rzutów ze zboczy po wprowadzeniu nowego systemu animacji. Kolizje granatów na Cache również zmieniały się kilkakrotnie. Po dużej aktualizacji mapy sprawdź rzut w treningu.</p>',
      ],
      [
        'Gdzie znajdę oficjalne opisy aktualizacji CS2?',
        '<p>Valve publikuje każdą aktualizację w aktualnościach Counter-Strike 2 na Steam. Każdy wpis na tej stronie zawiera odnośnik do oficjalnego ogłoszenia.</p>',
      ],
    ],
  });
});

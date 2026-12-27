import type { SectionsCopy } from '../../contracts';

export const sectionCopy: SectionsCopy = {
  open: 'Zobacz',
  grenades: [
    {
      slug: 'smokes',
      kicker: 'Granat dymny',
      title: 'Rzuty granatów dymnych',
      text: 'Odetnij widoczność w przejściach i na trasach rotacji. Wykorzystaj smoke’i one-way oraz rzuty do wejść i odbijania bombsite’ów.',
    },
    {
      slug: 'flashes',
      kicker: 'Granat błyskowy',
      title: 'Rzuty granatów błyskowych',
      text: 'Pop flashe przy wejściu, błyski dla drużyny i bezpieczne rzuty, które nie oślepią ciebie.',
    },
    {
      slug: 'he-grenades',
      kicker: 'Granat odłamkowy',
      title: 'Rzuty granatów odłamkowych',
      text: 'Zadaj obrażenia zgrupowanym obrońcom, wykończ rannych przeciwników lub na moment odsłoń dym dobrze rzuconym HE.',
    },
    {
      slug: 'molotovs',
      kicker: 'Mołotow / granat zapalający',
      title: 'Rzuty mołotowów',
      text: 'Wypieraj przeciwników z zakamarków, zatrzymuj ataki i opóźniaj rozbrajanie za pomocą mołotowów i granatów zapalających z bezpiecznych pozycji.',
    },
  ],
  landingSpots: {
    title: 'Gdzie rzucać granaty na każdej mapie',
    lead: 'Miejsca, na które w naszych darmowych rzutach leci najwięcej granatów, od najczęstszego. Otwórz mapę, by sprawdzić, gdzie stanąć do każdego rzutu.',
    map: 'Mapa',
    sides: { T: 'Strona T', CT: 'Strona CT' },
    link: (map) => `Rzuty na ${map}`,
  },
  updates: {
    intro:
      'Valve publikuje aktualizację Counter-Strike 2 co tydzień lub dwa. Poniżej znajdziesz 50 ostatnich, od najnowszej: prostym językiem opisujemy zmiany, a przy poprawkach map, granatów i rozgrywki wyjaśniamy, co oznaczają dla twojej gry. Każdy wpis prowadzi do oficjalnej listy zmian Valve na Steam.',
    jump: 'Przejdź do miesiąca',
    heading: 'Sprawdzaj swoje rzuty po aktualizacjach',
    matters: 'Co to oznacza dla ciebie:',
    source: 'Oficjalna lista zmian na Steam (po angielsku)',
    tiles: [
      {
        kicker: 'Granaty',
        title: 'Darmowe rzuty według map',
        text: 'Granaty dymne, błyskowe, odłamkowe i mołotowy z nagraniami na siedmiu mapach turniejowych.',
        more: 'Zobacz',
      },
      {
        kicker: 'Trening',
        title: 'Jak trenować rzuty granatów',
        text: 'Sprawdź rzut po aktualizacji: w dwie minuty ustawisz nielimitowane granaty, kamerę granatu i powtarzanie rzutu.',
        more: 'Przeczytaj',
      },
      {
        kicker: 'Bindy',
        title: 'Bindy, które nadal działają w CS2',
        text: 'Bindy na granaty, skok na rolce myszy i wyjaśnienie, dlaczego bind jump-throw już nie działa.',
        more: 'Przeczytaj',
      },
    ],
  },
  jumpThrow: {
    heading: 'Bindy do jumpthrow.',
    beforeCode:
      'Od aktualizacji z sierpnia 2024 r. bindy łączące kilka działań związanych z ruchem lub atakiem (np. jumpthrow lub null bind) nie działają na serwerach Valve. Jumpthrow jest powtarzalny bez binda: skocz i wypuść granat w tej samej chwili. Bind wykonujący jedną czynność, np.',
    afterCode: ', nadal działa.',
  },
};

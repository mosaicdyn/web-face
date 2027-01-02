import type { LineupCopy } from '../../contracts';
import { throwsCount } from '../../vocabulary';

const typeNames = {
  smoke: 'smoki',
  flash: 'flashe',
  molotov: 'mołotowy',
  he: 'granaty HE',
};

export const lineupCopy: LineupCopy = {
  sideNames: { T: 'terrorystów', CT: 'antyterrorystów' },
  cardTitle: (to, from, grenade) =>
    `${to} — ${grenade}${from !== to ? ` z pozycji ${from}` : ''}`,
  watch: (index) => (index ? `Obejrzyj rzut ${index}` : 'Obejrzyj rzut'),
  intro: (map, free, t, ct, destinations) =>
    `Darmowe rzuty na ${map} z RushB. Liczba nagrań: ${free}, w tym ${t} po stronie T i ${ct} po stronie CT. Najczęstsze miejsca lądowania to ${destinations}. Każda karta pokazuje pozycję gracza, miejsce lądowania granatu i sposób wykonania rzutu.`,
  smokeIntro: (map, total, t, ct, tSpots, ctSpots) =>
    `Smoki na ${map}: ${total}, w tym ${t} po stronie T i ${ct} po stronie CT. Po stronie T zasłaniają między innymi ${tSpots}, a po stronie CT — ${ctSpots}.`,
  jump: 'Przejdź do grupy rzutów',
  sideTitle: (map, side) => `${map} — rzuty po stronie ${side}`,
  sideLead: (count, side) =>
    `Darmowe rzuty po stronie ${side}: ${count}. Wybierz „Obejrzyj rzut”, aby zobaczyć pełne wykonanie.`,
  groupTitle: (side, plural) => `${side} — ${plural}`,
  typeMaps: {
    titles: {
      smoke: 'Smoki na poszczególnych mapach',
      flash: 'Flashe na poszczególnych mapach',
      molotov: 'Mołotowy na poszczególnych mapach',
      he: 'Granaty HE na poszczególnych mapach',
    },
    lead: 'Darmowe rzuty z nagraniami. Wybierz mapę i sprawdź, skąd rzucać i gdzie ląduje granat.',
    link: (map, type) => `${map}: ${typeNames[type]}`,
  },
  moreTitle: (map) => `Więcej rzutów na ${map} w RushB`,
  moreLead: (map, total, extra) =>
    `W aplikacji znajdziesz całą kolekcję na ${map} (${throwsCount(total, 'pl')}), w tym ${extra} poza tą stroną. Są też kombinacje granatów do jednej akcji oraz filtry one-way, insta-smoke’ów i odbijania bombsite’ów.`,
  practice: {
    title: 'Trenuj sprawniej',
    text: 'Nielimitowane granaty, kamera granatu i klawisz powtarzania rzutu — konfiguracja zajmie dwie minuty.',
    more: 'Poradnik treningowy',
  },
  maps: {
    title: 'Pozostałe mapy',
    text: 'Darmowe rzuty z nagraniami na pozostałych mapach turniejowych.',
    more: 'Wszystkie mapy',
  },
  download: {
    title: 'Pobierz RushB',
    text: (map, total) =>
      `Cała kolekcja na ${map} (${throwsCount(total, 'pl')}), kombinacje i filtry na iPhone’a i Androida.`,
    more: 'Pobierz',
  },
};

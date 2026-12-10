import { polishThrows } from '../content';
import { mapsPages } from '../../data/pages/maps';
import { getMap } from '../../data/lineups';
import { GRENADE_ORDER, type GrenadeType } from '../../lib/content/lineups';
import { localizedPath } from '../routes';
import { applyPolishCopy } from './page-copy';

const grenadeNames: Record<GrenadeType, string> = {
  smoke: 'granaty dymne',
  flash: 'flashe',
  molotov: 'mołotowy',
  he: 'granaty HE',
};
const list = new Intl.ListFormat('pl', { type: 'conjunction' });
const plurals = new Intl.PluralRules('pl');
const freeThrows = (count: number) => {
  switch (plurals.select(count)) {
    case 'one':
      return 'bezpłatny rzut';
    case 'few':
      return 'bezpłatne rzuty';
    default:
      return 'bezpłatnych rzutów';
  }
};

/** Counts, map identities and the available grenade types use the same reviewed source as EN. */
export const polishMapsPages = mapsPages.map((page) => {
  const slug = page.slug.split('/')[1]!;
  const map = getMap(slug);
  const types = list.format(
    GRENADE_ORDER.filter((type) =>
      map.lineups.some((row) => row.type === type),
    ).map((type) => grenadeNames[type]),
  );
  return applyPolishCopy(page, {
    title: `${map.label}: rzuty dymów i granatów w CS2 — bezpłatnie | RushB`,
    description: `${map.free} ${freeThrows(map.free)} na ${map.label} z filmami. Granaty dla T i CT: sprawdź, gdzie stanąć, gdzie granat ląduje i jak go rzucić.`,
    crumb: map.label,
    crumbs: [['Granaty', 'lineups/']],
    h1: `${map.label}: <span class="accent">dymy i granaty</span>`,
    lead: `Bezpłatne rzuty na ${map.label} dla T i CT: ${types}. Wybierz pozycję, obejrzyj film i wykorzystaj rzut w następnym meczu.`,
    statsLabels: [
      'rzuty z filmami — bezpłatnie',
      'łącznie w aplikacji',
      'obie strony',
    ],
    faq: [
      [
        `Czy te rzuty na ${map.label} są bezpłatne?`,
        `<p>Tak. Wszystkie rzuty na tej stronie (${map.free}) możesz obejrzeć bezpłatnie. RushB zawiera łącznie ${polishThrows(map.total)} na ${map.label}. Pozostałe rzuty oraz zestawy Combo są dostępne w aplikacji z RushB Pro.</p>`,
      ],
      [
        `Jak ćwiczyć granaty dymne na ${map.label}?`,
        `<p>Uruchom mecz offline na ${map.label} z nieograniczonymi granatami i kamerą granatu. Powtarzaj rzuty komendą <code>sv_rethrow_last_grenade</code>. Pełną konfigurację znajdziesz w poradniku <a href="${localizedPath('/guides/cs2-practice-commands/', 'pl')}">jak ćwiczyć granaty w CS2</a>.</p>`,
      ],
      [
        `Czy ${map.label} należy do puli map CS2?`,
        slug === 'cache'
          ? '<p>Tak. Cache wrócił do puli Active Duty 8 lipca 2026 roku, zastępując Overpass. To jedna z siedmiu map używanych w Premier i rozgrywkach profesjonalnych.</p>'
          : `<p>Tak. ${map.label} to jedna z siedmiu map puli Active Duty używanej w Premier i na Majorach.</p>`,
      ],
    ],
  });
});

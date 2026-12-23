import { pluralWord } from '../../../format';
import { tacticMapPages } from '../../../../data/pages/tactic-maps';
import { getTacticMap } from '../../../../data/tactics';
import { localizedPath } from '../../../routing';
import { applyPageCopy } from './presentation';

const plays = (count: number) =>
  `${count} ${pluralWord('pl', count, { one: 'zagranie', few: 'zagrania', other: 'zagrań' })}`;

/** Counts and map identities come from the same validated snapshot as EN. */
export const translatedTacticMaps = tacticMapPages.map((page) => {
  const slug = page.slug.split('/')[1]!;
  const map = getTacticMap(slug);
  return applyPageCopy(page, {
    title: `Taktyki CS2 na ${map.label}: ${plays(map.total)} dla T i CT | RushB`,
    description: `Taktyki na ${map.label} z aplikacji RushB: ${map.t} dla T (wejścia, splity, fake’i) i ${map.ct} dla CT na pistoletówki, eco, force i pełny zakup.`,
    crumb: map.label,
    crumbs: [['Taktyki', 'tactics/']],
    h1: `${map.label}: <span class="accent">taktyki</span> w CS2`,
    lead: `${plays(map.t)} dla T i ${map.ct} dla CT na ${map.label}, według strony i rodzaju rundy. Wybierz plan na następną rundę — pełne omówienie znajdziesz w aplikacji.`,
    statsLabels: ['łącznie w aplikacji', 'strona T', 'strona CT'],
    faq: [
      [
        `Od których taktyk na ${map.label} zacząć?`,
        `<p>Od rundy, którą grasz najczęściej. Na pistoletówkę wybierz jedno z zagrań pistoletowych dla swojej strony, a przy pełnym zakupie — split albo wejście. Najpierw naucz się jego smoków w bezpłatnych <a href="${localizedPath(`/lineups/${slug}/`, 'pl')}">rzutach na ${map.label}</a>.</p>`,
      ],
      [
        `Czy te taktyki na ${map.label} działają na FACEIT i w Premier?`,
        '<p>Tak. Zagrania oznaczone FACEIT są dobrane do meczów z losowymi graczami i wystarczy do nich jeden krótki call. Pozostałe pochodzą z gry drużynowej i działają najlepiej, gdy plan zna cała piątka.</p>',
      ],
      [
        `Czy taktyki na ${map.label} są bezpłatne?`,
        '<p>Tę listę możesz przeczytać bezpłatnie. Pełne omówienie każdej taktyki — role graczy, granaty każdego z nich, timingi i film — znajdziesz w aplikacji RushB, którą pobierzesz za darmo. Część treści wymaga RushB Pro.</p>',
      ],
    ],
  });
});

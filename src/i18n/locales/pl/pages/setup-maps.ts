import type { ContentPage } from '../../../../data/pages/types';
import { pluralWord } from '../../../format';
import { setupMapPages } from '../../../../data/pages/setup-maps';
import { getSetupMap } from '../../../../data/setups';
import { localizedPath } from '../../../routing';
import { applyPageCopy } from './presentation';

const setups = (count: number) =>
  `${count} ${pluralWord('pl', count, { one: 'ustawienie', few: 'ustawienia', other: 'ustawień' })}`;

/** Counts and map identities come from the same validated snapshot as EN. */
export function translateSetupMap(
  page: ContentPage,
  map: ReturnType<typeof getSetupMap>,
) {
  const { slug } = map;
  const hasDuo = map.freeDuo.length > 0;
  const duoNote = hasDuo ? ' Do tego bezpłatne ustawienia duo z filmem.' : '';
  return applyPageCopy(page, {
    title: `Ustawienia CS2 na ${map.label}: pozycje CT i T solo | RushB`,
    description: `${setups(map.total)} solo na ${map.label} z aplikacji RushB: ${map.ct} dla CT i ${map.t} dla T, według pozycji: A, mid i B.${duoNote}`,
    crumb: map.label,
    crumbs: [['Ustawienia', 'setups/']],
    h1: `${map.label}: <span class="accent">ustawienia</span> w CS2`,
    lead: `${setups(map.ct)} dla CT i ${map.t} dla T, które zagrasz na ${map.label} w pojedynkę, według pozycji.${duoNote}`,
    statsLabels: ['solo w aplikacji', 'strona CT', 'strona T'],
    faq: [
      [
        `Od którego ustawienia na ${map.label} zacząć?`,
        `<p>Od pozycji, na której grasz najczęściej. Po stronie CT wybierz jedno ustawienie na swoje miejsce, a po stronie T naucz się jednego sposobu na mida i jednego na bombsite, który zwykle atakujesz. Potem dołóż smoki i flashe z bezpłatnych <a href="${localizedPath(`/lineups/${slug}/`, 'pl')}">rzutów na ${map.label}</a>.</p>`,
      ],
      [
        `Czy te ustawienia na ${map.label} sprawdzą się w solo queue?`,
        '<p>Tak. Ustawienie solo to plan dla jednego gracza: zagrasz je bez pełnej drużyny, a krótki call do kolegów tylko je wzmocni. Nie powtarzaj tego samego w każdej rundzie, bo przeciwnik zacznie się tego spodziewać.</p>',
      ],
      [
        `Czy ustawienia na ${map.label} są bezpłatne?`,
        `<p>Tę listę przeczytasz bezpłatnie${hasDuo ? ', a ustawienia duo na tej stronie mają darmowy film' : ''}. Pełne omówienie każdego ustawienia solo — potrzebne granaty, sposób rzutu i film — znajdziesz w aplikacji RushB, którą pobierzesz za darmo. Część treści wymaga RushB Pro.</p>`,
      ],
    ],
  });
}

export const translatedSetupMaps = setupMapPages.map((page) =>
  translateSetupMap(page, getSetupMap(page.slug.split('/')[1]!)),
);

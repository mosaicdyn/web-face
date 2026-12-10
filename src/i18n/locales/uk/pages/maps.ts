import { formatList, pluralWord } from '../../../format';
import { mapsPages } from '../../../../data/pages/maps';
import { getMap } from '../../../../data/lineups';
import { GRENADE_ORDER } from '../../../../lib/content/lineups';
import { applyPageCopy } from './presentation';

const nouns = {
  smoke: 'смоки',
  flash: 'флешки',
  molotov: 'молотови',
  he: 'гранати HE',
};
const throwsText = (count: number) =>
  `${count} ${pluralWord('uk', count, { one: 'розкидка', few: 'розкидки', other: 'розкидок' })}`;

export const translatedMaps = mapsPages.map((page) => {
  const slug = page.slug.split('/')[1]!;
  const map = getMap(slug);
  const types = formatList(
    GRENADE_ORDER.filter((type) =>
      map.lineups.some((row) => row.type === type),
    ).map((type) => nouns[type]),
    'uk',
  );
  return applyPageCopy(page, {
    title: `${map.label}: смоки й розкидки CS2 — безкоштовні відео | RushB`,
    description: `${map.free} ${pluralWord('uk', map.free, { one: 'безкоштовна розкидка', few: 'безкоштовні розкидки', other: 'безкоштовних розкидок' })} на ${map.label} з відео. Гранати для T і CT: де стати, куди впаде граната та як її кинути.`,
    crumb: map.label,
    crumbs: [['Гранати', 'lineups/']],
    h1: `${map.label}: <span class="accent">смоки й гранати</span>`,
    lead: `Безкоштовні розкидки на ${map.label} для T і CT: ${types}. Вибери позицію, переглянь кидок і застосуй його в наступному матчі.`,
    statsLabels: [
      'безкоштовні розкидки з відео',
      'усього в застосунку',
      'обидві сторони',
    ],
    faq: [
      [
        `Ці розкидки на ${map.label} безкоштовні?`,
        `<p>Так. Розкидки на цій сторінці (${map.free}) можна переглянути безкоштовно. Усього в RushB є ${throwsText(map.total)} на ${map.label}. Решта розкидок і комбінації Combo доступні в застосунку з RushB Pro.</p>`,
      ],
      [
        `Як тренувати смоки на ${map.label}?`,
        `<p>Запусти офлайн-матч на ${map.label} з необмеженими гранатами й камерою гранати. Повторюй кидки командою <code>sv_rethrow_last_grenade</code>. Повна конфігурація — у посібнику <a href="/uk/guides/cs2-practice-commands/">як тренувати розкидки в CS2</a>.</p>`,
      ],
      [
        `Чи входить ${map.label} до пулу карт CS2?`,
        slug === 'cache'
          ? '<p>Так. Cache повернулася до Active Duty 8 липня 2026 року замість Overpass. Це одна із семи карт Premier і професійної сцени.</p>'
          : `<p>Так. ${map.label} — одна із семи карт Active Duty, що використовуються в Premier і на мейджорах.</p>`,
      ],
    ],
  });
});

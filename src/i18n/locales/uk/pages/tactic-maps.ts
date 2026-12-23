import { pluralWord } from '../../../format';
import { tacticMapPages } from '../../../../data/pages/tactic-maps';
import { getTacticMap } from '../../../../data/tactics';
import { localizedPath } from '../../../routing';
import { applyPageCopy } from './presentation';

const plays = (count: number) =>
  `${count} ${pluralWord('uk', count, { one: 'розіграш', few: 'розіграші', many: 'розіграшів', other: 'розіграшу' })}`;

/** Counts and map identities come from the same validated snapshot as EN. */
export const translatedTacticMaps = tacticMapPages.map((page) => {
  const slug = page.slug.split('/')[1]!;
  const map = getTacticMap(slug);
  return applyPageCopy(page, {
    title: `Тактики CS2 на ${map.label}: ${plays(map.total)} для T і CT | RushB`,
    description: `Тактики на ${map.label} із застосунку RushB: ${map.t} для T (виходи, спліти, фейки) і ${map.ct} для CT на пістолетні, еко-, форс-раунди й повний закуп.`,
    crumb: map.label,
    crumbs: [['Тактики', 'tactics/']],
    h1: `${map.label}: <span class="accent">тактики</span> в CS2`,
    lead: `${plays(map.t)} для T і ${map.ct} для CT на ${map.label} — за стороною й типом раунду. Обери план на наступний раунд, а повний розбір чекає в застосунку.`,
    statsLabels: ['усього в застосунку', 'сторона T', 'сторона CT'],
    faq: [
      [
        `З яких тактик на ${map.label} почати?`,
        `<p>З раунду, який граєш найчастіше. На пістолетний раунд вибери один із пістолетних розіграшів для своєї сторони, а з повним закупом — спліт або вихід. Спершу вивчи його смоки в безкоштовних <a href="${localizedPath(`/lineups/${slug}/`, 'uk')}">розкидках на ${map.label}</a>.</p>`,
      ],
      [
        `Чи працюють ці тактики на ${map.label} на FACEIT і в Premier?`,
        '<p>Так. Розіграші з позначкою FACEIT дібрані для матчів із випадковими гравцями, і для них досить однієї короткої команди. Решта походить із командної гри й працює найкраще, коли план знає вся п’ятірка.</p>',
      ],
      [
        `Тактики на ${map.label} безкоштовні?`,
        '<p>Цей список можна читати безкоштовно. Повний розбір кожної тактики — ролі гравців, гранати кожного, таймінги й відео — є в застосунку RushB, який можна завантажити безкоштовно. Частина контенту доступна з RushB Pro.</p>',
      ],
    ],
  });
});

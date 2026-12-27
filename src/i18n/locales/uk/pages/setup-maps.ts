import type { ContentPage } from '../../../../data/pages/types';
import { pluralWord } from '../../../format';
import { setupMapPages } from '../../../../data/pages/setup-maps';
import { getSetupMap } from '../../../../data/setups';
import { localizedPath } from '../../../routing';
import { applyPageCopy } from './presentation';

const soloSetups = (count: number) =>
  `${count} ${pluralWord('uk', count, { one: 'одиночний сетап', few: 'одиночні сетапи', many: 'одиночних сетапів', other: 'одиночного сетапу' })}`;

/** Counts and map identities come from the same validated snapshot as EN. */
export function translateSetupMap(
  page: ContentPage,
  map: ReturnType<typeof getSetupMap>,
) {
  const { slug } = map;
  const hasDuo = map.freeDuo.length > 0;
  const duoNote = hasDuo ? ' І безкоштовні парні сетапи з відео.' : '';
  return applyPageCopy(page, {
    title: `Сетапи CS2 на ${map.label}: соло-позиції за CT і T | RushB`,
    description: `${soloSetups(map.total)} на ${map.label} із застосунку RushB: ${map.ct} для CT і ${map.t} для T за позиціями A, мід і B.${duoNote}`,
    crumb: map.label,
    crumbs: [['Сетапи', 'setups/']],
    h1: `${map.label}: <span class="accent">сетапи</span> в CS2`,
    lead: `${soloSetups(map.ct)} для CT і ${map.t} для T на ${map.label}, розкладені за позиціями.${duoNote}`,
    statsLabels: ['соло в застосунку', 'сторона CT', 'сторона T'],
    faq: [
      [
        `З якого сетапу на ${map.label} почати?`,
        `<p>З позиції, на якій граєш найчастіше. За CT вибери один сетап для свого місця, а за T вивчи один спосіб забрати мід і один для точки, яку зазвичай атакуєш. Потім додай смоки й флешки з безкоштовних <a href="${localizedPath(`/lineups/${slug}/`, 'uk')}">розкидок на ${map.label}</a>.</p>`,
      ],
      [
        `Чи працюють ці сетапи на ${map.label} у соло-черзі?`,
        '<p>Так. Одиночний сетап — це план для одного гравця: його можна зіграти без повної команди, а коротка підказка союзникам лише підсилить його. Не повторюй той самий сетап щораунду, бо суперник почне його чекати.</p>',
      ],
      [
        `Сетапи на ${map.label} безкоштовні?`,
        `<p>Цей список можна читати безкоштовно${hasDuo ? ', а парні сетапи на цій сторінці мають безкоштовне відео' : ''}. Повний розбір кожного одиночного сетапу — потрібні гранати, техніка кидка й відео — є в застосунку RushB, який можна завантажити безкоштовно. Частина контенту доступна з RushB Pro.</p>`,
      ],
    ],
  });
}

export const translatedSetupMaps = setupMapPages.map((page) =>
  translateSetupMap(page, getSetupMap(page.slug.split('/')[1]!)),
);

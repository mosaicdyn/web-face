import type { TacticCopy } from '../../contracts';
import { pluralWord } from '../../format';

const tactics = (count: number) =>
  `${count} ${pluralWord('uk', count, { one: 'тактика', few: 'тактики', many: 'тактик', other: 'тактики' })}`;
const plays = (count: number) =>
  `${count} ${pluralWord('uk', count, { one: 'розіграш', few: 'розіграші', many: 'розіграшів', other: 'розіграшу' })}`;

export const tacticCopy: TacticCopy = {
  rounds: {
    pistol: 'Пістолетний',
    eco: 'Еко',
    force: 'Форс',
    buy: 'Повний закуп',
  },
  intro: (map, total, t, ct) =>
    `У RushB ${tactics(total)} на ${map}: ${t} для сторони T і ${ct} для CT. На кожній картці — тип раунду, під який зроблено розіграш, позначка FACEIT, якщо вона є, і ідея в одному реченні. Ролі, гранати, таймінги й відео до кожної тактики — у застосунку.`,
  jump: 'Перейти до тактик T чи CT',
  sideLabel: (side) => `Тактики ${side}`,
  sideTitle: (map, side) => `${map}: тактики для сторони ${side}`,
  sideLead: (_map, count, side) =>
    side === 'T'
      ? `${plays(count)} в атаці: виходи, спліти й фейки.`
      : `${plays(count)} в захисті: стаки, агресивні виходи й ретейки.`,
  moreTitle: (map) => `Зіграй ці тактики на ${map} з командою`,
  moreLead: (map, total) =>
    `У застосунку розібрано всі ${tactics(total)} на ${map}: хто куди йде, які гранати кидає кожен гравець, таймінги й відео раунду.`,
  lineups: {
    title: (map) => `Розкидки на ${map}`,
    text: 'Вивчи смоки й флешки, на яких тримаються ці тактики, — безкоштовно, з відео.',
    more: 'До розкидок',
  },
  setups: {
    title: 'Одиночні й парні сетапи',
    text: 'Граєш не п’ятіркою? Позиції й гранати для одного чи двох гравців.',
    more: 'Сетапи',
  },
  download: {
    title: 'Завантаж RushB',
    text: (map) =>
      `Усі тактики на ${map} з ролями, гранатами й відео на iPhone та Android.`,
    more: 'Завантажити',
  },
  hubTitle: 'Тактики за картами',
  hubLead: 'Усі тактики карти на одній сторінці — за стороною й типом раунду.',
  hubCard: {
    title: (map) => `Тактики на ${map}`,
    text: (total, t, ct) => `${plays(total)}: ${t} для T і ${ct} для CT.`,
    more: 'Відкрити',
  },
};

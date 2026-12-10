import type { LineupCopy } from '../../contracts';
import { throwsCount } from '../../vocabulary';

export const lineupCopy: LineupCopy = {
  sideNames: { T: 'терористів', CT: 'контртерористів' },
  cardTitle: (to, from, grenade) =>
    `${to} — ${grenade}${from !== to ? ` з позиції ${from}` : ''}`,
  watch: (index) =>
    index ? `Переглянути кидок ${index}` : 'Переглянути кидок',
  intro: (map, free, t, ct, destinations) =>
    `Безкоштовні кидки на ${map} у RushB: ${free} відео, з них ${t} за сторону T і ${ct} за CT. Найчастіше гранати приземляються в ${destinations}. Кожна картка показує позицію гравця, місце приземлення гранати та спосіб кидка.`,
  jump: 'Перейти до групи кидків',
  sideTitle: (map, side) => `${map} — кидки за сторону ${side}`,
  sideLead: (count, side) =>
    `Безкоштовні кидки за сторону ${side}: ${count}. Натисни «Переглянути кидок», щоб побачити повне виконання.`,
  groupTitle: (side, plural) => `${side} — ${plural}`,
  moreTitle: (map) => `Більше кидків на ${map} у RushB`,
  moreLead: (map, total, extra) =>
    `У застосунку доступна повна добірка для ${map} (${throwsCount(total, 'uk')}), з них ${extra} немає на цій сторінці. Також є комбінації гранат для одного розіграшу та фільтри one-way, миттєвих смоків і ретейків.`,
  practice: {
    title: 'Тренуйся ефективніше',
    text: 'Нескінченні гранати, камера гранати та клавіша повторного кидка: налаштуй усе за дві хвилини.',
    more: 'Посібник із тренування',
  },
  maps: {
    title: 'Інші карти',
    text: 'Безкоштовні кидки з відео для інших карт змагального пулу.',
    more: 'Усі карти',
  },
  download: {
    title: 'Завантажити RushB',
    text: (map, total) =>
      `Повна добірка для ${map} (${throwsCount(total, 'uk')}), комбінації та фільтри на iPhone й Android.`,
    more: 'Завантажити',
  },
};

import { createPageTranslator } from '../../../content/page-copy';

const screenshotAlts = {
  'screen-nades-single.webp':
    'Застосунок RushB: одиночні розкидки на радарі карти; інтерфейс англійською',
  'screen-nades-combo.webp':
    'Застосунок RushB: комбінації гранат на радарі Mirage; інтерфейс англійською',
  'screen-lineup-single.webp':
    'Застосунок RushB: смок на точку B з технікою кидка та покроковими зображеннями; інтерфейс англійською',
  'screen-lineup-combo.webp':
    'Застосунок RushB: комбінація смоків і флешки для виходу на точку B; інтерфейс англійською',
  'screen-nade-filters.webp':
    'Застосунок RushB: фільтри розкидок для ретейків, миттєвих і односторонніх смоків; інтерфейс англійською',
  'screen-tactics-list.webp':
    'Застосунок RushB: тактики на Mirage з фільтрами повного закупу, пістолетних, еко- та форс-раундів; інтерфейс англійською',
  'screen-triple.webp':
    'Застосунок RushB: виходи втрьох на точку A, центр і точку B; інтерфейс англійською',
  'screen-solo-page.webp':
    'Застосунок RushB: сетап 200 IQ Pistol з описом і відео; інтерфейс англійською',
  'screen-solo.webp':
    'Застосунок RushB: одиночні сетапи для точки A, центру й точки B; інтерфейс англійською',
  'screen-duo.webp':
    'Застосунок RushB: парні сетапи для точки A, центру й точки B; інтерфейс англійською',
  'screen-ai-coach.webp':
    'Застосунок RushB: чат із ШІ-коучем і приклади запитань; інтерфейс англійською',
  'screen-binds.webp':
    'Застосунок RushB: розділ біндів із командами для копіювання; інтерфейс англійською',
};

export const applyPageCopy = createPageTranslator('uk', {
  screenshotAlts,
  faqTitle: 'Запитання й відповіді',
});

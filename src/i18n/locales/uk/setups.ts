import type { SetupCopy } from '../../contracts';
import { pluralWord } from '../../format';

const soloSetups = (count: number) =>
  `${count} ${pluralWord('uk', count, { one: 'одиночний сетап', few: 'одиночні сетапи', many: 'одиночних сетапів', other: 'одиночного сетапу' })}`;
const freeDuo = (count: number) =>
  `${count} ${pluralWord('uk', count, { one: 'безкоштовний парний сетап', few: 'безкоштовні парні сетапи', many: 'безкоштовних парних сетапів', other: 'безкоштовного парного сетапу' })}`;
const ways = (count: number) =>
  `${count} ${pluralWord('uk', count, { one: 'спосіб', few: 'способи', many: 'способів', other: 'способу' })}`;

export const setupCopy: SetupCopy = {
  positions: { A: 'точка A', Mid: 'мід', B: 'точка B' },
  intro: (map, total, ct, t, duo) =>
    `У RushB ${soloSetups(total)} на ${map}: ${ct} для CT і ${t} для сторони T. На кожній картці — навіщо цей сетап, а для CT ще й з якої позиції його грати.${duo > 0 ? ` Нижче — ${freeDuo(duo)} з відео.` : ''} Гранати, техніка кидка й відео до кожного одиночного сетапу — у застосунку.`,
  jump: 'Перейти до позиції',
  groupTitle: (side, position) => `Сетапи ${side}: ${position}`,
  sideTitle: (map, side) => `${map}: сетапи за ${side}`,
  sideLead: (count, side) =>
    side === 'CT'
      ? `${ways(count)} втримати позицію, рано взяти інформацію чи поборотися за мід.`
      : `${ways(count)} забрати простір, знайти перший фраг чи самому підтримати вихід.`,
  solo: 'Соло',
  player: (spot) => `позиція ${spot}`,
  duoTitle: (map) => `${map}: безкоштовні парні сетапи`,
  duoLead: 'Двоє гравців, один план. Подивись відео і спробуй з другом.',
  duoJump: 'Безкоштовні парні',
  sideLabel: (side) => `Сторона ${side}`,
  watch: 'Дивитися відео',
  moreTitle: (map) => `Зіграй ці сетапи на ${map}`,
  moreLead: (map, total) =>
    `У застосунку розібрано ${soloSetups(total)} на ${map}: які гранати потрібні, звідки їх кидати і відео до кожного.`,
  lineups: {
    title: (map) => `Розкидки на ${map}`,
    text: 'Смоки, флешки й молотови для тих самих позицій — безкоштовно, з відео.',
    more: 'До розкидок',
  },
  tactics: {
    title: (map) => `Тактики на ${map}`,
    text: 'Маєш повну команду? Виходи, спліти й фейки для п’ятьох.',
    more: 'До тактик',
  },
  download: {
    title: 'Завантаж RushB',
    text: (map) =>
      `Усі сетапи на ${map} з гранатами й відео на iPhone та Android.`,
    more: 'Завантажити',
  },
  hubTitle: 'Сетапи за картами',
  hubLead:
    'Усі одиночні сетапи карти на одній сторінці — за стороною й позицією.',
  hubCard: {
    title: (map) => `Сетапи на ${map}`,
    text: (total, ct, t, duo) =>
      `${soloSetups(total)}: ${ct} для CT і ${t} для T.${duo > 0 ? ` І ще ${freeDuo(duo)} з відео.` : ''}`,
    more: 'Відкрити',
  },
};

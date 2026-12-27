import type { SetupCopy } from '../../contracts';
import { pluralWord } from '../../format';

const setups = (count: number, kind: 'solo' | 'duo') =>
  `${count} ${pluralWord('pl', count, { one: 'ustawienie', few: 'ustawienia', other: 'ustawień' })} ${kind}`;
const freeDuo = (count: number) =>
  `${count} ${pluralWord('pl', count, { one: 'bezpłatne ustawienie', few: 'bezpłatne ustawienia', other: 'bezpłatnych ustawień' })} duo`;
const ways = (count: number) =>
  `${count} ${pluralWord('pl', count, { one: 'sposób', few: 'sposoby', other: 'sposobów' })}`;

export const setupCopy: SetupCopy = {
  positions: { A: 'bombsite A', Mid: 'mid', B: 'bombsite B' },
  intro: (map, total, ct, t, duo) =>
    `RushB ma ${setups(total, 'solo')} na ${map}: ${ct} dla CT i ${t} dla strony T. Na każdej karcie zobaczysz, po co jest dane ustawienie, a po stronie CT także z której pozycji się je gra.${duo > 0 ? ` Niżej znajdziesz ${freeDuo(duo)} z filmem.` : ''} Granaty, sposób rzutu i film do każdego ustawienia solo są w aplikacji.`,
  jump: 'Przejdź do pozycji',
  groupTitle: (side, position) => `Ustawienia ${side}: ${position}`,
  sideTitle: (map, side) => `${map}: ustawienia ${side}`,
  sideLead: (count, side) =>
    side === 'CT'
      ? `${ways(count)} na utrzymanie pozycji, wczesne info albo walkę o mida.`
      : `${ways(count)} na zajęcie miejsca, entry albo samodzielne wsparcie wejścia.`,
  solo: 'Solo',
  player: (spot) => `pozycja ${spot}`,
  duoTitle: (map) => `${map}: bezpłatne ustawienia duo`,
  duoLead: 'Dwóch graczy, jeden plan. Obejrzyj film i sprawdź go ze znajomym.',
  duoJump: 'Bezpłatne duo',
  sideLabel: (side) => `Strona ${side}`,
  watch: 'Obejrzyj film',
  moreTitle: (map) => `Zagraj te ustawienia na ${map}`,
  moreLead: (map, total) =>
    `Aplikacja rozpisuje ${setups(total, 'solo')} na ${map}: jakich granatów potrzebujesz, skąd je rzucić i jak to wygląda na filmie.`,
  lineups: {
    title: (map) => `Granaty na ${map}`,
    text: 'Smoki, flashe i mołotowy na te same pozycje — bezpłatnie, z filmami.',
    more: 'Zobacz rzuty',
  },
  tactics: {
    title: (map) => `Taktyki na ${map}`,
    text: 'Masz pełną drużynę? Wejścia, splity i fake’i dla pięciu graczy.',
    more: 'Zobacz taktyki',
  },
  download: {
    title: 'Pobierz RushB',
    text: (map) =>
      `Wszystkie ustawienia na ${map} z granatami i filmami na iPhonie i Androidzie.`,
    more: 'Pobierz',
  },
  hubTitle: 'Ustawienia według map',
  hubLead:
    'Wszystkie ustawienia solo z danej mapy na jednej stronie, według strony i pozycji.',
  hubCard: {
    title: (map) => `Ustawienia na ${map}`,
    text: (total, ct, t, duo) =>
      `${setups(total, 'solo')}: ${ct} dla CT i ${t} dla T.${duo > 0 ? ` Do tego ${freeDuo(duo)} z filmem.` : ''}`,
    more: 'Otwórz',
  },
};

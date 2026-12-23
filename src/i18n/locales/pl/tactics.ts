import type { TacticCopy } from '../../contracts';
import { pluralWord } from '../../format';

const tacticsAcc = (count: number) =>
  `${count} ${pluralWord('pl', count, { one: 'taktykę', few: 'taktyki', other: 'taktyk' })}`;
const plays = (count: number) =>
  `${count} ${pluralWord('pl', count, { one: 'zagranie', few: 'zagrania', other: 'zagrań' })}`;

export const tacticCopy: TacticCopy = {
  rounds: {
    pistol: 'Pistoletówka',
    eco: 'Eco',
    force: 'Force',
    buy: 'Pełny zakup',
  },
  intro: (map, total, t, ct) =>
    `RushB ma ${tacticsAcc(total)} na ${map}: ${t} dla strony T i ${ct} dla CT. Na każdej karcie zobaczysz, na jaki rodzaj rundy jest zagranie, czy ma oznaczenie FACEIT, i jego pomysł w jednym zdaniu. Role, granaty, timingi i film do każdej taktyki znajdziesz w aplikacji.`,
  jump: 'Przejdź do taktyk T lub CT',
  sideLabel: (side) => `Taktyki ${side}`,
  sideTitle: (map, side) => `${map}: taktyki dla strony ${side}`,
  sideLead: (_map, count, side) =>
    side === 'T'
      ? `${plays(count)} w ataku: wejścia, splity i fake’i.`
      : `${plays(count)} w obronie: stacki, agresywne wyjścia i odbicia.`,
  moreTitle: (map) => `Zagraj te taktyki na ${map} z drużyną`,
  moreLead: (map, total) =>
    `Aplikacja rozpisuje wszystkie ${tacticsAcc(total)} na ${map}: kto gdzie idzie, jakie granaty rzuca każdy gracz, timingi i film z rundy.`,
  lineups: {
    title: (map) => `Granaty na ${map}`,
    text: 'Naucz się smoków i flashy, na których opierają się te taktyki — bezpłatnie, z filmami.',
    more: 'Zobacz rzuty',
  },
  setups: {
    title: 'Ustawienia solo i w duecie',
    text: 'Grasz bez pełnej piątki? Pozycje i granaty dla jednego lub dwóch graczy.',
    more: 'Ustawienia',
  },
  download: {
    title: 'Pobierz RushB',
    text: (map) =>
      `Wszystkie taktyki na ${map} z rolami, granatami i filmami na iPhonie i Androidzie.`,
    more: 'Pobierz',
  },
  hubTitle: 'Taktyki według map',
  hubLead:
    'Wszystkie taktyki z danej mapy na jednej stronie, według strony i rodzaju rundy.',
  hubCard: {
    title: (map) => `Taktyki na ${map}`,
    text: (total, t, ct) => `${plays(total)}: ${t} dla T i ${ct} dla CT.`,
    more: 'Otwórz',
  },
};

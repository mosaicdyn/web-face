import type { CalculatorFields, CalculatorText } from '../../contracts';
import { formatInteger, formatDecimal, pluralWord } from '../../format';

export const calculatorFields: CalculatorFields = {
  elo: 'Twoje Elo',
  wr: 'Odsetek wygranych',
  perday: 'Mecze dziennie',
  gain: 'Elo za wygraną',
  loss: 'Elo za przegraną',
};
export const matchNoun = (count: number): string =>
  pluralWord('pl', count, {
    one: 'mecz',
    few: 'mecze',
    many: 'meczów',
    other: 'meczu',
  });

export const calculatorMessages: CalculatorText = {
  required: (label) => `Uzupełnij pole „${label}”.`,
  integer: (label) => `Wartość w polu „${label}” musi być liczbą całkowitą.`,
  range: (label, min, max) =>
    `Wartość w polu „${label}” musi mieścić się w zakresie od ${min} do ${max}.`,
  reached: 'Cel został już osiągnięty.',
  balanced: (wr, threshold) =>
    `Przy ${wr}% wygranych zyski i straty Elo się równoważą. Aby awansować przy tych wartościach Elo, potrzebujesz ponad ${threshold}% wygranych.`,
  negative: (wr, threshold) =>
    `Przy ${wr}% wygranych średnio tracisz Elo, więc nie zbliżasz się do celu. Aby awansować przy tych wartościach Elo, potrzebujesz ponad ${threshold}% wygranych.`,
  positive: (wr, net, perday, days) =>
    `Przy ${wr}% wygranych zyskujesz średnio ${formatDecimal(net, 'pl')} Elo na mecz. Grając ${perday} ${matchNoun(perday)} dziennie, osiągniesz cel za około ${formatInteger(days, 'pl')} ${days === 1 ? 'dzień' : 'dni'}.`,
};

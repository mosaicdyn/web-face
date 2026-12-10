import type { Locale } from './routes';

const fields = {
  en: {
    elo: 'Your Elo',
    wr: 'Win rate',
    perday: 'Matches per day',
    gain: 'Elo per win',
    loss: 'Elo per loss',
  },
  pl: {
    elo: 'Twoje Elo',
    wr: 'Odsetek wygranych',
    perday: 'Mecze dziennie',
    gain: 'Elo za wygraną',
    loss: 'Elo za przegraną',
  },
};
export const calculatorLabels = (locale: Locale) => fields[locale];
export function polishMatches(count: number): string {
  const category = new Intl.PluralRules('pl').select(count);
  return category === 'one'
    ? 'mecz'
    : category === 'few'
      ? 'mecze'
      : category === 'many'
        ? 'meczów'
        : 'meczu';
}

interface CalculatorText {
  required(label: string): string;
  integer(label: string): string;
  range(label: string, min: number, max: number): string;
  reached: string;
  balanced(wr: number, threshold: string): string;
  negative(wr: number, threshold: string): string;
  positive(wr: number, net: number, perday: number, days: number): string;
}
const textCatalogs: Record<Locale, CalculatorText> = {
  en: {
    required: (label) => `Enter ${label.toLowerCase()}.`,
    integer: (label) => `${label} must be a whole number.`,
    range: (label, min, max) => `${label} must be between ${min} and ${max}.`,
    reached: 'You are already there.',
    balanced: (wr, threshold) =>
      `At ${wr}% your wins and losses cancel out, so you stay where you are. With these Elo values, raise your win rate above ${threshold}%.`,
    negative: (wr, threshold) =>
      `At ${wr}% you lose Elo on average, so you won’t climb. With these Elo values, raise your win rate above ${threshold}%.`,
    positive: (wr, net, perday, days) =>
      `At ${wr}% you gain about ${net.toFixed(1)} Elo per match. At ${perday} matches a day that is about ${Math.round(days).toLocaleString('en-US')} days.`,
  },
  pl: {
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
      `Przy ${wr}% wygranych zyskujesz średnio ${net.toLocaleString('pl-PL', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} Elo na mecz. Grając ${perday} ${polishMatches(perday)} dziennie, osiągniesz cel za około ${Math.round(days).toLocaleString('pl-PL')} ${days === 1 ? 'dzień' : 'dni'}.`,
  },
};
export const calculatorText = (locale: Locale): CalculatorText =>
  textCatalogs[locale];

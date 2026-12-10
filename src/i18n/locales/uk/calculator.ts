import type { CalculatorFields, CalculatorText } from '../../contracts';
import { formatInteger, formatDecimal, pluralWord } from '../../format';

export const calculatorFields: CalculatorFields = {
  elo: 'Твоє Elo',
  wr: 'Відсоток перемог',
  perday: 'Матчів на день',
  gain: 'Elo за перемогу',
  loss: 'Elo за поразку',
};
const cardinal = (
  count: number,
  forms: readonly [string, string, string, string],
): string =>
  pluralWord('uk', count, {
    one: forms[0],
    few: forms[1],
    many: forms[2],
    other: forms[3],
  });

export const calculatorMessages: CalculatorText = {
  required: (label: string) => `Заповни поле «${label}».`,
  integer: (label: string) =>
    `Значення в полі «${label}» має бути цілим числом.`,
  range: (label: string, min: number, max: number) =>
    `Значення в полі «${label}» має бути від ${min} до ${max}.`,
  reached: 'Мету вже досягнуто.',
  balanced: (wr: number, threshold: string) =>
    `За ${wr}% перемог здобуте й утрачене Elo врівноважуються. Щоб підніматися з такими значеннями Elo, потрібно понад ${threshold}% перемог.`,
  negative: (wr: number, threshold: string) =>
    `За ${wr}% перемог ти в середньому втрачаєш Elo, тому не наближаєшся до мети. Щоб підніматися з такими значеннями Elo, потрібно понад ${threshold}% перемог.`,
  positive: (wr: number, net: number, perday: number, days: number) =>
    `За ${wr}% перемог ти в середньому отримуєш ${formatDecimal(net, 'uk')} Elo за матч. Якщо грати ${perday} ${cardinal(perday, ['матч', 'матчі', 'матчів', 'матчу'])} на день, до мети приблизно ${formatInteger(days, 'uk')} ${cardinal(Math.round(days), ['день', 'дні', 'днів', 'дня'])}.`,
};

import { type Locale, localeTag } from '../../i18n/routes';
import { calculatorLabels, calculatorText } from '../../i18n/calculator';
import { messages } from '../../i18n/messages';

/** The same domain rules drive static HTML and interactive calculator results. */
export const LEVELS = [
  [1, 100],
  [2, 501],
  [3, 751],
  [4, 901],
  [5, 1051],
  [6, 1201],
  [7, 1351],
  [8, 1531],
  [9, 1751],
  [10, 2001],
] as const;

export const INPUT_RULES = {
  elo: { label: 'Your Elo', min: 100, max: 6000, step: 1 },
  wr: { label: 'Win rate', min: 1, max: 99, step: 1 },
  perday: { label: 'Matches per day', min: 1, max: 30, step: 1 },
  gain: { label: 'Elo per win', min: 1, max: 60, step: 1 },
  loss: { label: 'Elo per loss', min: 1, max: 60, step: 1 },
} as const;

export interface CalculatorInput {
  elo: number;
  target: number;
  wr: number;
  perday: number;
  gain: number;
  loss: number;
}

export const DEFAULT_INPUT: CalculatorInput = {
  elo: 1300,
  target: 2001,
  wr: 55,
  perday: 3,
  gain: 25,
  loss: 25,
};

export type InputKey = keyof CalculatorInput;
export type InputErrors = Partial<Record<InputKey, string>>;
export interface Estimate {
  level: number;
  next: number | null;
  diff: number;
  netwins: number;
  matches: number | null;
  days: number | null;
  net: number;
  breakEven: number;
  note: string;
}

export function formatNumber(value: number, locale: Locale = 'en'): string {
  return Math.round(value).toLocaleString(localeTag(locale));
}

export function validateInput(
  input: CalculatorInput,
  locale: Locale = 'en',
): InputErrors {
  const errors: InputErrors = {};
  const labels = calculatorLabels(locale);
  const copy = calculatorText(locale);
  for (const key of Object.keys(INPUT_RULES) as Array<
    keyof typeof INPUT_RULES
  >) {
    const rule = INPUT_RULES[key];
    const value = input[key];
    if (!Number.isFinite(value)) {
      errors[key] = copy.required(labels[key]);
    } else if (!Number.isInteger(value)) {
      errors[key] = copy.integer(labels[key]);
    } else if (value < rule.min || value > rule.max) {
      errors[key] = copy.range(labels[key], rule.min, rule.max);
    }
  }
  if (!LEVELS.slice(1).some(([, minimum]) => minimum === input.target)) {
    errors.target = messages(locale).goalError;
  }
  return errors;
}

export function levelOf(elo: number): number {
  if (!Number.isFinite(elo)) throw new RangeError('Elo must be finite.');
  let level = 1;
  for (const [candidate, minimum] of LEVELS) {
    if (elo >= minimum) level = candidate;
  }
  return level;
}

export function estimate(
  input: CalculatorInput,
  locale: Locale = 'en',
): Estimate {
  const errors = validateInput(input, locale);
  if (Object.keys(errors).length) {
    throw new RangeError(Object.values(errors).join(' '));
  }
  const { elo, target, wr, perday, gain, loss } = input;
  const copy = calculatorText(locale);
  const level = levelOf(elo);
  const nextThreshold = LEVELS.find(
    ([candidate]) => candidate === level + 1,
  )?.[1];
  const diff = Math.max(target - elo, 0);
  const net = (wr * gain - (100 - wr) * loss) / 100;
  const breakEven = (loss / (gain + loss)) * 100;
  const threshold = Number(breakEven.toFixed(2)).toLocaleString(
    localeTag(locale),
    {
      maximumFractionDigits: 2,
    },
  );
  const result: Estimate = {
    level,
    next: nextThreshold === undefined ? null : nextThreshold - elo,
    diff,
    netwins: diff ? Math.ceil(diff / gain) : 0,
    matches: null,
    days: null,
    net,
    breakEven,
    note: '',
  };
  if (diff === 0) {
    result.matches = 0;
    result.days = 0;
    result.note = copy.reached;
  } else if (Math.abs(net) < 1e-9) {
    result.note = copy.balanced(wr, threshold);
  } else if (net < 0) {
    result.note = copy.negative(wr, threshold);
  } else {
    result.matches = Math.ceil(diff / net);
    result.days = Math.ceil(result.matches / perday);
    result.note = copy.positive(wr, net, perday, result.days);
  }
  return result;
}

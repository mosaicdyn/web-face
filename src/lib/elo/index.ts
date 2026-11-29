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

export function formatNumber(value: number): string {
  return Math.round(value).toLocaleString('en-US');
}

export function validateInput(input: CalculatorInput): InputErrors {
  const errors: InputErrors = {};
  for (const key of Object.keys(INPUT_RULES) as Array<
    keyof typeof INPUT_RULES
  >) {
    const rule = INPUT_RULES[key];
    const value = input[key];
    if (!Number.isFinite(value)) {
      errors[key] = `Enter ${rule.label.toLowerCase()}.`;
    } else if (!Number.isInteger(value)) {
      errors[key] = `${rule.label} must be a whole number.`;
    } else if (value < rule.min || value > rule.max) {
      errors[key] =
        `${rule.label} must be between ${rule.min} and ${rule.max}.`;
    }
  }
  if (!LEVELS.slice(1).some(([, minimum]) => minimum === input.target)) {
    errors.target = 'Choose a goal from the listed levels.';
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

export function estimate(input: CalculatorInput): Estimate {
  const errors = validateInput(input);
  if (Object.keys(errors).length) {
    throw new RangeError(Object.values(errors).join(' '));
  }
  const { elo, target, wr, perday, gain, loss } = input;
  const level = levelOf(elo);
  const nextThreshold = LEVELS.find(
    ([candidate]) => candidate === level + 1,
  )?.[1];
  const diff = Math.max(target - elo, 0);
  const net = (wr * gain - (100 - wr) * loss) / 100;
  const breakEven = (loss / (gain + loss)) * 100;
  const threshold = Number(breakEven.toFixed(2)).toLocaleString('en-US', {
    maximumFractionDigits: 2,
  });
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
    result.note = 'You are already there.';
  } else if (Math.abs(net) < 1e-9) {
    result.note = `At ${wr}% your wins and losses cancel out, so you stay where you are. With these Elo values, raise your win rate above ${threshold}%.`;
  } else if (net < 0) {
    result.note = `At ${wr}% you lose Elo on average, so you won’t climb. With these Elo values, raise your win rate above ${threshold}%.`;
  } else {
    result.matches = Math.ceil(diff / net);
    result.days = Math.ceil(result.matches / perday);
    result.note = `At ${wr}% you gain about ${net.toFixed(1)} Elo per match. At ${perday} matches a day that is about ${formatNumber(result.days)} days.`;
  }
  return result;
}

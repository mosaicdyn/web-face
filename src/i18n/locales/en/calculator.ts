import type { CalculatorFields, CalculatorText } from '../../contracts';
import { formatInteger } from '../../format';

export const calculatorFields: CalculatorFields = {
  elo: 'Your Elo',
  wr: 'Win rate',
  perday: 'Matches per day',
  gain: 'Elo per win',
  loss: 'Elo per loss',
};

export const calculatorMessages: CalculatorText = {
  required: (label) => `Enter ${label.toLowerCase()}.`,
  integer: (label) => `${label} must be a whole number.`,
  range: (label, min, max) => `${label} must be between ${min} and ${max}.`,
  reached: 'You are already there.',
  balanced: (wr, threshold) =>
    `At ${wr}% your wins and losses cancel out, so you stay where you are. With these Elo values, raise your win rate above ${threshold}%.`,
  negative: (wr, threshold) =>
    `At ${wr}% you lose Elo on average, so you won’t climb. With these Elo values, raise your win rate above ${threshold}%.`,
  positive: (wr, net, perday, days) =>
    `At ${wr}% you gain about ${net.toFixed(1)} Elo per match. At ${perday} matches a day that is about ${formatInteger(days, 'en')} days.`,
};

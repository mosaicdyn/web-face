import type { CalculatorFields, CalculatorText } from '../../contracts';
import {
  formatInteger,
  formatDecimal,
  pluralWord,
  formatNumber,
} from '../../format';

export const calculatorFields: CalculatorFields = {
  elo: 'Seu Elo',
  wr: 'Taxa de vitória',
  perday: 'Partidas por dia',
  gain: 'Elo por vitória',
  loss: 'Elo por derrota',
};
const format = (value: number): string => formatNumber(value, 'pt-BR');
const plural = (count: number, one: string, other: string): string =>
  pluralWord('pt-BR', count, { one, other });

export const calculatorMessages: CalculatorText = {
  required: (label: string) => `Preencha o campo “${label}”.`,
  integer: (label: string) =>
    `O valor de “${label}” deve ser um número inteiro.`,
  range: (label: string, min: number, max: number) =>
    `O valor de “${label}” deve estar entre ${format(min)} e ${format(max)}.`,
  reached: 'Você já atingiu a meta.',
  balanced: (wr: number, threshold: string) =>
    `Com ${format(wr)}% de vitórias, os ganhos e as perdas de Elo se equilibram. Com estes valores de Elo, você precisa superar ${threshold}% de vitórias para subir.`,
  negative: (wr: number, threshold: string) =>
    `Com ${format(wr)}% de vitórias, você perde Elo em média e não avança. Com estes valores de Elo, você precisa superar ${threshold}% de vitórias para subir.`,
  positive: (wr: number, net: number, perday: number, days: number) =>
    `Com ${format(wr)}% de vitórias, você ganha cerca de ${formatDecimal(net, 'pt-BR')} Elo por partida. Jogando ${format(perday)} ${plural(perday, 'partida', 'partidas')} por dia, você chega à meta em aproximadamente ${formatInteger(days, 'pt-BR')} ${plural(Math.round(days), 'dia', 'dias')}.`,
};

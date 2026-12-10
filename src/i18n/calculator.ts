import type { Locale } from './config';
import type { CalculatorFields, CalculatorText } from './contracts';
import {
  calculatorFields as enFields,
  calculatorMessages as enMessages,
} from './locales/en/calculator';
import {
  calculatorFields as plFields,
  calculatorMessages as plMessages,
} from './locales/pl/calculator';
import {
  calculatorFields as ukFields,
  calculatorMessages as ukMessages,
} from './locales/uk/calculator';
import {
  calculatorFields as ptBRFields,
  calculatorMessages as ptBRMessages,
} from './locales/pt-BR/calculator';
const fields: Record<Locale, CalculatorFields> = {
  en: enFields,
  pl: plFields,
  uk: ukFields,
  'pt-BR': ptBRFields,
};
const text: Record<Locale, CalculatorText> = {
  en: enMessages,
  pl: plMessages,
  uk: ukMessages,
  'pt-BR': ptBRMessages,
};
export const calculatorLabels = (locale: Locale): CalculatorFields =>
  fields[locale];
export const calculatorText = (locale: Locale): CalculatorText => text[locale];

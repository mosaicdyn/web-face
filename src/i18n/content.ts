import type { Locale } from './routes';

/** Presentation vocabulary only: raw enum values, callouts and commands stay stable. */
export const polishGrenades = {
  smoke: ['Granat dymny', 'granaty dymne'],
  flash: ['Granat błyskowy', 'granaty błyskowe'],
  molotov: ['Mołotow', 'mołotowy'],
  he: ['Granat odłamkowy', 'granaty odłamkowe'],
} as const;

const techniques: Record<string, string> = {
  Standing: 'Stojąc',
  Crouching: 'Kucając',
  Running: 'W biegu',
  Walking: 'Idąc',
  'One step': 'Jeden krok',
  'Walk step': 'Jeden krok chodem',
  'left click': 'lewy przycisk myszy',
  'right click': 'prawy przycisk myszy',
  'both buttons': 'oba przyciski myszy',
  jump: 'skok',
};
const tags: Record<string, string> = {
  Fake: 'Zmyłka',
  'Insta smoke': 'Natychmiastowy smoke',
  'One-way': 'One-way',
  'Pop flash': 'Pop flash',
  Retake: 'Odbijanie bombsite’u',
  'Reveal HE': 'Odsłonięcie dymu granatem HE',
};

export function throwTechnique(value: string, locale: Locale = 'en'): string {
  if (locale === 'en') return value;
  // Separators and W/D are preserved; every vocabulary item from the export is reviewed.
  return value
    .split(' · ')
    .map((part) =>
      part
        .split(' + ')
        .map((word) => {
          if (word === 'W' || word === 'D') return word;
          if (!Object.hasOwn(techniques, word))
            throw new Error(`Unreviewed Polish throw technique: ${word}`);
          return techniques[word];
        })
        .join(' + '),
    )
    .join(' · ');
}

export function lineupTag(value: string, locale: Locale = 'en'): string {
  if (locale === 'en') return value;
  if (!Object.hasOwn(tags, value))
    throw new Error(`Unreviewed Polish lineup tag: ${value}`);
  return tags[value]!;
}

/** Polish cardinal agreement differs at 21/22/25 and 101/102/112. */
export function polishThrows(count: number): string {
  const form = new Intl.PluralRules('pl').select(count);
  const noun =
    form === 'one'
      ? 'rzut'
      : form === 'few'
        ? 'rzuty'
        : form === 'many'
          ? 'rzutów'
          : 'rzutu';
  return `${count} ${noun}`;
}

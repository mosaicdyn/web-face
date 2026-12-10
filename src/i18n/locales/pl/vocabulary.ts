import type { VocabularyCopy } from '../../contracts';
import { pluralWord } from '../../format';

export const vocabularyCopy: VocabularyCopy = {
  diagnosticName: 'Polish',
  grenades: {
    smoke: ['Granat dymny', 'granaty dymne'],
    flash: ['Granat błyskowy', 'granaty błyskowe'],
    molotov: ['Mołotow', 'mołotowy'],
    he: ['Granat odłamkowy', 'granaty odłamkowe'],
  },
  titleWords: {
    smoke: 'granat dymny',
    flash: 'granat błyskowy',
    molotov: 'mołotow',
    he: 'granat odłamkowy',
  },
  incendiaryLabel: 'Granat zapalający',
  incendiaryTitle: 'granat zapalający',
  techniques: {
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
  },
  tags: {
    Fake: 'Zmyłka',
    'Insta smoke': 'Natychmiastowy smoke',
    'One-way': 'One-way',
    'Pop flash': 'Pop flash',
    Retake: 'Odbijanie bombsite’u',
    'Reveal HE': 'Odsłonięcie dymu granatem HE',
  },
  formatThrows: (count) =>
    `${count} ${pluralWord('pl', count, { one: 'rzut', few: 'rzuty', many: 'rzutów', other: 'rzutu' })}`,
};

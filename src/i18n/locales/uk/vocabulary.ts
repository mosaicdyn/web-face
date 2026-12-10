import type { VocabularyCopy } from '../../contracts';
import { formatNumber, pluralWord } from '../../format';

export const vocabularyCopy: VocabularyCopy = {
  diagnosticName: 'Ukrainian',
  grenades: {
    smoke: ['Димова граната', 'димові гранати'],
    flash: ['Флешка', 'флешки'],
    molotov: ['Молотов', 'молотови'],
    he: ['Осколкова граната', 'осколкові гранати'],
  },
  titleWords: {
    smoke: 'димова граната',
    flash: 'флешка',
    molotov: 'молотов',
    he: 'осколкова граната',
  },
  incendiaryLabel: 'Запалювальна граната',
  incendiaryTitle: 'запалювальна граната',
  techniques: {
    Standing: 'Стоячи',
    Crouching: 'Навпочіпки',
    Running: 'У бігу',
    Walking: 'Кроком',
    'One step': 'Один крок',
    'Walk step': 'Крок у повільному русі',
    'left click': 'ліва кнопка миші',
    'right click': 'права кнопка миші',
    'both buttons': 'обидві кнопки миші',
    jump: 'стрибок',
  },
  tags: {
    Fake: 'Обманний кидок',
    'Insta smoke': 'Миттєвий смок',
    'One-way': 'One-way',
    'Pop flash': 'Попфлешка',
    Retake: 'Ретейк',
    'Reveal HE': 'Просвіт у диму від HE',
  },
  formatThrows: (count) =>
    `${formatNumber(count, 'uk')} ${pluralWord('uk', count, { one: 'кидок', few: 'кидки', many: 'кидків', other: 'кидка' })}`,
};

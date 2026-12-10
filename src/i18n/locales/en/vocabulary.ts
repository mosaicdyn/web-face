import type { VocabularyCopy } from '../../contracts';
import { formatNumber } from '../../format';
import { grenadeLabels } from '../../../lib/content/grenade-types';

export const vocabularyCopy: VocabularyCopy = {
  diagnosticName: 'English',
  grenades: grenadeLabels,
  titleWords: { smoke: 'smoke', flash: 'flash', molotov: 'molotov', he: 'HE' },
  incendiaryLabel: undefined,
  incendiaryTitle: 'incendiary',
  techniques: {
    Standing: 'Standing',
    Crouching: 'Crouching',
    Running: 'Running',
    Walking: 'Walking',
    'One step': 'One step',
    'Walk step': 'Walk step',
    'left click': 'left click',
    'right click': 'right click',
    'both buttons': 'both buttons',
    jump: 'jump',
  },
  tags: {
    Fake: 'Fake',
    'Insta smoke': 'Insta smoke',
    'One-way': 'One-way',
    'Pop flash': 'Pop flash',
    Retake: 'Retake',
    'Reveal HE': 'Reveal HE',
  },
  formatThrows: (count) =>
    `${formatNumber(count, 'en')} ${count === 1 ? 'throw' : 'throws'}`,
};

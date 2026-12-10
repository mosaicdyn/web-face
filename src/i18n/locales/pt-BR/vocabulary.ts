import type { VocabularyCopy } from '../../contracts';
import { formatNumber } from '../../format';

export const vocabularyCopy: VocabularyCopy = {
  diagnosticName: 'Brazilian Portuguese',
  grenades: {
    smoke: ['Smoke', 'smokes'],
    flash: ['Flash', 'flashes'],
    molotov: ['Molotov', 'molotovs'],
    he: ['Granada HE', 'granadas HE'],
  },
  titleWords: {
    smoke: 'smoke',
    flash: 'flash',
    molotov: 'molotov',
    he: 'granada HE',
  },
  incendiaryLabel: 'Granada incendiária',
  incendiaryTitle: 'granada incendiária',
  techniques: {
    Standing: 'Em pé',
    Crouching: 'Agachado',
    Running: 'Correndo',
    Walking: 'Andando',
    'One step': 'Um passo',
    'Walk step': 'Um passo andando',
    'left click': 'clique esquerdo',
    'right click': 'clique direito',
    'both buttons': 'ambos os botões',
    jump: 'pulo',
  },
  tags: {
    Fake: 'Distração',
    'Insta smoke': 'Smoke instantânea',
    'One-way': 'One-way',
    'Pop flash': 'Pop flash',
    Retake: 'Retake',
    'Reveal HE': 'Abertura da smoke com HE',
  },
  formatThrows: (count) =>
    `${formatNumber(count, 'pt-BR')} ${count === 1 ? 'lançamento' : 'lançamentos'}`,
};
